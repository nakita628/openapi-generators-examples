import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AggregateClassificationMetricsSchema = type({
  'accuracy?': type('number').describe(
    'Accuracy is the fraction of predictions given the correct label. For multiclass this is a micro-averaged metric.',
  ),
  'f1Score?': type('number').describe(
    'The F1 score is an average of recall and precision. For multiclass this is a macro-averaged metric.',
  ),
  'logLoss?': type('number').describe(
    'Logarithmic Loss. For multiclass this is a macro-averaged metric.',
  ),
  'precision?': type('number').describe(
    'Precision is the fraction of actual positive predictions that had positive actual labels. For multiclass this is a macro-averaged metric treating each class as a binary classifier.',
  ),
  'recall?': type('number').describe(
    'Recall is the fraction of actual positive labels that were given a positive prediction. For multiclass this is a macro-averaged metric.',
  ),
  'rocAuc?': type('number').describe(
    'Area Under a ROC Curve. For multiclass this is a macro-averaged metric.',
  ),
  'threshold?': type('number').describe(
    'Threshold at which the metrics are computed. For binary classification models this is the positive class threshold. For multi-class classfication models this is the confidence threshold.',
  ),
}).describe(
  'Aggregate metrics for classification/classifier models. For multi-class models, the metrics are either macro-averaged or micro-averaged. When macro-averaged, the metrics are calculated for each label and then an unweighted average is taken of those values. When micro-averaged, the metric is calculated globally by counting the total number of correctly predicted rows.',
)

export type AggregateClassificationMetrics = typeof AggregateClassificationMetricsSchema.infer

export const AggregationThresholdPolicySchema = type({
  'privacyUnitColumns?': type('string[]').describe(
    'Optional. The privacy unit column(s) associated with this policy. For now, only one column per data source object (table, view) is allowed as a privacy unit column. Representing as a repeated field in metadata for extensibility to multiple columns in future. Duplicates and Repeated struct fields are not allowed. For nested fields, use dot notation ("outer.inner")',
  ),
  'threshold?': type('string').describe(
    'Optional. The threshold for the "aggregation threshold" policy.',
  ),
}).describe('Represents privacy policy associated with "aggregation threshold" method.')

export type AggregationThresholdPolicy = typeof AggregationThresholdPolicySchema.infer

export const StandardSqlDataTypeSchema = scope({
  StandardSqlFieldSchema: [
    {
      'name?': [
        'string',
        '@',
        'Optional. The name of this field. Can be absent for struct fields.',
      ],
      'type?': [
        'StandardSqlDataTypeSchema',
        '@',
        'Optional. The type of this parameter. Absent if not explicitly specified (e.g., CREATE FUNCTION statement can omit the return type; in this case the output parameter does not have this "type" field).',
      ],
    },
    '@',
    'A field or a column.',
  ],
  StandardSqlStructTypeSchema: [
    { 'fields?': ['StandardSqlFieldSchema[]', '@', 'Fields within the struct.'] },
    '@',
    'The representation of a SQL STRUCT type.',
  ],
  StandardSqlDataTypeSchema: [
    {
      'arrayElementType?': [
        'StandardSqlDataTypeSchema',
        '@',
        'The type of the array\'s elements, if type_kind = "ARRAY".',
      ],
      'rangeElementType?': [
        'StandardSqlDataTypeSchema',
        '@',
        'The type of the range\'s elements, if type_kind = "RANGE".',
      ],
      'structType?': [
        'StandardSqlStructTypeSchema',
        '@',
        'The fields of this struct, in order, if type_kind = "STRUCT".',
      ],
      'typeKind?': type
        .enumerated(
          'TYPE_KIND_UNSPECIFIED',
          'INT64',
          'BOOL',
          'FLOAT64',
          'STRING',
          'BYTES',
          'TIMESTAMP',
          'DATE',
          'TIME',
          'DATETIME',
          'INTERVAL',
          'GEOGRAPHY',
          'NUMERIC',
          'BIGNUMERIC',
          'JSON',
          'ARRAY',
          'STRUCT',
          'RANGE',
        )
        .describe(
          'Required. The top level type of this field. Can be any GoogleSQL data type (e.g., "INT64", "DATE", "ARRAY").',
        ),
    },
    '@',
    'The data type of a variable such as a function argument. Examples include: * INT64: `{"typeKind": "INT64"}` * ARRAY: { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "STRING"} } * STRUCT>: { "typeKind": "STRUCT", "structType": { "fields": [ { "name": "x", "type": {"typeKind": "STRING"} }, { "name": "y", "type": { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "DATE"} } } ] } }',
  ],
}).export().StandardSqlDataTypeSchema

export type StandardSqlDataType = typeof StandardSqlDataTypeSchema.infer

export const StandardSqlStructTypeSchema = scope({
  StandardSqlFieldSchema: [
    {
      'name?': [
        'string',
        '@',
        'Optional. The name of this field. Can be absent for struct fields.',
      ],
      'type?': [
        'StandardSqlDataTypeSchema',
        '@',
        'Optional. The type of this parameter. Absent if not explicitly specified (e.g., CREATE FUNCTION statement can omit the return type; in this case the output parameter does not have this "type" field).',
      ],
    },
    '@',
    'A field or a column.',
  ],
  StandardSqlStructTypeSchema: [
    { 'fields?': ['StandardSqlFieldSchema[]', '@', 'Fields within the struct.'] },
    '@',
    'The representation of a SQL STRUCT type.',
  ],
  StandardSqlDataTypeSchema: [
    {
      'arrayElementType?': [
        'StandardSqlDataTypeSchema',
        '@',
        'The type of the array\'s elements, if type_kind = "ARRAY".',
      ],
      'rangeElementType?': [
        'StandardSqlDataTypeSchema',
        '@',
        'The type of the range\'s elements, if type_kind = "RANGE".',
      ],
      'structType?': [
        'StandardSqlStructTypeSchema',
        '@',
        'The fields of this struct, in order, if type_kind = "STRUCT".',
      ],
      'typeKind?': type
        .enumerated(
          'TYPE_KIND_UNSPECIFIED',
          'INT64',
          'BOOL',
          'FLOAT64',
          'STRING',
          'BYTES',
          'TIMESTAMP',
          'DATE',
          'TIME',
          'DATETIME',
          'INTERVAL',
          'GEOGRAPHY',
          'NUMERIC',
          'BIGNUMERIC',
          'JSON',
          'ARRAY',
          'STRUCT',
          'RANGE',
        )
        .describe(
          'Required. The top level type of this field. Can be any GoogleSQL data type (e.g., "INT64", "DATE", "ARRAY").',
        ),
    },
    '@',
    'The data type of a variable such as a function argument. Examples include: * INT64: `{"typeKind": "INT64"}` * ARRAY: { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "STRING"} } * STRUCT>: { "typeKind": "STRUCT", "structType": { "fields": [ { "name": "x", "type": {"typeKind": "STRING"} }, { "name": "y", "type": { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "DATE"} } } ] } }',
  ],
}).export().StandardSqlStructTypeSchema

export type StandardSqlStructType = typeof StandardSqlStructTypeSchema.infer

export const StandardSqlFieldSchema = scope({
  StandardSqlFieldSchema: [
    {
      'name?': [
        'string',
        '@',
        'Optional. The name of this field. Can be absent for struct fields.',
      ],
      'type?': [
        'StandardSqlDataTypeSchema',
        '@',
        'Optional. The type of this parameter. Absent if not explicitly specified (e.g., CREATE FUNCTION statement can omit the return type; in this case the output parameter does not have this "type" field).',
      ],
    },
    '@',
    'A field or a column.',
  ],
  StandardSqlStructTypeSchema: [
    { 'fields?': ['StandardSqlFieldSchema[]', '@', 'Fields within the struct.'] },
    '@',
    'The representation of a SQL STRUCT type.',
  ],
  StandardSqlDataTypeSchema: [
    {
      'arrayElementType?': [
        'StandardSqlDataTypeSchema',
        '@',
        'The type of the array\'s elements, if type_kind = "ARRAY".',
      ],
      'rangeElementType?': [
        'StandardSqlDataTypeSchema',
        '@',
        'The type of the range\'s elements, if type_kind = "RANGE".',
      ],
      'structType?': [
        'StandardSqlStructTypeSchema',
        '@',
        'The fields of this struct, in order, if type_kind = "STRUCT".',
      ],
      'typeKind?': type
        .enumerated(
          'TYPE_KIND_UNSPECIFIED',
          'INT64',
          'BOOL',
          'FLOAT64',
          'STRING',
          'BYTES',
          'TIMESTAMP',
          'DATE',
          'TIME',
          'DATETIME',
          'INTERVAL',
          'GEOGRAPHY',
          'NUMERIC',
          'BIGNUMERIC',
          'JSON',
          'ARRAY',
          'STRUCT',
          'RANGE',
        )
        .describe(
          'Required. The top level type of this field. Can be any GoogleSQL data type (e.g., "INT64", "DATE", "ARRAY").',
        ),
    },
    '@',
    'The data type of a variable such as a function argument. Examples include: * INT64: `{"typeKind": "INT64"}` * ARRAY: { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "STRING"} } * STRUCT>: { "typeKind": "STRUCT", "structType": { "fields": [ { "name": "x", "type": {"typeKind": "STRING"} }, { "name": "y", "type": { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "DATE"} } } ] } }',
  ],
}).export().StandardSqlFieldSchema

export type StandardSqlField = typeof StandardSqlFieldSchema.infer

export const ArgumentSchema = type({
  'argumentKind?': type("'ARGUMENT_KIND_UNSPECIFIED' | 'FIXED_TYPE' | 'ANY_TYPE'").describe(
    'Optional. Defaults to FIXED_TYPE.',
  ),
  'dataType?': StandardSqlDataTypeSchema.describe('Required unless argument_kind = ANY_TYPE.'),
  'isAggregate?': type('boolean').describe(
    'Optional. Whether the argument is an aggregate function parameter. Must be Unset for routine types other than AGGREGATE_FUNCTION. For AGGREGATE_FUNCTION, if set to false, it is equivalent to adding "NOT AGGREGATE" clause in DDL; Otherwise, it is equivalent to omitting "NOT AGGREGATE" clause in DDL.',
  ),
  'mode?': type("'MODE_UNSPECIFIED' | 'IN' | 'OUT' | 'INOUT'").describe(
    'Optional. Specifies whether the argument is input or output. Can be set for procedures only.',
  ),
  'name?': type('string').describe(
    'Optional. The name of this argument. Can be absent for function return argument.',
  ),
}).describe('Input/output argument of a function or a stored procedure.')

export type Argument = typeof ArgumentSchema.infer

export const ArimaCoefficientsSchema = type({
  'autoRegressiveCoefficients?': type('number[]').describe(
    'Auto-regressive coefficients, an array of double.',
  ),
  'interceptCoefficient?': type('number').describe(
    'Intercept coefficient, just a double not an array.',
  ),
  'movingAverageCoefficients?': type('number[]').describe(
    'Moving-average coefficients, an array of double.',
  ),
}).describe('Arima coefficients.')

export type ArimaCoefficients = typeof ArimaCoefficientsSchema.infer

export const ArimaFittingMetricsSchema = type({
  'aic?': type('number').describe('AIC.'),
  'logLikelihood?': type('number').describe('Log-likelihood.'),
  'variance?': type('number').describe('Variance.'),
}).describe('ARIMA model fitting metrics.')

export type ArimaFittingMetrics = typeof ArimaFittingMetricsSchema.infer

export const ArimaOrderSchema = type({
  'd?': type('string').describe('Order of the differencing part.'),
  'p?': type('string').describe('Order of the autoregressive part.'),
  'q?': type('string').describe('Order of the moving-average part.'),
}).describe('Arima order, can be used for both non-seasonal and seasonal parts.')

export type ArimaOrder = typeof ArimaOrderSchema.infer

export const ArimaSingleModelForecastingMetricsSchema = type({
  'arimaFittingMetrics?': ArimaFittingMetricsSchema.describe('Arima fitting metrics.'),
  'hasDrift?': type('boolean').describe(
    'Is arima model fitted with drift or not. It is always false when d is not 1.',
  ),
  'hasHolidayEffect?': type('boolean').describe(
    'If true, holiday_effect is a part of time series decomposition result.',
  ),
  'hasSpikesAndDips?': type('boolean').describe(
    'If true, spikes_and_dips is a part of time series decomposition result.',
  ),
  'hasStepChanges?': type('boolean').describe(
    'If true, step_changes is a part of time series decomposition result.',
  ),
  'nonSeasonalOrder?': ArimaOrderSchema.describe('Non-seasonal order.'),
  'seasonalPeriods?': type(
    "'SEASONAL_PERIOD_TYPE_UNSPECIFIED' | 'NO_SEASONALITY' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY'",
  )
    .array()
    .describe(
      'Seasonal periods. Repeated because multiple periods are supported for one time series.',
    ),
  'timeSeriesId?': type('string').describe(
    'The time_series_id value for this time series. It will be one of the unique values from the time_series_id_column specified during ARIMA model training. Only present when time_series_id_column training option was used.',
  ),
  'timeSeriesIds?': type('string[]').describe(
    'The tuple of time_series_ids identifying this time series. It will be one of the unique tuples of values present in the time_series_id_columns specified during ARIMA model training. Only present when time_series_id_columns training option was used and the order of values here are same as the order of time_series_id_columns.',
  ),
}).describe('Model evaluation metrics for a single ARIMA forecasting model.')

export type ArimaSingleModelForecastingMetrics =
  typeof ArimaSingleModelForecastingMetricsSchema.infer

export const ArimaForecastingMetricsSchema = type({
  'arimaFittingMetrics?': type(ArimaFittingMetricsSchema)
    .array()
    .describe('Arima model fitting metrics.'),
  'arimaSingleModelForecastingMetrics?': type(ArimaSingleModelForecastingMetricsSchema)
    .array()
    .describe(
      'Repeated as there can be many metric sets (one for each model) in auto-arima and the large-scale case.',
    ),
  'hasDrift?': type('boolean[]').describe(
    'Whether Arima model fitted with drift or not. It is always false when d is not 1.',
  ),
  'nonSeasonalOrder?': type(ArimaOrderSchema).array().describe('Non-seasonal order.'),
  'seasonalPeriods?': type(
    "'SEASONAL_PERIOD_TYPE_UNSPECIFIED' | 'NO_SEASONALITY' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY'",
  )
    .array()
    .describe(
      'Seasonal periods. Repeated because multiple periods are supported for one time series.',
    ),
  'timeSeriesId?': type('string[]').describe(
    'Id to differentiate different time series for the large-scale case.',
  ),
}).describe('Model evaluation metrics for ARIMA forecasting models.')

export type ArimaForecastingMetrics = typeof ArimaForecastingMetricsSchema.infer

export const ArimaModelInfoSchema = type({
  'arimaCoefficients?': ArimaCoefficientsSchema.describe('Arima coefficients.'),
  'arimaFittingMetrics?': ArimaFittingMetricsSchema.describe('Arima fitting metrics.'),
  'hasDrift?': type('boolean').describe(
    'Whether Arima model fitted with drift or not. It is always false when d is not 1.',
  ),
  'hasHolidayEffect?': type('boolean').describe(
    'If true, holiday_effect is a part of time series decomposition result.',
  ),
  'hasSpikesAndDips?': type('boolean').describe(
    'If true, spikes_and_dips is a part of time series decomposition result.',
  ),
  'hasStepChanges?': type('boolean').describe(
    'If true, step_changes is a part of time series decomposition result.',
  ),
  'nonSeasonalOrder?': ArimaOrderSchema.describe('Non-seasonal order.'),
  'seasonalPeriods?': type(
    "'SEASONAL_PERIOD_TYPE_UNSPECIFIED' | 'NO_SEASONALITY' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY'",
  )
    .array()
    .describe(
      'Seasonal periods. Repeated because multiple periods are supported for one time series.',
    ),
  'timeSeriesId?': type('string').describe(
    'The time_series_id value for this time series. It will be one of the unique values from the time_series_id_column specified during ARIMA model training. Only present when time_series_id_column training option was used.',
  ),
  'timeSeriesIds?': type('string[]').describe(
    'The tuple of time_series_ids identifying this time series. It will be one of the unique tuples of values present in the time_series_id_columns specified during ARIMA model training. Only present when time_series_id_columns training option was used and the order of values here are same as the order of time_series_id_columns.',
  ),
}).describe('Arima model information.')

export type ArimaModelInfo = typeof ArimaModelInfoSchema.infer

export const ArimaResultSchema = type({
  'arimaModelInfo?': type(ArimaModelInfoSchema)
    .array()
    .describe(
      'This message is repeated because there are multiple arima models fitted in auto-arima. For non-auto-arima model, its size is one.',
    ),
  'seasonalPeriods?': type(
    "'SEASONAL_PERIOD_TYPE_UNSPECIFIED' | 'NO_SEASONALITY' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY'",
  )
    .array()
    .describe(
      'Seasonal periods. Repeated because multiple periods are supported for one time series.',
    ),
}).describe(
  '(Auto-)arima fitting result. Wrap everything in ArimaResult for easier refactoring if we want to use model-specific iteration results.',
)

export type ArimaResult = typeof ArimaResultSchema.infer

export const AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type AuditLogConfig = typeof AuditLogConfigSchema.infer

export const AuditConfigSchema = type({
  'auditLogConfigs?': type(AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
)

export type AuditConfig = typeof AuditConfigSchema.infer

export const AvroOptionsSchema = type({
  'useAvroLogicalTypes?': type('boolean').describe(
    'Optional. If sourceFormat is set to "AVRO", indicates whether to interpret logical types as the corresponding BigQuery data type (for example, TIMESTAMP), instead of using the raw type (for example, INTEGER).',
  ),
}).describe('Options for external data sources.')

export type AvroOptions = typeof AvroOptionsSchema.infer

export const BiEngineReasonSchema = type({
  'code?': type(
    "'CODE_UNSPECIFIED' | 'NO_RESERVATION' | 'INSUFFICIENT_RESERVATION' | 'UNSUPPORTED_SQL_TEXT' | 'INPUT_TOO_LARGE' | 'OTHER_REASON' | 'TABLE_EXCLUDED'",
  ).describe('Output only. High-level BI Engine reason for partial or disabled acceleration'),
  'message?': type('string').describe(
    'Output only. Free form human-readable reason for partial or disabled acceleration.',
  ),
}).describe("Reason why BI Engine didn't accelerate the query (or sub-query).")

export type BiEngineReason = typeof BiEngineReasonSchema.infer

export const BiEngineStatisticsSchema = type({
  'accelerationMode?': type(
    "'BI_ENGINE_ACCELERATION_MODE_UNSPECIFIED' | 'BI_ENGINE_DISABLED' | 'PARTIAL_INPUT' | 'FULL_INPUT' | 'FULL_QUERY'",
  ).describe('Output only. Specifies which mode of BI Engine acceleration was performed (if any).'),
  'biEngineMode?': type(
    "'ACCELERATION_MODE_UNSPECIFIED' | 'DISABLED' | 'PARTIAL' | 'FULL'",
  ).describe('Output only. Specifies which mode of BI Engine acceleration was performed (if any).'),
  'biEngineReasons?': type(BiEngineReasonSchema)
    .array()
    .describe(
      'In case of DISABLED or PARTIAL bi_engine_mode, these contain the explanatory reasons as to why BI Engine could not accelerate. In case the full query was accelerated, this field is not populated.',
    ),
}).describe('Statistics for a BI Engine specific query. Populated as part of JobStatistics2')

export type BiEngineStatistics = typeof BiEngineStatisticsSchema.infer

export const BigLakeConfigurationSchema = type({
  'connectionId?': type('string').describe(
    'Required. The connection specifying the credentials to be used to read and write to external storage, such as Cloud Storage. The connection_id can have the form "<project\\_id>.<location\\_id>.<connection\\_id>" or "projects/<project\\_id>/locations/<location\\_id>/connections/<connection\\_id>".',
  ),
  'fileFormat?': type("'FILE_FORMAT_UNSPECIFIED' | 'PARQUET'").describe(
    'Required. The file format the table data is stored in.',
  ),
  'storageUri?': type('string').describe(
    'Required. The fully qualified location prefix of the external folder where table data is stored. The \'*\' wildcard character is not allowed. The URI should be in the format "gs://bucket/path_to_table/"',
  ),
  'tableFormat?': type("'TABLE_FORMAT_UNSPECIFIED' | 'ICEBERG'").describe(
    'Required. The table format the metadata only snapshots are stored in.',
  ),
}).describe('Configuration for BigLake managed tables.')

export type BigLakeConfiguration = typeof BigLakeConfigurationSchema.infer

export const BigQueryModelTrainingSchema = type({
  'currentIteration?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Deprecated.'),
  'expectedTotalIterations?': type('string').describe('Deprecated.'),
})

export type BigQueryModelTraining = typeof BigQueryModelTrainingSchema.infer

export const BigtableColumnSchema = type({
  'encoding?': type('string').describe(
    "Optional. The encoding of the values when the type is not STRING. Acceptable encoding values are: TEXT - indicates values are alphanumeric text strings. BINARY - indicates values are encoded using HBase Bytes.toBytes family of functions. 'encoding' can also be set at the column family level. However, the setting at this level takes precedence if 'encoding' is set at both levels.",
  ),
  'fieldName?': type('string').describe(
    'Optional. If the qualifier is not a valid BigQuery field identifier i.e. does not match a-zA-Z*, a valid identifier must be provided as the column field name and is used as field name in queries.',
  ),
  'onlyReadLatest?': type('boolean').describe(
    "Optional. If this is set, only the latest version of value in this column are exposed. 'onlyReadLatest' can also be set at the column family level. However, the setting at this level takes precedence if 'onlyReadLatest' is set at both levels.",
  ),
  'qualifierEncoded?': type('string').describe(
    '[Required] Qualifier of the column. Columns in the parent column family that has this exact qualifier are exposed as . field. If the qualifier is valid UTF-8 string, it can be specified in the qualifier_string field. Otherwise, a base-64 encoded value must be set to qualifier_encoded. The column field name is the same as the column qualifier. However, if the qualifier is not a valid BigQuery field identifier i.e. does not match a-zA-Z*, a valid identifier must be provided as field_name.',
  ),
  'qualifierString?': type('string').describe('Qualifier string.'),
  'type?': type('string').describe(
    "Optional. The type to convert the value in cells of this column. The values are expected to be encoded using HBase Bytes.toBytes function when using the BINARY encoding value. Following BigQuery types are allowed (case-sensitive): * BYTES * STRING * INTEGER * FLOAT * BOOLEAN * JSON Default type is BYTES. 'type' can also be set at the column family level. However, the setting at this level takes precedence if 'type' is set at both levels.",
  ),
}).describe('Information related to a Bigtable column.')

export type BigtableColumn = typeof BigtableColumnSchema.infer

export const BigtableColumnFamilySchema = type({
  'columns?': type(BigtableColumnSchema)
    .array()
    .describe(
      'Optional. Lists of columns that should be exposed as individual fields as opposed to a list of (column name, value) pairs. All columns whose qualifier matches a qualifier in this list can be accessed as .. Other columns can be accessed as a list through .Column field.',
    ),
  'encoding?': type('string').describe(
    "Optional. The encoding of the values when the type is not STRING. Acceptable encoding values are: TEXT - indicates values are alphanumeric text strings. BINARY - indicates values are encoded using HBase Bytes.toBytes family of functions. This can be overridden for a specific column by listing that column in 'columns' and specifying an encoding for it.",
  ),
  'familyId?': type('string').describe('Identifier of the column family.'),
  'onlyReadLatest?': type('boolean').describe(
    "Optional. If this is set only the latest version of value are exposed for all columns in this column family. This can be overridden for a specific column by listing that column in 'columns' and specifying a different setting for that column.",
  ),
  'type?': type('string').describe(
    "Optional. The type to convert the value in cells of this column family. The values are expected to be encoded using HBase Bytes.toBytes function when using the BINARY encoding value. Following BigQuery types are allowed (case-sensitive): * BYTES * STRING * INTEGER * FLOAT * BOOLEAN * JSON Default type is BYTES. This can be overridden for a specific column by listing that column in 'columns' and specifying a type for it.",
  ),
}).describe('Information related to a Bigtable column family.')

export type BigtableColumnFamily = typeof BigtableColumnFamilySchema.infer

export const BigtableOptionsSchema = type({
  'columnFamilies?': type(BigtableColumnFamilySchema)
    .array()
    .describe(
      "Optional. List of column families to expose in the table schema along with their types. This list restricts the column families that can be referenced in queries and specifies their value types. You can use this list to do type conversions - see the 'type' field for more details. If you leave this list empty, all column families are present in the table schema and their values are read as BYTES. During a query only the column families referenced in that query are read from Bigtable.",
    ),
  'ignoreUnspecifiedColumnFamilies?': type('boolean').describe(
    'Optional. If field is true, then the column families that are not specified in columnFamilies list are not exposed in the table schema. Otherwise, they are read with BYTES type values. The default value is false.',
  ),
  'outputColumnFamiliesAsJson?': type('boolean').describe(
    'Optional. If field is true, then each column family will be read as a single JSON column. Otherwise they are read as a repeated cell structure containing timestamp/value tuples. The default value is false.',
  ),
  'readRowkeyAsString?': type('boolean').describe(
    'Optional. If field is true, then the rowkey column families will be read and converted to string. Otherwise they are read with BYTES type values and users need to manually cast them with CAST if necessary. The default value is false.',
  ),
}).describe('Options specific to Google Cloud Bigtable data sources.')

export type BigtableOptions = typeof BigtableOptionsSchema.infer

export const BinaryConfusionMatrixSchema = type({
  'accuracy?': type('number').describe('The fraction of predictions given the correct label.'),
  'f1Score?': type('number').describe('The equally weighted average of recall and precision.'),
  'falseNegatives?': type('string').describe('Number of false samples predicted as false.'),
  'falsePositives?': type('string').describe('Number of false samples predicted as true.'),
  'positiveClassThreshold?': type('number').describe(
    'Threshold value used when computing each of the following metric.',
  ),
  'precision?': type('number').describe(
    'The fraction of actual positive predictions that had positive actual labels.',
  ),
  'recall?': type('number').describe(
    'The fraction of actual positive labels that were given a positive prediction.',
  ),
  'trueNegatives?': type('string').describe('Number of true samples predicted as false.'),
  'truePositives?': type('string').describe('Number of true samples predicted as true.'),
}).describe('Confusion matrix for binary classification models.')

export type BinaryConfusionMatrix = typeof BinaryConfusionMatrixSchema.infer

export const BinaryClassificationMetricsSchema = type({
  'aggregateClassificationMetrics?': AggregateClassificationMetricsSchema.describe(
    'Aggregate classification metrics.',
  ),
  'binaryConfusionMatrixList?': type(BinaryConfusionMatrixSchema)
    .array()
    .describe('Binary confusion matrix at multiple thresholds.'),
  'negativeLabel?': type('string').describe('Label representing the negative class.'),
  'positiveLabel?': type('string').describe('Label representing the positive class.'),
}).describe('Evaluation metrics for binary classification/classifier models.')

export type BinaryClassificationMetrics = typeof BinaryClassificationMetricsSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type Binding = typeof BindingSchema.infer

export const BqmlIterationResultSchema = type({
  'durationMs?': type('string').describe('Deprecated.'),
  'evalLoss?': type('number').describe('Deprecated.'),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Deprecated.',
  ),
  'learnRate?': type('number').describe('Deprecated.'),
  'trainingLoss?': type('number').describe('Deprecated.'),
})

export type BqmlIterationResult = typeof BqmlIterationResultSchema.infer

export const BqmlTrainingRunSchema = type({
  'iterationResults?': type(BqmlIterationResultSchema).array().describe('Deprecated.'),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deprecated.'),
  'state?': type('string').describe('Deprecated.'),
  'trainingOptions?': type({
    'earlyStop?': 'boolean',
    'l1Reg?': 'number',
    'l2Reg?': 'number',
    'learnRate?': 'number',
    'learnRateStrategy?': 'string',
    'lineSearchInitLearnRate?': 'number',
    'maxIteration?': 'string',
    'minRelProgress?': 'number',
    'warmStart?': 'boolean',
  }).describe('Deprecated.'),
})

