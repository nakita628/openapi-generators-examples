import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActivateAnomalyDetectorResponseSchema = v.partial(v.object({}))

export type ActivateAnomalyDetectorResponse = v.InferOutput<
  typeof ActivateAnomalyDetectorResponseSchema
>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const BackTestAnomalyDetectorResponseSchema = v.partial(v.object({}))

export type BackTestAnomalyDetectorResponse = v.InferOutput<
  typeof BackTestAnomalyDetectorResponseSchema
>

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/),
  v.maxCodePoints(256),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const CreateAlertResponseSchema = v.partial(
  v.object({
    AlertArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the alert.'))]),
  }),
)

export type CreateAlertResponse = v.InferOutput<typeof CreateAlertResponseSchema>

export const SnsFormatSchema = v.picklist(['LONG_TEXT', 'SHORT_TEXT', 'JSON'])

export type SnsFormat = v.InferOutput<typeof SnsFormatSchema>

export const SNSConfigurationSchema = v.pipe(
  v.object({
    RoleArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the IAM role that has access to the target SNS topic.'),
      ),
    ]),
    SnsTopicArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the target SNS topic.')),
    ]),
    SnsFormat: v.optional(
      v.intersect([
        SnsFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The format of the SNS topic.</p> <ul> <li> <p> <code>JSON</code> – Send JSON alerts with an anomaly ID and a link to the anomaly detail page. This is the default.</p> </li> <li> <p> <code>LONG_TEXT</code> – Send human-readable alerts with information about the impacted timeseries and a link to the anomaly detail page. We recommend this for email.</p> </li> <li> <p> <code>SHORT_TEXT</code> – Send human-readable alerts with a link to the anomaly detail page. We recommend this for SMS.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains information about the SNS topic to which you want to send your alerts and the IAM role that has access to that topic.',
  ),
)

export type SNSConfiguration = v.InferOutput<typeof SNSConfigurationSchema>

export const LambdaConfigurationSchema = v.pipe(
  v.object({
    RoleArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of an IAM role that has permission to invoke the Lambda function.'),
      ),
    ]),
    LambdaArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the Lambda function.')),
    ]),
  }),
  v.description('Contains information about a Lambda configuration.'),
)

export type LambdaConfiguration = v.InferOutput<typeof LambdaConfigurationSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const MetricNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
  v.maxCodePoints(256),
)

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const MetricNameListSchema = v.pipe(
  v.array(MetricNameSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type MetricNameList = v.InferOutput<typeof MetricNameListSchema>

export const ColumnNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type ColumnName = v.InferOutput<typeof ColumnNameSchema>

export const DimensionValueSchema = v.string()

export type DimensionValue = v.InferOutput<typeof DimensionValueSchema>

export const DimensionValueListSchema = v.pipe(
  v.array(DimensionValueSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type DimensionValueList = v.InferOutput<typeof DimensionValueListSchema>

export const DimensionFilterSchema = v.pipe(
  v.partial(
    v.object({
      DimensionName: v.intersect([
        ColumnNameSchema,
        v.pipe(v.any(), v.description('The name of the dimension to filter on.')),
      ]),
      DimensionValueList: v.intersect([
        DimensionValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of values for the dimension specified in DimensionName that you want to filter on.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The dimension filter, containing DimensionName and DimensionValueList.'),
)

export type DimensionFilter = v.InferOutput<typeof DimensionFilterSchema>

export const DimensionFilterListSchema = v.pipe(
  v.array(DimensionFilterSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type DimensionFilterList = v.InferOutput<typeof DimensionFilterListSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const CreateAnomalyDetectorResponseSchema = v.partial(
  v.object({
    AnomalyDetectorArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the detector.')),
    ]),
  }),
)

export type CreateAnomalyDetectorResponse = v.InferOutput<
  typeof CreateAnomalyDetectorResponseSchema
>

export const FrequencySchema = v.picklist(['P1D', 'PT1H', 'PT10M', 'PT5M'])

export type Frequency = v.InferOutput<typeof FrequencySchema>

export const CreateMetricSetResponseSchema = v.partial(
  v.object({
    MetricSetArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the dataset.')),
    ]),
  }),
)

export type CreateMetricSetResponse = v.InferOutput<typeof CreateMetricSetResponseSchema>

export const AggregationFunctionSchema = v.picklist(['AVG', 'SUM'])

export type AggregationFunction = v.InferOutput<typeof AggregationFunctionSchema>

export const NamespaceSchema = v.pipe(
  v.string(),
  v.regex(/[^:].*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Namespace = v.InferOutput<typeof NamespaceSchema>

export const MetricSchema = v.pipe(
  v.object({
    MetricName: v.intersect([
      ColumnNameSchema,
      v.pipe(v.any(), v.description('The name of the metric.')),
    ]),
    AggregationFunction: v.intersect([
      AggregationFunctionSchema,
      v.pipe(v.any(), v.description('The function with which the metric is calculated.')),
    ]),
    Namespace: v.optional(
      v.intersect([
        NamespaceSchema,
        v.pipe(v.any(), v.description('The namespace for the metric.')),
      ]),
    ),
  }),
  v.description(
    'A calculation made by contrasting a measure and a dimension from your source data.',
  ),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const DateTimeFormatSchema = v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(63))

export type DateTimeFormat = v.InferOutput<typeof DateTimeFormatSchema>

export const TemplatedPathSchema = v.pipe(
  v.string(),
  v.regex(/^s3:\/\/[a-zA-Z0-9_\-\/ {}=]+$/),
  v.maxCodePoints(1024),
)

export type TemplatedPath = v.InferOutput<typeof TemplatedPathSchema>

export const TemplatedPathListSchema = v.pipe(v.array(TemplatedPathSchema), v.length(1))

export type TemplatedPathList = v.InferOutput<typeof TemplatedPathListSchema>

export const HistoricalDataPathSchema = v.pipe(
  v.string(),
  v.regex(/^s3:\/\/[a-z0-9].+$/),
  v.maxCodePoints(1024),
)

export type HistoricalDataPath = v.InferOutput<typeof HistoricalDataPathSchema>

export const HistoricalDataPathListSchema = v.pipe(v.array(HistoricalDataPathSchema), v.length(1))

export type HistoricalDataPathList = v.InferOutput<typeof HistoricalDataPathListSchema>

export const CSVFileCompressionSchema = v.picklist(['NONE', 'GZIP'])

export type CSVFileCompression = v.InferOutput<typeof CSVFileCompressionSchema>

export const CharsetSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
  v.maxCodePoints(63),
)

export type Charset = v.InferOutput<typeof CharsetSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DelimiterSchema = v.pipe(v.string(), v.regex(/[^\r\n]/), v.maxCodePoints(1))

export type Delimiter = v.InferOutput<typeof DelimiterSchema>

export const HeaderListSchema = v.array(ColumnNameSchema)

export type HeaderList = v.InferOutput<typeof HeaderListSchema>

export const QuoteSymbolSchema = v.pipe(v.string(), v.regex(/[^\r\n]|^$/), v.maxCodePoints(1))

export type QuoteSymbol = v.InferOutput<typeof QuoteSymbolSchema>

export const CsvFormatDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      FileCompression: v.intersect([
        CSVFileCompressionSchema,
        v.pipe(v.any(), v.description('The level of compression of the source CSV file.')),
      ]),
      Charset: v.intersect([
        CharsetSchema,
        v.pipe(
          v.any(),
          v.description('The character set in which the source CSV file is written.'),
        ),
      ]),
      ContainsHeader: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether or not the source CSV file contains a header.')),
      ]),
      Delimiter: v.intersect([
        DelimiterSchema,
        v.pipe(v.any(), v.description('The character used to delimit the source CSV file.')),
      ]),
      HeaderList: v.intersect([
        HeaderListSchema,
        v.pipe(v.any(), v.description("A list of the source CSV file's headers, if any.")),
      ]),
      QuoteSymbol: v.intersect([
        QuoteSymbolSchema,
        v.pipe(v.any(), v.description('The character used as a quote character.')),
      ]),
    }),
  ),
  v.description('Contains information about how a source CSV data file should be analyzed.'),
)

export type CsvFormatDescriptor = v.InferOutput<typeof CsvFormatDescriptorSchema>

export const JsonFileCompressionSchema = v.picklist(['NONE', 'GZIP'])

export type JsonFileCompression = v.InferOutput<typeof JsonFileCompressionSchema>

export const JsonFormatDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      FileCompression: v.intersect([
        JsonFileCompressionSchema,
        v.pipe(v.any(), v.description('The level of compression of the source CSV file.')),
      ]),
      Charset: v.intersect([
        CharsetSchema,
        v.pipe(
          v.any(),
          v.description('The character set in which the source JSON file is written.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about how a source JSON data file should be analyzed.'),
)

export type JsonFormatDescriptor = v.InferOutput<typeof JsonFormatDescriptorSchema>

export const FileFormatDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      CsvFormatDescriptor: v.intersect([
        CsvFormatDescriptorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about how a source CSV data file should be analyzed.',
          ),
        ),
      ]),
      JsonFormatDescriptor: v.intersect([
        JsonFormatDescriptorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about how a source JSON data file should be analyzed.',
          ),
        ),
      ]),
    }),
  ),
  v.description("Contains information about a source file's formatting."),
)

export type FileFormatDescriptor = v.InferOutput<typeof FileFormatDescriptorSchema>

export const S3SourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      RoleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of an IAM role that has read and write access permissions to the source S3 bucket.',
          ),
        ),
      ]),
      TemplatedPathList: v.intersect([
        TemplatedPathListSchema,
        v.pipe(v.any(), v.description('A list of templated paths to the source files.')),
      ]),
      HistoricalDataPathList: v.intersect([
        HistoricalDataPathListSchema,
        v.pipe(v.any(), v.description('A list of paths to the historical data files.')),
      ]),
      FileFormatDescriptor: v.intersect([
        FileFormatDescriptorSchema,
        v.pipe(v.any(), v.description("Contains information about a source file's formatting.")),
      ]),
    }),
  ),
  v.description(
    'Contains information about the configuration of the S3 bucket that contains source files.',
  ),
)

export type S3SourceConfig = v.InferOutput<typeof S3SourceConfigSchema>

export const FlowNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9][\w!@#.-]+/),
  v.maxCodePoints(256),
)

export type FlowName = v.InferOutput<typeof FlowNameSchema>

export const AppFlowConfigSchema = v.pipe(
  v.partial(
    v.object({
      RoleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An IAM role that gives Amazon Lookout for Metrics permission to access the flow.',
          ),
        ),
      ]),
      FlowName: v.intersect([FlowNameSchema, v.pipe(v.any(), v.description(' name of the flow.'))]),
    }),
  ),
  v.description('Details about an Amazon AppFlow flow datasource.'),
)

export type AppFlowConfig = v.InferOutput<typeof AppFlowConfigSchema>

export const BackTestConfigurationSchema = v.pipe(
  v.object({
    RunBackTestMode: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Run a backtest instead of monitoring new data.')),
    ]),
  }),
  v.description('Settings for backtest mode.'),
)

export type BackTestConfiguration = v.InferOutput<typeof BackTestConfigurationSchema>

export const CloudWatchConfigSchema = v.pipe(
  v.partial(
    v.object({
      RoleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An IAM role that gives Amazon Lookout for Metrics permission to access data in Amazon CloudWatch.',
          ),
        ),
      ]),
      BackTestConfiguration: v.intersect([
        BackTestConfigurationSchema,
        v.pipe(v.any(), v.description('Settings for backtest mode.')),
      ]),
    }),
  ),
  v.description('Details about an Amazon CloudWatch datasource.'),
)

export type CloudWatchConfig = v.InferOutput<typeof CloudWatchConfigSchema>

export const RDSDatabaseIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z](?!.*--)(?!.*-$)[0-9a-zA-Z\-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type RDSDatabaseIdentifier = v.InferOutput<typeof RDSDatabaseIdentifierSchema>

export const DatabaseHostSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(253),
)

export type DatabaseHost = v.InferOutput<typeof DatabaseHostSchema>

export const DatabasePortSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))

export type DatabasePort = v.InferOutput<typeof DatabasePortSchema>

