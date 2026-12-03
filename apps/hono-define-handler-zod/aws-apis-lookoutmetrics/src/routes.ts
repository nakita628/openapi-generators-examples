import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActivateAnomalyDetectorResponseSchema = z.object({})

export type ActivateAnomalyDetectorResponse = z.infer<typeof ActivateAnomalyDetectorResponseSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const BackTestAnomalyDetectorResponseSchema = z.object({})

export type BackTestAnomalyDetectorResponse = z.infer<typeof BackTestAnomalyDetectorResponseSchema>

export const ArnSchema = z
  .string()
  .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
  .max(256)

export type Arn = z.infer<typeof ArnSchema>

export const CreateAlertResponseSchema = z.object({
  AlertArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the alert.' }))
    .exactOptional(),
})

export type CreateAlertResponse = z.infer<typeof CreateAlertResponseSchema>

export const SnsFormatSchema = z.enum(['LONG_TEXT', 'SHORT_TEXT', 'JSON'])

export type SnsFormat = z.infer<typeof SnsFormatSchema>

export const SNSConfigurationSchema = z
  .object({
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the IAM role that has access to the target SNS topic.' }),
    ),
    SnsTopicArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the target SNS topic.' }),
    ),
    SnsFormat: z
      .intersection(
        SnsFormatSchema,
        z
          .any()
          .meta({
            description:
              '<p>The format of the SNS topic.</p> <ul> <li> <p> <code>JSON</code> – Send JSON alerts with an anomaly ID and a link to the anomaly detail page. This is the default.</p> </li> <li> <p> <code>LONG_TEXT</code> – Send human-readable alerts with information about the impacted timeseries and a link to the anomaly detail page. We recommend this for email.</p> </li> <li> <p> <code>SHORT_TEXT</code> – Send human-readable alerts with a link to the anomaly detail page. We recommend this for SMS.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the SNS topic to which you want to send your alerts and the IAM role that has access to that topic.',
  })

export type SNSConfiguration = z.infer<typeof SNSConfigurationSchema>

export const LambdaConfigurationSchema = z
  .object({
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of an IAM role that has permission to invoke the Lambda function.',
        }),
    ),
    LambdaArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the Lambda function.' }),
    ),
  })
  .meta({ description: 'Contains information about a Lambda configuration.' })

export type LambdaConfiguration = z.infer<typeof LambdaConfigurationSchema>

export const TagValueSchema = z.string().max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const MetricNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .max(256)

export type MetricName = z.infer<typeof MetricNameSchema>

export const MetricNameListSchema = z.array(MetricNameSchema).min(1).max(5)

export type MetricNameList = z.infer<typeof MetricNameListSchema>

export const ColumnNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .min(1)
  .max(63)

export type ColumnName = z.infer<typeof ColumnNameSchema>

export const DimensionValueSchema = z.string()

export type DimensionValue = z.infer<typeof DimensionValueSchema>

export const DimensionValueListSchema = z.array(DimensionValueSchema).min(1).max(10)

export type DimensionValueList = z.infer<typeof DimensionValueListSchema>