export type BqmlTrainingRun = typeof BqmlTrainingRunSchema.infer

export const CategoryCountSchema = type({
  'category?': type('string').describe('The name of category.'),
  'count?': type('string').describe(
    'The count of training samples matching the category within the cluster.',
  ),
}).describe('Represents the count of a single category within the cluster.')

export type CategoryCount = typeof CategoryCountSchema.infer

export const CategoricalValueSchema = type({
  'categoryCounts?': type(CategoryCountSchema)
    .array()
    .describe(
      'Counts of all categories for the categorical feature. If there are more than ten categories, we return top ten (by count) and return one more CategoryCount with category "_OTHER_" and count as aggregate counts of remaining categories.',
    ),
}).describe('Representative value of a categorical feature.')

export type CategoricalValue = typeof CategoricalValueSchema.infer

export const TableReferenceSchema = type({
  'datasetId?': type('string').describe('Required. The ID of the dataset containing this table.'),
  'projectId?': type('string').describe('Required. The ID of the project containing this table.'),
  'tableId?': type('string').describe(
    'Required. The ID of the table. The ID can contain Unicode characters in category L (letter), M (mark), N (number), Pc (connector, including underscore), Pd (dash), and Zs (space). For more information, see [General Category](https://wikipedia.org/wiki/Unicode_character_property#General_Category). The maximum length is 1,024 characters. Certain operations allow suffixing of the table ID with a partition decorator, such as `sample_table$20190123`.',
  ),
})

export type TableReference = typeof TableReferenceSchema.infer

export const CloneDefinitionSchema = type({
  'baseTableReference?': TableReferenceSchema.describe(
    'Required. Reference describing the ID of the table that was cloned.',
  ),
  'cloneTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Required. The time at which the base table was cloned. This value is reported in the JSON response using RFC3339 format.',
  ),
}).describe('Information about base table and clone time of a table clone.')

export type CloneDefinition = typeof CloneDefinitionSchema.infer

export const FeatureValueSchema = type({
  'categoricalValue?': CategoricalValueSchema.describe('The categorical feature value.'),
  'featureColumn?': type('string').describe('The feature column name.'),
  'numericalValue?': type('number').describe(
    'The numerical feature value. This is the centroid value for this feature.',
  ),
}).describe('Representative value of a single feature within the cluster.')

export type FeatureValue = typeof FeatureValueSchema.infer

export const ClusterSchema = type({
  'centroidId?': type('string').describe('Centroid id.'),
  'count?': type('string').describe(
    'Count of training data rows that were assigned to this cluster.',
  ),
  'featureValues?': type(FeatureValueSchema)
    .array()
    .describe('Values of highly variant features for this cluster.'),
}).describe('Message containing the information about one cluster.')

export type Cluster = typeof ClusterSchema.infer

export const ClusterInfoSchema = type({
  'centroidId?': type('string').describe('Centroid id.'),
  'clusterRadius?': type('number').describe(
    'Cluster radius, the average distance from centroid to each point assigned to the cluster.',
  ),
  'clusterSize?': type('string').describe(
    'Cluster size, the total number of points assigned to the cluster.',
  ),
}).describe('Information about a single cluster for clustering model.')

export type ClusterInfo = typeof ClusterInfoSchema.infer

export const ClusteringSchema = type({
  'fields?': type('string[]').describe(
    'One or more fields on which data should be clustered. Only top-level, non-repeated, simple-type fields are supported. The ordering of the clustering fields should be prioritized from most to least important for filtering purposes. Additional information on limitations can be found here: https://cloud.google.com/bigquery/docs/creating-clustered-tables#limitations',
  ),
}).describe('Configures table clustering.')

export type Clustering = typeof ClusteringSchema.infer

export const ClusteringMetricsSchema = type({
  'clusters?': type(ClusterSchema).array().describe('Information for all clusters.'),
  'daviesBouldinIndex?': type('number').describe('Davies-Bouldin index.'),
  'meanSquaredDistance?': type('number').describe(
    'Mean of squared distances between each sample to its cluster centroid.',
  ),
}).describe('Evaluation metrics for clustering models.')

export type ClusteringMetrics = typeof ClusteringMetricsSchema.infer

export const EntrySchema = type({
  'itemCount?': type('string').describe('Number of items being predicted as this label.'),
  'predictedLabel?': type('string').describe(
    'The predicted label. For confidence_threshold > 0, we will also add an entry indicating the number of items under the confidence threshold.',
  ),
}).describe('A single entry in the confusion matrix.')

export type Entry = typeof EntrySchema.infer

export const RowSchema = type({
  'actualLabel?': type('string').describe('The original label of this row.'),
  'entries?': type(EntrySchema).array().describe('Info describing predicted label distribution.'),
}).describe('A single row in the confusion matrix.')

export type Row = typeof RowSchema.infer

export const ConfusionMatrixSchema = type({
  'confidenceThreshold?': type('number').describe(
    'Confidence threshold used when computing the entries of the confusion matrix.',
  ),
  'rows?': type(RowSchema).array().describe('One row per actual label.'),
}).describe('Confusion matrix for multi-class classification models.')

export type ConfusionMatrix = typeof ConfusionMatrixSchema.infer

export const ConnectionPropertySchema = type({
  'key?': type('string').describe('The key of the property to set.'),
  'value?': type('string').describe('The value of the property to set.'),
}).describe(
  'A connection-level property to customize query behavior. Under JDBC, these correspond directly to connection properties passed to the DriverManager. Under ODBC, these correspond to properties in the connection string. Currently supported connection properties: * **dataset_project_id**: represents the default project for datasets that are used in the query. Setting the system variable `@@dataset_project_id` achieves the same behavior. For more information about system variables, see: https://cloud.google.com/bigquery/docs/reference/system-variables * **time_zone**: represents the default timezone used to run the query. * **session_id**: associates the query with a given session. * **query_label**: associates the query with a given job label. If set, all subsequent queries in a script or session will have this label. For the format in which a you can specify a query label, see labels in the JobConfiguration resource type: https://cloud.google.com/bigquery/docs/reference/rest/v2/Job#jobconfiguration Additional properties are allowed, but ignored. Specifying multiple connection properties with the same key returns an error.',
)

export type ConnectionProperty = typeof ConnectionPropertySchema.infer

export const CsvOptionsSchema = type({
  'allowJaggedRows?': type('boolean').describe(
    'Optional. Indicates if BigQuery should accept rows that are missing trailing optional columns. If true, BigQuery treats missing trailing columns as null values. If false, records with missing trailing columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false.',
  ),
  'allowQuotedNewlines?': type('boolean').describe(
    'Optional. Indicates if BigQuery should allow quoted data sections that contain newline characters in a CSV file. The default value is false.',
  ),
  'encoding?': type('string').describe(
    'Optional. The character encoding of the data. The supported values are UTF-8, ISO-8859-1, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8. BigQuery decodes the data after the raw, binary data has been split using the values of the quote and fieldDelimiter properties.',
  ),
  'fieldDelimiter?': type('string').describe(
    'Optional. The separator character for fields in a CSV file. The separator is interpreted as a single byte. For files encoded in ISO-8859-1, any single character can be used as a separator. For files encoded in UTF-8, characters represented in decimal range 1-127 (U+0001-U+007F) can be used without any modification. UTF-8 characters encoded with multiple bytes (i.e. U+0080 and above) will have only the first byte used for separating fields. The remaining bytes will be treated as a part of the field. BigQuery also supports the escape sequence "\\t" (U+0009) to specify a tab separator. The default value is comma (",", U+002C).',
  ),
  'nullMarker?': type('string').describe(
    '[Optional] A custom string that will represent a NULL value in CSV import data.',
  ),
  'preserveAsciiControlCharacters?': type('boolean').describe(
    "Optional. Indicates if the embedded ASCII control characters (the first 32 characters in the ASCII-table, from '\\x00' to '\\x1F') are preserved.",
  ),
  'quote?': type('string')
    .and(/.?/)
    .describe(
      'Optional. The value that is used to quote data sections in a CSV file. BigQuery converts the string to ISO-8859-1 encoding, and then uses the first byte of the encoded string to split the data in its raw, binary state. The default value is a double-quote ("). If your data does not contain quoted sections, set the property value to an empty string. If your data contains quoted newline characters, you must also set the allowQuotedNewlines property to true. To include the specific quote character within a quoted value, precede it with an additional matching quote character. For example, if you want to escape the default character \' " \', use \' "" \'.',
    ),
  'skipLeadingRows?': type('string').describe(
    'Optional. The number of rows at the top of a CSV file that BigQuery will skip when reading the data. The default value is 0. This property is useful if you have header rows in the file that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
  ),
}).describe('Information related to a CSV data source.')

export type CsvOptions = typeof CsvOptionsSchema.infer

export const DataFormatOptionsSchema = type({
  'useInt64Timestamp?': type('boolean').describe(
    'Optional. Output timestamp as usec int64. Default is false.',
  ),
}).describe('Options for data format adjustments.')

export type DataFormatOptions = typeof DataFormatOptionsSchema.infer

export const DataMaskingStatisticsSchema = type({
  'dataMaskingApplied?': type('boolean').describe(
    'Whether any accessed data was protected by the data masking.',
  ),
}).describe('Statistics for data-masking.')

export type DataMaskingStatistics = typeof DataMaskingStatisticsSchema.infer

export const DataSplitResultSchema = type({
  'evaluationTable?': TableReferenceSchema.describe(
    'Table reference of the evaluation data after split.',
  ),
  'testTable?': TableReferenceSchema.describe('Table reference of the test data after split.'),
  'trainingTable?': TableReferenceSchema.describe(
    'Table reference of the training data after split.',
  ),
}).describe(
  'Data split result. This contains references to the training and evaluation data tables that were used to train the model.',
)

export type DataSplitResult = typeof DataSplitResultSchema.infer

export const DatasetReferenceSchema = type({
  'datasetId?': type('string').describe(
    'Required. A unique ID for this dataset, without the project name. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 1,024 characters.',
  ),
  'projectId?': type('string').describe('Optional. The ID of the project containing this dataset.'),
})

export type DatasetReference = typeof DatasetReferenceSchema.infer

export const DatasetAccessEntrySchema = type({
  'dataset?': DatasetReferenceSchema.describe('The dataset this entry applies to'),
  'targetTypes?': type("'TARGET_TYPE_UNSPECIFIED' | 'VIEWS' | 'ROUTINES'")
    .array()
    .describe(
      'Which resources in the dataset this entry applies to. Currently, only views are supported, but additional target types may be added in the future.',
    ),
}).describe(
  'Grants all resources of particular types in a particular dataset read access to the current dataset. Similar to how individually authorized views work, updates to any resource granted through its dataset (including creation of new resources) requires read permission to referenced resources, plus write permission to the authorizing dataset.',
)

export type DatasetAccessEntry = typeof DatasetAccessEntrySchema.infer

export const RoutineReferenceSchema = type({
  'datasetId?': type('string').describe('Required. The ID of the dataset containing this routine.'),
  'projectId?': type('string').describe('Required. The ID of the project containing this routine.'),
  'routineId?': type('string').describe(
    'Required. The ID of the routine. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 256 characters.',
  ),
}).describe('Id path of a routine.')

export type RoutineReference = typeof RoutineReferenceSchema.infer

export const EncryptionConfigurationSchema = type({
  'kmsKeyName?': type('string').describe(
    'Optional. Describes the Cloud KMS encryption key that will be used to protect destination BigQuery table. The BigQuery Service Account associated with your project requires access to this encryption key.',
  ),
})

export type EncryptionConfiguration = typeof EncryptionConfigurationSchema.infer

export const ExternalDatasetReferenceSchema = type({
  'connection?': type('string').describe(
    'Required. The connection id that is used to access the external_source. Format: projects/{project_id}/locations/{location_id}/connections/{connection_id}',
  ),
  'externalSource?': type('string').describe('Required. External source that backs this dataset.'),
}).describe('Configures the access a dataset defined in an external metadata storage.')

export type ExternalDatasetReference = typeof ExternalDatasetReferenceSchema.infer

export const LinkedDatasetSourceSchema = type({
  'sourceDataset?': DatasetReferenceSchema.describe(
    'The source dataset reference contains project numbers and not project ids.',
  ),
}).describe('A dataset source type which refers to another BigQuery dataset.')

export type LinkedDatasetSource = typeof LinkedDatasetSourceSchema.infer

export const DatasetSchema = type({
  'access?': type(
    type({
      'dataset?': DatasetAccessEntrySchema.describe(
        '[Pick one] A grant authorizing all resources of a particular type in a particular dataset access to this dataset. Only views are supported for now. The role field is not required when this field is set. If that dataset is deleted and re-created, its access needs to be granted again via an update operation.',
      ),
      'domain?': type('string').describe(
        '[Pick one] A domain to grant access to. Any users signed in with the domain specified will be granted the specified access. Example: "example.com". Maps to IAM policy member "domain:DOMAIN".',
      ),
      'groupByEmail?': type('string').describe(
        '[Pick one] An email address of a Google Group to grant access to. Maps to IAM policy member "group:GROUP".',
      ),
      'iamMember?': type('string').describe(
        "[Pick one] Some other type of member that appears in the IAM Policy but isn't a user, group, domain, or special group.",
      ),
      'role?': type('string').describe(
        'An IAM role ID that should be granted to the user, group, or domain specified in this access entry. The following legacy mappings will be applied: OWNER <=> roles/bigquery.dataOwner WRITER <=> roles/bigquery.dataEditor READER <=> roles/bigquery.dataViewer This field will accept any of the above formats, but will return only the legacy format. For example, if you set this field to "roles/bigquery.dataOwner", it will be returned back as "OWNER".',
      ),
      'routine?': RoutineReferenceSchema.describe(
        '[Pick one] A routine from a different dataset to grant access to. Queries executed against that routine will have read access to views/tables/routines in this dataset. Only UDF is supported for now. The role field is not required when this field is set. If that routine is updated by any user, access to the routine needs to be granted again via an update operation.',
      ),
      'specialGroup?': type('string').describe(
        '[Pick one] A special group to grant access to. Possible values include: projectOwners: Owners of the enclosing project. projectReaders: Readers of the enclosing project. projectWriters: Writers of the enclosing project. allAuthenticatedUsers: All authenticated BigQuery users. Maps to similarly-named IAM members.',
      ),
      'userByEmail?': type('string').describe(
        '[Pick one] An email address of a user to grant access to. For example: fred@example.com. Maps to IAM policy member "user:EMAIL" or "serviceAccount:EMAIL".',
      ),
      'view?': TableReferenceSchema.describe(
        '[Pick one] A view from a different dataset to grant access to. Queries executed against that view will have read access to views/tables/routines in this dataset. The role field is not required when this field is set. If that view is updated by any user, access to the view needs to be granted again via an update operation.',
      ),
    }).describe('An object that defines dataset access for an entity.'),
  )
    .array()
    .describe(
      'Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER;',
    ),
  'creationTime?': type('string').describe(
    'Output only. The time when this dataset was created, in milliseconds since the epoch.',
  ),
  'datasetReference?': DatasetReferenceSchema.describe(
    'Required. A reference that identifies the dataset.',
  ),
  'defaultCollation?': type('string').describe(
    "Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
  ),
  'defaultEncryptionConfiguration?': EncryptionConfigurationSchema.describe(
    'The default encryption key for all tables in the dataset. Once this property is set, all newly-created partitioned tables in the dataset will have encryption key set to this value, unless table creation request (or query) overrides the key.',
  ),
  'defaultPartitionExpirationMs?': type('string').describe(
    'This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.',
  ),
  'defaultRoundingMode?': type(
    "'ROUNDING_MODE_UNSPECIFIED' | 'ROUND_HALF_AWAY_FROM_ZERO' | 'ROUND_HALF_EVEN'",
  ).describe(
    "Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.",
  ),
  'defaultTableExpirationMs?': type('string').describe(
    "Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.",
  ),
  'description?': type('string').describe('Optional. A user-friendly description of the dataset.'),
  'etag?': type('string').describe('Output only. A hash of the resource.'),
  'externalDatasetReference?': ExternalDatasetReferenceSchema.describe(
    'Optional. Reference to a read-only external dataset defined in data catalogs outside of BigQuery. Filled out when the dataset type is EXTERNAL.',
  ),
  'friendlyName?': type('string').describe('Optional. A descriptive name for the dataset.'),
  'id?': type('string').describe(
    'Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.',
  ),
  'isCaseInsensitive?': type('boolean').describe(
    'Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.',
  ),
  'kind?': type('string').describe('Output only. The resource type.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See Creating and Updating Dataset Labels for more information.',
  ),
  'lastModifiedTime?': type('string').describe(
    'Output only. The date when this dataset was last modified, in milliseconds since the epoch.',
  ),
  'linkedDatasetSource?': LinkedDatasetSourceSchema.describe(
    'Optional. The source dataset reference when the dataset is of type LINKED. For all other dataset types it is not set. This field cannot be updated once it is set. Any attempt to update this field using Update and Patch API Operations will be ignored.',
  ),
  'location?': type('string').describe(
    'The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
  ),
  'maxTimeTravelHours?': type('string').describe(
    'Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.',
  ),
  'satisfiesPzi?': type('boolean').describe('Output only. Reserved for future use.'),
  'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
  'selfLink?': type('string').describe(
    'Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.',
  ),
  'storageBillingModel?': type(
    "'STORAGE_BILLING_MODEL_UNSPECIFIED' | 'LOGICAL' | 'PHYSICAL'",
  ).describe('Optional. Updates storage_billing_model for the dataset.'),
  'tags?': type(
    type({
      'tagKey?': type('string').describe(
        'Required. The namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is org id.',
      ),
      'tagValue?': type('string').describe(
        'Required. The friendly short name of the tag value, e.g. "production".',
      ),
    }).describe(
      'A global tag managed by Resource Manager. https://cloud.google.com/iam/docs/tags-access-control#definitions',
    ),
  )
    .array()
    .describe('Output only. Tags for the Dataset.'),
  'type?': type('string').describe(
    'Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog. -- *BIGLAKE_METASTORE - dataset that references a database created in BigLakeMetastore service. --',
  ),
})

export type Dataset = typeof DatasetSchema.infer

export const DatasetListSchema = type({
  'datasets?': type(
    type({
      'datasetReference?': DatasetReferenceSchema.describe(
        "The dataset reference. Use this property to access specific parts of the dataset's ID, such as project ID or dataset ID.",
      ),
      'friendlyName?': type('string').describe(
        'An alternate name for the dataset. The friendly name is purely decorative in nature.',
      ),
      'id?': type('string').describe('The fully-qualified, unique, opaque ID of the dataset.'),
      'kind?': type('string').describe(
        'The resource type. This property always returns the value "bigquery#dataset"',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'The labels associated with this dataset. You can use these to organize and group your datasets.',
      ),
      'location?': type('string').describe('The geographic location where the dataset resides.'),
    }).describe(
      'A dataset resource with only a subset of fields, to be returned in a list of datasets.',
    ),
  )
    .array()
    .describe(
      'An array of the dataset resources in the project. Each resource contains basic information. For full information about a particular dataset resource, use the Datasets: get method. This property is omitted when there are no datasets in the project.',
    ),
  'etag?': type('string').describe(
    'Output only. A hash value of the results page. You can use this property to determine if the page has changed since the last request.',
  ),
  'kind?': type('string').describe(
    'Output only. The resource type. This property always returns the value "bigquery#datasetList"',
  ),
  'nextPageToken?': type('string').describe(
    'A token that can be used to request the next results page. This property is omitted on the final results page.',
  ),
  'unreachable?': type('string[]').describe(
    'A list of skipped locations that were unreachable. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations. Example: "europe-west5"',
  ),
}).describe('Response format for a page of results when listing datasets.')

export type DatasetList = typeof DatasetListSchema.infer

export const DestinationTablePropertiesSchema = type({
  'description?': type('string').describe(
    'Optional. The description for the destination table. This will only be used if the destination table is newly created. If the table already exists and a value different than the current description is provided, the job will fail.',
  ),
  'expirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Internal use only.'),
  'friendlyName?': type('string').describe(
    'Optional. Friendly name for the destination table. If the table already exists, it should be same as the existing friendly name.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels associated with this table. You can use these to organize and group your tables. This will only be used if the destination table is newly created. If the table already exists and labels are different than the current labels are provided, the job will fail.',
  ),
}).describe('Properties for the destination table.')

export type DestinationTableProperties = typeof DestinationTablePropertiesSchema.infer

export const DimensionalityReductionMetricsSchema = type({
  'totalExplainedVarianceRatio?': type('number').describe(
    'Total percentage of variance explained by the selected principal components.',
  ),
}).describe('Model evaluation metrics for dimensionality reduction models.')

export type DimensionalityReductionMetrics = typeof DimensionalityReductionMetricsSchema.infer

export const DmlStatisticsSchema = type({
  'deletedRowCount?': type('string').describe(
    'Output only. Number of deleted Rows. populated by DML DELETE, MERGE and TRUNCATE statements.',
  ),
  'insertedRowCount?': type('string').describe(
    'Output only. Number of inserted Rows. Populated by DML INSERT and MERGE statements',
  ),
  'updatedRowCount?': type('string').describe(
    'Output only. Number of updated Rows. Populated by DML UPDATE and MERGE statements.',
  ),
}).describe('Detailed statistics for DML statements')

export type DmlStatistics = typeof DmlStatisticsSchema.infer

export const DoubleCandidatesSchema = type({
  'candidates?': type('number[]').describe(
    'Candidates for the double parameter in increasing order.',
  ),
}).describe('Discrete candidates of a double hyperparameter.')

export type DoubleCandidates = typeof DoubleCandidatesSchema.infer

export const DoubleRangeSchema = type({
  'max?': type('number').describe('Max value of the double parameter.'),
  'min?': type('number').describe('Min value of the double parameter.'),
}).describe('Range of a double hyperparameter.')

export type DoubleRange = typeof DoubleRangeSchema.infer

export const DoubleHparamSearchSpaceSchema = type({
  'candidates?': DoubleCandidatesSchema.describe('Candidates of the double hyperparameter.'),
  'range?': DoubleRangeSchema.describe('Range of the double hyperparameter.'),
}).describe('Search space for a double hyperparameter.')

export type DoubleHparamSearchSpace = typeof DoubleHparamSearchSpaceSchema.infer

export const ErrorProtoSchema = type({
  'debugInfo?': type('string').describe(
    'Debugging information. This property is internal to Google and should not be used.',
  ),
  'location?': type('string').describe('Specifies where the error occurred, if present.'),
  'message?': type('string').describe('A human-readable description of the error.'),
  'reason?': type('string').describe('A short error code that summarizes the error.'),
}).describe('Error details.')

export type ErrorProto = typeof ErrorProtoSchema.infer

export const MultiClassClassificationMetricsSchema = type({
  'aggregateClassificationMetrics?': AggregateClassificationMetricsSchema.describe(
    'Aggregate classification metrics.',
  ),
  'confusionMatrixList?': type(ConfusionMatrixSchema)
    .array()
    .describe('Confusion matrix at different thresholds.'),
}).describe('Evaluation metrics for multi-class classification/classifier models.')

export type MultiClassClassificationMetrics = typeof MultiClassClassificationMetricsSchema.infer

export const RankingMetricsSchema = type({
  'averageRank?': type('number').describe(
    'Determines the goodness of a ranking by computing the percentile rank from the predicted confidence and dividing it by the original rank.',
  ),
  'meanAveragePrecision?': type('number').describe(
    'Calculates a precision per user for all the items by ranking them and then averages all the precisions across all the users.',
  ),
  'meanSquaredError?': type('number').describe(
    'Similar to the mean squared error computed in regression and explicit recommendation models except instead of computing the rating directly, the output from evaluate is computed against a preference which is 1 or 0 depending on if the rating exists or not.',
  ),
  'normalizedDiscountedCumulativeGain?': type('number').describe(
    'A metric to determine the goodness of a ranking calculated from the predicted confidence by comparing it to an ideal rank measured by the original ratings.',
  ),
}).describe('Evaluation metrics used by weighted-ALS models specified by feedback_type=implicit.')

export type RankingMetrics = typeof RankingMetricsSchema.infer

export const RegressionMetricsSchema = type({
  'meanAbsoluteError?': type('number').describe('Mean absolute error.'),
  'meanSquaredError?': type('number').describe('Mean squared error.'),
  'meanSquaredLogError?': type('number').describe('Mean squared log error.'),
  'medianAbsoluteError?': type('number').describe('Median absolute error.'),
  'rSquared?': type('number').describe('R^2 score. This corresponds to r2_score in ML.EVALUATE.'),
}).describe(
  'Evaluation metrics for regression and explicit feedback type matrix factorization models.',
)

export type RegressionMetrics = typeof RegressionMetricsSchema.infer

export const EvaluationMetricsSchema = type({
  'arimaForecastingMetrics?': ArimaForecastingMetricsSchema.describe('Populated for ARIMA models.'),
  'binaryClassificationMetrics?': BinaryClassificationMetricsSchema.describe(
    'Populated for binary classification/classifier models.',
  ),
  'clusteringMetrics?': ClusteringMetricsSchema.describe('Populated for clustering models.'),
  'dimensionalityReductionMetrics?': DimensionalityReductionMetricsSchema.describe(
    'Evaluation metrics when the model is a dimensionality reduction model, which currently includes PCA.',
  ),
  'multiClassClassificationMetrics?': MultiClassClassificationMetricsSchema.describe(
    'Populated for multi-class classification/classifier models.',
  ),
  'rankingMetrics?': RankingMetricsSchema.describe(
    'Populated for implicit feedback type matrix factorization models.',
  ),
  'regressionMetrics?': RegressionMetricsSchema.describe(
    'Populated for regression models and explicit feedback type matrix factorization models.',
  ),
}).describe(
  'Evaluation metrics of a model. These are either computed on all training data or just the eval data based on whether eval data was used during training. These are not present for imported models.',
)

export type EvaluationMetrics = typeof EvaluationMetricsSchema.infer

export const ExplainQueryStepSchema = type({
  'kind?': type('string').describe('Machine-readable operation type.'),
  'substeps?': type('string[]').describe('Human-readable description of the step(s).'),
}).describe('An operation within a stage.')

export type ExplainQueryStep = typeof ExplainQueryStepSchema.infer

export const ExplainQueryStageSchema = type({
  'completedParallelInputs?': type('string').describe(
    'Number of parallel input segments completed.',
  ),
  'computeMode?': type("'COMPUTE_MODE_UNSPECIFIED' | 'BIGQUERY' | 'BI_ENGINE'").describe(
    'Output only. Compute mode for this stage.',
  ),
  'computeMsAvg?': type('string').describe(
    'Milliseconds the average shard spent on CPU-bound tasks.',
  ),
  'computeMsMax?': type('string').describe(
    'Milliseconds the slowest shard spent on CPU-bound tasks.',
  ),
  'computeRatioAvg?': type('number').describe(
    'Relative amount of time the average shard spent on CPU-bound tasks.',
  ),
  'computeRatioMax?': type('number').describe(
    'Relative amount of time the slowest shard spent on CPU-bound tasks.',
  ),
  'endMs?': type('string').describe('Stage end time represented as milliseconds since the epoch.'),
  'id?': type('string').describe('Unique ID for the stage within the plan.'),
  'inputStages?': type('string[]').describe('IDs for stages that are inputs to this stage.'),
  'name?': type('string').describe('Human-readable name for the stage.'),
  'parallelInputs?': type('string').describe('Number of parallel input segments to be processed'),
  'readMsAvg?': type('string').describe('Milliseconds the average shard spent reading input.'),
  'readMsMax?': type('string').describe('Milliseconds the slowest shard spent reading input.'),
  'readRatioAvg?': type('number').describe(
    'Relative amount of time the average shard spent reading input.',
  ),
  'readRatioMax?': type('number').describe(
    'Relative amount of time the slowest shard spent reading input.',
  ),
  'recordsRead?': type('string').describe('Number of records read into the stage.'),
  'recordsWritten?': type('string').describe('Number of records written by the stage.'),
  'shuffleOutputBytes?': type('string').describe('Total number of bytes written to shuffle.'),
  'shuffleOutputBytesSpilled?': type('string').describe(
    'Total number of bytes written to shuffle and spilled to disk.',
  ),
  'slotMs?': type('string').describe('Slot-milliseconds used by the stage.'),
  'startMs?': type('string').describe(
    'Stage start time represented as milliseconds since the epoch.',
  ),
  'status?': type('string').describe('Current status for this stage.'),
  'steps?': type(ExplainQueryStepSchema)
    .array()
    .describe(
      'List of operations within the stage in dependency order (approximately chronological).',
    ),
  'waitMsAvg?': type('string').describe(
    'Milliseconds the average shard spent waiting to be scheduled.',
  ),
  'waitMsMax?': type('string').describe(
    'Milliseconds the slowest shard spent waiting to be scheduled.',
  ),
  'waitRatioAvg?': type('number').describe(
    'Relative amount of time the average shard spent waiting to be scheduled.',
  ),
  'waitRatioMax?': type('number').describe(
    'Relative amount of time the slowest shard spent waiting to be scheduled.',
  ),
  'writeMsAvg?': type('string').describe('Milliseconds the average shard spent on writing output.'),
  'writeMsMax?': type('string').describe('Milliseconds the slowest shard spent on writing output.'),
  'writeRatioAvg?': type('number').describe(
    'Relative amount of time the average shard spent on writing output.',
  ),
  'writeRatioMax?': type('number').describe(
    'Relative amount of time the slowest shard spent on writing output.',
  ),
}).describe('A single stage of query execution.')