export const PoirotSecretManagerArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:([a-z\d-]+):.*:.*:secret:AmazonLookoutMetrics-.+/),
  v.maxCodePoints(256),
)

export type PoirotSecretManagerArn = v.InferOutput<typeof PoirotSecretManagerArnSchema>

export const RDSDatabaseNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type RDSDatabaseName = v.InferOutput<typeof RDSDatabaseNameSchema>

export const TableNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z][a-zA-Z0-9_.]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type TableName = v.InferOutput<typeof TableNameSchema>

export const SubnetIdSchema = v.pipe(v.string(), v.regex(/[\-0-9a-zA-Z]+/), v.maxCodePoints(255))

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdListSchema = v.array(SubnetIdSchema)

export type SubnetIdList = v.InferOutput<typeof SubnetIdListSchema>

export const SecurityGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/[-0-9a-zA-Z]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupIdListSchema = v.array(SecurityGroupIdSchema)

export type SecurityGroupIdList = v.InferOutput<typeof SecurityGroupIdListSchema>

export const VpcConfigurationSchema = v.pipe(
  v.object({
    SubnetIdList: v.intersect([
      SubnetIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of strings containing the Amazon VPC subnet IDs (e.g., <code>subnet-0bb1c79de3EXAMPLE</code>.',
        ),
      ),
    ]),
    SecurityGroupIdList: v.intersect([
      SecurityGroupIdListSchema,
      v.pipe(v.any(), v.description('An array of strings containing the list of security groups.')),
    ]),
  }),
  v.description('Contains configuration information about the Amazon Virtual Private Cloud (VPC).'),
)

export type VpcConfiguration = v.InferOutput<typeof VpcConfigurationSchema>

export const RDSSourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceIdentifier: v.intersect([
        RDSDatabaseIdentifierSchema,
        v.pipe(v.any(), v.description('A string identifying the database instance.')),
      ]),
      DatabaseHost: v.intersect([
        DatabaseHostSchema,
        v.pipe(v.any(), v.description('The host name of the database.')),
      ]),
      DatabasePort: v.intersect([
        DatabasePortSchema,
        v.pipe(v.any(), v.description('The port number where the database can be accessed.')),
      ]),
      SecretManagerArn: v.intersect([
        PoirotSecretManagerArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the AWS Secrets Manager role.'),
        ),
      ]),
      DatabaseName: v.intersect([
        RDSDatabaseNameSchema,
        v.pipe(v.any(), v.description('The name of the RDS database.')),
      ]),
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table in the database.')),
      ]),
      RoleArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the role.')),
      ]),
      VpcConfiguration: v.intersect([
        VpcConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object containing information about the Amazon Virtual Private Cloud (VPC) configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the Amazon Relational Database Service (RDS) configuration.',
  ),
)

export type RDSSourceConfig = v.InferOutput<typeof RDSSourceConfigSchema>

export const RedshiftClusterIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z](?!.*--)(?!.*-$)[0-9a-z\-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type RedshiftClusterIdentifier = v.InferOutput<typeof RedshiftClusterIdentifierSchema>

export const RedshiftDatabaseNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.]+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type RedshiftDatabaseName = v.InferOutput<typeof RedshiftDatabaseNameSchema>

export const RedshiftSourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      ClusterIdentifier: v.intersect([
        RedshiftClusterIdentifierSchema,
        v.pipe(v.any(), v.description('A string identifying the Redshift cluster.')),
      ]),
      DatabaseHost: v.intersect([
        DatabaseHostSchema,
        v.pipe(v.any(), v.description('The name of the database host.')),
      ]),
      DatabasePort: v.intersect([
        DatabasePortSchema,
        v.pipe(v.any(), v.description('The port number where the database can be accessed.')),
      ]),
      SecretManagerArn: v.intersect([
        PoirotSecretManagerArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the AWS Secrets Manager role.'),
        ),
      ]),
      DatabaseName: v.intersect([
        RedshiftDatabaseNameSchema,
        v.pipe(v.any(), v.description('The Redshift database name.')),
      ]),
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The table name of the Redshift database.')),
      ]),
      RoleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role providing access to the database.',
          ),
        ),
      ]),
      VpcConfiguration: v.intersect([
        VpcConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the Amazon Virtual Private Cloud (VPC) configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about the Amazon Redshift database configuration.'),
)

export type RedshiftSourceConfig = v.InferOutput<typeof RedshiftSourceConfigSchema>

export const AthenaDatabaseNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type AthenaDatabaseName = v.InferOutput<typeof AthenaDatabaseNameSchema>

export const AthenaDataCatalogSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type AthenaDataCatalog = v.InferOutput<typeof AthenaDataCatalogSchema>

export const AthenaTableNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type AthenaTableName = v.InferOutput<typeof AthenaTableNameSchema>

export const AthenaWorkGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9._-]{1,128}/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type AthenaWorkGroupName = v.InferOutput<typeof AthenaWorkGroupNameSchema>

export const AthenaS3ResultsPathSchema = v.pipe(
  v.string(),
  v.regex(/^s3:\/\/[a-z0-9].+$/),
  v.maxCodePoints(1024),
)

export type AthenaS3ResultsPath = v.InferOutput<typeof AthenaS3ResultsPathSchema>

export const AthenaSourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      RoleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An IAM role that gives Amazon Lookout for Metrics permission to access the data.',
          ),
        ),
      ]),
      DatabaseName: v.intersect([
        AthenaDatabaseNameSchema,
        v.pipe(v.any(), v.description("The database's name.")),
      ]),
      DataCatalog: v.intersect([
        AthenaDataCatalogSchema,
        v.pipe(v.any(), v.description("The database's data catalog.")),
      ]),
      TableName: v.intersect([
        AthenaTableNameSchema,
        v.pipe(v.any(), v.description("The database's table name.")),
      ]),
      WorkGroupName: v.intersect([
        AthenaWorkGroupNameSchema,
        v.pipe(v.any(), v.description("The database's work group name.")),
      ]),
      S3ResultsPath: v.intersect([
        AthenaS3ResultsPathSchema,
        v.pipe(v.any(), v.description("The database's results path.")),
      ]),
      BackTestConfiguration: v.intersect([
        BackTestConfigurationSchema,
        v.pipe(v.any(), v.description('Settings for backtest mode.')),
      ]),
    }),
  ),
  v.description('Details about an Amazon Athena datasource.'),
)

export type AthenaSourceConfig = v.InferOutput<typeof AthenaSourceConfigSchema>

export const FilterOperationSchema = v.literal('EQUALS')

export type FilterOperation = v.InferOutput<typeof FilterOperationSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      DimensionValue: v.intersect([
        DimensionValueSchema,
        v.pipe(v.any(), v.description('The value that you want to include in the filter.')),
      ]),
      FilterOperation: v.intersect([
        FilterOperationSchema,
        v.pipe(v.any(), v.description('The condition to apply.')),
      ]),
    }),
  ),
  v.description(
    'Describes a filter for choosing a subset of dimension values. Each filter consists of the dimension that you want to include and the condition statement. The condition statement is specified in the <code>FilterOperation</code> object.',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterListSchema = v.pipe(v.array(FilterSchema), v.minLength(1))

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const MetricSetDimensionFilterSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ColumnNameSchema,
        v.pipe(v.any(), v.description('The dimension that you want to filter on.')),
      ]),
      FilterList: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description('The list of filters that you are applying.')),
      ]),
    }),
  ),
  v.description(
    'Describes a list of filters for choosing a subset of dimension values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation. ',
  ),
)

export type MetricSetDimensionFilter = v.InferOutput<typeof MetricSetDimensionFilterSchema>

export const DeactivateAnomalyDetectorResponseSchema = v.partial(v.object({}))

export type DeactivateAnomalyDetectorResponse = v.InferOutput<
  typeof DeactivateAnomalyDetectorResponseSchema
>

export const DeleteAlertResponseSchema = v.partial(v.object({}))

export type DeleteAlertResponse = v.InferOutput<typeof DeleteAlertResponseSchema>

export const DeleteAnomalyDetectorResponseSchema = v.partial(v.object({}))

export type DeleteAnomalyDetectorResponse = v.InferOutput<
  typeof DeleteAnomalyDetectorResponseSchema
>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      SNSConfiguration: v.intersect([
        SNSConfigurationSchema,
        v.pipe(v.any(), v.description('A configuration for an Amazon SNS channel.')),
      ]),
      LambdaConfiguration: v.intersect([
        LambdaConfigurationSchema,
        v.pipe(v.any(), v.description('A configuration for an AWS Lambda channel.')),
      ]),
    }),
  ),
  v.description(
    'A configuration that specifies the action to perform when anomalies are detected.',
  ),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const AlertDescriptionSchema = v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(256))

export type AlertDescription = v.InferOutput<typeof AlertDescriptionSchema>

export const AlertNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type AlertName = v.InferOutput<typeof AlertNameSchema>

export const SensitivityThresholdSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(100),
)

export type SensitivityThreshold = v.InferOutput<typeof SensitivityThresholdSchema>

export const AlertTypeSchema = v.picklist(['SNS', 'LAMBDA'])

export type AlertType = v.InferOutput<typeof AlertTypeSchema>

export const AlertStatusSchema = v.picklist(['ACTIVE', 'INACTIVE'])