export const DimensionFilterSchema = z
  .object({
    DimensionName: z
      .intersection(
        ColumnNameSchema,
        z.any().meta({ description: 'The name of the dimension to filter on.' }),
      )
      .exactOptional(),
    DimensionValueList: z
      .intersection(
        DimensionValueListSchema,
        z
          .any()
          .meta({
            description:
              'The list of values for the dimension specified in DimensionName that you want to filter on.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The dimension filter, containing DimensionName and DimensionValueList.' })

export type DimensionFilter = z.infer<typeof DimensionFilterSchema>

export const DimensionFilterListSchema = z.array(DimensionFilterSchema).min(1).max(5)

export type DimensionFilterList = z.infer<typeof DimensionFilterListSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const CreateAnomalyDetectorResponseSchema = z.object({
  AnomalyDetectorArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the detector.' }))
    .exactOptional(),
})

export type CreateAnomalyDetectorResponse = z.infer<typeof CreateAnomalyDetectorResponseSchema>

export const FrequencySchema = z.enum(['P1D', 'PT1H', 'PT10M', 'PT5M'])

export type Frequency = z.infer<typeof FrequencySchema>

export const CreateMetricSetResponseSchema = z.object({
  MetricSetArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the dataset.' }))
    .exactOptional(),
})

export type CreateMetricSetResponse = z.infer<typeof CreateMetricSetResponseSchema>

export const AggregationFunctionSchema = z.enum(['AVG', 'SUM'])

export type AggregationFunction = z.infer<typeof AggregationFunctionSchema>

export const NamespaceSchema = z
  .string()
  .regex(/[^:].*/)
  .min(1)
  .max(255)

export type Namespace = z.infer<typeof NamespaceSchema>

export const MetricSchema = z
  .object({
    MetricName: z.intersection(
      ColumnNameSchema,
      z.any().meta({ description: 'The name of the metric.' }),
    ),
    AggregationFunction: z.intersection(
      AggregationFunctionSchema,
      z.any().meta({ description: 'The function with which the metric is calculated.' }),
    ),
    Namespace: z
      .intersection(NamespaceSchema, z.any().meta({ description: 'The namespace for the metric.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'A calculation made by contrasting a measure and a dimension from your source data.',
  })

export type Metric = z.infer<typeof MetricSchema>

export const DateTimeFormatSchema = z
  .string()
  .regex(/.*\S.*/)
  .max(63)

export type DateTimeFormat = z.infer<typeof DateTimeFormatSchema>

export const TemplatedPathSchema = z
  .string()
  .regex(/^s3:\/\/[a-zA-Z0-9_\-\/ {}=]+$/)
  .max(1024)

export type TemplatedPath = z.infer<typeof TemplatedPathSchema>

export const TemplatedPathListSchema = z.array(TemplatedPathSchema).length(1)

export type TemplatedPathList = z.infer<typeof TemplatedPathListSchema>

export const HistoricalDataPathSchema = z
  .string()
  .regex(/^s3:\/\/[a-z0-9].+$/)
  .max(1024)

export type HistoricalDataPath = z.infer<typeof HistoricalDataPathSchema>

export const HistoricalDataPathListSchema = z.array(HistoricalDataPathSchema).length(1)

export type HistoricalDataPathList = z.infer<typeof HistoricalDataPathListSchema>

export const CSVFileCompressionSchema = z.enum(['NONE', 'GZIP'])

export type CSVFileCompression = z.infer<typeof CSVFileCompressionSchema>

export const CharsetSchema = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .max(63)

export type Charset = z.infer<typeof CharsetSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const DelimiterSchema = z
  .string()
  .regex(/[^\r\n]/)
  .max(1)

export type Delimiter = z.infer<typeof DelimiterSchema>

export const HeaderListSchema = z.array(ColumnNameSchema)

export type HeaderList = z.infer<typeof HeaderListSchema>

export const QuoteSymbolSchema = z
  .string()
  .regex(/[^\r\n]|^$/)
  .max(1)

export type QuoteSymbol = z.infer<typeof QuoteSymbolSchema>

export const CsvFormatDescriptorSchema = z
  .object({
    FileCompression: z
      .intersection(
        CSVFileCompressionSchema,
        z.any().meta({ description: 'The level of compression of the source CSV file.' }),
      )
      .exactOptional(),
    Charset: z
      .intersection(
        CharsetSchema,
        z.any().meta({ description: 'The character set in which the source CSV file is written.' }),
      )
      .exactOptional(),
    ContainsHeader: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether or not the source CSV file contains a header.' }),
      )
      .exactOptional(),
    Delimiter: z
      .intersection(
        DelimiterSchema,
        z.any().meta({ description: 'The character used to delimit the source CSV file.' }),
      )
      .exactOptional(),
    HeaderList: z
      .intersection(
        HeaderListSchema,
        z.any().meta({ description: "A list of the source CSV file's headers, if any." }),
      )
      .exactOptional(),
    QuoteSymbol: z
      .intersection(
        QuoteSymbolSchema,
        z.any().meta({ description: 'The character used as a quote character.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about how a source CSV data file should be analyzed.',
  })

export type CsvFormatDescriptor = z.infer<typeof CsvFormatDescriptorSchema>

export const JsonFileCompressionSchema = z.enum(['NONE', 'GZIP'])

export type JsonFileCompression = z.infer<typeof JsonFileCompressionSchema>

export const JsonFormatDescriptorSchema = z
  .object({
    FileCompression: z
      .intersection(
        JsonFileCompressionSchema,
        z.any().meta({ description: 'The level of compression of the source CSV file.' }),
      )
      .exactOptional(),
    Charset: z
      .intersection(
        CharsetSchema,
        z
          .any()
          .meta({ description: 'The character set in which the source JSON file is written.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about how a source JSON data file should be analyzed.',
  })

export type JsonFormatDescriptor = z.infer<typeof JsonFormatDescriptorSchema>

export const FileFormatDescriptorSchema = z
  .object({
    CsvFormatDescriptor: z
      .intersection(
        CsvFormatDescriptorSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about how a source CSV data file should be analyzed.',
          }),
      )
      .exactOptional(),
    JsonFormatDescriptor: z
      .intersection(
        JsonFormatDescriptorSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about how a source JSON data file should be analyzed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Contains information about a source file's formatting." })

export type FileFormatDescriptor = z.infer<typeof FileFormatDescriptorSchema>

export const S3SourceConfigSchema = z
  .object({
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of an IAM role that has read and write access permissions to the source S3 bucket.',
          }),
      )
      .exactOptional(),
    TemplatedPathList: z
      .intersection(
        TemplatedPathListSchema,
        z.any().meta({ description: 'A list of templated paths to the source files.' }),
      )
      .exactOptional(),
    HistoricalDataPathList: z
      .intersection(
        HistoricalDataPathListSchema,
        z.any().meta({ description: 'A list of paths to the historical data files.' }),
      )
      .exactOptional(),
    FileFormatDescriptor: z
      .intersection(
        FileFormatDescriptorSchema,
        z.any().meta({ description: "Contains information about a source file's formatting." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the configuration of the S3 bucket that contains source files.',
  })

export type S3SourceConfig = z.infer<typeof S3SourceConfigSchema>

export const FlowNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9][\w!@#.-]+/)
  .max(256)

export type FlowName = z.infer<typeof FlowNameSchema>

export const AppFlowConfigSchema = z
  .object({
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'An IAM role that gives Amazon Lookout for Metrics permission to access the flow.',
          }),
      )
      .exactOptional(),
    FlowName: z
      .intersection(FlowNameSchema, z.any().meta({ description: ' name of the flow.' }))
      .exactOptional(),
  })
  .meta({ description: 'Details about an Amazon AppFlow flow datasource.' })

export type AppFlowConfig = z.infer<typeof AppFlowConfigSchema>

export const BackTestConfigurationSchema = z
  .object({
    RunBackTestMode: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Run a backtest instead of monitoring new data.' }),
    ),
  })
  .meta({ description: 'Settings for backtest mode.' })

export type BackTestConfiguration = z.infer<typeof BackTestConfigurationSchema>

export const CloudWatchConfigSchema = z
  .object({
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'An IAM role that gives Amazon Lookout for Metrics permission to access data in Amazon CloudWatch.',
          }),
      )
      .exactOptional(),
    BackTestConfiguration: z
      .intersection(
        BackTestConfigurationSchema,
        z.any().meta({ description: 'Settings for backtest mode.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about an Amazon CloudWatch datasource.' })

export type CloudWatchConfig = z.infer<typeof CloudWatchConfigSchema>

export const RDSDatabaseIdentifierSchema = z
  .string()
  .regex(/^[a-zA-Z](?!.*--)(?!.*-$)[0-9a-zA-Z\-]*$/)
  .min(1)
  .max(63)

export type RDSDatabaseIdentifier = z.infer<typeof RDSDatabaseIdentifierSchema>

export const DatabaseHostSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(253)

export type DatabaseHost = z.infer<typeof DatabaseHostSchema>

export const DatabasePortSchema = z.int().min(1).max(65535)

export type DatabasePort = z.infer<typeof DatabasePortSchema>

export const PoirotSecretManagerArnSchema = z
  .string()
  .regex(/arn:([a-z\d-]+):.*:.*:secret:AmazonLookoutMetrics-.+/)
  .max(256)

export type PoirotSecretManagerArn = z.infer<typeof PoirotSecretManagerArnSchema>

export const RDSDatabaseNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.]+/)
  .min(1)
  .max(64)

export type RDSDatabaseName = z.infer<typeof RDSDatabaseNameSchema>

export const TableNameSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9_.]*$/)
  .min(1)
  .max(100)

export type TableName = z.infer<typeof TableNameSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/[\-0-9a-zA-Z]+/)
  .max(255)

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetIdListSchema = z.array(SubnetIdSchema)

export type SubnetIdList = z.infer<typeof SubnetIdListSchema>

export const SecurityGroupIdSchema = z
  .string()
  .regex(/[-0-9a-zA-Z]+/)
  .min(1)
  .max(255)

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupIdListSchema = z.array(SecurityGroupIdSchema)

export type SecurityGroupIdList = z.infer<typeof SecurityGroupIdListSchema>

export const VpcConfigurationSchema = z
  .object({
    SubnetIdList: z.intersection(
      SubnetIdListSchema,
      z
        .any()
        .meta({
          description:
            'An array of strings containing the Amazon VPC subnet IDs (e.g., <code>subnet-0bb1c79de3EXAMPLE</code>.',
        }),
    ),
    SecurityGroupIdList: z.intersection(
      SecurityGroupIdListSchema,
      z.any().meta({ description: 'An array of strings containing the list of security groups.' }),
    ),
  })
  .meta({
    description: 'Contains configuration information about the Amazon Virtual Private Cloud (VPC).',
  })

export type VpcConfiguration = z.infer<typeof VpcConfigurationSchema>

export const RDSSourceConfigSchema = z
  .object({
    DBInstanceIdentifier: z
      .intersection(
        RDSDatabaseIdentifierSchema,
        z.any().meta({ description: 'A string identifying the database instance.' }),
      )
      .exactOptional(),
    DatabaseHost: z
      .intersection(
        DatabaseHostSchema,
        z.any().meta({ description: 'The host name of the database.' }),
      )
      .exactOptional(),
    DatabasePort: z
      .intersection(
        DatabasePortSchema,
        z.any().meta({ description: 'The port number where the database can be accessed.' }),
      )
      .exactOptional(),
    SecretManagerArn: z
      .intersection(
        PoirotSecretManagerArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the AWS Secrets Manager role.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        RDSDatabaseNameSchema,
        z.any().meta({ description: 'The name of the RDS database.' }),
      )
      .exactOptional(),
    TableName: z
      .intersection(
        TableNameSchema,
        z.any().meta({ description: 'The name of the table in the database.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the role.' }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        VpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'An object containing information about the Amazon Virtual Private Cloud (VPC) configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the Amazon Relational Database Service (RDS) configuration.',
  })

export type RDSSourceConfig = z.infer<typeof RDSSourceConfigSchema>

export const RedshiftClusterIdentifierSchema = z
  .string()
  .regex(/^[a-z](?!.*--)(?!.*-$)[0-9a-z\-]*$/)
  .min(1)
  .max(63)

export type RedshiftClusterIdentifier = z.infer<typeof RedshiftClusterIdentifierSchema>

export const RedshiftDatabaseNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.]+/)
  .min(1)
  .max(100)

export type RedshiftDatabaseName = z.infer<typeof RedshiftDatabaseNameSchema>

export const RedshiftSourceConfigSchema = z
  .object({
    ClusterIdentifier: z
      .intersection(
        RedshiftClusterIdentifierSchema,
        z.any().meta({ description: 'A string identifying the Redshift cluster.' }),
      )
      .exactOptional(),
    DatabaseHost: z
      .intersection(
        DatabaseHostSchema,
        z.any().meta({ description: 'The name of the database host.' }),
      )
      .exactOptional(),
    DatabasePort: z
      .intersection(
        DatabasePortSchema,
        z.any().meta({ description: 'The port number where the database can be accessed.' }),
      )
      .exactOptional(),
    SecretManagerArn: z
      .intersection(
        PoirotSecretManagerArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the AWS Secrets Manager role.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        RedshiftDatabaseNameSchema,
        z.any().meta({ description: 'The Redshift database name.' }),
      )
      .exactOptional(),
    TableName: z
      .intersection(
        TableNameSchema,
        z.any().meta({ description: 'The table name of the Redshift database.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role providing access to the database.',
          }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        VpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the Amazon Virtual Private Cloud (VPC) configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the Amazon Redshift database configuration.' })

export type RedshiftSourceConfig = z.infer<typeof RedshiftSourceConfigSchema>

export const AthenaDatabaseNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_]+/)
  .min(1)
  .max(255)

export type AthenaDatabaseName = z.infer<typeof AthenaDatabaseNameSchema>

export const AthenaDataCatalogSchema = z.string().min(1).max(256)

export type AthenaDataCatalog = z.infer<typeof AthenaDataCatalogSchema>

export const AthenaTableNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_]+/)
  .min(1)
  .max(128)

export type AthenaTableName = z.infer<typeof AthenaTableNameSchema>

export const AthenaWorkGroupNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9._-]{1,128}/)
  .min(1)
  .max(128)

export type AthenaWorkGroupName = z.infer<typeof AthenaWorkGroupNameSchema>

export const AthenaS3ResultsPathSchema = z
  .string()
  .regex(/^s3:\/\/[a-z0-9].+$/)
  .max(1024)

export type AthenaS3ResultsPath = z.infer<typeof AthenaS3ResultsPathSchema>

export const AthenaSourceConfigSchema = z
  .object({
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'An IAM role that gives Amazon Lookout for Metrics permission to access the data.',
          }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(AthenaDatabaseNameSchema, z.any().meta({ description: "The database's name." }))
      .exactOptional(),
    DataCatalog: z
      .intersection(
        AthenaDataCatalogSchema,
        z.any().meta({ description: "The database's data catalog." }),
      )
      .exactOptional(),
    TableName: z
      .intersection(
        AthenaTableNameSchema,
        z.any().meta({ description: "The database's table name." }),
      )
      .exactOptional(),
    WorkGroupName: z
      .intersection(
        AthenaWorkGroupNameSchema,
        z.any().meta({ description: "The database's work group name." }),
      )
      .exactOptional(),
    S3ResultsPath: z
      .intersection(
        AthenaS3ResultsPathSchema,
        z.any().meta({ description: "The database's results path." }),
      )
      .exactOptional(),
    BackTestConfiguration: z
      .intersection(
        BackTestConfigurationSchema,
        z.any().meta({ description: 'Settings for backtest mode.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about an Amazon Athena datasource.' })

export type AthenaSourceConfig = z.infer<typeof AthenaSourceConfigSchema>

export const FilterOperationSchema = z.literal('EQUALS')

export type FilterOperation = z.infer<typeof FilterOperationSchema>

export const FilterSchema = z
  .object({
    DimensionValue: z
      .intersection(
        DimensionValueSchema,
        z.any().meta({ description: 'The value that you want to include in the filter.' }),
      )
      .exactOptional(),
    FilterOperation: z
      .intersection(FilterOperationSchema, z.any().meta({ description: 'The condition to apply.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a filter for choosing a subset of dimension values. Each filter consists of the dimension that you want to include and the condition statement. The condition statement is specified in the <code>FilterOperation</code> object.',
  })

export type Filter = z.infer<typeof FilterSchema>

export const FilterListSchema = z.array(FilterSchema).min(1)

export type FilterList = z.infer<typeof FilterListSchema>

export const MetricSetDimensionFilterSchema = z
  .object({
    Name: z
      .intersection(
        ColumnNameSchema,
        z.any().meta({ description: 'The dimension that you want to filter on.' }),
      )
      .exactOptional(),
    FilterList: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'The list of filters that you are applying.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a list of filters for choosing a subset of dimension values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation. ',
  })

export type MetricSetDimensionFilter = z.infer<typeof MetricSetDimensionFilterSchema>

export const DeactivateAnomalyDetectorResponseSchema = z.object({})

export type DeactivateAnomalyDetectorResponse = z.infer<
  typeof DeactivateAnomalyDetectorResponseSchema
>

export const DeleteAlertResponseSchema = z.object({})

export type DeleteAlertResponse = z.infer<typeof DeleteAlertResponseSchema>

export const DeleteAnomalyDetectorResponseSchema = z.object({})

export type DeleteAnomalyDetectorResponse = z.infer<typeof DeleteAnomalyDetectorResponseSchema>

export const ActionSchema = z
  .object({
    SNSConfiguration: z
      .intersection(
        SNSConfigurationSchema,
        z.any().meta({ description: 'A configuration for an Amazon SNS channel.' }),
      )
      .exactOptional(),
    LambdaConfiguration: z
      .intersection(
        LambdaConfigurationSchema,
        z.any().meta({ description: 'A configuration for an AWS Lambda channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A configuration that specifies the action to perform when anomalies are detected.',
  })

export type Action = z.infer<typeof ActionSchema>

export const AlertDescriptionSchema = z
  .string()
  .regex(/.*\S.*/)
  .max(256)

export type AlertDescription = z.infer<typeof AlertDescriptionSchema>

export const AlertNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .min(1)
  .max(63)

export type AlertName = z.infer<typeof AlertNameSchema>

export const SensitivityThresholdSchema = z.int().min(0).max(100)

export type SensitivityThreshold = z.infer<typeof SensitivityThresholdSchema>

export const AlertTypeSchema = z.enum(['SNS', 'LAMBDA'])

export type AlertType = z.infer<typeof AlertTypeSchema>

export const AlertStatusSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type AlertStatus = z.infer<typeof AlertStatusSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AlertFiltersSchema = z
  .object({
    MetricList: z
      .intersection(
        MetricNameListSchema,
        z.any().meta({ description: 'The list of measures that you want to get alerts for.' }),
      )
      .exactOptional(),
    DimensionFilterList: z
      .intersection(
        DimensionFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The list of DimensionFilter objects that are used for dimension-based filtering.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of the alert filters.' })

export type AlertFilters = z.infer<typeof AlertFiltersSchema>

export const AlertSchema = z
  .object({
    Action: z
      .intersection(
        ActionSchema,
        z.any().meta({ description: 'Action that will be triggered when there is an alert.' }),
      )
      .exactOptional(),
    AlertDescription: z
      .intersection(
        AlertDescriptionSchema,
        z.any().meta({ description: 'A description of the alert.' }),
      )
      .exactOptional(),
    AlertArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the alert.' }))
      .exactOptional(),
    AnomalyDetectorArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the detector to which the alert is attached.' }),
      )
      .exactOptional(),
    AlertName: z
      .intersection(AlertNameSchema, z.any().meta({ description: 'The name of the alert.' }))
      .exactOptional(),
    AlertSensitivityThreshold: z
      .intersection(
        SensitivityThresholdSchema,
        z.any().meta({ description: 'The minimum severity for an anomaly to trigger the alert.' }),
      )
      .exactOptional(),
    AlertType: z
      .intersection(AlertTypeSchema, z.any().meta({ description: 'The type of the alert.' }))
      .exactOptional(),
    AlertStatus: z
      .intersection(AlertStatusSchema, z.any().meta({ description: 'The status of the alert.' }))
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the alert was last modified.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the alert was created.' }),
      )
      .exactOptional(),
    AlertFilters: z
      .intersection(
        AlertFiltersSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of the alert filters, containing MetricList and DimensionFilter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A configuration for Amazon SNS-integrated notifications.' })

export type Alert = z.infer<typeof AlertSchema>

export const DescribeAlertResponseSchema = z.object({
  Alert: z
    .intersection(
      AlertSchema,
      z.any().meta({ description: 'Contains information about an alert.' }),
    )
    .exactOptional(),
})

export type DescribeAlertResponse = z.infer<typeof DescribeAlertResponseSchema>

export const TimestampStringSchema = z
  .string()
  .regex(
    /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
  )
  .max(60)

export type TimestampString = z.infer<typeof TimestampStringSchema>

export const AnomalyDetectionTaskStatusSchema = z.enum([
  'PENDING',
  'IN_PROGRESS',
  'COMPLETED',
  'FAILED',
  'FAILED_TO_SCHEDULE',
])

export type AnomalyDetectionTaskStatus = z.infer<typeof AnomalyDetectionTaskStatusSchema>

export const AnomalyDetectionTaskStatusMessageSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type AnomalyDetectionTaskStatusMessage = z.infer<
  typeof AnomalyDetectionTaskStatusMessageSchema
>

export const ExecutionStatusSchema = z
  .object({
    Timestamp: z
      .intersection(TimestampStringSchema, z.any().meta({ description: "The run's timestamp." }))
      .exactOptional(),
    Status: z
      .intersection(
        AnomalyDetectionTaskStatusSchema,
        z.any().meta({ description: "The run's status." }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        AnomalyDetectionTaskStatusMessageSchema,
        z.any().meta({ description: 'The reason that the run failed, if applicable.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of an anomaly detector run.' })

export type ExecutionStatus = z.infer<typeof ExecutionStatusSchema>

export const ExecutionListSchema = z.array(ExecutionStatusSchema)

export type ExecutionList = z.infer<typeof ExecutionListSchema>

export const NextTokenSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(3000)

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeAnomalyDetectionExecutionsResponseSchema = z.object({
  ExecutionList: z
    .intersection(ExecutionListSchema, z.any().meta({ description: 'A list of detection jobs.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's included if more results are available.",
        }),
    )
    .exactOptional(),
})

export type DescribeAnomalyDetectionExecutionsResponse = z.infer<
  typeof DescribeAnomalyDetectionExecutionsResponseSchema
>

export const AnomalyDetectorNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .min(1)
  .max(63)

export type AnomalyDetectorName = z.infer<typeof AnomalyDetectorNameSchema>

export const AnomalyDetectorDescriptionSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type AnomalyDetectorDescription = z.infer<typeof AnomalyDetectorDescriptionSchema>

export const AnomalyDetectorConfigSummarySchema = z
  .object({
    AnomalyDetectorFrequency: z
      .intersection(
        FrequencySchema,
        z
          .any()
          .meta({ description: 'The interval at which the detector analyzes its source data.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Contains information about a detector's configuration." })

export type AnomalyDetectorConfigSummary = z.infer<typeof AnomalyDetectorConfigSummarySchema>

export const AnomalyDetectorStatusSchema = z.enum([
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

export type AnomalyDetectorStatus = z.infer<typeof AnomalyDetectorStatusSchema>

export const ErrorMessageSchema = z.string().max(256)

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const KmsKeyArnSchema = z
  .string()
  .regex(
    /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
  )
  .min(20)
  .max(2048)

export type KmsKeyArn = z.infer<typeof KmsKeyArnSchema>

export const AnomalyDetectorFailureTypeSchema = z.enum([
  'ACTIVATION_FAILURE',
  'BACK_TEST_ACTIVATION_FAILURE',
  'DELETION_FAILURE',
  'DEACTIVATION_FAILURE',
])

export type AnomalyDetectorFailureType = z.infer<typeof AnomalyDetectorFailureTypeSchema>

export const DescribeAnomalyDetectorResponseSchema = z.object({
  AnomalyDetectorArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the detector.' }))
    .exactOptional(),
  AnomalyDetectorName: z
    .intersection(
      AnomalyDetectorNameSchema,
      z.any().meta({ description: 'The name of the detector.' }),
    )
    .exactOptional(),
  AnomalyDetectorDescription: z
    .intersection(
      AnomalyDetectorDescriptionSchema,
      z.any().meta({ description: 'A description of the detector.' }),
    )
    .exactOptional(),
  AnomalyDetectorConfig: z
    .intersection(
      AnomalyDetectorConfigSummarySchema,
      z.any().meta({ description: "Contains information about the detector's configuration." }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the detector was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the detector was last modified.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      AnomalyDetectorStatusSchema,
      z.any().meta({ description: 'The status of the detector.' }),
    )
    .exactOptional(),
  FailureReason: z
    .intersection(
      ErrorMessageSchema,
      z.any().meta({ description: 'The reason that the detector failed.' }),
    )
    .exactOptional(),
  KmsKeyArn: z
    .intersection(
      KmsKeyArnSchema,
      z.any().meta({ description: 'The ARN of the KMS key to use to encrypt your data.' }),
    )
    .exactOptional(),
  FailureType: z
    .intersection(
      AnomalyDetectorFailureTypeSchema,
      z.any().meta({ description: 'The process that caused the detector to fail.' }),
    )
    .exactOptional(),
})

export type DescribeAnomalyDetectorResponse = z.infer<typeof DescribeAnomalyDetectorResponseSchema>

export const MetricSetNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .min(1)
  .max(63)

export type MetricSetName = z.infer<typeof MetricSetNameSchema>

export const MetricSetDescriptionSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type MetricSetDescription = z.infer<typeof MetricSetDescriptionSchema>

export const OffsetSchema = z.int().min(0).max(432000)

export type Offset = z.infer<typeof OffsetSchema>

export const MetricListSchema = z.array(MetricSchema).min(1)

export type MetricList = z.infer<typeof MetricListSchema>

export const TimestampColumnSchema = z
  .object({
    ColumnName: z
      .intersection(
        ColumnNameSchema,
        z.any().meta({ description: 'The name of the timestamp column.' }),
      )
      .exactOptional(),
    ColumnFormat: z
      .intersection(
        DateTimeFormatSchema,
        z.any().meta({ description: 'The format of the timestamp column.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the column used to track time in a source data file.',
  })

export type TimestampColumn = z.infer<typeof TimestampColumnSchema>

export const DimensionListSchema = z.array(ColumnNameSchema).min(1)

export type DimensionList = z.infer<typeof DimensionListSchema>

export const TimezoneSchema = z
  .string()
  .regex(/.*\S.*/)
  .max(60)

export type Timezone = z.infer<typeof TimezoneSchema>

export const MetricSourceSchema = z
  .object({
    S3SourceConfig: S3SourceConfigSchema.exactOptional(),
    AppFlowConfig: z
      .intersection(
        AppFlowConfigSchema,
        z.any().meta({ description: 'Details about an AppFlow datasource.' }),
      )
      .exactOptional(),
    CloudWatchConfig: z
      .intersection(
        CloudWatchConfigSchema,
        z.any().meta({ description: 'Details about an Amazon CloudWatch monitoring datasource.' }),
      )
      .exactOptional(),
    RDSSourceConfig: z
      .intersection(
        RDSSourceConfigSchema,
        z
          .any()
          .meta({
            description: 'Details about an Amazon Relational Database Service (RDS) datasource.',
          }),
      )
      .exactOptional(),
    RedshiftSourceConfig: z
      .intersection(
        RedshiftSourceConfigSchema,
        z.any().meta({ description: 'Details about an Amazon Redshift database datasource.' }),
      )
      .exactOptional(),
    AthenaSourceConfig: z
      .intersection(
        AthenaSourceConfigSchema,
        z.any().meta({ description: 'Details about an Amazon Athena datasource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about source data used to generate metrics.' })

export type MetricSource = z.infer<typeof MetricSourceSchema>

export const MetricSetDimensionFilterListSchema = z.array(MetricSetDimensionFilterSchema)

export type MetricSetDimensionFilterList = z.infer<typeof MetricSetDimensionFilterListSchema>

export const DescribeMetricSetResponseSchema = z.object({
  MetricSetArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the dataset.' }))
    .exactOptional(),
  AnomalyDetectorArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the detector that contains the dataset.' }),
    )
    .exactOptional(),
  MetricSetName: z
    .intersection(MetricSetNameSchema, z.any().meta({ description: 'The name of the dataset.' }))
    .exactOptional(),
  MetricSetDescription: z
    .intersection(
      MetricSetDescriptionSchema,
      z.any().meta({ description: "The dataset's description." }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the dataset was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the dataset was last modified.' }),
    )
    .exactOptional(),
  Offset: z
    .intersection(
      OffsetSchema,
      z
        .any()
        .meta({
          description:
            'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        }),
    )
    .exactOptional(),
  MetricList: z
    .intersection(
      MetricListSchema,
      z.any().meta({ description: 'A list of the metrics defined by the dataset.' }),
    )
    .exactOptional(),
  TimestampColumn: z
    .intersection(
      TimestampColumnSchema,
      z
        .any()
        .meta({
          description:
            'Contains information about the column used for tracking time in your source data.',
        }),
    )
    .exactOptional(),
  DimensionList: z
    .intersection(
      DimensionListSchema,
      z.any().meta({ description: 'A list of the dimensions chosen for analysis.' }),
    )
    .exactOptional(),
  MetricSetFrequency: z
    .intersection(
      FrequencySchema,
      z
        .any()
        .meta({ description: 'The interval at which the data will be analyzed for anomalies.' }),
    )
    .exactOptional(),
  Timezone: z
    .intersection(
      TimezoneSchema,
      z.any().meta({ description: "The time zone in which the dataset's data was recorded." }),
    )
    .exactOptional(),
  MetricSource: z
    .intersection(
      MetricSourceSchema,
      z.any().meta({ description: "Contains information about the dataset's source data." }),
    )
    .exactOptional(),
  DimensionFilterList: z
    .intersection(
      MetricSetDimensionFilterListSchema,
      z
        .any()
        .meta({
          description: 'The dimensions and their values that were used to filter the dataset.',
        }),
    )
    .exactOptional(),
})

export type DescribeMetricSetResponse = z.infer<typeof DescribeMetricSetResponseSchema>

export const StringAttributeValueSchema = z.string()

export type StringAttributeValue = z.infer<typeof StringAttributeValueSchema>

export const NumberAttributeValueSchema = z.string()

export type NumberAttributeValue = z.infer<typeof NumberAttributeValueSchema>

export const BinaryAttributeValueSchema = z.string()

export type BinaryAttributeValue = z.infer<typeof BinaryAttributeValueSchema>

export const StringListAttributeValueSchema = z.array(StringAttributeValueSchema)

export type StringListAttributeValue = z.infer<typeof StringListAttributeValueSchema>

export const NumberListAttributeValueSchema = z.array(NumberAttributeValueSchema)

export type NumberListAttributeValue = z.infer<typeof NumberListAttributeValueSchema>

export const BinaryListAttributeValueSchema = z.array(BinaryAttributeValueSchema)

export type BinaryListAttributeValue = z.infer<typeof BinaryListAttributeValueSchema>

export const AttributeValueSchema = z
  .object({
    S: z
      .intersection(StringAttributeValueSchema, z.any().meta({ description: 'A string.' }))
      .exactOptional(),
    N: z
      .intersection(NumberAttributeValueSchema, z.any().meta({ description: 'A number.' }))
      .exactOptional(),
    B: z
      .intersection(BinaryAttributeValueSchema, z.any().meta({ description: 'A binary value.' }))
      .exactOptional(),
    SS: z
      .intersection(
        StringListAttributeValueSchema,
        z.any().meta({ description: 'A list of strings.' }),
      )
      .exactOptional(),
    NS: z
      .intersection(
        NumberListAttributeValueSchema,
        z.any().meta({ description: 'A list of numbers.' }),
      )
      .exactOptional(),
    BS: z
      .intersection(
        BinaryListAttributeValueSchema,
        z.any().meta({ description: 'A list of binary values.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An attribute value.' })

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const ConfidenceSchema = z.enum(['HIGH', 'LOW', 'NONE'])

export type Confidence = z.infer<typeof ConfidenceSchema>

export const MessageSchema = z.string()

export type Message = z.infer<typeof MessageSchema>

export const DetectedFieldSchema = z
  .object({
    Value: z
      .intersection(AttributeValueSchema, z.any().meta({ description: "The field's value." }))
      .exactOptional(),
    Confidence: z
      .intersection(ConfidenceSchema, z.any().meta({ description: "The field's confidence." }))
      .exactOptional(),
    Message: z
      .intersection(MessageSchema, z.any().meta({ description: "The field's message." }))
      .exactOptional(),
  })
  .meta({ description: 'An inferred field.' })

export type DetectedField = z.infer<typeof DetectedFieldSchema>

export const DetectedCsvFormatDescriptorSchema = z
  .object({
    FileCompression: z
      .intersection(
        DetectedFieldSchema,
        z.any().meta({ description: "The format's file compression." }),
      )
      .exactOptional(),
    Charset: z
      .intersection(DetectedFieldSchema, z.any().meta({ description: "The format's charset." }))
      .exactOptional(),
    ContainsHeader: z
      .intersection(
        DetectedFieldSchema,
        z.any().meta({ description: 'Whether the format includes a header.' }),
      )
      .exactOptional(),
    Delimiter: z
      .intersection(DetectedFieldSchema, z.any().meta({ description: "The format's delimiter." }))
      .exactOptional(),
    HeaderList: z
      .intersection(DetectedFieldSchema, z.any().meta({ description: "The format's header list." }))
      .exactOptional(),
    QuoteSymbol: z
      .intersection(
        DetectedFieldSchema,
        z.any().meta({ description: "The format's quote symbol." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Properties of an inferred CSV format.' })

export type DetectedCsvFormatDescriptor = z.infer<typeof DetectedCsvFormatDescriptorSchema>

export const DetectedJsonFormatDescriptorSchema = z
  .object({
    FileCompression: z
      .intersection(
        DetectedFieldSchema,
        z.any().meta({ description: "The format's file compression." }),
      )
      .exactOptional(),
    Charset: z
      .intersection(
        DetectedFieldSchema,
        z.any().meta({ description: "The format's character set." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A detected JSON format descriptor.' })

export type DetectedJsonFormatDescriptor = z.infer<typeof DetectedJsonFormatDescriptorSchema>

export const DetectedFileFormatDescriptorSchema = z
  .object({
    CsvFormatDescriptor: z
      .intersection(
        DetectedCsvFormatDescriptorSchema,
        z.any().meta({ description: 'Details about a CSV format.' }),
      )
      .exactOptional(),
    JsonFormatDescriptor: z
      .intersection(
        DetectedJsonFormatDescriptorSchema,
        z.any().meta({ description: 'Details about a JSON format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Properties of an inferred data format.' })

export type DetectedFileFormatDescriptor = z.infer<typeof DetectedFileFormatDescriptorSchema>

export const DetectedS3SourceConfigSchema = z
  .object({
    FileFormatDescriptor: z
      .intersection(
        DetectedFileFormatDescriptorSchema,
        z.any().meta({ description: "The source's file format descriptor." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An inferred source configuration.' })

export type DetectedS3SourceConfig = z.infer<typeof DetectedS3SourceConfigSchema>

export const DetectedMetricSourceSchema = z
  .object({
    S3SourceConfig: z
      .intersection(
        DetectedS3SourceConfigSchema,
        z.any().meta({ description: "The data source's source configuration." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An inferred data source.' })

export type DetectedMetricSource = z.infer<typeof DetectedMetricSourceSchema>

export const DetectedMetricSetConfigSchema = z
  .object({
    Offset: z
      .intersection(DetectedFieldSchema, z.any().meta({ description: "The dataset's offset." }))
      .exactOptional(),
    MetricSetFrequency: z
      .intersection(DetectedFieldSchema, z.any().meta({ description: "The dataset's interval." }))
      .exactOptional(),
    MetricSource: z
      .intersection(
        DetectedMetricSourceSchema,
        z.any().meta({ description: "The dataset's data source." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An inferred dataset configuration.' })

export type DetectedMetricSetConfig = z.infer<typeof DetectedMetricSetConfigSchema>

export const DetectMetricSetConfigResponseSchema = z.object({
  DetectedMetricSetConfig: z
    .intersection(
      DetectedMetricSetConfigSchema,
      z.any().meta({ description: 'The inferred dataset configuration for the datasource.' }),
    )
    .exactOptional(),
})

export type DetectMetricSetConfigResponse = z.infer<typeof DetectMetricSetConfigResponseSchema>

export const AutoDetectionS3SourceConfigSchema = z
  .object({
    TemplatedPathList: z
      .intersection(
        TemplatedPathListSchema,
        z.any().meta({ description: "The config's templated path list." }),
      )
      .exactOptional(),
    HistoricalDataPathList: z
      .intersection(
        HistoricalDataPathListSchema,
        z.any().meta({ description: "The config's historical data path list." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An auto detection source config.' })

export type AutoDetectionS3SourceConfig = z.infer<typeof AutoDetectionS3SourceConfigSchema>

export const UUIDSchema = z
  .string()
  .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
  .max(63)

export type UUID = z.infer<typeof UUIDSchema>

export const ScoreSchema = z.number().min(0).max(100)

export type Score = z.infer<typeof ScoreSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const DimensionValueContributionSchema = z
  .object({
    DimensionValue: z
      .intersection(
        DimensionValueSchema,
        z.any().meta({ description: 'The value of the dimension.' }),
      )
      .exactOptional(),
    ContributionScore: z
      .intersection(ScoreSchema, z.any().meta({ description: 'The severity score of the value.' }))
      .exactOptional(),
  })
  .meta({ description: 'The severity of a value of a dimension that contributed to an anomaly.' })

export type DimensionValueContribution = z.infer<typeof DimensionValueContributionSchema>

export const DimensionValueContributionListSchema = z.array(DimensionValueContributionSchema)

export type DimensionValueContributionList = z.infer<typeof DimensionValueContributionListSchema>

export const DimensionContributionSchema = z
  .object({
    DimensionName: z
      .intersection(ColumnNameSchema, z.any().meta({ description: 'The name of the dimension.' }))
      .exactOptional(),
    DimensionValueContributionList: z
      .intersection(
        DimensionValueContributionListSchema,
        z
          .any()
          .meta({ description: 'A list of dimension values that contributed to the anomaly.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a dimension that contributed to an anomaly.' })

export type DimensionContribution = z.infer<typeof DimensionContributionSchema>

export const DimensionContributionListSchema = z.array(DimensionContributionSchema)

export type DimensionContributionList = z.infer<typeof DimensionContributionListSchema>

export const ContributionMatrixSchema = z
  .object({
    DimensionContributionList: z
      .intersection(
        DimensionContributionListSchema,
        z.any().meta({ description: 'A list of contributing dimensions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about dimensions that contributed to an anomaly.' })

export type ContributionMatrix = z.infer<typeof ContributionMatrixSchema>

export const MetricLevelImpactSchema = z
  .object({
    MetricName: z
      .intersection(MetricNameSchema, z.any().meta({ description: 'The name of the measure.' }))
      .exactOptional(),
    NumTimeSeries: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of anomalous metrics for the measure.' }),
      )
      .exactOptional(),
    ContributionMatrix: z
      .intersection(
        ContributionMatrixSchema,
        z
          .any()
          .meta({ description: 'Details about the dimensions that contributed to the anomaly.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a measure affected by an anomaly.' })

export type MetricLevelImpact = z.infer<typeof MetricLevelImpactSchema>

export const MetricLevelImpactListSchema = z.array(MetricLevelImpactSchema)

export type MetricLevelImpactList = z.infer<typeof MetricLevelImpactListSchema>

export const AnomalyGroupSchema = z
  .object({
    StartTime: z
      .intersection(
        TimestampStringSchema,
        z.any().meta({ description: 'The start time for the group.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampStringSchema,
        z.any().meta({ description: 'The end time for the group.' }),
      )
      .exactOptional(),
    AnomalyGroupId: z
      .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the anomaly group.' }))
      .exactOptional(),
    AnomalyGroupScore: z
      .intersection(ScoreSchema, z.any().meta({ description: 'The severity score of the group.' }))
      .exactOptional(),
    PrimaryMetricName: z
      .intersection(
        MetricNameSchema,
        z.any().meta({ description: 'The name of the primary affected measure for the group.' }),
      )
      .exactOptional(),
    MetricLevelImpactList: z
      .intersection(
        MetricLevelImpactListSchema,
        z.any().meta({ description: 'A list of measures affected by the anomaly.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A group of anomalous metrics' })

export type AnomalyGroup = z.infer<typeof AnomalyGroupSchema>

export const GetAnomalyGroupResponseSchema = z.object({
  AnomalyGroup: z
    .intersection(
      AnomalyGroupSchema,
      z.any().meta({ description: 'Details about the anomaly group.' }),
    )
    .exactOptional(),
})

export type GetAnomalyGroupResponse = z.infer<typeof GetAnomalyGroupResponseSchema>

export const DataQualityMetricTypeSchema = z.enum([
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

export type DataQualityMetricType = z.infer<typeof DataQualityMetricTypeSchema>

export const DataQualityMetricDescriptionSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type DataQualityMetricDescription = z.infer<typeof DataQualityMetricDescriptionSchema>

export const RelatedColumnNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type RelatedColumnName = z.infer<typeof RelatedColumnNameSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const DataQualityMetricSchema = z
  .object({
    MetricType: z
      .intersection(
        DataQualityMetricTypeSchema,
        z.any().meta({ description: 'The name of the data quality metric.' }),
      )
      .exactOptional(),
    MetricDescription: z
      .intersection(
        DataQualityMetricDescriptionSchema,
        z.any().meta({ description: 'A description of the data quality metric.' }),
      )
      .exactOptional(),
    RelatedColumnName: z
      .intersection(
        RelatedColumnNameSchema,
        z.any().meta({ description: 'The column that is being monitored.' }),
      )
      .exactOptional(),
    MetricValue: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The value of the data quality metric.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An array that describes a data quality metric. Each <code>DataQualityMetric</code> object contains the data quality metric name, its value, a description of the metric, and the affected column.',
  })

export type DataQualityMetric = z.infer<typeof DataQualityMetricSchema>

export const DataQualityMetricListSchema = z.array(DataQualityMetricSchema)

export type DataQualityMetricList = z.infer<typeof DataQualityMetricListSchema>

export const MetricSetDataQualityMetricSchema = z
  .object({
    MetricSetArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the data quality metric array.',
          }),
      )
      .exactOptional(),
    DataQualityMetricList: z
      .intersection(
        DataQualityMetricListSchema,
        z
          .any()
          .meta({
            description:
              'The array of data quality metrics contained in the data quality metric set.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An array of <code>DataQualityMetric</code> objects that describes one or more data quality metrics.',
  })

export type MetricSetDataQualityMetric = z.infer<typeof MetricSetDataQualityMetricSchema>

export const MetricSetDataQualityMetricListSchema = z.array(MetricSetDataQualityMetricSchema)

export type MetricSetDataQualityMetricList = z.infer<typeof MetricSetDataQualityMetricListSchema>

export const AnomalyDetectorDataQualityMetricSchema = z
  .object({
    StartTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The start time for the data quality metrics collection.' }),
      )
      .exactOptional(),
    MetricSetDataQualityMetricList: z
      .intersection(
        MetricSetDataQualityMetricListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>DataQualityMetricList</code> objects. Each object in the array contains information about a data quality metric.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Aggregated details about the data quality metrics collected for the <code>AnomalyDetectorArn</code> provided in the <a>GetDataQualityMetrics</a> object.',
  })

export type AnomalyDetectorDataQualityMetric = z.infer<
  typeof AnomalyDetectorDataQualityMetricSchema
>

export const AnomalyDetectorDataQualityMetricListSchema = z.array(
  AnomalyDetectorDataQualityMetricSchema,
)

export type AnomalyDetectorDataQualityMetricList = z.infer<
  typeof AnomalyDetectorDataQualityMetricListSchema
>

export const GetDataQualityMetricsResponseSchema = z.object({
  AnomalyDetectorDataQualityMetricList: z
    .intersection(
      AnomalyDetectorDataQualityMetricListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the data quality metrics for the <code>AnomalyDetectorArn</code> that you requested.',
        }),
    )
    .exactOptional(),
})

export type GetDataQualityMetricsResponse = z.infer<typeof GetDataQualityMetricsResponseSchema>

export const TimeSeriesIdSchema = z
  .string()
  .regex(/.*\S.*/)
  .max(520)

export type TimeSeriesId = z.infer<typeof TimeSeriesIdSchema>

export const TimeSeriesFeedbackSchema = z
  .object({
    TimeSeriesId: z
      .intersection(TimeSeriesIdSchema, z.any().meta({ description: 'The ID of the metric.' }))
      .exactOptional(),
    IsAnomaly: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Feedback on whether the metric is a legitimate anomaly.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about feedback submitted for an anomalous metric.' })

export type TimeSeriesFeedback = z.infer<typeof TimeSeriesFeedbackSchema>

export const TimeSeriesFeedbackListSchema = z.array(TimeSeriesFeedbackSchema)

export type TimeSeriesFeedbackList = z.infer<typeof TimeSeriesFeedbackListSchema>

export const GetFeedbackResponseSchema = z.object({
  AnomalyGroupTimeSeriesFeedback: z
    .intersection(
      TimeSeriesFeedbackListSchema,
      z.any().meta({ description: 'Feedback for an anomalous metric.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's included if more results are available.",
        }),
    )
    .exactOptional(),
})

export type GetFeedbackResponse = z.infer<typeof GetFeedbackResponseSchema>

export const HeaderValueSchema = z.string()

export type HeaderValue = z.infer<typeof HeaderValueSchema>

export const HeaderValueListSchema = z.array(HeaderValueSchema)

export type HeaderValueList = z.infer<typeof HeaderValueListSchema>

export const DataItemSchema = z.string()

export type DataItem = z.infer<typeof DataItemSchema>

export const SampleRowSchema = z.array(DataItemSchema)

export type SampleRow = z.infer<typeof SampleRowSchema>

export const SampleRowsSchema = z.array(SampleRowSchema)

export type SampleRows = z.infer<typeof SampleRowsSchema>

export const GetSampleDataResponseSchema = z.object({
  HeaderValues: z
    .intersection(
      HeaderValueListSchema,
      z.any().meta({ description: 'A list of header labels for the records.' }),
    )
    .exactOptional(),
  SampleRows: z
    .intersection(SampleRowsSchema, z.any().meta({ description: 'A list of records.' }))
    .exactOptional(),
})

export type GetSampleDataResponse = z.infer<typeof GetSampleDataResponseSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const AlertSummarySchema = z
  .object({
    AlertArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the alert.' }))
      .exactOptional(),
    AnomalyDetectorArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the detector to which the alert is attached.' }),
      )
      .exactOptional(),
    AlertName: z
      .intersection(AlertNameSchema, z.any().meta({ description: 'The name of the alert.' }))
      .exactOptional(),
    AlertSensitivityThreshold: z
      .intersection(
        SensitivityThresholdSchema,
        z.any().meta({ description: 'The minimum severity for an anomaly to trigger the alert.' }),
      )
      .exactOptional(),
    AlertType: z
      .intersection(AlertTypeSchema, z.any().meta({ description: 'The type of the alert.' }))
      .exactOptional(),
    AlertStatus: z
      .intersection(AlertStatusSchema, z.any().meta({ description: 'The status of the alert.' }))
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the alert was last modified.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the alert was created.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The alert\'s <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Provides a summary of an alert's configuration." })

export type AlertSummary = z.infer<typeof AlertSummarySchema>

export const AlertSummaryListSchema = z.array(AlertSummarySchema)

export type AlertSummaryList = z.infer<typeof AlertSummaryListSchema>

export const ListAlertsResponseSchema = z.object({
  AlertSummaryList: z
    .intersection(
      AlertSummaryListSchema,
      z.any().meta({ description: 'Contains information about an alert.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, the service returns this token. To retrieve the next set of results, use this token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListAlertsResponse = z.infer<typeof ListAlertsResponseSchema>

export const AnomalyDetectorSummarySchema = z
  .object({
    AnomalyDetectorArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the detector.' }))
      .exactOptional(),
    AnomalyDetectorName: z
      .intersection(
        AnomalyDetectorNameSchema,
        z.any().meta({ description: 'The name of the detector.' }),
      )
      .exactOptional(),
    AnomalyDetectorDescription: z
      .intersection(
        AnomalyDetectorDescriptionSchema,
        z.any().meta({ description: 'A description of the detector.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the detector was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the detector was last modified.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AnomalyDetectorStatusSchema,
        z.any().meta({ description: 'The status of detector.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The detector\'s <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an an anomaly detector.' })

export type AnomalyDetectorSummary = z.infer<typeof AnomalyDetectorSummarySchema>

export const AnomalyDetectorSummaryListSchema = z.array(AnomalyDetectorSummarySchema)

export type AnomalyDetectorSummaryList = z.infer<typeof AnomalyDetectorSummaryListSchema>

export const ListAnomalyDetectorsResponseSchema = z.object({
  AnomalyDetectorSummaryList: z
    .intersection(
      AnomalyDetectorSummaryListSchema,
      z
        .any()
        .meta({ description: 'A list of anomaly detectors in the account in the current region.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, the service returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListAnomalyDetectorsResponse = z.infer<typeof ListAnomalyDetectorsResponseSchema>

export const RelationshipTypeSchema = z.enum([
  'CAUSE_OF_INPUT_ANOMALY_GROUP',
  'EFFECT_OF_INPUT_ANOMALY_GROUP',
])

export type RelationshipType = z.infer<typeof RelationshipTypeSchema>

export const MetricChangePercentageSchema = z.number().min(0).max(100)

export type MetricChangePercentage = z.infer<typeof MetricChangePercentageSchema>

export const InterMetricImpactDetailsSchema = z
  .object({
    MetricName: z
      .intersection(MetricNameSchema, z.any().meta({ description: 'The name of the measure.' }))
      .exactOptional(),
    AnomalyGroupId: z
      .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the anomaly group.' }))
      .exactOptional(),
    RelationshipType: z
      .intersection(
        RelationshipTypeSchema,
        z
          .any()
          .meta({
            description:
              'Whether a measure is a potential cause of the anomaly group (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>), or whether the measure is impacted by the anomaly group (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>).',
          }),
      )
      .exactOptional(),
    ContributionPercentage: z
      .intersection(
        MetricChangePercentageSchema,
        z
          .any()
          .meta({
            description:
              'For potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>), the percentage contribution the measure has in causing the anomalies.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Aggregated details about the measures contributing to the anomaly group, and the measures potentially impacted by the anomaly group.</p> <p/>',
  })

export type InterMetricImpactDetails = z.infer<typeof InterMetricImpactDetailsSchema>

export const InterMetricImpactListSchema = z.array(InterMetricImpactDetailsSchema)

export type InterMetricImpactList = z.infer<typeof InterMetricImpactListSchema>

export const ListAnomalyGroupRelatedMetricsResponseSchema = z.object({
  InterMetricImpactList: z
    .intersection(
      InterMetricImpactListSchema,
      z
        .any()
        .meta({
          description:
            'Aggregated details about the measures contributing to the anomaly group, and the measures potentially impacted by the anomaly group.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's included if more results are available.",
        }),
    )
    .exactOptional(),
})

export type ListAnomalyGroupRelatedMetricsResponse = z.infer<
  typeof ListAnomalyGroupRelatedMetricsResponseSchema
>

export const AnomalyGroupSummarySchema = z
  .object({
    StartTime: z
      .intersection(
        TimestampStringSchema,
        z.any().meta({ description: 'The start time for the group.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampStringSchema,
        z.any().meta({ description: 'The end time for the group.' }),
      )
      .exactOptional(),
    AnomalyGroupId: z
      .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the anomaly group.' }))
      .exactOptional(),
    AnomalyGroupScore: z
      .intersection(ScoreSchema, z.any().meta({ description: 'The severity score of the group.' }))
      .exactOptional(),
    PrimaryMetricName: z
      .intersection(
        MetricNameSchema,
        z.any().meta({ description: 'The name of the primary affected measure for the group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a group of anomalous metrics.' })

export type AnomalyGroupSummary = z.infer<typeof AnomalyGroupSummarySchema>

export const AnomalyGroupSummaryListSchema = z.array(AnomalyGroupSummarySchema)

export type AnomalyGroupSummaryList = z.infer<typeof AnomalyGroupSummaryListSchema>

export const ItemizedMetricStatsSchema = z
  .object({
    MetricName: z
      .intersection(ColumnNameSchema, z.any().meta({ description: 'The name of the measure.' }))
      .exactOptional(),
    OccurrenceCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of times that the measure appears.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Aggregated statistics about a measure affected by an anomaly.' })

export type ItemizedMetricStats = z.infer<typeof ItemizedMetricStatsSchema>

export const ItemizedMetricStatsListSchema = z.array(ItemizedMetricStatsSchema)

export type ItemizedMetricStatsList = z.infer<typeof ItemizedMetricStatsListSchema>

export const AnomalyGroupStatisticsSchema = z
  .object({
    EvaluationStartDate: z
      .intersection(
        TimestampStringSchema,
        z.any().meta({ description: 'The start of the time range that was searched.' }),
      )
      .exactOptional(),
    TotalCount: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The number of groups found.' }))
      .exactOptional(),
    ItemizedMetricStatsList: z
      .intersection(
        ItemizedMetricStatsListSchema,
        z.any().meta({ description: 'Statistics for individual metrics within the group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Aggregated statistics for a group of anomalous metrics.' })

export type AnomalyGroupStatistics = z.infer<typeof AnomalyGroupStatisticsSchema>

export const ListAnomalyGroupSummariesResponseSchema = z.object({
  AnomalyGroupSummaryList: z
    .intersection(
      AnomalyGroupSummaryListSchema,
      z.any().meta({ description: 'A list of anomaly group summaries.' }),
    )
    .exactOptional(),
  AnomalyGroupStatistics: z
    .intersection(
      AnomalyGroupStatisticsSchema,
      z.any().meta({ description: 'Aggregated details about the anomaly groups.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's included if more results are available.",
        }),
    )
    .exactOptional(),
})

export type ListAnomalyGroupSummariesResponse = z.infer<
  typeof ListAnomalyGroupSummariesResponseSchema
>

export const TimestampListSchema = z.array(TimestampStringSchema)

export type TimestampList = z.infer<typeof TimestampListSchema>

export const DimensionNameValueSchema = z
  .object({
    DimensionName: z.intersection(
      ColumnNameSchema,
      z.any().meta({ description: 'The name of the dimension.' }),
    ),
    DimensionValue: z.intersection(
      DimensionValueSchema,
      z.any().meta({ description: 'The value of the dimension.' }),
    ),
  })
  .meta({ description: 'A dimension name and value.' })

export type DimensionNameValue = z.infer<typeof DimensionNameValueSchema>

export const DimensionNameValueListSchema = z.array(DimensionNameValueSchema)

export type DimensionNameValueList = z.infer<typeof DimensionNameValueListSchema>

export const MetricValueSchema = z.number()

export type MetricValue = z.infer<typeof MetricValueSchema>

export const MetricValueListSchema = z.array(MetricValueSchema)

export type MetricValueList = z.infer<typeof MetricValueListSchema>

export const TimeSeriesSchema = z
  .object({
    TimeSeriesId: z.intersection(
      TimeSeriesIdSchema,
      z.any().meta({ description: 'The ID of the metric.' }),
    ),
    DimensionList: z.intersection(
      DimensionNameValueListSchema,
      z.any().meta({ description: 'The dimensions of the metric.' }),
    ),
    MetricValueList: z.intersection(
      MetricValueListSchema,
      z.any().meta({ description: 'The values for the metric.' }),
    ),
  })
  .meta({
    description:
      'Details about a metric. A metric is an aggregation of the values of a measure for a dimension value, such as <i>availability</i> in the <i>us-east-1</i> Region.',
  })

export type TimeSeries = z.infer<typeof TimeSeriesSchema>

export const TimeSeriesListSchema = z.array(TimeSeriesSchema)

export type TimeSeriesList = z.infer<typeof TimeSeriesListSchema>

export const ListAnomalyGroupTimeSeriesResponseSchema = z.object({
  AnomalyGroupId: z
    .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the anomaly group.' }))
    .exactOptional(),
  MetricName: z
    .intersection(MetricNameSchema, z.any().meta({ description: 'The name of the measure field.' }))
    .exactOptional(),
  TimestampList: z
    .intersection(
      TimestampListSchema,
      z.any().meta({ description: 'Timestamps for the anomalous metrics.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's included if more results are available.",
        }),
    )
    .exactOptional(),
  TimeSeriesList: z
    .intersection(
      TimeSeriesListSchema,
      z.any().meta({ description: 'A list of anomalous metrics.' }),
    )
    .exactOptional(),
})

export type ListAnomalyGroupTimeSeriesResponse = z.infer<
  typeof ListAnomalyGroupTimeSeriesResponseSchema
>

export const MetricSetSummarySchema = z
  .object({
    MetricSetArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the dataset.' }))
      .exactOptional(),
    AnomalyDetectorArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the detector to which the dataset belongs.' }),
      )
      .exactOptional(),
    MetricSetDescription: z
      .intersection(
        MetricSetDescriptionSchema,
        z.any().meta({ description: 'The description of the dataset.' }),
      )
      .exactOptional(),
    MetricSetName: z
      .intersection(MetricSetNameSchema, z.any().meta({ description: 'The name of the dataset.' }))
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the dataset was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the dataset was last modified.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The dataset\'s <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a dataset.' })

export type MetricSetSummary = z.infer<typeof MetricSetSummarySchema>

export const MetricSetSummaryListSchema = z.array(MetricSetSummarySchema)

export type MetricSetSummaryList = z.infer<typeof MetricSetSummaryListSchema>

export const ListMetricSetsResponseSchema = z.object({
  MetricSetSummaryList: z
    .intersection(
      MetricSetSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the datasets in the AWS Region, with configuration details for each.',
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
            'If the response is truncated, the list call returns this token. To retrieve the next set of results, use the token in the next list request. ',
        }),
    )
    .exactOptional(),
})

export type ListMetricSetsResponse = z.infer<typeof ListMetricSetsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(TagMapSchema, z.any().meta({ description: "The resource's tags." }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutFeedbackResponseSchema = z.object({})

export type PutFeedbackResponse = z.infer<typeof PutFeedbackResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateAlertResponseSchema = z.object({
  AlertArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the updated alert.' }))
    .exactOptional(),
})

export type UpdateAlertResponse = z.infer<typeof UpdateAlertResponseSchema>

export const UpdateAnomalyDetectorResponseSchema = z.object({
  AnomalyDetectorArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the updated detector.' }))
    .exactOptional(),
})

export type UpdateAnomalyDetectorResponse = z.infer<typeof UpdateAnomalyDetectorResponseSchema>

export const UpdateMetricSetResponseSchema = z.object({
  MetricSetArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the dataset.' }))
    .exactOptional(),
})

export type UpdateMetricSetResponse = z.infer<typeof UpdateMetricSetResponseSchema>

export const ActivateAnomalyDetectorRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the anomaly detector.' }),
  ),
})

export type ActivateAnomalyDetectorRequest = z.infer<typeof ActivateAnomalyDetectorRequestSchema>

export const AnomalyDetectorConfigSchema = z
  .object({
    AnomalyDetectorFrequency: z
      .intersection(
        FrequencySchema,
        z
          .any()
          .meta({ description: 'The frequency at which the detector analyzes its source data.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Contains information about a detector's configuration." })

export type AnomalyDetectorConfig = z.infer<typeof AnomalyDetectorConfigSchema>

export const AnomalyGroupTimeSeriesSchema = z
  .object({
    AnomalyGroupId: z.intersection(
      UUIDSchema,
      z.any().meta({ description: 'The ID of the anomaly group.' }),
    ),
    TimeSeriesId: z
      .intersection(TimeSeriesIdSchema, z.any().meta({ description: 'The ID of the metric.' }))
      .exactOptional(),
  })
  .meta({ description: 'An anomalous metric in an anomaly group.' })

export type AnomalyGroupTimeSeries = z.infer<typeof AnomalyGroupTimeSeriesSchema>

export const AnomalyGroupTimeSeriesFeedbackSchema = z
  .object({
    AnomalyGroupId: z.intersection(
      UUIDSchema,
      z.any().meta({ description: 'The ID of the anomaly group.' }),
    ),
    TimeSeriesId: z.intersection(
      TimeSeriesIdSchema,
      z.any().meta({ description: 'The ID of the metric.' }),
    ),
    IsAnomaly: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Feedback on whether the metric is a legitimate anomaly.' }),
    ),
  })
  .meta({ description: 'Feedback for an anomalous metric.' })

export type AnomalyGroupTimeSeriesFeedback = z.infer<typeof AnomalyGroupTimeSeriesFeedbackSchema>

export const AutoDetectionMetricSourceSchema = z
  .object({
    S3SourceConfig: z
      .intersection(
        AutoDetectionS3SourceConfigSchema,
        z.any().meta({ description: "The source's source config." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An auto detection metric source.' })

export type AutoDetectionMetricSource = z.infer<typeof AutoDetectionMetricSourceSchema>

export const BackTestAnomalyDetectorRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
  ),
})

export type BackTestAnomalyDetectorRequest = z.infer<typeof BackTestAnomalyDetectorRequestSchema>

export const CreateAlertRequestSchema = z.object({
  AlertName: z.intersection(
    AlertNameSchema,
    z.any().meta({ description: 'The name of the alert.' }),
  ),
  AlertSensitivityThreshold: z
    .intersection(
      SensitivityThresholdSchema,
      z
        .any()
        .meta({
          description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
        }),
    )
    .exactOptional(),
  AlertDescription: z
    .intersection(
      AlertDescriptionSchema,
      z.any().meta({ description: 'A description of the alert.' }),
    )
    .exactOptional(),
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the detector to which the alert is attached.' }),
  ),
  Action: z.intersection(
    ActionSchema,
    z.any().meta({ description: 'Action that will be triggered when there is an alert.' }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
        }),
    )
    .exactOptional(),
  AlertFilters: z
    .intersection(
      AlertFiltersSchema,
      z
        .any()
        .meta({
          description:
            'The configuration of the alert filters, containing MetricList and DimensionFilterList.',
        }),
    )
    .exactOptional(),
})

export type CreateAlertRequest = z.infer<typeof CreateAlertRequestSchema>

export const CreateAnomalyDetectorRequestSchema = z.object({
  AnomalyDetectorName: z.intersection(
    AnomalyDetectorNameSchema,
    z.any().meta({ description: 'The name of the detector.' }),
  ),
  AnomalyDetectorDescription: z
    .intersection(
      AnomalyDetectorDescriptionSchema,
      z.any().meta({ description: 'A description of the detector.' }),
    )
    .exactOptional(),
  AnomalyDetectorConfig: z.intersection(
    AnomalyDetectorConfigSchema,
    z
      .any()
      .meta({
        description: 'Contains information about the configuration of the anomaly detector.',
      }),
  ),
  KmsKeyArn: z
    .intersection(
      KmsKeyArnSchema,
      z.any().meta({ description: 'The ARN of the KMS key to use to encrypt your data.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
        }),
    )
    .exactOptional(),
})

export type CreateAnomalyDetectorRequest = z.infer<typeof CreateAnomalyDetectorRequestSchema>

export const CreateMetricSetRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the anomaly detector that will use the dataset.' }),
  ),
  MetricSetName: z.intersection(
    MetricSetNameSchema,
    z.any().meta({ description: 'The name of the dataset.' }),
  ),
  MetricSetDescription: z
    .intersection(
      MetricSetDescriptionSchema,
      z.any().meta({ description: 'A description of the dataset you are creating.' }),
    )
    .exactOptional(),
  MetricList: z.intersection(
    MetricListSchema,
    z.any().meta({ description: 'A list of metrics that the dataset will contain.' }),
  ),
  Offset: z
    .intersection(
      OffsetSchema,
      z
        .any()
        .meta({
          description:
            'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        }),
    )
    .exactOptional(),
  TimestampColumn: z
    .intersection(
      TimestampColumnSchema,
      z
        .any()
        .meta({
          description:
            'Contains information about the column used for tracking time in your source data.',
        }),
    )
    .exactOptional(),
  DimensionList: z
    .intersection(
      DimensionListSchema,
      z.any().meta({ description: 'A list of the fields you want to treat as dimensions.' }),
    )
    .exactOptional(),
  MetricSetFrequency: z
    .intersection(
      FrequencySchema,
      z
        .any()
        .meta({
          description: 'The frequency with which the source data will be analyzed for anomalies.',
        }),
    )
    .exactOptional(),
  MetricSource: z.intersection(
    MetricSourceSchema,
    z
      .any()
      .meta({
        description: 'Contains information about how the source data should be interpreted.',
      }),
  ),
  Timezone: z
    .intersection(
      TimezoneSchema,
      z.any().meta({ description: 'The time zone in which your source data was recorded.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
        }),
    )
    .exactOptional(),
  DimensionFilterList: z
    .intersection(
      MetricSetDimensionFilterListSchema,
      z
        .any()
        .meta({
          description: 'A list of filters that specify which data is kept for anomaly detection.',
        }),
    )
    .exactOptional(),
})

export type CreateMetricSetRequest = z.infer<typeof CreateMetricSetRequestSchema>

export const DeactivateAnomalyDetectorRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
  ),
})

export type DeactivateAnomalyDetectorRequest = z.infer<
  typeof DeactivateAnomalyDetectorRequestSchema
>

export const DeleteAlertRequestSchema = z.object({
  AlertArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the alert to delete.' }),
  ),
})

export type DeleteAlertRequest = z.infer<typeof DeleteAlertRequestSchema>

export const DeleteAnomalyDetectorRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the detector to delete.' }),
  ),
})

export type DeleteAnomalyDetectorRequest = z.infer<typeof DeleteAnomalyDetectorRequestSchema>

export const DescribeAlertRequestSchema = z.object({
  AlertArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the alert to describe.' }),
  ),
})

export type DescribeAlertRequest = z.infer<typeof DescribeAlertRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeAnomalyDetectionExecutionsRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
  ),
  Timestamp: z
    .intersection(
      TimestampStringSchema,
      z.any().meta({ description: 'The timestamp of the anomaly detection job.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items to return in the response.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        }),
    )
    .exactOptional(),
})

export type DescribeAnomalyDetectionExecutionsRequest = z.infer<
  typeof DescribeAnomalyDetectionExecutionsRequestSchema
>

export const DescribeAnomalyDetectorRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the detector to describe.' }),
  ),
})

export type DescribeAnomalyDetectorRequest = z.infer<typeof DescribeAnomalyDetectorRequestSchema>

export const DescribeMetricSetRequestSchema = z.object({
  MetricSetArn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN of the dataset.' })),
})

export type DescribeMetricSetRequest = z.infer<typeof DescribeMetricSetRequestSchema>

export const DetectMetricSetConfigRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'An anomaly detector ARN.' }),
  ),
  AutoDetectionMetricSource: z.intersection(
    AutoDetectionMetricSourceSchema,
    z.any().meta({ description: 'A data source.' }),
  ),
})

export type DetectMetricSetConfigRequest = z.infer<typeof DetectMetricSetConfigRequestSchema>

export const GetAnomalyGroupRequestSchema = z.object({
  AnomalyGroupId: z.intersection(
    UUIDSchema,
    z.any().meta({ description: 'The ID of the anomaly group.' }),
  ),
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
  ),
})

export type GetAnomalyGroupRequest = z.infer<typeof GetAnomalyGroupRequestSchema>

export const GetDataQualityMetricsRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
      }),
  ),
  MetricSetArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of a specific data quality metric set.',
        }),
    )
    .exactOptional(),
})

export type GetDataQualityMetricsRequest = z.infer<typeof GetDataQualityMetricsRequestSchema>

export const GetFeedbackRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
  ),
  AnomalyGroupTimeSeriesFeedback: z.intersection(
    AnomalyGroupTimeSeriesSchema,
    z.any().meta({ description: 'The anomalous metric and group ID.' }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        }),
    )
    .exactOptional(),
})

export type GetFeedbackRequest = z.infer<typeof GetFeedbackRequestSchema>

export const SampleDataS3SourceConfigSchema = z
  .object({
    RoleArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the role.' }),
    ),
    TemplatedPathList: z
      .intersection(
        TemplatedPathListSchema,
        z
          .any()
          .meta({ description: 'An array of strings containing the list of templated paths.' }),
      )
      .exactOptional(),
    HistoricalDataPathList: z
      .intersection(
        HistoricalDataPathListSchema,
        z
          .any()
          .meta({
            description: 'An array of strings containing the historical set of data paths.',
          }),
      )
      .exactOptional(),
    FileFormatDescriptor: FileFormatDescriptorSchema,
  })
  .meta({ description: 'Contains information about the source configuration in Amazon S3.' })

export type SampleDataS3SourceConfig = z.infer<typeof SampleDataS3SourceConfigSchema>

export const GetSampleDataRequestSchema = z.object({
  S3SourceConfig: z
    .intersection(
      SampleDataS3SourceConfigSchema,
      z.any().meta({ description: 'A datasource bucket in Amazon S3.' }),
    )
    .exactOptional(),
})

export type GetSampleDataRequest = z.infer<typeof GetSampleDataRequestSchema>

export const ListAlertsRequestSchema = z.object({
  AnomalyDetectorArn: z
    .intersection(ArnSchema, z.any().meta({ description: "The ARN of the alert's detector." }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request is truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results that will be displayed by the request.',
        }),
    )
    .exactOptional(),
})

export type ListAlertsRequest = z.infer<typeof ListAlertsRequestSchema>

export const ListAnomalyDetectorsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
})

export type ListAnomalyDetectorsRequest = z.infer<typeof ListAnomalyDetectorsRequestSchema>

export const ListAnomalyGroupRelatedMetricsRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
  ),
  AnomalyGroupId: z.intersection(
    UUIDSchema,
    z.any().meta({ description: 'The ID of the anomaly group.' }),
  ),
  RelationshipTypeFilter: z
    .intersection(
      RelationshipTypeSchema,
      z
        .any()
        .meta({
          description:
            'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        }),
    )
    .exactOptional(),
})

export type ListAnomalyGroupRelatedMetricsRequest = z.infer<
  typeof ListAnomalyGroupRelatedMetricsRequestSchema
>

export const ListAnomalyGroupSummariesRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
  ),
  SensitivityThreshold: z.intersection(
    SensitivityThresholdSchema,
    z.any().meta({ description: 'The minimum severity score for inclusion in the output.' }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        }),
    )
    .exactOptional(),
})

export type ListAnomalyGroupSummariesRequest = z.infer<
  typeof ListAnomalyGroupSummariesRequestSchema
>

export const ListAnomalyGroupTimeSeriesRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
  ),
  AnomalyGroupId: z.intersection(
    UUIDSchema,
    z.any().meta({ description: 'The ID of the anomaly group.' }),
  ),
  MetricName: z.intersection(
    MetricNameSchema,
    z.any().meta({ description: 'The name of the measure field.' }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        }),
    )
    .exactOptional(),
})

export type ListAnomalyGroupTimeSeriesRequest = z.infer<
  typeof ListAnomalyGroupTimeSeriesRequestSchema
>

export const ListMetricSetsRequestSchema = z.object({
  AnomalyDetectorArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the anomaly detector containing the metrics sets to list.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
})

export type ListMetricSetsRequest = z.infer<typeof ListMetricSetsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutFeedbackRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
  ),
  AnomalyGroupTimeSeriesFeedback: z.intersection(
    AnomalyGroupTimeSeriesFeedbackSchema,
    z.any().meta({ description: 'Feedback for an anomalous metric.' }),
  ),
})

export type PutFeedbackRequest = z.infer<typeof PutFeedbackRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          'Tags to apply to the resource. Tag keys and values can contain letters, numbers, spaces, and the following symbols: <code>_.:/=+@-</code> ',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAlertRequestSchema = z.object({
  AlertArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the alert to update.' }),
  ),
  AlertDescription: z
    .intersection(
      AlertDescriptionSchema,
      z.any().meta({ description: 'A description of the alert.' }),
    )
    .exactOptional(),
  AlertSensitivityThreshold: z
    .intersection(
      SensitivityThresholdSchema,
      z
        .any()
        .meta({
          description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
        }),
    )
    .exactOptional(),
  Action: z
    .intersection(
      ActionSchema,
      z.any().meta({ description: 'Action that will be triggered when there is an alert.' }),
    )
    .exactOptional(),
  AlertFilters: z
    .intersection(
      AlertFiltersSchema,
      z
        .any()
        .meta({
          description:
            'The configuration of the alert filters, containing MetricList and DimensionFilterList.',
        }),
    )
    .exactOptional(),
})

export type UpdateAlertRequest = z.infer<typeof UpdateAlertRequestSchema>

export const UpdateAnomalyDetectorRequestSchema = z.object({
  AnomalyDetectorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the detector to update.' }),
  ),
  KmsKeyArn: z
    .intersection(
      KmsKeyArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of an AWS KMS encryption key.' }),
    )
    .exactOptional(),
  AnomalyDetectorDescription: z
    .intersection(
      AnomalyDetectorDescriptionSchema,
      z.any().meta({ description: 'The updated detector description.' }),
    )
    .exactOptional(),
  AnomalyDetectorConfig: z
    .intersection(
      AnomalyDetectorConfigSchema,
      z
        .any()
        .meta({
          description:
            'Contains information about the configuration to which the detector will be updated.',
        }),
    )
    .exactOptional(),
})

export type UpdateAnomalyDetectorRequest = z.infer<typeof UpdateAnomalyDetectorRequestSchema>

export const UpdateMetricSetRequestSchema = z.object({
  MetricSetArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the dataset to update.' }),
  ),
  MetricSetDescription: z
    .intersection(
      MetricSetDescriptionSchema,
      z.any().meta({ description: "The dataset's description." }),
    )
    .exactOptional(),
  MetricList: z
    .intersection(MetricListSchema, z.any().meta({ description: 'The metric list.' }))
    .exactOptional(),
  Offset: z
    .intersection(
      OffsetSchema,
      z
        .any()
        .meta({
          description:
            'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        }),
    )
    .exactOptional(),
  TimestampColumn: z
    .intersection(TimestampColumnSchema, z.any().meta({ description: 'The timestamp column.' }))
    .exactOptional(),
  DimensionList: z
    .intersection(DimensionListSchema, z.any().meta({ description: 'The dimension list.' }))
    .exactOptional(),
  MetricSetFrequency: z
    .intersection(FrequencySchema, z.any().meta({ description: "The dataset's interval." }))
    .exactOptional(),
  MetricSource: MetricSourceSchema.exactOptional(),
  DimensionFilterList: z
    .intersection(
      MetricSetDimensionFilterListSchema,
      z
        .any()
        .meta({
          description:
            'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
        }),
    )
    .exactOptional(),
})

export type UpdateMetricSetRequest = z.infer<typeof UpdateMetricSetRequestSchema>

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

export const postActivateAnomalyDetectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The ARN of the anomaly detector.' }),
  }),
  response: ActivateAnomalyDetectorResponseSchema,
})

export const postBackTestAnomalyDetectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
  }),
  response: BackTestAnomalyDetectorResponseSchema,
})

export const postCreateAlertHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AlertName: z
      .string()
      .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
      .min(1)
      .max(63)
      .meta({ description: 'The name of the alert.' }),
    AlertSensitivityThreshold: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.' })
      .exactOptional(),
    AlertDescription: z
      .string()
      .regex(/.*\S.*/)
      .max(256)
      .meta({ description: 'A description of the alert.' })
      .exactOptional(),
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The ARN of the detector to which the alert is attached.' }),
    Action: z
      .object({
        SNSConfiguration: z
          .intersection(
            SNSConfigurationSchema,
            z.any().meta({ description: 'A configuration for an Amazon SNS channel.' }),
          )
          .exactOptional(),
        LambdaConfiguration: z
          .intersection(
            LambdaConfigurationSchema,
            z.any().meta({ description: 'A configuration for an AWS Lambda channel.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A configuration that specifies the action to perform when anomalies are detected.',
      }),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
      })
      .exactOptional(),
    AlertFilters: z
      .object({
        MetricList: z
          .intersection(
            MetricNameListSchema,
            z.any().meta({ description: 'The list of measures that you want to get alerts for.' }),
          )
          .exactOptional(),
        DimensionFilterList: z
          .intersection(
            DimensionFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The list of DimensionFilter objects that are used for dimension-based filtering.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The configuration of the alert filters.' })
      .exactOptional(),
  }),
  response: CreateAlertResponseSchema,
})

export const postCreateAnomalyDetectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorName: z
      .string()
      .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
      .min(1)
      .max(63)
      .meta({ description: 'The name of the detector.' }),
    AnomalyDetectorDescription: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(256)
      .meta({ description: 'A description of the detector.' })
      .exactOptional(),
    AnomalyDetectorConfig: z
      .object({
        AnomalyDetectorFrequency: z
          .intersection(
            FrequencySchema,
            z
              .any()
              .meta({
                description: 'The frequency at which the detector analyzes its source data.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: "Contains information about a detector's configuration." }),
    KmsKeyArn: z
      .string()
      .regex(
        /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
      )
      .min(20)
      .max(2048)
      .meta({ description: 'The ARN of the KMS key to use to encrypt your data.' })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
      })
      .exactOptional(),
  }),
  response: CreateAnomalyDetectorResponseSchema,
})

export const postCreateMetricSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The ARN of the anomaly detector that will use the dataset.' }),
    MetricSetName: z
      .string()
      .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
      .min(1)
      .max(63)
      .meta({ description: 'The name of the dataset.' }),
    MetricSetDescription: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(256)
      .meta({ description: 'A description of the dataset you are creating.' })
      .exactOptional(),
    MetricList: z
      .array(MetricSchema)
      .min(1)
      .meta({ description: 'A list of metrics that the dataset will contain.' }),
    Offset: z
      .int()
      .min(0)
      .max(432000)
      .meta({
        description:
          'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
      })
      .exactOptional(),
    TimestampColumn: z
      .object({
        ColumnName: z
          .intersection(
            ColumnNameSchema,
            z.any().meta({ description: 'The name of the timestamp column.' }),
          )
          .exactOptional(),
        ColumnFormat: z
          .intersection(
            DateTimeFormatSchema,
            z.any().meta({ description: 'The format of the timestamp column.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains information about the column used to track time in a source data file.',
      })
      .exactOptional(),
    DimensionList: z
      .array(ColumnNameSchema)
      .min(1)
      .meta({ description: 'A list of the fields you want to treat as dimensions.' })
      .exactOptional(),
    MetricSetFrequency: z
      .enum(['P1D', 'PT1H', 'PT10M', 'PT5M'])
      .meta({
        description: 'The frequency with which the source data will be analyzed for anomalies.',
      })
      .exactOptional(),
    MetricSource: z
      .object({
        S3SourceConfig: S3SourceConfigSchema.exactOptional(),
        AppFlowConfig: z
          .intersection(
            AppFlowConfigSchema,
            z.any().meta({ description: 'Details about an AppFlow datasource.' }),
          )
          .exactOptional(),
        CloudWatchConfig: z
          .intersection(
            CloudWatchConfigSchema,
            z
              .any()
              .meta({ description: 'Details about an Amazon CloudWatch monitoring datasource.' }),
          )
          .exactOptional(),
        RDSSourceConfig: z
          .intersection(
            RDSSourceConfigSchema,
            z
              .any()
              .meta({
                description:
                  'Details about an Amazon Relational Database Service (RDS) datasource.',
              }),
          )
          .exactOptional(),
        RedshiftSourceConfig: z
          .intersection(
            RedshiftSourceConfigSchema,
            z.any().meta({ description: 'Details about an Amazon Redshift database datasource.' }),
          )
          .exactOptional(),
        AthenaSourceConfig: z
          .intersection(
            AthenaSourceConfigSchema,
            z.any().meta({ description: 'Details about an Amazon Athena datasource.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Contains information about source data used to generate metrics.' }),
    Timezone: z
      .string()
      .regex(/.*\S.*/)
      .max(60)
      .meta({ description: 'The time zone in which your source data was recorded.' })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
      })
      .exactOptional(),
    DimensionFilterList: z
      .array(MetricSetDimensionFilterSchema)
      .meta({
        description: 'A list of filters that specify which data is kept for anomaly detection.',
      })
      .exactOptional(),
  }),
  response: CreateMetricSetResponseSchema,
})

export const postDeactivateAnomalyDetectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
  }),
  response: DeactivateAnomalyDetectorResponseSchema,
})

export const postDeleteAlertHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AlertArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The ARN of the alert to delete.' }),
  }),
  response: DeleteAlertResponseSchema,
})

export const postDeleteAnomalyDetectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The ARN of the detector to delete.' }),
  }),
  response: DeleteAnomalyDetectorResponseSchema,
})

export const postDescribeAlertHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AlertArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The ARN of the alert to describe.' }),
  }),
  response: DescribeAlertResponseSchema,
})

export const postDescribeAnomalyDetectionExecutionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    Timestamp: z
      .string()
      .regex(
        /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
      )
      .max(60)
      .meta({ description: 'The timestamp of the anomaly detection job.' })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The number of items to return in the response.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(3000)
      .meta({
        description:
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
      })
      .exactOptional(),
  }),
  response: DescribeAnomalyDetectionExecutionsResponseSchema,
})

export const postDescribeAnomalyDetectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The ARN of the detector to describe.' }),
  }),
  response: DescribeAnomalyDetectorResponseSchema,
})

export const postDescribeMetricSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MetricSetArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The ARN of the dataset.' }),
  }),
  response: DescribeMetricSetResponseSchema,
})

export const postDetectMetricSetConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'An anomaly detector ARN.' }),
    AutoDetectionMetricSource: z
      .object({
        S3SourceConfig: z
          .intersection(
            AutoDetectionS3SourceConfigSchema,
            z.any().meta({ description: "The source's source config." }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An auto detection metric source.' }),
  }),
  response: DetectMetricSetConfigResponseSchema,
})

export const postGetAnomalyGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyGroupId: z
      .string()
      .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
      .max(63)
      .meta({ description: 'The ID of the anomaly group.' }),
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
  }),
  response: GetAnomalyGroupResponseSchema,
})

export const postGetDataQualityMetricsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
      }),
    MetricSetArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({
        description: 'The Amazon Resource Name (ARN) of a specific data quality metric set.',
      })
      .exactOptional(),
  }),
  response: GetDataQualityMetricsResponseSchema,
})

export const postGetFeedbackHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    AnomalyGroupTimeSeriesFeedback: z
      .object({
        AnomalyGroupId: z
          .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the anomaly group.' }))
          .exactOptional(),
        TimeSeriesId: z
          .intersection(TimeSeriesIdSchema, z.any().meta({ description: 'The ID of the metric.' }))
          .exactOptional(),
      })
      .meta({ description: 'An anomalous metric in an anomaly group.' }),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of results to return.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(3000)
      .meta({
        description:
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
      })
      .exactOptional(),
  }),
  response: GetFeedbackResponseSchema,
})

export const postGetSampleDataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    S3SourceConfig: z
      .object({
        RoleArn: z
          .intersection(
            ArnSchema,
            z.any().meta({ description: 'The Amazon Resource Name (ARN) of the role.' }),
          )
          .exactOptional(),
        TemplatedPathList: z
          .intersection(
            TemplatedPathListSchema,
            z
              .any()
              .meta({ description: 'An array of strings containing the list of templated paths.' }),
          )
          .exactOptional(),
        HistoricalDataPathList: z
          .intersection(
            HistoricalDataPathListSchema,
            z
              .any()
              .meta({
                description: 'An array of strings containing the historical set of data paths.',
              }),
          )
          .exactOptional(),
        FileFormatDescriptor: FileFormatDescriptorSchema.exactOptional(),
      })
      .meta({ description: 'Contains information about the source configuration in Amazon S3.' })
      .exactOptional(),
  }),
  response: GetSampleDataResponseSchema,
})

export const postListAlertsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: "The ARN of the alert's detector." })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(3000)
      .meta({
        description:
          'If the result of the previous request is truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of results that will be displayed by the request.' })
      .exactOptional(),
  }),
  response: ListAlertsResponseSchema,
})

export const postListAnomalyDetectorsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of results to return.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(3000)
      .meta({
        description:
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
      })
      .exactOptional(),
  }),
  response: ListAnomalyDetectorsResponseSchema,
})

export const postListAnomalyGroupRelatedMetricsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    AnomalyGroupId: z
      .string()
      .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
      .max(63)
      .meta({ description: 'The ID of the anomaly group.' }),
    RelationshipTypeFilter: z
      .enum(['CAUSE_OF_INPUT_ANOMALY_GROUP', 'EFFECT_OF_INPUT_ANOMALY_GROUP'])
      .meta({
        description:
          'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of results to return.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(3000)
      .meta({
        description:
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
      })
      .exactOptional(),
  }),
  response: ListAnomalyGroupRelatedMetricsResponseSchema,
})

export const postListAnomalyGroupSummariesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    SensitivityThreshold: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'The minimum severity score for inclusion in the output.' }),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of results to return.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(3000)
      .meta({
        description:
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
      })
      .exactOptional(),
  }),
  response: ListAnomalyGroupSummariesResponseSchema,
})

export const postListAnomalyGroupTimeSeriesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    AnomalyGroupId: z
      .string()
      .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
      .max(63)
      .meta({ description: 'The ID of the anomaly group.' }),
    MetricName: z
      .string()
      .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
      .max(256)
      .meta({ description: 'The name of the measure field.' }),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of results to return.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(3000)
      .meta({
        description:
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
      })
      .exactOptional(),
  }),
  response: ListAnomalyGroupTimeSeriesResponseSchema,
})