export type ExplainQueryStage = typeof ExplainQueryStageSchema.infer

export const ExplanationSchema = type({
  'attribution?': type('number').describe('Attribution of feature.'),
  'featureName?': type('string').describe(
    'The full feature name. For non-numerical features, will be formatted like `.`. Overall size of feature name will always be truncated to first 120 characters.',
  ),
}).describe('Explanation for a single feature.')

export type Explanation = typeof ExplanationSchema.infer

export const ExportDataStatisticsSchema = type({
  'fileCount?': type('string').describe(
    'Number of destination files generated in case of EXPORT DATA statement only.',
  ),
  'rowCount?': type('string').describe(
    '[Alpha] Number of destination rows generated in case of EXPORT DATA statement only.',
  ),
}).describe(
  'Statistics for the EXPORT DATA statement as part of Query Job. EXTRACT JOB statistics are populated in JobStatistics4.',
)

export type ExportDataStatistics = typeof ExportDataStatisticsSchema.infer

export const GoogleSheetsOptionsSchema = type({
  'range?': type('string').describe(
    'Optional. Range of a sheet to query from. Only used when non-empty. Typical format: sheet_name!top_left_cell_id:bottom_right_cell_id For example: sheet1!A1:B20',
  ),
  'skipLeadingRows?': type('string').describe(
    'Optional. The number of rows at the top of a sheet that BigQuery will skip when reading the data. The default value is 0. This property is useful if you have header rows that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
  ),
}).describe('Options specific to Google Sheets data sources.')

export type GoogleSheetsOptions = typeof GoogleSheetsOptionsSchema.infer

export const HivePartitioningOptionsSchema = type({
  'fields?': type('string[]').describe(
    'Output only. For permanent external tables, this field is populated with the hive partition keys in the order they were inferred. The types of the partition keys can be deduced by checking the table schema (which will include the partition keys). Not every API will populate this field in the output. For example, Tables.Get will populate it, but Tables.List will not contain this field.',
  ),
  'mode?': type('string').describe(
    'Optional. When set, what mode of hive partitioning to use when reading data. The following modes are supported: * AUTO: automatically infer partition key name(s) and type(s). * STRINGS: automatically infer partition key name(s). All types are strings. * CUSTOM: partition key schema is encoded in the source URI prefix. Not all storage formats support hive partitioning. Requesting hive partitioning on an unsupported format will lead to an error. Currently supported formats are: JSON, CSV, ORC, Avro and Parquet.',
  ),
  'requirePartitionFilter?': type('boolean').describe(
    'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified. Note that this field should only be true when creating a permanent external table or querying a temporary external table. Hive-partitioned loads with require_partition_filter explicitly set to true will fail.',
  ),
  'sourceUriPrefix?': type('string').describe(
    'Optional. When hive partition detection is requested, a common prefix for all source uris must be required. The prefix must end immediately before the partition key encoding begins. For example, consider files following this data layout: gs://bucket/path_to_table/dt=2019-06-01/country=USA/id=7/file.avro gs://bucket/path_to_table/dt=2019-05-31/country=CA/id=3/file.avro When hive partitioning is requested with either AUTO or STRINGS detection, the common prefix can be either of gs://bucket/path_to_table or gs://bucket/path_to_table/. CUSTOM detection requires encoding the partitioning schema immediately after the common prefix. For CUSTOM, any of * gs://bucket/path_to_table/{dt:DATE}/{country:STRING}/{id:INTEGER} * gs://bucket/path_to_table/{dt:STRING}/{country:STRING}/{id:INTEGER} * gs://bucket/path_to_table/{dt:DATE}/{country:STRING}/{id:STRING} would all be valid source URI prefixes.',
  ),
}).describe('Options for configuring hive partitioning detect.')

export type HivePartitioningOptions = typeof HivePartitioningOptionsSchema.infer

export const JsonOptionsSchema = type({
  'encoding?': type('string').describe(
    'Optional. The character encoding of the data. The supported values are UTF-8, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8.',
  ),
}).describe('Json Options for load and make external tables.')

export type JsonOptions = typeof JsonOptionsSchema.infer

export const ParquetOptionsSchema = type({
  'enableListInference?': type('boolean').describe(
    'Optional. Indicates whether to use schema inference specifically for Parquet LIST logical type.',
  ),
  'enumAsString?': type('boolean').describe(
    'Optional. Indicates whether to infer Parquet ENUM logical type as STRING instead of BYTES by default.',
  ),
}).describe('Parquet Options for load and make external tables.')

export type ParquetOptions = typeof ParquetOptionsSchema.infer

export const TableFieldSchemaSchema = scope({
  TableFieldSchemaSchema: [
    {
      'categories?': [{ 'names?': ['string[]', '@', 'Deprecated.'] }, '@', 'Deprecated.'],
      'collation?': [
        'string',
        '@',
        "Optional. Field collation can be set only when the type of field is STRING. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
      ],
      'defaultValueExpression?': [
        'string',
        '@',
        'Optional. A SQL expression to specify the [default value] (https://cloud.google.com/bigquery/docs/default-values) for this field.',
      ],
      'description?': [
        'string',
        '@',
        'Optional. The field description. The maximum length is 1,024 characters.',
      ],
      'fields?': [
        'TableFieldSchemaSchema[]',
        '@',
        'Optional. Describes the nested schema fields if the type property is set to RECORD.',
      ],
      'maxLength?': [
        'string',
        '@',
        'Optional. Maximum length of values of this field for STRINGS or BYTES. If max_length is not specified, no maximum length constraint is imposed on this field. If type = "STRING", then max_length represents the maximum UTF-8 length of strings in this field. If type = "BYTES", then max_length represents the maximum number of bytes in this field. It is invalid to set this field if type ≠ "STRING" and ≠ "BYTES".',
      ],
      'mode?': [
        'string',
        '@',
        'Optional. The field mode. Possible values include NULLABLE, REQUIRED and REPEATED. The default value is NULLABLE.',
      ],
      'name?': [
        'string',
        '@',
        'Required. The field name. The name must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_), and must start with a letter or underscore. The maximum length is 300 characters.',
      ],
      'policyTags?': [
        {
          'names?': [
            'string[]',
            '@',
            'A list of policy tag resource names. For example, "projects/1/locations/eu/taxonomies/2/policyTags/3". At most 1 policy tag is currently allowed.',
          ],
        },
        '@',
        'Optional. The policy tags attached to this field, used for field-level access control. If not set, defaults to empty policy_tags.',
      ],
      'precision?': [
        'string',
        '@',
        'Optional. Precision (maximum number of total digits in base 10) and scale (maximum number of digits in the fractional part in base 10) constraints for values of this field for NUMERIC or BIGNUMERIC. It is invalid to set precision or scale if type ≠ "NUMERIC" and ≠ "BIGNUMERIC". If precision and scale are not specified, no value range constraint is imposed on this field insofar as values are permitted by the type. Values of this NUMERIC or BIGNUMERIC field must be in this range when: * Precision (P) and scale (S) are specified: [-10P-S + 10-S, 10P-S - 10-S] * Precision (P) is specified but not scale (and thus scale is interpreted to be equal to zero): [-10P + 1, 10P - 1]. Acceptable values for precision and scale if both are specified: * If type = "NUMERIC": 1 ≤ precision - scale ≤ 29 and 0 ≤ scale ≤ 9. * If type = "BIGNUMERIC": 1 ≤ precision - scale ≤ 38 and 0 ≤ scale ≤ 38. Acceptable values for precision if only precision is specified but not scale (and thus scale is interpreted to be equal to zero): * If type = "NUMERIC": 1 ≤ precision ≤ 29. * If type = "BIGNUMERIC": 1 ≤ precision ≤ 38. If scale is specified but not precision, then it is invalid.',
      ],
      'rangeElementType?': [
        {
          'type?': [
            'string',
            '@',
            'Required. The type of a field element. See TableFieldSchema.type.',
          ],
        },
        '@',
        'Represents the type of a field element.',
      ],
      'roundingMode?': [
        "'ROUNDING_MODE_UNSPECIFIED' | 'ROUND_HALF_AWAY_FROM_ZERO' | 'ROUND_HALF_EVEN'",
        '@',
        'Optional. Specifies the rounding mode to be used when storing values of NUMERIC and BIGNUMERIC type.',
      ],
      'scale?': ['string', '@', 'Optional. See documentation for precision.'],
      'type?': [
        'string',
        '@',
        'Required. The field data type. Possible values include: * STRING * BYTES * INTEGER (or INT64) * FLOAT (or FLOAT64) * BOOLEAN (or BOOL) * TIMESTAMP * DATE * TIME * DATETIME * GEOGRAPHY * NUMERIC * BIGNUMERIC * JSON * RECORD (or STRUCT) Use of RECORD/STRUCT indicates that the field contains a nested schema.',
      ],
    },
    '@',
    'A field in TableSchema',
  ],
}).export().TableFieldSchemaSchema

export type TableFieldSchema = typeof TableFieldSchemaSchema.infer

export const TableSchemaSchema = type({
  'fields?': type(TableFieldSchemaSchema).array().describe('Describes the fields in a table.'),
}).describe('Schema of a table')

export type TableSchema = typeof TableSchemaSchema.infer

export const ExternalDataConfigurationSchema = type({
  'autodetect?': type('boolean').describe(
    'Try to detect schema and format options automatically. Any option specified explicitly will be honored.',
  ),
  'avroOptions?': AvroOptionsSchema.describe(
    'Optional. Additional properties to set if sourceFormat is set to AVRO.',
  ),
  'bigtableOptions?': BigtableOptionsSchema.describe(
    'Optional. Additional options if sourceFormat is set to BIGTABLE.',
  ),
  'compression?': type('string').describe(
    'Optional. The compression type of the data source. Possible values include GZIP and NONE. The default value is NONE. This setting is ignored for Google Cloud Bigtable, Google Cloud Datastore backups, Avro, ORC and Parquet formats. An empty string is an invalid value.',
  ),
  'connectionId?': type('string').describe(
    'Optional. The connection specifying the credentials to be used to read external storage, such as Azure Blob, Cloud Storage, or S3. The connection_id can have the form "<project\\_id>.<location\\_id>.<connection\\_id>" or "projects/<project\\_id>/locations/<location\\_id>/connections/<connection\\_id>".',
  ),
  'csvOptions?': CsvOptionsSchema.describe(
    'Optional. Additional properties to set if sourceFormat is set to CSV.',
  ),
  'decimalTargetTypes?': type(
    "'DECIMAL_TARGET_TYPE_UNSPECIFIED' | 'NUMERIC' | 'BIGNUMERIC' | 'STRING'",
  )
    .array()
    .describe(
      'Defines the list of possible SQL data types to which the source decimal values are converted. This list and the precision and the scale parameters of the decimal field determine the target type. In the order of NUMERIC, BIGNUMERIC, and STRING, a type is picked if it is in the specified list and if it supports the precision and the scale. STRING supports all precision and scale values. If none of the listed types supports the precision and the scale, the type supporting the widest range in the specified list is picked, and if a value exceeds the supported range when reading the data, an error will be thrown. Example: Suppose the value of this field is ["NUMERIC", "BIGNUMERIC"]. If (precision,scale) is: * (38,9) -> NUMERIC; * (39,9) -> BIGNUMERIC (NUMERIC cannot hold 30 integer digits); * (38,10) -> BIGNUMERIC (NUMERIC cannot hold 10 fractional digits); * (76,38) -> BIGNUMERIC; * (77,38) -> BIGNUMERIC (error if value exeeds supported range). This field cannot contain duplicate types. The order of the types in this field is ignored. For example, ["BIGNUMERIC", "NUMERIC"] is the same as ["NUMERIC", "BIGNUMERIC"] and NUMERIC always takes precedence over BIGNUMERIC. Defaults to ["NUMERIC", "STRING"] for ORC and ["NUMERIC"] for the other file formats.',
    ),
  'fileSetSpecType?': type(
    "'FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH' | 'FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST'",
  ).describe(
    'Optional. Specifies how source URIs are interpreted for constructing the file set to load. By default source URIs are expanded against the underlying storage. Other options include specifying manifest files. Only applicable to object storage systems.',
  ),
  'googleSheetsOptions?': GoogleSheetsOptionsSchema.describe(
    'Optional. Additional options if sourceFormat is set to GOOGLE_SHEETS.',
  ),
  'hivePartitioningOptions?': HivePartitioningOptionsSchema.describe(
    'Optional. When set, configures hive partitioning support. Not all storage formats support hive partitioning -- requesting hive partitioning on an unsupported format will lead to an error, as will providing an invalid specification.',
  ),
  'ignoreUnknownValues?': type('boolean').describe(
    "Optional. Indicates if BigQuery should allow extra values that are not represented in the table schema. If true, the extra values are ignored. If false, records with extra columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. The sourceFormat property determines what BigQuery treats as an extra value: CSV: Trailing columns JSON: Named values that don't match any column names Google Cloud Bigtable: This setting is ignored. Google Cloud Datastore backups: This setting is ignored. Avro: This setting is ignored. ORC: This setting is ignored. Parquet: This setting is ignored.",
  ),
  'jsonExtension?': type("'JSON_EXTENSION_UNSPECIFIED' | 'GEOJSON'").describe(
    'Optional. Load option to be used together with source_format newline-delimited JSON to indicate that a variant of JSON is being loaded. To load newline-delimited GeoJSON, specify GEOJSON (and source_format must be set to NEWLINE_DELIMITED_JSON).',
  ),
  'jsonOptions?': JsonOptionsSchema.describe(
    'Optional. Additional properties to set if sourceFormat is set to JSON.',
  ),
  'maxBadRecords?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The maximum number of bad records that BigQuery can ignore when reading data. If the number of bad records exceeds this value, an invalid error is returned in the job result. The default value is 0, which requires that all records are valid. This setting is ignored for Google Cloud Bigtable, Google Cloud Datastore backups, Avro, ORC and Parquet formats.',
  ),
  'metadataCacheMode?': type("'METADATA_CACHE_MODE_UNSPECIFIED' | 'AUTOMATIC' | 'MANUAL'").describe(
    'Optional. Metadata Cache Mode for the table. Set this to enable caching of metadata from external data source.',
  ),
  'objectMetadata?': type("'OBJECT_METADATA_UNSPECIFIED' | 'DIRECTORY' | 'SIMPLE'").describe(
    'Optional. ObjectMetadata is used to create Object Tables. Object Tables contain a listing of objects (with their metadata) found at the source_uris. If ObjectMetadata is set, source_format should be omitted. Currently SIMPLE is the only supported Object Metadata type.',
  ),
  'parquetOptions?': ParquetOptionsSchema.describe(
    'Optional. Additional properties to set if sourceFormat is set to PARQUET.',
  ),
  'referenceFileSchemaUri?': type('string').describe(
    'Optional. When creating an external table, the user can provide a reference file with the table schema. This is enabled for the following formats: AVRO, PARQUET, ORC.',
  ),
  'schema?': TableSchemaSchema.describe(
    'Optional. The schema for the data. Schema is required for CSV and JSON formats if autodetect is not on. Schema is disallowed for Google Cloud Bigtable, Cloud Datastore backups, Avro, ORC and Parquet formats.',
  ),
  'sourceFormat?': type('string').describe(
    '[Required] The data format. For CSV files, specify "CSV". For Google sheets, specify "GOOGLE_SHEETS". For newline-delimited JSON, specify "NEWLINE_DELIMITED_JSON". For Avro files, specify "AVRO". For Google Cloud Datastore backups, specify "DATASTORE_BACKUP". For Apache Iceberg tables, specify "ICEBERG". For ORC files, specify "ORC". For Parquet files, specify "PARQUET". [Beta] For Google Cloud Bigtable, specify "BIGTABLE".',
  ),
  'sourceUris?': type('string[]').describe(
    "[Required] The fully-qualified URIs that point to your data in Google Cloud. For Google Cloud Storage URIs: Each URI can contain one '*' wildcard character and it must come after the 'bucket' name. Size limits related to load jobs apply to external data sources. For Google Cloud Bigtable URIs: Exactly one URI can be specified and it has be a fully specified and valid HTTPS URL for a Google Cloud Bigtable table. For Google Cloud Datastore backups, exactly one URI can be specified. Also, the '*' wildcard character is not allowed.",
  ),
})

export type ExternalDataConfiguration = typeof ExternalDataConfigurationSchema.infer

export const ExternalServiceCostSchema = type({
  'bytesBilled?': type('string').describe(
    'External service cost in terms of bigquery bytes billed.',
  ),
  'bytesProcessed?': type('string').describe(
    'External service cost in terms of bigquery bytes processed.',
  ),
  'externalService?': type('string').describe('External service name.'),
  'reservedSlotCount?': type('string').describe(
    'Non-preemptable reserved slots used for external job. For example, reserved slots for Cloua AI Platform job are the VM usages converted to BigQuery slot with equivalent mount of price.',
  ),
  'slotMs?': type('string').describe(
    'External service cost in terms of bigquery slot milliseconds.',
  ),
}).describe(
  'The external service cost is a portion of the total cost, these costs are not additive with total_bytes_billed. Moreover, this field only track external service costs that will show up as BigQuery costs (e.g. training BigQuery ML job with google cloud CAIP or Automl Tables services), not other costs which may be accrued by running the query (e.g. reading from Bigtable or Cloud Storage). The external service costs with different billing sku (e.g. CAIP job is charged based on VM usage) are converted to BigQuery billed_bytes and slot_ms with equivalent amount of US dollars. Services may not directly correlate to these metrics, but these are the equivalents for billing purposes. Output only.',
)

export type ExternalServiceCost = typeof ExternalServiceCostSchema.infer