export type AlertStatus = v.InferOutput<typeof AlertStatusSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AlertFiltersSchema = v.pipe(
  v.partial(
    v.object({
      MetricList: v.intersect([
        MetricNameListSchema,
        v.pipe(v.any(), v.description('The list of measures that you want to get alerts for.')),
      ]),
      DimensionFilterList: v.intersect([
        DimensionFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of DimensionFilter objects that are used for dimension-based filtering.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration of the alert filters.'),
)

export type AlertFilters = v.InferOutput<typeof AlertFiltersSchema>

export const AlertSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        ActionSchema,
        v.pipe(v.any(), v.description('Action that will be triggered when there is an alert.')),
      ]),
      AlertDescription: v.intersect([
        AlertDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the alert.')),
      ]),
      AlertArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the alert.'))]),
      AnomalyDetectorArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the detector to which the alert is attached.')),
      ]),
      AlertName: v.intersect([
        AlertNameSchema,
        v.pipe(v.any(), v.description('The name of the alert.')),
      ]),
      AlertSensitivityThreshold: v.intersect([
        SensitivityThresholdSchema,
        v.pipe(v.any(), v.description('The minimum severity for an anomaly to trigger the alert.')),
      ]),
      AlertType: v.intersect([
        AlertTypeSchema,
        v.pipe(v.any(), v.description('The type of the alert.')),
      ]),
      AlertStatus: v.intersect([
        AlertStatusSchema,
        v.pipe(v.any(), v.description('The status of the alert.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the alert was last modified.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the alert was created.')),
      ]),
      AlertFilters: v.intersect([
        AlertFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration of the alert filters, containing MetricList and DimensionFilter.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A configuration for Amazon SNS-integrated notifications.'),
)

export type Alert = v.InferOutput<typeof AlertSchema>

export const DescribeAlertResponseSchema = v.partial(
  v.object({
    Alert: v.intersect([
      AlertSchema,
      v.pipe(v.any(), v.description('Contains information about an alert.')),
    ]),
  }),
)

export type DescribeAlertResponse = v.InferOutput<typeof DescribeAlertResponseSchema>

export const TimestampStringSchema = v.pipe(
  v.string(),
  v.regex(
    /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
  ),
  v.maxCodePoints(60),
)

export type TimestampString = v.InferOutput<typeof TimestampStringSchema>

export const AnomalyDetectionTaskStatusSchema = v.picklist([
  'PENDING',
  'IN_PROGRESS',
  'COMPLETED',
  'FAILED',
  'FAILED_TO_SCHEDULE',
])

export type AnomalyDetectionTaskStatus = v.InferOutput<typeof AnomalyDetectionTaskStatusSchema>

export const AnomalyDetectionTaskStatusMessageSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type AnomalyDetectionTaskStatusMessage = v.InferOutput<
  typeof AnomalyDetectionTaskStatusMessageSchema
>

export const ExecutionStatusSchema = v.pipe(
  v.partial(
    v.object({
      Timestamp: v.intersect([
        TimestampStringSchema,
        v.pipe(v.any(), v.description("The run's timestamp.")),
      ]),
      Status: v.intersect([
        AnomalyDetectionTaskStatusSchema,
        v.pipe(v.any(), v.description("The run's status.")),
      ]),
      FailureReason: v.intersect([
        AnomalyDetectionTaskStatusMessageSchema,
        v.pipe(v.any(), v.description('The reason that the run failed, if applicable.')),
      ]),
    }),
  ),
  v.description('The status of an anomaly detector run.'),
)

export type ExecutionStatus = v.InferOutput<typeof ExecutionStatusSchema>

export const ExecutionListSchema = v.array(ExecutionStatusSchema)

export type ExecutionList = v.InferOutput<typeof ExecutionListSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(3000),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeAnomalyDetectionExecutionsResponseSchema = v.partial(
  v.object({
    ExecutionList: v.intersect([
      ExecutionListSchema,
      v.pipe(v.any(), v.description('A list of detection jobs.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description("The pagination token that's included if more results are available."),
      ),
    ]),
  }),
)

export type DescribeAnomalyDetectionExecutionsResponse = v.InferOutput<
  typeof DescribeAnomalyDetectionExecutionsResponseSchema
>

export const AnomalyDetectorNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type AnomalyDetectorName = v.InferOutput<typeof AnomalyDetectorNameSchema>

export const AnomalyDetectorDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type AnomalyDetectorDescription = v.InferOutput<typeof AnomalyDetectorDescriptionSchema>

export const AnomalyDetectorConfigSummarySchema = v.pipe(
  v.partial(
    v.object({
      AnomalyDetectorFrequency: v.intersect([
        FrequencySchema,
        v.pipe(
          v.any(),
          v.description('The interval at which the detector analyzes its source data.'),
        ),
      ]),
    }),
  ),
  v.description("Contains information about a detector's configuration."),
)

export type AnomalyDetectorConfigSummary = v.InferOutput<typeof AnomalyDetectorConfigSummarySchema>

export const AnomalyDetectorStatusSchema = v.picklist([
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
])

export type AnomalyDetectorStatus = v.InferOutput<typeof AnomalyDetectorStatusSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const KmsKeyArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
  ),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const AnomalyDetectorFailureTypeSchema = v.picklist([
  'ACTIVATION_FAILURE',
  'BACK_TEST_ACTIVATION_FAILURE',
  'DELETION_FAILURE',
  'DEACTIVATION_FAILURE',
])

export type AnomalyDetectorFailureType = v.InferOutput<typeof AnomalyDetectorFailureTypeSchema>

export const DescribeAnomalyDetectorResponseSchema = v.partial(
  v.object({
    AnomalyDetectorArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the detector.')),
    ]),
    AnomalyDetectorName: v.intersect([
      AnomalyDetectorNameSchema,
      v.pipe(v.any(), v.description('The name of the detector.')),
    ]),
    AnomalyDetectorDescription: v.intersect([
      AnomalyDetectorDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the detector.')),
    ]),
    AnomalyDetectorConfig: v.intersect([
      AnomalyDetectorConfigSummarySchema,
      v.pipe(v.any(), v.description("Contains information about the detector's configuration.")),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the detector was created.')),
    ]),
    LastModificationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the detector was last modified.')),
    ]),
    Status: v.intersect([
      AnomalyDetectorStatusSchema,
      v.pipe(v.any(), v.description('The status of the detector.')),
    ]),
    FailureReason: v.intersect([
      ErrorMessageSchema,
      v.pipe(v.any(), v.description('The reason that the detector failed.')),
    ]),
    KmsKeyArn: v.intersect([
      KmsKeyArnSchema,
      v.pipe(v.any(), v.description('The ARN of the KMS key to use to encrypt your data.')),
    ]),
    FailureType: v.intersect([
      AnomalyDetectorFailureTypeSchema,
      v.pipe(v.any(), v.description('The process that caused the detector to fail.')),
    ]),
  }),
)

export type DescribeAnomalyDetectorResponse = v.InferOutput<
  typeof DescribeAnomalyDetectorResponseSchema
>

export const MetricSetNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type MetricSetName = v.InferOutput<typeof MetricSetNameSchema>

export const MetricSetDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type MetricSetDescription = v.InferOutput<typeof MetricSetDescriptionSchema>

export const OffsetSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(432000))

export type Offset = v.InferOutput<typeof OffsetSchema>

export const MetricListSchema = v.pipe(v.array(MetricSchema), v.minLength(1))

export type MetricList = v.InferOutput<typeof MetricListSchema>

export const TimestampColumnSchema = v.pipe(
  v.partial(
    v.object({
      ColumnName: v.intersect([
        ColumnNameSchema,
        v.pipe(v.any(), v.description('The name of the timestamp column.')),
      ]),
      ColumnFormat: v.intersect([
        DateTimeFormatSchema,
        v.pipe(v.any(), v.description('The format of the timestamp column.')),
      ]),
    }),
  ),
  v.description('Contains information about the column used to track time in a source data file.'),
)

export type TimestampColumn = v.InferOutput<typeof TimestampColumnSchema>

export const DimensionListSchema = v.pipe(v.array(ColumnNameSchema), v.minLength(1))

export type DimensionList = v.InferOutput<typeof DimensionListSchema>

export const TimezoneSchema = v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(60))

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const MetricSourceSchema = v.pipe(
  v.partial(
    v.object({
      S3SourceConfig: S3SourceConfigSchema,
      AppFlowConfig: v.intersect([
        AppFlowConfigSchema,
        v.pipe(v.any(), v.description('Details about an AppFlow datasource.')),
      ]),
      CloudWatchConfig: v.intersect([
        CloudWatchConfigSchema,
        v.pipe(v.any(), v.description('Details about an Amazon CloudWatch monitoring datasource.')),
      ]),
      RDSSourceConfig: v.intersect([
        RDSSourceConfigSchema,
        v.pipe(
          v.any(),
          v.description('Details about an Amazon Relational Database Service (RDS) datasource.'),
        ),
      ]),
      RedshiftSourceConfig: v.intersect([
        RedshiftSourceConfigSchema,
        v.pipe(v.any(), v.description('Details about an Amazon Redshift database datasource.')),
      ]),
      AthenaSourceConfig: v.intersect([
        AthenaSourceConfigSchema,
        v.pipe(v.any(), v.description('Details about an Amazon Athena datasource.')),
      ]),
    }),
  ),
  v.description('Contains information about source data used to generate metrics.'),
)

export type MetricSource = v.InferOutput<typeof MetricSourceSchema>

export const MetricSetDimensionFilterListSchema = v.array(MetricSetDimensionFilterSchema)

export type MetricSetDimensionFilterList = v.InferOutput<typeof MetricSetDimensionFilterListSchema>

export const DescribeMetricSetResponseSchema = v.partial(
  v.object({
    MetricSetArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the dataset.')),
    ]),
    AnomalyDetectorArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the detector that contains the dataset.')),
    ]),
    MetricSetName: v.intersect([
      MetricSetNameSchema,
      v.pipe(v.any(), v.description('The name of the dataset.')),
    ]),
    MetricSetDescription: v.intersect([
      MetricSetDescriptionSchema,
      v.pipe(v.any(), v.description("The dataset's description.")),
    ]),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the dataset was created.')),
    ]),
    LastModificationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the dataset was last modified.')),
    ]),
    Offset: v.intersect([
      OffsetSchema,
      v.pipe(
        v.any(),
        v.description(
          'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        ),
      ),
    ]),
    MetricList: v.intersect([
      MetricListSchema,
      v.pipe(v.any(), v.description('A list of the metrics defined by the dataset.')),
    ]),
    TimestampColumn: v.intersect([
      TimestampColumnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains information about the column used for tracking time in your source data.',
        ),
      ),
    ]),
    DimensionList: v.intersect([
      DimensionListSchema,
      v.pipe(v.any(), v.description('A list of the dimensions chosen for analysis.')),
    ]),
    MetricSetFrequency: v.intersect([
      FrequencySchema,
      v.pipe(
        v.any(),
        v.description('The interval at which the data will be analyzed for anomalies.'),
      ),
    ]),
    Timezone: v.intersect([
      TimezoneSchema,
      v.pipe(v.any(), v.description("The time zone in which the dataset's data was recorded.")),
    ]),
    MetricSource: v.intersect([
      MetricSourceSchema,
      v.pipe(v.any(), v.description("Contains information about the dataset's source data.")),
    ]),
    DimensionFilterList: v.intersect([
      MetricSetDimensionFilterListSchema,
      v.pipe(
        v.any(),
        v.description('The dimensions and their values that were used to filter the dataset.'),
      ),
    ]),
  }),
)

export type DescribeMetricSetResponse = v.InferOutput<typeof DescribeMetricSetResponseSchema>

export const StringAttributeValueSchema = v.string()

export type StringAttributeValue = v.InferOutput<typeof StringAttributeValueSchema>

export const NumberAttributeValueSchema = v.string()

export type NumberAttributeValue = v.InferOutput<typeof NumberAttributeValueSchema>

export const BinaryAttributeValueSchema = v.string()

export type BinaryAttributeValue = v.InferOutput<typeof BinaryAttributeValueSchema>

export const StringListAttributeValueSchema = v.array(StringAttributeValueSchema)

export type StringListAttributeValue = v.InferOutput<typeof StringListAttributeValueSchema>

export const NumberListAttributeValueSchema = v.array(NumberAttributeValueSchema)

export type NumberListAttributeValue = v.InferOutput<typeof NumberListAttributeValueSchema>

export const BinaryListAttributeValueSchema = v.array(BinaryAttributeValueSchema)

export type BinaryListAttributeValue = v.InferOutput<typeof BinaryListAttributeValueSchema>

export const AttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      S: v.intersect([StringAttributeValueSchema, v.pipe(v.any(), v.description('A string.'))]),
      N: v.intersect([NumberAttributeValueSchema, v.pipe(v.any(), v.description('A number.'))]),
      B: v.intersect([
        BinaryAttributeValueSchema,
        v.pipe(v.any(), v.description('A binary value.')),
      ]),
      SS: v.intersect([
        StringListAttributeValueSchema,
        v.pipe(v.any(), v.description('A list of strings.')),
      ]),
      NS: v.intersect([
        NumberListAttributeValueSchema,
        v.pipe(v.any(), v.description('A list of numbers.')),
      ]),
      BS: v.intersect([
        BinaryListAttributeValueSchema,
        v.pipe(v.any(), v.description('A list of binary values.')),
      ]),
    }),
  ),
  v.description('An attribute value.'),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const ConfidenceSchema = v.picklist(['HIGH', 'LOW', 'NONE'])

export type Confidence = v.InferOutput<typeof ConfidenceSchema>

export const MessageSchema = v.string()

export type Message = v.InferOutput<typeof MessageSchema>

export const DetectedFieldSchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([
        AttributeValueSchema,
        v.pipe(v.any(), v.description("The field's value.")),
      ]),
      Confidence: v.intersect([
        ConfidenceSchema,
        v.pipe(v.any(), v.description("The field's confidence.")),
      ]),
      Message: v.intersect([MessageSchema, v.pipe(v.any(), v.description("The field's message."))]),
    }),
  ),
  v.description('An inferred field.'),
)

export type DetectedField = v.InferOutput<typeof DetectedFieldSchema>

export const DetectedCsvFormatDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      FileCompression: v.intersect([
        DetectedFieldSchema,
        v.pipe(v.any(), v.description("The format's file compression.")),
      ]),
      Charset: v.intersect([
        DetectedFieldSchema,
        v.pipe(v.any(), v.description("The format's charset.")),
      ]),
      ContainsHeader: v.intersect([
        DetectedFieldSchema,
        v.pipe(v.any(), v.description('Whether the format includes a header.')),
      ]),
      Delimiter: v.intersect([
        DetectedFieldSchema,
        v.pipe(v.any(), v.description("The format's delimiter.")),
      ]),
      HeaderList: v.intersect([
        DetectedFieldSchema,
        v.pipe(v.any(), v.description("The format's header list.")),
      ]),
      QuoteSymbol: v.intersect([
        DetectedFieldSchema,
        v.pipe(v.any(), v.description("The format's quote symbol.")),
      ]),
    }),
  ),
  v.description('Properties of an inferred CSV format.'),
)