export const postListMetricSetsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The ARN of the anomaly detector containing the metrics sets to list.' })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of results to return.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(3000)
      .meta({
        description:
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
      })
      .exactOptional(),
  }),
  response: ListMetricSetsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Tags to apply to the resource. Tag keys and values can contain letters, numbers, spaces, and the following symbols: <code>_.:/=+@-</code> ',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})

export const postPutFeedbackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    AnomalyGroupTimeSeriesFeedback: z
      .object({
        AnomalyGroupId: z
          .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the anomaly group.' }))
          .exactOptional(),
        TimeSeriesId: z
          .intersection(TimeSeriesIdSchema, z.any().meta({ description: 'The ID of the metric.' }))
          .exactOptional(),
        IsAnomaly: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({ description: 'Feedback on whether the metric is a legitimate anomaly.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Feedback for an anomalous metric.' }),
  }),
  response: PutFeedbackResponseSchema,
})

export const postUpdateAlertHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AlertArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The ARN of the alert to update.' }),
    AlertDescription: z
      .string()
      .regex(/.*\S.*/)
      .max(256)
      .meta({ description: 'A description of the alert.' })
      .exactOptional(),
    AlertSensitivityThreshold: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.' })
      .exactOptional(),
    Action: z
      .object({
        SNSConfiguration: z
          .intersection(
            SNSConfigurationSchema,
            z.any().meta({ description: 'A configuration for an Amazon SNS channel.' }),
          )
          .exactOptional(),
        LambdaConfiguration: z
          .intersection(
            LambdaConfigurationSchema,
            z.any().meta({ description: 'A configuration for an AWS Lambda channel.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A configuration that specifies the action to perform when anomalies are detected.',
      })
      .exactOptional(),
    AlertFilters: z
      .object({
        MetricList: z
          .intersection(
            MetricNameListSchema,
            z.any().meta({ description: 'The list of measures that you want to get alerts for.' }),
          )
          .exactOptional(),
        DimensionFilterList: z
          .intersection(
            DimensionFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The list of DimensionFilter objects that are used for dimension-based filtering.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The configuration of the alert filters.' })
      .exactOptional(),
  }),
  response: UpdateAlertResponseSchema,
})

export const postUpdateAnomalyDetectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AnomalyDetectorArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The ARN of the detector to update.' }),
    KmsKeyArn: z
      .string()
      .regex(
        /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
      )
      .min(20)
      .max(2048)
      .meta({ description: 'The Amazon Resource Name (ARN) of an AWS KMS encryption key.' })
      .exactOptional(),
    AnomalyDetectorDescription: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(256)
      .meta({ description: 'The updated detector description.' })
      .exactOptional(),
    AnomalyDetectorConfig: z
      .object({
        AnomalyDetectorFrequency: z
          .intersection(
            FrequencySchema,
            z
              .any()
              .meta({
                description: 'The frequency at which the detector analyzes its source data.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: "Contains information about a detector's configuration." })
      .exactOptional(),
  }),
  response: UpdateAnomalyDetectorResponseSchema,
})

export const postUpdateMetricSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MetricSetArn: z
      .string()
      .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
      .max(256)
      .meta({ description: 'The ARN of the dataset to update.' }),
    MetricSetDescription: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(256)
      .meta({ description: "The dataset's description." })
      .exactOptional(),
    MetricList: z
      .array(MetricSchema)
      .min(1)
      .meta({ description: 'The metric list.' })
      .exactOptional(),
    Offset: z
      .int()
      .min(0)
      .max(432000)
      .meta({
        description:
          'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
      })
      .exactOptional(),
    TimestampColumn: z
      .object({
        ColumnName: z
          .intersection(
            ColumnNameSchema,
            z.any().meta({ description: 'The name of the timestamp column.' }),
          )
          .exactOptional(),
        ColumnFormat: z
          .intersection(
            DateTimeFormatSchema,
            z.any().meta({ description: 'The format of the timestamp column.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains information about the column used to track time in a source data file.',
      })
      .exactOptional(),
    DimensionList: z
      .array(ColumnNameSchema)
      .min(1)
      .meta({ description: 'The dimension list.' })
      .exactOptional(),
    MetricSetFrequency: z
      .enum(['P1D', 'PT1H', 'PT10M', 'PT5M'])
      .meta({ description: "The dataset's interval." })
      .exactOptional(),
    MetricSource: z
      .object({
        S3SourceConfig: S3SourceConfigSchema.exactOptional(),
        AppFlowConfig: z
          .intersection(
            AppFlowConfigSchema,
            z.any().meta({ description: 'Details about an AppFlow datasource.' }),
          )
          .exactOptional(),
        CloudWatchConfig: z
          .intersection(
            CloudWatchConfigSchema,
            z
              .any()
              .meta({ description: 'Details about an Amazon CloudWatch monitoring datasource.' }),
          )
          .exactOptional(),
        RDSSourceConfig: z
          .intersection(
            RDSSourceConfigSchema,
            z
              .any()
              .meta({
                description:
                  'Details about an Amazon Relational Database Service (RDS) datasource.',
              }),
          )
          .exactOptional(),
        RedshiftSourceConfig: z
          .intersection(
            RedshiftSourceConfigSchema,
            z.any().meta({ description: 'Details about an Amazon Redshift database datasource.' }),
          )
          .exactOptional(),
        AthenaSourceConfig: z
          .intersection(
            AthenaSourceConfigSchema,
            z.any().meta({ description: 'Details about an Amazon Athena datasource.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Contains information about source data used to generate metrics.' })
      .exactOptional(),
    DimensionFilterList: z
      .array(MetricSetDimensionFilterSchema)
      .meta({
        description:
          'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
      })
      .exactOptional(),
  }),
  response: UpdateMetricSetResponseSchema,
})