export const GetPolicyOptionsSchema = type({
  'requestedPolicyVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe('Encapsulates settings provided to GetIamPolicy.')

export type GetPolicyOptions = typeof GetPolicyOptionsSchema.infer

export const GetIamPolicyRequestSchema = type({
  'options?': GetPolicyOptionsSchema.describe(
    'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
  ),
}).describe('Request message for `GetIamPolicy` method.')

export type GetIamPolicyRequest = typeof GetIamPolicyRequestSchema.infer

export const JobReferenceSchema = type({
  'jobId?': type('string').describe(
    'Required. The ID of the job. The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-). The maximum length is 1,024 characters.',
  ),
  'location?': type('string').describe(
    'Optional. The geographic location of the job. The default value is US. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations',
  ),
  'projectId?': type('string').describe('Required. The ID of the project containing this job.'),
}).describe('A job reference is a fully qualified identifier for referring to a job.')

export type JobReference = typeof JobReferenceSchema.infer

export const TableCellSchema = type({ 'v?': 'unknown' })

export type TableCell = typeof TableCellSchema.infer

export const TableRowSchema = type({
  'f?': type(TableCellSchema)
    .array()
    .describe('Represents a single row in the result set, consisting of one or more fields.'),
})

export type TableRow = typeof TableRowSchema.infer

export const GetQueryResultsResponseSchema = type({
  'cacheHit?': type('boolean').describe(
    'Whether the query result was fetched from the query cache.',
  ),
  'errors?': type(ErrorProtoSchema)
    .array()
    .describe(
      'Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).',
    ),
  'etag?': type('string').describe('A hash of this response.'),
  'jobComplete?': type('boolean').describe(
    'Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.',
  ),
  'jobReference?': JobReferenceSchema.describe(
    'Reference to the BigQuery Job that was created to run the query. This field will be present even if the original request timed out, in which case GetQueryResults can be used to read the results once the query has completed. Since this API only returns the first page of results, subsequent pages can be fetched via the same mechanism (GetQueryResults).',
  ),
  'kind?': type('string').describe('The resource type of the response.'),
  'numDmlAffectedRows?': type('string').describe(
    'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
  ),
  'pageToken?': type('string').describe(
    'A token used for paging results. When this token is non-empty, it indicates additional results are available.',
  ),
  'rows?': type(TableRowSchema)
    .array()
    .describe(
      'An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above. Present only when the query completes successfully. The REST-based representation of this data leverages a series of JSON f,v objects for indicating fields and values.',
    ),
  'schema?': TableSchemaSchema.describe(
    'The schema of the results. Present only when the query completes successfully.',
  ),
  'totalBytesProcessed?': type('string').describe(
    'The total number of bytes processed for this query.',
  ),
  'totalRows?': type('string').describe(
    'The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results. Present only when the query completes successfully.',
  ),
}).describe('Response object of GetQueryResults.')

export type GetQueryResultsResponse = typeof GetQueryResultsResponseSchema.infer

export const GetServiceAccountResponseSchema = type({
  'email?': type('string').describe('The service account email address.'),
  'kind?': type('string').describe('The resource type of the response.'),
}).describe('Response object of GetServiceAccount')

export type GetServiceAccountResponse = typeof GetServiceAccountResponseSchema.infer

export const GlobalExplanationSchema = type({
  'classLabel?': type('string').describe(
    'Class label for this set of global explanations. Will be empty/null for binary logistic and linear regression models. Sorted alphabetically in descending order.',
  ),
  'explanations?': type(ExplanationSchema)
    .array()
    .describe(
      'A list of the top global explanations. Sorted by absolute value of attribution in descending order.',
    ),
}).describe('Global explanations containing the top most important features after training.')

export type GlobalExplanation = typeof GlobalExplanationSchema.infer

export const HighCardinalityJoinSchema = type({
  'leftRows?': type('string').describe('Output only. Count of left input rows.'),
  'outputRows?': type('string').describe('Output only. Count of the output rows.'),
  'rightRows?': type('string').describe('Output only. Count of right input rows.'),
  'stepIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The index of the join operator in the ExplainQueryStep lists.',
  ),
}).describe('High cardinality join detailed information.')

export type HighCardinalityJoin = typeof HighCardinalityJoinSchema.infer

export const StringHparamSearchSpaceSchema = type({
  'candidates?': type('string[]').describe(
    'Canididates for the string or enum parameter in lower case.',
  ),
}).describe('Search space for string and enum.')

export type StringHparamSearchSpace = typeof StringHparamSearchSpaceSchema.infer

export const IntCandidatesSchema = type({
  'candidates?': type('string[]').describe('Candidates for the int parameter in increasing order.'),
}).describe('Discrete candidates of an int hyperparameter.')

export type IntCandidates = typeof IntCandidatesSchema.infer

export const IntRangeSchema = type({
  'max?': type('string').describe('Max value of the int parameter.'),
  'min?': type('string').describe('Min value of the int parameter.'),
}).describe('Range of an int hyperparameter.')

export type IntRange = typeof IntRangeSchema.infer

export const IntHparamSearchSpaceSchema = type({
  'candidates?': IntCandidatesSchema.describe('Candidates of the int hyperparameter.'),
  'range?': IntRangeSchema.describe('Range of the int hyperparameter.'),
}).describe('Search space for an int hyperparameter.')

export type IntHparamSearchSpace = typeof IntHparamSearchSpaceSchema.infer

export const IntArraySchema = type({
  'elements?': type('string[]').describe('Elements in the int array.'),
}).describe('An array of int.')

export type IntArray = typeof IntArraySchema.infer

export const IntArrayHparamSearchSpaceSchema = type({
  'candidates?': type(IntArraySchema).array().describe('Candidates for the int array parameter.'),
}).describe('Search space for int array.')

export type IntArrayHparamSearchSpace = typeof IntArrayHparamSearchSpaceSchema.infer

export const HparamSearchSpacesSchema = type({
  'activationFn?': StringHparamSearchSpaceSchema.describe(
    'Activation functions of neural network models.',
  ),
  'batchSize?': IntHparamSearchSpaceSchema.describe('Mini batch sample size.'),
  'boosterType?': StringHparamSearchSpaceSchema.describe('Booster type for boosted tree models.'),
  'colsampleBylevel?': DoubleHparamSearchSpaceSchema.describe(
    'Subsample ratio of columns for each level for boosted tree models.',
  ),
  'colsampleBynode?': DoubleHparamSearchSpaceSchema.describe(
    'Subsample ratio of columns for each node(split) for boosted tree models.',
  ),
  'colsampleBytree?': DoubleHparamSearchSpaceSchema.describe(
    'Subsample ratio of columns when constructing each tree for boosted tree models.',
  ),
  'dartNormalizeType?': StringHparamSearchSpaceSchema.describe(
    'Dart normalization type for boosted tree models.',
  ),
  'dropout?': DoubleHparamSearchSpaceSchema.describe(
    'Dropout probability for dnn model training and boosted tree models using dart booster.',
  ),
  'hiddenUnits?': IntArrayHparamSearchSpaceSchema.describe(
    'Hidden units for neural network models.',
  ),
  'l1Reg?': DoubleHparamSearchSpaceSchema.describe('L1 regularization coefficient.'),
  'l2Reg?': DoubleHparamSearchSpaceSchema.describe('L2 regularization coefficient.'),
  'learnRate?': DoubleHparamSearchSpaceSchema.describe('Learning rate of training jobs.'),
  'maxTreeDepth?': IntHparamSearchSpaceSchema.describe(
    'Maximum depth of a tree for boosted tree models.',
  ),
  'minSplitLoss?': DoubleHparamSearchSpaceSchema.describe(
    'Minimum split loss for boosted tree models.',
  ),
  'minTreeChildWeight?': IntHparamSearchSpaceSchema.describe(
    'Minimum sum of instance weight needed in a child for boosted tree models.',
  ),
  'numClusters?': IntHparamSearchSpaceSchema.describe('Number of clusters for k-means.'),
  'numFactors?': IntHparamSearchSpaceSchema.describe('Number of latent factors to train on.'),
  'numParallelTree?': IntHparamSearchSpaceSchema.describe(
    'Number of parallel trees for boosted tree models.',
  ),
  'optimizer?': StringHparamSearchSpaceSchema.describe('Optimizer of TF models.'),
  'subsample?': DoubleHparamSearchSpaceSchema.describe(
    'Subsample the training data to grow tree to prevent overfitting for boosted tree models.',
  ),
  'treeMethod?': StringHparamSearchSpaceSchema.describe(
    'Tree construction algorithm for boosted tree models.',
  ),
  'walsAlpha?': DoubleHparamSearchSpaceSchema.describe(
    'Hyperparameter for matrix factoration when implicit feedback type is specified.',
  ),
}).describe('Hyperparameter search spaces. These should be a subset of training_options.')

export type HparamSearchSpaces = typeof HparamSearchSpacesSchema.infer

export const TrainingOptionsSchema = type({
  'activationFn?': type('string').describe('Activation function of the neural nets.'),
  'adjustStepChanges?': type('boolean').describe(
    'If true, detect step changes and make data adjustment in the input time series.',
  ),
  'approxGlobalFeatureContrib?': type('boolean').describe(
    'Whether to use approximate feature contribution method in XGBoost model explanation for global explain.',
  ),
  'autoArima?': type('boolean').describe('Whether to enable auto ARIMA or not.'),
  'autoArimaMaxOrder?': type('string').describe(
    'The max value of the sum of non-seasonal p and q.',
  ),
  'autoArimaMinOrder?': type('string').describe(
    'The min value of the sum of non-seasonal p and q.',
  ),
  'autoClassWeights?': type('boolean').describe(
    'Whether to calculate class weights automatically based on the popularity of each label.',
  ),
  'batchSize?': type('string').describe('Batch size for dnn models.'),
  'boosterType?': type("'BOOSTER_TYPE_UNSPECIFIED' | 'GBTREE' | 'DART'").describe(
    'Booster type for boosted tree models.',
  ),
  'budgetHours?': type('number').describe('Budget in hours for AutoML training.'),
  'calculatePValues?': type('boolean').describe(
    'Whether or not p-value test should be computed for this model. Only available for linear and logistic regression models.',
  ),
  'categoryEncodingMethod?': type(
    "'ENCODING_METHOD_UNSPECIFIED' | 'ONE_HOT_ENCODING' | 'LABEL_ENCODING' | 'DUMMY_ENCODING'",
  ).describe('Categorical feature encoding method.'),
  'cleanSpikesAndDips?': type('boolean').describe(
    'If true, clean spikes and dips in the input time series.',
  ),
  'colorSpace?': type(
    "'COLOR_SPACE_UNSPECIFIED' | 'RGB' | 'HSV' | 'YIQ' | 'YUV' | 'GRAYSCALE'",
  ).describe(
    'Enums for color space, used for processing images in Object Table. See more details at https://www.tensorflow.org/io/tutorials/colorspace.',
  ),
  'colsampleBylevel?': type('number').describe(
    'Subsample ratio of columns for each level for boosted tree models.',
  ),
  'colsampleBynode?': type('number').describe(
    'Subsample ratio of columns for each node(split) for boosted tree models.',
  ),
  'colsampleBytree?': type('number').describe(
    'Subsample ratio of columns when constructing each tree for boosted tree models.',
  ),
  'dartNormalizeType?': type("'DART_NORMALIZE_TYPE_UNSPECIFIED' | 'TREE' | 'FOREST'").describe(
    'Type of normalization algorithm for boosted tree models using dart booster.',
  ),
  'dataFrequency?': type(
    "'DATA_FREQUENCY_UNSPECIFIED' | 'AUTO_FREQUENCY' | 'YEARLY' | 'QUARTERLY' | 'MONTHLY' | 'WEEKLY' | 'DAILY' | 'HOURLY' | 'PER_MINUTE'",
  ).describe('The data frequency of a time series.'),
  'dataSplitColumn?': type('string').describe(
    "The column to split data with. This column won't be used as a feature. 1. When data_split_method is CUSTOM, the corresponding column should be boolean. The rows with true value tag are eval data, and the false are training data. 2. When data_split_method is SEQ, the first DATA_SPLIT_EVAL_FRACTION rows (from smallest to largest) in the corresponding column are used as training data, and the rest are eval data. It respects the order in Orderable data types: https://cloud.google.com/bigquery/docs/reference/standard-sql/data-types#data-type-properties",
  ),
  'dataSplitEvalFraction?': type('number').describe(
    'The fraction of evaluation data over the whole input data. The rest of data will be used as training data. The format should be double. Accurate to two decimal places. Default value is 0.2.',
  ),
  'dataSplitMethod?': type(
    "'DATA_SPLIT_METHOD_UNSPECIFIED' | 'RANDOM' | 'CUSTOM' | 'SEQUENTIAL' | 'NO_SPLIT' | 'AUTO_SPLIT'",
  ).describe('The data split type for training and evaluation, e.g. RANDOM.'),
  'decomposeTimeSeries?': type('boolean').describe(
    'If true, perform decompose time series and save the results.',
  ),
  'distanceType?': type("'DISTANCE_TYPE_UNSPECIFIED' | 'EUCLIDEAN' | 'COSINE'").describe(
    'Distance type for clustering models.',
  ),
  'dropout?': type('number').describe('Dropout probability for dnn models.'),
  'earlyStop?': type('boolean').describe(
    "Whether to stop early when the loss doesn't improve significantly any more (compared to min_relative_progress). Used only for iterative training algorithms.",
  ),
  'enableGlobalExplain?': type('boolean').describe(
    'If true, enable global explanation during training.',
  ),
  'feedbackType?': type("'FEEDBACK_TYPE_UNSPECIFIED' | 'IMPLICIT' | 'EXPLICIT'").describe(
    'Feedback type that specifies which algorithm to run for matrix factorization.',
  ),
  'fitIntercept?': type('boolean').describe(
    'Whether the model should include intercept during model training.',
  ),
  'hiddenUnits?': type('string[]').describe('Hidden units for dnn models.'),
  'holidayRegion?': type
    .enumerated(
      'HOLIDAY_REGION_UNSPECIFIED',
      'GLOBAL',
      'NA',
      'JAPAC',
      'EMEA',
      'LAC',
      'AE',
      'AR',
      'AT',
      'AU',
      'BE',
      'BR',
      'CA',
      'CH',
      'CL',
      'CN',
      'CO',
      'CS',
      'CZ',
      'DE',
      'DK',
      'DZ',
      'EC',
      'EE',
      'EG',
      'ES',
      'FI',
      'FR',
      'GB',
      'GR',
      'HK',
      'HU',
      'ID',
      'IE',
      'IL',
      'IN',
      'IR',
      'IT',
      'JP',
      'KR',
      'LV',
      'MA',
      'MX',
      'MY',
      'NG',
      'NL',
      'NO',
      'NZ',
      'PE',
      'PH',
      'PK',
      'PL',
      'PT',
      'RO',
      'RS',
      'RU',
      'SA',
      'SE',
      'SG',
      'SI',
      'SK',
      'TH',
      'TR',
      'TW',
      'UA',
      'US',
      'VE',
      'VN',
      'ZA',
    )
    .describe(
      'The geographical region based on which the holidays are considered in time series modeling. If a valid value is specified, then holiday effects modeling is enabled.',
    ),
  'holidayRegions?': type(
    type.enumerated(
      'HOLIDAY_REGION_UNSPECIFIED',
      'GLOBAL',
      'NA',
      'JAPAC',
      'EMEA',
      'LAC',
      'AE',
      'AR',
      'AT',
      'AU',
      'BE',
      'BR',
      'CA',
      'CH',
      'CL',
      'CN',
      'CO',
      'CS',
      'CZ',
      'DE',
      'DK',
      'DZ',
      'EC',
      'EE',
      'EG',
      'ES',
      'FI',
      'FR',
      'GB',
      'GR',
      'HK',
      'HU',
      'ID',
      'IE',
      'IL',
      'IN',
      'IR',
      'IT',
      'JP',
      'KR',
      'LV',
      'MA',
      'MX',
      'MY',
      'NG',
      'NL',
      'NO',
      'NZ',
      'PE',
      'PH',
      'PK',
      'PL',
      'PT',
      'RO',
      'RS',
      'RU',
      'SA',
      'SE',
      'SG',
      'SI',
      'SK',
      'TH',
      'TR',
      'TW',
      'UA',
      'US',
      'VE',
      'VN',
      'ZA',
    ),
  )
    .array()
    .describe('A list of geographical regions that are used for time series modeling.'),
  'horizon?': type('string').describe('The number of periods ahead that need to be forecasted.'),
  'hparamTuningObjectives?': type(
    type.enumerated(
      'HPARAM_TUNING_OBJECTIVE_UNSPECIFIED',
      'MEAN_ABSOLUTE_ERROR',
      'MEAN_SQUARED_ERROR',
      'MEAN_SQUARED_LOG_ERROR',
      'MEDIAN_ABSOLUTE_ERROR',
      'R_SQUARED',
      'EXPLAINED_VARIANCE',
      'PRECISION',
      'RECALL',
      'ACCURACY',
      'F1_SCORE',
      'LOG_LOSS',
      'ROC_AUC',
      'DAVIES_BOULDIN_INDEX',
      'MEAN_AVERAGE_PRECISION',
      'NORMALIZED_DISCOUNTED_CUMULATIVE_GAIN',
      'AVERAGE_RANK',
    ),
  )
    .array()
    .describe('The target evaluation metrics to optimize the hyperparameters for.'),
  'includeDrift?': type('boolean').describe('Include drift when fitting an ARIMA model.'),
  'initialLearnRate?': type('number').describe(
    'Specifies the initial learning rate for the line search learn rate strategy.',
  ),
  'inputLabelColumns?': type('string[]').describe('Name of input label columns in training data.'),
  'instanceWeightColumn?': type('string').describe(
    "Name of the instance weight column for training data. This column isn't be used as a feature.",
  ),
  'integratedGradientsNumSteps?': type('string').describe(
    'Number of integral steps for the integrated gradients explain method.',
  ),
  'itemColumn?': type('string').describe('Item column specified for matrix factorization models.'),
  'kmeansInitializationColumn?': type('string').describe(
    'The column used to provide the initial centroids for kmeans algorithm when kmeans_initialization_method is CUSTOM.',
  ),
  'kmeansInitializationMethod?': type(
    "'KMEANS_INITIALIZATION_METHOD_UNSPECIFIED' | 'RANDOM' | 'CUSTOM' | 'KMEANS_PLUS_PLUS'",
  ).describe('The method used to initialize the centroids for kmeans algorithm.'),
  'l1RegActivation?': type('number').describe('L1 regularization coefficient to activations.'),
  'l1Regularization?': type('number').describe('L1 regularization coefficient.'),
  'l2Regularization?': type('number').describe('L2 regularization coefficient.'),
  'labelClassWeights?': type({ '[string]': 'number' }).describe(
    'Weights associated with each label class, for rebalancing the training data. Only applicable for classification models.',
  ),
  'learnRate?': type('number').describe(
    'Learning rate in training. Used only for iterative training algorithms.',
  ),
  'learnRateStrategy?': type(
    "'LEARN_RATE_STRATEGY_UNSPECIFIED' | 'LINE_SEARCH' | 'CONSTANT'",
  ).describe('The strategy to determine learn rate for the current iteration.'),
  'lossType?': type("'LOSS_TYPE_UNSPECIFIED' | 'MEAN_SQUARED_LOSS' | 'MEAN_LOG_LOSS'").describe(
    'Type of loss function used during training run.',
  ),
  'maxIterations?': type('string').describe(
    'The maximum number of iterations in training. Used only for iterative training algorithms.',
  ),
  'maxParallelTrials?': type('string').describe('Maximum number of trials to run in parallel.'),
  'maxTimeSeriesLength?': type('string').describe(
    "The maximum number of time points in a time series that can be used in modeling the trend component of the time series. Don't use this option with the `timeSeriesLengthFraction` or `minTimeSeriesLength` options.",
  ),
  'maxTreeDepth?': type('string').describe('Maximum depth of a tree for boosted tree models.'),
  'minRelativeProgress?': type('number').describe(
    "When early_stop is true, stops training when accuracy improvement is less than 'min_relative_progress'. Used only for iterative training algorithms.",
  ),
  'minSplitLoss?': type('number').describe('Minimum split loss for boosted tree models.'),
  'minTimeSeriesLength?': type('string').describe(
    'The minimum number of time points in a time series that are used in modeling the trend component of the time series. If you use this option you must also set the `timeSeriesLengthFraction` option. This training option ensures that enough time points are available when you use `timeSeriesLengthFraction` in trend modeling. This is particularly important when forecasting multiple time series in a single query using `timeSeriesIdColumn`. If the total number of time points is less than the `minTimeSeriesLength` value, then the query uses all available time points.',
  ),
  'minTreeChildWeight?': type('string').describe(
    'Minimum sum of instance weight needed in a child for boosted tree models.',
  ),
  'modelRegistry?': type("'MODEL_REGISTRY_UNSPECIFIED' | 'VERTEX_AI'").describe(
    'The model registry.',
  ),
  'modelUri?': type('string').describe(
    'Google Cloud Storage URI from which the model was imported. Only applicable for imported models.',
  ),
  'nonSeasonalOrder?': ArimaOrderSchema.describe(
    'A specification of the non-seasonal part of the ARIMA model: the three components (p, d, q) are the AR order, the degree of differencing, and the MA order.',
  ),
  'numClusters?': type('string').describe('Number of clusters for clustering models.'),
  'numFactors?': type('string').describe('Num factors specified for matrix factorization models.'),
  'numParallelTree?': type('string').describe(
    'Number of parallel trees constructed during each iteration for boosted tree models.',
  ),
  'numPrincipalComponents?': type('string').describe(
    'Number of principal components to keep in the PCA model. Must be <= the number of features.',
  ),
  'numTrials?': type('string').describe('Number of trials to run this hyperparameter tuning job.'),
  'optimizationStrategy?': type(
    "'OPTIMIZATION_STRATEGY_UNSPECIFIED' | 'BATCH_GRADIENT_DESCENT' | 'NORMAL_EQUATION'",
  ).describe('Optimization strategy for training linear regression models.'),
  'optimizer?': type('string').describe('Optimizer used for training the neural nets.'),
  'pcaExplainedVarianceRatio?': type('number').describe(
    'The minimum ratio of cumulative explained variance that needs to be given by the PCA model.',
  ),
  'pcaSolver?': type("'UNSPECIFIED' | 'FULL' | 'RANDOMIZED' | 'AUTO'").describe(
    'The solver for PCA.',
  ),
  'sampledShapleyNumPaths?': type('string').describe(
    'Number of paths for the sampled Shapley explain method.',
  ),
  'scaleFeatures?': type('boolean').describe(
    'If true, scale the feature values by dividing the feature standard deviation. Currently only apply to PCA.',
  ),
  'standardizeFeatures?': type('boolean').describe(
    'Whether to standardize numerical features. Default to true.',
  ),
  'subsample?': type('number').describe(
    'Subsample fraction of the training data to grow tree to prevent overfitting for boosted tree models.',
  ),
  'tfVersion?': type('string').describe(
    'Based on the selected TF version, the corresponding docker image is used to train external models.',
  ),
  'timeSeriesDataColumn?': type('string').describe(
    'Column to be designated as time series data for ARIMA model.',
  ),
  'timeSeriesIdColumn?': type('string').describe(
    'The time series id column that was used during ARIMA model training.',
  ),
  'timeSeriesIdColumns?': type('string[]').describe(
    'The time series id columns that were used during ARIMA model training.',
  ),
  'timeSeriesLengthFraction?': type('number').describe(
    "The fraction of the interpolated length of the time series that's used to model the time series trend component. All of the time points of the time series are used to model the non-trend component. This training option accelerates modeling training without sacrificing much forecasting accuracy. You can use this option with `minTimeSeriesLength` but not with `maxTimeSeriesLength`.",
  ),
  'timeSeriesTimestampColumn?': type('string').describe(
    'Column to be designated as time series timestamp for ARIMA model.',
  ),
  'treeMethod?': type("'TREE_METHOD_UNSPECIFIED' | 'AUTO' | 'EXACT' | 'APPROX' | 'HIST'").describe(
    'Tree construction algorithm for boosted tree models.',
  ),
  'trendSmoothingWindowSize?': type('string').describe(
    'Smoothing window size for the trend component. When a positive value is specified, a center moving average smoothing is applied on the history trend. When the smoothing window is out of the boundary at the beginning or the end of the trend, the first element or the last element is padded to fill the smoothing window before the average is applied.',
  ),
  'userColumn?': type('string').describe('User column specified for matrix factorization models.'),
  'vertexAiModelVersionAliases?': type('string[]').describe(
    'The version aliases to apply in Vertex AI model registry. Always overwrite if the version aliases exists in a existing model.',
  ),
  'walsAlpha?': type('number').describe(
    'Hyperparameter for matrix factoration when implicit feedback type is specified.',
  ),
  'warmStart?': type('boolean').describe('Whether to train a model from the last checkpoint.'),
  'xgboostVersion?': type('string').describe(
    'User-selected XGBoost versions for training of XGBoost models.',
  ),
}).describe('Options used in model training.')

export type TrainingOptions = typeof TrainingOptionsSchema.infer

export const HparamTuningTrialSchema = type({
  'endTimeMs?': type('string').describe('Ending time of the trial.'),
  'errorMessage?': type('string').describe('Error message for FAILED and INFEASIBLE trial.'),
  'evalLoss?': type('number').describe('Loss computed on the eval data at the end of trial.'),
  'evaluationMetrics?': EvaluationMetricsSchema.describe(
    'Evaluation metrics of this trial calculated on the test data. Empty in Job API.',
  ),
  'hparamTuningEvaluationMetrics?': EvaluationMetricsSchema.describe(
    'Hyperparameter tuning evaluation metrics of this trial calculated on the eval data. Unlike evaluation_metrics, only the fields corresponding to the hparam_tuning_objectives are set.',
  ),
  'hparams?': TrainingOptionsSchema.describe('The hyperprameters selected for this trial.'),
  'startTimeMs?': type('string').describe('Starting time of the trial.'),
  'status?': type(
    "'TRIAL_STATUS_UNSPECIFIED' | 'NOT_STARTED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'INFEASIBLE' | 'STOPPED_EARLY'",
  ).describe('The status of the trial.'),
  'trainingLoss?': type('number').describe(
    'Loss computed on the training data at the end of trial.',
  ),
  'trialId?': type('string').describe('1-based index of the trial.'),
}).describe(
  'Training info of a trial in [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models.',
)

export type HparamTuningTrial = typeof HparamTuningTrialSchema.infer

export const IndexUnusedReasonSchema = type({
  'baseTable?': TableReferenceSchema.describe(
    'Specifies the base table involved in the reason that no search index was used.',
  ),
  'code?': type
    .enumerated(
      'CODE_UNSPECIFIED',
      'INDEX_CONFIG_NOT_AVAILABLE',
      'PENDING_INDEX_CREATION',
      'BASE_TABLE_TRUNCATED',
      'INDEX_CONFIG_MODIFIED',
      'TIME_TRAVEL_QUERY',
      'NO_PRUNING_POWER',
      'UNINDEXED_SEARCH_FIELDS',
      'UNSUPPORTED_SEARCH_PATTERN',
      'OPTIMIZED_WITH_MATERIALIZED_VIEW',
      'SECURED_BY_DATA_MASKING',
      'MISMATCHED_TEXT_ANALYZER',
      'BASE_TABLE_TOO_SMALL',
      'BASE_TABLE_TOO_LARGE',
      'ESTIMATED_PERFORMANCE_GAIN_TOO_LOW',
      'NOT_SUPPORTED_IN_STANDARD_EDITION',
      'INDEX_SUPPRESSED_BY_FUNCTION_OPTION',
      'QUERY_CACHE_HIT',
      'INTERNAL_ERROR',
      'OTHER_REASON',
    )
    .describe('Specifies the high-level reason for the scenario when no search index was used.'),
  'indexName?': type('string').describe(
    'Specifies the name of the unused search index, if available.',
  ),
  'message?': type('string').describe(
    'Free form human-readable reason for the scenario when no search index was used.',
  ),
}).describe('Reason about why no search index was used in the search query (or sub-query).')

export type IndexUnusedReason = typeof IndexUnusedReasonSchema.infer

export const InputDataChangeSchema = type({
  'recordsReadDiffPercentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Output only. Records read difference percentage compared to a previous run.'),
}).describe('Details about the input data change insight.')

export type InputDataChange = typeof InputDataChangeSchema.infer

export const PrincipalComponentInfoSchema = type({
  'cumulativeExplainedVarianceRatio?': type('number').describe(
    'The explained_variance is pre-ordered in the descending order to compute the cumulative explained variance ratio.',
  ),
  'explainedVariance?': type('number').describe(
    'Explained variance by this principal component, which is simply the eigenvalue.',
  ),
  'explainedVarianceRatio?': type('number').describe(
    'Explained_variance over the total explained variance.',
  ),
  'principalComponentId?': type('string').describe('Id of the principal component.'),
}).describe(
  'Principal component infos, used only for eigen decomposition based models, e.g., PCA. Ordered by explained_variance in the descending order.',
)

export type PrincipalComponentInfo = typeof PrincipalComponentInfoSchema.infer

export const IterationResultSchema = type({
  'arimaResult?': ArimaResultSchema.describe('Arima result.'),
  'clusterInfos?': type(ClusterInfoSchema)
    .array()
    .describe('Information about top clusters for clustering models.'),
  'durationMs?': type('string').describe('Time taken to run the iteration in milliseconds.'),
  'evalLoss?': type('number').describe('Loss computed on the eval data at the end of iteration.'),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the iteration, 0 based.',
  ),
  'learnRate?': type('number').describe('Learn rate used for this iteration.'),
  'principalComponentInfos?': type(PrincipalComponentInfoSchema)
    .array()
    .describe('The information of the principal components.'),
  'trainingLoss?': type('number').describe(
    'Loss computed on the training data at the end of iteration.',
  ),
}).describe('Information about a single iteration of the training run.')

export type IterationResult = typeof IterationResultSchema.infer

export const JobConfigurationTableCopySchema = type({
  'createDisposition?': type('string').describe(
    "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
  ),
  'destinationEncryptionConfiguration?': EncryptionConfigurationSchema.describe(
    'Custom encryption configuration (e.g., Cloud KMS keys).',
  ),
  'destinationExpirationTime?': type('string').describe(
    'Optional. The time when the destination table expires. Expired tables will be deleted and their storage reclaimed.',
  ),
  'destinationTable?': TableReferenceSchema.describe('[Required] The destination table.'),
  'operationType?': type(
    "'OPERATION_TYPE_UNSPECIFIED' | 'COPY' | 'SNAPSHOT' | 'RESTORE' | 'CLONE'",
  ).describe('Optional. Supported operation types in table copy job.'),
  'sourceTable?': TableReferenceSchema.describe('[Pick one] Source table to copy.'),
  'sourceTables?': type(TableReferenceSchema).array().describe('[Pick one] Source tables to copy.'),
  'writeDisposition?': type('string').describe(
    "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the table data and uses the schema and table constraints from the source table. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_EMPTY. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
  ),
}).describe(
  'JobConfigurationTableCopy configures a job that copies data from one table to another. For more information on copying tables, see [Copy a table](https://cloud.google.com/bigquery/docs/managing-tables#copy-table).',
)

export type JobConfigurationTableCopy = typeof JobConfigurationTableCopySchema.infer

export const ModelExtractOptionsSchema = type({
  'trialId?': type('string').describe(
    'The 1-based ID of the trial to be exported from a hyperparameter tuning model. If not specified, the trial with id = [Model](/bigquery/docs/reference/rest/v2/models#resource:-model).defaultTrialId is exported. This field is ignored for models not trained with hyperparameter tuning.',
  ),
}).describe('Options related to model extraction.')

export type ModelExtractOptions = typeof ModelExtractOptionsSchema.infer

export const ModelReferenceSchema = type({
  'datasetId?': type('string').describe('Required. The ID of the dataset containing this model.'),
  'modelId?': type('string').describe(
    'Required. The ID of the model. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 1,024 characters.',
  ),
  'projectId?': type('string').describe('Required. The ID of the project containing this model.'),
}).describe('Id path of a model.')

export type ModelReference = typeof ModelReferenceSchema.infer

export const JobConfigurationExtractSchema = type({
  'compression?': type('string').describe(
    'Optional. The compression type to use for exported files. Possible values include DEFLATE, GZIP, NONE, SNAPPY, and ZSTD. The default value is NONE. Not all compression formats are support for all file formats. DEFLATE is only supported for Avro. ZSTD is only supported for Parquet. Not applicable when extracting models.',
  ),
  'destinationFormat?': type('string').describe(
    'Optional. The exported file format. Possible values include CSV, NEWLINE_DELIMITED_JSON, PARQUET, or AVRO for tables and ML_TF_SAVED_MODEL or ML_XGBOOST_BOOSTER for models. The default value for tables is CSV. Tables with nested or repeated fields cannot be exported as CSV. The default value for models is ML_TF_SAVED_MODEL.',
  ),
  'destinationUri?': type('string').describe(
    '[Pick one] DEPRECATED: Use destinationUris instead, passing only one URI as necessary. The fully-qualified Google Cloud Storage URI where the extracted table should be written.',
  ),
  'destinationUris?': type('string[]').describe(
    '[Pick one] A list of fully-qualified Google Cloud Storage URIs where the extracted table should be written.',
  ),
  'fieldDelimiter?': type('string').describe(
    "Optional. When extracting data in CSV format, this defines the delimiter to use between fields in the exported data. Default is ','. Not applicable when extracting models.",
  ),
  'modelExtractOptions?': ModelExtractOptionsSchema.describe(
    'Optional. Model extract options only applicable when extracting models.',
  ),
  'printHeader?': type('boolean').describe(
    'Optional. Whether to print out a header row in the results. Default is true. Not applicable when extracting models.',
  ),
  'sourceModel?': ModelReferenceSchema.describe('A reference to the model being exported.'),
  'sourceTable?': TableReferenceSchema.describe('A reference to the table being exported.'),
  'useAvroLogicalTypes?': type('boolean').describe(
    'Whether to use logical types when extracting to AVRO format. Not applicable when extracting models.',
  ),
}).describe(
  'JobConfigurationExtract configures a job that exports data from a BigQuery table into Google Cloud Storage.',
)

export type JobConfigurationExtract = typeof JobConfigurationExtractSchema.infer

export const RangePartitioningSchema = type({
  'field?': type('string').describe(
    'Required. [Experimental] The table is partitioned by this field. The field must be a top-level NULLABLE/REQUIRED field. The only supported type is INTEGER/INT64.',
  ),
  'range?': type({
    'end?': type('string').describe('[Experimental] The end of range partitioning, exclusive.'),
    'interval?': type('string').describe('[Experimental] The width of each interval.'),
    'start?': type('string').describe('[Experimental] The start of range partitioning, inclusive.'),
  }).describe('[Experimental] Defines the ranges for range partitioning.'),
})

export type RangePartitioning = typeof RangePartitioningSchema.infer

export const TimePartitioningSchema = type({
  'expirationMs?': type('string').describe(
    'Optional. Number of milliseconds for which to keep the storage for a partition. A wrapper is used here because 0 is an invalid value.',
  ),
  'field?': type('string').describe(
    "Optional. If not set, the table is partitioned by pseudo column '_PARTITIONTIME'; if set, the table is partitioned by this field. The field must be a top-level TIMESTAMP or DATE field. Its mode must be NULLABLE or REQUIRED. A wrapper is used here because an empty string is an invalid value.",
  ),
  'requirePartitionFilter?': type('boolean').describe(
    'If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified. This field is deprecated; please set the field with the same name on the table itself instead. This field needs a wrapper because we want to output the default value, false, if the user explicitly set it.',
  ),
  'type?': type('string').describe(
    'Required. The supported types are DAY, HOUR, MONTH, and YEAR, which will generate one partition per day, hour, month, and year, respectively.',
  ),
})

export type TimePartitioning = typeof TimePartitioningSchema.infer