export type DetectedCsvFormatDescriptor = v.InferOutput<typeof DetectedCsvFormatDescriptorSchema>

export const DetectedJsonFormatDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      FileCompression: v.intersect([
        DetectedFieldSchema,
        v.pipe(v.any(), v.description("The format's file compression.")),
      ]),
      Charset: v.intersect([
        DetectedFieldSchema,
        v.pipe(v.any(), v.description("The format's character set.")),
      ]),
    }),
  ),
  v.description('A detected JSON format descriptor.'),
)

export type DetectedJsonFormatDescriptor = v.InferOutput<typeof DetectedJsonFormatDescriptorSchema>

export const DetectedFileFormatDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      CsvFormatDescriptor: v.intersect([
        DetectedCsvFormatDescriptorSchema,
        v.pipe(v.any(), v.description('Details about a CSV format.')),
      ]),
      JsonFormatDescriptor: v.intersect([
        DetectedJsonFormatDescriptorSchema,
        v.pipe(v.any(), v.description('Details about a JSON format.')),
      ]),
    }),
  ),
  v.description('Properties of an inferred data format.'),
)

export type DetectedFileFormatDescriptor = v.InferOutput<typeof DetectedFileFormatDescriptorSchema>

export const DetectedS3SourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      FileFormatDescriptor: v.intersect([
        DetectedFileFormatDescriptorSchema,
        v.pipe(v.any(), v.description("The source's file format descriptor.")),
      ]),
    }),
  ),
  v.description('An inferred source configuration.'),
)

export type DetectedS3SourceConfig = v.InferOutput<typeof DetectedS3SourceConfigSchema>

export const DetectedMetricSourceSchema = v.pipe(
  v.partial(
    v.object({
      S3SourceConfig: v.intersect([
        DetectedS3SourceConfigSchema,
        v.pipe(v.any(), v.description("The data source's source configuration.")),
      ]),
    }),
  ),
  v.description('An inferred data source.'),
)

export type DetectedMetricSource = v.InferOutput<typeof DetectedMetricSourceSchema>

export const DetectedMetricSetConfigSchema = v.pipe(
  v.partial(
    v.object({
      Offset: v.intersect([
        DetectedFieldSchema,
        v.pipe(v.any(), v.description("The dataset's offset.")),
      ]),
      MetricSetFrequency: v.intersect([
        DetectedFieldSchema,
        v.pipe(v.any(), v.description("The dataset's interval.")),
      ]),
      MetricSource: v.intersect([
        DetectedMetricSourceSchema,
        v.pipe(v.any(), v.description("The dataset's data source.")),
      ]),
    }),
  ),
  v.description('An inferred dataset configuration.'),
)

export type DetectedMetricSetConfig = v.InferOutput<typeof DetectedMetricSetConfigSchema>

export const DetectMetricSetConfigResponseSchema = v.partial(
  v.object({
    DetectedMetricSetConfig: v.intersect([
      DetectedMetricSetConfigSchema,
      v.pipe(v.any(), v.description('The inferred dataset configuration for the datasource.')),
    ]),
  }),
)

export type DetectMetricSetConfigResponse = v.InferOutput<
  typeof DetectMetricSetConfigResponseSchema
>

export const AutoDetectionS3SourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      TemplatedPathList: v.intersect([
        TemplatedPathListSchema,
        v.pipe(v.any(), v.description("The config's templated path list.")),
      ]),
      HistoricalDataPathList: v.intersect([
        HistoricalDataPathListSchema,
        v.pipe(v.any(), v.description("The config's historical data path list.")),
      ]),
    }),
  ),
  v.description('An auto detection source config.'),
)

export type AutoDetectionS3SourceConfig = v.InferOutput<typeof AutoDetectionS3SourceConfigSchema>

export const UUIDSchema = v.pipe(
  v.string(),
  v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
  v.maxCodePoints(63),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const ScoreSchema = v.pipe(v.number(), v.minValue(0), v.maxValue(100))

export type Score = v.InferOutput<typeof ScoreSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const DimensionValueContributionSchema = v.pipe(
  v.partial(
    v.object({
      DimensionValue: v.intersect([
        DimensionValueSchema,
        v.pipe(v.any(), v.description('The value of the dimension.')),
      ]),
      ContributionScore: v.intersect([
        ScoreSchema,
        v.pipe(v.any(), v.description('The severity score of the value.')),
      ]),
    }),
  ),
  v.description('The severity of a value of a dimension that contributed to an anomaly.'),
)

export type DimensionValueContribution = v.InferOutput<typeof DimensionValueContributionSchema>

export const DimensionValueContributionListSchema = v.array(DimensionValueContributionSchema)

export type DimensionValueContributionList = v.InferOutput<
  typeof DimensionValueContributionListSchema
>

export const DimensionContributionSchema = v.pipe(
  v.partial(
    v.object({
      DimensionName: v.intersect([
        ColumnNameSchema,
        v.pipe(v.any(), v.description('The name of the dimension.')),
      ]),
      DimensionValueContributionList: v.intersect([
        DimensionValueContributionListSchema,
        v.pipe(
          v.any(),
          v.description('A list of dimension values that contributed to the anomaly.'),
        ),
      ]),
    }),
  ),
  v.description('Details about a dimension that contributed to an anomaly.'),
)

export type DimensionContribution = v.InferOutput<typeof DimensionContributionSchema>

export const DimensionContributionListSchema = v.array(DimensionContributionSchema)

export type DimensionContributionList = v.InferOutput<typeof DimensionContributionListSchema>

export const ContributionMatrixSchema = v.pipe(
  v.partial(
    v.object({
      DimensionContributionList: v.intersect([
        DimensionContributionListSchema,
        v.pipe(v.any(), v.description('A list of contributing dimensions.')),
      ]),
    }),
  ),
  v.description('Details about dimensions that contributed to an anomaly.'),
)

export type ContributionMatrix = v.InferOutput<typeof ContributionMatrixSchema>

export const MetricLevelImpactSchema = v.pipe(
  v.partial(
    v.object({
      MetricName: v.intersect([
        MetricNameSchema,
        v.pipe(v.any(), v.description('The name of the measure.')),
      ]),
      NumTimeSeries: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of anomalous metrics for the measure.')),
      ]),
      ContributionMatrix: v.intersect([
        ContributionMatrixSchema,
        v.pipe(
          v.any(),
          v.description('Details about the dimensions that contributed to the anomaly.'),
        ),
      ]),
    }),
  ),
  v.description('Details about a measure affected by an anomaly.'),
)

export type MetricLevelImpact = v.InferOutput<typeof MetricLevelImpactSchema>

export const MetricLevelImpactListSchema = v.array(MetricLevelImpactSchema)

export type MetricLevelImpactList = v.InferOutput<typeof MetricLevelImpactListSchema>

export const AnomalyGroupSchema = v.pipe(
  v.partial(
    v.object({
      StartTime: v.intersect([
        TimestampStringSchema,
        v.pipe(v.any(), v.description('The start time for the group.')),
      ]),
      EndTime: v.intersect([
        TimestampStringSchema,
        v.pipe(v.any(), v.description('The end time for the group.')),
      ]),
      AnomalyGroupId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The ID of the anomaly group.')),
      ]),
      AnomalyGroupScore: v.intersect([
        ScoreSchema,
        v.pipe(v.any(), v.description('The severity score of the group.')),
      ]),
      PrimaryMetricName: v.intersect([
        MetricNameSchema,
        v.pipe(v.any(), v.description('The name of the primary affected measure for the group.')),
      ]),
      MetricLevelImpactList: v.intersect([
        MetricLevelImpactListSchema,
        v.pipe(v.any(), v.description('A list of measures affected by the anomaly.')),
      ]),
    }),
  ),
  v.description('A group of anomalous metrics'),
)

export type AnomalyGroup = v.InferOutput<typeof AnomalyGroupSchema>

export const GetAnomalyGroupResponseSchema = v.partial(
  v.object({
    AnomalyGroup: v.intersect([
      AnomalyGroupSchema,
      v.pipe(v.any(), v.description('Details about the anomaly group.')),
    ]),
  }),
)

export type GetAnomalyGroupResponse = v.InferOutput<typeof GetAnomalyGroupResponseSchema>

export const DataQualityMetricTypeSchema = v.picklist([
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
])

export type DataQualityMetricType = v.InferOutput<typeof DataQualityMetricTypeSchema>

export const DataQualityMetricDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DataQualityMetricDescription = v.InferOutput<typeof DataQualityMetricDescriptionSchema>

export const RelatedColumnNameSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type RelatedColumnName = v.InferOutput<typeof RelatedColumnNameSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const DataQualityMetricSchema = v.pipe(
  v.partial(
    v.object({
      MetricType: v.intersect([
        DataQualityMetricTypeSchema,
        v.pipe(v.any(), v.description('The name of the data quality metric.')),
      ]),
      MetricDescription: v.intersect([
        DataQualityMetricDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the data quality metric.')),
      ]),
      RelatedColumnName: v.intersect([
        RelatedColumnNameSchema,
        v.pipe(v.any(), v.description('The column that is being monitored.')),
      ]),
      MetricValue: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The value of the data quality metric.')),
      ]),
    }),
  ),
  v.description(
    'An array that describes a data quality metric. Each <code>DataQualityMetric</code> object contains the data quality metric name, its value, a description of the metric, and the affected column.',
  ),
)

export type DataQualityMetric = v.InferOutput<typeof DataQualityMetricSchema>

export const DataQualityMetricListSchema = v.array(DataQualityMetricSchema)

export type DataQualityMetricList = v.InferOutput<typeof DataQualityMetricListSchema>

export const MetricSetDataQualityMetricSchema = v.pipe(
  v.partial(
    v.object({
      MetricSetArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the data quality metric array.'),
        ),
      ]),
      DataQualityMetricList: v.intersect([
        DataQualityMetricListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array of data quality metrics contained in the data quality metric set.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An array of <code>DataQualityMetric</code> objects that describes one or more data quality metrics.',
  ),
)

export type MetricSetDataQualityMetric = v.InferOutput<typeof MetricSetDataQualityMetricSchema>

export const MetricSetDataQualityMetricListSchema = v.array(MetricSetDataQualityMetricSchema)

export type MetricSetDataQualityMetricList = v.InferOutput<
  typeof MetricSetDataQualityMetricListSchema
>

export const AnomalyDetectorDataQualityMetricSchema = v.pipe(
  v.partial(
    v.object({
      StartTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The start time for the data quality metrics collection.')),
      ]),
      MetricSetDataQualityMetricList: v.intersect([
        MetricSetDataQualityMetricListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>DataQualityMetricList</code> objects. Each object in the array contains information about a data quality metric.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Aggregated details about the data quality metrics collected for the <code>AnomalyDetectorArn</code> provided in the <a>GetDataQualityMetrics</a> object.',
  ),
)

export type AnomalyDetectorDataQualityMetric = v.InferOutput<
  typeof AnomalyDetectorDataQualityMetricSchema
>

export const AnomalyDetectorDataQualityMetricListSchema = v.array(
  AnomalyDetectorDataQualityMetricSchema,
)

export type AnomalyDetectorDataQualityMetricList = v.InferOutput<
  typeof AnomalyDetectorDataQualityMetricListSchema
>

export const GetDataQualityMetricsResponseSchema = v.partial(
  v.object({
    AnomalyDetectorDataQualityMetricList: v.intersect([
      AnomalyDetectorDataQualityMetricListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the data quality metrics for the <code>AnomalyDetectorArn</code> that you requested.',
        ),
      ),
    ]),
  }),
)

export type GetDataQualityMetricsResponse = v.InferOutput<
  typeof GetDataQualityMetricsResponseSchema
>

export const TimeSeriesIdSchema = v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(520))

export type TimeSeriesId = v.InferOutput<typeof TimeSeriesIdSchema>

export const TimeSeriesFeedbackSchema = v.pipe(
  v.partial(
    v.object({
      TimeSeriesId: v.intersect([
        TimeSeriesIdSchema,
        v.pipe(v.any(), v.description('The ID of the metric.')),
      ]),
      IsAnomaly: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Feedback on whether the metric is a legitimate anomaly.')),
      ]),
    }),
  ),
  v.description('Details about feedback submitted for an anomalous metric.'),
)

