import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AggregateClassificationMetricsSchema = z
  .object({
    accuracy: z
      .number()
      .meta({
        description:
          'Accuracy is the fraction of predictions given the correct label. For multiclass this is a micro-averaged metric.',
      })
      .exactOptional(),
    f1Score: z
      .number()
      .meta({
        description:
          'The F1 score is an average of recall and precision. For multiclass this is a macro-averaged metric.',
      })
      .exactOptional(),
    logLoss: z
      .number()
      .meta({ description: 'Logarithmic Loss. For multiclass this is a macro-averaged metric.' })
      .exactOptional(),
    precision: z
      .number()
      .meta({
        description:
          'Precision is the fraction of actual positive predictions that had positive actual labels. For multiclass this is a macro-averaged metric treating each class as a binary classifier.',
      })
      .exactOptional(),
    recall: z
      .number()
      .meta({
        description:
          'Recall is the fraction of actual positive labels that were given a positive prediction. For multiclass this is a macro-averaged metric.',
      })
      .exactOptional(),
    rocAuc: z
      .number()
      .meta({
        description: 'Area Under a ROC Curve. For multiclass this is a macro-averaged metric.',
      })
      .exactOptional(),
    threshold: z
      .number()
      .meta({
        description:
          'Threshold at which the metrics are computed. For binary classification models this is the positive class threshold. For multi-class classfication models this is the confidence threshold.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Aggregate metrics for classification/classifier models. For multi-class models, the metrics are either macro-averaged or micro-averaged. When macro-averaged, the metrics are calculated for each label and then an unweighted average is taken of those values. When micro-averaged, the metric is calculated globally by counting the total number of correctly predicted rows.',
  })

export type AggregateClassificationMetrics = z.infer<typeof AggregateClassificationMetricsSchema>

export const AggregationThresholdPolicySchema = z
  .object({
    privacyUnitColumns: z
      .array(z.string())
      .meta({
        description:
          'Optional. The privacy unit column(s) associated with this policy. For now, only one column per data source object (table, view) is allowed as a privacy unit column. Representing as a repeated field in metadata for extensibility to multiple columns in future. Duplicates and Repeated struct fields are not allowed. For nested fields, use dot notation ("outer.inner")',
      })
      .exactOptional(),
    threshold: z
      .string()
      .meta({ description: 'Optional. The threshold for the "aggregation threshold" policy.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents privacy policy associated with "aggregation threshold" method.',
  })

export type AggregationThresholdPolicy = z.infer<typeof AggregationThresholdPolicySchema>

type StandardSqlDataTypeType = {
  arrayElementType?: StandardSqlDataTypeType
  rangeElementType?: StandardSqlDataTypeType
  structType?: z.infer<typeof StandardSqlStructTypeSchema>
  typeKind?:
    | 'TYPE_KIND_UNSPECIFIED'
    | 'INT64'
    | 'BOOL'
    | 'FLOAT64'
    | 'STRING'
    | 'BYTES'
    | 'TIMESTAMP'
    | 'DATE'
    | 'TIME'
    | 'DATETIME'
    | 'INTERVAL'
    | 'GEOGRAPHY'
    | 'NUMERIC'
    | 'BIGNUMERIC'
    | 'JSON'
    | 'ARRAY'
    | 'STRUCT'
    | 'RANGE'
}

export const StandardSqlDataTypeSchema: z.ZodType<StandardSqlDataTypeType> = z
  .object({
    arrayElementType: z
      .lazy(() => StandardSqlDataTypeSchema)
      .meta({ description: 'The type of the array\'s elements, if type_kind = "ARRAY".' })
      .exactOptional(),
    rangeElementType: z
      .lazy(() => StandardSqlDataTypeSchema)
      .meta({ description: 'The type of the range\'s elements, if type_kind = "RANGE".' })
      .exactOptional(),
    structType: z
      .lazy(() => StandardSqlStructTypeSchema)
      .meta({ description: 'The fields of this struct, in order, if type_kind = "STRUCT".' })
      .exactOptional(),
    typeKind: z
      .enum([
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
      ])
      .meta({
        description:
          'Required. The top level type of this field. Can be any GoogleSQL data type (e.g., "INT64", "DATE", "ARRAY").',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The data type of a variable such as a function argument. Examples include: * INT64: `{"typeKind": "INT64"}` * ARRAY: { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "STRING"} } * STRUCT>: { "typeKind": "STRUCT", "structType": { "fields": [ { "name": "x", "type": {"typeKind": "STRING"} }, { "name": "y", "type": { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "DATE"} } } ] } }',
  })

export type StandardSqlDataType = z.infer<typeof StandardSqlDataTypeSchema>

type StandardSqlStructTypeType = { fields?: z.infer<typeof StandardSqlFieldSchema>[] }

export const StandardSqlStructTypeSchema: z.ZodType<StandardSqlStructTypeType> = z
  .object({
    fields: z
      .array(z.lazy(() => StandardSqlFieldSchema))
      .meta({ description: 'Fields within the struct.' })
      .exactOptional(),
  })
  .meta({ description: 'The representation of a SQL STRUCT type.' })

export type StandardSqlStructType = z.infer<typeof StandardSqlStructTypeSchema>

type StandardSqlFieldType = { name?: string; type?: z.infer<typeof StandardSqlDataTypeSchema> }

export const StandardSqlFieldSchema: z.ZodType<StandardSqlFieldType> = z
  .object({
    name: z
      .string()
      .meta({ description: 'Optional. The name of this field. Can be absent for struct fields.' })
      .exactOptional(),
    type: z
      .lazy(() => StandardSqlDataTypeSchema)
      .meta({
        description:
          'Optional. The type of this parameter. Absent if not explicitly specified (e.g., CREATE FUNCTION statement can omit the return type; in this case the output parameter does not have this "type" field).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A field or a column.' })

export type StandardSqlField = z.infer<typeof StandardSqlFieldSchema>

export const ArgumentSchema = z
  .object({
    argumentKind: z
      .enum(['ARGUMENT_KIND_UNSPECIFIED', 'FIXED_TYPE', 'ANY_TYPE'])
      .meta({ description: 'Optional. Defaults to FIXED_TYPE.' })
      .exactOptional(),
    dataType: StandardSqlDataTypeSchema.meta({
      description: 'Required unless argument_kind = ANY_TYPE.',
    }).exactOptional(),
    isAggregate: z
      .boolean()
      .meta({
        description:
          'Optional. Whether the argument is an aggregate function parameter. Must be Unset for routine types other than AGGREGATE_FUNCTION. For AGGREGATE_FUNCTION, if set to false, it is equivalent to adding "NOT AGGREGATE" clause in DDL; Otherwise, it is equivalent to omitting "NOT AGGREGATE" clause in DDL.',
      })
      .exactOptional(),
    mode: z
      .enum(['MODE_UNSPECIFIED', 'IN', 'OUT', 'INOUT'])
      .meta({
        description:
          'Optional. Specifies whether the argument is input or output. Can be set for procedures only.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. The name of this argument. Can be absent for function return argument.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Input/output argument of a function or a stored procedure.' })

export type Argument = z.infer<typeof ArgumentSchema>

export const ArimaCoefficientsSchema = z
  .object({
    autoRegressiveCoefficients: z
      .array(z.number())
      .meta({ description: 'Auto-regressive coefficients, an array of double.' })
      .exactOptional(),
    interceptCoefficient: z
      .number()
      .meta({ description: 'Intercept coefficient, just a double not an array.' })
      .exactOptional(),
    movingAverageCoefficients: z
      .array(z.number())
      .meta({ description: 'Moving-average coefficients, an array of double.' })
      .exactOptional(),
  })
  .meta({ description: 'Arima coefficients.' })

export type ArimaCoefficients = z.infer<typeof ArimaCoefficientsSchema>

export const ArimaFittingMetricsSchema = z
  .object({
    aic: z.number().meta({ description: 'AIC.' }).exactOptional(),
    logLikelihood: z.number().meta({ description: 'Log-likelihood.' }).exactOptional(),
    variance: z.number().meta({ description: 'Variance.' }).exactOptional(),
  })
  .meta({ description: 'ARIMA model fitting metrics.' })

export type ArimaFittingMetrics = z.infer<typeof ArimaFittingMetricsSchema>

export const ArimaOrderSchema = z
  .object({
    d: z.string().meta({ description: 'Order of the differencing part.' }).exactOptional(),
    p: z.string().meta({ description: 'Order of the autoregressive part.' }).exactOptional(),
    q: z.string().meta({ description: 'Order of the moving-average part.' }).exactOptional(),
  })
  .meta({ description: 'Arima order, can be used for both non-seasonal and seasonal parts.' })

export type ArimaOrder = z.infer<typeof ArimaOrderSchema>

export const ArimaSingleModelForecastingMetricsSchema = z
  .object({
    arimaFittingMetrics: ArimaFittingMetricsSchema.meta({
      description: 'Arima fitting metrics.',
    }).exactOptional(),
    hasDrift: z
      .boolean()
      .meta({
        description: 'Is arima model fitted with drift or not. It is always false when d is not 1.',
      })
      .exactOptional(),
    hasHolidayEffect: z
      .boolean()
      .meta({
        description: 'If true, holiday_effect is a part of time series decomposition result.',
      })
      .exactOptional(),
    hasSpikesAndDips: z
      .boolean()
      .meta({
        description: 'If true, spikes_and_dips is a part of time series decomposition result.',
      })
      .exactOptional(),
    hasStepChanges: z
      .boolean()
      .meta({ description: 'If true, step_changes is a part of time series decomposition result.' })
      .exactOptional(),
    nonSeasonalOrder: ArimaOrderSchema.meta({ description: 'Non-seasonal order.' }).exactOptional(),
    seasonalPeriods: z
      .array(
        z.enum([
          'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
          'NO_SEASONALITY',
          'DAILY',
          'WEEKLY',
          'MONTHLY',
          'QUARTERLY',
          'YEARLY',
        ]),
      )
      .meta({
        description:
          'Seasonal periods. Repeated because multiple periods are supported for one time series.',
      })
      .exactOptional(),
    timeSeriesId: z
      .string()
      .meta({
        description:
          'The time_series_id value for this time series. It will be one of the unique values from the time_series_id_column specified during ARIMA model training. Only present when time_series_id_column training option was used.',
      })
      .exactOptional(),
    timeSeriesIds: z
      .array(z.string())
      .meta({
        description:
          'The tuple of time_series_ids identifying this time series. It will be one of the unique tuples of values present in the time_series_id_columns specified during ARIMA model training. Only present when time_series_id_columns training option was used and the order of values here are same as the order of time_series_id_columns.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Model evaluation metrics for a single ARIMA forecasting model.' })

export type ArimaSingleModelForecastingMetrics = z.infer<
  typeof ArimaSingleModelForecastingMetricsSchema
>

export const ArimaForecastingMetricsSchema = z
  .object({
    arimaFittingMetrics: z
      .array(ArimaFittingMetricsSchema)
      .meta({ description: 'Arima model fitting metrics.', deprecated: true })
      .exactOptional(),
    arimaSingleModelForecastingMetrics: z
      .array(ArimaSingleModelForecastingMetricsSchema)
      .meta({
        description:
          'Repeated as there can be many metric sets (one for each model) in auto-arima and the large-scale case.',
      })
      .exactOptional(),
    hasDrift: z
      .array(z.boolean())
      .meta({
        description:
          'Whether Arima model fitted with drift or not. It is always false when d is not 1.',
        deprecated: true,
      })
      .exactOptional(),
    nonSeasonalOrder: z
      .array(ArimaOrderSchema)
      .meta({ description: 'Non-seasonal order.', deprecated: true })
      .exactOptional(),
    seasonalPeriods: z
      .array(
        z.enum([
          'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
          'NO_SEASONALITY',
          'DAILY',
          'WEEKLY',
          'MONTHLY',
          'QUARTERLY',
          'YEARLY',
        ]),
      )
      .meta({
        description:
          'Seasonal periods. Repeated because multiple periods are supported for one time series.',
        deprecated: true,
      })
      .exactOptional(),
    timeSeriesId: z
      .array(z.string())
      .meta({
        description: 'Id to differentiate different time series for the large-scale case.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Model evaluation metrics for ARIMA forecasting models.' })

export type ArimaForecastingMetrics = z.infer<typeof ArimaForecastingMetricsSchema>

export const ArimaModelInfoSchema = z
  .object({
    arimaCoefficients: ArimaCoefficientsSchema.meta({
      description: 'Arima coefficients.',
    }).exactOptional(),
    arimaFittingMetrics: ArimaFittingMetricsSchema.meta({
      description: 'Arima fitting metrics.',
    }).exactOptional(),
    hasDrift: z
      .boolean()
      .meta({
        description:
          'Whether Arima model fitted with drift or not. It is always false when d is not 1.',
      })
      .exactOptional(),
    hasHolidayEffect: z
      .boolean()
      .meta({
        description: 'If true, holiday_effect is a part of time series decomposition result.',
      })
      .exactOptional(),
    hasSpikesAndDips: z
      .boolean()
      .meta({
        description: 'If true, spikes_and_dips is a part of time series decomposition result.',
      })
      .exactOptional(),
    hasStepChanges: z
      .boolean()
      .meta({ description: 'If true, step_changes is a part of time series decomposition result.' })
      .exactOptional(),
    nonSeasonalOrder: ArimaOrderSchema.meta({ description: 'Non-seasonal order.' }).exactOptional(),
    seasonalPeriods: z
      .array(
        z.enum([
          'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
          'NO_SEASONALITY',
          'DAILY',
          'WEEKLY',
          'MONTHLY',
          'QUARTERLY',
          'YEARLY',
        ]),
      )
      .meta({
        description:
          'Seasonal periods. Repeated because multiple periods are supported for one time series.',
      })
      .exactOptional(),
    timeSeriesId: z
      .string()
      .meta({
        description:
          'The time_series_id value for this time series. It will be one of the unique values from the time_series_id_column specified during ARIMA model training. Only present when time_series_id_column training option was used.',
      })
      .exactOptional(),
    timeSeriesIds: z
      .array(z.string())
      .meta({
        description:
          'The tuple of time_series_ids identifying this time series. It will be one of the unique tuples of values present in the time_series_id_columns specified during ARIMA model training. Only present when time_series_id_columns training option was used and the order of values here are same as the order of time_series_id_columns.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Arima model information.' })

export type ArimaModelInfo = z.infer<typeof ArimaModelInfoSchema>

export const ArimaResultSchema = z
  .object({
    arimaModelInfo: z
      .array(ArimaModelInfoSchema)
      .meta({
        description:
          'This message is repeated because there are multiple arima models fitted in auto-arima. For non-auto-arima model, its size is one.',
      })
      .exactOptional(),
    seasonalPeriods: z
      .array(
        z.enum([
          'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
          'NO_SEASONALITY',
          'DAILY',
          'WEEKLY',
          'MONTHLY',
          'QUARTERLY',
          'YEARLY',
        ]),
      )
      .meta({
        description:
          'Seasonal periods. Repeated because multiple periods are supported for one time series.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '(Auto-)arima fitting result. Wrap everything in ArimaResult for easier refactoring if we want to use model-specific iteration results.',
  })

export type ArimaResult = z.infer<typeof ArimaResultSchema>

export const AuditLogConfigSchema = z
  .object({
    exemptedMembers: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      })
      .exactOptional(),
    logType: z
      .enum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'])
      .meta({ description: 'The log type that this config enables.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  })

export type AuditLogConfig = z.infer<typeof AuditLogConfigSchema>

export const AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(AuditLogConfigSchema)
      .meta({ description: 'The configuration for logging of each type of permission.' })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  })

export type AuditConfig = z.infer<typeof AuditConfigSchema>

export const AvroOptionsSchema = z
  .object({
    useAvroLogicalTypes: z
      .boolean()
      .meta({
        description:
          'Optional. If sourceFormat is set to "AVRO", indicates whether to interpret logical types as the corresponding BigQuery data type (for example, TIMESTAMP), instead of using the raw type (for example, INTEGER).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for external data sources.' })

export type AvroOptions = z.infer<typeof AvroOptionsSchema>

export const BiEngineReasonSchema = z
  .object({
    code: z
      .enum([
        'CODE_UNSPECIFIED',
        'NO_RESERVATION',
        'INSUFFICIENT_RESERVATION',
        'UNSUPPORTED_SQL_TEXT',
        'INPUT_TOO_LARGE',
        'OTHER_REASON',
        'TABLE_EXCLUDED',
      ])
      .meta({
        description:
          'Output only. High-level BI Engine reason for partial or disabled acceleration',
        readOnly: true,
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Output only. Free form human-readable reason for partial or disabled acceleration.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: "Reason why BI Engine didn't accelerate the query (or sub-query)." })

export type BiEngineReason = z.infer<typeof BiEngineReasonSchema>

export const BiEngineStatisticsSchema = z
  .object({
    accelerationMode: z
      .enum([
        'BI_ENGINE_ACCELERATION_MODE_UNSPECIFIED',
        'BI_ENGINE_DISABLED',
        'PARTIAL_INPUT',
        'FULL_INPUT',
        'FULL_QUERY',
      ])
      .meta({
        description:
          'Output only. Specifies which mode of BI Engine acceleration was performed (if any).',
        readOnly: true,
      })
      .exactOptional(),
    biEngineMode: z
      .enum(['ACCELERATION_MODE_UNSPECIFIED', 'DISABLED', 'PARTIAL', 'FULL'])
      .meta({
        description:
          'Output only. Specifies which mode of BI Engine acceleration was performed (if any).',
        readOnly: true,
      })
      .exactOptional(),
    biEngineReasons: z
      .array(BiEngineReasonSchema)
      .meta({
        description:
          'In case of DISABLED or PARTIAL bi_engine_mode, these contain the explanatory reasons as to why BI Engine could not accelerate. In case the full query was accelerated, this field is not populated.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Statistics for a BI Engine specific query. Populated as part of JobStatistics2',
  })

export type BiEngineStatistics = z.infer<typeof BiEngineStatisticsSchema>

export const BigLakeConfigurationSchema = z
  .object({
    connectionId: z
      .string()
      .meta({
        description:
          'Required. The connection specifying the credentials to be used to read and write to external storage, such as Cloud Storage. The connection_id can have the form "<project\\_id>.<location\\_id>.<connection\\_id>" or "projects/<project\\_id>/locations/<location\\_id>/connections/<connection\\_id>".',
      })
      .exactOptional(),
    fileFormat: z
      .enum(['FILE_FORMAT_UNSPECIFIED', 'PARQUET'])
      .meta({ description: 'Required. The file format the table data is stored in.' })
      .exactOptional(),
    storageUri: z
      .string()
      .meta({
        description:
          'Required. The fully qualified location prefix of the external folder where table data is stored. The \'*\' wildcard character is not allowed. The URI should be in the format "gs://bucket/path_to_table/"',
      })
      .exactOptional(),
    tableFormat: z
      .enum(['TABLE_FORMAT_UNSPECIFIED', 'ICEBERG'])
      .meta({
        description: 'Required. The table format the metadata only snapshots are stored in.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for BigLake managed tables.' })

export type BigLakeConfiguration = z.infer<typeof BigLakeConfigurationSchema>

export const BigQueryModelTrainingSchema = z.object({
  currentIteration: z.int32().meta({ description: 'Deprecated.' }).exactOptional(),
  expectedTotalIterations: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
})

export type BigQueryModelTraining = z.infer<typeof BigQueryModelTrainingSchema>

export const BigtableColumnSchema = z
  .object({
    encoding: z
      .string()
      .meta({
        description:
          "Optional. The encoding of the values when the type is not STRING. Acceptable encoding values are: TEXT - indicates values are alphanumeric text strings. BINARY - indicates values are encoded using HBase Bytes.toBytes family of functions. 'encoding' can also be set at the column family level. However, the setting at this level takes precedence if 'encoding' is set at both levels.",
      })
      .exactOptional(),
    fieldName: z
      .string()
      .meta({
        description:
          'Optional. If the qualifier is not a valid BigQuery field identifier i.e. does not match a-zA-Z*, a valid identifier must be provided as the column field name and is used as field name in queries.',
      })
      .exactOptional(),
    onlyReadLatest: z
      .boolean()
      .meta({
        description:
          "Optional. If this is set, only the latest version of value in this column are exposed. 'onlyReadLatest' can also be set at the column family level. However, the setting at this level takes precedence if 'onlyReadLatest' is set at both levels.",
      })
      .exactOptional(),
    qualifierEncoded: z
      .string()
      .meta({
        description:
          '[Required] Qualifier of the column. Columns in the parent column family that has this exact qualifier are exposed as . field. If the qualifier is valid UTF-8 string, it can be specified in the qualifier_string field. Otherwise, a base-64 encoded value must be set to qualifier_encoded. The column field name is the same as the column qualifier. However, if the qualifier is not a valid BigQuery field identifier i.e. does not match a-zA-Z*, a valid identifier must be provided as field_name.',
      })
      .exactOptional(),
    qualifierString: z.string().meta({ description: 'Qualifier string.' }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          "Optional. The type to convert the value in cells of this column. The values are expected to be encoded using HBase Bytes.toBytes function when using the BINARY encoding value. Following BigQuery types are allowed (case-sensitive): * BYTES * STRING * INTEGER * FLOAT * BOOLEAN * JSON Default type is BYTES. 'type' can also be set at the column family level. However, the setting at this level takes precedence if 'type' is set at both levels.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Information related to a Bigtable column.' })

export type BigtableColumn = z.infer<typeof BigtableColumnSchema>

export const BigtableColumnFamilySchema = z
  .object({
    columns: z
      .array(BigtableColumnSchema)
      .meta({
        description:
          'Optional. Lists of columns that should be exposed as individual fields as opposed to a list of (column name, value) pairs. All columns whose qualifier matches a qualifier in this list can be accessed as .. Other columns can be accessed as a list through .Column field.',
      })
      .exactOptional(),
    encoding: z
      .string()
      .meta({
        description:
          "Optional. The encoding of the values when the type is not STRING. Acceptable encoding values are: TEXT - indicates values are alphanumeric text strings. BINARY - indicates values are encoded using HBase Bytes.toBytes family of functions. This can be overridden for a specific column by listing that column in 'columns' and specifying an encoding for it.",
      })
      .exactOptional(),
    familyId: z.string().meta({ description: 'Identifier of the column family.' }).exactOptional(),
    onlyReadLatest: z
      .boolean()
      .meta({
        description:
          "Optional. If this is set only the latest version of value are exposed for all columns in this column family. This can be overridden for a specific column by listing that column in 'columns' and specifying a different setting for that column.",
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          "Optional. The type to convert the value in cells of this column family. The values are expected to be encoded using HBase Bytes.toBytes function when using the BINARY encoding value. Following BigQuery types are allowed (case-sensitive): * BYTES * STRING * INTEGER * FLOAT * BOOLEAN * JSON Default type is BYTES. This can be overridden for a specific column by listing that column in 'columns' and specifying a type for it.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Information related to a Bigtable column family.' })

export type BigtableColumnFamily = z.infer<typeof BigtableColumnFamilySchema>

export const BigtableOptionsSchema = z
  .object({
    columnFamilies: z
      .array(BigtableColumnFamilySchema)
      .meta({
        description:
          "Optional. List of column families to expose in the table schema along with their types. This list restricts the column families that can be referenced in queries and specifies their value types. You can use this list to do type conversions - see the 'type' field for more details. If you leave this list empty, all column families are present in the table schema and their values are read as BYTES. During a query only the column families referenced in that query are read from Bigtable.",
      })
      .exactOptional(),
    ignoreUnspecifiedColumnFamilies: z
      .boolean()
      .meta({
        description:
          'Optional. If field is true, then the column families that are not specified in columnFamilies list are not exposed in the table schema. Otherwise, they are read with BYTES type values. The default value is false.',
      })
      .exactOptional(),
    outputColumnFamiliesAsJson: z
      .boolean()
      .meta({
        description:
          'Optional. If field is true, then each column family will be read as a single JSON column. Otherwise they are read as a repeated cell structure containing timestamp/value tuples. The default value is false.',
      })
      .exactOptional(),
    readRowkeyAsString: z
      .boolean()
      .meta({
        description:
          'Optional. If field is true, then the rowkey column families will be read and converted to string. Otherwise they are read with BYTES type values and users need to manually cast them with CAST if necessary. The default value is false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options specific to Google Cloud Bigtable data sources.' })

export type BigtableOptions = z.infer<typeof BigtableOptionsSchema>

export const BinaryConfusionMatrixSchema = z
  .object({
    accuracy: z
      .number()
      .meta({ description: 'The fraction of predictions given the correct label.' })
      .exactOptional(),
    f1Score: z
      .number()
      .meta({ description: 'The equally weighted average of recall and precision.' })
      .exactOptional(),
    falseNegatives: z
      .string()
      .meta({ description: 'Number of false samples predicted as false.' })
      .exactOptional(),
    falsePositives: z
      .string()
      .meta({ description: 'Number of false samples predicted as true.' })
      .exactOptional(),
    positiveClassThreshold: z
      .number()
      .meta({ description: 'Threshold value used when computing each of the following metric.' })
      .exactOptional(),
    precision: z
      .number()
      .meta({
        description: 'The fraction of actual positive predictions that had positive actual labels.',
      })
      .exactOptional(),
    recall: z
      .number()
      .meta({
        description:
          'The fraction of actual positive labels that were given a positive prediction.',
      })
      .exactOptional(),
    trueNegatives: z
      .string()
      .meta({ description: 'Number of true samples predicted as false.' })
      .exactOptional(),
    truePositives: z
      .string()
      .meta({ description: 'Number of true samples predicted as true.' })
      .exactOptional(),
  })
  .meta({ description: 'Confusion matrix for binary classification models.' })

export type BinaryConfusionMatrix = z.infer<typeof BinaryConfusionMatrixSchema>

export const BinaryClassificationMetricsSchema = z
  .object({
    aggregateClassificationMetrics: AggregateClassificationMetricsSchema.meta({
      description: 'Aggregate classification metrics.',
    }).exactOptional(),
    binaryConfusionMatrixList: z
      .array(BinaryConfusionMatrixSchema)
      .meta({ description: 'Binary confusion matrix at multiple thresholds.' })
      .exactOptional(),
    negativeLabel: z
      .string()
      .meta({ description: 'Label representing the negative class.' })
      .exactOptional(),
    positiveLabel: z
      .string()
      .meta({ description: 'Label representing the positive class.' })
      .exactOptional(),
  })
  .meta({ description: 'Evaluation metrics for binary classification/classifier models.' })

export type BinaryClassificationMetrics = z.infer<typeof BinaryClassificationMetricsSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const BqmlIterationResultSchema = z.object({
  durationMs: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
  evalLoss: z.number().meta({ description: 'Deprecated.' }).exactOptional(),
  index: z.int32().meta({ description: 'Deprecated.' }).exactOptional(),
  learnRate: z.number().meta({ description: 'Deprecated.' }).exactOptional(),
  trainingLoss: z.number().meta({ description: 'Deprecated.' }).exactOptional(),
})

export type BqmlIterationResult = z.infer<typeof BqmlIterationResultSchema>

export const BqmlTrainingRunSchema = z.object({
  iterationResults: z
    .array(BqmlIterationResultSchema)
    .meta({ description: 'Deprecated.' })
    .exactOptional(),
  startTime: z.iso.datetime({ offset: true }).meta({ description: 'Deprecated.' }).exactOptional(),
  state: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
  trainingOptions: z
    .object({
      earlyStop: z.boolean().exactOptional(),
      l1Reg: z.number().exactOptional(),
      l2Reg: z.number().exactOptional(),
      learnRate: z.number().exactOptional(),
      learnRateStrategy: z.string().exactOptional(),
      lineSearchInitLearnRate: z.number().exactOptional(),
      maxIteration: z.string().exactOptional(),
      minRelProgress: z.number().exactOptional(),
      warmStart: z.boolean().exactOptional(),
    })
    .meta({ description: 'Deprecated.' })
    .exactOptional(),
})

export type BqmlTrainingRun = z.infer<typeof BqmlTrainingRunSchema>

export const CategoryCountSchema = z
  .object({
    category: z.string().meta({ description: 'The name of category.' }).exactOptional(),
    count: z
      .string()
      .meta({
        description: 'The count of training samples matching the category within the cluster.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the count of a single category within the cluster.' })

export type CategoryCount = z.infer<typeof CategoryCountSchema>

export const CategoricalValueSchema = z
  .object({
    categoryCounts: z
      .array(CategoryCountSchema)
      .meta({
        description:
          'Counts of all categories for the categorical feature. If there are more than ten categories, we return top ten (by count) and return one more CategoryCount with category "_OTHER_" and count as aggregate counts of remaining categories.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Representative value of a categorical feature.' })

export type CategoricalValue = z.infer<typeof CategoricalValueSchema>

export const TableReferenceSchema = z.object({
  datasetId: z
    .string()
    .meta({ description: 'Required. The ID of the dataset containing this table.' })
    .exactOptional(),
  projectId: z
    .string()
    .meta({ description: 'Required. The ID of the project containing this table.' })
    .exactOptional(),
  tableId: z
    .string()
    .meta({
      description:
        'Required. The ID of the table. The ID can contain Unicode characters in category L (letter), M (mark), N (number), Pc (connector, including underscore), Pd (dash), and Zs (space). For more information, see [General Category](https://wikipedia.org/wiki/Unicode_character_property#General_Category). The maximum length is 1,024 characters. Certain operations allow suffixing of the table ID with a partition decorator, such as `sample_table$20190123`.',
    })
    .exactOptional(),
})

export type TableReference = z.infer<typeof TableReferenceSchema>

export const CloneDefinitionSchema = z
  .object({
    baseTableReference: TableReferenceSchema.meta({
      description: 'Required. Reference describing the ID of the table that was cloned.',
    }).exactOptional(),
    cloneTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Required. The time at which the base table was cloned. This value is reported in the JSON response using RFC3339 format.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about base table and clone time of a table clone.' })

export type CloneDefinition = z.infer<typeof CloneDefinitionSchema>

export const FeatureValueSchema = z
  .object({
    categoricalValue: CategoricalValueSchema.meta({
      description: 'The categorical feature value.',
    }).exactOptional(),
    featureColumn: z.string().meta({ description: 'The feature column name.' }).exactOptional(),
    numericalValue: z
      .number()
      .meta({
        description: 'The numerical feature value. This is the centroid value for this feature.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Representative value of a single feature within the cluster.' })

export type FeatureValue = z.infer<typeof FeatureValueSchema>

export const ClusterSchema = z
  .object({
    centroidId: z.string().meta({ description: 'Centroid id.' }).exactOptional(),
    count: z
      .string()
      .meta({ description: 'Count of training data rows that were assigned to this cluster.' })
      .exactOptional(),
    featureValues: z
      .array(FeatureValueSchema)
      .meta({ description: 'Values of highly variant features for this cluster.' })
      .exactOptional(),
  })
  .meta({ description: 'Message containing the information about one cluster.' })

export type Cluster = z.infer<typeof ClusterSchema>

export const ClusterInfoSchema = z
  .object({
    centroidId: z.string().meta({ description: 'Centroid id.' }).exactOptional(),
    clusterRadius: z
      .number()
      .meta({
        description:
          'Cluster radius, the average distance from centroid to each point assigned to the cluster.',
      })
      .exactOptional(),
    clusterSize: z
      .string()
      .meta({ description: 'Cluster size, the total number of points assigned to the cluster.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about a single cluster for clustering model.' })

export type ClusterInfo = z.infer<typeof ClusterInfoSchema>

export const ClusteringSchema = z
  .object({
    fields: z
      .array(z.string())
      .meta({
        description:
          'One or more fields on which data should be clustered. Only top-level, non-repeated, simple-type fields are supported. The ordering of the clustering fields should be prioritized from most to least important for filtering purposes. Additional information on limitations can be found here: https://cloud.google.com/bigquery/docs/creating-clustered-tables#limitations',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configures table clustering.' })

export type Clustering = z.infer<typeof ClusteringSchema>

export const ClusteringMetricsSchema = z
  .object({
    clusters: z
      .array(ClusterSchema)
      .meta({ description: 'Information for all clusters.' })
      .exactOptional(),
    daviesBouldinIndex: z.number().meta({ description: 'Davies-Bouldin index.' }).exactOptional(),
    meanSquaredDistance: z
      .number()
      .meta({
        description: 'Mean of squared distances between each sample to its cluster centroid.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Evaluation metrics for clustering models.' })

export type ClusteringMetrics = z.infer<typeof ClusteringMetricsSchema>

export const EntrySchema = z
  .object({
    itemCount: z
      .string()
      .meta({ description: 'Number of items being predicted as this label.' })
      .exactOptional(),
    predictedLabel: z
      .string()
      .meta({
        description:
          'The predicted label. For confidence_threshold > 0, we will also add an entry indicating the number of items under the confidence threshold.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single entry in the confusion matrix.' })

export type Entry = z.infer<typeof EntrySchema>

export const RowSchema = z
  .object({
    actualLabel: z
      .string()
      .meta({ description: 'The original label of this row.' })
      .exactOptional(),
    entries: z
      .array(EntrySchema)
      .meta({ description: 'Info describing predicted label distribution.' })
      .exactOptional(),
  })
  .meta({ description: 'A single row in the confusion matrix.' })

export type Row = z.infer<typeof RowSchema>

export const ConfusionMatrixSchema = z
  .object({
    confidenceThreshold: z
      .number()
      .meta({
        description:
          'Confidence threshold used when computing the entries of the confusion matrix.',
      })
      .exactOptional(),
    rows: z.array(RowSchema).meta({ description: 'One row per actual label.' }).exactOptional(),
  })
  .meta({ description: 'Confusion matrix for multi-class classification models.' })

export type ConfusionMatrix = z.infer<typeof ConfusionMatrixSchema>

export const ConnectionPropertySchema = z
  .object({
    key: z.string().meta({ description: 'The key of the property to set.' }).exactOptional(),
    value: z.string().meta({ description: 'The value of the property to set.' }).exactOptional(),
  })
  .meta({
    description:
      'A connection-level property to customize query behavior. Under JDBC, these correspond directly to connection properties passed to the DriverManager. Under ODBC, these correspond to properties in the connection string. Currently supported connection properties: * **dataset_project_id**: represents the default project for datasets that are used in the query. Setting the system variable `@@dataset_project_id` achieves the same behavior. For more information about system variables, see: https://cloud.google.com/bigquery/docs/reference/system-variables * **time_zone**: represents the default timezone used to run the query. * **session_id**: associates the query with a given session. * **query_label**: associates the query with a given job label. If set, all subsequent queries in a script or session will have this label. For the format in which a you can specify a query label, see labels in the JobConfiguration resource type: https://cloud.google.com/bigquery/docs/reference/rest/v2/Job#jobconfiguration Additional properties are allowed, but ignored. Specifying multiple connection properties with the same key returns an error.',
  })

export type ConnectionProperty = z.infer<typeof ConnectionPropertySchema>

export const CsvOptionsSchema = z
  .object({
    allowJaggedRows: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates if BigQuery should accept rows that are missing trailing optional columns. If true, BigQuery treats missing trailing columns as null values. If false, records with missing trailing columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false.',
      })
      .exactOptional(),
    allowQuotedNewlines: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates if BigQuery should allow quoted data sections that contain newline characters in a CSV file. The default value is false.',
      })
      .exactOptional(),
    encoding: z
      .string()
      .meta({
        description:
          'Optional. The character encoding of the data. The supported values are UTF-8, ISO-8859-1, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8. BigQuery decodes the data after the raw, binary data has been split using the values of the quote and fieldDelimiter properties.',
      })
      .exactOptional(),
    fieldDelimiter: z
      .string()
      .meta({
        description:
          'Optional. The separator character for fields in a CSV file. The separator is interpreted as a single byte. For files encoded in ISO-8859-1, any single character can be used as a separator. For files encoded in UTF-8, characters represented in decimal range 1-127 (U+0001-U+007F) can be used without any modification. UTF-8 characters encoded with multiple bytes (i.e. U+0080 and above) will have only the first byte used for separating fields. The remaining bytes will be treated as a part of the field. BigQuery also supports the escape sequence "\\t" (U+0009) to specify a tab separator. The default value is comma (",", U+002C).',
      })
      .exactOptional(),
    nullMarker: z
      .string()
      .meta({
        description:
          '[Optional] A custom string that will represent a NULL value in CSV import data.',
      })
      .exactOptional(),
    preserveAsciiControlCharacters: z
      .boolean()
      .meta({
        description:
          "Optional. Indicates if the embedded ASCII control characters (the first 32 characters in the ASCII-table, from '\\x00' to '\\x1F') are preserved.",
      })
      .exactOptional(),
    quote: z
      .string()
      .regex(/.?/)
      .default('"')
      .meta({
        description:
          'Optional. The value that is used to quote data sections in a CSV file. BigQuery converts the string to ISO-8859-1 encoding, and then uses the first byte of the encoded string to split the data in its raw, binary state. The default value is a double-quote ("). If your data does not contain quoted sections, set the property value to an empty string. If your data contains quoted newline characters, you must also set the allowQuotedNewlines property to true. To include the specific quote character within a quoted value, precede it with an additional matching quote character. For example, if you want to escape the default character \' " \', use \' "" \'.',
      })
      .exactOptional(),
    skipLeadingRows: z
      .string()
      .meta({
        description:
          'Optional. The number of rows at the top of a CSV file that BigQuery will skip when reading the data. The default value is 0. This property is useful if you have header rows in the file that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information related to a CSV data source.' })

export type CsvOptions = z.infer<typeof CsvOptionsSchema>

export const DataFormatOptionsSchema = z
  .object({
    useInt64Timestamp: z
      .boolean()
      .meta({ description: 'Optional. Output timestamp as usec int64. Default is false.' })
      .exactOptional(),
  })
  .meta({ description: 'Options for data format adjustments.' })

export type DataFormatOptions = z.infer<typeof DataFormatOptionsSchema>

export const DataMaskingStatisticsSchema = z
  .object({
    dataMaskingApplied: z
      .boolean()
      .meta({ description: 'Whether any accessed data was protected by the data masking.' })
      .exactOptional(),
  })
  .meta({ description: 'Statistics for data-masking.' })

export type DataMaskingStatistics = z.infer<typeof DataMaskingStatisticsSchema>

export const DataSplitResultSchema = z
  .object({
    evaluationTable: TableReferenceSchema.meta({
      description: 'Table reference of the evaluation data after split.',
    }).exactOptional(),
    testTable: TableReferenceSchema.meta({
      description: 'Table reference of the test data after split.',
    }).exactOptional(),
    trainingTable: TableReferenceSchema.meta({
      description: 'Table reference of the training data after split.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Data split result. This contains references to the training and evaluation data tables that were used to train the model.',
  })

export type DataSplitResult = z.infer<typeof DataSplitResultSchema>

export const DatasetReferenceSchema = z.object({
  datasetId: z
    .string()
    .meta({
      description:
        'Required. A unique ID for this dataset, without the project name. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 1,024 characters.',
    })
    .exactOptional(),
  projectId: z
    .string()
    .meta({ description: 'Optional. The ID of the project containing this dataset.' })
    .exactOptional(),
})

export type DatasetReference = z.infer<typeof DatasetReferenceSchema>

export const DatasetAccessEntrySchema = z
  .object({
    dataset: DatasetReferenceSchema.meta({
      description: 'The dataset this entry applies to',
    }).exactOptional(),
    targetTypes: z
      .array(z.enum(['TARGET_TYPE_UNSPECIFIED', 'VIEWS', 'ROUTINES']))
      .meta({
        description:
          'Which resources in the dataset this entry applies to. Currently, only views are supported, but additional target types may be added in the future.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Grants all resources of particular types in a particular dataset read access to the current dataset. Similar to how individually authorized views work, updates to any resource granted through its dataset (including creation of new resources) requires read permission to referenced resources, plus write permission to the authorizing dataset.',
  })

export type DatasetAccessEntry = z.infer<typeof DatasetAccessEntrySchema>

export const RoutineReferenceSchema = z
  .object({
    datasetId: z
      .string()
      .meta({ description: 'Required. The ID of the dataset containing this routine.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Required. The ID of the project containing this routine.' })
      .exactOptional(),
    routineId: z
      .string()
      .meta({
        description:
          'Required. The ID of the routine. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 256 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Id path of a routine.' })

export type RoutineReference = z.infer<typeof RoutineReferenceSchema>

export const EncryptionConfigurationSchema = z.object({
  kmsKeyName: z
    .string()
    .meta({
      description:
        'Optional. Describes the Cloud KMS encryption key that will be used to protect destination BigQuery table. The BigQuery Service Account associated with your project requires access to this encryption key.',
    })
    .exactOptional(),
})

export type EncryptionConfiguration = z.infer<typeof EncryptionConfigurationSchema>

export const ExternalDatasetReferenceSchema = z
  .object({
    connection: z
      .string()
      .meta({
        description:
          'Required. The connection id that is used to access the external_source. Format: projects/{project_id}/locations/{location_id}/connections/{connection_id}',
      })
      .exactOptional(),
    externalSource: z
      .string()
      .meta({ description: 'Required. External source that backs this dataset.' })
      .exactOptional(),
  })
  .meta({ description: 'Configures the access a dataset defined in an external metadata storage.' })

export type ExternalDatasetReference = z.infer<typeof ExternalDatasetReferenceSchema>

export const LinkedDatasetSourceSchema = z
  .object({
    sourceDataset: DatasetReferenceSchema.meta({
      description: 'The source dataset reference contains project numbers and not project ids.',
    }).exactOptional(),
  })
  .meta({ description: 'A dataset source type which refers to another BigQuery dataset.' })

export type LinkedDatasetSource = z.infer<typeof LinkedDatasetSourceSchema>

export const DatasetSchema = z.object({
  access: z
    .array(
      z
        .object({
          dataset: DatasetAccessEntrySchema.meta({
            description:
              '[Pick one] A grant authorizing all resources of a particular type in a particular dataset access to this dataset. Only views are supported for now. The role field is not required when this field is set. If that dataset is deleted and re-created, its access needs to be granted again via an update operation.',
          }).exactOptional(),
          domain: z
            .string()
            .meta({
              description:
                '[Pick one] A domain to grant access to. Any users signed in with the domain specified will be granted the specified access. Example: "example.com". Maps to IAM policy member "domain:DOMAIN".',
            })
            .exactOptional(),
          groupByEmail: z
            .string()
            .meta({
              description:
                '[Pick one] An email address of a Google Group to grant access to. Maps to IAM policy member "group:GROUP".',
            })
            .exactOptional(),
          iamMember: z
            .string()
            .meta({
              description:
                "[Pick one] Some other type of member that appears in the IAM Policy but isn't a user, group, domain, or special group.",
            })
            .exactOptional(),
          role: z
            .string()
            .meta({
              description:
                'An IAM role ID that should be granted to the user, group, or domain specified in this access entry. The following legacy mappings will be applied: OWNER <=> roles/bigquery.dataOwner WRITER <=> roles/bigquery.dataEditor READER <=> roles/bigquery.dataViewer This field will accept any of the above formats, but will return only the legacy format. For example, if you set this field to "roles/bigquery.dataOwner", it will be returned back as "OWNER".',
            })
            .exactOptional(),
          routine: RoutineReferenceSchema.meta({
            description:
              '[Pick one] A routine from a different dataset to grant access to. Queries executed against that routine will have read access to views/tables/routines in this dataset. Only UDF is supported for now. The role field is not required when this field is set. If that routine is updated by any user, access to the routine needs to be granted again via an update operation.',
          }).exactOptional(),
          specialGroup: z
            .string()
            .meta({
              description:
                '[Pick one] A special group to grant access to. Possible values include: projectOwners: Owners of the enclosing project. projectReaders: Readers of the enclosing project. projectWriters: Writers of the enclosing project. allAuthenticatedUsers: All authenticated BigQuery users. Maps to similarly-named IAM members.',
            })
            .exactOptional(),
          userByEmail: z
            .string()
            .meta({
              description:
                '[Pick one] An email address of a user to grant access to. For example: fred@example.com. Maps to IAM policy member "user:EMAIL" or "serviceAccount:EMAIL".',
            })
            .exactOptional(),
          view: TableReferenceSchema.meta({
            description:
              '[Pick one] A view from a different dataset to grant access to. Queries executed against that view will have read access to views/tables/routines in this dataset. The role field is not required when this field is set. If that view is updated by any user, access to the view needs to be granted again via an update operation.',
          }).exactOptional(),
        })
        .meta({ description: 'An object that defines dataset access for an entity.' }),
    )
    .meta({
      description:
        'Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER;',
    })
    .exactOptional(),
  creationTime: z
    .string()
    .meta({
      description:
        'Output only. The time when this dataset was created, in milliseconds since the epoch.',
      readOnly: true,
    })
    .exactOptional(),
  datasetReference: DatasetReferenceSchema.meta({
    description: 'Required. A reference that identifies the dataset.',
  }).exactOptional(),
  defaultCollation: z
    .string()
    .meta({
      description:
        "Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
    })
    .exactOptional(),
  defaultEncryptionConfiguration: EncryptionConfigurationSchema.meta({
    description:
      'The default encryption key for all tables in the dataset. Once this property is set, all newly-created partitioned tables in the dataset will have encryption key set to this value, unless table creation request (or query) overrides the key.',
  }).exactOptional(),
  defaultPartitionExpirationMs: z
    .string()
    .meta({
      description:
        'This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.',
    })
    .exactOptional(),
  defaultRoundingMode: z
    .enum(['ROUNDING_MODE_UNSPECIFIED', 'ROUND_HALF_AWAY_FROM_ZERO', 'ROUND_HALF_EVEN'])
    .meta({
      description:
        "Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.",
    })
    .exactOptional(),
  defaultTableExpirationMs: z
    .string()
    .meta({
      description:
        "Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.",
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Optional. A user-friendly description of the dataset.' })
    .exactOptional(),
  etag: z
    .string()
    .meta({ description: 'Output only. A hash of the resource.', readOnly: true })
    .exactOptional(),
  externalDatasetReference: ExternalDatasetReferenceSchema.meta({
    description:
      'Optional. Reference to a read-only external dataset defined in data catalogs outside of BigQuery. Filled out when the dataset type is EXTERNAL.',
  }).exactOptional(),
  friendlyName: z
    .string()
    .meta({ description: 'Optional. A descriptive name for the dataset.' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.',
      readOnly: true,
    })
    .exactOptional(),
  isCaseInsensitive: z
    .boolean()
    .meta({
      description:
        'Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.',
    })
    .exactOptional(),
  kind: z
    .string()
    .default('bigquery#dataset')
    .meta({ description: 'Output only. The resource type.', readOnly: true })
    .exactOptional(),
  labels: z
    .record(z.string(), z.string())
    .meta({
      description:
        'The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See Creating and Updating Dataset Labels for more information.',
    })
    .exactOptional(),
  lastModifiedTime: z
    .string()
    .meta({
      description:
        'Output only. The date when this dataset was last modified, in milliseconds since the epoch.',
      readOnly: true,
    })
    .exactOptional(),
  linkedDatasetSource: LinkedDatasetSourceSchema.meta({
    description:
      'Optional. The source dataset reference when the dataset is of type LINKED. For all other dataset types it is not set. This field cannot be updated once it is set. Any attempt to update this field using Update and Patch API Operations will be ignored.',
  }).exactOptional(),
  location: z
    .string()
    .meta({
      description:
        'The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
    })
    .exactOptional(),
  maxTimeTravelHours: z
    .string()
    .meta({
      description:
        'Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.',
    })
    .exactOptional(),
  satisfiesPzi: z
    .boolean()
    .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
    .exactOptional(),
  satisfiesPzs: z
    .boolean()
    .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
    .exactOptional(),
  selfLink: z
    .string()
    .meta({
      description:
        'Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.',
      readOnly: true,
    })
    .exactOptional(),
  storageBillingModel: z
    .enum(['STORAGE_BILLING_MODEL_UNSPECIFIED', 'LOGICAL', 'PHYSICAL'])
    .meta({ description: 'Optional. Updates storage_billing_model for the dataset.' })
    .exactOptional(),
  tags: z
    .array(
      z
        .object({
          tagKey: z
            .string()
            .meta({
              description:
                'Required. The namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is org id.',
            })
            .exactOptional(),
          tagValue: z
            .string()
            .meta({
              description: 'Required. The friendly short name of the tag value, e.g. "production".',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'A global tag managed by Resource Manager. https://cloud.google.com/iam/docs/tags-access-control#definitions',
        }),
    )
    .meta({ description: 'Output only. Tags for the Dataset.', readOnly: true })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog. -- *BIGLAKE_METASTORE - dataset that references a database created in BigLakeMetastore service. --',
      readOnly: true,
    })
    .exactOptional(),
})

export type Dataset = z.infer<typeof DatasetSchema>

export const DatasetListSchema = z
  .object({
    datasets: z
      .array(
        z
          .object({
            datasetReference: DatasetReferenceSchema.meta({
              description:
                "The dataset reference. Use this property to access specific parts of the dataset's ID, such as project ID or dataset ID.",
            }).exactOptional(),
            friendlyName: z
              .string()
              .meta({
                description:
                  'An alternate name for the dataset. The friendly name is purely decorative in nature.',
              })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'The fully-qualified, unique, opaque ID of the dataset.' })
              .exactOptional(),
            kind: z
              .string()
              .meta({
                description:
                  'The resource type. This property always returns the value "bigquery#dataset"',
              })
              .exactOptional(),
            labels: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'The labels associated with this dataset. You can use these to organize and group your datasets.',
              })
              .exactOptional(),
            location: z
              .string()
              .meta({ description: 'The geographic location where the dataset resides.' })
              .exactOptional(),
          })
          .meta({
            description:
              'A dataset resource with only a subset of fields, to be returned in a list of datasets.',
          }),
      )
      .meta({
        description:
          'An array of the dataset resources in the project. Each resource contains basic information. For full information about a particular dataset resource, use the Datasets: get method. This property is omitted when there are no datasets in the project.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. A hash value of the results page. You can use this property to determine if the page has changed since the last request.',
        readOnly: true,
      })
      .exactOptional(),
    kind: z
      .string()
      .default('bigquery#datasetList')
      .meta({
        description:
          'Output only. The resource type. This property always returns the value "bigquery#datasetList"',
        readOnly: true,
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be used to request the next results page. This property is omitted on the final results page.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({
        description:
          'A list of skipped locations that were unreachable. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations. Example: "europe-west5"',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response format for a page of results when listing datasets.' })

export type DatasetList = z.infer<typeof DatasetListSchema>

export const DestinationTablePropertiesSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. The description for the destination table. This will only be used if the destination table is newly created. If the table already exists and a value different than the current description is provided, the job will fail.',
      })
      .exactOptional(),
    expirationTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Internal use only.' })
      .exactOptional(),
    friendlyName: z
      .string()
      .meta({
        description:
          'Optional. Friendly name for the destination table. If the table already exists, it should be same as the existing friendly name.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels associated with this table. You can use these to organize and group your tables. This will only be used if the destination table is newly created. If the table already exists and labels are different than the current labels are provided, the job will fail.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Properties for the destination table.' })

export type DestinationTableProperties = z.infer<typeof DestinationTablePropertiesSchema>

export const DimensionalityReductionMetricsSchema = z
  .object({
    totalExplainedVarianceRatio: z
      .number()
      .meta({
        description: 'Total percentage of variance explained by the selected principal components.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Model evaluation metrics for dimensionality reduction models.' })

export type DimensionalityReductionMetrics = z.infer<typeof DimensionalityReductionMetricsSchema>

export const DmlStatisticsSchema = z
  .object({
    deletedRowCount: z
      .string()
      .meta({
        description:
          'Output only. Number of deleted Rows. populated by DML DELETE, MERGE and TRUNCATE statements.',
        readOnly: true,
      })
      .exactOptional(),
    insertedRowCount: z
      .string()
      .meta({
        description:
          'Output only. Number of inserted Rows. Populated by DML INSERT and MERGE statements',
        readOnly: true,
      })
      .exactOptional(),
    updatedRowCount: z
      .string()
      .meta({
        description:
          'Output only. Number of updated Rows. Populated by DML UPDATE and MERGE statements.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Detailed statistics for DML statements' })

export type DmlStatistics = z.infer<typeof DmlStatisticsSchema>

export const DoubleCandidatesSchema = z
  .object({
    candidates: z
      .array(z.number())
      .meta({ description: 'Candidates for the double parameter in increasing order.' })
      .exactOptional(),
  })
  .meta({ description: 'Discrete candidates of a double hyperparameter.' })

export type DoubleCandidates = z.infer<typeof DoubleCandidatesSchema>

export const DoubleRangeSchema = z
  .object({
    max: z.number().meta({ description: 'Max value of the double parameter.' }).exactOptional(),
    min: z.number().meta({ description: 'Min value of the double parameter.' }).exactOptional(),
  })
  .meta({ description: 'Range of a double hyperparameter.' })

export type DoubleRange = z.infer<typeof DoubleRangeSchema>

export const DoubleHparamSearchSpaceSchema = z
  .object({
    candidates: DoubleCandidatesSchema.meta({
      description: 'Candidates of the double hyperparameter.',
    }).exactOptional(),
    range: DoubleRangeSchema.meta({
      description: 'Range of the double hyperparameter.',
    }).exactOptional(),
  })
  .meta({ description: 'Search space for a double hyperparameter.' })

export type DoubleHparamSearchSpace = z.infer<typeof DoubleHparamSearchSpaceSchema>

export const ErrorProtoSchema = z
  .object({
    debugInfo: z
      .string()
      .meta({
        description:
          'Debugging information. This property is internal to Google and should not be used.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({ description: 'Specifies where the error occurred, if present.' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'A human-readable description of the error.' })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'A short error code that summarizes the error.' })
      .exactOptional(),
  })
  .meta({ description: 'Error details.' })

export type ErrorProto = z.infer<typeof ErrorProtoSchema>

export const MultiClassClassificationMetricsSchema = z
  .object({
    aggregateClassificationMetrics: AggregateClassificationMetricsSchema.meta({
      description: 'Aggregate classification metrics.',
    }).exactOptional(),
    confusionMatrixList: z
      .array(ConfusionMatrixSchema)
      .meta({ description: 'Confusion matrix at different thresholds.' })
      .exactOptional(),
  })
  .meta({ description: 'Evaluation metrics for multi-class classification/classifier models.' })

export type MultiClassClassificationMetrics = z.infer<typeof MultiClassClassificationMetricsSchema>

export const RankingMetricsSchema = z
  .object({
    averageRank: z
      .number()
      .meta({
        description:
          'Determines the goodness of a ranking by computing the percentile rank from the predicted confidence and dividing it by the original rank.',
      })
      .exactOptional(),
    meanAveragePrecision: z
      .number()
      .meta({
        description:
          'Calculates a precision per user for all the items by ranking them and then averages all the precisions across all the users.',
      })
      .exactOptional(),
    meanSquaredError: z
      .number()
      .meta({
        description:
          'Similar to the mean squared error computed in regression and explicit recommendation models except instead of computing the rating directly, the output from evaluate is computed against a preference which is 1 or 0 depending on if the rating exists or not.',
      })
      .exactOptional(),
    normalizedDiscountedCumulativeGain: z
      .number()
      .meta({
        description:
          'A metric to determine the goodness of a ranking calculated from the predicted confidence by comparing it to an ideal rank measured by the original ratings.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Evaluation metrics used by weighted-ALS models specified by feedback_type=implicit.',
  })

export type RankingMetrics = z.infer<typeof RankingMetricsSchema>

export const RegressionMetricsSchema = z
  .object({
    meanAbsoluteError: z.number().meta({ description: 'Mean absolute error.' }).exactOptional(),
    meanSquaredError: z.number().meta({ description: 'Mean squared error.' }).exactOptional(),
    meanSquaredLogError: z
      .number()
      .meta({ description: 'Mean squared log error.' })
      .exactOptional(),
    medianAbsoluteError: z.number().meta({ description: 'Median absolute error.' }).exactOptional(),
    rSquared: z
      .number()
      .meta({ description: 'R^2 score. This corresponds to r2_score in ML.EVALUATE.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Evaluation metrics for regression and explicit feedback type matrix factorization models.',
  })

export type RegressionMetrics = z.infer<typeof RegressionMetricsSchema>

export const EvaluationMetricsSchema = z
  .object({
    arimaForecastingMetrics: ArimaForecastingMetricsSchema.meta({
      description: 'Populated for ARIMA models.',
    }).exactOptional(),
    binaryClassificationMetrics: BinaryClassificationMetricsSchema.meta({
      description: 'Populated for binary classification/classifier models.',
    }).exactOptional(),
    clusteringMetrics: ClusteringMetricsSchema.meta({
      description: 'Populated for clustering models.',
    }).exactOptional(),
    dimensionalityReductionMetrics: DimensionalityReductionMetricsSchema.meta({
      description:
        'Evaluation metrics when the model is a dimensionality reduction model, which currently includes PCA.',
    }).exactOptional(),
    multiClassClassificationMetrics: MultiClassClassificationMetricsSchema.meta({
      description: 'Populated for multi-class classification/classifier models.',
    }).exactOptional(),
    rankingMetrics: RankingMetricsSchema.meta({
      description: 'Populated for implicit feedback type matrix factorization models.',
    }).exactOptional(),
    regressionMetrics: RegressionMetricsSchema.meta({
      description:
        'Populated for regression models and explicit feedback type matrix factorization models.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Evaluation metrics of a model. These are either computed on all training data or just the eval data based on whether eval data was used during training. These are not present for imported models.',
  })

export type EvaluationMetrics = z.infer<typeof EvaluationMetricsSchema>

export const ExplainQueryStepSchema = z
  .object({
    kind: z.string().meta({ description: 'Machine-readable operation type.' }).exactOptional(),
    substeps: z
      .array(z.string())
      .meta({ description: 'Human-readable description of the step(s).' })
      .exactOptional(),
  })
  .meta({ description: 'An operation within a stage.' })

export type ExplainQueryStep = z.infer<typeof ExplainQueryStepSchema>

export const ExplainQueryStageSchema = z
  .object({
    completedParallelInputs: z
      .string()
      .meta({ description: 'Number of parallel input segments completed.' })
      .exactOptional(),
    computeMode: z
      .enum(['COMPUTE_MODE_UNSPECIFIED', 'BIGQUERY', 'BI_ENGINE'])
      .meta({ description: 'Output only. Compute mode for this stage.', readOnly: true })
      .exactOptional(),
    computeMsAvg: z
      .string()
      .meta({ description: 'Milliseconds the average shard spent on CPU-bound tasks.' })
      .exactOptional(),
    computeMsMax: z
      .string()
      .meta({ description: 'Milliseconds the slowest shard spent on CPU-bound tasks.' })
      .exactOptional(),
    computeRatioAvg: z
      .number()
      .meta({ description: 'Relative amount of time the average shard spent on CPU-bound tasks.' })
      .exactOptional(),
    computeRatioMax: z
      .number()
      .meta({ description: 'Relative amount of time the slowest shard spent on CPU-bound tasks.' })
      .exactOptional(),
    endMs: z
      .string()
      .meta({ description: 'Stage end time represented as milliseconds since the epoch.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Unique ID for the stage within the plan.' })
      .exactOptional(),
    inputStages: z
      .array(z.string())
      .meta({ description: 'IDs for stages that are inputs to this stage.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Human-readable name for the stage.' }).exactOptional(),
    parallelInputs: z
      .string()
      .meta({ description: 'Number of parallel input segments to be processed' })
      .exactOptional(),
    readMsAvg: z
      .string()
      .meta({ description: 'Milliseconds the average shard spent reading input.' })
      .exactOptional(),
    readMsMax: z
      .string()
      .meta({ description: 'Milliseconds the slowest shard spent reading input.' })
      .exactOptional(),
    readRatioAvg: z
      .number()
      .meta({ description: 'Relative amount of time the average shard spent reading input.' })
      .exactOptional(),
    readRatioMax: z
      .number()
      .meta({ description: 'Relative amount of time the slowest shard spent reading input.' })
      .exactOptional(),
    recordsRead: z
      .string()
      .meta({ description: 'Number of records read into the stage.' })
      .exactOptional(),
    recordsWritten: z
      .string()
      .meta({ description: 'Number of records written by the stage.' })
      .exactOptional(),
    shuffleOutputBytes: z
      .string()
      .meta({ description: 'Total number of bytes written to shuffle.' })
      .exactOptional(),
    shuffleOutputBytesSpilled: z
      .string()
      .meta({ description: 'Total number of bytes written to shuffle and spilled to disk.' })
      .exactOptional(),
    slotMs: z
      .string()
      .meta({ description: 'Slot-milliseconds used by the stage.' })
      .exactOptional(),
    startMs: z
      .string()
      .meta({ description: 'Stage start time represented as milliseconds since the epoch.' })
      .exactOptional(),
    status: z.string().meta({ description: 'Current status for this stage.' }).exactOptional(),
    steps: z
      .array(ExplainQueryStepSchema)
      .meta({
        description:
          'List of operations within the stage in dependency order (approximately chronological).',
      })
      .exactOptional(),
    waitMsAvg: z
      .string()
      .meta({ description: 'Milliseconds the average shard spent waiting to be scheduled.' })
      .exactOptional(),
    waitMsMax: z
      .string()
      .meta({ description: 'Milliseconds the slowest shard spent waiting to be scheduled.' })
      .exactOptional(),
    waitRatioAvg: z
      .number()
      .meta({
        description: 'Relative amount of time the average shard spent waiting to be scheduled.',
      })
      .exactOptional(),
    waitRatioMax: z
      .number()
      .meta({
        description: 'Relative amount of time the slowest shard spent waiting to be scheduled.',
      })
      .exactOptional(),
    writeMsAvg: z
      .string()
      .meta({ description: 'Milliseconds the average shard spent on writing output.' })
      .exactOptional(),
    writeMsMax: z
      .string()
      .meta({ description: 'Milliseconds the slowest shard spent on writing output.' })
      .exactOptional(),
    writeRatioAvg: z
      .number()
      .meta({ description: 'Relative amount of time the average shard spent on writing output.' })
      .exactOptional(),
    writeRatioMax: z
      .number()
      .meta({ description: 'Relative amount of time the slowest shard spent on writing output.' })
      .exactOptional(),
  })
  .meta({ description: 'A single stage of query execution.' })

export type ExplainQueryStage = z.infer<typeof ExplainQueryStageSchema>

export const ExplanationSchema = z
  .object({
    attribution: z.number().meta({ description: 'Attribution of feature.' }).exactOptional(),
    featureName: z
      .string()
      .meta({
        description:
          'The full feature name. For non-numerical features, will be formatted like `.`. Overall size of feature name will always be truncated to first 120 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Explanation for a single feature.' })

export type Explanation = z.infer<typeof ExplanationSchema>

export const ExportDataStatisticsSchema = z
  .object({
    fileCount: z
      .string()
      .meta({
        description: 'Number of destination files generated in case of EXPORT DATA statement only.',
      })
      .exactOptional(),
    rowCount: z
      .string()
      .meta({
        description:
          '[Alpha] Number of destination rows generated in case of EXPORT DATA statement only.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Statistics for the EXPORT DATA statement as part of Query Job. EXTRACT JOB statistics are populated in JobStatistics4.',
  })

export type ExportDataStatistics = z.infer<typeof ExportDataStatisticsSchema>

export const GoogleSheetsOptionsSchema = z
  .object({
    range: z
      .string()
      .meta({
        description:
          'Optional. Range of a sheet to query from. Only used when non-empty. Typical format: sheet_name!top_left_cell_id:bottom_right_cell_id For example: sheet1!A1:B20',
      })
      .exactOptional(),
    skipLeadingRows: z
      .string()
      .meta({
        description:
          'Optional. The number of rows at the top of a sheet that BigQuery will skip when reading the data. The default value is 0. This property is useful if you have header rows that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options specific to Google Sheets data sources.' })

export type GoogleSheetsOptions = z.infer<typeof GoogleSheetsOptionsSchema>

export const HivePartitioningOptionsSchema = z
  .object({
    fields: z
      .array(z.string())
      .meta({
        description:
          'Output only. For permanent external tables, this field is populated with the hive partition keys in the order they were inferred. The types of the partition keys can be deduced by checking the table schema (which will include the partition keys). Not every API will populate this field in the output. For example, Tables.Get will populate it, but Tables.List will not contain this field.',
        readOnly: true,
      })
      .exactOptional(),
    mode: z
      .string()
      .meta({
        description:
          'Optional. When set, what mode of hive partitioning to use when reading data. The following modes are supported: * AUTO: automatically infer partition key name(s) and type(s). * STRINGS: automatically infer partition key name(s). All types are strings. * CUSTOM: partition key schema is encoded in the source URI prefix. Not all storage formats support hive partitioning. Requesting hive partitioning on an unsupported format will lead to an error. Currently supported formats are: JSON, CSV, ORC, Avro and Parquet.',
      })
      .exactOptional(),
    requirePartitionFilter: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified. Note that this field should only be true when creating a permanent external table or querying a temporary external table. Hive-partitioned loads with require_partition_filter explicitly set to true will fail.',
      })
      .exactOptional(),
    sourceUriPrefix: z
      .string()
      .meta({
        description:
          'Optional. When hive partition detection is requested, a common prefix for all source uris must be required. The prefix must end immediately before the partition key encoding begins. For example, consider files following this data layout: gs://bucket/path_to_table/dt=2019-06-01/country=USA/id=7/file.avro gs://bucket/path_to_table/dt=2019-05-31/country=CA/id=3/file.avro When hive partitioning is requested with either AUTO or STRINGS detection, the common prefix can be either of gs://bucket/path_to_table or gs://bucket/path_to_table/. CUSTOM detection requires encoding the partitioning schema immediately after the common prefix. For CUSTOM, any of * gs://bucket/path_to_table/{dt:DATE}/{country:STRING}/{id:INTEGER} * gs://bucket/path_to_table/{dt:STRING}/{country:STRING}/{id:INTEGER} * gs://bucket/path_to_table/{dt:DATE}/{country:STRING}/{id:STRING} would all be valid source URI prefixes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for configuring hive partitioning detect.' })

export type HivePartitioningOptions = z.infer<typeof HivePartitioningOptionsSchema>

export const JsonOptionsSchema = z
  .object({
    encoding: z
      .string()
      .meta({
        description:
          'Optional. The character encoding of the data. The supported values are UTF-8, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Json Options for load and make external tables.' })

export type JsonOptions = z.infer<typeof JsonOptionsSchema>

export const ParquetOptionsSchema = z
  .object({
    enableListInference: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether to use schema inference specifically for Parquet LIST logical type.',
      })
      .exactOptional(),
    enumAsString: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether to infer Parquet ENUM logical type as STRING instead of BYTES by default.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parquet Options for load and make external tables.' })

export type ParquetOptions = z.infer<typeof ParquetOptionsSchema>

type TableFieldSchemaType = {
  categories?: { names?: string[] }
  collation?: string
  defaultValueExpression?: string
  description?: string
  fields?: TableFieldSchemaType[]
  maxLength?: string
  mode?: string
  name?: string
  policyTags?: { names?: string[] }
  precision?: string
  rangeElementType?: { type?: string }
  roundingMode?: 'ROUNDING_MODE_UNSPECIFIED' | 'ROUND_HALF_AWAY_FROM_ZERO' | 'ROUND_HALF_EVEN'
  scale?: string
  type?: string
}

export const TableFieldSchemaSchema: z.ZodType<TableFieldSchemaType> = z
  .object({
    categories: z
      .object({ names: z.array(z.string()).meta({ description: 'Deprecated.' }).exactOptional() })
      .meta({ description: 'Deprecated.' })
      .exactOptional(),
    collation: z
      .string()
      .meta({
        description:
          "Optional. Field collation can be set only when the type of field is STRING. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
      })
      .exactOptional(),
    defaultValueExpression: z
      .string()
      .meta({
        description:
          'Optional. A SQL expression to specify the [default value] (https://cloud.google.com/bigquery/docs/default-values) for this field.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional. The field description. The maximum length is 1,024 characters.',
      })
      .exactOptional(),
    fields: z
      .array(z.lazy(() => TableFieldSchemaSchema))
      .meta({
        description:
          'Optional. Describes the nested schema fields if the type property is set to RECORD.',
      })
      .exactOptional(),
    maxLength: z
      .string()
      .meta({
        description:
          'Optional. Maximum length of values of this field for STRINGS or BYTES. If max_length is not specified, no maximum length constraint is imposed on this field. If type = "STRING", then max_length represents the maximum UTF-8 length of strings in this field. If type = "BYTES", then max_length represents the maximum number of bytes in this field. It is invalid to set this field if type ≠ "STRING" and ≠ "BYTES".',
      })
      .exactOptional(),
    mode: z
      .string()
      .meta({
        description:
          'Optional. The field mode. Possible values include NULLABLE, REQUIRED and REPEATED. The default value is NULLABLE.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The field name. The name must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_), and must start with a letter or underscore. The maximum length is 300 characters.',
      })
      .exactOptional(),
    policyTags: z
      .object({
        names: z
          .array(z.string())
          .meta({
            description:
              'A list of policy tag resource names. For example, "projects/1/locations/eu/taxonomies/2/policyTags/3". At most 1 policy tag is currently allowed.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Optional. The policy tags attached to this field, used for field-level access control. If not set, defaults to empty policy_tags.',
      })
      .exactOptional(),
    precision: z
      .string()
      .meta({
        description:
          'Optional. Precision (maximum number of total digits in base 10) and scale (maximum number of digits in the fractional part in base 10) constraints for values of this field for NUMERIC or BIGNUMERIC. It is invalid to set precision or scale if type ≠ "NUMERIC" and ≠ "BIGNUMERIC". If precision and scale are not specified, no value range constraint is imposed on this field insofar as values are permitted by the type. Values of this NUMERIC or BIGNUMERIC field must be in this range when: * Precision (P) and scale (S) are specified: [-10P-S + 10-S, 10P-S - 10-S] * Precision (P) is specified but not scale (and thus scale is interpreted to be equal to zero): [-10P + 1, 10P - 1]. Acceptable values for precision and scale if both are specified: * If type = "NUMERIC": 1 ≤ precision - scale ≤ 29 and 0 ≤ scale ≤ 9. * If type = "BIGNUMERIC": 1 ≤ precision - scale ≤ 38 and 0 ≤ scale ≤ 38. Acceptable values for precision if only precision is specified but not scale (and thus scale is interpreted to be equal to zero): * If type = "NUMERIC": 1 ≤ precision ≤ 29. * If type = "BIGNUMERIC": 1 ≤ precision ≤ 38. If scale is specified but not precision, then it is invalid.',
      })
      .exactOptional(),
    rangeElementType: z
      .object({
        type: z
          .string()
          .meta({
            description: 'Required. The type of a field element. See TableFieldSchema.type.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Represents the type of a field element.' })
      .exactOptional(),
    roundingMode: z
      .enum(['ROUNDING_MODE_UNSPECIFIED', 'ROUND_HALF_AWAY_FROM_ZERO', 'ROUND_HALF_EVEN'])
      .meta({
        description:
          'Optional. Specifies the rounding mode to be used when storing values of NUMERIC and BIGNUMERIC type.',
      })
      .exactOptional(),
    scale: z
      .string()
      .meta({ description: 'Optional. See documentation for precision.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Required. The field data type. Possible values include: * STRING * BYTES * INTEGER (or INT64) * FLOAT (or FLOAT64) * BOOLEAN (or BOOL) * TIMESTAMP * DATE * TIME * DATETIME * GEOGRAPHY * NUMERIC * BIGNUMERIC * JSON * RECORD (or STRUCT) Use of RECORD/STRUCT indicates that the field contains a nested schema.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A field in TableSchema' })

export type TableFieldSchema = z.infer<typeof TableFieldSchemaSchema>

export const TableSchemaSchema = z
  .object({
    fields: z
      .array(TableFieldSchemaSchema)
      .meta({ description: 'Describes the fields in a table.' })
      .exactOptional(),
  })
  .meta({ description: 'Schema of a table' })

export type TableSchema = z.infer<typeof TableSchemaSchema>

export const ExternalDataConfigurationSchema = z.object({
  autodetect: z
    .boolean()
    .meta({
      description:
        'Try to detect schema and format options automatically. Any option specified explicitly will be honored.',
    })
    .exactOptional(),
  avroOptions: AvroOptionsSchema.meta({
    description: 'Optional. Additional properties to set if sourceFormat is set to AVRO.',
  }).exactOptional(),
  bigtableOptions: BigtableOptionsSchema.meta({
    description: 'Optional. Additional options if sourceFormat is set to BIGTABLE.',
  }).exactOptional(),
  compression: z
    .string()
    .meta({
      description:
        'Optional. The compression type of the data source. Possible values include GZIP and NONE. The default value is NONE. This setting is ignored for Google Cloud Bigtable, Google Cloud Datastore backups, Avro, ORC and Parquet formats. An empty string is an invalid value.',
    })
    .exactOptional(),
  connectionId: z
    .string()
    .meta({
      description:
        'Optional. The connection specifying the credentials to be used to read external storage, such as Azure Blob, Cloud Storage, or S3. The connection_id can have the form "<project\\_id>.<location\\_id>.<connection\\_id>" or "projects/<project\\_id>/locations/<location\\_id>/connections/<connection\\_id>".',
    })
    .exactOptional(),
  csvOptions: CsvOptionsSchema.meta({
    description: 'Optional. Additional properties to set if sourceFormat is set to CSV.',
  }).exactOptional(),
  decimalTargetTypes: z
    .array(z.enum(['DECIMAL_TARGET_TYPE_UNSPECIFIED', 'NUMERIC', 'BIGNUMERIC', 'STRING']))
    .meta({
      description:
        'Defines the list of possible SQL data types to which the source decimal values are converted. This list and the precision and the scale parameters of the decimal field determine the target type. In the order of NUMERIC, BIGNUMERIC, and STRING, a type is picked if it is in the specified list and if it supports the precision and the scale. STRING supports all precision and scale values. If none of the listed types supports the precision and the scale, the type supporting the widest range in the specified list is picked, and if a value exceeds the supported range when reading the data, an error will be thrown. Example: Suppose the value of this field is ["NUMERIC", "BIGNUMERIC"]. If (precision,scale) is: * (38,9) -> NUMERIC; * (39,9) -> BIGNUMERIC (NUMERIC cannot hold 30 integer digits); * (38,10) -> BIGNUMERIC (NUMERIC cannot hold 10 fractional digits); * (76,38) -> BIGNUMERIC; * (77,38) -> BIGNUMERIC (error if value exeeds supported range). This field cannot contain duplicate types. The order of the types in this field is ignored. For example, ["BIGNUMERIC", "NUMERIC"] is the same as ["NUMERIC", "BIGNUMERIC"] and NUMERIC always takes precedence over BIGNUMERIC. Defaults to ["NUMERIC", "STRING"] for ORC and ["NUMERIC"] for the other file formats.',
    })
    .exactOptional(),
  fileSetSpecType: z
    .enum([
      'FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH',
      'FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST',
    ])
    .meta({
      description:
        'Optional. Specifies how source URIs are interpreted for constructing the file set to load. By default source URIs are expanded against the underlying storage. Other options include specifying manifest files. Only applicable to object storage systems.',
    })
    .exactOptional(),
  googleSheetsOptions: GoogleSheetsOptionsSchema.meta({
    description: 'Optional. Additional options if sourceFormat is set to GOOGLE_SHEETS.',
  }).exactOptional(),
  hivePartitioningOptions: HivePartitioningOptionsSchema.meta({
    description:
      'Optional. When set, configures hive partitioning support. Not all storage formats support hive partitioning -- requesting hive partitioning on an unsupported format will lead to an error, as will providing an invalid specification.',
  }).exactOptional(),
  ignoreUnknownValues: z
    .boolean()
    .meta({
      description:
        "Optional. Indicates if BigQuery should allow extra values that are not represented in the table schema. If true, the extra values are ignored. If false, records with extra columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. The sourceFormat property determines what BigQuery treats as an extra value: CSV: Trailing columns JSON: Named values that don't match any column names Google Cloud Bigtable: This setting is ignored. Google Cloud Datastore backups: This setting is ignored. Avro: This setting is ignored. ORC: This setting is ignored. Parquet: This setting is ignored.",
    })
    .exactOptional(),
  jsonExtension: z
    .enum(['JSON_EXTENSION_UNSPECIFIED', 'GEOJSON'])
    .meta({
      description:
        'Optional. Load option to be used together with source_format newline-delimited JSON to indicate that a variant of JSON is being loaded. To load newline-delimited GeoJSON, specify GEOJSON (and source_format must be set to NEWLINE_DELIMITED_JSON).',
    })
    .exactOptional(),
  jsonOptions: JsonOptionsSchema.meta({
    description: 'Optional. Additional properties to set if sourceFormat is set to JSON.',
  }).exactOptional(),
  maxBadRecords: z
    .int32()
    .meta({
      description:
        'Optional. The maximum number of bad records that BigQuery can ignore when reading data. If the number of bad records exceeds this value, an invalid error is returned in the job result. The default value is 0, which requires that all records are valid. This setting is ignored for Google Cloud Bigtable, Google Cloud Datastore backups, Avro, ORC and Parquet formats.',
    })
    .exactOptional(),
  metadataCacheMode: z
    .enum(['METADATA_CACHE_MODE_UNSPECIFIED', 'AUTOMATIC', 'MANUAL'])
    .meta({
      description:
        'Optional. Metadata Cache Mode for the table. Set this to enable caching of metadata from external data source.',
    })
    .exactOptional(),
  objectMetadata: z
    .enum(['OBJECT_METADATA_UNSPECIFIED', 'DIRECTORY', 'SIMPLE'])
    .meta({
      description:
        'Optional. ObjectMetadata is used to create Object Tables. Object Tables contain a listing of objects (with their metadata) found at the source_uris. If ObjectMetadata is set, source_format should be omitted. Currently SIMPLE is the only supported Object Metadata type.',
    })
    .exactOptional(),
  parquetOptions: ParquetOptionsSchema.meta({
    description: 'Optional. Additional properties to set if sourceFormat is set to PARQUET.',
  }).exactOptional(),
  referenceFileSchemaUri: z
    .string()
    .meta({
      description:
        'Optional. When creating an external table, the user can provide a reference file with the table schema. This is enabled for the following formats: AVRO, PARQUET, ORC.',
    })
    .exactOptional(),
  schema: TableSchemaSchema.meta({
    description:
      'Optional. The schema for the data. Schema is required for CSV and JSON formats if autodetect is not on. Schema is disallowed for Google Cloud Bigtable, Cloud Datastore backups, Avro, ORC and Parquet formats.',
  }).exactOptional(),
  sourceFormat: z
    .string()
    .meta({
      description:
        '[Required] The data format. For CSV files, specify "CSV". For Google sheets, specify "GOOGLE_SHEETS". For newline-delimited JSON, specify "NEWLINE_DELIMITED_JSON". For Avro files, specify "AVRO". For Google Cloud Datastore backups, specify "DATASTORE_BACKUP". For Apache Iceberg tables, specify "ICEBERG". For ORC files, specify "ORC". For Parquet files, specify "PARQUET". [Beta] For Google Cloud Bigtable, specify "BIGTABLE".',
    })
    .exactOptional(),
  sourceUris: z
    .array(z.string())
    .meta({
      description:
        "[Required] The fully-qualified URIs that point to your data in Google Cloud. For Google Cloud Storage URIs: Each URI can contain one '*' wildcard character and it must come after the 'bucket' name. Size limits related to load jobs apply to external data sources. For Google Cloud Bigtable URIs: Exactly one URI can be specified and it has be a fully specified and valid HTTPS URL for a Google Cloud Bigtable table. For Google Cloud Datastore backups, exactly one URI can be specified. Also, the '*' wildcard character is not allowed.",
    })
    .exactOptional(),
})

export type ExternalDataConfiguration = z.infer<typeof ExternalDataConfigurationSchema>

export const ExternalServiceCostSchema = z
  .object({
    bytesBilled: z
      .string()
      .meta({ description: 'External service cost in terms of bigquery bytes billed.' })
      .exactOptional(),
    bytesProcessed: z
      .string()
      .meta({ description: 'External service cost in terms of bigquery bytes processed.' })
      .exactOptional(),
    externalService: z.string().meta({ description: 'External service name.' }).exactOptional(),
    reservedSlotCount: z
      .string()
      .meta({
        description:
          'Non-preemptable reserved slots used for external job. For example, reserved slots for Cloua AI Platform job are the VM usages converted to BigQuery slot with equivalent mount of price.',
      })
      .exactOptional(),
    slotMs: z
      .string()
      .meta({ description: 'External service cost in terms of bigquery slot milliseconds.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The external service cost is a portion of the total cost, these costs are not additive with total_bytes_billed. Moreover, this field only track external service costs that will show up as BigQuery costs (e.g. training BigQuery ML job with google cloud CAIP or Automl Tables services), not other costs which may be accrued by running the query (e.g. reading from Bigtable or Cloud Storage). The external service costs with different billing sku (e.g. CAIP job is charged based on VM usage) are converted to BigQuery billed_bytes and slot_ms with equivalent amount of US dollars. Services may not directly correlate to these metrics, but these are the equivalents for billing purposes. Output only.',
  })

export type ExternalServiceCost = z.infer<typeof ExternalServiceCostSchema>

export const GetPolicyOptionsSchema = z
  .object({
    requestedPolicyVersion: z
      .int32()
      .meta({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GetPolicyOptions = z.infer<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = z
  .object({
    options: GetPolicyOptionsSchema.meta({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `GetIamPolicy` method.' })

export type GetIamPolicyRequest = z.infer<typeof GetIamPolicyRequestSchema>

export const JobReferenceSchema = z
  .object({
    jobId: z
      .string()
      .meta({
        description:
          'Required. The ID of the job. The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-). The maximum length is 1,024 characters.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. The geographic location of the job. The default value is US. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Required. The ID of the project containing this job.' })
      .exactOptional(),
  })
  .meta({ description: 'A job reference is a fully qualified identifier for referring to a job.' })

export type JobReference = z.infer<typeof JobReferenceSchema>

export const TableCellSchema = z.object({ v: z.any().exactOptional() })

export type TableCell = z.infer<typeof TableCellSchema>

export const TableRowSchema = z.object({
  f: z
    .array(TableCellSchema)
    .meta({
      description: 'Represents a single row in the result set, consisting of one or more fields.',
    })
    .exactOptional(),
})

export type TableRow = z.infer<typeof TableRowSchema>

export const GetQueryResultsResponseSchema = z
  .object({
    cacheHit: z
      .boolean()
      .meta({ description: 'Whether the query result was fetched from the query cache.' })
      .exactOptional(),
    errors: z
      .array(ErrorProtoSchema)
      .meta({
        description:
          'Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).',
        readOnly: true,
      })
      .exactOptional(),
    etag: z.string().meta({ description: 'A hash of this response.' }).exactOptional(),
    jobComplete: z
      .boolean()
      .meta({
        description:
          'Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.',
      })
      .exactOptional(),
    jobReference: JobReferenceSchema.meta({
      description:
        'Reference to the BigQuery Job that was created to run the query. This field will be present even if the original request timed out, in which case GetQueryResults can be used to read the results once the query has completed. Since this API only returns the first page of results, subsequent pages can be fetched via the same mechanism (GetQueryResults).',
    }).exactOptional(),
    kind: z
      .string()
      .default('bigquery#getQueryResultsResponse')
      .meta({ description: 'The resource type of the response.' })
      .exactOptional(),
    numDmlAffectedRows: z
      .string()
      .meta({
        description:
          'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
        readOnly: true,
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'A token used for paging results. When this token is non-empty, it indicates additional results are available.',
      })
      .exactOptional(),
    rows: z
      .array(TableRowSchema)
      .meta({
        description:
          'An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above. Present only when the query completes successfully. The REST-based representation of this data leverages a series of JSON f,v objects for indicating fields and values.',
      })
      .exactOptional(),
    schema: TableSchemaSchema.meta({
      description: 'The schema of the results. Present only when the query completes successfully.',
    }).exactOptional(),
    totalBytesProcessed: z
      .string()
      .meta({ description: 'The total number of bytes processed for this query.' })
      .exactOptional(),
    totalRows: z
      .string()
      .meta({
        description:
          'The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results. Present only when the query completes successfully.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response object of GetQueryResults.' })

export type GetQueryResultsResponse = z.infer<typeof GetQueryResultsResponseSchema>

export const GetServiceAccountResponseSchema = z
  .object({
    email: z.string().meta({ description: 'The service account email address.' }).exactOptional(),
    kind: z
      .string()
      .default('bigquery#getServiceAccountResponse')
      .meta({ description: 'The resource type of the response.' })
      .exactOptional(),
  })
  .meta({ description: 'Response object of GetServiceAccount' })

export type GetServiceAccountResponse = z.infer<typeof GetServiceAccountResponseSchema>

export const GlobalExplanationSchema = z
  .object({
    classLabel: z
      .string()
      .meta({
        description:
          'Class label for this set of global explanations. Will be empty/null for binary logistic and linear regression models. Sorted alphabetically in descending order.',
      })
      .exactOptional(),
    explanations: z
      .array(ExplanationSchema)
      .meta({
        description:
          'A list of the top global explanations. Sorted by absolute value of attribution in descending order.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Global explanations containing the top most important features after training.',
  })

export type GlobalExplanation = z.infer<typeof GlobalExplanationSchema>

export const HighCardinalityJoinSchema = z
  .object({
    leftRows: z
      .string()
      .meta({ description: 'Output only. Count of left input rows.', readOnly: true })
      .exactOptional(),
    outputRows: z
      .string()
      .meta({ description: 'Output only. Count of the output rows.', readOnly: true })
      .exactOptional(),
    rightRows: z
      .string()
      .meta({ description: 'Output only. Count of right input rows.', readOnly: true })
      .exactOptional(),
    stepIndex: z
      .int32()
      .meta({
        description: 'Output only. The index of the join operator in the ExplainQueryStep lists.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'High cardinality join detailed information.' })

export type HighCardinalityJoin = z.infer<typeof HighCardinalityJoinSchema>

export const StringHparamSearchSpaceSchema = z
  .object({
    candidates: z
      .array(z.string())
      .meta({ description: 'Canididates for the string or enum parameter in lower case.' })
      .exactOptional(),
  })
  .meta({ description: 'Search space for string and enum.' })

export type StringHparamSearchSpace = z.infer<typeof StringHparamSearchSpaceSchema>

export const IntCandidatesSchema = z
  .object({
    candidates: z
      .array(z.string())
      .meta({ description: 'Candidates for the int parameter in increasing order.' })
      .exactOptional(),
  })
  .meta({ description: 'Discrete candidates of an int hyperparameter.' })

export type IntCandidates = z.infer<typeof IntCandidatesSchema>

export const IntRangeSchema = z
  .object({
    max: z.string().meta({ description: 'Max value of the int parameter.' }).exactOptional(),
    min: z.string().meta({ description: 'Min value of the int parameter.' }).exactOptional(),
  })
  .meta({ description: 'Range of an int hyperparameter.' })

export type IntRange = z.infer<typeof IntRangeSchema>

export const IntHparamSearchSpaceSchema = z
  .object({
    candidates: IntCandidatesSchema.meta({
      description: 'Candidates of the int hyperparameter.',
    }).exactOptional(),
    range: IntRangeSchema.meta({ description: 'Range of the int hyperparameter.' }).exactOptional(),
  })
  .meta({ description: 'Search space for an int hyperparameter.' })

export type IntHparamSearchSpace = z.infer<typeof IntHparamSearchSpaceSchema>

export const IntArraySchema = z
  .object({
    elements: z
      .array(z.string())
      .meta({ description: 'Elements in the int array.' })
      .exactOptional(),
  })
  .meta({ description: 'An array of int.' })

export type IntArray = z.infer<typeof IntArraySchema>

export const IntArrayHparamSearchSpaceSchema = z
  .object({
    candidates: z
      .array(IntArraySchema)
      .meta({ description: 'Candidates for the int array parameter.' })
      .exactOptional(),
  })
  .meta({ description: 'Search space for int array.' })

export type IntArrayHparamSearchSpace = z.infer<typeof IntArrayHparamSearchSpaceSchema>

export const HparamSearchSpacesSchema = z
  .object({
    activationFn: StringHparamSearchSpaceSchema.meta({
      description: 'Activation functions of neural network models.',
    }).exactOptional(),
    batchSize: IntHparamSearchSpaceSchema.meta({
      description: 'Mini batch sample size.',
    }).exactOptional(),
    boosterType: StringHparamSearchSpaceSchema.meta({
      description: 'Booster type for boosted tree models.',
    }).exactOptional(),
    colsampleBylevel: DoubleHparamSearchSpaceSchema.meta({
      description: 'Subsample ratio of columns for each level for boosted tree models.',
    }).exactOptional(),
    colsampleBynode: DoubleHparamSearchSpaceSchema.meta({
      description: 'Subsample ratio of columns for each node(split) for boosted tree models.',
    }).exactOptional(),
    colsampleBytree: DoubleHparamSearchSpaceSchema.meta({
      description:
        'Subsample ratio of columns when constructing each tree for boosted tree models.',
    }).exactOptional(),
    dartNormalizeType: StringHparamSearchSpaceSchema.meta({
      description: 'Dart normalization type for boosted tree models.',
    }).exactOptional(),
    dropout: DoubleHparamSearchSpaceSchema.meta({
      description:
        'Dropout probability for dnn model training and boosted tree models using dart booster.',
    }).exactOptional(),
    hiddenUnits: IntArrayHparamSearchSpaceSchema.meta({
      description: 'Hidden units for neural network models.',
    }).exactOptional(),
    l1Reg: DoubleHparamSearchSpaceSchema.meta({
      description: 'L1 regularization coefficient.',
    }).exactOptional(),
    l2Reg: DoubleHparamSearchSpaceSchema.meta({
      description: 'L2 regularization coefficient.',
    }).exactOptional(),
    learnRate: DoubleHparamSearchSpaceSchema.meta({
      description: 'Learning rate of training jobs.',
    }).exactOptional(),
    maxTreeDepth: IntHparamSearchSpaceSchema.meta({
      description: 'Maximum depth of a tree for boosted tree models.',
    }).exactOptional(),
    minSplitLoss: DoubleHparamSearchSpaceSchema.meta({
      description: 'Minimum split loss for boosted tree models.',
    }).exactOptional(),
    minTreeChildWeight: IntHparamSearchSpaceSchema.meta({
      description: 'Minimum sum of instance weight needed in a child for boosted tree models.',
    }).exactOptional(),
    numClusters: IntHparamSearchSpaceSchema.meta({
      description: 'Number of clusters for k-means.',
    }).exactOptional(),
    numFactors: IntHparamSearchSpaceSchema.meta({
      description: 'Number of latent factors to train on.',
    }).exactOptional(),
    numParallelTree: IntHparamSearchSpaceSchema.meta({
      description: 'Number of parallel trees for boosted tree models.',
    }).exactOptional(),
    optimizer: StringHparamSearchSpaceSchema.meta({
      description: 'Optimizer of TF models.',
    }).exactOptional(),
    subsample: DoubleHparamSearchSpaceSchema.meta({
      description:
        'Subsample the training data to grow tree to prevent overfitting for boosted tree models.',
    }).exactOptional(),
    treeMethod: StringHparamSearchSpaceSchema.meta({
      description: 'Tree construction algorithm for boosted tree models.',
    }).exactOptional(),
    walsAlpha: DoubleHparamSearchSpaceSchema.meta({
      description:
        'Hyperparameter for matrix factoration when implicit feedback type is specified.',
    }).exactOptional(),
  })
  .meta({
    description: 'Hyperparameter search spaces. These should be a subset of training_options.',
  })

export type HparamSearchSpaces = z.infer<typeof HparamSearchSpacesSchema>

export const TrainingOptionsSchema = z
  .object({
    activationFn: z
      .string()
      .meta({ description: 'Activation function of the neural nets.' })
      .exactOptional(),
    adjustStepChanges: z
      .boolean()
      .meta({
        description:
          'If true, detect step changes and make data adjustment in the input time series.',
      })
      .exactOptional(),
    approxGlobalFeatureContrib: z
      .boolean()
      .meta({
        description:
          'Whether to use approximate feature contribution method in XGBoost model explanation for global explain.',
      })
      .exactOptional(),
    autoArima: z
      .boolean()
      .meta({ description: 'Whether to enable auto ARIMA or not.' })
      .exactOptional(),
    autoArimaMaxOrder: z
      .string()
      .meta({ description: 'The max value of the sum of non-seasonal p and q.' })
      .exactOptional(),
    autoArimaMinOrder: z
      .string()
      .meta({ description: 'The min value of the sum of non-seasonal p and q.' })
      .exactOptional(),
    autoClassWeights: z
      .boolean()
      .meta({
        description:
          'Whether to calculate class weights automatically based on the popularity of each label.',
      })
      .exactOptional(),
    batchSize: z.string().meta({ description: 'Batch size for dnn models.' }).exactOptional(),
    boosterType: z
      .enum(['BOOSTER_TYPE_UNSPECIFIED', 'GBTREE', 'DART'])
      .meta({ description: 'Booster type for boosted tree models.' })
      .exactOptional(),
    budgetHours: z
      .number()
      .meta({ description: 'Budget in hours for AutoML training.' })
      .exactOptional(),
    calculatePValues: z
      .boolean()
      .meta({
        description:
          'Whether or not p-value test should be computed for this model. Only available for linear and logistic regression models.',
      })
      .exactOptional(),
    categoryEncodingMethod: z
      .enum(['ENCODING_METHOD_UNSPECIFIED', 'ONE_HOT_ENCODING', 'LABEL_ENCODING', 'DUMMY_ENCODING'])
      .meta({ description: 'Categorical feature encoding method.' })
      .exactOptional(),
    cleanSpikesAndDips: z
      .boolean()
      .meta({ description: 'If true, clean spikes and dips in the input time series.' })
      .exactOptional(),
    colorSpace: z
      .enum(['COLOR_SPACE_UNSPECIFIED', 'RGB', 'HSV', 'YIQ', 'YUV', 'GRAYSCALE'])
      .meta({
        description:
          'Enums for color space, used for processing images in Object Table. See more details at https://www.tensorflow.org/io/tutorials/colorspace.',
      })
      .exactOptional(),
    colsampleBylevel: z
      .number()
      .meta({ description: 'Subsample ratio of columns for each level for boosted tree models.' })
      .exactOptional(),
    colsampleBynode: z
      .number()
      .meta({
        description: 'Subsample ratio of columns for each node(split) for boosted tree models.',
      })
      .exactOptional(),
    colsampleBytree: z
      .number()
      .meta({
        description:
          'Subsample ratio of columns when constructing each tree for boosted tree models.',
      })
      .exactOptional(),
    dartNormalizeType: z
      .enum(['DART_NORMALIZE_TYPE_UNSPECIFIED', 'TREE', 'FOREST'])
      .meta({
        description: 'Type of normalization algorithm for boosted tree models using dart booster.',
      })
      .exactOptional(),
    dataFrequency: z
      .enum([
        'DATA_FREQUENCY_UNSPECIFIED',
        'AUTO_FREQUENCY',
        'YEARLY',
        'QUARTERLY',
        'MONTHLY',
        'WEEKLY',
        'DAILY',
        'HOURLY',
        'PER_MINUTE',
      ])
      .meta({ description: 'The data frequency of a time series.' })
      .exactOptional(),
    dataSplitColumn: z
      .string()
      .meta({
        description:
          "The column to split data with. This column won't be used as a feature. 1. When data_split_method is CUSTOM, the corresponding column should be boolean. The rows with true value tag are eval data, and the false are training data. 2. When data_split_method is SEQ, the first DATA_SPLIT_EVAL_FRACTION rows (from smallest to largest) in the corresponding column are used as training data, and the rest are eval data. It respects the order in Orderable data types: https://cloud.google.com/bigquery/docs/reference/standard-sql/data-types#data-type-properties",
      })
      .exactOptional(),
    dataSplitEvalFraction: z
      .number()
      .meta({
        description:
          'The fraction of evaluation data over the whole input data. The rest of data will be used as training data. The format should be double. Accurate to two decimal places. Default value is 0.2.',
      })
      .exactOptional(),
    dataSplitMethod: z
      .enum([
        'DATA_SPLIT_METHOD_UNSPECIFIED',
        'RANDOM',
        'CUSTOM',
        'SEQUENTIAL',
        'NO_SPLIT',
        'AUTO_SPLIT',
      ])
      .meta({ description: 'The data split type for training and evaluation, e.g. RANDOM.' })
      .exactOptional(),
    decomposeTimeSeries: z
      .boolean()
      .meta({ description: 'If true, perform decompose time series and save the results.' })
      .exactOptional(),
    distanceType: z
      .enum(['DISTANCE_TYPE_UNSPECIFIED', 'EUCLIDEAN', 'COSINE'])
      .meta({ description: 'Distance type for clustering models.' })
      .exactOptional(),
    dropout: z
      .number()
      .meta({ description: 'Dropout probability for dnn models.' })
      .exactOptional(),
    earlyStop: z
      .boolean()
      .meta({
        description:
          "Whether to stop early when the loss doesn't improve significantly any more (compared to min_relative_progress). Used only for iterative training algorithms.",
      })
      .exactOptional(),
    enableGlobalExplain: z
      .boolean()
      .meta({ description: 'If true, enable global explanation during training.' })
      .exactOptional(),
    feedbackType: z
      .enum(['FEEDBACK_TYPE_UNSPECIFIED', 'IMPLICIT', 'EXPLICIT'])
      .meta({
        description:
          'Feedback type that specifies which algorithm to run for matrix factorization.',
      })
      .exactOptional(),
    fitIntercept: z
      .boolean()
      .meta({ description: 'Whether the model should include intercept during model training.' })
      .exactOptional(),
    hiddenUnits: z
      .array(z.string())
      .meta({ description: 'Hidden units for dnn models.' })
      .exactOptional(),
    holidayRegion: z
      .enum([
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
      ])
      .meta({
        description:
          'The geographical region based on which the holidays are considered in time series modeling. If a valid value is specified, then holiday effects modeling is enabled.',
      })
      .exactOptional(),
    holidayRegions: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({
        description: 'A list of geographical regions that are used for time series modeling.',
      })
      .exactOptional(),
    horizon: z
      .string()
      .meta({ description: 'The number of periods ahead that need to be forecasted.' })
      .exactOptional(),
    hparamTuningObjectives: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({ description: 'The target evaluation metrics to optimize the hyperparameters for.' })
      .exactOptional(),
    includeDrift: z
      .boolean()
      .meta({ description: 'Include drift when fitting an ARIMA model.' })
      .exactOptional(),
    initialLearnRate: z
      .number()
      .meta({
        description: 'Specifies the initial learning rate for the line search learn rate strategy.',
      })
      .exactOptional(),
    inputLabelColumns: z
      .array(z.string())
      .meta({ description: 'Name of input label columns in training data.' })
      .exactOptional(),
    instanceWeightColumn: z
      .string()
      .meta({
        description:
          "Name of the instance weight column for training data. This column isn't be used as a feature.",
      })
      .exactOptional(),
    integratedGradientsNumSteps: z
      .string()
      .meta({
        description: 'Number of integral steps for the integrated gradients explain method.',
      })
      .exactOptional(),
    itemColumn: z
      .string()
      .meta({ description: 'Item column specified for matrix factorization models.' })
      .exactOptional(),
    kmeansInitializationColumn: z
      .string()
      .meta({
        description:
          'The column used to provide the initial centroids for kmeans algorithm when kmeans_initialization_method is CUSTOM.',
      })
      .exactOptional(),
    kmeansInitializationMethod: z
      .enum(['KMEANS_INITIALIZATION_METHOD_UNSPECIFIED', 'RANDOM', 'CUSTOM', 'KMEANS_PLUS_PLUS'])
      .meta({ description: 'The method used to initialize the centroids for kmeans algorithm.' })
      .exactOptional(),
    l1RegActivation: z
      .number()
      .meta({ description: 'L1 regularization coefficient to activations.' })
      .exactOptional(),
    l1Regularization: z
      .number()
      .meta({ description: 'L1 regularization coefficient.' })
      .exactOptional(),
    l2Regularization: z
      .number()
      .meta({ description: 'L2 regularization coefficient.' })
      .exactOptional(),
    labelClassWeights: z
      .record(z.string(), z.number())
      .meta({
        description:
          'Weights associated with each label class, for rebalancing the training data. Only applicable for classification models.',
      })
      .exactOptional(),
    learnRate: z
      .number()
      .meta({
        description: 'Learning rate in training. Used only for iterative training algorithms.',
      })
      .exactOptional(),
    learnRateStrategy: z
      .enum(['LEARN_RATE_STRATEGY_UNSPECIFIED', 'LINE_SEARCH', 'CONSTANT'])
      .meta({ description: 'The strategy to determine learn rate for the current iteration.' })
      .exactOptional(),
    lossType: z
      .enum(['LOSS_TYPE_UNSPECIFIED', 'MEAN_SQUARED_LOSS', 'MEAN_LOG_LOSS'])
      .meta({ description: 'Type of loss function used during training run.' })
      .exactOptional(),
    maxIterations: z
      .string()
      .meta({
        description:
          'The maximum number of iterations in training. Used only for iterative training algorithms.',
      })
      .exactOptional(),
    maxParallelTrials: z
      .string()
      .meta({ description: 'Maximum number of trials to run in parallel.' })
      .exactOptional(),
    maxTimeSeriesLength: z
      .string()
      .meta({
        description:
          "The maximum number of time points in a time series that can be used in modeling the trend component of the time series. Don't use this option with the `timeSeriesLengthFraction` or `minTimeSeriesLength` options.",
      })
      .exactOptional(),
    maxTreeDepth: z
      .string()
      .meta({ description: 'Maximum depth of a tree for boosted tree models.' })
      .exactOptional(),
    minRelativeProgress: z
      .number()
      .meta({
        description:
          "When early_stop is true, stops training when accuracy improvement is less than 'min_relative_progress'. Used only for iterative training algorithms.",
      })
      .exactOptional(),
    minSplitLoss: z
      .number()
      .meta({ description: 'Minimum split loss for boosted tree models.' })
      .exactOptional(),
    minTimeSeriesLength: z
      .string()
      .meta({
        description:
          'The minimum number of time points in a time series that are used in modeling the trend component of the time series. If you use this option you must also set the `timeSeriesLengthFraction` option. This training option ensures that enough time points are available when you use `timeSeriesLengthFraction` in trend modeling. This is particularly important when forecasting multiple time series in a single query using `timeSeriesIdColumn`. If the total number of time points is less than the `minTimeSeriesLength` value, then the query uses all available time points.',
      })
      .exactOptional(),
    minTreeChildWeight: z
      .string()
      .meta({
        description: 'Minimum sum of instance weight needed in a child for boosted tree models.',
      })
      .exactOptional(),
    modelRegistry: z
      .enum(['MODEL_REGISTRY_UNSPECIFIED', 'VERTEX_AI'])
      .meta({ description: 'The model registry.' })
      .exactOptional(),
    modelUri: z
      .string()
      .meta({
        description:
          'Google Cloud Storage URI from which the model was imported. Only applicable for imported models.',
      })
      .exactOptional(),
    nonSeasonalOrder: ArimaOrderSchema.meta({
      description:
        'A specification of the non-seasonal part of the ARIMA model: the three components (p, d, q) are the AR order, the degree of differencing, and the MA order.',
    }).exactOptional(),
    numClusters: z
      .string()
      .meta({ description: 'Number of clusters for clustering models.' })
      .exactOptional(),
    numFactors: z
      .string()
      .meta({ description: 'Num factors specified for matrix factorization models.' })
      .exactOptional(),
    numParallelTree: z
      .string()
      .meta({
        description:
          'Number of parallel trees constructed during each iteration for boosted tree models.',
      })
      .exactOptional(),
    numPrincipalComponents: z
      .string()
      .meta({
        description:
          'Number of principal components to keep in the PCA model. Must be <= the number of features.',
      })
      .exactOptional(),
    numTrials: z
      .string()
      .meta({ description: 'Number of trials to run this hyperparameter tuning job.' })
      .exactOptional(),
    optimizationStrategy: z
      .enum(['OPTIMIZATION_STRATEGY_UNSPECIFIED', 'BATCH_GRADIENT_DESCENT', 'NORMAL_EQUATION'])
      .meta({ description: 'Optimization strategy for training linear regression models.' })
      .exactOptional(),
    optimizer: z
      .string()
      .meta({ description: 'Optimizer used for training the neural nets.' })
      .exactOptional(),
    pcaExplainedVarianceRatio: z
      .number()
      .meta({
        description:
          'The minimum ratio of cumulative explained variance that needs to be given by the PCA model.',
      })
      .exactOptional(),
    pcaSolver: z
      .enum(['UNSPECIFIED', 'FULL', 'RANDOMIZED', 'AUTO'])
      .meta({ description: 'The solver for PCA.' })
      .exactOptional(),
    sampledShapleyNumPaths: z
      .string()
      .meta({ description: 'Number of paths for the sampled Shapley explain method.' })
      .exactOptional(),
    scaleFeatures: z
      .boolean()
      .meta({
        description:
          'If true, scale the feature values by dividing the feature standard deviation. Currently only apply to PCA.',
      })
      .exactOptional(),
    standardizeFeatures: z
      .boolean()
      .meta({ description: 'Whether to standardize numerical features. Default to true.' })
      .exactOptional(),
    subsample: z
      .number()
      .meta({
        description:
          'Subsample fraction of the training data to grow tree to prevent overfitting for boosted tree models.',
      })
      .exactOptional(),
    tfVersion: z
      .string()
      .meta({
        description:
          'Based on the selected TF version, the corresponding docker image is used to train external models.',
      })
      .exactOptional(),
    timeSeriesDataColumn: z
      .string()
      .meta({ description: 'Column to be designated as time series data for ARIMA model.' })
      .exactOptional(),
    timeSeriesIdColumn: z
      .string()
      .meta({ description: 'The time series id column that was used during ARIMA model training.' })
      .exactOptional(),
    timeSeriesIdColumns: z
      .array(z.string())
      .meta({
        description: 'The time series id columns that were used during ARIMA model training.',
      })
      .exactOptional(),
    timeSeriesLengthFraction: z
      .number()
      .meta({
        description:
          "The fraction of the interpolated length of the time series that's used to model the time series trend component. All of the time points of the time series are used to model the non-trend component. This training option accelerates modeling training without sacrificing much forecasting accuracy. You can use this option with `minTimeSeriesLength` but not with `maxTimeSeriesLength`.",
      })
      .exactOptional(),
    timeSeriesTimestampColumn: z
      .string()
      .meta({ description: 'Column to be designated as time series timestamp for ARIMA model.' })
      .exactOptional(),
    treeMethod: z
      .enum(['TREE_METHOD_UNSPECIFIED', 'AUTO', 'EXACT', 'APPROX', 'HIST'])
      .meta({ description: 'Tree construction algorithm for boosted tree models.' })
      .exactOptional(),
    trendSmoothingWindowSize: z
      .string()
      .meta({
        description:
          'Smoothing window size for the trend component. When a positive value is specified, a center moving average smoothing is applied on the history trend. When the smoothing window is out of the boundary at the beginning or the end of the trend, the first element or the last element is padded to fill the smoothing window before the average is applied.',
      })
      .exactOptional(),
    userColumn: z
      .string()
      .meta({ description: 'User column specified for matrix factorization models.' })
      .exactOptional(),
    vertexAiModelVersionAliases: z
      .array(z.string())
      .meta({
        description:
          'The version aliases to apply in Vertex AI model registry. Always overwrite if the version aliases exists in a existing model.',
      })
      .exactOptional(),
    walsAlpha: z
      .number()
      .meta({
        description:
          'Hyperparameter for matrix factoration when implicit feedback type is specified.',
      })
      .exactOptional(),
    warmStart: z
      .boolean()
      .meta({ description: 'Whether to train a model from the last checkpoint.' })
      .exactOptional(),
    xgboostVersion: z
      .string()
      .meta({ description: 'User-selected XGBoost versions for training of XGBoost models.' })
      .exactOptional(),
  })
  .meta({ description: 'Options used in model training.' })

export type TrainingOptions = z.infer<typeof TrainingOptionsSchema>

export const HparamTuningTrialSchema = z
  .object({
    endTimeMs: z.string().meta({ description: 'Ending time of the trial.' }).exactOptional(),
    errorMessage: z
      .string()
      .meta({ description: 'Error message for FAILED and INFEASIBLE trial.' })
      .exactOptional(),
    evalLoss: z
      .number()
      .meta({ description: 'Loss computed on the eval data at the end of trial.' })
      .exactOptional(),
    evaluationMetrics: EvaluationMetricsSchema.meta({
      description:
        'Evaluation metrics of this trial calculated on the test data. Empty in Job API.',
    }).exactOptional(),
    hparamTuningEvaluationMetrics: EvaluationMetricsSchema.meta({
      description:
        'Hyperparameter tuning evaluation metrics of this trial calculated on the eval data. Unlike evaluation_metrics, only the fields corresponding to the hparam_tuning_objectives are set.',
    }).exactOptional(),
    hparams: TrainingOptionsSchema.meta({
      description: 'The hyperprameters selected for this trial.',
    }).exactOptional(),
    startTimeMs: z.string().meta({ description: 'Starting time of the trial.' }).exactOptional(),
    status: z
      .enum([
        'TRIAL_STATUS_UNSPECIFIED',
        'NOT_STARTED',
        'RUNNING',
        'SUCCEEDED',
        'FAILED',
        'INFEASIBLE',
        'STOPPED_EARLY',
      ])
      .meta({ description: 'The status of the trial.' })
      .exactOptional(),
    trainingLoss: z
      .number()
      .meta({ description: 'Loss computed on the training data at the end of trial.' })
      .exactOptional(),
    trialId: z.string().meta({ description: '1-based index of the trial.' }).exactOptional(),
  })
  .meta({
    description:
      'Training info of a trial in [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models.',
  })

export type HparamTuningTrial = z.infer<typeof HparamTuningTrialSchema>

export const IndexUnusedReasonSchema = z
  .object({
    baseTable: TableReferenceSchema.meta({
      description: 'Specifies the base table involved in the reason that no search index was used.',
    }).exactOptional(),
    code: z
      .enum([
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
      ])
      .meta({
        description:
          'Specifies the high-level reason for the scenario when no search index was used.',
      })
      .exactOptional(),
    indexName: z
      .string()
      .meta({ description: 'Specifies the name of the unused search index, if available.' })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Free form human-readable reason for the scenario when no search index was used.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Reason about why no search index was used in the search query (or sub-query).',
  })

export type IndexUnusedReason = z.infer<typeof IndexUnusedReasonSchema>

export const InputDataChangeSchema = z
  .object({
    recordsReadDiffPercentage: z
      .float32()
      .meta({
        description: 'Output only. Records read difference percentage compared to a previous run.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the input data change insight.' })

export type InputDataChange = z.infer<typeof InputDataChangeSchema>

export const PrincipalComponentInfoSchema = z
  .object({
    cumulativeExplainedVarianceRatio: z
      .number()
      .meta({
        description:
          'The explained_variance is pre-ordered in the descending order to compute the cumulative explained variance ratio.',
      })
      .exactOptional(),
    explainedVariance: z
      .number()
      .meta({
        description:
          'Explained variance by this principal component, which is simply the eigenvalue.',
      })
      .exactOptional(),
    explainedVarianceRatio: z
      .number()
      .meta({ description: 'Explained_variance over the total explained variance.' })
      .exactOptional(),
    principalComponentId: z
      .string()
      .meta({ description: 'Id of the principal component.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Principal component infos, used only for eigen decomposition based models, e.g., PCA. Ordered by explained_variance in the descending order.',
  })

export type PrincipalComponentInfo = z.infer<typeof PrincipalComponentInfoSchema>

export const IterationResultSchema = z
  .object({
    arimaResult: ArimaResultSchema.meta({ description: 'Arima result.' }).exactOptional(),
    clusterInfos: z
      .array(ClusterInfoSchema)
      .meta({ description: 'Information about top clusters for clustering models.' })
      .exactOptional(),
    durationMs: z
      .string()
      .meta({ description: 'Time taken to run the iteration in milliseconds.' })
      .exactOptional(),
    evalLoss: z
      .number()
      .meta({ description: 'Loss computed on the eval data at the end of iteration.' })
      .exactOptional(),
    index: z.int32().meta({ description: 'Index of the iteration, 0 based.' }).exactOptional(),
    learnRate: z
      .number()
      .meta({ description: 'Learn rate used for this iteration.' })
      .exactOptional(),
    principalComponentInfos: z
      .array(PrincipalComponentInfoSchema)
      .meta({ description: 'The information of the principal components.' })
      .exactOptional(),
    trainingLoss: z
      .number()
      .meta({ description: 'Loss computed on the training data at the end of iteration.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about a single iteration of the training run.' })

export type IterationResult = z.infer<typeof IterationResultSchema>

export const JobConfigurationTableCopySchema = z
  .object({
    createDisposition: z
      .string()
      .meta({
        description:
          "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
      })
      .exactOptional(),
    destinationEncryptionConfiguration: EncryptionConfigurationSchema.meta({
      description: 'Custom encryption configuration (e.g., Cloud KMS keys).',
    }).exactOptional(),
    destinationExpirationTime: z
      .string()
      .meta({
        description:
          'Optional. The time when the destination table expires. Expired tables will be deleted and their storage reclaimed.',
      })
      .exactOptional(),
    destinationTable: TableReferenceSchema.meta({
      description: '[Required] The destination table.',
    }).exactOptional(),
    operationType: z
      .enum(['OPERATION_TYPE_UNSPECIFIED', 'COPY', 'SNAPSHOT', 'RESTORE', 'CLONE'])
      .meta({ description: 'Optional. Supported operation types in table copy job.' })
      .exactOptional(),
    sourceTable: TableReferenceSchema.meta({
      description: '[Pick one] Source table to copy.',
    }).exactOptional(),
    sourceTables: z
      .array(TableReferenceSchema)
      .meta({ description: '[Pick one] Source tables to copy.' })
      .exactOptional(),
    writeDisposition: z
      .string()
      .meta({
        description:
          "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the table data and uses the schema and table constraints from the source table. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_EMPTY. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'JobConfigurationTableCopy configures a job that copies data from one table to another. For more information on copying tables, see [Copy a table](https://cloud.google.com/bigquery/docs/managing-tables#copy-table).',
  })

export type JobConfigurationTableCopy = z.infer<typeof JobConfigurationTableCopySchema>

export const ModelExtractOptionsSchema = z
  .object({
    trialId: z
      .string()
      .meta({
        description:
          'The 1-based ID of the trial to be exported from a hyperparameter tuning model. If not specified, the trial with id = [Model](/bigquery/docs/reference/rest/v2/models#resource:-model).defaultTrialId is exported. This field is ignored for models not trained with hyperparameter tuning.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options related to model extraction.' })

export type ModelExtractOptions = z.infer<typeof ModelExtractOptionsSchema>

export const ModelReferenceSchema = z
  .object({
    datasetId: z
      .string()
      .meta({ description: 'Required. The ID of the dataset containing this model.' })
      .exactOptional(),
    modelId: z
      .string()
      .meta({
        description:
          'Required. The ID of the model. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 1,024 characters.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Required. The ID of the project containing this model.' })
      .exactOptional(),
  })
  .meta({ description: 'Id path of a model.' })

export type ModelReference = z.infer<typeof ModelReferenceSchema>

export const JobConfigurationExtractSchema = z
  .object({
    compression: z
      .string()
      .meta({
        description:
          'Optional. The compression type to use for exported files. Possible values include DEFLATE, GZIP, NONE, SNAPPY, and ZSTD. The default value is NONE. Not all compression formats are support for all file formats. DEFLATE is only supported for Avro. ZSTD is only supported for Parquet. Not applicable when extracting models.',
      })
      .exactOptional(),
    destinationFormat: z
      .string()
      .meta({
        description:
          'Optional. The exported file format. Possible values include CSV, NEWLINE_DELIMITED_JSON, PARQUET, or AVRO for tables and ML_TF_SAVED_MODEL or ML_XGBOOST_BOOSTER for models. The default value for tables is CSV. Tables with nested or repeated fields cannot be exported as CSV. The default value for models is ML_TF_SAVED_MODEL.',
      })
      .exactOptional(),
    destinationUri: z
      .string()
      .meta({
        description:
          '[Pick one] DEPRECATED: Use destinationUris instead, passing only one URI as necessary. The fully-qualified Google Cloud Storage URI where the extracted table should be written.',
      })
      .exactOptional(),
    destinationUris: z
      .array(z.string())
      .meta({
        description:
          '[Pick one] A list of fully-qualified Google Cloud Storage URIs where the extracted table should be written.',
      })
      .exactOptional(),
    fieldDelimiter: z
      .string()
      .meta({
        description:
          "Optional. When extracting data in CSV format, this defines the delimiter to use between fields in the exported data. Default is ','. Not applicable when extracting models.",
      })
      .exactOptional(),
    modelExtractOptions: ModelExtractOptionsSchema.meta({
      description: 'Optional. Model extract options only applicable when extracting models.',
    }).exactOptional(),
    printHeader: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Optional. Whether to print out a header row in the results. Default is true. Not applicable when extracting models.',
      })
      .exactOptional(),
    sourceModel: ModelReferenceSchema.meta({
      description: 'A reference to the model being exported.',
    }).exactOptional(),
    sourceTable: TableReferenceSchema.meta({
      description: 'A reference to the table being exported.',
    }).exactOptional(),
    useAvroLogicalTypes: z
      .boolean()
      .meta({
        description:
          'Whether to use logical types when extracting to AVRO format. Not applicable when extracting models.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'JobConfigurationExtract configures a job that exports data from a BigQuery table into Google Cloud Storage.',
  })

export type JobConfigurationExtract = z.infer<typeof JobConfigurationExtractSchema>

export const RangePartitioningSchema = z.object({
  field: z
    .string()
    .meta({
      description:
        'Required. [Experimental] The table is partitioned by this field. The field must be a top-level NULLABLE/REQUIRED field. The only supported type is INTEGER/INT64.',
    })
    .exactOptional(),
  range: z
    .object({
      end: z
        .string()
        .meta({ description: '[Experimental] The end of range partitioning, exclusive.' })
        .exactOptional(),
      interval: z
        .string()
        .meta({ description: '[Experimental] The width of each interval.' })
        .exactOptional(),
      start: z
        .string()
        .meta({ description: '[Experimental] The start of range partitioning, inclusive.' })
        .exactOptional(),
    })
    .meta({ description: '[Experimental] Defines the ranges for range partitioning.' })
    .exactOptional(),
})

export type RangePartitioning = z.infer<typeof RangePartitioningSchema>

export const TimePartitioningSchema = z.object({
  expirationMs: z
    .string()
    .meta({
      description:
        'Optional. Number of milliseconds for which to keep the storage for a partition. A wrapper is used here because 0 is an invalid value.',
    })
    .exactOptional(),
  field: z
    .string()
    .meta({
      description:
        "Optional. If not set, the table is partitioned by pseudo column '_PARTITIONTIME'; if set, the table is partitioned by this field. The field must be a top-level TIMESTAMP or DATE field. Its mode must be NULLABLE or REQUIRED. A wrapper is used here because an empty string is an invalid value.",
    })
    .exactOptional(),
  requirePartitionFilter: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified. This field is deprecated; please set the field with the same name on the table itself instead. This field needs a wrapper because we want to output the default value, false, if the user explicitly set it.',
      deprecated: true,
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Required. The supported types are DAY, HOUR, MONTH, and YEAR, which will generate one partition per day, hour, month, and year, respectively.',
    })
    .exactOptional(),
})

export type TimePartitioning = z.infer<typeof TimePartitioningSchema>

export const JobConfigurationLoadSchema = z
  .object({
    allowJaggedRows: z
      .boolean()
      .meta({
        description:
          'Optional. Accept rows that are missing trailing optional columns. The missing values are treated as nulls. If false, records with missing trailing columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. Only applicable to CSV, ignored for other formats.',
      })
      .exactOptional(),
    allowQuotedNewlines: z
      .boolean()
      .meta({
        description:
          'Indicates if BigQuery should allow quoted data sections that contain newline characters in a CSV file. The default value is false.',
      })
      .exactOptional(),
    autodetect: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates if we should automatically infer the options and schema for CSV and JSON sources.',
      })
      .exactOptional(),
    clustering: ClusteringSchema.meta({
      description: 'Clustering specification for the destination table.',
    }).exactOptional(),
    connectionProperties: z
      .array(ConnectionPropertySchema)
      .meta({
        description:
          "Optional. Connection properties which can modify the load job behavior. Currently, only the 'session_id' connection property is supported, and is used to resolve _SESSION appearing as the dataset id.",
      })
      .exactOptional(),
    copyFilesOnly: z
      .boolean()
      .meta({
        description:
          'Optional. [Experimental] Configures the load job to only copy files to the destination BigLake managed table with an external storage_uri, without reading file content and writing them to new files. Copying files only is supported when: * source_uris are in the same external storage system as the destination table but they do not overlap with storage_uri of the destination table. * source_format is the same file format as the destination table. * destination_table is an existing BigLake managed table. Its schema does not have default value expression. It schema does not have type parameters other than precision and scale. * No options other than the above are specified.',
      })
      .exactOptional(),
    createDisposition: z
      .string()
      .meta({
        description:
          "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
      })
      .exactOptional(),
    createSession: z
      .boolean()
      .meta({
        description:
          "Optional. If this property is true, the job creates a new session using a randomly generated session_id. To continue using a created session with subsequent queries, pass the existing session identifier as a `ConnectionProperty` value. The session identifier is returned as part of the `SessionInfo` message within the query statistics. The new session's location will be set to `Job.JobReference.location` if it is present, otherwise it's set to the default location based on existing routing logic.",
      })
      .exactOptional(),
    decimalTargetTypes: z
      .array(z.enum(['DECIMAL_TARGET_TYPE_UNSPECIFIED', 'NUMERIC', 'BIGNUMERIC', 'STRING']))
      .meta({
        description:
          'Defines the list of possible SQL data types to which the source decimal values are converted. This list and the precision and the scale parameters of the decimal field determine the target type. In the order of NUMERIC, BIGNUMERIC, and STRING, a type is picked if it is in the specified list and if it supports the precision and the scale. STRING supports all precision and scale values. If none of the listed types supports the precision and the scale, the type supporting the widest range in the specified list is picked, and if a value exceeds the supported range when reading the data, an error will be thrown. Example: Suppose the value of this field is ["NUMERIC", "BIGNUMERIC"]. If (precision,scale) is: * (38,9) -> NUMERIC; * (39,9) -> BIGNUMERIC (NUMERIC cannot hold 30 integer digits); * (38,10) -> BIGNUMERIC (NUMERIC cannot hold 10 fractional digits); * (76,38) -> BIGNUMERIC; * (77,38) -> BIGNUMERIC (error if value exeeds supported range). This field cannot contain duplicate types. The order of the types in this field is ignored. For example, ["BIGNUMERIC", "NUMERIC"] is the same as ["NUMERIC", "BIGNUMERIC"] and NUMERIC always takes precedence over BIGNUMERIC. Defaults to ["NUMERIC", "STRING"] for ORC and ["NUMERIC"] for the other file formats.',
      })
      .exactOptional(),
    destinationEncryptionConfiguration: EncryptionConfigurationSchema.meta({
      description: 'Custom encryption configuration (e.g., Cloud KMS keys)',
    }).exactOptional(),
    destinationTable: TableReferenceSchema.meta({
      description: '[Required] The destination table to load the data into.',
    }).exactOptional(),
    destinationTableProperties: DestinationTablePropertiesSchema.meta({
      description:
        'Optional. [Experimental] Properties with which to create the destination table if it is new.',
    }).exactOptional(),
    encoding: z
      .string()
      .meta({
        description:
          "Optional. The character encoding of the data. The supported values are UTF-8, ISO-8859-1, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8. BigQuery decodes the data after the raw, binary data has been split using the values of the `quote` and `fieldDelimiter` properties. If you don't specify an encoding, or if you specify a UTF-8 encoding when the CSV file is not UTF-8 encoded, BigQuery attempts to convert the data to UTF-8. Generally, your data loads successfully, but it may not match byte-for-byte what you expect. To avoid this, specify the correct encoding by using the `--encoding` flag. If BigQuery can't convert a character other than the ASCII `0` character, BigQuery converts the character to the standard Unicode replacement character: �.",
      })
      .exactOptional(),
    fieldDelimiter: z
      .string()
      .meta({
        description:
          'Optional. The separator character for fields in a CSV file. The separator is interpreted as a single byte. For files encoded in ISO-8859-1, any single character can be used as a separator. For files encoded in UTF-8, characters represented in decimal range 1-127 (U+0001-U+007F) can be used without any modification. UTF-8 characters encoded with multiple bytes (i.e. U+0080 and above) will have only the first byte used for separating fields. The remaining bytes will be treated as a part of the field. BigQuery also supports the escape sequence "\\t" (U+0009) to specify a tab separator. The default value is comma (",", U+002C).',
      })
      .exactOptional(),
    fileSetSpecType: z
      .enum([
        'FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH',
        'FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST',
      ])
      .meta({
        description:
          'Optional. Specifies how source URIs are interpreted for constructing the file set to load. By default, source URIs are expanded against the underlying storage. You can also specify manifest files to control how the file set is constructed. This option is only applicable to object storage systems.',
      })
      .exactOptional(),
    hivePartitioningOptions: HivePartitioningOptionsSchema.meta({
      description:
        'Optional. When set, configures hive partitioning support. Not all storage formats support hive partitioning -- requesting hive partitioning on an unsupported format will lead to an error, as will providing an invalid specification.',
    }).exactOptional(),
    ignoreUnknownValues: z
      .boolean()
      .meta({
        description:
          "Optional. Indicates if BigQuery should allow extra values that are not represented in the table schema. If true, the extra values are ignored. If false, records with extra columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. The sourceFormat property determines what BigQuery treats as an extra value: CSV: Trailing columns JSON: Named values that don't match any column names in the table schema Avro, Parquet, ORC: Fields in the file schema that don't exist in the table schema.",
      })
      .exactOptional(),
    jsonExtension: z
      .enum(['JSON_EXTENSION_UNSPECIFIED', 'GEOJSON'])
      .meta({
        description:
          'Optional. Load option to be used together with source_format newline-delimited JSON to indicate that a variant of JSON is being loaded. To load newline-delimited GeoJSON, specify GEOJSON (and source_format must be set to NEWLINE_DELIMITED_JSON).',
      })
      .exactOptional(),
    maxBadRecords: z
      .int32()
      .meta({
        description:
          'Optional. The maximum number of bad records that BigQuery can ignore when running the job. If the number of bad records exceeds this value, an invalid error is returned in the job result. The default value is 0, which requires that all records are valid. This is only supported for CSV and NEWLINE_DELIMITED_JSON file formats.',
      })
      .exactOptional(),
    nullMarker: z
      .string()
      .meta({
        description:
          'Optional. Specifies a string that represents a null value in a CSV file. For example, if you specify "\\N", BigQuery interprets "\\N" as a null value when loading a CSV file. The default value is the empty string. If you set this property to a custom value, BigQuery throws an error if an empty string is present for all data types except for STRING and BYTE. For STRING and BYTE columns, BigQuery interprets the empty string as an empty value.',
      })
      .exactOptional(),
    parquetOptions: ParquetOptionsSchema.meta({
      description: 'Optional. Additional properties to set if sourceFormat is set to PARQUET.',
    }).exactOptional(),
    preserveAsciiControlCharacters: z
      .boolean()
      .meta({
        description:
          "Optional. When sourceFormat is set to \"CSV\", this indicates whether the embedded ASCII control characters (the first 32 characters in the ASCII-table, from '\\x00' to '\\x1F') are preserved.",
      })
      .exactOptional(),
    projectionFields: z
      .array(z.string())
      .meta({
        description:
          'If sourceFormat is set to "DATASTORE_BACKUP", indicates which entity properties to load into BigQuery from a Cloud Datastore backup. Property names are case sensitive and must be top-level properties. If no properties are specified, BigQuery loads all properties. If any named property isn\'t found in the Cloud Datastore backup, an invalid error is returned in the job result.',
      })
      .exactOptional(),
    quote: z
      .string()
      .regex(/.?/)
      .default('"')
      .meta({
        description:
          "Optional. The value that is used to quote data sections in a CSV file. BigQuery converts the string to ISO-8859-1 encoding, and then uses the first byte of the encoded string to split the data in its raw, binary state. The default value is a double-quote ('\"'). If your data does not contain quoted sections, set the property value to an empty string. If your data contains quoted newline characters, you must also set the allowQuotedNewlines property to true. To include the specific quote character within a quoted value, precede it with an additional matching quote character. For example, if you want to escape the default character ' \" ', use ' \"\" '. @default \"",
      })
      .exactOptional(),
    rangePartitioning: RangePartitioningSchema.meta({
      description:
        'Range partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
    }).exactOptional(),
    referenceFileSchemaUri: z
      .string()
      .meta({
        description:
          'Optional. The user can provide a reference file with the reader schema. This file is only loaded if it is part of source URIs, but is not loaded otherwise. It is enabled for the following formats: AVRO, PARQUET, ORC.',
      })
      .exactOptional(),
    schema: TableSchemaSchema.meta({
      description:
        "Optional. The schema for the destination table. The schema can be omitted if the destination table already exists, or if you're loading data from Google Cloud Datastore.",
    }).exactOptional(),
    schemaInline: z
      .string()
      .meta({
        description:
          '[Deprecated] The inline schema. For CSV schemas, specify as "Field1:Type1[,Field2:Type2]*". For example, "foo:STRING, bar:INTEGER, baz:FLOAT".',
      })
      .exactOptional(),
    schemaInlineFormat: z
      .string()
      .meta({ description: '[Deprecated] The format of the schemaInline property.' })
      .exactOptional(),
    schemaUpdateOptions: z
      .array(z.string())
      .meta({
        description:
          'Allows the schema of the destination table to be updated as a side effect of the load job if a schema is autodetected or supplied in the job configuration. Schema update options are supported in two cases: when writeDisposition is WRITE_APPEND; when writeDisposition is WRITE_TRUNCATE and the destination table is a partition of a table, specified by partition decorators. For normal tables, WRITE_TRUNCATE will always overwrite the schema. One or more of the following values are specified: * ALLOW_FIELD_ADDITION: allow adding a nullable field to the schema. * ALLOW_FIELD_RELAXATION: allow relaxing a required field in the original schema to nullable.',
      })
      .exactOptional(),
    skipLeadingRows: z
      .int32()
      .meta({
        description:
          'Optional. The number of rows at the top of a CSV file that BigQuery will skip when loading the data. The default value is 0. This property is useful if you have header rows in the file that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
      })
      .exactOptional(),
    sourceFormat: z
      .string()
      .meta({
        description:
          'Optional. The format of the data files. For CSV files, specify "CSV". For datastore backups, specify "DATASTORE_BACKUP". For newline-delimited JSON, specify "NEWLINE_DELIMITED_JSON". For Avro, specify "AVRO". For parquet, specify "PARQUET". For orc, specify "ORC". The default value is CSV.',
      })
      .exactOptional(),
    sourceUris: z
      .array(z.string())
      .meta({
        description:
          "[Required] The fully-qualified URIs that point to your data in Google Cloud. For Google Cloud Storage URIs: Each URI can contain one '*' wildcard character and it must come after the 'bucket' name. Size limits related to load jobs apply to external data sources. For Google Cloud Bigtable URIs: Exactly one URI can be specified and it has be a fully specified and valid HTTPS URL for a Google Cloud Bigtable table. For Google Cloud Datastore backups: Exactly one URI can be specified. Also, the '*' wildcard character is not allowed.",
      })
      .exactOptional(),
    timePartitioning: TimePartitioningSchema.meta({
      description:
        'Time-based partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
    }).exactOptional(),
    useAvroLogicalTypes: z
      .boolean()
      .meta({
        description:
          'Optional. If sourceFormat is set to "AVRO", indicates whether to interpret logical types as the corresponding BigQuery data type (for example, TIMESTAMP), instead of using the raw type (for example, INTEGER).',
      })
      .exactOptional(),
    writeDisposition: z
      .string()
      .meta({
        description:
          "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the data, removes the constraints and uses the schema from the load job. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_APPEND. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'JobConfigurationLoad contains the configuration properties for loading data into a destination table.',
  })

export type JobConfigurationLoad = z.infer<typeof JobConfigurationLoadSchema>

type QueryParameterTypeType = {
  arrayType?: QueryParameterTypeType
  rangeElementType?: QueryParameterTypeType
  structTypes?: { description?: string; name?: string; type?: QueryParameterTypeType }[]
  type?: string
}

export const QueryParameterTypeSchema: z.ZodType<QueryParameterTypeType> = z
  .object({
    arrayType: z
      .lazy(() => QueryParameterTypeSchema)
      .meta({ description: "Optional. The type of the array's elements, if this is an array." })
      .exactOptional(),
    rangeElementType: z
      .lazy(() => QueryParameterTypeSchema)
      .meta({ description: 'Optional. The element type of the range, if this is a range.' })
      .exactOptional(),
    structTypes: z
      .array(
        z
          .object({
            description: z
              .string()
              .meta({ description: 'Optional. Human-oriented description of the field.' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Optional. The name of this field.' })
              .exactOptional(),
            type: z
              .lazy(() => QueryParameterTypeSchema)
              .meta({ description: 'Required. The type of this field.' })
              .exactOptional(),
          })
          .meta({ description: 'The type of a struct parameter.' }),
      )
      .meta({
        description:
          'Optional. The types of the fields of this struct, in order, if this is a struct.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Required. The top level type of this field.' })
      .exactOptional(),
  })
  .meta({ description: 'The type of a query parameter.' })

export type QueryParameterType = z.infer<typeof QueryParameterTypeSchema>

type QueryParameterValueType = {
  arrayValues?: QueryParameterValueType[]
  rangeValue?: z.infer<typeof RangeValueSchema>
  structValues?: { [key: string]: QueryParameterValueType }
  value?: string
}

export const QueryParameterValueSchema: z.ZodType<QueryParameterValueType> = z
  .object({
    arrayValues: z
      .array(z.lazy(() => QueryParameterValueSchema))
      .meta({ description: 'Optional. The array values, if this is an array type.' })
      .exactOptional(),
    rangeValue: z
      .lazy(() => RangeValueSchema)
      .meta({ description: 'Optional. The range value, if this is a range type.' })
      .exactOptional(),
    structValues: z
      .record(
        z.string(),
        z.lazy(() => QueryParameterValueSchema),
      )
      .meta({ description: 'The struct field values.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Optional. The value of this value, if a simple scalar type.' })
      .exactOptional(),
  })
  .meta({ description: 'The value of a query parameter.' })

export type QueryParameterValue = z.infer<typeof QueryParameterValueSchema>

type RangeValueType = {
  end?: z.infer<typeof QueryParameterValueSchema>
  start?: z.infer<typeof QueryParameterValueSchema>
}

export const RangeValueSchema: z.ZodType<RangeValueType> = z
  .object({
    end: z
      .lazy(() => QueryParameterValueSchema)
      .meta({
        description:
          'Optional. The end value of the range. A missing value represents an unbounded end.',
      })
      .exactOptional(),
    start: z
      .lazy(() => QueryParameterValueSchema)
      .meta({
        description:
          'Optional. The start value of the range. A missing value represents an unbounded start.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the value of a range.' })

export type RangeValue = z.infer<typeof RangeValueSchema>

export const QueryParameterSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Optional. If unset, this is a positional parameter. Otherwise, should be unique within a query.',
      })
      .exactOptional(),
    parameterType: QueryParameterTypeSchema.meta({
      description: 'Required. The type of this parameter.',
    }).exactOptional(),
    parameterValue: QueryParameterValueSchema.meta({
      description: 'Required. The value of this parameter.',
    }).exactOptional(),
  })
  .meta({ description: 'A parameter given to a query.' })

export type QueryParameter = z.infer<typeof QueryParameterSchema>

export const ScriptOptionsSchema = z
  .object({
    keyResultStatement: z
      .enum(['KEY_RESULT_STATEMENT_KIND_UNSPECIFIED', 'LAST', 'FIRST_SELECT'])
      .meta({
        description:
          'Determines which statement in the script represents the "key result", used to populate the schema and query results of the script job. Default is LAST.',
      })
      .exactOptional(),
    statementByteBudget: z
      .string()
      .meta({
        description:
          'Limit on the number of bytes billed per statement. Exceeding this budget results in an error.',
      })
      .exactOptional(),
    statementTimeoutMs: z
      .string()
      .meta({ description: 'Timeout period for each statement in a script.' })
      .exactOptional(),
  })
  .meta({ description: 'Options related to script execution.' })

export type ScriptOptions = z.infer<typeof ScriptOptionsSchema>

export const SystemVariablesSchema = z
  .object({
    types: z
      .record(z.string(), StandardSqlDataTypeSchema)
      .meta({ description: 'Output only. Data type for each system variable.', readOnly: true })
      .exactOptional(),
    values: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Output only. Value for each system variable.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'System variables given to a query.' })

export type SystemVariables = z.infer<typeof SystemVariablesSchema>

export const UserDefinedFunctionResourceSchema = z
  .object({
    inlineCode: z
      .string()
      .meta({
        description:
          '[Pick one] An inline resource that contains code for a user-defined function (UDF). Providing a inline code resource is equivalent to providing a URI for a file containing the same code.',
      })
      .exactOptional(),
    resourceUri: z
      .string()
      .meta({
        description:
          '[Pick one] A code resource to load from a Google Cloud Storage URI (gs://bucket/path).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      ' This is used for defining User Defined Function (UDF) resources only when using legacy SQL. Users of GoogleSQL should leverage either DDL (e.g. CREATE [TEMPORARY] FUNCTION ... ) or the Routines API to define UDF resources. For additional information on migrating, see: https://cloud.google.com/bigquery/docs/reference/standard-sql/migrating-from-legacy-sql#differences_in_user-defined_javascript_functions',
  })

export type UserDefinedFunctionResource = z.infer<typeof UserDefinedFunctionResourceSchema>

export const JobConfigurationQuerySchema = z
  .object({
    allowLargeResults: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Optional. If true and query uses legacy SQL dialect, allows the query to produce arbitrarily large result tables at a slight cost in performance. Requires destinationTable to be set. For GoogleSQL queries, this flag is ignored and large results are always allowed. However, you must still set destinationTable when result size exceeds the allowed maximum response size.',
      })
      .exactOptional(),
    clustering: ClusteringSchema.meta({
      description: 'Clustering specification for the destination table.',
    }).exactOptional(),
    connectionProperties: z
      .array(ConnectionPropertySchema)
      .meta({ description: 'Connection properties which can modify the query behavior.' })
      .exactOptional(),
    continuous: z
      .boolean()
      .meta({
        description:
          '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
      })
      .exactOptional(),
    createDisposition: z
      .string()
      .meta({
        description:
          "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
      })
      .exactOptional(),
    createSession: z
      .boolean()
      .meta({
        description:
          "If this property is true, the job creates a new session using a randomly generated session_id. To continue using a created session with subsequent queries, pass the existing session identifier as a `ConnectionProperty` value. The session identifier is returned as part of the `SessionInfo` message within the query statistics. The new session's location will be set to `Job.JobReference.location` if it is present, otherwise it's set to the default location based on existing routing logic.",
      })
      .exactOptional(),
    defaultDataset: DatasetReferenceSchema.meta({
      description:
        'Optional. Specifies the default dataset to use for unqualified table names in the query. This setting does not alter behavior of unqualified dataset names. Setting the system variable `@@dataset_id` achieves the same behavior. See https://cloud.google.com/bigquery/docs/reference/system-variables for more information on system variables.',
    }).exactOptional(),
    destinationEncryptionConfiguration: EncryptionConfigurationSchema.meta({
      description: 'Custom encryption configuration (e.g., Cloud KMS keys)',
    }).exactOptional(),
    destinationTable: TableReferenceSchema.meta({
      description:
        'Optional. Describes the table where the query results should be stored. This property must be set for large results that exceed the maximum response size. For queries that produce anonymous (cached) results, this field will be populated by BigQuery.',
    }).exactOptional(),
    flattenResults: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Optional. If true and query uses legacy SQL dialect, flattens all nested and repeated fields in the query results. allowLargeResults must be true if this is set to false. For GoogleSQL queries, this flag is ignored and results are never flattened.',
      })
      .exactOptional(),
    maximumBillingTier: z
      .int32()
      .default(1)
      .meta({
        description:
          'Optional. [Deprecated] Maximum billing tier allowed for this query. The billing tier controls the amount of compute resources allotted to the query, and multiplies the on-demand cost of the query accordingly. A query that runs within its allotted resources will succeed and indicate its billing tier in statistics.query.billingTier, but if the query exceeds its allotted resources, it will fail with billingTierLimitExceeded. WARNING: The billed byte amount can be multiplied by an amount up to this number! Most users should not need to alter this setting, and we recommend that you avoid introducing new uses of it.',
      })
      .exactOptional(),
    maximumBytesBilled: z
      .string()
      .meta({
        description:
          'Limits the bytes billed for this job. Queries that will have bytes billed beyond this limit will fail (without incurring a charge). If unspecified, this will be set to your project default.',
      })
      .exactOptional(),
    parameterMode: z
      .string()
      .meta({
        description:
          'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
      })
      .exactOptional(),
    preserveNulls: z
      .boolean()
      .meta({ description: '[Deprecated] This property is deprecated.' })
      .exactOptional(),
    priority: z
      .string()
      .meta({
        description:
          'Optional. Specifies a priority for the query. Possible values include INTERACTIVE and BATCH. The default value is INTERACTIVE.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          '[Required] SQL query text to execute. The useLegacySql field can be used to indicate whether the query uses legacy SQL or GoogleSQL.',
      })
      .exactOptional(),
    queryParameters: z
      .array(QueryParameterSchema)
      .meta({ description: 'Query parameters for GoogleSQL queries.' })
      .exactOptional(),
    rangePartitioning: RangePartitioningSchema.meta({
      description:
        'Range partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
    }).exactOptional(),
    schemaUpdateOptions: z
      .array(z.string())
      .meta({
        description:
          'Allows the schema of the destination table to be updated as a side effect of the query job. Schema update options are supported in two cases: when writeDisposition is WRITE_APPEND; when writeDisposition is WRITE_TRUNCATE and the destination table is a partition of a table, specified by partition decorators. For normal tables, WRITE_TRUNCATE will always overwrite the schema. One or more of the following values are specified: * ALLOW_FIELD_ADDITION: allow adding a nullable field to the schema. * ALLOW_FIELD_RELAXATION: allow relaxing a required field in the original schema to nullable.',
      })
      .exactOptional(),
    scriptOptions: ScriptOptionsSchema.meta({
      description: 'Options controlling the execution of scripts.',
    }).exactOptional(),
    systemVariables: SystemVariablesSchema.meta({
      description:
        'Output only. System variables for GoogleSQL queries. A system variable is output if the variable is settable and its value differs from the system default. "@@" prefix is not included in the name of the System variables.',
      readOnly: true,
    }).exactOptional(),
    tableDefinitions: z
      .record(z.string(), ExternalDataConfigurationSchema)
      .meta({
        description:
          'Optional. You can specify external table definitions, which operate as ephemeral tables that can be queried. These definitions are configured using a JSON map, where the string key represents the table identifier, and the value is the corresponding external data configuration object.',
      })
      .exactOptional(),
    timePartitioning: TimePartitioningSchema.meta({
      description:
        'Time-based partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
    }).exactOptional(),
    useLegacySql: z
      .boolean()
      .default(true)
      .meta({
        description:
          "Optional. Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
      })
      .exactOptional(),
    useQueryCache: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. Moreover, the query cache is only available when a query does not have a destination table specified. The default value is true.',
      })
      .exactOptional(),
    userDefinedFunctionResources: z
      .array(UserDefinedFunctionResourceSchema)
      .meta({ description: 'Describes user-defined function resources used in the query.' })
      .exactOptional(),
    writeDisposition: z
      .string()
      .meta({
        description:
          "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the data, removes the constraints, and uses the schema from the query result. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_EMPTY. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
      })
      .exactOptional(),
  })
  .meta({ description: 'JobConfigurationQuery configures a BigQuery query job.' })

export type JobConfigurationQuery = z.infer<typeof JobConfigurationQuerySchema>

export const JobConfigurationSchema = z.object({
  copy: JobConfigurationTableCopySchema.meta({
    description: '[Pick one] Copies a table.',
  }).exactOptional(),
  dryRun: z
    .boolean()
    .meta({
      description:
        "Optional. If set, don't actually run this job. A valid query will return a mostly empty response with some processing statistics, while an invalid query will return the same error it would if it wasn't a dry run. Behavior of non-query jobs is undefined.",
    })
    .exactOptional(),
  extract: JobConfigurationExtractSchema.meta({
    description: '[Pick one] Configures an extract job.',
  }).exactOptional(),
  jobTimeoutMs: z
    .string()
    .meta({
      description:
        'Optional. Job timeout in milliseconds. If this time limit is exceeded, BigQuery might attempt to stop the job.',
    })
    .exactOptional(),
  jobType: z
    .string()
    .meta({
      description:
        'Output only. The type of the job. Can be QUERY, LOAD, EXTRACT, COPY or UNKNOWN.',
    })
    .exactOptional(),
  labels: z
    .record(z.string(), z.string())
    .meta({
      description:
        'The labels associated with this job. You can use these to organize and group your jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
    })
    .exactOptional(),
  load: JobConfigurationLoadSchema.meta({
    description: '[Pick one] Configures a load job.',
  }).exactOptional(),
  query: JobConfigurationQuerySchema.meta({
    description: '[Pick one] Configures a query job.',
  }).exactOptional(),
})

export type JobConfiguration = z.infer<typeof JobConfigurationSchema>

export const JobCreationReasonSchema = z
  .object({
    code: z
      .enum(['CODE_UNSPECIFIED', 'REQUESTED', 'LONG_RUNNING', 'LARGE_RESULTS', 'OTHER'])
      .meta({
        description: 'Output only. Specifies the high level reason why a Job was created.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Reason about why a Job was created from a [`jobs.query`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/query) method when used with `JOB_CREATION_OPTIONAL` Job creation mode. For [`jobs.insert`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/insert) method calls it will always be `REQUESTED`. This feature is not yet available. Jobs will always be created.',
  })

export type JobCreationReason = z.infer<typeof JobCreationReasonSchema>

export const JobStatistics5Schema = z
  .object({
    copiedLogicalBytes: z
      .string()
      .meta({
        description: 'Output only. Number of logical bytes copied to the destination table.',
        readOnly: true,
      })
      .exactOptional(),
    copiedRows: z
      .string()
      .meta({
        description: 'Output only. Number of rows copied to the destination table.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Statistics for a copy job.' })

export type JobStatistics5 = z.infer<typeof JobStatistics5Schema>

export const QueryTimelineSampleSchema = z
  .object({
    activeUnits: z
      .string()
      .meta({
        description:
          'Total number of active workers. This does not correspond directly to slot usage. This is the largest value observed since the last sample.',
      })
      .exactOptional(),
    completedUnits: z
      .string()
      .meta({ description: 'Total parallel units of work completed by this query.' })
      .exactOptional(),
    elapsedMs: z
      .string()
      .meta({ description: 'Milliseconds elapsed since the start of query execution.' })
      .exactOptional(),
    estimatedRunnableUnits: z
      .string()
      .meta({
        description:
          'Units of work that can be scheduled immediately. Providing additional slots for these units of work will accelerate the query, if no other query in the reservation needs additional slots.',
      })
      .exactOptional(),
    pendingUnits: z
      .string()
      .meta({
        description:
          'Total units of work remaining for the query. This number can be revised (increased or decreased) while the query is running.',
      })
      .exactOptional(),
    totalSlotMs: z
      .string()
      .meta({ description: 'Cumulative slot-ms consumed by the query.' })
      .exactOptional(),
  })
  .meta({ description: 'Summary of the state of query execution at a given time.' })

export type QueryTimelineSample = z.infer<typeof QueryTimelineSampleSchema>

export const JobStatistics4Schema = z
  .object({
    destinationUriFileCounts: z
      .array(z.string())
      .meta({
        description:
          "Output only. Number of files per destination URI or URI pattern specified in the extract configuration. These values will be in the same order as the URIs specified in the 'destinationUris' field.",
        readOnly: true,
      })
      .exactOptional(),
    inputBytes: z
      .string()
      .meta({
        description:
          "Output only. Number of user bytes extracted into the result. This is the byte count as computed by BigQuery for billing purposes and doesn't have any relationship with the number of actual result bytes extracted in the desired format.",
        readOnly: true,
      })
      .exactOptional(),
    timeline: z
      .array(QueryTimelineSampleSchema)
      .meta({ description: 'Output only. Describes a timeline of job execution.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Statistics for an extract job.' })

export type JobStatistics4 = z.infer<typeof JobStatistics4Schema>

export const JobStatistics3Schema = z
  .object({
    badRecords: z
      .string()
      .meta({
        description:
          'Output only. The number of bad records encountered. Note that if the job has failed because of more bad records encountered than the maximum allowed in the load job configuration, then this number can be less than the total number of bad records present in the input data.',
        readOnly: true,
      })
      .exactOptional(),
    inputFileBytes: z
      .string()
      .meta({
        description: 'Output only. Number of bytes of source data in a load job.',
        readOnly: true,
      })
      .exactOptional(),
    inputFiles: z
      .string()
      .meta({ description: 'Output only. Number of source files in a load job.', readOnly: true })
      .exactOptional(),
    outputBytes: z
      .string()
      .meta({
        description:
          'Output only. Size of the loaded data in bytes. Note that while a load job is in the running state, this value may change.',
        readOnly: true,
      })
      .exactOptional(),
    outputRows: z
      .string()
      .meta({
        description:
          'Output only. Number of rows imported in a load job. Note that while an import job is in the running state, this value may change.',
        readOnly: true,
      })
      .exactOptional(),
    timeline: z
      .array(QueryTimelineSampleSchema)
      .meta({ description: 'Output only. Describes a timeline of job execution.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Statistics for a load job.' })

export type JobStatistics3 = z.infer<typeof JobStatistics3Schema>

export const RowAccessPolicyReferenceSchema = z
  .object({
    datasetId: z
      .string()
      .meta({ description: 'Required. The ID of the dataset containing this row access policy.' })
      .exactOptional(),
    policyId: z
      .string()
      .meta({
        description:
          'Required. The ID of the row access policy. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 256 characters.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Required. The ID of the project containing this row access policy.' })
      .exactOptional(),
    tableId: z
      .string()
      .meta({ description: 'Required. The ID of the table containing this row access policy.' })
      .exactOptional(),
  })
  .meta({ description: 'Id path of a row access policy.' })

export type RowAccessPolicyReference = z.infer<typeof RowAccessPolicyReferenceSchema>

export const LoadQueryStatisticsSchema = z
  .object({
    badRecords: z
      .string()
      .meta({
        description:
          'Output only. The number of bad records encountered while processing a LOAD query. Note that if the job has failed because of more bad records encountered than the maximum allowed in the load job configuration, then this number can be less than the total number of bad records present in the input data.',
        readOnly: true,
      })
      .exactOptional(),
    bytesTransferred: z
      .string()
      .meta({
        description:
          'Output only. This field is deprecated. The number of bytes of source data copied over the network for a `LOAD` query. `transferred_bytes` has the canonical value for physical transferred bytes, which is used for BigQuery Omni billing.',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    inputFileBytes: z
      .string()
      .meta({
        description: 'Output only. Number of bytes of source data in a LOAD query.',
        readOnly: true,
      })
      .exactOptional(),
    inputFiles: z
      .string()
      .meta({ description: 'Output only. Number of source files in a LOAD query.', readOnly: true })
      .exactOptional(),
    outputBytes: z
      .string()
      .meta({
        description:
          'Output only. Size of the loaded data in bytes. Note that while a LOAD query is in the running state, this value may change.',
        readOnly: true,
      })
      .exactOptional(),
    outputRows: z
      .string()
      .meta({
        description:
          'Output only. Number of rows imported in a LOAD query. Note that while a LOAD query is in the running state, this value may change.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Statistics for a LOAD query.' })

export type LoadQueryStatistics = z.infer<typeof LoadQueryStatisticsSchema>

export const MaterializedViewSchema = z
  .object({
    chosen: z
      .boolean()
      .meta({
        description:
          'Whether the materialized view is chosen for the query. A materialized view can be chosen to rewrite multiple parts of the same query. If a materialized view is chosen to rewrite any part of the query, then this field is true, even if the materialized view was not chosen to rewrite others parts.',
      })
      .exactOptional(),
    estimatedBytesSaved: z
      .string()
      .meta({
        description:
          'If present, specifies a best-effort estimation of the bytes saved by using the materialized view rather than its base tables.',
      })
      .exactOptional(),
    rejectedReason: z
      .enum([
        'REJECTED_REASON_UNSPECIFIED',
        'NO_DATA',
        'COST',
        'BASE_TABLE_TRUNCATED',
        'BASE_TABLE_DATA_CHANGE',
        'BASE_TABLE_PARTITION_EXPIRATION_CHANGE',
        'BASE_TABLE_EXPIRED_PARTITION',
        'BASE_TABLE_INCOMPATIBLE_METADATA_CHANGE',
        'TIME_ZONE',
        'OUT_OF_TIME_TRAVEL_WINDOW',
        'BASE_TABLE_FINE_GRAINED_SECURITY_POLICY',
        'BASE_TABLE_TOO_STALE',
      ])
      .meta({
        description:
          'If present, specifies the reason why the materialized view was not chosen for the query.',
      })
      .exactOptional(),
    tableReference: TableReferenceSchema.meta({
      description: 'The candidate materialized view.',
    }).exactOptional(),
  })
  .meta({ description: 'A materialized view considered for a query job.' })

export type MaterializedView = z.infer<typeof MaterializedViewSchema>

export const MaterializedViewStatisticsSchema = z
  .object({
    materializedView: z
      .array(MaterializedViewSchema)
      .meta({
        description:
          'Materialized views considered for the query job. Only certain materialized views are used. For a detailed list, see the child message. If many materialized views are considered, then the list might be incomplete.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Statistics of materialized views considered in a query job.' })

export type MaterializedViewStatistics = z.infer<typeof MaterializedViewStatisticsSchema>

export const TableMetadataCacheUsageSchema = z
  .object({
    explanation: z
      .string()
      .meta({
        description: 'Free form human-readable reason metadata caching was unused for the job.',
      })
      .exactOptional(),
    tableReference: TableReferenceSchema.meta({
      description: 'Metadata caching eligible table referenced in the query.',
    }).exactOptional(),
    tableType: z
      .string()
      .meta({
        description: '[Table type](/bigquery/docs/reference/rest/v2/tables#Table.FIELDS.type).',
      })
      .exactOptional(),
    unusedReason: z
      .enum([
        'UNUSED_REASON_UNSPECIFIED',
        'EXCEEDED_MAX_STALENESS',
        'METADATA_CACHING_NOT_ENABLED',
        'OTHER_REASON',
      ])
      .meta({ description: 'Reason for not using metadata caching for the table.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Table level detail on the usage of metadata caching. Only set for Metadata caching eligible tables referenced in the query.',
  })

export type TableMetadataCacheUsage = z.infer<typeof TableMetadataCacheUsageSchema>

export const MetadataCacheStatisticsSchema = z
  .object({
    tableMetadataCacheUsage: z
      .array(TableMetadataCacheUsageSchema)
      .meta({
        description: 'Set for the Metadata caching eligible tables referenced in the query.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Statistics for metadata caching in BigLake tables.' })

export type MetadataCacheStatistics = z.infer<typeof MetadataCacheStatisticsSchema>

export const MlStatisticsSchema = z
  .object({
    hparamTrials: z
      .array(HparamTuningTrialSchema)
      .meta({
        description:
          'Output only. Trials of a [hyperparameter tuning job](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) sorted by trial_id.',
        readOnly: true,
      })
      .exactOptional(),
    iterationResults: z
      .array(IterationResultSchema)
      .meta({
        description:
          'Results for all completed iterations. Empty for [hyperparameter tuning jobs](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview).',
      })
      .exactOptional(),
    maxIterations: z
      .string()
      .meta({
        description:
          "Output only. Maximum number of iterations specified as max_iterations in the 'CREATE MODEL' query. The actual number of iterations may be less than this number due to early stop.",
        readOnly: true,
      })
      .exactOptional(),
    modelType: z
      .enum([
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
      ])
      .meta({
        description: 'Output only. The type of the model that is being trained.',
        readOnly: true,
      })
      .exactOptional(),
    trainingType: z
      .enum(['TRAINING_TYPE_UNSPECIFIED', 'SINGLE_TRAINING', 'HPARAM_TUNING'])
      .meta({ description: 'Output only. Training type of the job.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Job statistics specific to a BigQuery ML training job.' })

export type MlStatistics = z.infer<typeof MlStatisticsSchema>

export const StagePerformanceChangeInsightSchema = z
  .object({
    inputDataChange: InputDataChangeSchema.meta({
      description: 'Output only. Input data change insight of the query stage.',
      readOnly: true,
    }).exactOptional(),
    stageId: z
      .string()
      .meta({
        description: 'Output only. The stage id that the insight mapped to.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'Performance insights compared to the previous executions for a specific stage.',
  })

export type StagePerformanceChangeInsight = z.infer<typeof StagePerformanceChangeInsightSchema>

export const StagePerformanceStandaloneInsightSchema = z
  .object({
    biEngineReasons: z
      .array(BiEngineReasonSchema)
      .meta({
        description:
          'Output only. If present, the stage had the following reasons for being disqualified from BI Engine execution.',
        readOnly: true,
      })
      .exactOptional(),
    highCardinalityJoins: z
      .array(HighCardinalityJoinSchema)
      .meta({ description: 'Output only. High cardinality joins in the stage.', readOnly: true })
      .exactOptional(),
    insufficientShuffleQuota: z
      .boolean()
      .meta({
        description: 'Output only. True if the stage has insufficient shuffle quota.',
        readOnly: true,
      })
      .exactOptional(),
    slotContention: z
      .boolean()
      .meta({
        description: 'Output only. True if the stage has a slot contention issue.',
        readOnly: true,
      })
      .exactOptional(),
    stageId: z
      .string()
      .meta({
        description: 'Output only. The stage id that the insight mapped to.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Standalone performance insights for a specific stage.' })

export type StagePerformanceStandaloneInsight = z.infer<
  typeof StagePerformanceStandaloneInsightSchema
>

export const PerformanceInsightsSchema = z
  .object({
    avgPreviousExecutionMs: z
      .string()
      .meta({
        description:
          'Output only. Average execution ms of previous runs. Indicates the job ran slow compared to previous executions. To find previous executions, use INFORMATION_SCHEMA tables and filter jobs with same query hash.',
        readOnly: true,
      })
      .exactOptional(),
    stagePerformanceChangeInsights: z
      .array(StagePerformanceChangeInsightSchema)
      .meta({
        description:
          'Output only. Query stage performance insights compared to previous runs, for diagnosing performance regression.',
        readOnly: true,
      })
      .exactOptional(),
    stagePerformanceStandaloneInsights: z
      .array(StagePerformanceStandaloneInsightSchema)
      .meta({
        description:
          'Output only. Standalone query stage performance insights, for exploring potential improvements.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Performance insights for the job.' })

export type PerformanceInsights = z.infer<typeof PerformanceInsightsSchema>

export const QueryInfoSchema = z
  .object({
    optimizationDetails: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Output only. Information about query optimizations.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Query optimization information for a QUERY job.' })

export type QueryInfo = z.infer<typeof QueryInfoSchema>

export const SearchStatisticsSchema = z
  .object({
    indexUnusedReasons: z
      .array(IndexUnusedReasonSchema)
      .meta({
        description:
          'When `indexUsageMode` is `UNUSED` or `PARTIALLY_USED`, this field explains why indexes were not used in all or part of the search query. If `indexUsageMode` is `FULLY_USED`, this field is not populated.',
      })
      .exactOptional(),
    indexUsageMode: z
      .enum(['INDEX_USAGE_MODE_UNSPECIFIED', 'UNUSED', 'PARTIALLY_USED', 'FULLY_USED'])
      .meta({ description: 'Specifies the index usage mode for the query.' })
      .exactOptional(),
  })
  .meta({ description: 'Statistics for a search query. Populated as part of JobStatistics2.' })

export type SearchStatistics = z.infer<typeof SearchStatisticsSchema>

export const SparkLoggingInfoSchema = z
  .object({
    projectId: z
      .string()
      .meta({
        description: 'Output only. Project ID where the Spark logs were written.',
        readOnly: true,
      })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({ description: 'Output only. Resource type used for logging.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Spark job logs can be filtered by these fields in Cloud Logging.' })

export type SparkLoggingInfo = z.infer<typeof SparkLoggingInfoSchema>

export const SparkStatisticsSchema = z
  .object({
    endpoints: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Output only. Endpoints returned from Dataproc. Key list: - history_server_endpoint: A link to Spark job UI.',
        readOnly: true,
      })
      .exactOptional(),
    gcsStagingBucket: z
      .string()
      .meta({
        description:
          'Output only. The Google Cloud Storage bucket that is used as the default filesystem by the Spark application. This fields is only filled when the Spark procedure uses the INVOKER security mode. It is inferred from the system variable @@spark_proc_properties.staging_bucket if it is provided. Otherwise, BigQuery creates a default staging bucket for the job and returns the bucket name in this field. Example: * `gs://[bucket_name]`',
        readOnly: true,
      })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          "Output only. The Cloud KMS encryption key that is used to protect the resources created by the Spark job. If the Spark procedure uses DEFINER security mode, the Cloud KMS key is inferred from the Spark connection associated with the procedure if it is provided. Otherwise the key is inferred from the default key of the Spark connection's project if the CMEK organization policy is enforced. If the Spark procedure uses INVOKER security mode, the Cloud KMS encryption key is inferred from the system variable @@spark_proc_properties.kms_key_name if it is provided. Otherwise, the key is inferred fromt he default key of the BigQuery job's project if the CMEK organization policy is enforced. Example: * `projects/[kms_project_id]/locations/[region]/keyRings/[key_region]/cryptoKeys/[key]`",
        readOnly: true,
      })
      .exactOptional(),
    loggingInfo: SparkLoggingInfoSchema.meta({
      description: 'Output only. Logging info is used to generate a link to Cloud Logging.',
      readOnly: true,
    }).exactOptional(),
    sparkJobId: z
      .string()
      .meta({
        description: 'Output only. Spark job ID if a Spark job is created successfully.',
        readOnly: true,
      })
      .exactOptional(),
    sparkJobLocation: z
      .string()
      .meta({
        description:
          'Output only. Location where the Spark job is executed. A location is selected by BigQueury for jobs configured to run in a multi-region.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Statistics for a BigSpark query. Populated as part of JobStatistics2' })

export type SparkStatistics = z.infer<typeof SparkStatisticsSchema>

export const VectorSearchStatisticsSchema = z
  .object({
    indexUnusedReasons: z
      .array(IndexUnusedReasonSchema)
      .meta({
        description:
          'When `indexUsageMode` is `UNUSED` or `PARTIALLY_USED`, this field explains why indexes were not used in all or part of the vector search query. If `indexUsageMode` is `FULLY_USED`, this field is not populated.',
      })
      .exactOptional(),
    indexUsageMode: z
      .enum(['INDEX_USAGE_MODE_UNSPECIFIED', 'UNUSED', 'PARTIALLY_USED', 'FULLY_USED'])
      .meta({ description: 'Specifies the index usage mode for the query.' })
      .exactOptional(),
  })
  .meta({
    description: 'Statistics for a vector search query. Populated as part of JobStatistics2.',
  })

export type VectorSearchStatistics = z.infer<typeof VectorSearchStatisticsSchema>

export const JobStatistics2Schema = z
  .object({
    biEngineStatistics: BiEngineStatisticsSchema.meta({
      description: 'Output only. BI Engine specific Statistics.',
      readOnly: true,
    }).exactOptional(),
    billingTier: z
      .int32()
      .meta({
        description:
          'Output only. Billing tier for the job. This is a BigQuery-specific concept which is not related to the Google Cloud notion of "free tier". The value here is a measure of the query\'s resource consumption relative to the amount of data scanned. For on-demand queries, the limit is 100, and all queries within this limit are billed at the standard on-demand rates. On-demand queries that exceed this limit will fail with a billingTierLimitExceeded error.',
        readOnly: true,
      })
      .exactOptional(),
    cacheHit: z
      .boolean()
      .meta({
        description: 'Output only. Whether the query result was fetched from the query cache.',
        readOnly: true,
      })
      .exactOptional(),
    dclTargetDataset: DatasetReferenceSchema.meta({
      description: 'Output only. Referenced dataset for DCL statement.',
      readOnly: true,
    }).exactOptional(),
    dclTargetTable: TableReferenceSchema.meta({
      description: 'Output only. Referenced table for DCL statement.',
      readOnly: true,
    }).exactOptional(),
    dclTargetView: TableReferenceSchema.meta({
      description: 'Output only. Referenced view for DCL statement.',
      readOnly: true,
    }).exactOptional(),
    ddlAffectedRowAccessPolicyCount: z
      .string()
      .meta({
        description:
          'Output only. The number of row access policies affected by a DDL statement. Present only for DROP ALL ROW ACCESS POLICIES queries.',
        readOnly: true,
      })
      .exactOptional(),
    ddlDestinationTable: TableReferenceSchema.meta({
      description:
        'Output only. The table after rename. Present only for ALTER TABLE RENAME TO query.',
      readOnly: true,
    }).exactOptional(),
    ddlOperationPerformed: z
      .string()
      .meta({
        description:
          'Output only. The DDL operation performed, possibly dependent on the pre-existence of the DDL target.',
        readOnly: true,
      })
      .exactOptional(),
    ddlTargetDataset: DatasetReferenceSchema.meta({
      description:
        'Output only. The DDL target dataset. Present only for CREATE/ALTER/DROP SCHEMA(dataset) queries.',
      readOnly: true,
    }).exactOptional(),
    ddlTargetRoutine: RoutineReferenceSchema.meta({
      description:
        'Output only. [Beta] The DDL target routine. Present only for CREATE/DROP FUNCTION/PROCEDURE queries.',
      readOnly: true,
    }).exactOptional(),
    ddlTargetRowAccessPolicy: RowAccessPolicyReferenceSchema.meta({
      description:
        'Output only. The DDL target row access policy. Present only for CREATE/DROP ROW ACCESS POLICY queries.',
      readOnly: true,
    }).exactOptional(),
    ddlTargetTable: TableReferenceSchema.meta({
      description:
        'Output only. The DDL target table. Present only for CREATE/DROP TABLE/VIEW and DROP ALL ROW ACCESS POLICIES queries.',
      readOnly: true,
    }).exactOptional(),
    dmlStats: DmlStatisticsSchema.meta({
      description:
        'Output only. Detailed statistics for DML statements INSERT, UPDATE, DELETE, MERGE or TRUNCATE.',
      readOnly: true,
    }).exactOptional(),
    estimatedBytesProcessed: z
      .string()
      .meta({
        description: 'Output only. The original estimate of bytes processed for the job.',
        readOnly: true,
      })
      .exactOptional(),
    exportDataStatistics: ExportDataStatisticsSchema.meta({
      description: 'Output only. Stats for EXPORT DATA statement.',
      readOnly: true,
    }).exactOptional(),
    externalServiceCosts: z
      .array(ExternalServiceCostSchema)
      .meta({
        description:
          'Output only. Job cost breakdown as bigquery internal cost and external service costs.',
        readOnly: true,
      })
      .exactOptional(),
    loadQueryStatistics: LoadQueryStatisticsSchema.meta({
      description: 'Output only. Statistics for a LOAD query.',
      readOnly: true,
    }).exactOptional(),
    materializedViewStatistics: MaterializedViewStatisticsSchema.meta({
      description: 'Output only. Statistics of materialized views of a query job.',
      readOnly: true,
    }).exactOptional(),
    metadataCacheStatistics: MetadataCacheStatisticsSchema.meta({
      description: 'Output only. Statistics of metadata cache usage in a query for BigLake tables.',
      readOnly: true,
    }).exactOptional(),
    mlStatistics: MlStatisticsSchema.meta({
      description: 'Output only. Statistics of a BigQuery ML training job.',
      readOnly: true,
    }).exactOptional(),
    modelTraining: BigQueryModelTrainingSchema.meta({ description: 'Deprecated.' }).exactOptional(),
    modelTrainingCurrentIteration: z.int32().meta({ description: 'Deprecated.' }).exactOptional(),
    modelTrainingExpectedTotalIteration: z
      .string()
      .meta({ description: 'Deprecated.' })
      .exactOptional(),
    numDmlAffectedRows: z
      .string()
      .meta({
        description:
          'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
        readOnly: true,
      })
      .exactOptional(),
    performanceInsights: PerformanceInsightsSchema.meta({
      description: 'Output only. Performance insights.',
      readOnly: true,
    }).exactOptional(),
    queryInfo: QueryInfoSchema.meta({
      description: 'Output only. Query optimization information for a QUERY job.',
      readOnly: true,
    }).exactOptional(),
    queryPlan: z
      .array(ExplainQueryStageSchema)
      .meta({ description: 'Output only. Describes execution plan for the query.', readOnly: true })
      .exactOptional(),
    referencedRoutines: z
      .array(RoutineReferenceSchema)
      .meta({ description: 'Output only. Referenced routines for the job.', readOnly: true })
      .exactOptional(),
    referencedTables: z
      .array(TableReferenceSchema)
      .meta({
        description:
          'Output only. Referenced tables for the job. Queries that reference more than 50 tables will not have a complete list.',
        readOnly: true,
      })
      .exactOptional(),
    reservationUsage: z
      .array(
        z
          .object({
            name: z
              .string()
              .meta({
                description: 'Reservation name or "unreserved" for on-demand resources usage.',
              })
              .exactOptional(),
            slotMs: z
              .string()
              .meta({
                description:
                  'Total slot milliseconds used by the reservation for a particular job.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Job resource usage breakdown by reservation.' }),
      )
      .meta({
        description:
          'Output only. Job resource usage breakdown by reservation. This field reported misleading information and will no longer be populated.',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    schema: TableSchemaSchema.meta({
      description:
        'Output only. The schema of the results. Present only for successful dry run of non-legacy SQL queries.',
      readOnly: true,
    }).exactOptional(),
    searchStatistics: SearchStatisticsSchema.meta({
      description: 'Output only. Search query specific statistics.',
      readOnly: true,
    }).exactOptional(),
    sparkStatistics: SparkStatisticsSchema.meta({
      description: 'Output only. Statistics of a Spark procedure job.',
      readOnly: true,
    }).exactOptional(),
    statementType: z
      .string()
      .meta({
        description:
          'Output only. The type of query statement, if valid. Possible values: * `SELECT`: [`SELECT`](/bigquery/docs/reference/standard-sql/query-syntax#select_list) statement. * `ASSERT`: [`ASSERT`](/bigquery/docs/reference/standard-sql/debugging-statements#assert) statement. * `INSERT`: [`INSERT`](/bigquery/docs/reference/standard-sql/dml-syntax#insert_statement) statement. * `UPDATE`: [`UPDATE`](/bigquery/docs/reference/standard-sql/query-syntax#update_statement) statement. * `DELETE`: [`DELETE`](/bigquery/docs/reference/standard-sql/data-manipulation-language) statement. * `MERGE`: [`MERGE`](/bigquery/docs/reference/standard-sql/data-manipulation-language) statement. * `CREATE_TABLE`: [`CREATE TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_table_statement) statement, without `AS SELECT`. * `CREATE_TABLE_AS_SELECT`: [`CREATE TABLE AS SELECT`](/bigquery/docs/reference/standard-sql/data-definition-language#query_statement) statement. * `CREATE_VIEW`: [`CREATE VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#create_view_statement) statement. * `CREATE_MODEL`: [`CREATE MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-create#create_model_statement) statement. * `CREATE_MATERIALIZED_VIEW`: [`CREATE MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#create_materialized_view_statement) statement. * `CREATE_FUNCTION`: [`CREATE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#create_function_statement) statement. * `CREATE_TABLE_FUNCTION`: [`CREATE TABLE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#create_table_function_statement) statement. * `CREATE_PROCEDURE`: [`CREATE PROCEDURE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_procedure) statement. * `CREATE_ROW_ACCESS_POLICY`: [`CREATE ROW ACCESS POLICY`](/bigquery/docs/reference/standard-sql/data-definition-language#create_row_access_policy_statement) statement. * `CREATE_SCHEMA`: [`CREATE SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#create_schema_statement) statement. * `CREATE_SNAPSHOT_TABLE`: [`CREATE SNAPSHOT TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_snapshot_table_statement) statement. * `CREATE_SEARCH_INDEX`: [`CREATE SEARCH INDEX`](/bigquery/docs/reference/standard-sql/data-definition-language#create_search_index_statement) statement. * `DROP_TABLE`: [`DROP TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_table_statement) statement. * `DROP_EXTERNAL_TABLE`: [`DROP EXTERNAL TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_external_table_statement) statement. * `DROP_VIEW`: [`DROP VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_view_statement) statement. * `DROP_MODEL`: [`DROP MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-drop-model) statement. * `DROP_MATERIALIZED_VIEW`: [`DROP MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_materialized_view_statement) statement. * `DROP_FUNCTION` : [`DROP FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_function_statement) statement. * `DROP_TABLE_FUNCTION` : [`DROP TABLE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_table_function) statement. * `DROP_PROCEDURE`: [`DROP PROCEDURE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_procedure_statement) statement. * `DROP_SEARCH_INDEX`: [`DROP SEARCH INDEX`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_search_index) statement. * `DROP_SCHEMA`: [`DROP SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_schema_statement) statement. * `DROP_SNAPSHOT_TABLE`: [`DROP SNAPSHOT TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_snapshot_table_statement) statement. * `DROP_ROW_ACCESS_POLICY`: [`DROP [ALL] ROW ACCESS POLICY|POLICIES`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_row_access_policy_statement) statement. * `ALTER_TABLE`: [`ALTER TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_table_set_options_statement) statement. * `ALTER_VIEW`: [`ALTER VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_view_set_options_statement) statement. * `ALTER_MATERIALIZED_VIEW`: [`ALTER MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_materialized_view_set_options_statement) statement. * `ALTER_SCHEMA`: [`ALTER SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#aalter_schema_set_options_statement) statement. * `SCRIPT`: [`SCRIPT`](/bigquery/docs/reference/standard-sql/procedural-language). * `TRUNCATE_TABLE`: [`TRUNCATE TABLE`](/bigquery/docs/reference/standard-sql/dml-syntax#truncate_table_statement) statement. * `CREATE_EXTERNAL_TABLE`: [`CREATE EXTERNAL TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_external_table_statement) statement. * `EXPORT_DATA`: [`EXPORT DATA`](/bigquery/docs/reference/standard-sql/other-statements#export_data_statement) statement. * `EXPORT_MODEL`: [`EXPORT MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-export-model) statement. * `LOAD_DATA`: [`LOAD DATA`](/bigquery/docs/reference/standard-sql/other-statements#load_data_statement) statement. * `CALL`: [`CALL`](/bigquery/docs/reference/standard-sql/procedural-language#call) statement.',
        readOnly: true,
      })
      .exactOptional(),
    timeline: z
      .array(QueryTimelineSampleSchema)
      .meta({ description: 'Output only. Describes a timeline of job execution.', readOnly: true })
      .exactOptional(),
    totalBytesBilled: z
      .string()
      .meta({
        description:
          'Output only. If the project is configured to use on-demand pricing, then this field contains the total bytes billed for the job. If the project is configured to use flat-rate pricing, then you are not billed for bytes and this field is informational only.',
        readOnly: true,
      })
      .exactOptional(),
    totalBytesProcessed: z
      .string()
      .meta({ description: 'Output only. Total bytes processed for the job.', readOnly: true })
      .exactOptional(),
    totalBytesProcessedAccuracy: z
      .string()
      .meta({
        description:
          'Output only. For dry-run jobs, totalBytesProcessed is an estimate and this field specifies the accuracy of the estimate. Possible values can be: UNKNOWN: accuracy of the estimate is unknown. PRECISE: estimate is precise. LOWER_BOUND: estimate is lower bound of what the query would cost. UPPER_BOUND: estimate is upper bound of what the query would cost.',
        readOnly: true,
      })
      .exactOptional(),
    totalPartitionsProcessed: z
      .string()
      .meta({
        description:
          'Output only. Total number of partitions processed from all partitioned tables referenced in the job.',
        readOnly: true,
      })
      .exactOptional(),
    totalSlotMs: z
      .string()
      .meta({ description: 'Output only. Slot-milliseconds for the job.', readOnly: true })
      .exactOptional(),
    transferredBytes: z
      .string()
      .meta({
        description:
          'Output only. Total bytes transferred for cross-cloud queries such as Cross Cloud Transfer and CREATE TABLE AS SELECT (CTAS).',
        readOnly: true,
      })
      .exactOptional(),
    undeclaredQueryParameters: z
      .array(QueryParameterSchema)
      .meta({
        description:
          'Output only. GoogleSQL only: list of undeclared query parameters detected during a dry run validation.',
        readOnly: true,
      })
      .exactOptional(),
    vectorSearchStatistics: VectorSearchStatisticsSchema.meta({
      description: 'Output only. Vector Search query specific statistics.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Statistics for a query job.' })

export type JobStatistics2 = z.infer<typeof JobStatistics2Schema>

export const RowLevelSecurityStatisticsSchema = z
  .object({
    rowLevelSecurityApplied: z
      .boolean()
      .meta({ description: 'Whether any accessed data was protected by row access policies.' })
      .exactOptional(),
  })
  .meta({ description: 'Statistics for row-level security.' })

export type RowLevelSecurityStatistics = z.infer<typeof RowLevelSecurityStatisticsSchema>

export const ScriptStackFrameSchema = z
  .object({
    endColumn: z
      .int32()
      .meta({ description: 'Output only. One-based end column.', readOnly: true })
      .exactOptional(),
    endLine: z
      .int32()
      .meta({ description: 'Output only. One-based end line.', readOnly: true })
      .exactOptional(),
    procedureId: z
      .string()
      .meta({
        description: 'Output only. Name of the active procedure, empty if in a top-level script.',
        readOnly: true,
      })
      .exactOptional(),
    startColumn: z
      .int32()
      .meta({ description: 'Output only. One-based start column.', readOnly: true })
      .exactOptional(),
    startLine: z
      .int32()
      .meta({ description: 'Output only. One-based start line.', readOnly: true })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'Output only. Text of the current statement/expression.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the location of the statement/expression being evaluated. Line and column numbers are defined as follows: - Line and column numbers start with one. That is, line 1 column 1 denotes the start of the script. - When inside a stored procedure, all line/column numbers are relative to the procedure body, not the script in which the procedure was defined. - Start/end positions exclude leading/trailing comments and whitespace. The end position always ends with a ";", when present. - Multi-byte Unicode characters are treated as just one column. - If the original script (or procedure definition) contains TAB characters, a tab "snaps" the indentation forward to the nearest multiple of 8 characters, plus 1. For example, a TAB on column 1, 2, 3, 4, 5, 6 , or 8 will advance the next character to column 9. A TAB on column 9, 10, 11, 12, 13, 14, 15, or 16 will advance the next character to column 17.',
  })

export type ScriptStackFrame = z.infer<typeof ScriptStackFrameSchema>

export const ScriptStatisticsSchema = z
  .object({
    evaluationKind: z
      .enum(['EVALUATION_KIND_UNSPECIFIED', 'STATEMENT', 'EXPRESSION'])
      .meta({ description: 'Whether this child job was a statement or expression.' })
      .exactOptional(),
    stackFrames: z
      .array(ScriptStackFrameSchema)
      .meta({
        description:
          'Stack trace showing the line/column/procedure name of each frame on the stack at the point where the current evaluation happened. The leaf frame is first, the primary script is last. Never empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Job statistics specific to the child job of a script.' })

export type ScriptStatistics = z.infer<typeof ScriptStatisticsSchema>

export const SessionInfoSchema = z
  .object({
    sessionId: z
      .string()
      .meta({ description: 'Output only. The id of the session.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: '[Preview] Information related to sessions.' })

export type SessionInfo = z.infer<typeof SessionInfoSchema>

export const TransactionInfoSchema = z
  .object({
    transactionId: z
      .string()
      .meta({ description: 'Output only. [Alpha] Id of the transaction.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: '[Alpha] Information of a multi-statement transaction.' })

export type TransactionInfo = z.infer<typeof TransactionInfoSchema>

export const JobStatisticsSchema = z
  .object({
    completionRatio: z
      .number()
      .meta({
        description:
          'Output only. [TrustedTester] Job progress (0.0 -> 1.0) for LOAD and EXTRACT jobs.',
        readOnly: true,
      })
      .exactOptional(),
    copy: JobStatistics5Schema.meta({
      description: 'Output only. Statistics for a copy job.',
      readOnly: true,
    }).exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'Output only. Creation time of this job, in milliseconds since the epoch. This field will be present on all jobs.',
        readOnly: true,
      })
      .exactOptional(),
    dataMaskingStatistics: DataMaskingStatisticsSchema.meta({
      description:
        'Output only. Statistics for data-masking. Present only for query and extract jobs.',
      readOnly: true,
    }).exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Output only. End time of this job, in milliseconds since the epoch. This field will be present whenever a job is in the DONE state.',
        readOnly: true,
      })
      .exactOptional(),
    extract: JobStatistics4Schema.meta({
      description: 'Output only. Statistics for an extract job.',
      readOnly: true,
    }).exactOptional(),
    finalExecutionDurationMs: z
      .string()
      .meta({
        description:
          'Output only. The duration in milliseconds of the execution of the final attempt of this job, as BigQuery may internally re-attempt to execute the job.',
        readOnly: true,
      })
      .exactOptional(),
    load: JobStatistics3Schema.meta({
      description: 'Output only. Statistics for a load job.',
      readOnly: true,
    }).exactOptional(),
    numChildJobs: z
      .string()
      .meta({ description: 'Output only. Number of child jobs executed.', readOnly: true })
      .exactOptional(),
    parentJobId: z
      .string()
      .meta({
        description: 'Output only. If this is a child job, specifies the job ID of the parent.',
        readOnly: true,
      })
      .exactOptional(),
    query: JobStatistics2Schema.meta({
      description: 'Output only. Statistics for a query job.',
      readOnly: true,
    }).exactOptional(),
    quotaDeferments: z
      .array(z.string())
      .meta({
        description: "Output only. Quotas which delayed this job's start time.",
        readOnly: true,
      })
      .exactOptional(),
    reservationUsage: z
      .array(
        z
          .object({
            name: z
              .string()
              .meta({
                description: 'Reservation name or "unreserved" for on-demand resources usage.',
              })
              .exactOptional(),
            slotMs: z
              .string()
              .meta({
                description:
                  'Total slot milliseconds used by the reservation for a particular job.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Job resource usage breakdown by reservation.' }),
      )
      .meta({
        description:
          'Output only. Job resource usage breakdown by reservation. This field reported misleading information and will no longer be populated.',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    reservation_id: z
      .string()
      .meta({
        description:
          'Output only. Name of the primary reservation assigned to this job. Note that this could be different than reservations reported in the reservation usage field if parent reservations were used to execute this job.',
        readOnly: true,
      })
      .exactOptional(),
    rowLevelSecurityStatistics: RowLevelSecurityStatisticsSchema.meta({
      description:
        'Output only. Statistics for row-level security. Present only for query and extract jobs.',
      readOnly: true,
    }).exactOptional(),
    scriptStatistics: ScriptStatisticsSchema.meta({
      description:
        'Output only. If this a child job of a script, specifies information about the context of this job within the script.',
      readOnly: true,
    }).exactOptional(),
    sessionInfo: SessionInfoSchema.meta({
      description: 'Output only. Information of the session if this job is part of one.',
      readOnly: true,
    }).exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Output only. Start time of this job, in milliseconds since the epoch. This field will be present when the job transitions from the PENDING state to either RUNNING or DONE.',
        readOnly: true,
      })
      .exactOptional(),
    totalBytesProcessed: z
      .string()
      .meta({ description: 'Output only. Total bytes processed for the job.', readOnly: true })
      .exactOptional(),
    totalSlotMs: z
      .string()
      .meta({ description: 'Output only. Slot-milliseconds for the job.', readOnly: true })
      .exactOptional(),
    transactionInfo: TransactionInfoSchema.meta({
      description:
        'Output only. [Alpha] Information of the multi-statement transaction if this job is part of one. This property is only expected on a child job or a job that is in a session. A script parent job is not part of the transaction started in the script.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Statistics for a single job execution.' })

export type JobStatistics = z.infer<typeof JobStatisticsSchema>

export const JobStatusSchema = z.object({
  errorResult: ErrorProtoSchema.meta({
    description:
      'Output only. Final error result of the job. If present, indicates that the job has completed and was unsuccessful.',
    readOnly: true,
  }).exactOptional(),
  errors: z
    .array(ErrorProtoSchema)
    .meta({
      description:
        'Output only. The first errors encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has not completed or was unsuccessful.',
      readOnly: true,
    })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description:
        "Output only. Running state of the job. Valid states include 'PENDING', 'RUNNING', and 'DONE'.",
      readOnly: true,
    })
    .exactOptional(),
})

export type JobStatus = z.infer<typeof JobStatusSchema>

export const JobSchema = z.object({
  configuration: JobConfigurationSchema.meta({
    description: 'Required. Describes the job configuration.',
  }).exactOptional(),
  etag: z
    .string()
    .meta({ description: 'Output only. A hash of this resource.', readOnly: true })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Output only. Opaque ID field of the job.', readOnly: true })
    .exactOptional(),
  jobCreationReason: JobCreationReasonSchema.meta({
    description:
      'Output only. If set, it provides the reason why a Job was created. If not set, it should be treated as the default: REQUESTED. This feature is not yet available. Jobs will always be created.',
    readOnly: true,
  }).exactOptional(),
  jobReference: JobReferenceSchema.meta({
    description: 'Optional. Reference describing the unique-per-user name of the job.',
  }).exactOptional(),
  kind: z
    .string()
    .default('bigquery#job')
    .meta({ description: 'Output only. The type of the resource.', readOnly: true })
    .exactOptional(),
  principal_subject: z
    .string()
    .meta({
      description:
        'Output only. [Full-projection-only] String representation of identity of requesting party. Populated for both first- and third-party identities. Only present for APIs that support third-party identities.',
      readOnly: true,
    })
    .exactOptional(),
  selfLink: z
    .string()
    .meta({
      description: 'Output only. A URL that can be used to access the resource again.',
      readOnly: true,
    })
    .exactOptional(),
  statistics: JobStatisticsSchema.meta({
    description:
      'Output only. Information about the job, including starting time and ending time of the job.',
    readOnly: true,
  }).exactOptional(),
  status: JobStatusSchema.meta({
    description:
      'Output only. The status of this job. Examine this value when polling an asynchronous job to see if the job is complete.',
    readOnly: true,
  }).exactOptional(),
  user_email: z
    .string()
    .meta({
      description: 'Output only. Email address of the user who ran the job.',
      readOnly: true,
    })
    .exactOptional(),
})

export type Job = z.infer<typeof JobSchema>

export const JobCancelResponseSchema = z
  .object({
    job: JobSchema.meta({ description: 'The final state of the job.' }).exactOptional(),
    kind: z
      .string()
      .default('bigquery#jobCancelResponse')
      .meta({ description: 'The resource type of the response.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes format of a jobs cancellation response.' })

export type JobCancelResponse = z.infer<typeof JobCancelResponseSchema>

export const JobListSchema = z
  .object({
    etag: z.string().meta({ description: 'A hash of this page of results.' }).exactOptional(),
    jobs: z
      .array(
        z
          .object({
            configuration: JobConfigurationSchema.meta({
              description: 'Required. Describes the job configuration.',
            }).exactOptional(),
            errorResult: ErrorProtoSchema.meta({
              description: 'A result object that will be present only if the job has failed.',
            }).exactOptional(),
            id: z.string().meta({ description: 'Unique opaque ID of the job.' }).exactOptional(),
            jobReference: JobReferenceSchema.meta({
              description: 'Unique opaque ID of the job.',
            }).exactOptional(),
            kind: z.string().meta({ description: 'The resource type.' }).exactOptional(),
            principal_subject: z
              .string()
              .meta({
                description:
                  '[Full-projection-only] String representation of identity of requesting party. Populated for both first- and third-party identities. Only present for APIs that support third-party identities.',
              })
              .exactOptional(),
            state: z
              .string()
              .meta({
                description:
                  'Running state of the job. When the state is DONE, errorResult can be checked to determine whether the job succeeded or failed.',
              })
              .exactOptional(),
            statistics: JobStatisticsSchema.meta({
              description:
                'Output only. Information about the job, including starting time and ending time of the job.',
              readOnly: true,
            }).exactOptional(),
            status: JobStatusSchema.meta({
              description: '[Full-projection-only] Describes the status of this job.',
            }).exactOptional(),
            user_email: z
              .string()
              .meta({
                description: '[Full-projection-only] Email address of the user who ran the job.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'ListFormatJob is a partial projection of job information returned as part of a jobs.list response.',
          }),
      )
      .meta({ description: 'List of jobs that were requested.' })
      .exactOptional(),
    kind: z
      .string()
      .default('bigquery#jobList')
      .meta({ description: 'The resource type of the response.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to request the next page of results.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({
        description:
          'A list of skipped locations that were unreachable. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations. Example: "europe-west5"',
      })
      .exactOptional(),
  })
  .meta({ description: 'JobList is the response format for a jobs.list call.' })

export type JobList = z.infer<typeof JobListSchema>

export const JsonValueSchema = z.any()

export type JsonValue = z.infer<typeof JsonValueSchema>

export const JsonObjectSchema = z
  .record(z.string(), JsonValueSchema)
  .meta({ description: 'Represents a single JSON object.' })

export type JsonObject = z.infer<typeof JsonObjectSchema>

export const RemoteModelInfoSchema = z
  .object({
    connection: z
      .string()
      .meta({
        description:
          'Output only. Fully qualified name of the user-provided connection object of the remote model. Format: ```"projects/{project_id}/locations/{location_id}/connections/{connection_id}"```',
        readOnly: true,
      })
      .exactOptional(),
    endpoint: z
      .string()
      .meta({ description: 'Output only. The endpoint for remote model.', readOnly: true })
      .exactOptional(),
    maxBatchingRows: z
      .string()
      .meta({
        description:
          'Output only. Max number of rows in each batch sent to the remote service. If unset, the number of rows in each batch is set dynamically.',
        readOnly: true,
      })
      .exactOptional(),
    remoteModelVersion: z
      .string()
      .meta({ description: 'Output only. The model version for LLM.', readOnly: true })
      .exactOptional(),
    remoteServiceType: z
      .enum([
        'REMOTE_SERVICE_TYPE_UNSPECIFIED',
        'CLOUD_AI_TRANSLATE_V3',
        'CLOUD_AI_VISION_V1',
        'CLOUD_AI_NATURAL_LANGUAGE_V1',
        'CLOUD_AI_SPEECH_TO_TEXT_V2',
      ])
      .meta({
        description: 'Output only. The remote service type for remote model.',
        readOnly: true,
      })
      .exactOptional(),
    speechRecognizer: z
      .string()
      .meta({
        description:
          'Output only. The name of the speech recognizer to use for speech recognition. The expected format is `projects/{project}/locations/{location}/recognizers/{recognizer}`. Customers can specify this field at model creation. If not specified, a default recognizer `projects/{model project}/locations/global/recognizers/_` will be used. See more details at [recognizers](https://cloud.google.com/speech-to-text/v2/docs/reference/rest/v2/projects.locations.recognizers)',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Remote Model Info' })

export type RemoteModelInfo = z.infer<typeof RemoteModelInfoSchema>

export const TrainingRunSchema = z
  .object({
    classLevelGlobalExplanations: z
      .array(GlobalExplanationSchema)
      .meta({
        description:
          'Output only. Global explanation contains the explanation of top features on the class level. Applies to classification models only.',
        readOnly: true,
      })
      .exactOptional(),
    dataSplitResult: DataSplitResultSchema.meta({
      description:
        'Output only. Data split result of the training run. Only set when the input data is actually split.',
      readOnly: true,
    }).exactOptional(),
    evaluationMetrics: EvaluationMetricsSchema.meta({
      description:
        'Output only. The evaluation metrics over training/eval data that were computed at the end of training.',
      readOnly: true,
    }).exactOptional(),
    modelLevelGlobalExplanation: GlobalExplanationSchema.meta({
      description:
        'Output only. Global explanation contains the explanation of top features on the model level. Applies to both regression and classification models.',
      readOnly: true,
    }).exactOptional(),
    results: z
      .array(IterationResultSchema)
      .meta({
        description: 'Output only. Output of each iteration run, results.size() <= max_iterations.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. The start time of this training run.', readOnly: true })
      .exactOptional(),
    trainingOptions: TrainingOptionsSchema.meta({
      description:
        'Output only. Options that were used for this training run, includes user specified and default options that were used.',
      readOnly: true,
    }).exactOptional(),
    trainingStartTime: z
      .string()
      .meta({
        description:
          'Output only. The start time of this training run, in milliseconds since epoch.',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    vertexAiModelId: z
      .string()
      .meta({
        description:
          'The model id in the [Vertex AI Model Registry](https://cloud.google.com/vertex-ai/docs/model-registry/introduction) for this training run.',
      })
      .exactOptional(),
    vertexAiModelVersion: z
      .string()
      .meta({
        description:
          'Output only. The model version in the [Vertex AI Model Registry](https://cloud.google.com/vertex-ai/docs/model-registry/introduction) for this training run.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a single training query run for the model.' })

export type TrainingRun = z.infer<typeof TrainingRunSchema>

export const TransformColumnSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Output only. Name of the column.', readOnly: true })
      .exactOptional(),
    transformSql: z
      .string()
      .meta({
        description: 'Output only. The SQL expression used in the column transform.',
        readOnly: true,
      })
      .exactOptional(),
    type: StandardSqlDataTypeSchema.meta({
      description: 'Output only. Data type of the column after the transform.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Information about a single transform column.' })

export type TransformColumn = z.infer<typeof TransformColumnSchema>

export const ModelSchema = z.object({
  bestTrialId: z
    .string()
    .meta({ description: 'The best trial_id across all training runs.', deprecated: true })
    .exactOptional(),
  creationTime: z
    .string()
    .meta({
      description:
        'Output only. The time when this model was created, in millisecs since the epoch.',
      readOnly: true,
    })
    .exactOptional(),
  defaultTrialId: z
    .string()
    .meta({
      description:
        'Output only. The default trial_id to use in TVFs when the trial_id is not passed in. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the best trial ID. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the smallest trial ID among all Pareto optimal trials.',
      readOnly: true,
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Optional. A user-friendly description of this model.' })
    .exactOptional(),
  encryptionConfiguration: EncryptionConfigurationSchema.meta({
    description:
      'Custom encryption configuration (e.g., Cloud KMS keys). This shows the encryption configuration of the model data while stored in BigQuery storage. This field can be used with PatchModel to update encryption key for an already encrypted model.',
  }).exactOptional(),
  etag: z
    .string()
    .meta({ description: 'Output only. A hash of this resource.', readOnly: true })
    .exactOptional(),
  expirationTime: z
    .string()
    .meta({
      description:
        'Optional. The time when this model expires, in milliseconds since the epoch. If not present, the model will persist indefinitely. Expired models will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created models.',
    })
    .exactOptional(),
  featureColumns: z
    .array(StandardSqlFieldSchema)
    .meta({
      description:
        'Output only. Input feature columns for the model inference. If the model is trained with TRANSFORM clause, these are the input of the TRANSFORM clause.',
      readOnly: true,
    })
    .exactOptional(),
  friendlyName: z
    .string()
    .meta({ description: 'Optional. A descriptive name for this model.' })
    .exactOptional(),
  hparamSearchSpaces: HparamSearchSpacesSchema.meta({
    description: 'Output only. All hyperparameter search spaces in this model.',
    readOnly: true,
  }).exactOptional(),
  hparamTrials: z
    .array(HparamTuningTrialSchema)
    .meta({
      description:
        'Output only. Trials of a [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) model sorted by trial_id.',
      readOnly: true,
    })
    .exactOptional(),
  labelColumns: z
    .array(StandardSqlFieldSchema)
    .meta({
      description:
        'Output only. Label columns that were used to train this model. The output of the model will have a "predicted_" prefix to these columns.',
      readOnly: true,
    })
    .exactOptional(),
  labels: z
    .record(z.string(), z.string())
    .meta({
      description:
        'The labels associated with this model. You can use these to organize and group your models. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
    })
    .exactOptional(),
  lastModifiedTime: z
    .string()
    .meta({
      description:
        'Output only. The time when this model was last modified, in millisecs since the epoch.',
      readOnly: true,
    })
    .exactOptional(),
  location: z
    .string()
    .meta({
      description:
        'Output only. The geographic location where the model resides. This value is inherited from the dataset.',
      readOnly: true,
    })
    .exactOptional(),
  modelReference: ModelReferenceSchema.meta({
    description: 'Required. Unique identifier for this model.',
  }).exactOptional(),
  modelType: z
    .enum([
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
    ])
    .meta({ description: 'Output only. Type of the model resource.', readOnly: true })
    .exactOptional(),
  optimalTrialIds: z
    .array(z.string())
    .meta({
      description:
        'Output only. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it only contains the best trial. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it contains all Pareto optimal trials sorted by trial_id.',
      readOnly: true,
    })
    .exactOptional(),
  remoteModelInfo: RemoteModelInfoSchema.meta({
    description: 'Output only. Remote model info',
    readOnly: true,
  }).exactOptional(),
  trainingRuns: z
    .array(TrainingRunSchema)
    .meta({ description: 'Information for all training runs in increasing order of start_time.' })
    .exactOptional(),
  transformColumns: z
    .array(TransformColumnSchema)
    .meta({
      description:
        'Output only. This field will be populated if a TRANSFORM clause was used to train a model. TRANSFORM clause (if used) takes feature_columns as input and outputs transform_columns. transform_columns then are used to train the model.',
      readOnly: true,
    })
    .exactOptional(),
})

export type Model = z.infer<typeof ModelSchema>

export const ListModelsResponseSchema = z
  .object({
    models: z
      .array(ModelSchema)
      .meta({
        description:
          'Models in the requested dataset. Only the following fields are populated: model_reference, model_type, creation_time, last_modified_time and labels.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to request the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response format for a single page when listing BigQuery ML models.' })

export type ListModelsResponse = z.infer<typeof ListModelsResponseSchema>

export const RemoteFunctionOptionsSchema = z
  .object({
    connection: z
      .string()
      .meta({
        description:
          'Fully qualified name of the user-provided connection object which holds the authentication information to send requests to the remote service. Format: ```"projects/{projectId}/locations/{locationId}/connections/{connectionId}"```',
      })
      .exactOptional(),
    endpoint: z
      .string()
      .meta({
        description:
          'Endpoint of the user-provided remote service, e.g. ```https://us-east1-my_gcf_project.cloudfunctions.net/remote_add```',
      })
      .exactOptional(),
    maxBatchingRows: z
      .string()
      .meta({
        description:
          'Max number of rows in each batch sent to the remote service. If absent or if 0, BigQuery dynamically decides the number of rows in a batch.',
      })
      .exactOptional(),
    userDefinedContext: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User-defined context as a set of key/value pairs, which will be sent as function invocation context together with batched arguments in the requests to the remote service. The total number of bytes of keys and values must be less than 8KB.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for a remote user-defined function.' })

export type RemoteFunctionOptions = z.infer<typeof RemoteFunctionOptionsSchema>

export const StandardSqlTableTypeSchema = z
  .object({
    columns: z
      .array(StandardSqlFieldSchema)
      .meta({ description: 'The columns in this table type' })
      .exactOptional(),
  })
  .meta({ description: 'A table type' })

export type StandardSqlTableType = z.infer<typeof StandardSqlTableTypeSchema>

export const SparkOptionsSchema = z
  .object({
    archiveUris: z
      .array(z.string())
      .meta({
        description:
          'Archive files to be extracted into the working directory of each executor. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({
        description:
          'Fully qualified name of the user-provided Spark connection object. Format: ```"projects/{project_id}/locations/{location_id}/connections/{connection_id}"```',
      })
      .exactOptional(),
    containerImage: z
      .string()
      .meta({ description: 'Custom container image for the runtime environment.' })
      .exactOptional(),
    fileUris: z
      .array(z.string())
      .meta({
        description:
          'Files to be placed in the working directory of each executor. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
      })
      .exactOptional(),
    jarUris: z
      .array(z.string())
      .meta({
        description:
          'JARs to include on the driver and executor CLASSPATH. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
      })
      .exactOptional(),
    mainClass: z
      .string()
      .meta({
        description:
          'The fully qualified name of a class in jar_uris, for example, com.example.wordcount. Exactly one of main_class and main_jar_uri field should be set for Java/Scala language type.',
      })
      .exactOptional(),
    mainFileUri: z
      .string()
      .meta({
        description:
          'The main file/jar URI of the Spark application. Exactly one of the definition_body field and the main_file_uri field must be set for Python. Exactly one of main_class and main_file_uri field should be set for Java/Scala language type.',
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Configuration properties as a set of key/value pairs, which will be passed on to the Spark application. For more information, see [Apache Spark](https://spark.apache.org/docs/latest/index.html) and the [procedure option list](https://cloud.google.com/bigquery/docs/reference/standard-sql/data-definition-language#procedure_option_list).',
      })
      .exactOptional(),
    pyFileUris: z
      .array(z.string())
      .meta({
        description:
          'Python files to be placed on the PYTHONPATH for PySpark application. Supported file types: `.py`, `.egg`, and `.zip`. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
      })
      .exactOptional(),
    runtimeVersion: z
      .string()
      .meta({
        description: 'Runtime version. If not specified, the default runtime version is used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for a user-defined Spark routine.' })

export type SparkOptions = z.infer<typeof SparkOptionsSchema>

export const RoutineSchema = z
  .object({
    arguments: z.array(ArgumentSchema).meta({ description: 'Optional.' }).exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'Output only. The time when this routine was created, in milliseconds since the epoch.',
        readOnly: true,
      })
      .exactOptional(),
    dataGovernanceType: z
      .enum(['DATA_GOVERNANCE_TYPE_UNSPECIFIED', 'DATA_MASKING'])
      .meta({
        description:
          'Optional. If set to `DATA_MASKING`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask).',
      })
      .exactOptional(),
    definitionBody: z
      .string()
      .meta({
        description:
          'Required. The body of the routine. For functions, this is the expression in the AS clause. If language=SQL, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: `CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "\\n", y))` The definition_body is `concat(x, "\\n", y)` (\\n is not replaced with linebreak). If language=JAVASCRIPT, it is the evaluated string in the AS clause. For example, for the function created with the following statement: `CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS \'return "\\n";\\n\'` The definition_body is `return "\\n";\\n` Note that both \\n are replaced with linebreaks.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. The description of the routine, if defined.' })
      .exactOptional(),
    determinismLevel: z
      .enum(['DETERMINISM_LEVEL_UNSPECIFIED', 'DETERMINISTIC', 'NOT_DETERMINISTIC'])
      .meta({ description: 'Optional. The determinism level of the JavaScript UDF, if defined.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({ description: 'Output only. A hash of this resource.', readOnly: true })
      .exactOptional(),
    importedLibraries: z
      .array(z.string())
      .meta({
        description:
          'Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.',
      })
      .exactOptional(),
    language: z
      .enum(['LANGUAGE_UNSPECIFIED', 'SQL', 'JAVASCRIPT', 'PYTHON', 'JAVA', 'SCALA'])
      .meta({
        description:
          'Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise.',
      })
      .exactOptional(),
    lastModifiedTime: z
      .string()
      .meta({
        description:
          'Output only. The time when this routine was last modified, in milliseconds since the epoch.',
        readOnly: true,
      })
      .exactOptional(),
    remoteFunctionOptions: RemoteFunctionOptionsSchema.meta({
      description: 'Optional. Remote function specific options.',
    }).exactOptional(),
    returnTableType: StandardSqlTableTypeSchema.meta({
      description:
        'Optional. Can be set only if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return table type is inferred from definition_body at query time in each query that references this routine. If present, then the columns in the evaluated table result will be cast to match the column types specified in return table type, at query time.',
    }).exactOptional(),
    returnType: StandardSqlDataTypeSchema.meta({
      description:
        'Optional if language = "SQL"; required otherwise. Cannot be set if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return type is inferred from definition_body at query time in each query that references this routine. If present, then the evaluated result will be cast to the specified returned type at query time. For example, for the functions created with the following statements: * `CREATE FUNCTION Add(x FLOAT64, y FLOAT64) RETURNS FLOAT64 AS (x + y);` * `CREATE FUNCTION Increment(x FLOAT64) AS (Add(x, 1));` * `CREATE FUNCTION Decrement(x FLOAT64) RETURNS FLOAT64 AS (Add(x, -1));` The return_type is `{type_kind: "FLOAT64"}` for `Add` and `Decrement`, and is absent for `Increment` (inferred as FLOAT64 at query time). Suppose the function `Add` is replaced by `CREATE OR REPLACE FUNCTION Add(x INT64, y INT64) AS (x + y);` Then the inferred return type of `Increment` is automatically changed to INT64 at query time, while the return type of `Decrement` remains FLOAT64.',
    }).exactOptional(),
    routineReference: RoutineReferenceSchema.meta({
      description: 'Required. Reference describing the ID of this routine.',
    }).exactOptional(),
    routineType: z
      .enum([
        'ROUTINE_TYPE_UNSPECIFIED',
        'SCALAR_FUNCTION',
        'PROCEDURE',
        'TABLE_VALUED_FUNCTION',
        'AGGREGATE_FUNCTION',
      ])
      .meta({ description: 'Required. The type of routine.' })
      .exactOptional(),
    securityMode: z
      .enum(['SECURITY_MODE_UNSPECIFIED', 'DEFINER', 'INVOKER'])
      .meta({
        description:
          "Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration.",
      })
      .exactOptional(),
    sparkOptions: SparkOptionsSchema.meta({
      description: 'Optional. Spark specific options.',
    }).exactOptional(),
    strictMode: z
      .boolean()
      .meta({
        description:
          "Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If `strictMode` is set to `TRUE`, the procedure body is further checked for errors such as non-existent tables or columns. The `CREATE PROCEDURE` statement fails if the body fails any of these checks. If `strictMode` is set to `FALSE`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify `strictMode=FALSE` to avoid non-existent procedure errors during validation. Default value is `TRUE`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A user-defined function or a stored procedure.' })

export type Routine = z.infer<typeof RoutineSchema>

export const ListRoutinesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token to request the next page of results.' })
      .exactOptional(),
    routines: z
      .array(RoutineSchema)
      .meta({
        description:
          'Routines in the requested dataset. Unless read_mask is set in the request, only the following fields are populated: etag, project_id, dataset_id, routine_id, routine_type, creation_time, last_modified_time, language, and remote_function_options.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the format of a single result page when listing routines.' })

export type ListRoutinesResponse = z.infer<typeof ListRoutinesResponseSchema>

export const RowAccessPolicySchema = z
  .object({
    creationTime: z
      .string()
      .meta({
        description:
          'Output only. The time when this row access policy was created, in milliseconds since the epoch.',
        readOnly: true,
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({ description: 'Output only. A hash of this resource.', readOnly: true })
      .exactOptional(),
    filterPredicate: z
      .string()
      .meta({
        description:
          'Required. A SQL boolean expression that represents the rows defined by this row access policy, similar to the boolean expression in a WHERE clause of a SELECT query on a table. References to other tables, routines, and temporary functions are not supported. Examples: region="EU" date_field = CAST(\'2019-9-27\' as DATE) nullable_field is not NULL numeric_field BETWEEN 1.0 AND 5.0',
      })
      .exactOptional(),
    lastModifiedTime: z
      .string()
      .meta({
        description:
          'Output only. The time when this row access policy was last modified, in milliseconds since the epoch.',
        readOnly: true,
      })
      .exactOptional(),
    rowAccessPolicyReference: RowAccessPolicyReferenceSchema.meta({
      description: 'Required. Reference describing the ID of this row access policy.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents access on a subset of rows on the specified table, defined by its filter predicate. Access to the subset of rows is controlled by its IAM policy.',
  })

export type RowAccessPolicy = z.infer<typeof RowAccessPolicySchema>

export const ListRowAccessPoliciesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token to request the next page of results.' })
      .exactOptional(),
    rowAccessPolicies: z
      .array(RowAccessPolicySchema)
      .meta({ description: 'Row access policies on the requested table.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListRowAccessPolicies method.' })

export type ListRowAccessPoliciesResponse = z.infer<typeof ListRowAccessPoliciesResponseSchema>

export const LocationMetadataSchema = z
  .object({
    legacyLocationId: z
      .string()
      .meta({
        description:
          'The legacy BigQuery location ID, e.g. “EU” for the “europe” location. This is for any API consumers that need the legacy “US” and “EU” locations.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'BigQuery-specific metadata about a location. This will be set on google.cloud.location.Location.metadata in Cloud Location API responses.',
  })

export type LocationMetadata = z.infer<typeof LocationMetadataSchema>

export const MaterializedViewDefinitionSchema = z
  .object({
    allowNonIncrementalDefinition: z
      .boolean()
      .meta({
        description:
          'Optional. This option declares authors intention to construct a materialized view that will not be refreshed incrementally.',
      })
      .exactOptional(),
    enableRefresh: z
      .boolean()
      .meta({
        description:
          'Optional. Enable automatic refresh of the materialized view when the base table is updated. The default value is "true".',
      })
      .exactOptional(),
    lastRefreshTime: z
      .string()
      .meta({
        description:
          'Output only. The time when this materialized view was last refreshed, in milliseconds since the epoch.',
        readOnly: true,
      })
      .exactOptional(),
    maxStaleness: z
      .string()
      .meta({
        description:
          '[Optional] Max staleness of data that could be returned when materizlized view is queried (formatted as Google SQL Interval type).',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({ description: 'Required. A query whose results are persisted.' })
      .exactOptional(),
    refreshIntervalMs: z
      .string()
      .meta({
        description:
          'Optional. The maximum frequency at which this materialized view will be refreshed. The default value is "1800000" (30 minutes).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Definition and configuration of a materialized view.' })

export type MaterializedViewDefinition = z.infer<typeof MaterializedViewDefinitionSchema>

export const MaterializedViewStatusSchema = z
  .object({
    lastRefreshStatus: ErrorProtoSchema.meta({
      description:
        'Output only. Error result of the last automatic refresh. If present, indicates that the last automatic refresh was unsuccessful.',
      readOnly: true,
    }).exactOptional(),
    refreshWatermark: z
      .string()
      .meta({
        description:
          "Output only. Refresh watermark of materialized view. The base tables' data were collected into the materialized view cache until this time.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Status of a materialized view. The last refresh timestamp status is omitted here, but is present in the MaterializedViewDefinition message.',
  })

export type MaterializedViewStatus = z.infer<typeof MaterializedViewStatusSchema>

export const ModelDefinitionSchema = z.object({
  modelOptions: z
    .object({
      labels: z.array(z.string()).exactOptional(),
      lossType: z.string().exactOptional(),
      modelType: z.string().exactOptional(),
    })
    .meta({ description: 'Deprecated.' })
    .exactOptional(),
  trainingRuns: z.array(BqmlTrainingRunSchema).meta({ description: 'Deprecated.' }).exactOptional(),
})

export type ModelDefinition = z.infer<typeof ModelDefinitionSchema>

export const PolicySchema = z
  .object({
    auditConfigs: z
      .array(AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const PrivacyPolicySchema = z
  .object({
    aggregationThresholdPolicy: AggregationThresholdPolicySchema.meta({
      description: 'Optional. Policy used for aggregation thresholds.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents privacy policy that contains the privacy requirements specified by the data owner. Currently, this is only supported on views.',
  })

export type PrivacyPolicy = z.infer<typeof PrivacyPolicySchema>

export const ProjectReferenceSchema = z
  .object({
    projectId: z
      .string()
      .meta({
        description:
          'Required. ID of the project. Can be either the numeric ID or the assigned ID of the project.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A unique reference to a project.' })

export type ProjectReference = z.infer<typeof ProjectReferenceSchema>

export const ProjectListSchema = z
  .object({
    etag: z.string().meta({ description: 'A hash of the page of results.' }).exactOptional(),
    kind: z
      .string()
      .default('bigquery#projectList')
      .meta({ description: 'The resource type of the response.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Use this token to request the next page of results.' })
      .exactOptional(),
    projects: z
      .array(
        z
          .object({
            friendlyName: z
              .string()
              .meta({
                description:
                  'A descriptive name for this project. A wrapper is used here because friendlyName can be set to the empty string.',
              })
              .exactOptional(),
            id: z.string().meta({ description: 'An opaque ID of this project.' }).exactOptional(),
            kind: z.string().meta({ description: 'The resource type.' }).exactOptional(),
            numericId: z
              .string()
              .meta({ description: 'The numeric ID of this project.' })
              .exactOptional(),
            projectReference: ProjectReferenceSchema.meta({
              description: 'A unique reference to this project.',
            }).exactOptional(),
          })
          .meta({ description: 'Information about a single project.' }),
      )
      .meta({ description: 'Projects to which the user has at least READ access.' })
      .exactOptional(),
    totalItems: z
      .int32()
      .meta({
        description:
          'The total number of projects in the page. A wrapper is used here because the field should still be in the response when the value is 0.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response object of ListProjects' })

export type ProjectList = z.infer<typeof ProjectListSchema>

export const QueryRequestSchema = z
  .object({
    connectionProperties: z
      .array(ConnectionPropertySchema)
      .meta({ description: 'Optional. Connection properties which can modify the query behavior.' })
      .exactOptional(),
    continuous: z
      .boolean()
      .meta({
        description:
          '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
      })
      .exactOptional(),
    createSession: z
      .boolean()
      .meta({
        description:
          "Optional. If true, creates a new session using a randomly generated session_id. If false, runs query with an existing session_id passed in ConnectionProperty, otherwise runs query in non-session mode. The session location will be set to QueryRequest.location if it is present, otherwise it's set to the default location based on existing routing logic.",
      })
      .exactOptional(),
    defaultDataset: DatasetReferenceSchema.meta({
      description:
        "Optional. Specifies the default datasetId and projectId to assume for any unqualified table names in the query. If not set, all table names in the query string must be qualified in the format 'datasetId.tableId'.",
    }).exactOptional(),
    dryRun: z
      .boolean()
      .meta({
        description:
          "Optional. If set to true, BigQuery doesn't run the job. Instead, if the query is valid, BigQuery returns statistics about the job such as how many bytes would be processed. If the query is invalid, an error returns. The default value is false.",
      })
      .exactOptional(),
    formatOptions: DataFormatOptionsSchema.meta({
      description: 'Optional. Output format adjustments.',
    }).exactOptional(),
    jobCreationMode: z
      .enum(['JOB_CREATION_MODE_UNSPECIFIED', 'JOB_CREATION_REQUIRED', 'JOB_CREATION_OPTIONAL'])
      .meta({
        description:
          'Optional. If not set, jobs are always required. If set, the query request will follow the behavior described JobCreationMode. This feature is not yet available. Jobs will always be created.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('bigquery#queryRequest')
      .meta({ description: 'The resource type of the request.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels associated with this query. Labels can be used to organize and group query jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label keys must start with a letter and each label in the list must have a different key.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'The geographic location where the job should run. See details at https://cloud.google.com/bigquery/docs/locations#specifying_your_location.',
      })
      .exactOptional(),
    maxResults: z
      .uint32()
      .meta({
        description:
          'Optional. The maximum number of rows of data to return per page of results. Setting this flag to a small value such as 1000 and then paging through results might improve reliability when the query result set is large. In addition to this limit, responses are also limited to 10 MB. By default, there is no maximum row count, and only the byte limit applies.',
      })
      .exactOptional(),
    maximumBytesBilled: z
      .string()
      .meta({
        description:
          'Optional. Limits the bytes billed for this query. Queries with bytes billed above this limit will fail (without incurring a charge). If unspecified, the project default is used.',
      })
      .exactOptional(),
    parameterMode: z
      .string()
      .meta({
        description:
          'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
      })
      .exactOptional(),
    preserveNulls: z
      .boolean()
      .meta({ description: 'This property is deprecated.', deprecated: true })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'Required. A query string to execute, using Google Standard SQL or legacy SQL syntax. Example: "SELECT COUNT(f1) FROM myProjectId.myDatasetId.myTableId".',
      })
      .exactOptional(),
    queryParameters: z
      .array(QueryParameterSchema)
      .meta({ description: 'Query parameters for GoogleSQL queries.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          "Optional. A unique user provided identifier to ensure idempotent behavior for queries. Note that this is different from the job_id. It has the following properties: 1. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended. 2. Read only queries can ignore this token since they are nullipotent by definition. 3. For the purposes of idempotency ensured by the request_id, a request is considered duplicate of another only if they have the same request_id and are actually duplicates. When determining whether a request is a duplicate of another request, all parameters in the request that may affect the result are considered. For example, query, connection_properties, query_parameters, use_legacy_sql are parameters that affect the result and are considered when determining whether a request is a duplicate, but properties like timeout_ms don't affect the result and are thus not considered. Dry run query requests are never considered duplicate of another request. 4. When a duplicate mutating query request is detected, it returns: a. the results of the mutation if it completes successfully within the timeout. b. the running operation if it is still in progress at the end of the timeout. 5. Its lifetime is limited to 15 minutes. In other words, if two requests are sent with the same request_id, but more than 15 minutes apart, idempotency is not guaranteed.",
      })
      .exactOptional(),
    timeoutMs: z
      .uint32()
      .meta({
        description:
          'Optional. Optional: Specifies the maximum amount of time, in milliseconds, that the client is willing to wait for the query to complete. By default, this limit is 10 seconds (10,000 milliseconds). If the query is complete, the jobComplete field in the response is true. If the query has not yet completed, jobComplete is false. You can request a longer timeout period in the timeoutMs field. However, the call is not guaranteed to wait for the specified timeout; it typically returns after around 200 seconds (200,000 milliseconds), even if the query is not complete. If jobComplete is false, you can continue to wait for the query to complete by calling the getQueryResults method until the jobComplete field in the getQueryResults response is true.',
      })
      .exactOptional(),
    useLegacySql: z
      .boolean()
      .default(true)
      .meta({
        description:
          "Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
      })
      .exactOptional(),
    useQueryCache: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. The default value is true.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the format of the jobs.query request.' })

export type QueryRequest = z.infer<typeof QueryRequestSchema>

export const QueryResponseSchema = z.object({
  cacheHit: z
    .boolean()
    .meta({ description: 'Whether the query result was fetched from the query cache.' })
    .exactOptional(),
  dmlStats: DmlStatisticsSchema.meta({
    description:
      'Output only. Detailed statistics for DML statements INSERT, UPDATE, DELETE, MERGE or TRUNCATE.',
    readOnly: true,
  }).exactOptional(),
  errors: z
    .array(ErrorProtoSchema)
    .meta({
      description:
        'Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).',
      readOnly: true,
    })
    .exactOptional(),
  jobComplete: z
    .boolean()
    .meta({
      description:
        'Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.',
    })
    .exactOptional(),
  jobCreationReason: JobCreationReasonSchema.meta({
    description:
      'Optional. Only relevant when a job_reference is present in the response. If job_reference is not present it will always be unset. When job_reference is present, this field should be interpreted as follows: If set, it will provide the reason of why a Job was created. If not set, it should be treated as the default: REQUESTED. This feature is not yet available. Jobs will always be created.',
  }).exactOptional(),
  jobReference: JobReferenceSchema.meta({
    description:
      'Reference to the Job that was created to run the query. This field will be present even if the original request timed out, in which case GetQueryResults can be used to read the results once the query has completed. Since this API only returns the first page of results, subsequent pages can be fetched via the same mechanism (GetQueryResults).',
  }).exactOptional(),
  kind: z
    .string()
    .default('bigquery#queryResponse')
    .meta({ description: 'The resource type.' })
    .exactOptional(),
  numDmlAffectedRows: z
    .string()
    .meta({
      description:
        'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
      readOnly: true,
    })
    .exactOptional(),
  pageToken: z
    .string()
    .meta({
      description:
        'A token used for paging results. A non-empty token indicates that additional results are available. To see additional results, query the [`jobs.getQueryResults`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/getQueryResults) method. For more information, see [Paging through table data](https://cloud.google.com/bigquery/docs/paging-results).',
    })
    .exactOptional(),
  queryId: z
    .string()
    .meta({
      description:
        'Query ID for the completed query. This ID will be auto-generated. This field is not yet available and it is currently not guaranteed to be populated.',
    })
    .exactOptional(),
  rows: z
    .array(TableRowSchema)
    .meta({
      description:
        'An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above.',
    })
    .exactOptional(),
  schema: TableSchemaSchema.meta({
    description: 'The schema of the results. Present only when the query completes successfully.',
  }).exactOptional(),
  sessionInfo: SessionInfoSchema.meta({
    description: 'Output only. Information of the session if this job is part of one.',
    readOnly: true,
  }).exactOptional(),
  totalBytesProcessed: z
    .string()
    .meta({
      description:
        'The total number of bytes processed for this query. If this query was a dry run, this is the number of bytes that would be processed if the query were run.',
    })
    .exactOptional(),
  totalRows: z
    .string()
    .meta({
      description:
        'The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results.',
    })
    .exactOptional(),
})

export type QueryResponse = z.infer<typeof QueryResponseSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const SnapshotDefinitionSchema = z
  .object({
    baseTableReference: TableReferenceSchema.meta({
      description: 'Required. Reference describing the ID of the table that was snapshot.',
    }).exactOptional(),
    snapshotTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Required. The time at which the base table was snapshot. This value is reported in the JSON response using RFC3339 format.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about base table and snapshot time of the snapshot.' })

export type SnapshotDefinition = z.infer<typeof SnapshotDefinitionSchema>

export const StreamingbufferSchema = z.object({
  estimatedBytes: z
    .string()
    .meta({
      description:
        'Output only. A lower-bound estimate of the number of bytes currently in the streaming buffer.',
      readOnly: true,
    })
    .exactOptional(),
  estimatedRows: z
    .string()
    .meta({
      description:
        'Output only. A lower-bound estimate of the number of rows currently in the streaming buffer.',
      readOnly: true,
    })
    .exactOptional(),
  oldestEntryTime: z
    .string()
    .meta({
      description:
        'Output only. Contains the timestamp of the oldest entry in the streaming buffer, in milliseconds since the epoch, if the streaming buffer is available.',
      readOnly: true,
    })
    .exactOptional(),
})

export type Streamingbuffer = z.infer<typeof StreamingbufferSchema>

export const TableConstraintsSchema = z
  .object({
    foreignKeys: z
      .array(
        z
          .object({
            columnReferences: z
              .array(
                z
                  .object({
                    referencedColumn: z
                      .string()
                      .meta({
                        description:
                          'Required. The column in the primary key that are referenced by the referencing_column.',
                      })
                      .exactOptional(),
                    referencingColumn: z
                      .string()
                      .meta({ description: 'Required. The column that composes the foreign key.' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'The pair of the foreign key column and primary key column.',
                  }),
              )
              .meta({ description: 'Required. The columns that compose the foreign key.' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Optional. Set only if the foreign key constraint is named.' })
              .exactOptional(),
            referencedTable: z
              .object({
                datasetId: z.string().exactOptional(),
                projectId: z.string().exactOptional(),
                tableId: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .meta({ description: "Represents a foreign key constraint on a table's columns." }),
      )
      .meta({
        description:
          'Optional. Present only if the table has a foreign key. The foreign key is not enforced.',
      })
      .exactOptional(),
    primaryKey: z
      .object({
        columns: z
          .array(z.string())
          .meta({
            description: 'Required. The columns that are composed of the primary key constraint.',
          })
          .exactOptional(),
      })
      .meta({ description: "Represents the primary key constraint on a table's columns." })
      .exactOptional(),
  })
  .meta({ description: 'The TableConstraints defines the primary key and foreign key.' })

export type TableConstraints = z.infer<typeof TableConstraintsSchema>

export const TableReplicationInfoSchema = z
  .object({
    replicatedSourceLastRefreshTime: z
      .string()
      .meta({
        description:
          'Optional. Output only. If source is a materialized view, this field signifies the last refresh time of the source.',
        readOnly: true,
      })
      .exactOptional(),
    replicationError: ErrorProtoSchema.meta({
      description:
        'Optional. Output only. Replication error that will permanently stopped table replication.',
      readOnly: true,
    }).exactOptional(),
    replicationIntervalMs: z
      .string()
      .meta({
        description:
          'Required. Specifies the interval at which the source table is polled for updates.',
      })
      .exactOptional(),
    replicationStatus: z
      .enum([
        'REPLICATION_STATUS_UNSPECIFIED',
        'ACTIVE',
        'SOURCE_DELETED',
        'PERMISSION_DENIED',
        'UNSUPPORTED_CONFIGURATION',
      ])
      .meta({
        description: 'Optional. Output only. Replication status of configured replication.',
        readOnly: true,
      })
      .exactOptional(),
    sourceTable: TableReferenceSchema.meta({
      description: 'Required. Source table reference that is replicated.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Replication info of a table created using `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
  })

export type TableReplicationInfo = z.infer<typeof TableReplicationInfoSchema>

export const ViewDefinitionSchema = z
  .object({
    privacyPolicy: PrivacyPolicySchema.meta({
      description: 'Optional. Specifices the privacy policy for the view.',
    }).exactOptional(),
    query: z
      .string()
      .meta({
        description: 'Required. A query that BigQuery executes when the view is referenced.',
      })
      .exactOptional(),
    useExplicitColumnNames: z
      .boolean()
      .meta({
        description:
          "True if the column names are explicitly specified. For example by using the 'CREATE VIEW v(c1, c2) AS ...' syntax. Can only be set for GoogleSQL views.",
      })
      .exactOptional(),
    useLegacySql: z
      .boolean()
      .meta({
        description:
          "Specifies whether to use BigQuery's legacy SQL for this view. The default value is true. If set to false, the view will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ Queries and views that reference this view must use the same flag value. A wrapper is used here because the default value is True.",
      })
      .exactOptional(),
    userDefinedFunctionResources: z
      .array(UserDefinedFunctionResourceSchema)
      .meta({ description: 'Describes user-defined function resources used in the query.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes the definition of a logical view.' })

export type ViewDefinition = z.infer<typeof ViewDefinitionSchema>

export const TableSchema = z.object({
  biglakeConfiguration: BigLakeConfigurationSchema.meta({
    description: 'Optional. Specifies the configuration of a BigLake managed table.',
  }).exactOptional(),
  cloneDefinition: CloneDefinitionSchema.meta({
    description:
      'Output only. Contains information about the clone. This value is set via the clone operation.',
    readOnly: true,
  }).exactOptional(),
  clustering: ClusteringSchema.meta({
    description:
      'Clustering specification for the table. Must be specified with time-based partitioning, data in the table will be first partitioned and subsequently clustered.',
  }).exactOptional(),
  creationTime: z
    .string()
    .meta({
      description:
        'Output only. The time when this table was created, in milliseconds since the epoch.',
      readOnly: true,
    })
    .exactOptional(),
  defaultCollation: z
    .string()
    .meta({
      description:
        "Optional. Defines the default collation specification of new STRING fields in the table. During table creation or update, if a STRING field is added to this table without explicit collation specified, then the table inherits the table default collation. A change to this field affects only fields added afterwards, and does not alter the existing fields. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
    })
    .exactOptional(),
  defaultRoundingMode: z
    .enum(['ROUNDING_MODE_UNSPECIFIED', 'ROUND_HALF_AWAY_FROM_ZERO', 'ROUND_HALF_EVEN'])
    .meta({
      description:
        "Optional. Defines the default rounding mode specification of new decimal fields (NUMERIC OR BIGNUMERIC) in the table. During table creation or update, if a decimal field is added to this table without an explicit rounding mode specified, then the field inherits the table default rounding mode. Changing this field doesn't affect existing fields.",
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Optional. A user-friendly description of this table.' })
    .exactOptional(),
  encryptionConfiguration: EncryptionConfigurationSchema.meta({
    description: 'Custom encryption configuration (e.g., Cloud KMS keys).',
  }).exactOptional(),
  etag: z
    .string()
    .meta({ description: 'Output only. A hash of this resource.', readOnly: true })
    .exactOptional(),
  expirationTime: z
    .string()
    .meta({
      description:
        'Optional. The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created tables.',
    })
    .exactOptional(),
  externalDataConfiguration: ExternalDataConfigurationSchema.meta({
    description:
      'Optional. Describes the data format, location, and other properties of a table stored outside of BigQuery. By defining these properties, the data source can then be queried as if it were a standard BigQuery table.',
  }).exactOptional(),
  friendlyName: z
    .string()
    .meta({ description: 'Optional. A descriptive name for this table.' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Output only. An opaque ID uniquely identifying the table.',
      readOnly: true,
    })
    .exactOptional(),
  kind: z
    .string()
    .default('bigquery#table')
    .meta({ description: 'The type of resource ID.' })
    .exactOptional(),
  labels: z
    .record(z.string(), z.string())
    .meta({
      description:
        'The labels associated with this table. You can use these to organize and group your tables. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
    })
    .exactOptional(),
  lastModifiedTime: z
    .string()
    .meta({
      description:
        'Output only. The time when this table was last modified, in milliseconds since the epoch.',
      readOnly: true,
    })
    .exactOptional(),
  location: z
    .string()
    .meta({
      description:
        'Output only. The geographic location where the table resides. This value is inherited from the dataset.',
      readOnly: true,
    })
    .exactOptional(),
  materializedView: MaterializedViewDefinitionSchema.meta({
    description: 'Optional. The materialized view definition.',
  }).exactOptional(),
  materializedViewStatus: MaterializedViewStatusSchema.meta({
    description: 'Output only. The materialized view status.',
    readOnly: true,
  }).exactOptional(),
  maxStaleness: z
    .string()
    .meta({
      description:
        'Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.',
    })
    .exactOptional(),
  model: ModelDefinitionSchema.meta({ description: 'Deprecated.' }).exactOptional(),
  numActiveLogicalBytes: z
    .string()
    .meta({
      description: 'Output only. Number of logical bytes that are less than 90 days old.',
      readOnly: true,
    })
    .exactOptional(),
  numActivePhysicalBytes: z
    .string()
    .meta({
      description:
        'Output only. Number of physical bytes less than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    })
    .exactOptional(),
  numBytes: z
    .string()
    .meta({
      description:
        'Output only. The size of this table in logical bytes, excluding any data in the streaming buffer.',
      readOnly: true,
    })
    .exactOptional(),
  numLongTermBytes: z
    .string()
    .meta({
      description:
        'Output only. The number of logical bytes in the table that are considered "long-term storage".',
      readOnly: true,
    })
    .exactOptional(),
  numLongTermLogicalBytes: z
    .string()
    .meta({
      description: 'Output only. Number of logical bytes that are more than 90 days old.',
      readOnly: true,
    })
    .exactOptional(),
  numLongTermPhysicalBytes: z
    .string()
    .meta({
      description:
        'Output only. Number of physical bytes more than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    })
    .exactOptional(),
  numPartitions: z
    .string()
    .meta({
      description:
        'Output only. The number of partitions present in the table or materialized view. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    })
    .exactOptional(),
  numPhysicalBytes: z
    .string()
    .meta({
      description:
        'Output only. The physical size of this table in bytes. This includes storage used for time travel.',
      readOnly: true,
    })
    .exactOptional(),
  numRows: z
    .string()
    .meta({
      description:
        'Output only. The number of rows of data in this table, excluding any data in the streaming buffer.',
      readOnly: true,
    })
    .exactOptional(),
  numTimeTravelPhysicalBytes: z
    .string()
    .meta({
      description:
        'Output only. Number of physical bytes used by time travel storage (deleted or changed data). This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    })
    .exactOptional(),
  numTotalLogicalBytes: z
    .string()
    .meta({
      description: 'Output only. Total number of logical bytes in the table or materialized view.',
      readOnly: true,
    })
    .exactOptional(),
  numTotalPhysicalBytes: z
    .string()
    .meta({
      description:
        'Output only. The physical size of this table in bytes. This also includes storage used for time travel. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    })
    .exactOptional(),
  rangePartitioning: RangePartitioningSchema.meta({
    description: 'If specified, configures range partitioning for this table.',
  }).exactOptional(),
  replicas: z
    .array(TableReferenceSchema)
    .meta({
      description:
        'Optional. Output only. Table references of all replicas currently active on the table.',
      readOnly: true,
    })
    .exactOptional(),
  requirePartitionFilter: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified.',
    })
    .exactOptional(),
  resourceTags: z
    .record(z.string(), z.string())
    .meta({
      description:
        '[Optional] The tags associated with this table. Tag keys are globally unique. See additional information on [tags](https://cloud.google.com/iam/docs/tags-access-control#definitions). An object containing a list of "key": value pairs. The key is the namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is parent id. The value is the friendly short name of the tag value, e.g. "production".',
    })
    .exactOptional(),
  schema: TableSchemaSchema.meta({
    description: 'Optional. Describes the schema of this table.',
  }).exactOptional(),
  selfLink: z
    .string()
    .meta({
      description: 'Output only. A URL that can be used to access this resource again.',
      readOnly: true,
    })
    .exactOptional(),
  snapshotDefinition: SnapshotDefinitionSchema.meta({
    description:
      'Output only. Contains information about the snapshot. This value is set via snapshot creation.',
    readOnly: true,
  }).exactOptional(),
  streamingBuffer: StreamingbufferSchema.meta({
    description:
      "Output only. Contains information regarding this table's streaming buffer, if one is present. This field will be absent if the table is not being streamed to or if there is no data in the streaming buffer.",
    readOnly: true,
  }).exactOptional(),
  tableConstraints: TableConstraintsSchema.meta({
    description: 'Optional. Tables Primary Key and Foreign Key information',
  }).exactOptional(),
  tableReference: TableReferenceSchema.meta({
    description: 'Required. Reference describing the ID of this table.',
  }).exactOptional(),
  tableReplicationInfo: TableReplicationInfoSchema.meta({
    description:
      'Optional. Table replication info for table created `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
  }).exactOptional(),
  timePartitioning: TimePartitioningSchema.meta({
    description: 'If specified, configures time-based partitioning for this table.',
  }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Output only. Describes the table type. The following values are supported: * `TABLE`: A normal BigQuery table. * `VIEW`: A virtual table defined by a SQL query. * `EXTERNAL`: A table that references data stored in an external storage system, such as Google Cloud Storage. * `MATERIALIZED_VIEW`: A precomputed view defined by a SQL query. * `SNAPSHOT`: An immutable BigQuery table that preserves the contents of a base table at a particular time. See additional information on [table snapshots](/bigquery/docs/table-snapshots-intro). The default value is `TABLE`.',
      readOnly: true,
    })
    .exactOptional(),
  view: ViewDefinitionSchema.meta({
    description: 'Optional. The view definition.',
  }).exactOptional(),
})

export type Table = z.infer<typeof TableSchema>

export const TableDataInsertAllRequestSchema = z
  .object({
    ignoreUnknownValues: z
      .boolean()
      .meta({
        description:
          'Optional. Accept rows that contain values that do not match the schema. The unknown values are ignored. Default is false, which treats unknown values as errors.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('bigquery#tableDataInsertAllRequest')
      .meta({
        description:
          'Optional. The resource type of the response. The value is not checked at the backend. Historically, it has been set to "bigquery#tableDataInsertAllRequest" but you are not required to set it.',
      })
      .exactOptional(),
    rows: z
      .array(
        z
          .object({
            insertId: z
              .string()
              .meta({
                description:
                  'Insertion ID for best-effort deduplication. This feature is not recommended, and users seeking stronger insertion semantics are encouraged to use other mechanisms such as the BigQuery Write API.',
              })
              .exactOptional(),
            json: JsonObjectSchema.meta({ description: 'Data for a single row.' }).exactOptional(),
          })
          .meta({ description: 'Data for a single insertion row.' }),
      )
      .exactOptional(),
    skipInvalidRows: z
      .boolean()
      .meta({
        description:
          'Optional. Insert all valid rows of a request, even if invalid rows exist. The default value is false, which causes the entire request to fail if any invalid rows exist.',
      })
      .exactOptional(),
    templateSuffix: z
      .string()
      .meta({
        description:
          'Optional. If specified, treats the destination table as a base template, and inserts the rows into an instance table named "{destination}{templateSuffix}". BigQuery will manage creation of the instance table, using the schema of the base template table. See https://cloud.google.com/bigquery/streaming-data-into-bigquery#template-tables for considerations when working with templates tables.',
      })
      .exactOptional(),
    traceId: z
      .string()
      .meta({
        description:
          'Optional. Unique request trace id. Used for debugging purposes only. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for sending a single streaming insert.' })

export type TableDataInsertAllRequest = z.infer<typeof TableDataInsertAllRequestSchema>

export const TableDataInsertAllResponseSchema = z
  .object({
    insertErrors: z
      .array(
        z
          .object({
            errors: z
              .array(ErrorProtoSchema)
              .meta({
                description: 'Error information for the row indicated by the index property.',
              })
              .exactOptional(),
            index: z
              .uint32()
              .meta({ description: 'The index of the row that error applies to.' })
              .exactOptional(),
          })
          .meta({ description: "Error details about a single row's insertion." }),
      )
      .meta({ description: 'Describes specific errors encountered while processing the request.' })
      .exactOptional(),
    kind: z
      .string()
      .default('bigquery#tableDataInsertAllResponse')
      .meta({ description: 'Returns "bigquery#tableDataInsertAllResponse".' })
      .exactOptional(),
  })
  .meta({ description: 'Describes the format of a streaming insert response.' })

export type TableDataInsertAllResponse = z.infer<typeof TableDataInsertAllResponseSchema>

export const TableDataListSchema = z.object({
  etag: z.string().meta({ description: 'A hash of this page of results.' }).exactOptional(),
  kind: z
    .string()
    .default('bigquery#tableDataList')
    .meta({ description: 'The resource type of the response.' })
    .exactOptional(),
  pageToken: z
    .string()
    .meta({
      description:
        'A token used for paging results. Providing this token instead of the startIndex parameter can help you retrieve stable results when an underlying table is changing.',
    })
    .exactOptional(),
  rows: z.array(TableRowSchema).meta({ description: 'Rows of results.' }).exactOptional(),
  totalRows: z
    .string()
    .meta({
      description:
        'Total rows of the entire table. In order to show default value 0 we have to present it as string.',
    })
    .exactOptional(),
})

export type TableDataList = z.infer<typeof TableDataListSchema>

export const TableListSchema = z
  .object({
    etag: z.string().meta({ description: 'A hash of this page of results.' }).exactOptional(),
    kind: z
      .string()
      .default('bigquery#tableList')
      .meta({ description: 'The type of list.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to request the next page of results.' })
      .exactOptional(),
    tables: z
      .array(
        z.object({
          clustering: ClusteringSchema.meta({
            description: 'Clustering specification for this table, if configured.',
          }).exactOptional(),
          creationTime: z
            .string()
            .meta({
              description:
                'Output only. The time when this table was created, in milliseconds since the epoch.',
              readOnly: true,
            })
            .exactOptional(),
          expirationTime: z
            .string()
            .meta({
              description:
                'The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed.',
            })
            .exactOptional(),
          friendlyName: z
            .string()
            .meta({ description: 'The user-friendly name for this table.' })
            .exactOptional(),
          id: z.string().meta({ description: 'An opaque ID of the table.' }).exactOptional(),
          kind: z.string().meta({ description: 'The resource type.' }).exactOptional(),
          labels: z
            .record(z.string(), z.string())
            .meta({
              description:
                'The labels associated with this table. You can use these to organize and group your tables.',
            })
            .exactOptional(),
          rangePartitioning: RangePartitioningSchema.meta({
            description: 'The range partitioning for this table.',
          }).exactOptional(),
          requirePartitionFilter: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Optional. If set to true, queries including this table must specify a partition filter. This filter is used for partition elimination.',
            })
            .exactOptional(),
          tableReference: TableReferenceSchema.meta({
            description: 'A reference uniquely identifying table.',
          }).exactOptional(),
          timePartitioning: TimePartitioningSchema.meta({
            description: 'The time-based partitioning for this table.',
          }).exactOptional(),
          type: z.string().meta({ description: 'The type of table.' }).exactOptional(),
          view: z
            .object({
              privacyPolicy: PrivacyPolicySchema.meta({
                description: 'Specifices the privacy policy for the view.',
              }).exactOptional(),
              useLegacySql: z
                .boolean()
                .meta({
                  description:
                    'True if view is defined in legacy SQL dialect, false if in GoogleSQL.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Information about a logical view.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Tables in the requested dataset.' })
      .exactOptional(),
    totalItems: z
      .int32()
      .meta({ description: 'The total number of tables in the dataset.' })
      .exactOptional(),
  })
  .meta({ description: 'Partial projection of the metadata for a given table in a list response.' })

export type TableList = z.infer<typeof TableListSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

export const UndeleteDatasetRequestSchema = z
  .object({
    deletionTime: z
      .string()
      .meta({
        description:
          'Optional. The exact time when the dataset was deleted. If not specified, it will undelete the most recently deleted version.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request format for undeleting a dataset.' })

export type UndeleteDatasetRequest = z.infer<typeof UndeleteDatasetRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ProjectListSchema,
})

export const getProjectsProjectIdDatasetsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    all: z.stringbool().exactOptional(),
    filter: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: DatasetListSchema,
})

export const postProjectsProjectIdDatasetsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatasetSchema,
  response: DatasetSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    datasetView: z.enum(['DATASET_VIEW_UNSPECIFIED', 'METADATA', 'ACL', 'FULL']).exactOptional(),
  }),
  response: DatasetSchema,
})

export const putProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatasetSchema,
  response: DatasetSchema,
})

export const deleteProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    deleteContents: z.stringbool().exactOptional(),
  }),
})

export const patchProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatasetSchema,
  response: DatasetSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdModelsHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListModelsResponseSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string(), modelId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ModelSchema,
})

export const deleteProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string(), modelId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string(), modelId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ModelSchema,
  response: ModelSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdRoutinesHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
  }),
  response: ListRoutinesResponseSchema,
})

export const postProjectsProjectIdDatasetsDatasetIdRoutinesHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RoutineSchema,
  response: RoutineSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string(), routineId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
  }),
  response: RoutineSchema,
})

export const putProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string(), routineId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RoutineSchema,
  response: RoutineSchema,
})

export const deleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string(), routineId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getProjectsProjectIdDatasetsDatasetIdTablesHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: TableListSchema,
})

export const postProjectsProjectIdDatasetsDatasetIdTablesHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TableSchema,
  response: TableSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string(), tableId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    selectedFields: z.string().exactOptional(),
    view: z
      .enum(['TABLE_METADATA_VIEW_UNSPECIFIED', 'BASIC', 'STORAGE_STATS', 'FULL'])
      .exactOptional(),
  }),
  response: TableSchema,
})

export const putProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string(), tableId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    autodetect_schema: z.stringbool().exactOptional(),
  }),
  json: TableSchema,
  response: TableSchema,
})

export const deleteProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string(), tableId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string(), tableId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    autodetect_schema: z.stringbool().exactOptional(),
  }),
  json: TableSchema,
  response: TableSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdTablesTableIdDataHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string(), tableId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'formatOptions.useInt64Timestamp': z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    selectedFields: z.string().exactOptional(),
    startIndex: z.string().exactOptional(),
  }),
  response: TableDataListSchema,
})

export const postProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAllHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string(), tableId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TableDataInsertAllRequestSchema,
  response: TableDataInsertAllResponseSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPoliciesHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), datasetId: z.string(), tableId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListRowAccessPoliciesResponseSchema,
  })

export const postProjectsProjectIdDatasetsDatasetIdUndeleteHandler = defineHandler({
  param: z.object({ projectId: z.string(), datasetId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UndeleteDatasetRequestSchema,
  response: DatasetSchema,
})

export const getProjectsProjectIdJobsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    allUsers: z.stringbool().exactOptional(),
    maxCreationTime: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    minCreationTime: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    parentJobId: z.string().exactOptional(),
    projection: z.enum(['full', 'minimal']).exactOptional(),
    stateFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['done', 'pending', 'running'])),
      )
      .exactOptional(),
  }),
  response: JobListSchema,
})

export const postProjectsProjectIdJobsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: JobSchema,
})

export const getProjectsProjectIdJobsJobIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    location: z.string().exactOptional(),
  }),
  response: JobSchema,
})

export const postProjectsProjectIdJobsJobIdCancelHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    location: z.string().exactOptional(),
  }),
  response: JobCancelResponseSchema,
})

export const deleteProjectsProjectIdJobsJobIdDeleteHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    location: z.string().exactOptional(),
  }),
})

export const postProjectsProjectIdQueriesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: QueryRequestSchema,
  response: QueryResponseSchema,
})

export const getProjectsProjectIdQueriesJobIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'formatOptions.useInt64Timestamp': z.stringbool().exactOptional(),
    location: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    startIndex: z.string().exactOptional(),
    timeoutMs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GetQueryResultsResponseSchema,
})

export const getProjectsProjectIdServiceAccountHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GetServiceAccountResponseSchema,
})

export const postResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