export const JobConfigurationLoadSchema = type({
  'allowJaggedRows?': type('boolean').describe(
    'Optional. Accept rows that are missing trailing optional columns. The missing values are treated as nulls. If false, records with missing trailing columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. Only applicable to CSV, ignored for other formats.',
  ),
  'allowQuotedNewlines?': type('boolean').describe(
    'Indicates if BigQuery should allow quoted data sections that contain newline characters in a CSV file. The default value is false.',
  ),
  'autodetect?': type('boolean').describe(
    'Optional. Indicates if we should automatically infer the options and schema for CSV and JSON sources.',
  ),
  'clustering?': ClusteringSchema.describe('Clustering specification for the destination table.'),
  'connectionProperties?': type(ConnectionPropertySchema)
    .array()
    .describe(
      "Optional. Connection properties which can modify the load job behavior. Currently, only the 'session_id' connection property is supported, and is used to resolve _SESSION appearing as the dataset id.",
    ),
  'copyFilesOnly?': type('boolean').describe(
    'Optional. [Experimental] Configures the load job to only copy files to the destination BigLake managed table with an external storage_uri, without reading file content and writing them to new files. Copying files only is supported when: * source_uris are in the same external storage system as the destination table but they do not overlap with storage_uri of the destination table. * source_format is the same file format as the destination table. * destination_table is an existing BigLake managed table. Its schema does not have default value expression. It schema does not have type parameters other than precision and scale. * No options other than the above are specified.',
  ),
  'createDisposition?': type('string').describe(
    "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
  ),
  'createSession?': type('boolean').describe(
    "Optional. If this property is true, the job creates a new session using a randomly generated session_id. To continue using a created session with subsequent queries, pass the existing session identifier as a `ConnectionProperty` value. The session identifier is returned as part of the `SessionInfo` message within the query statistics. The new session's location will be set to `Job.JobReference.location` if it is present, otherwise it's set to the default location based on existing routing logic.",
  ),
  'decimalTargetTypes?': type(
    "'DECIMAL_TARGET_TYPE_UNSPECIFIED' | 'NUMERIC' | 'BIGNUMERIC' | 'STRING'",
  )
    .array()
    .describe(
      'Defines the list of possible SQL data types to which the source decimal values are converted. This list and the precision and the scale parameters of the decimal field determine the target type. In the order of NUMERIC, BIGNUMERIC, and STRING, a type is picked if it is in the specified list and if it supports the precision and the scale. STRING supports all precision and scale values. If none of the listed types supports the precision and the scale, the type supporting the widest range in the specified list is picked, and if a value exceeds the supported range when reading the data, an error will be thrown. Example: Suppose the value of this field is ["NUMERIC", "BIGNUMERIC"]. If (precision,scale) is: * (38,9) -> NUMERIC; * (39,9) -> BIGNUMERIC (NUMERIC cannot hold 30 integer digits); * (38,10) -> BIGNUMERIC (NUMERIC cannot hold 10 fractional digits); * (76,38) -> BIGNUMERIC; * (77,38) -> BIGNUMERIC (error if value exeeds supported range). This field cannot contain duplicate types. The order of the types in this field is ignored. For example, ["BIGNUMERIC", "NUMERIC"] is the same as ["NUMERIC", "BIGNUMERIC"] and NUMERIC always takes precedence over BIGNUMERIC. Defaults to ["NUMERIC", "STRING"] for ORC and ["NUMERIC"] for the other file formats.',
    ),
  'destinationEncryptionConfiguration?': EncryptionConfigurationSchema.describe(
    'Custom encryption configuration (e.g., Cloud KMS keys)',
  ),
  'destinationTable?': TableReferenceSchema.describe(
    '[Required] The destination table to load the data into.',
  ),
  'destinationTableProperties?': DestinationTablePropertiesSchema.describe(
    'Optional. [Experimental] Properties with which to create the destination table if it is new.',
  ),
  'encoding?': type('string').describe(
    "Optional. The character encoding of the data. The supported values are UTF-8, ISO-8859-1, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8. BigQuery decodes the data after the raw, binary data has been split using the values of the `quote` and `fieldDelimiter` properties. If you don't specify an encoding, or if you specify a UTF-8 encoding when the CSV file is not UTF-8 encoded, BigQuery attempts to convert the data to UTF-8. Generally, your data loads successfully, but it may not match byte-for-byte what you expect. To avoid this, specify the correct encoding by using the `--encoding` flag. If BigQuery can't convert a character other than the ASCII `0` character, BigQuery converts the character to the standard Unicode replacement character: �.",
  ),
  'fieldDelimiter?': type('string').describe(
    'Optional. The separator character for fields in a CSV file. The separator is interpreted as a single byte. For files encoded in ISO-8859-1, any single character can be used as a separator. For files encoded in UTF-8, characters represented in decimal range 1-127 (U+0001-U+007F) can be used without any modification. UTF-8 characters encoded with multiple bytes (i.e. U+0080 and above) will have only the first byte used for separating fields. The remaining bytes will be treated as a part of the field. BigQuery also supports the escape sequence "\\t" (U+0009) to specify a tab separator. The default value is comma (",", U+002C).',
  ),
  'fileSetSpecType?': type(
    "'FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH' | 'FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST'",
  ).describe(
    'Optional. Specifies how source URIs are interpreted for constructing the file set to load. By default, source URIs are expanded against the underlying storage. You can also specify manifest files to control how the file set is constructed. This option is only applicable to object storage systems.',
  ),
  'hivePartitioningOptions?': HivePartitioningOptionsSchema.describe(
    'Optional. When set, configures hive partitioning support. Not all storage formats support hive partitioning -- requesting hive partitioning on an unsupported format will lead to an error, as will providing an invalid specification.',
  ),
  'ignoreUnknownValues?': type('boolean').describe(
    "Optional. Indicates if BigQuery should allow extra values that are not represented in the table schema. If true, the extra values are ignored. If false, records with extra columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. The sourceFormat property determines what BigQuery treats as an extra value: CSV: Trailing columns JSON: Named values that don't match any column names in the table schema Avro, Parquet, ORC: Fields in the file schema that don't exist in the table schema.",
  ),
  'jsonExtension?': type("'JSON_EXTENSION_UNSPECIFIED' | 'GEOJSON'").describe(
    'Optional. Load option to be used together with source_format newline-delimited JSON to indicate that a variant of JSON is being loaded. To load newline-delimited GeoJSON, specify GEOJSON (and source_format must be set to NEWLINE_DELIMITED_JSON).',
  ),
  'maxBadRecords?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The maximum number of bad records that BigQuery can ignore when running the job. If the number of bad records exceeds this value, an invalid error is returned in the job result. The default value is 0, which requires that all records are valid. This is only supported for CSV and NEWLINE_DELIMITED_JSON file formats.',
  ),
  'nullMarker?': type('string').describe(
    'Optional. Specifies a string that represents a null value in a CSV file. For example, if you specify "\\N", BigQuery interprets "\\N" as a null value when loading a CSV file. The default value is the empty string. If you set this property to a custom value, BigQuery throws an error if an empty string is present for all data types except for STRING and BYTE. For STRING and BYTE columns, BigQuery interprets the empty string as an empty value.',
  ),
  'parquetOptions?': ParquetOptionsSchema.describe(
    'Optional. Additional properties to set if sourceFormat is set to PARQUET.',
  ),
  'preserveAsciiControlCharacters?': type('boolean').describe(
    "Optional. When sourceFormat is set to \"CSV\", this indicates whether the embedded ASCII control characters (the first 32 characters in the ASCII-table, from '\\x00' to '\\x1F') are preserved.",
  ),
  'projectionFields?': type('string[]').describe(
    'If sourceFormat is set to "DATASTORE_BACKUP", indicates which entity properties to load into BigQuery from a Cloud Datastore backup. Property names are case sensitive and must be top-level properties. If no properties are specified, BigQuery loads all properties. If any named property isn\'t found in the Cloud Datastore backup, an invalid error is returned in the job result.',
  ),
  'quote?': type('string')
    .and(/.?/)
    .describe(
      "Optional. The value that is used to quote data sections in a CSV file. BigQuery converts the string to ISO-8859-1 encoding, and then uses the first byte of the encoded string to split the data in its raw, binary state. The default value is a double-quote ('\"'). If your data does not contain quoted sections, set the property value to an empty string. If your data contains quoted newline characters, you must also set the allowQuotedNewlines property to true. To include the specific quote character within a quoted value, precede it with an additional matching quote character. For example, if you want to escape the default character ' \" ', use ' \"\" '. @default \"",
    ),
  'rangePartitioning?': RangePartitioningSchema.describe(
    'Range partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
  ),
  'referenceFileSchemaUri?': type('string').describe(
    'Optional. The user can provide a reference file with the reader schema. This file is only loaded if it is part of source URIs, but is not loaded otherwise. It is enabled for the following formats: AVRO, PARQUET, ORC.',
  ),
  'schema?': TableSchemaSchema.describe(
    "Optional. The schema for the destination table. The schema can be omitted if the destination table already exists, or if you're loading data from Google Cloud Datastore.",
  ),
  'schemaInline?': type('string').describe(
    '[Deprecated] The inline schema. For CSV schemas, specify as "Field1:Type1[,Field2:Type2]*". For example, "foo:STRING, bar:INTEGER, baz:FLOAT".',
  ),
  'schemaInlineFormat?': type('string').describe(
    '[Deprecated] The format of the schemaInline property.',
  ),
  'schemaUpdateOptions?': type('string[]').describe(
    'Allows the schema of the destination table to be updated as a side effect of the load job if a schema is autodetected or supplied in the job configuration. Schema update options are supported in two cases: when writeDisposition is WRITE_APPEND; when writeDisposition is WRITE_TRUNCATE and the destination table is a partition of a table, specified by partition decorators. For normal tables, WRITE_TRUNCATE will always overwrite the schema. One or more of the following values are specified: * ALLOW_FIELD_ADDITION: allow adding a nullable field to the schema. * ALLOW_FIELD_RELAXATION: allow relaxing a required field in the original schema to nullable.',
  ),
  'skipLeadingRows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The number of rows at the top of a CSV file that BigQuery will skip when loading the data. The default value is 0. This property is useful if you have header rows in the file that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
  ),
  'sourceFormat?': type('string').describe(
    'Optional. The format of the data files. For CSV files, specify "CSV". For datastore backups, specify "DATASTORE_BACKUP". For newline-delimited JSON, specify "NEWLINE_DELIMITED_JSON". For Avro, specify "AVRO". For parquet, specify "PARQUET". For orc, specify "ORC". The default value is CSV.',
  ),
  'sourceUris?': type('string[]').describe(
    "[Required] The fully-qualified URIs that point to your data in Google Cloud. For Google Cloud Storage URIs: Each URI can contain one '*' wildcard character and it must come after the 'bucket' name. Size limits related to load jobs apply to external data sources. For Google Cloud Bigtable URIs: Exactly one URI can be specified and it has be a fully specified and valid HTTPS URL for a Google Cloud Bigtable table. For Google Cloud Datastore backups: Exactly one URI can be specified. Also, the '*' wildcard character is not allowed.",
  ),
  'timePartitioning?': TimePartitioningSchema.describe(
    'Time-based partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
  ),
  'useAvroLogicalTypes?': type('boolean').describe(
    'Optional. If sourceFormat is set to "AVRO", indicates whether to interpret logical types as the corresponding BigQuery data type (for example, TIMESTAMP), instead of using the raw type (for example, INTEGER).',
  ),
  'writeDisposition?': type('string').describe(
    "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the data, removes the constraints and uses the schema from the load job. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_APPEND. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
  ),
}).describe(
  'JobConfigurationLoad contains the configuration properties for loading data into a destination table.',
)

export type JobConfigurationLoad = typeof JobConfigurationLoadSchema.infer

export const QueryParameterTypeSchema = scope({
  QueryParameterTypeSchema: [
    {
      'arrayType?': [
        'QueryParameterTypeSchema',
        '@',
        "Optional. The type of the array's elements, if this is an array.",
      ],
      'rangeElementType?': [
        'QueryParameterTypeSchema',
        '@',
        'Optional. The element type of the range, if this is a range.',
      ],
      'structTypes?': [
        [
          [
            {
              'description?': ['string', '@', 'Optional. Human-oriented description of the field.'],
              'name?': ['string', '@', 'Optional. The name of this field.'],
              'type?': ['QueryParameterTypeSchema', '@', 'Required. The type of this field.'],
            },
            '@',
            'The type of a struct parameter.',
          ],
          '[]',
        ],
        '@',
        'Optional. The types of the fields of this struct, in order, if this is a struct.',
      ],
      'type?': ['string', '@', 'Required. The top level type of this field.'],
    },
    '@',
    'The type of a query parameter.',
  ],
}).export().QueryParameterTypeSchema

export type QueryParameterType = typeof QueryParameterTypeSchema.infer

export const QueryParameterValueSchema = scope({
  RangeValueSchema: [
    {
      'end?': [
        'QueryParameterValueSchema',
        '@',
        'Optional. The end value of the range. A missing value represents an unbounded end.',
      ],
      'start?': [
        'QueryParameterValueSchema',
        '@',
        'Optional. The start value of the range. A missing value represents an unbounded start.',
      ],
    },
    '@',
    'Represents the value of a range.',
  ],
  QueryParameterValueSchema: [
    {
      'arrayValues?': [
        'QueryParameterValueSchema[]',
        '@',
        'Optional. The array values, if this is an array type.',
      ],
      'rangeValue?': [
        'RangeValueSchema',
        '@',
        'Optional. The range value, if this is a range type.',
      ],
      'structValues?': [
        { '[string]': 'QueryParameterValueSchema' },
        '@',
        'The struct field values.',
      ],
      'value?': ['string', '@', 'Optional. The value of this value, if a simple scalar type.'],
    },
    '@',
    'The value of a query parameter.',
  ],
}).export().QueryParameterValueSchema

export type QueryParameterValue = typeof QueryParameterValueSchema.infer

export const RangeValueSchema = scope({
  RangeValueSchema: [
    {
      'end?': [
        'QueryParameterValueSchema',
        '@',
        'Optional. The end value of the range. A missing value represents an unbounded end.',
      ],
      'start?': [
        'QueryParameterValueSchema',
        '@',
        'Optional. The start value of the range. A missing value represents an unbounded start.',
      ],
    },
    '@',
    'Represents the value of a range.',
  ],
  QueryParameterValueSchema: [
    {
      'arrayValues?': [
        'QueryParameterValueSchema[]',
        '@',
        'Optional. The array values, if this is an array type.',
      ],
      'rangeValue?': [
        'RangeValueSchema',
        '@',
        'Optional. The range value, if this is a range type.',
      ],
      'structValues?': [
        { '[string]': 'QueryParameterValueSchema' },
        '@',
        'The struct field values.',
      ],
      'value?': ['string', '@', 'Optional. The value of this value, if a simple scalar type.'],
    },
    '@',
    'The value of a query parameter.',
  ],
}).export().RangeValueSchema

export type RangeValue = typeof RangeValueSchema.infer

export const QueryParameterSchema = type({
  'name?': type('string').describe(
    'Optional. If unset, this is a positional parameter. Otherwise, should be unique within a query.',
  ),
  'parameterType?': QueryParameterTypeSchema.describe('Required. The type of this parameter.'),
  'parameterValue?': QueryParameterValueSchema.describe('Required. The value of this parameter.'),
}).describe('A parameter given to a query.')

export type QueryParameter = typeof QueryParameterSchema.infer

export const ScriptOptionsSchema = type({
  'keyResultStatement?': type(
    "'KEY_RESULT_STATEMENT_KIND_UNSPECIFIED' | 'LAST' | 'FIRST_SELECT'",
  ).describe(
    'Determines which statement in the script represents the "key result", used to populate the schema and query results of the script job. Default is LAST.',
  ),
  'statementByteBudget?': type('string').describe(
    'Limit on the number of bytes billed per statement. Exceeding this budget results in an error.',
  ),
  'statementTimeoutMs?': type('string').describe('Timeout period for each statement in a script.'),
}).describe('Options related to script execution.')

export type ScriptOptions = typeof ScriptOptionsSchema.infer

export const SystemVariablesSchema = type({
  'types?': type({ '[string]': StandardSqlDataTypeSchema }).describe(
    'Output only. Data type for each system variable.',
  ),
  'values?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Output only. Value for each system variable.',
  ),
}).describe('System variables given to a query.')

export type SystemVariables = typeof SystemVariablesSchema.infer

export const UserDefinedFunctionResourceSchema = type({
  'inlineCode?': type('string').describe(
    '[Pick one] An inline resource that contains code for a user-defined function (UDF). Providing a inline code resource is equivalent to providing a URI for a file containing the same code.',
  ),
  'resourceUri?': type('string').describe(
    '[Pick one] A code resource to load from a Google Cloud Storage URI (gs://bucket/path).',
  ),
}).describe(
  ' This is used for defining User Defined Function (UDF) resources only when using legacy SQL. Users of GoogleSQL should leverage either DDL (e.g. CREATE [TEMPORARY] FUNCTION ... ) or the Routines API to define UDF resources. For additional information on migrating, see: https://cloud.google.com/bigquery/docs/reference/standard-sql/migrating-from-legacy-sql#differences_in_user-defined_javascript_functions',
)

export type UserDefinedFunctionResource = typeof UserDefinedFunctionResourceSchema.infer

export const JobConfigurationQuerySchema = type({
  'allowLargeResults?': type('boolean').describe(
    'Optional. If true and query uses legacy SQL dialect, allows the query to produce arbitrarily large result tables at a slight cost in performance. Requires destinationTable to be set. For GoogleSQL queries, this flag is ignored and large results are always allowed. However, you must still set destinationTable when result size exceeds the allowed maximum response size.',
  ),
  'clustering?': ClusteringSchema.describe('Clustering specification for the destination table.'),
  'connectionProperties?': type(ConnectionPropertySchema)
    .array()
    .describe('Connection properties which can modify the query behavior.'),
  'continuous?': type('boolean').describe(
    '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
  ),
  'createDisposition?': type('string').describe(
    "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
  ),
  'createSession?': type('boolean').describe(
    "If this property is true, the job creates a new session using a randomly generated session_id. To continue using a created session with subsequent queries, pass the existing session identifier as a `ConnectionProperty` value. The session identifier is returned as part of the `SessionInfo` message within the query statistics. The new session's location will be set to `Job.JobReference.location` if it is present, otherwise it's set to the default location based on existing routing logic.",
  ),
  'defaultDataset?': DatasetReferenceSchema.describe(
    'Optional. Specifies the default dataset to use for unqualified table names in the query. This setting does not alter behavior of unqualified dataset names. Setting the system variable `@@dataset_id` achieves the same behavior. See https://cloud.google.com/bigquery/docs/reference/system-variables for more information on system variables.',
  ),
  'destinationEncryptionConfiguration?': EncryptionConfigurationSchema.describe(
    'Custom encryption configuration (e.g., Cloud KMS keys)',
  ),
  'destinationTable?': TableReferenceSchema.describe(
    'Optional. Describes the table where the query results should be stored. This property must be set for large results that exceed the maximum response size. For queries that produce anonymous (cached) results, this field will be populated by BigQuery.',
  ),
  'flattenResults?': type('boolean').describe(
    'Optional. If true and query uses legacy SQL dialect, flattens all nested and repeated fields in the query results. allowLargeResults must be true if this is set to false. For GoogleSQL queries, this flag is ignored and results are never flattened.',
  ),
  'maximumBillingTier?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. [Deprecated] Maximum billing tier allowed for this query. The billing tier controls the amount of compute resources allotted to the query, and multiplies the on-demand cost of the query accordingly. A query that runs within its allotted resources will succeed and indicate its billing tier in statistics.query.billingTier, but if the query exceeds its allotted resources, it will fail with billingTierLimitExceeded. WARNING: The billed byte amount can be multiplied by an amount up to this number! Most users should not need to alter this setting, and we recommend that you avoid introducing new uses of it.',
  ),
  'maximumBytesBilled?': type('string').describe(
    'Limits the bytes billed for this job. Queries that will have bytes billed beyond this limit will fail (without incurring a charge). If unspecified, this will be set to your project default.',
  ),
  'parameterMode?': type('string').describe(
    'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
  ),
  'preserveNulls?': type('boolean').describe('[Deprecated] This property is deprecated.'),
  'priority?': type('string').describe(
    'Optional. Specifies a priority for the query. Possible values include INTERACTIVE and BATCH. The default value is INTERACTIVE.',
  ),
  'query?': type('string').describe(
    '[Required] SQL query text to execute. The useLegacySql field can be used to indicate whether the query uses legacy SQL or GoogleSQL.',
  ),
  'queryParameters?': type(QueryParameterSchema)
    .array()
    .describe('Query parameters for GoogleSQL queries.'),
  'rangePartitioning?': RangePartitioningSchema.describe(
    'Range partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
  ),
  'schemaUpdateOptions?': type('string[]').describe(
    'Allows the schema of the destination table to be updated as a side effect of the query job. Schema update options are supported in two cases: when writeDisposition is WRITE_APPEND; when writeDisposition is WRITE_TRUNCATE and the destination table is a partition of a table, specified by partition decorators. For normal tables, WRITE_TRUNCATE will always overwrite the schema. One or more of the following values are specified: * ALLOW_FIELD_ADDITION: allow adding a nullable field to the schema. * ALLOW_FIELD_RELAXATION: allow relaxing a required field in the original schema to nullable.',
  ),
  'scriptOptions?': ScriptOptionsSchema.describe('Options controlling the execution of scripts.'),
  'systemVariables?': SystemVariablesSchema.describe(
    'Output only. System variables for GoogleSQL queries. A system variable is output if the variable is settable and its value differs from the system default. "@@" prefix is not included in the name of the System variables.',
  ),
  'tableDefinitions?': type({ '[string]': ExternalDataConfigurationSchema }).describe(
    'Optional. You can specify external table definitions, which operate as ephemeral tables that can be queried. These definitions are configured using a JSON map, where the string key represents the table identifier, and the value is the corresponding external data configuration object.',
  ),
  'timePartitioning?': TimePartitioningSchema.describe(
    'Time-based partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
  ),
  'useLegacySql?': type('boolean').describe(
    "Optional. Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
  ),
  'useQueryCache?': type('boolean').describe(
    'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. Moreover, the query cache is only available when a query does not have a destination table specified. The default value is true.',
  ),
  'userDefinedFunctionResources?': type(UserDefinedFunctionResourceSchema)
    .array()
    .describe('Describes user-defined function resources used in the query.'),
  'writeDisposition?': type('string').describe(
    "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the data, removes the constraints, and uses the schema from the query result. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_EMPTY. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
  ),
}).describe('JobConfigurationQuery configures a BigQuery query job.')

export type JobConfigurationQuery = typeof JobConfigurationQuerySchema.infer

export const JobConfigurationSchema = type({
  'copy?': JobConfigurationTableCopySchema.describe('[Pick one] Copies a table.'),
  'dryRun?': type('boolean').describe(
    "Optional. If set, don't actually run this job. A valid query will return a mostly empty response with some processing statistics, while an invalid query will return the same error it would if it wasn't a dry run. Behavior of non-query jobs is undefined.",
  ),
  'extract?': JobConfigurationExtractSchema.describe('[Pick one] Configures an extract job.'),
  'jobTimeoutMs?': type('string').describe(
    'Optional. Job timeout in milliseconds. If this time limit is exceeded, BigQuery might attempt to stop the job.',
  ),
  'jobType?': type('string').describe(
    'Output only. The type of the job. Can be QUERY, LOAD, EXTRACT, COPY or UNKNOWN.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'The labels associated with this job. You can use these to organize and group your jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
  ),
  'load?': JobConfigurationLoadSchema.describe('[Pick one] Configures a load job.'),
  'query?': JobConfigurationQuerySchema.describe('[Pick one] Configures a query job.'),
})

export type JobConfiguration = typeof JobConfigurationSchema.infer

export const JobCreationReasonSchema = type({
  'code?': type(
    "'CODE_UNSPECIFIED' | 'REQUESTED' | 'LONG_RUNNING' | 'LARGE_RESULTS' | 'OTHER'",
  ).describe('Output only. Specifies the high level reason why a Job was created.'),
}).describe(
  'Reason about why a Job was created from a [`jobs.query`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/query) method when used with `JOB_CREATION_OPTIONAL` Job creation mode. For [`jobs.insert`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/insert) method calls it will always be `REQUESTED`. This feature is not yet available. Jobs will always be created.',
)

export type JobCreationReason = typeof JobCreationReasonSchema.infer

export const JobStatistics5Schema = type({
  'copiedLogicalBytes?': type('string').describe(
    'Output only. Number of logical bytes copied to the destination table.',
  ),
  'copiedRows?': type('string').describe(
    'Output only. Number of rows copied to the destination table.',
  ),
}).describe('Statistics for a copy job.')

export type JobStatistics5 = typeof JobStatistics5Schema.infer

export const QueryTimelineSampleSchema = type({
  'activeUnits?': type('string').describe(
    'Total number of active workers. This does not correspond directly to slot usage. This is the largest value observed since the last sample.',
  ),
  'completedUnits?': type('string').describe(
    'Total parallel units of work completed by this query.',
  ),
  'elapsedMs?': type('string').describe('Milliseconds elapsed since the start of query execution.'),
  'estimatedRunnableUnits?': type('string').describe(
    'Units of work that can be scheduled immediately. Providing additional slots for these units of work will accelerate the query, if no other query in the reservation needs additional slots.',
  ),
  'pendingUnits?': type('string').describe(
    'Total units of work remaining for the query. This number can be revised (increased or decreased) while the query is running.',
  ),
  'totalSlotMs?': type('string').describe('Cumulative slot-ms consumed by the query.'),
}).describe('Summary of the state of query execution at a given time.')

export type QueryTimelineSample = typeof QueryTimelineSampleSchema.infer

export const JobStatistics4Schema = type({
  'destinationUriFileCounts?': type('string[]').describe(
    "Output only. Number of files per destination URI or URI pattern specified in the extract configuration. These values will be in the same order as the URIs specified in the 'destinationUris' field.",
  ),
  'inputBytes?': type('string').describe(
    "Output only. Number of user bytes extracted into the result. This is the byte count as computed by BigQuery for billing purposes and doesn't have any relationship with the number of actual result bytes extracted in the desired format.",
  ),
  'timeline?': type(QueryTimelineSampleSchema)
    .array()
    .describe('Output only. Describes a timeline of job execution.'),
}).describe('Statistics for an extract job.')

export type JobStatistics4 = typeof JobStatistics4Schema.infer

export const JobStatistics3Schema = type({
  'badRecords?': type('string').describe(
    'Output only. The number of bad records encountered. Note that if the job has failed because of more bad records encountered than the maximum allowed in the load job configuration, then this number can be less than the total number of bad records present in the input data.',
  ),
  'inputFileBytes?': type('string').describe(
    'Output only. Number of bytes of source data in a load job.',
  ),
  'inputFiles?': type('string').describe('Output only. Number of source files in a load job.'),
  'outputBytes?': type('string').describe(
    'Output only. Size of the loaded data in bytes. Note that while a load job is in the running state, this value may change.',
  ),
  'outputRows?': type('string').describe(
    'Output only. Number of rows imported in a load job. Note that while an import job is in the running state, this value may change.',
  ),
  'timeline?': type(QueryTimelineSampleSchema)
    .array()
    .describe('Output only. Describes a timeline of job execution.'),
}).describe('Statistics for a load job.')

export type JobStatistics3 = typeof JobStatistics3Schema.infer

export const RowAccessPolicyReferenceSchema = type({
  'datasetId?': type('string').describe(
    'Required. The ID of the dataset containing this row access policy.',
  ),
  'policyId?': type('string').describe(
    'Required. The ID of the row access policy. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 256 characters.',
  ),
  'projectId?': type('string').describe(
    'Required. The ID of the project containing this row access policy.',
  ),
  'tableId?': type('string').describe(
    'Required. The ID of the table containing this row access policy.',
  ),
}).describe('Id path of a row access policy.')

export type RowAccessPolicyReference = typeof RowAccessPolicyReferenceSchema.infer

export const LoadQueryStatisticsSchema = type({
  'badRecords?': type('string').describe(
    'Output only. The number of bad records encountered while processing a LOAD query. Note that if the job has failed because of more bad records encountered than the maximum allowed in the load job configuration, then this number can be less than the total number of bad records present in the input data.',
  ),
  'bytesTransferred?': type('string').describe(
    'Output only. This field is deprecated. The number of bytes of source data copied over the network for a `LOAD` query. `transferred_bytes` has the canonical value for physical transferred bytes, which is used for BigQuery Omni billing.',
  ),
  'inputFileBytes?': type('string').describe(
    'Output only. Number of bytes of source data in a LOAD query.',
  ),
  'inputFiles?': type('string').describe('Output only. Number of source files in a LOAD query.'),
  'outputBytes?': type('string').describe(
    'Output only. Size of the loaded data in bytes. Note that while a LOAD query is in the running state, this value may change.',
  ),
  'outputRows?': type('string').describe(
    'Output only. Number of rows imported in a LOAD query. Note that while a LOAD query is in the running state, this value may change.',
  ),
}).describe('Statistics for a LOAD query.')