export type TimeSeriesFeedback = v.InferOutput<typeof TimeSeriesFeedbackSchema>

export const TimeSeriesFeedbackListSchema = v.array(TimeSeriesFeedbackSchema)

export type TimeSeriesFeedbackList = v.InferOutput<typeof TimeSeriesFeedbackListSchema>

export const GetFeedbackResponseSchema = v.partial(
  v.object({
    AnomalyGroupTimeSeriesFeedback: v.intersect([
      TimeSeriesFeedbackListSchema,
      v.pipe(v.any(), v.description('Feedback for an anomalous metric.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description("The pagination token that's included if more results are available."),
      ),
    ]),
  }),
)

export type GetFeedbackResponse = v.InferOutput<typeof GetFeedbackResponseSchema>

export const HeaderValueSchema = v.string()

export type HeaderValue = v.InferOutput<typeof HeaderValueSchema>

export const HeaderValueListSchema = v.array(HeaderValueSchema)

export type HeaderValueList = v.InferOutput<typeof HeaderValueListSchema>

export const DataItemSchema = v.string()

export type DataItem = v.InferOutput<typeof DataItemSchema>

export const SampleRowSchema = v.array(DataItemSchema)

export type SampleRow = v.InferOutput<typeof SampleRowSchema>

export const SampleRowsSchema = v.array(SampleRowSchema)

export type SampleRows = v.InferOutput<typeof SampleRowsSchema>

export const GetSampleDataResponseSchema = v.partial(
  v.object({
    HeaderValues: v.intersect([
      HeaderValueListSchema,
      v.pipe(v.any(), v.description('A list of header labels for the records.')),
    ]),
    SampleRows: v.intersect([
      SampleRowsSchema,
      v.pipe(v.any(), v.description('A list of records.')),
    ]),
  }),
)

export type GetSampleDataResponse = v.InferOutput<typeof GetSampleDataResponseSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const AlertSummarySchema = v.pipe(
  v.partial(
    v.object({
      AlertArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the alert.'))]),
      AnomalyDetectorArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the detector to which the alert is attached.')),
      ]),
      AlertName: v.intersect([
        AlertNameSchema,
        v.pipe(v.any(), v.description('The name of the alert.')),
      ]),
      AlertSensitivityThreshold: v.intersect([
        SensitivityThresholdSchema,
        v.pipe(v.any(), v.description('The minimum severity for an anomaly to trigger the alert.')),
      ]),
      AlertType: v.intersect([
        AlertTypeSchema,
        v.pipe(v.any(), v.description('The type of the alert.')),
      ]),
      AlertStatus: v.intersect([
        AlertStatusSchema,
        v.pipe(v.any(), v.description('The status of the alert.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the alert was last modified.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the alert was created.')),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alert\'s <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description("Provides a summary of an alert's configuration."),
)

export type AlertSummary = v.InferOutput<typeof AlertSummarySchema>

export const AlertSummaryListSchema = v.array(AlertSummarySchema)

export type AlertSummaryList = v.InferOutput<typeof AlertSummaryListSchema>

export const ListAlertsResponseSchema = v.partial(
  v.object({
    AlertSummaryList: v.intersect([
      AlertSummaryListSchema,
      v.pipe(v.any(), v.description('Contains information about an alert.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the response is truncated, the service returns this token. To retrieve the next set of results, use this token in the next request.',
        ),
      ),
    ]),
  }),
)

export type ListAlertsResponse = v.InferOutput<typeof ListAlertsResponseSchema>

export const AnomalyDetectorSummarySchema = v.pipe(
  v.partial(
    v.object({
      AnomalyDetectorArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the detector.')),
      ]),
      AnomalyDetectorName: v.intersect([
        AnomalyDetectorNameSchema,
        v.pipe(v.any(), v.description('The name of the detector.')),
      ]),
      AnomalyDetectorDescription: v.intersect([
        AnomalyDetectorDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the detector.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the detector was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the detector was last modified.')),
      ]),
      Status: v.intersect([
        AnomalyDetectorStatusSchema,
        v.pipe(v.any(), v.description('The status of detector.')),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The detector\'s <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about an an anomaly detector.'),
)

export type AnomalyDetectorSummary = v.InferOutput<typeof AnomalyDetectorSummarySchema>

export const AnomalyDetectorSummaryListSchema = v.array(AnomalyDetectorSummarySchema)

export type AnomalyDetectorSummaryList = v.InferOutput<typeof AnomalyDetectorSummaryListSchema>

export const ListAnomalyDetectorsResponseSchema = v.partial(
  v.object({
    AnomalyDetectorSummaryList: v.intersect([
      AnomalyDetectorSummaryListSchema,
      v.pipe(
        v.any(),
        v.description('A list of anomaly detectors in the account in the current region.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the response is truncated, the service returns this token. To retrieve the next set of results, use the token in the next request.',
        ),
      ),
    ]),
  }),
)

export type ListAnomalyDetectorsResponse = v.InferOutput<typeof ListAnomalyDetectorsResponseSchema>

export const RelationshipTypeSchema = v.picklist([
  'CAUSE_OF_INPUT_ANOMALY_GROUP',
  'EFFECT_OF_INPUT_ANOMALY_GROUP',
])

export type RelationshipType = v.InferOutput<typeof RelationshipTypeSchema>

export const MetricChangePercentageSchema = v.pipe(v.number(), v.minValue(0), v.maxValue(100))

export type MetricChangePercentage = v.InferOutput<typeof MetricChangePercentageSchema>

export const InterMetricImpactDetailsSchema = v.pipe(
  v.partial(
    v.object({
      MetricName: v.intersect([
        MetricNameSchema,
        v.pipe(v.any(), v.description('The name of the measure.')),
      ]),
      AnomalyGroupId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The ID of the anomaly group.')),
      ]),
      RelationshipType: v.intersect([
        RelationshipTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether a measure is a potential cause of the anomaly group (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>), or whether the measure is impacted by the anomaly group (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>).',
          ),
        ),
      ]),
      ContributionPercentage: v.intersect([
        MetricChangePercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'For potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>), the percentage contribution the measure has in causing the anomalies.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Aggregated details about the measures contributing to the anomaly group, and the measures potentially impacted by the anomaly group.</p> <p/>',
  ),
)

export type InterMetricImpactDetails = v.InferOutput<typeof InterMetricImpactDetailsSchema>

export const InterMetricImpactListSchema = v.array(InterMetricImpactDetailsSchema)

export type InterMetricImpactList = v.InferOutput<typeof InterMetricImpactListSchema>

export const ListAnomalyGroupRelatedMetricsResponseSchema = v.partial(
  v.object({
    InterMetricImpactList: v.intersect([
      InterMetricImpactListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Aggregated details about the measures contributing to the anomaly group, and the measures potentially impacted by the anomaly group.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description("The pagination token that's included if more results are available."),
      ),
    ]),
  }),
)

export type ListAnomalyGroupRelatedMetricsResponse = v.InferOutput<
  typeof ListAnomalyGroupRelatedMetricsResponseSchema
>

export const AnomalyGroupSummarySchema = v.pipe(
  v.partial(
    v.object({
      StartTime: v.intersect([
        TimestampStringSchema,
        v.pipe(v.any(), v.description('The start time for the group.')),
      ]),
      EndTime: v.intersect([
        TimestampStringSchema,
        v.pipe(v.any(), v.description('The end time for the group.')),
      ]),
      AnomalyGroupId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The ID of the anomaly group.')),
      ]),
      AnomalyGroupScore: v.intersect([
        ScoreSchema,
        v.pipe(v.any(), v.description('The severity score of the group.')),
      ]),
      PrimaryMetricName: v.intersect([
        MetricNameSchema,
        v.pipe(v.any(), v.description('The name of the primary affected measure for the group.')),
      ]),
    }),
  ),
  v.description('Details about a group of anomalous metrics.'),
)

export type AnomalyGroupSummary = v.InferOutput<typeof AnomalyGroupSummarySchema>

export const AnomalyGroupSummaryListSchema = v.array(AnomalyGroupSummarySchema)

export type AnomalyGroupSummaryList = v.InferOutput<typeof AnomalyGroupSummaryListSchema>

export const ItemizedMetricStatsSchema = v.pipe(
  v.partial(
    v.object({
      MetricName: v.intersect([
        ColumnNameSchema,
        v.pipe(v.any(), v.description('The name of the measure.')),
      ]),
      OccurrenceCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of times that the measure appears.')),
      ]),
    }),
  ),
  v.description('Aggregated statistics about a measure affected by an anomaly.'),
)

export type ItemizedMetricStats = v.InferOutput<typeof ItemizedMetricStatsSchema>

export const ItemizedMetricStatsListSchema = v.array(ItemizedMetricStatsSchema)

export type ItemizedMetricStatsList = v.InferOutput<typeof ItemizedMetricStatsListSchema>

export const AnomalyGroupStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      EvaluationStartDate: v.intersect([
        TimestampStringSchema,
        v.pipe(v.any(), v.description('The start of the time range that was searched.')),
      ]),
      TotalCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of groups found.')),
      ]),
      ItemizedMetricStatsList: v.intersect([
        ItemizedMetricStatsListSchema,
        v.pipe(v.any(), v.description('Statistics for individual metrics within the group.')),
      ]),
    }),
  ),
  v.description('Aggregated statistics for a group of anomalous metrics.'),
)

export type AnomalyGroupStatistics = v.InferOutput<typeof AnomalyGroupStatisticsSchema>

export const ListAnomalyGroupSummariesResponseSchema = v.partial(
  v.object({
    AnomalyGroupSummaryList: v.intersect([
      AnomalyGroupSummaryListSchema,
      v.pipe(v.any(), v.description('A list of anomaly group summaries.')),
    ]),
    AnomalyGroupStatistics: v.intersect([
      AnomalyGroupStatisticsSchema,
      v.pipe(v.any(), v.description('Aggregated details about the anomaly groups.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description("The pagination token that's included if more results are available."),
      ),
    ]),
  }),
)

export type ListAnomalyGroupSummariesResponse = v.InferOutput<
  typeof ListAnomalyGroupSummariesResponseSchema
>

export const TimestampListSchema = v.array(TimestampStringSchema)

export type TimestampList = v.InferOutput<typeof TimestampListSchema>

export const DimensionNameValueSchema = v.pipe(
  v.object({
    DimensionName: v.intersect([
      ColumnNameSchema,
      v.pipe(v.any(), v.description('The name of the dimension.')),
    ]),
    DimensionValue: v.intersect([
      DimensionValueSchema,
      v.pipe(v.any(), v.description('The value of the dimension.')),
    ]),
  }),
  v.description('A dimension name and value.'),
)

export type DimensionNameValue = v.InferOutput<typeof DimensionNameValueSchema>

export const DimensionNameValueListSchema = v.array(DimensionNameValueSchema)

export type DimensionNameValueList = v.InferOutput<typeof DimensionNameValueListSchema>

export const MetricValueSchema = v.number()

export type MetricValue = v.InferOutput<typeof MetricValueSchema>

export const MetricValueListSchema = v.array(MetricValueSchema)

export type MetricValueList = v.InferOutput<typeof MetricValueListSchema>

export const TimeSeriesSchema = v.pipe(
  v.object({
    TimeSeriesId: v.intersect([
      TimeSeriesIdSchema,
      v.pipe(v.any(), v.description('The ID of the metric.')),
    ]),
    DimensionList: v.intersect([
      DimensionNameValueListSchema,
      v.pipe(v.any(), v.description('The dimensions of the metric.')),
    ]),
    MetricValueList: v.intersect([
      MetricValueListSchema,
      v.pipe(v.any(), v.description('The values for the metric.')),
    ]),
  }),
  v.description(
    'Details about a metric. A metric is an aggregation of the values of a measure for a dimension value, such as <i>availability</i> in the <i>us-east-1</i> Region.',
  ),
)

export type TimeSeries = v.InferOutput<typeof TimeSeriesSchema>

export const TimeSeriesListSchema = v.array(TimeSeriesSchema)

export type TimeSeriesList = v.InferOutput<typeof TimeSeriesListSchema>

export const ListAnomalyGroupTimeSeriesResponseSchema = v.partial(
  v.object({
    AnomalyGroupId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('The ID of the anomaly group.')),
    ]),
    MetricName: v.intersect([
      MetricNameSchema,
      v.pipe(v.any(), v.description('The name of the measure field.')),
    ]),
    TimestampList: v.intersect([
      TimestampListSchema,
      v.pipe(v.any(), v.description('Timestamps for the anomalous metrics.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description("The pagination token that's included if more results are available."),
      ),
    ]),
    TimeSeriesList: v.intersect([
      TimeSeriesListSchema,
      v.pipe(v.any(), v.description('A list of anomalous metrics.')),
    ]),
  }),
)