export type LoadQueryStatistics = typeof LoadQueryStatisticsSchema.infer

export const MaterializedViewSchema = type({
  'chosen?': type('boolean').describe(
    'Whether the materialized view is chosen for the query. A materialized view can be chosen to rewrite multiple parts of the same query. If a materialized view is chosen to rewrite any part of the query, then this field is true, even if the materialized view was not chosen to rewrite others parts.',
  ),
  'estimatedBytesSaved?': type('string').describe(
    'If present, specifies a best-effort estimation of the bytes saved by using the materialized view rather than its base tables.',
  ),
  'rejectedReason?': type(
    "'REJECTED_REASON_UNSPECIFIED' | 'NO_DATA' | 'COST' | 'BASE_TABLE_TRUNCATED' | 'BASE_TABLE_DATA_CHANGE' | 'BASE_TABLE_PARTITION_EXPIRATION_CHANGE' | 'BASE_TABLE_EXPIRED_PARTITION' | 'BASE_TABLE_INCOMPATIBLE_METADATA_CHANGE' | 'TIME_ZONE' | 'OUT_OF_TIME_TRAVEL_WINDOW' | 'BASE_TABLE_FINE_GRAINED_SECURITY_POLICY' | 'BASE_TABLE_TOO_STALE'",
  ).describe(
    'If present, specifies the reason why the materialized view was not chosen for the query.',
  ),
  'tableReference?': TableReferenceSchema.describe('The candidate materialized view.'),
}).describe('A materialized view considered for a query job.')

export type MaterializedView = typeof MaterializedViewSchema.infer

export const MaterializedViewStatisticsSchema = type({
  'materializedView?': type(MaterializedViewSchema)
    .array()
    .describe(
      'Materialized views considered for the query job. Only certain materialized views are used. For a detailed list, see the child message. If many materialized views are considered, then the list might be incomplete.',
    ),
}).describe('Statistics of materialized views considered in a query job.')

export type MaterializedViewStatistics = typeof MaterializedViewStatisticsSchema.infer

export const TableMetadataCacheUsageSchema = type({
  'explanation?': type('string').describe(
    'Free form human-readable reason metadata caching was unused for the job.',
  ),
  'tableReference?': TableReferenceSchema.describe(
    'Metadata caching eligible table referenced in the query.',
  ),
  'tableType?': type('string').describe(
    '[Table type](/bigquery/docs/reference/rest/v2/tables#Table.FIELDS.type).',
  ),
  'unusedReason?': type(
    "'UNUSED_REASON_UNSPECIFIED' | 'EXCEEDED_MAX_STALENESS' | 'METADATA_CACHING_NOT_ENABLED' | 'OTHER_REASON'",
  ).describe('Reason for not using metadata caching for the table.'),
}).describe(
  'Table level detail on the usage of metadata caching. Only set for Metadata caching eligible tables referenced in the query.',
)

export type TableMetadataCacheUsage = typeof TableMetadataCacheUsageSchema.infer

export const MetadataCacheStatisticsSchema = type({
  'tableMetadataCacheUsage?': type(TableMetadataCacheUsageSchema)
    .array()
    .describe('Set for the Metadata caching eligible tables referenced in the query.'),
}).describe('Statistics for metadata caching in BigLake tables.')

export type MetadataCacheStatistics = typeof MetadataCacheStatisticsSchema.infer

export const MlStatisticsSchema = type({
  'hparamTrials?': type(HparamTuningTrialSchema)
    .array()
    .describe(
      'Output only. Trials of a [hyperparameter tuning job](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) sorted by trial_id.',
    ),
  'iterationResults?': type(IterationResultSchema)
    .array()
    .describe(
      'Results for all completed iterations. Empty for [hyperparameter tuning jobs](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview).',
    ),
  'maxIterations?': type('string').describe(
    "Output only. Maximum number of iterations specified as max_iterations in the 'CREATE MODEL' query. The actual number of iterations may be less than this number due to early stop.",
  ),
  'modelType?': type
    .enumerated(
      'MODEL_TYPE_UNSPECIFIED',
      'LINEAR_REGRESSION',
      'LOGISTIC_REGRESSION',
      'KMEANS',
      'MATRIX_FACTORIZATION',
      'DNN_CLASSIFIER',
      'TENSORFLOW',
      'DNN_REGRESSOR',
      'XGBOOST',
      'BOOSTED_TREE_REGRESSOR',
      'BOOSTED_TREE_CLASSIFIER',
      'ARIMA',
      'AUTOML_REGRESSOR',
      'AUTOML_CLASSIFIER',
      'PCA',
      'DNN_LINEAR_COMBINED_CLASSIFIER',
      'DNN_LINEAR_COMBINED_REGRESSOR',
      'AUTOENCODER',
      'ARIMA_PLUS',
      'ARIMA_PLUS_XREG',
      'RANDOM_FOREST_REGRESSOR',
      'RANDOM_FOREST_CLASSIFIER',
      'TENSORFLOW_LITE',
      'ONNX',
    )
    .describe('Output only. The type of the model that is being trained.'),
  'trainingType?': type(
    "'TRAINING_TYPE_UNSPECIFIED' | 'SINGLE_TRAINING' | 'HPARAM_TUNING'",
  ).describe('Output only. Training type of the job.'),
}).describe('Job statistics specific to a BigQuery ML training job.')

export type MlStatistics = typeof MlStatisticsSchema.infer

export const StagePerformanceChangeInsightSchema = type({
  'inputDataChange?': InputDataChangeSchema.describe(
    'Output only. Input data change insight of the query stage.',
  ),
  'stageId?': type('string').describe('Output only. The stage id that the insight mapped to.'),
}).describe('Performance insights compared to the previous executions for a specific stage.')

export type StagePerformanceChangeInsight = typeof StagePerformanceChangeInsightSchema.infer

export const StagePerformanceStandaloneInsightSchema = type({
  'biEngineReasons?': type(BiEngineReasonSchema)
    .array()
    .describe(
      'Output only. If present, the stage had the following reasons for being disqualified from BI Engine execution.',
    ),
  'highCardinalityJoins?': type(HighCardinalityJoinSchema)
    .array()
    .describe('Output only. High cardinality joins in the stage.'),
  'insufficientShuffleQuota?': type('boolean').describe(
    'Output only. True if the stage has insufficient shuffle quota.',
  ),
  'slotContention?': type('boolean').describe(
    'Output only. True if the stage has a slot contention issue.',
  ),
  'stageId?': type('string').describe('Output only. The stage id that the insight mapped to.'),
}).describe('Standalone performance insights for a specific stage.')

export type StagePerformanceStandaloneInsight = typeof StagePerformanceStandaloneInsightSchema.infer

export const PerformanceInsightsSchema = type({
  'avgPreviousExecutionMs?': type('string').describe(
    'Output only. Average execution ms of previous runs. Indicates the job ran slow compared to previous executions. To find previous executions, use INFORMATION_SCHEMA tables and filter jobs with same query hash.',
  ),
  'stagePerformanceChangeInsights?': type(StagePerformanceChangeInsightSchema)
    .array()
    .describe(
      'Output only. Query stage performance insights compared to previous runs, for diagnosing performance regression.',
    ),
  'stagePerformanceStandaloneInsights?': type(StagePerformanceStandaloneInsightSchema)
    .array()
    .describe(
      'Output only. Standalone query stage performance insights, for exploring potential improvements.',
    ),
}).describe('Performance insights for the job.')

export type PerformanceInsights = typeof PerformanceInsightsSchema.infer

export const QueryInfoSchema = type({
  'optimizationDetails?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('Output only. Information about query optimizations.'),
}).describe('Query optimization information for a QUERY job.')

export type QueryInfo = typeof QueryInfoSchema.infer

export const SearchStatisticsSchema = type({
  'indexUnusedReasons?': type(IndexUnusedReasonSchema)
    .array()
    .describe(
      'When `indexUsageMode` is `UNUSED` or `PARTIALLY_USED`, this field explains why indexes were not used in all or part of the search query. If `indexUsageMode` is `FULLY_USED`, this field is not populated.',
    ),
  'indexUsageMode?': type(
    "'INDEX_USAGE_MODE_UNSPECIFIED' | 'UNUSED' | 'PARTIALLY_USED' | 'FULLY_USED'",
  ).describe('Specifies the index usage mode for the query.'),
}).describe('Statistics for a search query. Populated as part of JobStatistics2.')

export type SearchStatistics = typeof SearchStatisticsSchema.infer

export const SparkLoggingInfoSchema = type({
  'projectId?': type('string').describe(
    'Output only. Project ID where the Spark logs were written.',
  ),
  'resourceType?': type('string').describe('Output only. Resource type used for logging.'),
}).describe('Spark job logs can be filtered by these fields in Cloud Logging.')

export type SparkLoggingInfo = typeof SparkLoggingInfoSchema.infer

export const SparkStatisticsSchema = type({
  'endpoints?': type({ '[string]': 'string' }).describe(
    'Output only. Endpoints returned from Dataproc. Key list: - history_server_endpoint: A link to Spark job UI.',
  ),
  'gcsStagingBucket?': type('string').describe(
    'Output only. The Google Cloud Storage bucket that is used as the default filesystem by the Spark application. This fields is only filled when the Spark procedure uses the INVOKER security mode. It is inferred from the system variable @@spark_proc_properties.staging_bucket if it is provided. Otherwise, BigQuery creates a default staging bucket for the job and returns the bucket name in this field. Example: * `gs://[bucket_name]`',
  ),
  'kmsKeyName?': type('string').describe(
    "Output only. The Cloud KMS encryption key that is used to protect the resources created by the Spark job. If the Spark procedure uses DEFINER security mode, the Cloud KMS key is inferred from the Spark connection associated with the procedure if it is provided. Otherwise the key is inferred from the default key of the Spark connection's project if the CMEK organization policy is enforced. If the Spark procedure uses INVOKER security mode, the Cloud KMS encryption key is inferred from the system variable @@spark_proc_properties.kms_key_name if it is provided. Otherwise, the key is inferred fromt he default key of the BigQuery job's project if the CMEK organization policy is enforced. Example: * `projects/[kms_project_id]/locations/[region]/keyRings/[key_region]/cryptoKeys/[key]`",
  ),
  'loggingInfo?': SparkLoggingInfoSchema.describe(
    'Output only. Logging info is used to generate a link to Cloud Logging.',
  ),
  'sparkJobId?': type('string').describe(
    'Output only. Spark job ID if a Spark job is created successfully.',
  ),
  'sparkJobLocation?': type('string').describe(
    'Output only. Location where the Spark job is executed. A location is selected by BigQueury for jobs configured to run in a multi-region.',
  ),
}).describe('Statistics for a BigSpark query. Populated as part of JobStatistics2')

export type SparkStatistics = typeof SparkStatisticsSchema.infer

export const VectorSearchStatisticsSchema = type({
  'indexUnusedReasons?': type(IndexUnusedReasonSchema)
    .array()
    .describe(
      'When `indexUsageMode` is `UNUSED` or `PARTIALLY_USED`, this field explains why indexes were not used in all or part of the vector search query. If `indexUsageMode` is `FULLY_USED`, this field is not populated.',
    ),
  'indexUsageMode?': type(
    "'INDEX_USAGE_MODE_UNSPECIFIED' | 'UNUSED' | 'PARTIALLY_USED' | 'FULLY_USED'",
  ).describe('Specifies the index usage mode for the query.'),
}).describe('Statistics for a vector search query. Populated as part of JobStatistics2.')

export type VectorSearchStatistics = typeof VectorSearchStatisticsSchema.infer

export const JobStatistics2Schema = type({
  'biEngineStatistics?': BiEngineStatisticsSchema.describe(
    'Output only. BI Engine specific Statistics.',
  ),
  'billingTier?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Billing tier for the job. This is a BigQuery-specific concept which is not related to the Google Cloud notion of "free tier". The value here is a measure of the query\'s resource consumption relative to the amount of data scanned. For on-demand queries, the limit is 100, and all queries within this limit are billed at the standard on-demand rates. On-demand queries that exceed this limit will fail with a billingTierLimitExceeded error.',
  ),
  'cacheHit?': type('boolean').describe(
    'Output only. Whether the query result was fetched from the query cache.',
  ),
  'dclTargetDataset?': DatasetReferenceSchema.describe(
    'Output only. Referenced dataset for DCL statement.',
  ),
  'dclTargetTable?': TableReferenceSchema.describe(
    'Output only. Referenced table for DCL statement.',
  ),
  'dclTargetView?': TableReferenceSchema.describe(
    'Output only. Referenced view for DCL statement.',
  ),
  'ddlAffectedRowAccessPolicyCount?': type('string').describe(
    'Output only. The number of row access policies affected by a DDL statement. Present only for DROP ALL ROW ACCESS POLICIES queries.',
  ),
  'ddlDestinationTable?': TableReferenceSchema.describe(
    'Output only. The table after rename. Present only for ALTER TABLE RENAME TO query.',
  ),
  'ddlOperationPerformed?': type('string').describe(
    'Output only. The DDL operation performed, possibly dependent on the pre-existence of the DDL target.',
  ),
  'ddlTargetDataset?': DatasetReferenceSchema.describe(
    'Output only. The DDL target dataset. Present only for CREATE/ALTER/DROP SCHEMA(dataset) queries.',
  ),
  'ddlTargetRoutine?': RoutineReferenceSchema.describe(
    'Output only. [Beta] The DDL target routine. Present only for CREATE/DROP FUNCTION/PROCEDURE queries.',
  ),
  'ddlTargetRowAccessPolicy?': RowAccessPolicyReferenceSchema.describe(
    'Output only. The DDL target row access policy. Present only for CREATE/DROP ROW ACCESS POLICY queries.',
  ),
  'ddlTargetTable?': TableReferenceSchema.describe(
    'Output only. The DDL target table. Present only for CREATE/DROP TABLE/VIEW and DROP ALL ROW ACCESS POLICIES queries.',
  ),
  'dmlStats?': DmlStatisticsSchema.describe(
    'Output only. Detailed statistics for DML statements INSERT, UPDATE, DELETE, MERGE or TRUNCATE.',
  ),
  'estimatedBytesProcessed?': type('string').describe(
    'Output only. The original estimate of bytes processed for the job.',
  ),
  'exportDataStatistics?': ExportDataStatisticsSchema.describe(
    'Output only. Stats for EXPORT DATA statement.',
  ),
  'externalServiceCosts?': type(ExternalServiceCostSchema)
    .array()
    .describe(
      'Output only. Job cost breakdown as bigquery internal cost and external service costs.',
    ),
  'loadQueryStatistics?': LoadQueryStatisticsSchema.describe(
    'Output only. Statistics for a LOAD query.',
  ),
  'materializedViewStatistics?': MaterializedViewStatisticsSchema.describe(
    'Output only. Statistics of materialized views of a query job.',
  ),
  'metadataCacheStatistics?': MetadataCacheStatisticsSchema.describe(
    'Output only. Statistics of metadata cache usage in a query for BigLake tables.',
  ),
  'mlStatistics?': MlStatisticsSchema.describe(
    'Output only. Statistics of a BigQuery ML training job.',
  ),
  'modelTraining?': BigQueryModelTrainingSchema.describe('Deprecated.'),
  'modelTrainingCurrentIteration?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Deprecated.'),
  'modelTrainingExpectedTotalIteration?': type('string').describe('Deprecated.'),
  'numDmlAffectedRows?': type('string').describe(
    'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
  ),
  'performanceInsights?': PerformanceInsightsSchema.describe('Output only. Performance insights.'),
  'queryInfo?': QueryInfoSchema.describe(
    'Output only. Query optimization information for a QUERY job.',
  ),
  'queryPlan?': type(ExplainQueryStageSchema)
    .array()
    .describe('Output only. Describes execution plan for the query.'),
  'referencedRoutines?': type(RoutineReferenceSchema)
    .array()
    .describe('Output only. Referenced routines for the job.'),
  'referencedTables?': type(TableReferenceSchema)
    .array()
    .describe(
      'Output only. Referenced tables for the job. Queries that reference more than 50 tables will not have a complete list.',
    ),
  'reservationUsage?': type(
    type({
      'name?': type('string').describe(
        'Reservation name or "unreserved" for on-demand resources usage.',
      ),
      'slotMs?': type('string').describe(
        'Total slot milliseconds used by the reservation for a particular job.',
      ),
    }).describe('Job resource usage breakdown by reservation.'),
  )
    .array()
    .describe(
      'Output only. Job resource usage breakdown by reservation. This field reported misleading information and will no longer be populated.',
    ),
  'schema?': TableSchemaSchema.describe(
    'Output only. The schema of the results. Present only for successful dry run of non-legacy SQL queries.',
  ),
  'searchStatistics?': SearchStatisticsSchema.describe(
    'Output only. Search query specific statistics.',
  ),
  'sparkStatistics?': SparkStatisticsSchema.describe(
    'Output only. Statistics of a Spark procedure job.',
  ),
  'statementType?': type('string').describe(
    'Output only. The type of query statement, if valid. Possible values: * `SELECT`: [`SELECT`](/bigquery/docs/reference/standard-sql/query-syntax#select_list) statement. * `ASSERT`: [`ASSERT`](/bigquery/docs/reference/standard-sql/debugging-statements#assert) statement. * `INSERT`: [`INSERT`](/bigquery/docs/reference/standard-sql/dml-syntax#insert_statement) statement. * `UPDATE`: [`UPDATE`](/bigquery/docs/reference/standard-sql/query-syntax#update_statement) statement. * `DELETE`: [`DELETE`](/bigquery/docs/reference/standard-sql/data-manipulation-language) statement. * `MERGE`: [`MERGE`](/bigquery/docs/reference/standard-sql/data-manipulation-language) statement. * `CREATE_TABLE`: [`CREATE TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_table_statement) statement, without `AS SELECT`. * `CREATE_TABLE_AS_SELECT`: [`CREATE TABLE AS SELECT`](/bigquery/docs/reference/standard-sql/data-definition-language#query_statement) statement. * `CREATE_VIEW`: [`CREATE VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#create_view_statement) statement. * `CREATE_MODEL`: [`CREATE MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-create#create_model_statement) statement. * `CREATE_MATERIALIZED_VIEW`: [`CREATE MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#create_materialized_view_statement) statement. * `CREATE_FUNCTION`: [`CREATE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#create_function_statement) statement. * `CREATE_TABLE_FUNCTION`: [`CREATE TABLE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#create_table_function_statement) statement. * `CREATE_PROCEDURE`: [`CREATE PROCEDURE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_procedure) statement. * `CREATE_ROW_ACCESS_POLICY`: [`CREATE ROW ACCESS POLICY`](/bigquery/docs/reference/standard-sql/data-definition-language#create_row_access_policy_statement) statement. * `CREATE_SCHEMA`: [`CREATE SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#create_schema_statement) statement. * `CREATE_SNAPSHOT_TABLE`: [`CREATE SNAPSHOT TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_snapshot_table_statement) statement. * `CREATE_SEARCH_INDEX`: [`CREATE SEARCH INDEX`](/bigquery/docs/reference/standard-sql/data-definition-language#create_search_index_statement) statement. * `DROP_TABLE`: [`DROP TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_table_statement) statement. * `DROP_EXTERNAL_TABLE`: [`DROP EXTERNAL TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_external_table_statement) statement. * `DROP_VIEW`: [`DROP VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_view_statement) statement. * `DROP_MODEL`: [`DROP MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-drop-model) statement. * `DROP_MATERIALIZED_VIEW`: [`DROP MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_materialized_view_statement) statement. * `DROP_FUNCTION` : [`DROP FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_function_statement) statement. * `DROP_TABLE_FUNCTION` : [`DROP TABLE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_table_function) statement. * `DROP_PROCEDURE`: [`DROP PROCEDURE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_procedure_statement) statement. * `DROP_SEARCH_INDEX`: [`DROP SEARCH INDEX`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_search_index) statement. * `DROP_SCHEMA`: [`DROP SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_schema_statement) statement. * `DROP_SNAPSHOT_TABLE`: [`DROP SNAPSHOT TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_snapshot_table_statement) statement. * `DROP_ROW_ACCESS_POLICY`: [`DROP [ALL] ROW ACCESS POLICY|POLICIES`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_row_access_policy_statement) statement. * `ALTER_TABLE`: [`ALTER TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_table_set_options_statement) statement. * `ALTER_VIEW`: [`ALTER VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_view_set_options_statement) statement. * `ALTER_MATERIALIZED_VIEW`: [`ALTER MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_materialized_view_set_options_statement) statement. * `ALTER_SCHEMA`: [`ALTER SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#aalter_schema_set_options_statement) statement. * `SCRIPT`: [`SCRIPT`](/bigquery/docs/reference/standard-sql/procedural-language). * `TRUNCATE_TABLE`: [`TRUNCATE TABLE`](/bigquery/docs/reference/standard-sql/dml-syntax#truncate_table_statement) statement. * `CREATE_EXTERNAL_TABLE`: [`CREATE EXTERNAL TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_external_table_statement) statement. * `EXPORT_DATA`: [`EXPORT DATA`](/bigquery/docs/reference/standard-sql/other-statements#export_data_statement) statement. * `EXPORT_MODEL`: [`EXPORT MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-export-model) statement. * `LOAD_DATA`: [`LOAD DATA`](/bigquery/docs/reference/standard-sql/other-statements#load_data_statement) statement. * `CALL`: [`CALL`](/bigquery/docs/reference/standard-sql/procedural-language#call) statement.',
  ),
  'timeline?': type(QueryTimelineSampleSchema)
    .array()
    .describe('Output only. Describes a timeline of job execution.'),
  'totalBytesBilled?': type('string').describe(
    'Output only. If the project is configured to use on-demand pricing, then this field contains the total bytes billed for the job. If the project is configured to use flat-rate pricing, then you are not billed for bytes and this field is informational only.',
  ),
  'totalBytesProcessed?': type('string').describe(
    'Output only. Total bytes processed for the job.',
  ),
  'totalBytesProcessedAccuracy?': type('string').describe(
    'Output only. For dry-run jobs, totalBytesProcessed is an estimate and this field specifies the accuracy of the estimate. Possible values can be: UNKNOWN: accuracy of the estimate is unknown. PRECISE: estimate is precise. LOWER_BOUND: estimate is lower bound of what the query would cost. UPPER_BOUND: estimate is upper bound of what the query would cost.',
  ),
  'totalPartitionsProcessed?': type('string').describe(
    'Output only. Total number of partitions processed from all partitioned tables referenced in the job.',
  ),
  'totalSlotMs?': type('string').describe('Output only. Slot-milliseconds for the job.'),
  'transferredBytes?': type('string').describe(
    'Output only. Total bytes transferred for cross-cloud queries such as Cross Cloud Transfer and CREATE TABLE AS SELECT (CTAS).',
  ),
  'undeclaredQueryParameters?': type(QueryParameterSchema)
    .array()
    .describe(
      'Output only. GoogleSQL only: list of undeclared query parameters detected during a dry run validation.',
    ),
  'vectorSearchStatistics?': VectorSearchStatisticsSchema.describe(
    'Output only. Vector Search query specific statistics.',
  ),
}).describe('Statistics for a query job.')

export type JobStatistics2 = typeof JobStatistics2Schema.infer

export const RowLevelSecurityStatisticsSchema = type({
  'rowLevelSecurityApplied?': type('boolean').describe(
    'Whether any accessed data was protected by row access policies.',
  ),
}).describe('Statistics for row-level security.')

export type RowLevelSecurityStatistics = typeof RowLevelSecurityStatisticsSchema.infer

export const ScriptStackFrameSchema = type({
  'endColumn?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. One-based end column.',
  ),
  'endLine?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. One-based end line.',
  ),
  'procedureId?': type('string').describe(
    'Output only. Name of the active procedure, empty if in a top-level script.',
  ),
  'startColumn?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. One-based start column.',
  ),
  'startLine?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. One-based start line.',
  ),
  'text?': type('string').describe('Output only. Text of the current statement/expression.'),
}).describe(
  'Represents the location of the statement/expression being evaluated. Line and column numbers are defined as follows: - Line and column numbers start with one. That is, line 1 column 1 denotes the start of the script. - When inside a stored procedure, all line/column numbers are relative to the procedure body, not the script in which the procedure was defined. - Start/end positions exclude leading/trailing comments and whitespace. The end position always ends with a ";", when present. - Multi-byte Unicode characters are treated as just one column. - If the original script (or procedure definition) contains TAB characters, a tab "snaps" the indentation forward to the nearest multiple of 8 characters, plus 1. For example, a TAB on column 1, 2, 3, 4, 5, 6 , or 8 will advance the next character to column 9. A TAB on column 9, 10, 11, 12, 13, 14, 15, or 16 will advance the next character to column 17.',
)

export type ScriptStackFrame = typeof ScriptStackFrameSchema.infer

export const ScriptStatisticsSchema = type({
  'evaluationKind?': type("'EVALUATION_KIND_UNSPECIFIED' | 'STATEMENT' | 'EXPRESSION'").describe(
    'Whether this child job was a statement or expression.',
  ),
  'stackFrames?': type(ScriptStackFrameSchema)
    .array()
    .describe(
      'Stack trace showing the line/column/procedure name of each frame on the stack at the point where the current evaluation happened. The leaf frame is first, the primary script is last. Never empty.',
    ),
}).describe('Job statistics specific to the child job of a script.')

export type ScriptStatistics = typeof ScriptStatisticsSchema.infer

export const SessionInfoSchema = type({
  'sessionId?': type('string').describe('Output only. The id of the session.'),
}).describe('[Preview] Information related to sessions.')

export type SessionInfo = typeof SessionInfoSchema.infer

export const TransactionInfoSchema = type({
  'transactionId?': type('string').describe('Output only. [Alpha] Id of the transaction.'),
}).describe('[Alpha] Information of a multi-statement transaction.')

export type TransactionInfo = typeof TransactionInfoSchema.infer

export const JobStatisticsSchema = type({
  'completionRatio?': type('number').describe(
    'Output only. [TrustedTester] Job progress (0.0 -> 1.0) for LOAD and EXTRACT jobs.',
  ),
  'copy?': JobStatistics5Schema.describe('Output only. Statistics for a copy job.'),
  'creationTime?': type('string').describe(
    'Output only. Creation time of this job, in milliseconds since the epoch. This field will be present on all jobs.',
  ),
  'dataMaskingStatistics?': DataMaskingStatisticsSchema.describe(
    'Output only. Statistics for data-masking. Present only for query and extract jobs.',
  ),
  'endTime?': type('string').describe(
    'Output only. End time of this job, in milliseconds since the epoch. This field will be present whenever a job is in the DONE state.',
  ),
  'extract?': JobStatistics4Schema.describe('Output only. Statistics for an extract job.'),
  'finalExecutionDurationMs?': type('string').describe(
    'Output only. The duration in milliseconds of the execution of the final attempt of this job, as BigQuery may internally re-attempt to execute the job.',
  ),
  'load?': JobStatistics3Schema.describe('Output only. Statistics for a load job.'),
  'numChildJobs?': type('string').describe('Output only. Number of child jobs executed.'),
  'parentJobId?': type('string').describe(
    'Output only. If this is a child job, specifies the job ID of the parent.',
  ),
  'query?': JobStatistics2Schema.describe('Output only. Statistics for a query job.'),
  'quotaDeferments?': type('string[]').describe(
    "Output only. Quotas which delayed this job's start time.",
  ),
  'reservationUsage?': type(
    type({
      'name?': type('string').describe(
        'Reservation name or "unreserved" for on-demand resources usage.',
      ),
      'slotMs?': type('string').describe(
        'Total slot milliseconds used by the reservation for a particular job.',
      ),
    }).describe('Job resource usage breakdown by reservation.'),
  )
    .array()
    .describe(
      'Output only. Job resource usage breakdown by reservation. This field reported misleading information and will no longer be populated.',
    ),
  'reservation_id?': type('string').describe(
    'Output only. Name of the primary reservation assigned to this job. Note that this could be different than reservations reported in the reservation usage field if parent reservations were used to execute this job.',
  ),
  'rowLevelSecurityStatistics?': RowLevelSecurityStatisticsSchema.describe(
    'Output only. Statistics for row-level security. Present only for query and extract jobs.',
  ),
  'scriptStatistics?': ScriptStatisticsSchema.describe(
    'Output only. If this a child job of a script, specifies information about the context of this job within the script.',
  ),
  'sessionInfo?': SessionInfoSchema.describe(
    'Output only. Information of the session if this job is part of one.',
  ),
  'startTime?': type('string').describe(
    'Output only. Start time of this job, in milliseconds since the epoch. This field will be present when the job transitions from the PENDING state to either RUNNING or DONE.',
  ),
  'totalBytesProcessed?': type('string').describe(
    'Output only. Total bytes processed for the job.',
  ),
  'totalSlotMs?': type('string').describe('Output only. Slot-milliseconds for the job.'),
  'transactionInfo?': TransactionInfoSchema.describe(
    'Output only. [Alpha] Information of the multi-statement transaction if this job is part of one. This property is only expected on a child job or a job that is in a session. A script parent job is not part of the transaction started in the script.',
  ),
}).describe('Statistics for a single job execution.')

export type JobStatistics = typeof JobStatisticsSchema.infer

export const JobStatusSchema = type({
  'errorResult?': ErrorProtoSchema.describe(
    'Output only. Final error result of the job. If present, indicates that the job has completed and was unsuccessful.',
  ),
  'errors?': type(ErrorProtoSchema)
    .array()
    .describe(
      'Output only. The first errors encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has not completed or was unsuccessful.',
    ),
  'state?': type('string').describe(
    "Output only. Running state of the job. Valid states include 'PENDING', 'RUNNING', and 'DONE'.",
  ),
})

export type JobStatus = typeof JobStatusSchema.infer

export const JobSchema = type({
  'configuration?': JobConfigurationSchema.describe('Required. Describes the job configuration.'),
  'etag?': type('string').describe('Output only. A hash of this resource.'),
  'id?': type('string').describe('Output only. Opaque ID field of the job.'),
  'jobCreationReason?': JobCreationReasonSchema.describe(
    'Output only. If set, it provides the reason why a Job was created. If not set, it should be treated as the default: REQUESTED. This feature is not yet available. Jobs will always be created.',
  ),
  'jobReference?': JobReferenceSchema.describe(
    'Optional. Reference describing the unique-per-user name of the job.',
  ),
  'kind?': type('string').describe('Output only. The type of the resource.'),
  'principal_subject?': type('string').describe(
    'Output only. [Full-projection-only] String representation of identity of requesting party. Populated for both first- and third-party identities. Only present for APIs that support third-party identities.',
  ),
  'selfLink?': type('string').describe(
    'Output only. A URL that can be used to access the resource again.',
  ),
  'statistics?': JobStatisticsSchema.describe(
    'Output only. Information about the job, including starting time and ending time of the job.',
  ),
  'status?': JobStatusSchema.describe(
    'Output only. The status of this job. Examine this value when polling an asynchronous job to see if the job is complete.',
  ),
  'user_email?': type('string').describe('Output only. Email address of the user who ran the job.'),
})

export type Job = typeof JobSchema.infer

export const JobCancelResponseSchema = type({
  'job?': JobSchema.describe('The final state of the job.'),
  'kind?': type('string').describe('The resource type of the response.'),
}).describe('Describes format of a jobs cancellation response.')

export type JobCancelResponse = typeof JobCancelResponseSchema.infer

export const JobListSchema = type({
  'etag?': type('string').describe('A hash of this page of results.'),
  'jobs?': type(
    type({
      'configuration?': JobConfigurationSchema.describe(
        'Required. Describes the job configuration.',
      ),
      'errorResult?': ErrorProtoSchema.describe(
        'A result object that will be present only if the job has failed.',
      ),
      'id?': type('string').describe('Unique opaque ID of the job.'),
      'jobReference?': JobReferenceSchema.describe('Unique opaque ID of the job.'),
      'kind?': type('string').describe('The resource type.'),
      'principal_subject?': type('string').describe(
        '[Full-projection-only] String representation of identity of requesting party. Populated for both first- and third-party identities. Only present for APIs that support third-party identities.',
      ),
      'state?': type('string').describe(
        'Running state of the job. When the state is DONE, errorResult can be checked to determine whether the job succeeded or failed.',
      ),
      'statistics?': JobStatisticsSchema.describe(
        'Output only. Information about the job, including starting time and ending time of the job.',
      ),
      'status?': JobStatusSchema.describe(
        '[Full-projection-only] Describes the status of this job.',
      ),
      'user_email?': type('string').describe(
        '[Full-projection-only] Email address of the user who ran the job.',
      ),
    }).describe(
      'ListFormatJob is a partial projection of job information returned as part of a jobs.list response.',
    ),
  )
    .array()
    .describe('List of jobs that were requested.'),
  'kind?': type('string').describe('The resource type of the response.'),
  'nextPageToken?': type('string').describe('A token to request the next page of results.'),
  'unreachable?': type('string[]').describe(
    'A list of skipped locations that were unreachable. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations. Example: "europe-west5"',
  ),
}).describe('JobList is the response format for a jobs.list call.')

export type JobList = typeof JobListSchema.infer

export const JsonValueSchema = type('unknown')

export type JsonValue = typeof JsonValueSchema.infer

export const JsonObjectSchema = type({ '[string]': JsonValueSchema }).describe(
  'Represents a single JSON object.',
)

export type JsonObject = typeof JsonObjectSchema.infer

export const RemoteModelInfoSchema = type({
  'connection?': type('string').describe(
    'Output only. Fully qualified name of the user-provided connection object of the remote model. Format: ```"projects/{project_id}/locations/{location_id}/connections/{connection_id}"```',
  ),
  'endpoint?': type('string').describe('Output only. The endpoint for remote model.'),
  'maxBatchingRows?': type('string').describe(
    'Output only. Max number of rows in each batch sent to the remote service. If unset, the number of rows in each batch is set dynamically.',
  ),
  'remoteModelVersion?': type('string').describe('Output only. The model version for LLM.'),
  'remoteServiceType?': type(
    "'REMOTE_SERVICE_TYPE_UNSPECIFIED' | 'CLOUD_AI_TRANSLATE_V3' | 'CLOUD_AI_VISION_V1' | 'CLOUD_AI_NATURAL_LANGUAGE_V1' | 'CLOUD_AI_SPEECH_TO_TEXT_V2'",
  ).describe('Output only. The remote service type for remote model.'),
  'speechRecognizer?': type('string').describe(
    'Output only. The name of the speech recognizer to use for speech recognition. The expected format is `projects/{project}/locations/{location}/recognizers/{recognizer}`. Customers can specify this field at model creation. If not specified, a default recognizer `projects/{model project}/locations/global/recognizers/_` will be used. See more details at [recognizers](https://cloud.google.com/speech-to-text/v2/docs/reference/rest/v2/projects.locations.recognizers)',
  ),
}).describe('Remote Model Info')

export type RemoteModelInfo = typeof RemoteModelInfoSchema.infer

export const TrainingRunSchema = type({
  'classLevelGlobalExplanations?': type(GlobalExplanationSchema)
    .array()
    .describe(
      'Output only. Global explanation contains the explanation of top features on the class level. Applies to classification models only.',
    ),
  'dataSplitResult?': DataSplitResultSchema.describe(
    'Output only. Data split result of the training run. Only set when the input data is actually split.',
  ),
  'evaluationMetrics?': EvaluationMetricsSchema.describe(
    'Output only. The evaluation metrics over training/eval data that were computed at the end of training.',
  ),
  'modelLevelGlobalExplanation?': GlobalExplanationSchema.describe(
    'Output only. Global explanation contains the explanation of top features on the model level. Applies to both regression and classification models.',
  ),
  'results?': type(IterationResultSchema)
    .array()
    .describe('Output only. Output of each iteration run, results.size() <= max_iterations.'),
  'startTime?': type('string').describe('Output only. The start time of this training run.'),
  'trainingOptions?': TrainingOptionsSchema.describe(
    'Output only. Options that were used for this training run, includes user specified and default options that were used.',
  ),
  'trainingStartTime?': type('string').describe(
    'Output only. The start time of this training run, in milliseconds since epoch.',
  ),
  'vertexAiModelId?': type('string').describe(
    'The model id in the [Vertex AI Model Registry](https://cloud.google.com/vertex-ai/docs/model-registry/introduction) for this training run.',
  ),
  'vertexAiModelVersion?': type('string').describe(
    'Output only. The model version in the [Vertex AI Model Registry](https://cloud.google.com/vertex-ai/docs/model-registry/introduction) for this training run.',
  ),
}).describe('Information about a single training query run for the model.')

export type TrainingRun = typeof TrainingRunSchema.infer

export const TransformColumnSchema = type({
  'name?': type('string').describe('Output only. Name of the column.'),
  'transformSql?': type('string').describe(
    'Output only. The SQL expression used in the column transform.',
  ),
  'type?': StandardSqlDataTypeSchema.describe(
    'Output only. Data type of the column after the transform.',
  ),
}).describe('Information about a single transform column.')

export type TransformColumn = typeof TransformColumnSchema.infer

export const ModelSchema = type({
  'bestTrialId?': type('string').describe('The best trial_id across all training runs.'),
  'creationTime?': type('string').describe(
    'Output only. The time when this model was created, in millisecs since the epoch.',
  ),
  'defaultTrialId?': type('string').describe(
    'Output only. The default trial_id to use in TVFs when the trial_id is not passed in. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the best trial ID. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the smallest trial ID among all Pareto optimal trials.',
  ),
  'description?': type('string').describe('Optional. A user-friendly description of this model.'),
  'encryptionConfiguration?': EncryptionConfigurationSchema.describe(
    'Custom encryption configuration (e.g., Cloud KMS keys). This shows the encryption configuration of the model data while stored in BigQuery storage. This field can be used with PatchModel to update encryption key for an already encrypted model.',
  ),
  'etag?': type('string').describe('Output only. A hash of this resource.'),
  'expirationTime?': type('string').describe(
    'Optional. The time when this model expires, in milliseconds since the epoch. If not present, the model will persist indefinitely. Expired models will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created models.',
  ),
  'featureColumns?': type(StandardSqlFieldSchema)
    .array()
    .describe(
      'Output only. Input feature columns for the model inference. If the model is trained with TRANSFORM clause, these are the input of the TRANSFORM clause.',
    ),
  'friendlyName?': type('string').describe('Optional. A descriptive name for this model.'),
  'hparamSearchSpaces?': HparamSearchSpacesSchema.describe(
    'Output only. All hyperparameter search spaces in this model.',
  ),
  'hparamTrials?': type(HparamTuningTrialSchema)
    .array()
    .describe(
      'Output only. Trials of a [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) model sorted by trial_id.',
    ),
  'labelColumns?': type(StandardSqlFieldSchema)
    .array()
    .describe(
      'Output only. Label columns that were used to train this model. The output of the model will have a "predicted_" prefix to these columns.',
    ),
  'labels?': type({ '[string]': 'string' }).describe(
    'The labels associated with this model. You can use these to organize and group your models. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
  ),
  'lastModifiedTime?': type('string').describe(
    'Output only. The time when this model was last modified, in millisecs since the epoch.',
  ),
  'location?': type('string').describe(
    'Output only. The geographic location where the model resides. This value is inherited from the dataset.',
  ),
  'modelReference?': ModelReferenceSchema.describe('Required. Unique identifier for this model.'),
  'modelType?': type
    .enumerated(
      'MODEL_TYPE_UNSPECIFIED',
      'LINEAR_REGRESSION',
      'LOGISTIC_REGRESSION',
      'KMEANS',
      'MATRIX_FACTORIZATION',
      'DNN_CLASSIFIER',
      'TENSORFLOW',
      'DNN_REGRESSOR',
      'XGBOOST',
      'BOOSTED_TREE_REGRESSOR',
      'BOOSTED_TREE_CLASSIFIER',
      'ARIMA',
      'AUTOML_REGRESSOR',
      'AUTOML_CLASSIFIER',
      'PCA',
      'DNN_LINEAR_COMBINED_CLASSIFIER',
      'DNN_LINEAR_COMBINED_REGRESSOR',
      'AUTOENCODER',
      'ARIMA_PLUS',
      'ARIMA_PLUS_XREG',
      'RANDOM_FOREST_REGRESSOR',
      'RANDOM_FOREST_CLASSIFIER',
      'TENSORFLOW_LITE',
      'ONNX',
    )
    .describe('Output only. Type of the model resource.'),
  'optimalTrialIds?': type('string[]').describe(
    'Output only. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it only contains the best trial. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it contains all Pareto optimal trials sorted by trial_id.',
  ),
  'remoteModelInfo?': RemoteModelInfoSchema.describe('Output only. Remote model info'),
  'trainingRuns?': type(TrainingRunSchema)
    .array()
    .describe('Information for all training runs in increasing order of start_time.'),
  'transformColumns?': type(TransformColumnSchema)
    .array()
    .describe(
      'Output only. This field will be populated if a TRANSFORM clause was used to train a model. TRANSFORM clause (if used) takes feature_columns as input and outputs transform_columns. transform_columns then are used to train the model.',
    ),
})

export type Model = typeof ModelSchema.infer

export const ListModelsResponseSchema = type({
  'models?': type(ModelSchema)
    .array()
    .describe(
      'Models in the requested dataset. Only the following fields are populated: model_reference, model_type, creation_time, last_modified_time and labels.',
    ),
  'nextPageToken?': type('string').describe('A token to request the next page of results.'),
}).describe('Response format for a single page when listing BigQuery ML models.')

export type ListModelsResponse = typeof ListModelsResponseSchema.infer

export const RemoteFunctionOptionsSchema = type({
  'connection?': type('string').describe(
    'Fully qualified name of the user-provided connection object which holds the authentication information to send requests to the remote service. Format: ```"projects/{projectId}/locations/{locationId}/connections/{connectionId}"```',
  ),
  'endpoint?': type('string').describe(
    'Endpoint of the user-provided remote service, e.g. ```https://us-east1-my_gcf_project.cloudfunctions.net/remote_add```',
  ),
  'maxBatchingRows?': type('string').describe(
    'Max number of rows in each batch sent to the remote service. If absent or if 0, BigQuery dynamically decides the number of rows in a batch.',
  ),
  'userDefinedContext?': type({ '[string]': 'string' }).describe(
    'User-defined context as a set of key/value pairs, which will be sent as function invocation context together with batched arguments in the requests to the remote service. The total number of bytes of keys and values must be less than 8KB.',
  ),
}).describe('Options for a remote user-defined function.')

export type RemoteFunctionOptions = typeof RemoteFunctionOptionsSchema.infer

export const StandardSqlTableTypeSchema = type({
  'columns?': type(StandardSqlFieldSchema).array().describe('The columns in this table type'),
}).describe('A table type')

export type StandardSqlTableType = typeof StandardSqlTableTypeSchema.infer

export const SparkOptionsSchema = type({
  'archiveUris?': type('string[]').describe(
    'Archive files to be extracted into the working directory of each executor. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
  ),
  'connection?': type('string').describe(
    'Fully qualified name of the user-provided Spark connection object. Format: ```"projects/{project_id}/locations/{location_id}/connections/{connection_id}"```',
  ),
  'containerImage?': type('string').describe('Custom container image for the runtime environment.'),
  'fileUris?': type('string[]').describe(
    'Files to be placed in the working directory of each executor. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
  ),
  'jarUris?': type('string[]').describe(
    'JARs to include on the driver and executor CLASSPATH. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
  ),
  'mainClass?': type('string').describe(
    'The fully qualified name of a class in jar_uris, for example, com.example.wordcount. Exactly one of main_class and main_jar_uri field should be set for Java/Scala language type.',
  ),
  'mainFileUri?': type('string').describe(
    'The main file/jar URI of the Spark application. Exactly one of the definition_body field and the main_file_uri field must be set for Python. Exactly one of main_class and main_file_uri field should be set for Java/Scala language type.',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Configuration properties as a set of key/value pairs, which will be passed on to the Spark application. For more information, see [Apache Spark](https://spark.apache.org/docs/latest/index.html) and the [procedure option list](https://cloud.google.com/bigquery/docs/reference/standard-sql/data-definition-language#procedure_option_list).',
  ),
  'pyFileUris?': type('string[]').describe(
    'Python files to be placed on the PYTHONPATH for PySpark application. Supported file types: `.py`, `.egg`, and `.zip`. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
  ),
  'runtimeVersion?': type('string').describe(
    'Runtime version. If not specified, the default runtime version is used.',
  ),
}).describe('Options for a user-defined Spark routine.')

export type SparkOptions = typeof SparkOptionsSchema.infer

export const RoutineSchema = type({
  'arguments?': type(ArgumentSchema).array().describe('Optional.'),
  'creationTime?': type('string').describe(
    'Output only. The time when this routine was created, in milliseconds since the epoch.',
  ),
  'dataGovernanceType?': type("'DATA_GOVERNANCE_TYPE_UNSPECIFIED' | 'DATA_MASKING'").describe(
    'Optional. If set to `DATA_MASKING`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask).',
  ),
  'definitionBody?': type('string').describe(
    'Required. The body of the routine. For functions, this is the expression in the AS clause. If language=SQL, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: `CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "\\n", y))` The definition_body is `concat(x, "\\n", y)` (\\n is not replaced with linebreak). If language=JAVASCRIPT, it is the evaluated string in the AS clause. For example, for the function created with the following statement: `CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS \'return "\\n";\\n\'` The definition_body is `return "\\n";\\n` Note that both \\n are replaced with linebreaks.',
  ),
  'description?': type('string').describe('Optional. The description of the routine, if defined.'),
  'determinismLevel?': type(
    "'DETERMINISM_LEVEL_UNSPECIFIED' | 'DETERMINISTIC' | 'NOT_DETERMINISTIC'",
  ).describe('Optional. The determinism level of the JavaScript UDF, if defined.'),
  'etag?': type('string').describe('Output only. A hash of this resource.'),
  'importedLibraries?': type('string[]').describe(
    'Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.',
  ),
  'language?': type(
    "'LANGUAGE_UNSPECIFIED' | 'SQL' | 'JAVASCRIPT' | 'PYTHON' | 'JAVA' | 'SCALA'",
  ).describe(
    'Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise.',
  ),
  'lastModifiedTime?': type('string').describe(
    'Output only. The time when this routine was last modified, in milliseconds since the epoch.',
  ),
  'remoteFunctionOptions?': RemoteFunctionOptionsSchema.describe(
    'Optional. Remote function specific options.',
  ),
  'returnTableType?': StandardSqlTableTypeSchema.describe(
    'Optional. Can be set only if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return table type is inferred from definition_body at query time in each query that references this routine. If present, then the columns in the evaluated table result will be cast to match the column types specified in return table type, at query time.',
  ),
  'returnType?': StandardSqlDataTypeSchema.describe(
    'Optional if language = "SQL"; required otherwise. Cannot be set if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return type is inferred from definition_body at query time in each query that references this routine. If present, then the evaluated result will be cast to the specified returned type at query time. For example, for the functions created with the following statements: * `CREATE FUNCTION Add(x FLOAT64, y FLOAT64) RETURNS FLOAT64 AS (x + y);` * `CREATE FUNCTION Increment(x FLOAT64) AS (Add(x, 1));` * `CREATE FUNCTION Decrement(x FLOAT64) RETURNS FLOAT64 AS (Add(x, -1));` The return_type is `{type_kind: "FLOAT64"}` for `Add` and `Decrement`, and is absent for `Increment` (inferred as FLOAT64 at query time). Suppose the function `Add` is replaced by `CREATE OR REPLACE FUNCTION Add(x INT64, y INT64) AS (x + y);` Then the inferred return type of `Increment` is automatically changed to INT64 at query time, while the return type of `Decrement` remains FLOAT64.',
  ),
  'routineReference?': RoutineReferenceSchema.describe(
    'Required. Reference describing the ID of this routine.',
  ),
  'routineType?': type(
    "'ROUTINE_TYPE_UNSPECIFIED' | 'SCALAR_FUNCTION' | 'PROCEDURE' | 'TABLE_VALUED_FUNCTION' | 'AGGREGATE_FUNCTION'",
  ).describe('Required. The type of routine.'),
  'securityMode?': type("'SECURITY_MODE_UNSPECIFIED' | 'DEFINER' | 'INVOKER'").describe(
    "Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration.",
  ),
  'sparkOptions?': SparkOptionsSchema.describe('Optional. Spark specific options.'),
  'strictMode?': type('boolean').describe(
    "Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If `strictMode` is set to `TRUE`, the procedure body is further checked for errors such as non-existent tables or columns. The `CREATE PROCEDURE` statement fails if the body fails any of these checks. If `strictMode` is set to `FALSE`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify `strictMode=FALSE` to avoid non-existent procedure errors during validation. Default value is `TRUE`.",
  ),
}).describe('A user-defined function or a stored procedure.')

export type Routine = typeof RoutineSchema.infer

export const ListRoutinesResponseSchema = type({
  'nextPageToken?': type('string').describe('A token to request the next page of results.'),
  'routines?': type(RoutineSchema)
    .array()
    .describe(
      'Routines in the requested dataset. Unless read_mask is set in the request, only the following fields are populated: etag, project_id, dataset_id, routine_id, routine_type, creation_time, last_modified_time, language, and remote_function_options.',
    ),
}).describe('Describes the format of a single result page when listing routines.')

export type ListRoutinesResponse = typeof ListRoutinesResponseSchema.infer

export const RowAccessPolicySchema = type({
  'creationTime?': type('string').describe(
    'Output only. The time when this row access policy was created, in milliseconds since the epoch.',
  ),
  'etag?': type('string').describe('Output only. A hash of this resource.'),
  'filterPredicate?': type('string').describe(
    'Required. A SQL boolean expression that represents the rows defined by this row access policy, similar to the boolean expression in a WHERE clause of a SELECT query on a table. References to other tables, routines, and temporary functions are not supported. Examples: region="EU" date_field = CAST(\'2019-9-27\' as DATE) nullable_field is not NULL numeric_field BETWEEN 1.0 AND 5.0',
  ),
  'lastModifiedTime?': type('string').describe(
    'Output only. The time when this row access policy was last modified, in milliseconds since the epoch.',
  ),
  'rowAccessPolicyReference?': RowAccessPolicyReferenceSchema.describe(
    'Required. Reference describing the ID of this row access policy.',
  ),
}).describe(
  'Represents access on a subset of rows on the specified table, defined by its filter predicate. Access to the subset of rows is controlled by its IAM policy.',
)

export type RowAccessPolicy = typeof RowAccessPolicySchema.infer

export const ListRowAccessPoliciesResponseSchema = type({
  'nextPageToken?': type('string').describe('A token to request the next page of results.'),
  'rowAccessPolicies?': type(RowAccessPolicySchema)
    .array()
    .describe('Row access policies on the requested table.'),
}).describe('Response message for the ListRowAccessPolicies method.')

export type ListRowAccessPoliciesResponse = typeof ListRowAccessPoliciesResponseSchema.infer

export const LocationMetadataSchema = type({
  'legacyLocationId?': type('string').describe(
    'The legacy BigQuery location ID, e.g. “EU” for the “europe” location. This is for any API consumers that need the legacy “US” and “EU” locations.',
  ),
}).describe(
  'BigQuery-specific metadata about a location. This will be set on google.cloud.location.Location.metadata in Cloud Location API responses.',
)

export type LocationMetadata = typeof LocationMetadataSchema.infer

export const MaterializedViewDefinitionSchema = type({
  'allowNonIncrementalDefinition?': type('boolean').describe(
    'Optional. This option declares authors intention to construct a materialized view that will not be refreshed incrementally.',
  ),
  'enableRefresh?': type('boolean').describe(
    'Optional. Enable automatic refresh of the materialized view when the base table is updated. The default value is "true".',
  ),
  'lastRefreshTime?': type('string').describe(
    'Output only. The time when this materialized view was last refreshed, in milliseconds since the epoch.',
  ),
  'maxStaleness?': type('string').describe(
    '[Optional] Max staleness of data that could be returned when materizlized view is queried (formatted as Google SQL Interval type).',
  ),
  'query?': type('string').describe('Required. A query whose results are persisted.'),
  'refreshIntervalMs?': type('string').describe(
    'Optional. The maximum frequency at which this materialized view will be refreshed. The default value is "1800000" (30 minutes).',
  ),
}).describe('Definition and configuration of a materialized view.')

export type MaterializedViewDefinition = typeof MaterializedViewDefinitionSchema.infer

export const MaterializedViewStatusSchema = type({
  'lastRefreshStatus?': ErrorProtoSchema.describe(
    'Output only. Error result of the last automatic refresh. If present, indicates that the last automatic refresh was unsuccessful.',
  ),
  'refreshWatermark?': type('string').describe(
    "Output only. Refresh watermark of materialized view. The base tables' data were collected into the materialized view cache until this time.",
  ),
}).describe(
  'Status of a materialized view. The last refresh timestamp status is omitted here, but is present in the MaterializedViewDefinition message.',
)

export type MaterializedViewStatus = typeof MaterializedViewStatusSchema.infer

export const ModelDefinitionSchema = type({
  'modelOptions?': type({
    'labels?': 'string[]',
    'lossType?': 'string',
    'modelType?': 'string',
  }).describe('Deprecated.'),
  'trainingRuns?': type(BqmlTrainingRunSchema).array().describe('Deprecated.'),
})

export type ModelDefinition = typeof ModelDefinitionSchema.infer

export const PolicySchema = type({
  'auditConfigs?': type(AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const PrivacyPolicySchema = type({
  'aggregationThresholdPolicy?': AggregationThresholdPolicySchema.describe(
    'Optional. Policy used for aggregation thresholds.',
  ),
}).describe(
  'Represents privacy policy that contains the privacy requirements specified by the data owner. Currently, this is only supported on views.',
)

export type PrivacyPolicy = typeof PrivacyPolicySchema.infer

export const ProjectReferenceSchema = type({
  'projectId?': type('string').describe(
    'Required. ID of the project. Can be either the numeric ID or the assigned ID of the project.',
  ),
}).describe('A unique reference to a project.')

export type ProjectReference = typeof ProjectReferenceSchema.infer

export const ProjectListSchema = type({
  'etag?': type('string').describe('A hash of the page of results.'),
  'kind?': type('string').describe('The resource type of the response.'),
  'nextPageToken?': type('string').describe('Use this token to request the next page of results.'),
  'projects?': type(
    type({
      'friendlyName?': type('string').describe(
        'A descriptive name for this project. A wrapper is used here because friendlyName can be set to the empty string.',
      ),
      'id?': type('string').describe('An opaque ID of this project.'),
      'kind?': type('string').describe('The resource type.'),
      'numericId?': type('string').describe('The numeric ID of this project.'),
      'projectReference?': ProjectReferenceSchema.describe('A unique reference to this project.'),
    }).describe('Information about a single project.'),
  )
    .array()
    .describe('Projects to which the user has at least READ access.'),
  'totalItems?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of projects in the page. A wrapper is used here because the field should still be in the response when the value is 0.',
  ),
}).describe('Response object of ListProjects')

export type ProjectList = typeof ProjectListSchema.infer

export const QueryRequestSchema = type({
  'connectionProperties?': type(ConnectionPropertySchema)
    .array()
    .describe('Optional. Connection properties which can modify the query behavior.'),
  'continuous?': type('boolean').describe(
    '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
  ),
  'createSession?': type('boolean').describe(
    "Optional. If true, creates a new session using a randomly generated session_id. If false, runs query with an existing session_id passed in ConnectionProperty, otherwise runs query in non-session mode. The session location will be set to QueryRequest.location if it is present, otherwise it's set to the default location based on existing routing logic.",
  ),
  'defaultDataset?': DatasetReferenceSchema.describe(
    "Optional. Specifies the default datasetId and projectId to assume for any unqualified table names in the query. If not set, all table names in the query string must be qualified in the format 'datasetId.tableId'.",
  ),
  'dryRun?': type('boolean').describe(
    "Optional. If set to true, BigQuery doesn't run the job. Instead, if the query is valid, BigQuery returns statistics about the job such as how many bytes would be processed. If the query is invalid, an error returns. The default value is false.",
  ),
  'formatOptions?': DataFormatOptionsSchema.describe('Optional. Output format adjustments.'),
  'jobCreationMode?': type(
    "'JOB_CREATION_MODE_UNSPECIFIED' | 'JOB_CREATION_REQUIRED' | 'JOB_CREATION_OPTIONAL'",
  ).describe(
    'Optional. If not set, jobs are always required. If set, the query request will follow the behavior described JobCreationMode. This feature is not yet available. Jobs will always be created.',
  ),
  'kind?': type('string').describe('The resource type of the request.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels associated with this query. Labels can be used to organize and group query jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label keys must start with a letter and each label in the list must have a different key.',
  ),
  'location?': type('string').describe(
    'The geographic location where the job should run. See details at https://cloud.google.com/bigquery/docs/locations#specifying_your_location.',
  ),
  'maxResults?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Optional. The maximum number of rows of data to return per page of results. Setting this flag to a small value such as 1000 and then paging through results might improve reliability when the query result set is large. In addition to this limit, responses are also limited to 10 MB. By default, there is no maximum row count, and only the byte limit applies.',
  ),
  'maximumBytesBilled?': type('string').describe(
    'Optional. Limits the bytes billed for this query. Queries with bytes billed above this limit will fail (without incurring a charge). If unspecified, the project default is used.',
  ),
  'parameterMode?': type('string').describe(
    'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
  ),
  'preserveNulls?': type('boolean').describe('This property is deprecated.'),
  'query?': type('string').describe(
    'Required. A query string to execute, using Google Standard SQL or legacy SQL syntax. Example: "SELECT COUNT(f1) FROM myProjectId.myDatasetId.myTableId".',
  ),
  'queryParameters?': type(QueryParameterSchema)
    .array()
    .describe('Query parameters for GoogleSQL queries.'),
  'requestId?': type('string').describe(
    "Optional. A unique user provided identifier to ensure idempotent behavior for queries. Note that this is different from the job_id. It has the following properties: 1. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended. 2. Read only queries can ignore this token since they are nullipotent by definition. 3. For the purposes of idempotency ensured by the request_id, a request is considered duplicate of another only if they have the same request_id and are actually duplicates. When determining whether a request is a duplicate of another request, all parameters in the request that may affect the result are considered. For example, query, connection_properties, query_parameters, use_legacy_sql are parameters that affect the result and are considered when determining whether a request is a duplicate, but properties like timeout_ms don't affect the result and are thus not considered. Dry run query requests are never considered duplicate of another request. 4. When a duplicate mutating query request is detected, it returns: a. the results of the mutation if it completes successfully within the timeout. b. the running operation if it is still in progress at the end of the timeout. 5. Its lifetime is limited to 15 minutes. In other words, if two requests are sent with the same request_id, but more than 15 minutes apart, idempotency is not guaranteed.",
  ),
  'timeoutMs?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Optional. Optional: Specifies the maximum amount of time, in milliseconds, that the client is willing to wait for the query to complete. By default, this limit is 10 seconds (10,000 milliseconds). If the query is complete, the jobComplete field in the response is true. If the query has not yet completed, jobComplete is false. You can request a longer timeout period in the timeoutMs field. However, the call is not guaranteed to wait for the specified timeout; it typically returns after around 200 seconds (200,000 milliseconds), even if the query is not complete. If jobComplete is false, you can continue to wait for the query to complete by calling the getQueryResults method until the jobComplete field in the getQueryResults response is true.',
  ),
  'useLegacySql?': type('boolean').describe(
    "Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
  ),
  'useQueryCache?': type('boolean').describe(
    'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. The default value is true.',
  ),
}).describe('Describes the format of the jobs.query request.')

export type QueryRequest = typeof QueryRequestSchema.infer

export const QueryResponseSchema = type({
  'cacheHit?': type('boolean').describe(
    'Whether the query result was fetched from the query cache.',
  ),
  'dmlStats?': DmlStatisticsSchema.describe(
    'Output only. Detailed statistics for DML statements INSERT, UPDATE, DELETE, MERGE or TRUNCATE.',
  ),
  'errors?': type(ErrorProtoSchema)
    .array()
    .describe(
      'Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).',
    ),
  'jobComplete?': type('boolean').describe(
    'Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.',
  ),
  'jobCreationReason?': JobCreationReasonSchema.describe(
    'Optional. Only relevant when a job_reference is present in the response. If job_reference is not present it will always be unset. When job_reference is present, this field should be interpreted as follows: If set, it will provide the reason of why a Job was created. If not set, it should be treated as the default: REQUESTED. This feature is not yet available. Jobs will always be created.',
  ),
  'jobReference?': JobReferenceSchema.describe(
    'Reference to the Job that was created to run the query. This field will be present even if the original request timed out, in which case GetQueryResults can be used to read the results once the query has completed. Since this API only returns the first page of results, subsequent pages can be fetched via the same mechanism (GetQueryResults).',
  ),
  'kind?': type('string').describe('The resource type.'),
  'numDmlAffectedRows?': type('string').describe(
    'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
  ),
  'pageToken?': type('string').describe(
    'A token used for paging results. A non-empty token indicates that additional results are available. To see additional results, query the [`jobs.getQueryResults`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/getQueryResults) method. For more information, see [Paging through table data](https://cloud.google.com/bigquery/docs/paging-results).',
  ),
  'queryId?': type('string').describe(
    'Query ID for the completed query. This ID will be auto-generated. This field is not yet available and it is currently not guaranteed to be populated.',
  ),
  'rows?': type(TableRowSchema)
    .array()
    .describe(
      'An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above.',
    ),
  'schema?': TableSchemaSchema.describe(
    'The schema of the results. Present only when the query completes successfully.',
  ),
  'sessionInfo?': SessionInfoSchema.describe(
    'Output only. Information of the session if this job is part of one.',
  ),
  'totalBytesProcessed?': type('string').describe(
    'The total number of bytes processed for this query. If this query was a dry run, this is the number of bytes that would be processed if the query were run.',
  ),
  'totalRows?': type('string').describe(
    'The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results.',
  ),
})

export type QueryResponse = typeof QueryResponseSchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const SnapshotDefinitionSchema = type({
  'baseTableReference?': TableReferenceSchema.describe(
    'Required. Reference describing the ID of the table that was snapshot.',
  ),
  'snapshotTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Required. The time at which the base table was snapshot. This value is reported in the JSON response using RFC3339 format.',
  ),
}).describe('Information about base table and snapshot time of the snapshot.')