export type ListAnomalyGroupTimeSeriesResponse = v.InferOutput<
  typeof ListAnomalyGroupTimeSeriesResponseSchema
>

export const MetricSetSummarySchema = v.pipe(
  v.partial(
    v.object({
      MetricSetArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the dataset.')),
      ]),
      AnomalyDetectorArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the detector to which the dataset belongs.')),
      ]),
      MetricSetDescription: v.intersect([
        MetricSetDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the dataset.')),
      ]),
      MetricSetName: v.intersect([
        MetricSetNameSchema,
        v.pipe(v.any(), v.description('The name of the dataset.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the dataset was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the dataset was last modified.')),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The dataset\'s <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a dataset.'),
)

export type MetricSetSummary = v.InferOutput<typeof MetricSetSummarySchema>

export const MetricSetSummaryListSchema = v.array(MetricSetSummarySchema)

export type MetricSetSummaryList = v.InferOutput<typeof MetricSetSummaryListSchema>

export const ListMetricSetsResponseSchema = v.partial(
  v.object({
    MetricSetSummaryList: v.intersect([
      MetricSetSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the datasets in the AWS Region, with configuration details for each.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the response is truncated, the list call returns this token. To retrieve the next set of results, use the token in the next list request. ',
        ),
      ),
    ]),
  }),
)

export type ListMetricSetsResponse = v.InferOutput<typeof ListMetricSetsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description("The resource's tags."))]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PutFeedbackResponseSchema = v.partial(v.object({}))

export type PutFeedbackResponse = v.InferOutput<typeof PutFeedbackResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateAlertResponseSchema = v.partial(
  v.object({
    AlertArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the updated alert.')),
    ]),
  }),
)

export type UpdateAlertResponse = v.InferOutput<typeof UpdateAlertResponseSchema>

export const UpdateAnomalyDetectorResponseSchema = v.partial(
  v.object({
    AnomalyDetectorArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the updated detector.')),
    ]),
  }),
)

export type UpdateAnomalyDetectorResponse = v.InferOutput<
  typeof UpdateAnomalyDetectorResponseSchema
>

export const UpdateMetricSetResponseSchema = v.partial(
  v.object({
    MetricSetArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the dataset.')),
    ]),
  }),
)

export type UpdateMetricSetResponse = v.InferOutput<typeof UpdateMetricSetResponseSchema>

export const ActivateAnomalyDetectorRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the anomaly detector.')),
  ]),
})

export type ActivateAnomalyDetectorRequest = v.InferOutput<
  typeof ActivateAnomalyDetectorRequestSchema
>

export const AnomalyDetectorConfigSchema = v.pipe(
  v.partial(
    v.object({
      AnomalyDetectorFrequency: v.intersect([
        FrequencySchema,
        v.pipe(
          v.any(),
          v.description('The frequency at which the detector analyzes its source data.'),
        ),
      ]),
    }),
  ),
  v.description("Contains information about a detector's configuration."),
)

export type AnomalyDetectorConfig = v.InferOutput<typeof AnomalyDetectorConfigSchema>

export const AnomalyGroupTimeSeriesSchema = v.pipe(
  v.object({
    AnomalyGroupId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('The ID of the anomaly group.')),
    ]),
    TimeSeriesId: v.optional(
      v.intersect([TimeSeriesIdSchema, v.pipe(v.any(), v.description('The ID of the metric.'))]),
    ),
  }),
  v.description('An anomalous metric in an anomaly group.'),
)

export type AnomalyGroupTimeSeries = v.InferOutput<typeof AnomalyGroupTimeSeriesSchema>

export const AnomalyGroupTimeSeriesFeedbackSchema = v.pipe(
  v.object({
    AnomalyGroupId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('The ID of the anomaly group.')),
    ]),
    TimeSeriesId: v.intersect([
      TimeSeriesIdSchema,
      v.pipe(v.any(), v.description('The ID of the metric.')),
    ]),
    IsAnomaly: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Feedback on whether the metric is a legitimate anomaly.')),
    ]),
  }),
  v.description('Feedback for an anomalous metric.'),
)

export type AnomalyGroupTimeSeriesFeedback = v.InferOutput<
  typeof AnomalyGroupTimeSeriesFeedbackSchema
>

export const AutoDetectionMetricSourceSchema = v.pipe(
  v.partial(
    v.object({
      S3SourceConfig: v.intersect([
        AutoDetectionS3SourceConfigSchema,
        v.pipe(v.any(), v.description("The source's source config.")),
      ]),
    }),
  ),
  v.description('An auto detection metric source.'),
)

export type AutoDetectionMetricSource = v.InferOutput<typeof AutoDetectionMetricSourceSchema>

export const BackTestAnomalyDetectorRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the anomaly detector.')),
  ]),
})

export type BackTestAnomalyDetectorRequest = v.InferOutput<
  typeof BackTestAnomalyDetectorRequestSchema
>

export const CreateAlertRequestSchema = v.object({
  AlertName: v.intersect([
    AlertNameSchema,
    v.pipe(v.any(), v.description('The name of the alert.')),
  ]),
  AlertSensitivityThreshold: v.optional(
    v.intersect([
      SensitivityThresholdSchema,
      v.pipe(
        v.any(),
        v.description('An integer from 0 to 100 specifying the alert sensitivity threshold.'),
      ),
    ]),
  ),
  AlertDescription: v.optional(
    v.intersect([
      AlertDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the alert.')),
    ]),
  ),
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the detector to which the alert is attached.')),
  ]),
  Action: v.intersect([
    ActionSchema,
    v.pipe(v.any(), v.description('Action that will be triggered when there is an alert.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
        ),
      ),
    ]),
  ),
  AlertFilters: v.optional(
    v.intersect([
      AlertFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration of the alert filters, containing MetricList and DimensionFilterList.',
        ),
      ),
    ]),
  ),
})

export type CreateAlertRequest = v.InferOutput<typeof CreateAlertRequestSchema>

export const CreateAnomalyDetectorRequestSchema = v.object({
  AnomalyDetectorName: v.intersect([
    AnomalyDetectorNameSchema,
    v.pipe(v.any(), v.description('The name of the detector.')),
  ]),
  AnomalyDetectorDescription: v.optional(
    v.intersect([
      AnomalyDetectorDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the detector.')),
    ]),
  ),
  AnomalyDetectorConfig: v.intersect([
    AnomalyDetectorConfigSchema,
    v.pipe(
      v.any(),
      v.description('Contains information about the configuration of the anomaly detector.'),
    ),
  ]),
  KmsKeyArn: v.optional(
    v.intersect([
      KmsKeyArnSchema,
      v.pipe(v.any(), v.description('The ARN of the KMS key to use to encrypt your data.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
        ),
      ),
    ]),
  ),
})

export type CreateAnomalyDetectorRequest = v.InferOutput<typeof CreateAnomalyDetectorRequestSchema>

export const CreateMetricSetRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the anomaly detector that will use the dataset.')),
  ]),
  MetricSetName: v.intersect([
    MetricSetNameSchema,
    v.pipe(v.any(), v.description('The name of the dataset.')),
  ]),
  MetricSetDescription: v.optional(
    v.intersect([
      MetricSetDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the dataset you are creating.')),
    ]),
  ),
  MetricList: v.intersect([
    MetricListSchema,
    v.pipe(v.any(), v.description('A list of metrics that the dataset will contain.')),
  ]),
  Offset: v.optional(
    v.intersect([
      OffsetSchema,
      v.pipe(
        v.any(),
        v.description(
          'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        ),
      ),
    ]),
  ),
  TimestampColumn: v.optional(
    v.intersect([
      TimestampColumnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains information about the column used for tracking time in your source data.',
        ),
      ),
    ]),
  ),
  DimensionList: v.optional(
    v.intersect([
      DimensionListSchema,
      v.pipe(v.any(), v.description('A list of the fields you want to treat as dimensions.')),
    ]),
  ),
  MetricSetFrequency: v.optional(
    v.intersect([
      FrequencySchema,
      v.pipe(
        v.any(),
        v.description('The frequency with which the source data will be analyzed for anomalies.'),
      ),
    ]),
  ),
  MetricSource: v.intersect([
    MetricSourceSchema,
    v.pipe(
      v.any(),
      v.description('Contains information about how the source data should be interpreted.'),
    ),
  ]),
  Timezone: v.optional(
    v.intersect([
      TimezoneSchema,
      v.pipe(v.any(), v.description('The time zone in which your source data was recorded.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
        ),
      ),
    ]),
  ),
  DimensionFilterList: v.optional(
    v.intersect([
      MetricSetDimensionFilterListSchema,
      v.pipe(
        v.any(),
        v.description('A list of filters that specify which data is kept for anomaly detection.'),
      ),
    ]),
  ),
})

export type CreateMetricSetRequest = v.InferOutput<typeof CreateMetricSetRequestSchema>

export const DeactivateAnomalyDetectorRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the anomaly detector.')),
  ]),
})

export type DeactivateAnomalyDetectorRequest = v.InferOutput<
  typeof DeactivateAnomalyDetectorRequestSchema
>

export const DeleteAlertRequestSchema = v.object({
  AlertArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the alert to delete.')),
  ]),
})

export type DeleteAlertRequest = v.InferOutput<typeof DeleteAlertRequestSchema>

export const DeleteAnomalyDetectorRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the detector to delete.')),
  ]),
})

export type DeleteAnomalyDetectorRequest = v.InferOutput<typeof DeleteAnomalyDetectorRequestSchema>

export const DescribeAlertRequestSchema = v.object({
  AlertArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the alert to describe.')),
  ]),
})

export type DescribeAlertRequest = v.InferOutput<typeof DescribeAlertRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeAnomalyDetectionExecutionsRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the anomaly detector.')),
  ]),
  Timestamp: v.optional(
    v.intersect([
      TimestampStringSchema,
      v.pipe(v.any(), v.description('The timestamp of the anomaly detection job.')),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The number of items to return in the response.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
      ),
    ]),
  ),
})

export type DescribeAnomalyDetectionExecutionsRequest = v.InferOutput<
  typeof DescribeAnomalyDetectionExecutionsRequestSchema
>

export const DescribeAnomalyDetectorRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the detector to describe.')),
  ]),
})

export type DescribeAnomalyDetectorRequest = v.InferOutput<
  typeof DescribeAnomalyDetectorRequestSchema
>

export const DescribeMetricSetRequestSchema = v.object({
  MetricSetArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the dataset.'))]),
})

export type DescribeMetricSetRequest = v.InferOutput<typeof DescribeMetricSetRequestSchema>

export const DetectMetricSetConfigRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('An anomaly detector ARN.')),
  ]),
  AutoDetectionMetricSource: v.intersect([
    AutoDetectionMetricSourceSchema,
    v.pipe(v.any(), v.description('A data source.')),
  ]),
})

export type DetectMetricSetConfigRequest = v.InferOutput<typeof DetectMetricSetConfigRequestSchema>

export const GetAnomalyGroupRequestSchema = v.object({
  AnomalyGroupId: v.intersect([
    UUIDSchema,
    v.pipe(v.any(), v.description('The ID of the anomaly group.')),
  ]),
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the anomaly detector.')),
  ]),
})

export type GetAnomalyGroupRequest = v.InferOutput<typeof GetAnomalyGroupRequestSchema>

export const GetDataQualityMetricsRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
      ),
    ),
  ]),
  MetricSetArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of a specific data quality metric set.'),
      ),
    ]),
  ),
})