export type SnapshotDefinition = typeof SnapshotDefinitionSchema.infer

export const StreamingbufferSchema = type({
  'estimatedBytes?': type('string').describe(
    'Output only. A lower-bound estimate of the number of bytes currently in the streaming buffer.',
  ),
  'estimatedRows?': type('string').describe(
    'Output only. A lower-bound estimate of the number of rows currently in the streaming buffer.',
  ),
  'oldestEntryTime?': type('string').describe(
    'Output only. Contains the timestamp of the oldest entry in the streaming buffer, in milliseconds since the epoch, if the streaming buffer is available.',
  ),
})

export type Streamingbuffer = typeof StreamingbufferSchema.infer

export const TableConstraintsSchema = type({
  'foreignKeys?': type(
    type({
      'columnReferences?': type(
        type({
          'referencedColumn?': type('string').describe(
            'Required. The column in the primary key that are referenced by the referencing_column.',
          ),
          'referencingColumn?': type('string').describe(
            'Required. The column that composes the foreign key.',
          ),
        }).describe('The pair of the foreign key column and primary key column.'),
      )
        .array()
        .describe('Required. The columns that compose the foreign key.'),
      'name?': type('string').describe(
        'Optional. Set only if the foreign key constraint is named.',
      ),
      'referencedTable?': type({
        'datasetId?': 'string',
        'projectId?': 'string',
        'tableId?': 'string',
      }),
    }).describe("Represents a foreign key constraint on a table's columns."),
  )
    .array()
    .describe(
      'Optional. Present only if the table has a foreign key. The foreign key is not enforced.',
    ),
  'primaryKey?': type({
    'columns?': type('string[]').describe(
      'Required. The columns that are composed of the primary key constraint.',
    ),
  }).describe("Represents the primary key constraint on a table's columns."),
}).describe('The TableConstraints defines the primary key and foreign key.')

export type TableConstraints = typeof TableConstraintsSchema.infer

export const TableReplicationInfoSchema = type({
  'replicatedSourceLastRefreshTime?': type('string').describe(
    'Optional. Output only. If source is a materialized view, this field signifies the last refresh time of the source.',
  ),
  'replicationError?': ErrorProtoSchema.describe(
    'Optional. Output only. Replication error that will permanently stopped table replication.',
  ),
  'replicationIntervalMs?': type('string').describe(
    'Required. Specifies the interval at which the source table is polled for updates.',
  ),
  'replicationStatus?': type(
    "'REPLICATION_STATUS_UNSPECIFIED' | 'ACTIVE' | 'SOURCE_DELETED' | 'PERMISSION_DENIED' | 'UNSUPPORTED_CONFIGURATION'",
  ).describe('Optional. Output only. Replication status of configured replication.'),
  'sourceTable?': TableReferenceSchema.describe(
    'Required. Source table reference that is replicated.',
  ),
}).describe(
  'Replication info of a table created using `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
)

export type TableReplicationInfo = typeof TableReplicationInfoSchema.infer

export const ViewDefinitionSchema = type({
  'privacyPolicy?': PrivacyPolicySchema.describe(
    'Optional. Specifices the privacy policy for the view.',
  ),
  'query?': type('string').describe(
    'Required. A query that BigQuery executes when the view is referenced.',
  ),
  'useExplicitColumnNames?': type('boolean').describe(
    "True if the column names are explicitly specified. For example by using the 'CREATE VIEW v(c1, c2) AS ...' syntax. Can only be set for GoogleSQL views.",
  ),
  'useLegacySql?': type('boolean').describe(
    "Specifies whether to use BigQuery's legacy SQL for this view. The default value is true. If set to false, the view will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ Queries and views that reference this view must use the same flag value. A wrapper is used here because the default value is True.",
  ),
  'userDefinedFunctionResources?': type(UserDefinedFunctionResourceSchema)
    .array()
    .describe('Describes user-defined function resources used in the query.'),
}).describe('Describes the definition of a logical view.')

export type ViewDefinition = typeof ViewDefinitionSchema.infer

export const TableSchema = type({
  'biglakeConfiguration?': BigLakeConfigurationSchema.describe(
    'Optional. Specifies the configuration of a BigLake managed table.',
  ),
  'cloneDefinition?': CloneDefinitionSchema.describe(
    'Output only. Contains information about the clone. This value is set via the clone operation.',
  ),
  'clustering?': ClusteringSchema.describe(
    'Clustering specification for the table. Must be specified with time-based partitioning, data in the table will be first partitioned and subsequently clustered.',
  ),
  'creationTime?': type('string').describe(
    'Output only. The time when this table was created, in milliseconds since the epoch.',
  ),
  'defaultCollation?': type('string').describe(
    "Optional. Defines the default collation specification of new STRING fields in the table. During table creation or update, if a STRING field is added to this table without explicit collation specified, then the table inherits the table default collation. A change to this field affects only fields added afterwards, and does not alter the existing fields. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
  ),
  'defaultRoundingMode?': type(
    "'ROUNDING_MODE_UNSPECIFIED' | 'ROUND_HALF_AWAY_FROM_ZERO' | 'ROUND_HALF_EVEN'",
  ).describe(
    "Optional. Defines the default rounding mode specification of new decimal fields (NUMERIC OR BIGNUMERIC) in the table. During table creation or update, if a decimal field is added to this table without an explicit rounding mode specified, then the field inherits the table default rounding mode. Changing this field doesn't affect existing fields.",
  ),
  'description?': type('string').describe('Optional. A user-friendly description of this table.'),
  'encryptionConfiguration?': EncryptionConfigurationSchema.describe(
    'Custom encryption configuration (e.g., Cloud KMS keys).',
  ),
  'etag?': type('string').describe('Output only. A hash of this resource.'),
  'expirationTime?': type('string').describe(
    'Optional. The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created tables.',
  ),
  'externalDataConfiguration?': ExternalDataConfigurationSchema.describe(
    'Optional. Describes the data format, location, and other properties of a table stored outside of BigQuery. By defining these properties, the data source can then be queried as if it were a standard BigQuery table.',
  ),
  'friendlyName?': type('string').describe('Optional. A descriptive name for this table.'),
  'id?': type('string').describe('Output only. An opaque ID uniquely identifying the table.'),
  'kind?': type('string').describe('The type of resource ID.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'The labels associated with this table. You can use these to organize and group your tables. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
  ),
  'lastModifiedTime?': type('string').describe(
    'Output only. The time when this table was last modified, in milliseconds since the epoch.',
  ),
  'location?': type('string').describe(
    'Output only. The geographic location where the table resides. This value is inherited from the dataset.',
  ),
  'materializedView?': MaterializedViewDefinitionSchema.describe(
    'Optional. The materialized view definition.',
  ),
  'materializedViewStatus?': MaterializedViewStatusSchema.describe(
    'Output only. The materialized view status.',
  ),
  'maxStaleness?': type('string').describe(
    'Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.',
  ),
  'model?': ModelDefinitionSchema.describe('Deprecated.'),
  'numActiveLogicalBytes?': type('string').describe(
    'Output only. Number of logical bytes that are less than 90 days old.',
  ),
  'numActivePhysicalBytes?': type('string').describe(
    'Output only. Number of physical bytes less than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
  ),
  'numBytes?': type('string').describe(
    'Output only. The size of this table in logical bytes, excluding any data in the streaming buffer.',
  ),
  'numLongTermBytes?': type('string').describe(
    'Output only. The number of logical bytes in the table that are considered "long-term storage".',
  ),
  'numLongTermLogicalBytes?': type('string').describe(
    'Output only. Number of logical bytes that are more than 90 days old.',
  ),
  'numLongTermPhysicalBytes?': type('string').describe(
    'Output only. Number of physical bytes more than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
  ),
  'numPartitions?': type('string').describe(
    'Output only. The number of partitions present in the table or materialized view. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
  ),
  'numPhysicalBytes?': type('string').describe(
    'Output only. The physical size of this table in bytes. This includes storage used for time travel.',
  ),
  'numRows?': type('string').describe(
    'Output only. The number of rows of data in this table, excluding any data in the streaming buffer.',
  ),
  'numTimeTravelPhysicalBytes?': type('string').describe(
    'Output only. Number of physical bytes used by time travel storage (deleted or changed data). This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
  ),
  'numTotalLogicalBytes?': type('string').describe(
    'Output only. Total number of logical bytes in the table or materialized view.',
  ),
  'numTotalPhysicalBytes?': type('string').describe(
    'Output only. The physical size of this table in bytes. This also includes storage used for time travel. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
  ),
  'rangePartitioning?': RangePartitioningSchema.describe(
    'If specified, configures range partitioning for this table.',
  ),
  'replicas?': type(TableReferenceSchema)
    .array()
    .describe(
      'Optional. Output only. Table references of all replicas currently active on the table.',
    ),
  'requirePartitionFilter?': type('boolean').describe(
    'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified.',
  ),
  'resourceTags?': type({ '[string]': 'string' }).describe(
    '[Optional] The tags associated with this table. Tag keys are globally unique. See additional information on [tags](https://cloud.google.com/iam/docs/tags-access-control#definitions). An object containing a list of "key": value pairs. The key is the namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is parent id. The value is the friendly short name of the tag value, e.g. "production".',
  ),
  'schema?': TableSchemaSchema.describe('Optional. Describes the schema of this table.'),
  'selfLink?': type('string').describe(
    'Output only. A URL that can be used to access this resource again.',
  ),
  'snapshotDefinition?': SnapshotDefinitionSchema.describe(
    'Output only. Contains information about the snapshot. This value is set via snapshot creation.',
  ),
  'streamingBuffer?': StreamingbufferSchema.describe(
    "Output only. Contains information regarding this table's streaming buffer, if one is present. This field will be absent if the table is not being streamed to or if there is no data in the streaming buffer.",
  ),
  'tableConstraints?': TableConstraintsSchema.describe(
    'Optional. Tables Primary Key and Foreign Key information',
  ),
  'tableReference?': TableReferenceSchema.describe(
    'Required. Reference describing the ID of this table.',
  ),
  'tableReplicationInfo?': TableReplicationInfoSchema.describe(
    'Optional. Table replication info for table created `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
  ),
  'timePartitioning?': TimePartitioningSchema.describe(
    'If specified, configures time-based partitioning for this table.',
  ),
  'type?': type('string').describe(
    'Output only. Describes the table type. The following values are supported: * `TABLE`: A normal BigQuery table. * `VIEW`: A virtual table defined by a SQL query. * `EXTERNAL`: A table that references data stored in an external storage system, such as Google Cloud Storage. * `MATERIALIZED_VIEW`: A precomputed view defined by a SQL query. * `SNAPSHOT`: An immutable BigQuery table that preserves the contents of a base table at a particular time. See additional information on [table snapshots](/bigquery/docs/table-snapshots-intro). The default value is `TABLE`.',
  ),
  'view?': ViewDefinitionSchema.describe('Optional. The view definition.'),
})

export type Table = typeof TableSchema.infer

export const TableDataInsertAllRequestSchema = type({
  'ignoreUnknownValues?': type('boolean').describe(
    'Optional. Accept rows that contain values that do not match the schema. The unknown values are ignored. Default is false, which treats unknown values as errors.',
  ),
  'kind?': type('string').describe(
    'Optional. The resource type of the response. The value is not checked at the backend. Historically, it has been set to "bigquery#tableDataInsertAllRequest" but you are not required to set it.',
  ),
  'rows?': type(
    type({
      'insertId?': type('string').describe(
        'Insertion ID for best-effort deduplication. This feature is not recommended, and users seeking stronger insertion semantics are encouraged to use other mechanisms such as the BigQuery Write API.',
      ),
      'json?': JsonObjectSchema.describe('Data for a single row.'),
    }).describe('Data for a single insertion row.'),
  ).array(),
  'skipInvalidRows?': type('boolean').describe(
    'Optional. Insert all valid rows of a request, even if invalid rows exist. The default value is false, which causes the entire request to fail if any invalid rows exist.',
  ),
  'templateSuffix?': type('string').describe(
    'Optional. If specified, treats the destination table as a base template, and inserts the rows into an instance table named "{destination}{templateSuffix}". BigQuery will manage creation of the instance table, using the schema of the base template table. See https://cloud.google.com/bigquery/streaming-data-into-bigquery#template-tables for considerations when working with templates tables.',
  ),
  'traceId?': type('string').describe(
    'Optional. Unique request trace id. Used for debugging purposes only. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended.',
  ),
}).describe('Request for sending a single streaming insert.')

export type TableDataInsertAllRequest = typeof TableDataInsertAllRequestSchema.infer

export const TableDataInsertAllResponseSchema = type({
  'insertErrors?': type(
    type({
      'errors?': type(ErrorProtoSchema)
        .array()
        .describe('Error information for the row indicated by the index property.'),
      'index?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
        'The index of the row that error applies to.',
      ),
    }).describe("Error details about a single row's insertion."),
  )
    .array()
    .describe('Describes specific errors encountered while processing the request.'),
  'kind?': type('string').describe('Returns "bigquery#tableDataInsertAllResponse".'),
}).describe('Describes the format of a streaming insert response.')

export type TableDataInsertAllResponse = typeof TableDataInsertAllResponseSchema.infer

export const TableDataListSchema = type({
  'etag?': type('string').describe('A hash of this page of results.'),
  'kind?': type('string').describe('The resource type of the response.'),
  'pageToken?': type('string').describe(
    'A token used for paging results. Providing this token instead of the startIndex parameter can help you retrieve stable results when an underlying table is changing.',
  ),
  'rows?': type(TableRowSchema).array().describe('Rows of results.'),
  'totalRows?': type('string').describe(
    'Total rows of the entire table. In order to show default value 0 we have to present it as string.',
  ),
})

export type TableDataList = typeof TableDataListSchema.infer

export const TableListSchema = type({
  'etag?': type('string').describe('A hash of this page of results.'),
  'kind?': type('string').describe('The type of list.'),
  'nextPageToken?': type('string').describe('A token to request the next page of results.'),
  'tables?': type(
    type({
      'clustering?': ClusteringSchema.describe(
        'Clustering specification for this table, if configured.',
      ),
      'creationTime?': type('string').describe(
        'Output only. The time when this table was created, in milliseconds since the epoch.',
      ),
      'expirationTime?': type('string').describe(
        'The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed.',
      ),
      'friendlyName?': type('string').describe('The user-friendly name for this table.'),
      'id?': type('string').describe('An opaque ID of the table.'),
      'kind?': type('string').describe('The resource type.'),
      'labels?': type({ '[string]': 'string' }).describe(
        'The labels associated with this table. You can use these to organize and group your tables.',
      ),
      'rangePartitioning?': RangePartitioningSchema.describe(
        'The range partitioning for this table.',
      ),
      'requirePartitionFilter?': type('boolean').describe(
        'Optional. If set to true, queries including this table must specify a partition filter. This filter is used for partition elimination.',
      ),
      'tableReference?': TableReferenceSchema.describe('A reference uniquely identifying table.'),
      'timePartitioning?': TimePartitioningSchema.describe(
        'The time-based partitioning for this table.',
      ),
      'type?': type('string').describe('The type of table.'),
      'view?': type({
        'privacyPolicy?': PrivacyPolicySchema.describe(
          'Specifices the privacy policy for the view.',
        ),
        'useLegacySql?': type('boolean').describe(
          'True if view is defined in legacy SQL dialect, false if in GoogleSQL.',
        ),
      }).describe('Information about a logical view.'),
    }),
  )
    .array()
    .describe('Tables in the requested dataset.'),
  'totalItems?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of tables in the dataset.',
  ),
}).describe('Partial projection of the metadata for a given table in a list response.')

export type TableList = typeof TableListSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

export const UndeleteDatasetRequestSchema = type({
  'deletionTime?': type('string').describe(
    'Optional. The exact time when the dataset was deleted. If not specified, it will undelete the most recently deleted version.',
  ),
}).describe('Request format for undeleting a dataset.')

export type UndeleteDatasetRequest = typeof UndeleteDatasetRequestSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/bigquery':
          'View and manage your data in Google BigQuery and see the email address for your Google Account',
        'https://www.googleapis.com/auth/bigquery.insertdata': 'Insert data into Google BigQuery',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/devstorage.full_control':
          'Manage your data and permissions in Cloud Storage and see the email address for your Google Account',
        'https://www.googleapis.com/auth/devstorage.read_only':
          'View your data in Google Cloud Storage',
        'https://www.googleapis.com/auth/devstorage.read_write':
          'Manage your data in Cloud Storage and see the email address of your Google Account',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/bigquery':
          'View and manage your data in Google BigQuery and see the email address for your Google Account',
        'https://www.googleapis.com/auth/bigquery.insertdata': 'Insert data into Google BigQuery',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/devstorage.full_control':
          'Manage your data and permissions in Cloud Storage and see the email address for your Google Account',
        'https://www.googleapis.com/auth/devstorage.read_only':
          'View your data in Google Cloud Storage',
        'https://www.googleapis.com/auth/devstorage.read_write':
          'Manage your data in Cloud Storage and see the email address of your Google Account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProjectListSchema['~standard'] },
})

export const getProjectsProjectIdDatasetsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatasetListSchema['~standard'] },
})

export const postProjectsProjectIdDatasetsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatasetSchema['~standard'] },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', datasetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'datasetView?': "'DATASET_VIEW_UNSPECIFIED' | 'METADATA' | 'ACL' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const putProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', datasetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatasetSchema['~standard'] },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const deleteProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', datasetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'deleteContents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const patchProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', datasetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatasetSchema['~standard'] },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getProjectsProjectIdDatasetsDatasetIdModelsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', datasetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListModelsResponseSchema['~standard'] },
})

export const getProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', datasetId: 'string', modelId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelSchema['~standard'] },
})

export const deleteProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', datasetId: 'string', modelId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const patchProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', datasetId: 'string', modelId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ModelSchema['~standard'] },
  response: { '~standard': ModelSchema['~standard'] },
})

export const getProjectsProjectIdDatasetsDatasetIdRoutinesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', datasetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRoutinesResponseSchema['~standard'] },
})

export const postProjectsProjectIdDatasetsDatasetIdRoutinesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', datasetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RoutineSchema['~standard'] },
  response: { '~standard': RoutineSchema['~standard'] },
})

export const getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', datasetId: 'string', routineId: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: { '~standard': RoutineSchema['~standard'] },
})

export const putProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', datasetId: 'string', routineId: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RoutineSchema['~standard'] },
  response: { '~standard': RoutineSchema['~standard'] },
})

export const deleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', datasetId: 'string', routineId: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getProjectsProjectIdDatasetsDatasetIdTablesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', datasetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': TableListSchema['~standard'] },
})

export const postProjectsProjectIdDatasetsDatasetIdTablesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', datasetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TableSchema['~standard'] },
  response: { '~standard': TableSchema['~standard'] },
})

export const getProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', datasetId: 'string', tableId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'selectedFields?': 'string',
      'view?': "'TABLE_METADATA_VIEW_UNSPECIFIED' | 'BASIC' | 'STORAGE_STATS' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': TableSchema['~standard'] },
})

export const putProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', datasetId: 'string', tableId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'autodetect_schema?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': TableSchema['~standard'] },
  response: { '~standard': TableSchema['~standard'] },
})

export const deleteProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', datasetId: 'string', tableId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const patchProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', datasetId: 'string', tableId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'autodetect_schema?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': TableSchema['~standard'] },
  response: { '~standard': TableSchema['~standard'] },
})

export const getProjectsProjectIdDatasetsDatasetIdTablesTableIdDataHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', datasetId: 'string', tableId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'formatOptions.useInt64Timestamp?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'selectedFields?': 'string',
      'startIndex?': 'string',
    })['~standard'],
  },
  response: { '~standard': TableDataListSchema['~standard'] },
})

export const postProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAllHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', datasetId: 'string', tableId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TableDataInsertAllRequestSchema['~standard'] },
  response: { '~standard': TableDataInsertAllResponseSchema['~standard'] },
})

export const getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPoliciesHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', datasetId: 'string', tableId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListRowAccessPoliciesResponseSchema['~standard'] },
  })

export const postProjectsProjectIdDatasetsDatasetIdUndeleteHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', datasetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UndeleteDatasetRequestSchema['~standard'] },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getProjectsProjectIdJobsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'allUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxCreationTime?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'minCreationTime?': 'string',
      'pageToken?': 'string',
      'parentJobId?': 'string',
      'projection?': "'full' | 'minimal'",
      'stateFilter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'done' | 'pending' | 'running'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': JobListSchema['~standard'] },
})

export const postProjectsProjectIdJobsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': JobSchema['~standard'] },
})

export const getProjectsProjectIdJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'location?': 'string',
    })['~standard'],
  },
  response: { '~standard': JobSchema['~standard'] },
})

export const postProjectsProjectIdJobsJobIdCancelHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'location?': 'string',
    })['~standard'],
  },
  response: { '~standard': JobCancelResponseSchema['~standard'] },
})

export const deleteProjectsProjectIdJobsJobIdDeleteHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'location?': 'string',
    })['~standard'],
  },
})

export const postProjectsProjectIdQueriesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': QueryRequestSchema['~standard'] },
  response: { '~standard': QueryResponseSchema['~standard'] },
})

export const getProjectsProjectIdQueriesJobIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'formatOptions.useInt64Timestamp?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'location?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'startIndex?': 'string',
      'timeoutMs?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GetQueryResultsResponseSchema['~standard'] },
})

export const getProjectsProjectIdServiceAccountHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetServiceAccountResponseSchema['~standard'] },
})

export const postResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})