export type GetDataQualityMetricsRequest = v.InferOutput<typeof GetDataQualityMetricsRequestSchema>

export const GetFeedbackRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the anomaly detector.')),
  ]),
  AnomalyGroupTimeSeriesFeedback: v.intersect([
    AnomalyGroupTimeSeriesSchema,
    v.pipe(v.any(), v.description('The anomalous metric and group ID.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
      ),
    ]),
  ),
})

export type GetFeedbackRequest = v.InferOutput<typeof GetFeedbackRequestSchema>

export const SampleDataS3SourceConfigSchema = v.pipe(
  v.object({
    RoleArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the role.')),
    ]),
    TemplatedPathList: v.optional(
      v.intersect([
        TemplatedPathListSchema,
        v.pipe(
          v.any(),
          v.description('An array of strings containing the list of templated paths.'),
        ),
      ]),
    ),
    HistoricalDataPathList: v.optional(
      v.intersect([
        HistoricalDataPathListSchema,
        v.pipe(
          v.any(),
          v.description('An array of strings containing the historical set of data paths.'),
        ),
      ]),
    ),
    FileFormatDescriptor: FileFormatDescriptorSchema,
  }),
  v.description('Contains information about the source configuration in Amazon S3.'),
)

export type SampleDataS3SourceConfig = v.InferOutput<typeof SampleDataS3SourceConfigSchema>

export const GetSampleDataRequestSchema = v.partial(
  v.object({
    S3SourceConfig: v.intersect([
      SampleDataS3SourceConfigSchema,
      v.pipe(v.any(), v.description('A datasource bucket in Amazon S3.')),
    ]),
  }),
)

export type GetSampleDataRequest = v.InferOutput<typeof GetSampleDataRequestSchema>

export const ListAlertsRequestSchema = v.partial(
  v.object({
    AnomalyDetectorArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description("The ARN of the alert's detector.")),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the result of the previous request is truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results that will be displayed by the request.'),
      ),
    ]),
  }),
)

export type ListAlertsRequest = v.InferOutput<typeof ListAlertsRequestSchema>

export const ListAnomalyDetectorsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        ),
      ),
    ]),
  }),
)

export type ListAnomalyDetectorsRequest = v.InferOutput<typeof ListAnomalyDetectorsRequestSchema>

export const ListAnomalyGroupRelatedMetricsRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the anomaly detector.')),
  ]),
  AnomalyGroupId: v.intersect([
    UUIDSchema,
    v.pipe(v.any(), v.description('The ID of the anomaly group.')),
  ]),
  RelationshipTypeFilter: v.optional(
    v.intersect([
      RelationshipTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
      ),
    ]),
  ),
})

export type ListAnomalyGroupRelatedMetricsRequest = v.InferOutput<
  typeof ListAnomalyGroupRelatedMetricsRequestSchema
>

export const ListAnomalyGroupSummariesRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the anomaly detector.')),
  ]),
  SensitivityThreshold: v.intersect([
    SensitivityThresholdSchema,
    v.pipe(v.any(), v.description('The minimum severity score for inclusion in the output.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
      ),
    ]),
  ),
})

export type ListAnomalyGroupSummariesRequest = v.InferOutput<
  typeof ListAnomalyGroupSummariesRequestSchema
>

export const ListAnomalyGroupTimeSeriesRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the anomaly detector.')),
  ]),
  AnomalyGroupId: v.intersect([
    UUIDSchema,
    v.pipe(v.any(), v.description('The ID of the anomaly group.')),
  ]),
  MetricName: v.intersect([
    MetricNameSchema,
    v.pipe(v.any(), v.description('The name of the measure field.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
      ),
    ]),
  ),
})

export type ListAnomalyGroupTimeSeriesRequest = v.InferOutput<
  typeof ListAnomalyGroupTimeSeriesRequestSchema
>

export const ListMetricSetsRequestSchema = v.partial(
  v.object({
    AnomalyDetectorArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the anomaly detector containing the metrics sets to list.'),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        ),
      ),
    ]),
  }),
)

export type ListMetricSetsRequest = v.InferOutput<typeof ListMetricSetsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutFeedbackRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the anomaly detector.')),
  ]),
  AnomalyGroupTimeSeriesFeedback: v.intersect([
    AnomalyGroupTimeSeriesFeedbackSchema,
    v.pipe(v.any(), v.description('Feedback for an anomalous metric.')),
  ]),
})

export type PutFeedbackRequest = v.InferOutput<typeof PutFeedbackRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'Tags to apply to the resource. Tag keys and values can contain letters, numbers, spaces, and the following symbols: <code>_.:/=+@-</code> ',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAlertRequestSchema = v.object({
  AlertArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the alert to update.')),
  ]),
  AlertDescription: v.optional(
    v.intersect([
      AlertDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the alert.')),
    ]),
  ),
  AlertSensitivityThreshold: v.optional(
    v.intersect([
      SensitivityThresholdSchema,
      v.pipe(
        v.any(),
        v.description('An integer from 0 to 100 specifying the alert sensitivity threshold.'),
      ),
    ]),
  ),
  Action: v.optional(
    v.intersect([
      ActionSchema,
      v.pipe(v.any(), v.description('Action that will be triggered when there is an alert.')),
    ]),
  ),
  AlertFilters: v.optional(
    v.intersect([
      AlertFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration of the alert filters, containing MetricList and DimensionFilterList.',
        ),
      ),
    ]),
  ),
})

export type UpdateAlertRequest = v.InferOutput<typeof UpdateAlertRequestSchema>

export const UpdateAnomalyDetectorRequestSchema = v.object({
  AnomalyDetectorArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the detector to update.')),
  ]),
  KmsKeyArn: v.optional(
    v.intersect([
      KmsKeyArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of an AWS KMS encryption key.'),
      ),
    ]),
  ),
  AnomalyDetectorDescription: v.optional(
    v.intersect([
      AnomalyDetectorDescriptionSchema,
      v.pipe(v.any(), v.description('The updated detector description.')),
    ]),
  ),
  AnomalyDetectorConfig: v.optional(
    v.intersect([
      AnomalyDetectorConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains information about the configuration to which the detector will be updated.',
        ),
      ),
    ]),
  ),
})

export type UpdateAnomalyDetectorRequest = v.InferOutput<typeof UpdateAnomalyDetectorRequestSchema>

export const UpdateMetricSetRequestSchema = v.object({
  MetricSetArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the dataset to update.')),
  ]),
  MetricSetDescription: v.optional(
    v.intersect([
      MetricSetDescriptionSchema,
      v.pipe(v.any(), v.description("The dataset's description.")),
    ]),
  ),
  MetricList: v.optional(
    v.intersect([MetricListSchema, v.pipe(v.any(), v.description('The metric list.'))]),
  ),
  Offset: v.optional(
    v.intersect([
      OffsetSchema,
      v.pipe(
        v.any(),
        v.description(
          'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        ),
      ),
    ]),
  ),
  TimestampColumn: v.optional(
    v.intersect([TimestampColumnSchema, v.pipe(v.any(), v.description('The timestamp column.'))]),
  ),
  DimensionList: v.optional(
    v.intersect([DimensionListSchema, v.pipe(v.any(), v.description('The dimension list.'))]),
  ),
  MetricSetFrequency: v.optional(
    v.intersect([FrequencySchema, v.pipe(v.any(), v.description("The dataset's interval."))]),
  ),
  MetricSource: v.optional(MetricSourceSchema),
  DimensionFilterList: v.optional(
    v.intersect([
      MetricSetDimensionFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
        ),
      ),
    ]),
  ),
})

export type UpdateMetricSetRequest = v.InferOutput<typeof UpdateMetricSetRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postActivateAnomalyDetectorHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The ARN of the anomaly detector.'),
    ),
  }),
  response: ActivateAnomalyDetectorResponseSchema,
})

export const postBackTestAnomalyDetectorHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
    ),
  }),
  response: BackTestAnomalyDetectorResponseSchema,
})

export const postCreateAlertHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AlertName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      v.description('The name of the alert.'),
    ),
    AlertSensitivityThreshold: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('An integer from 0 to 100 specifying the alert sensitivity threshold.'),
      ),
    ),
    AlertDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(256)),
        v.description('A description of the alert.'),
      ),
    ),
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The ARN of the detector to which the alert is attached.'),
    ),
    Action: v.pipe(
      v.partial(
        v.object({
          SNSConfiguration: v.intersect([
            SNSConfigurationSchema,
            v.pipe(v.any(), v.description('A configuration for an Amazon SNS channel.')),
          ]),
          LambdaConfiguration: v.intersect([
            LambdaConfigurationSchema,
            v.pipe(v.any(), v.description('A configuration for an AWS Lambda channel.')),
          ]),
        }),
      ),
      v.description(
        'A configuration that specifies the action to perform when anomalies are detected.',
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
        ),
      ),
    ),
    AlertFilters: v.optional(
      v.pipe(
        v.partial(
          v.object({
            MetricList: v.intersect([
              MetricNameListSchema,
              v.pipe(
                v.any(),
                v.description('The list of measures that you want to get alerts for.'),
              ),
            ]),
            DimensionFilterList: v.intersect([
              DimensionFilterListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The list of DimensionFilter objects that are used for dimension-based filtering.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The configuration of the alert filters.'),
      ),
    ),
  }),
  response: CreateAlertResponseSchema,
})

export const postCreateAnomalyDetectorHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      v.description('The name of the detector.'),
    ),
    AnomalyDetectorDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('A description of the detector.'),
      ),
    ),
    AnomalyDetectorConfig: v.pipe(
      v.partial(
        v.object({
          AnomalyDetectorFrequency: v.intersect([
            FrequencySchema,
            v.pipe(
              v.any(),
              v.description('The frequency at which the detector analyzes its source data.'),
            ),
          ]),
        }),
      ),
      v.description("Contains information about a detector's configuration."),
    ),
    KmsKeyArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        v.description('The ARN of the KMS key to use to encrypt your data.'),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
        ),
      ),
    ),
  }),
  response: CreateAnomalyDetectorResponseSchema,
})

export const postCreateMetricSetHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The ARN of the anomaly detector that will use the dataset.'),
    ),
    MetricSetName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      v.description('The name of the dataset.'),
    ),
    MetricSetDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('A description of the dataset you are creating.'),
      ),
    ),
    MetricList: v.pipe(
      v.pipe(v.array(MetricSchema), v.minLength(1)),
      v.description('A list of metrics that the dataset will contain.'),
    ),
    Offset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(432000)),
        v.description(
          'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        ),
      ),
    ),
    TimestampColumn: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ColumnName: v.intersect([
              ColumnNameSchema,
              v.pipe(v.any(), v.description('The name of the timestamp column.')),
            ]),
            ColumnFormat: v.intersect([
              DateTimeFormatSchema,
              v.pipe(v.any(), v.description('The format of the timestamp column.')),
            ]),
          }),
        ),
        v.description(
          'Contains information about the column used to track time in a source data file.',
        ),
      ),
    ),
    DimensionList: v.optional(
      v.pipe(
        v.pipe(v.array(ColumnNameSchema), v.minLength(1)),
        v.description('A list of the fields you want to treat as dimensions.'),
      ),
    ),
    MetricSetFrequency: v.optional(
      v.pipe(
        v.picklist(['P1D', 'PT1H', 'PT10M', 'PT5M']),
        v.description('The frequency with which the source data will be analyzed for anomalies.'),
      ),
    ),
    MetricSource: v.pipe(
      v.partial(
        v.object({
          S3SourceConfig: S3SourceConfigSchema,
          AppFlowConfig: v.intersect([
            AppFlowConfigSchema,
            v.pipe(v.any(), v.description('Details about an AppFlow datasource.')),
          ]),
          CloudWatchConfig: v.intersect([
            CloudWatchConfigSchema,
            v.pipe(
              v.any(),
              v.description('Details about an Amazon CloudWatch monitoring datasource.'),
            ),
          ]),
          RDSSourceConfig: v.intersect([
            RDSSourceConfigSchema,
            v.pipe(
              v.any(),
              v.description(
                'Details about an Amazon Relational Database Service (RDS) datasource.',
              ),
            ),
          ]),
          RedshiftSourceConfig: v.intersect([
            RedshiftSourceConfigSchema,
            v.pipe(v.any(), v.description('Details about an Amazon Redshift database datasource.')),
          ]),
          AthenaSourceConfig: v.intersect([
            AthenaSourceConfigSchema,
            v.pipe(v.any(), v.description('Details about an Amazon Athena datasource.')),
          ]),
        }),
      ),
      v.description('Contains information about source data used to generate metrics.'),
    ),
    Timezone: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(60)),
        v.description('The time zone in which your source data was recorded.'),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
        ),
      ),
    ),
    DimensionFilterList: v.optional(
      v.pipe(
        v.array(MetricSetDimensionFilterSchema),
        v.description('A list of filters that specify which data is kept for anomaly detection.'),
      ),
    ),
  }),
  response: CreateMetricSetResponseSchema,
})

export const postDeactivateAnomalyDetectorHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
    ),
  }),
  response: DeactivateAnomalyDetectorResponseSchema,
})

export const postDeleteAlertHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AlertArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The ARN of the alert to delete.'),
    ),
  }),
  response: DeleteAlertResponseSchema,
})

export const postDeleteAnomalyDetectorHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The ARN of the detector to delete.'),
    ),
  }),
  response: DeleteAnomalyDetectorResponseSchema,
})

export const postDescribeAlertHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AlertArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The ARN of the alert to describe.'),
    ),
  }),
  response: DescribeAlertResponseSchema,
})

export const postDescribeAnomalyDetectionExecutionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
    ),
    Timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
          ),
          v.maxCodePoints(60),
        ),
        v.description('The timestamp of the anomaly detection job.'),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('The number of items to return in the response.'),
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(3000)),
        v.description(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
      ),
    ),
  }),
  response: DescribeAnomalyDetectionExecutionsResponseSchema,
})

export const postDescribeAnomalyDetectorHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The ARN of the detector to describe.'),
    ),
  }),
  response: DescribeAnomalyDetectorResponseSchema,
})

export const postDescribeMetricSetHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    MetricSetArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The ARN of the dataset.'),
    ),
  }),
  response: DescribeMetricSetResponseSchema,
})

export const postDetectMetricSetConfigHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('An anomaly detector ARN.'),
    ),
    AutoDetectionMetricSource: v.pipe(
      v.partial(
        v.object({
          S3SourceConfig: v.intersect([
            AutoDetectionS3SourceConfigSchema,
            v.pipe(v.any(), v.description("The source's source config.")),
          ]),
        }),
      ),
      v.description('An auto detection metric source.'),
    ),
  }),
  response: DetectMetricSetConfigResponseSchema,
})

export const postGetAnomalyGroupHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyGroupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
        v.maxCodePoints(63),
      ),
      v.description('The ID of the anomaly group.'),
    ),
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
    ),
  }),
  response: GetAnomalyGroupResponseSchema,
})

export const postGetDataQualityMetricsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description(
        'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
      ),
    ),
    MetricSetArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The Amazon Resource Name (ARN) of a specific data quality metric set.'),
      ),
    ),
  }),
  response: GetDataQualityMetricsResponseSchema,
})

export const postGetFeedbackHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
    ),
    AnomalyGroupTimeSeriesFeedback: v.pipe(
      v.partial(
        v.object({
          AnomalyGroupId: v.intersect([
            UUIDSchema,
            v.pipe(v.any(), v.description('The ID of the anomaly group.')),
          ]),
          TimeSeriesId: v.intersect([
            TimeSeriesIdSchema,
            v.pipe(v.any(), v.description('The ID of the metric.')),
          ]),
        }),
      ),
      v.description('An anomalous metric in an anomaly group.'),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('The maximum number of results to return.'),
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(3000)),
        v.description(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
      ),
    ),
  }),
  response: GetFeedbackResponseSchema,
})

export const postGetSampleDataHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      S3SourceConfig: v.pipe(
        v.partial(
          v.object({
            RoleArn: v.intersect([
              ArnSchema,
              v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the role.')),
            ]),
            TemplatedPathList: v.intersect([
              TemplatedPathListSchema,
              v.pipe(
                v.any(),
                v.description('An array of strings containing the list of templated paths.'),
              ),
            ]),
            HistoricalDataPathList: v.intersect([
              HistoricalDataPathListSchema,
              v.pipe(
                v.any(),
                v.description('An array of strings containing the historical set of data paths.'),
              ),
            ]),
            FileFormatDescriptor: FileFormatDescriptorSchema,
          }),
        ),
        v.description('Contains information about the source configuration in Amazon S3.'),
      ),
    }),
  ),
  response: GetSampleDataResponseSchema,
})

export const postListAlertsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description("The ARN of the alert's detector."),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(3000)),
        v.description(
          'If the result of the previous request is truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('The maximum number of results that will be displayed by the request.'),
      ),
    }),
  ),
  response: ListAlertsResponseSchema,
})

export const postListAnomalyDetectorsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('The maximum number of results to return.'),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(3000)),
        v.description(
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        ),
      ),
    }),
  ),
  response: ListAnomalyDetectorsResponseSchema,
})

export const postListAnomalyGroupRelatedMetricsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
    ),
    AnomalyGroupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
        v.maxCodePoints(63),
      ),
      v.description('The ID of the anomaly group.'),
    ),
    RelationshipTypeFilter: v.optional(
      v.pipe(
        v.picklist(['CAUSE_OF_INPUT_ANOMALY_GROUP', 'EFFECT_OF_INPUT_ANOMALY_GROUP']),
        v.description(
          'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
        ),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('The maximum number of results to return.'),
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(3000)),
        v.description(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
      ),
    ),
  }),
  response: ListAnomalyGroupRelatedMetricsResponseSchema,
})

export const postListAnomalyGroupSummariesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
    ),
    SensitivityThreshold: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('The minimum severity score for inclusion in the output.'),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('The maximum number of results to return.'),
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(3000)),
        v.description(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
      ),
    ),
  }),
  response: ListAnomalyGroupSummariesResponseSchema,
})

export const postListAnomalyGroupTimeSeriesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
    ),
    AnomalyGroupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
        v.maxCodePoints(63),
      ),
      v.description('The ID of the anomaly group.'),
    ),
    MetricName: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/), v.maxCodePoints(256)),
      v.description('The name of the measure field.'),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('The maximum number of results to return.'),
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(3000)),
        v.description(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
      ),
    ),
  }),
  response: ListAnomalyGroupTimeSeriesResponseSchema,
})

export const postListMetricSetsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The ARN of the anomaly detector containing the metrics sets to list.'),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('The maximum number of results to return.'),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(3000)),
        v.description(
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        ),
      ),
    }),
  ),
  response: ListMetricSetsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(
        'Tags to apply to the resource. Tag keys and values can contain letters, numbers, spaces, and the following symbols: <code>_.:/=+@-</code> ',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(50),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})

export const postPutFeedbackHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
    ),
    AnomalyGroupTimeSeriesFeedback: v.pipe(
      v.partial(
        v.object({
          AnomalyGroupId: v.intersect([
            UUIDSchema,
            v.pipe(v.any(), v.description('The ID of the anomaly group.')),
          ]),
          TimeSeriesId: v.intersect([
            TimeSeriesIdSchema,
            v.pipe(v.any(), v.description('The ID of the metric.')),
          ]),
          IsAnomaly: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description('Feedback on whether the metric is a legitimate anomaly.'),
            ),
          ]),
        }),
      ),
      v.description('Feedback for an anomalous metric.'),
    ),
  }),
  response: PutFeedbackResponseSchema,
})

export const postUpdateAlertHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AlertArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The ARN of the alert to update.'),
    ),
    AlertDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(256)),
        v.description('A description of the alert.'),
      ),
    ),
    AlertSensitivityThreshold: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('An integer from 0 to 100 specifying the alert sensitivity threshold.'),
      ),
    ),
    Action: v.optional(
      v.pipe(
        v.partial(
          v.object({
            SNSConfiguration: v.intersect([
              SNSConfigurationSchema,
              v.pipe(v.any(), v.description('A configuration for an Amazon SNS channel.')),
            ]),
            LambdaConfiguration: v.intersect([
              LambdaConfigurationSchema,
              v.pipe(v.any(), v.description('A configuration for an AWS Lambda channel.')),
            ]),
          }),
        ),
        v.description(
          'A configuration that specifies the action to perform when anomalies are detected.',
        ),
      ),
    ),
    AlertFilters: v.optional(
      v.pipe(
        v.partial(
          v.object({
            MetricList: v.intersect([
              MetricNameListSchema,
              v.pipe(
                v.any(),
                v.description('The list of measures that you want to get alerts for.'),
              ),
            ]),
            DimensionFilterList: v.intersect([
              DimensionFilterListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The list of DimensionFilter objects that are used for dimension-based filtering.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The configuration of the alert filters.'),
      ),
    ),
  }),
  response: UpdateAlertResponseSchema,
})

export const postUpdateAnomalyDetectorHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AnomalyDetectorArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The ARN of the detector to update.'),
    ),
    KmsKeyArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        v.description('The Amazon Resource Name (ARN) of an AWS KMS encryption key.'),
      ),
    ),
    AnomalyDetectorDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The updated detector description.'),
      ),
    ),
    AnomalyDetectorConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AnomalyDetectorFrequency: v.intersect([
              FrequencySchema,
              v.pipe(
                v.any(),
                v.description('The frequency at which the detector analyzes its source data.'),
              ),
            ]),
          }),
        ),
        v.description("Contains information about a detector's configuration."),
      ),
    ),
  }),
  response: UpdateAnomalyDetectorResponseSchema,
})

export const postUpdateMetricSetHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    MetricSetArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
      v.description('The ARN of the dataset to update.'),
    ),
    MetricSetDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description("The dataset's description."),
      ),
    ),
    MetricList: v.optional(
      v.pipe(v.pipe(v.array(MetricSchema), v.minLength(1)), v.description('The metric list.')),
    ),
    Offset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(432000)),
        v.description(
          'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        ),
      ),
    ),
    TimestampColumn: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ColumnName: v.intersect([
              ColumnNameSchema,
              v.pipe(v.any(), v.description('The name of the timestamp column.')),
            ]),
            ColumnFormat: v.intersect([
              DateTimeFormatSchema,
              v.pipe(v.any(), v.description('The format of the timestamp column.')),
            ]),
          }),
        ),
        v.description(
          'Contains information about the column used to track time in a source data file.',
        ),
      ),
    ),
    DimensionList: v.optional(
      v.pipe(
        v.pipe(v.array(ColumnNameSchema), v.minLength(1)),
        v.description('The dimension list.'),
      ),
    ),
    MetricSetFrequency: v.optional(
      v.pipe(
        v.picklist(['P1D', 'PT1H', 'PT10M', 'PT5M']),
        v.description("The dataset's interval."),
      ),
    ),
    MetricSource: v.optional(
      v.pipe(
        v.partial(
          v.object({
            S3SourceConfig: S3SourceConfigSchema,
            AppFlowConfig: v.intersect([
              AppFlowConfigSchema,
              v.pipe(v.any(), v.description('Details about an AppFlow datasource.')),
            ]),
            CloudWatchConfig: v.intersect([
              CloudWatchConfigSchema,
              v.pipe(
                v.any(),
                v.description('Details about an Amazon CloudWatch monitoring datasource.'),
              ),
            ]),
            RDSSourceConfig: v.intersect([
              RDSSourceConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Details about an Amazon Relational Database Service (RDS) datasource.',
                ),
              ),
            ]),
            RedshiftSourceConfig: v.intersect([
              RedshiftSourceConfigSchema,
              v.pipe(
                v.any(),
                v.description('Details about an Amazon Redshift database datasource.'),
              ),
            ]),
            AthenaSourceConfig: v.intersect([
              AthenaSourceConfigSchema,
              v.pipe(v.any(), v.description('Details about an Amazon Athena datasource.')),
            ]),
          }),
        ),
        v.description('Contains information about source data used to generate metrics.'),
      ),
    ),
    DimensionFilterList: v.optional(
      v.pipe(
        v.array(MetricSetDimensionFilterSchema),
        v.description(
          'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
        ),
      ),
    ),
  }),
  response: UpdateMetricSetResponseSchema,
})
