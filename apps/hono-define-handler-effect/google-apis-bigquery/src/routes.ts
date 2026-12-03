import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AggregateClassificationMetricsSchema = Schema.Struct({
  accuracy: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Accuracy is the fraction of predictions given the correct label. For multiclass this is a micro-averaged metric.',
    }),
  ),
  f1Score: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The F1 score is an average of recall and precision. For multiclass this is a macro-averaged metric.',
    }),
  ),
  logLoss: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Logarithmic Loss. For multiclass this is a macro-averaged metric.',
    }),
  ),
  precision: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Precision is the fraction of actual positive predictions that had positive actual labels. For multiclass this is a macro-averaged metric treating each class as a binary classifier.',
    }),
  ),
  recall: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Recall is the fraction of actual positive labels that were given a positive prediction. For multiclass this is a macro-averaged metric.',
    }),
  ),
  rocAuc: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Area Under a ROC Curve. For multiclass this is a macro-averaged metric.',
    }),
  ),
  threshold: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Threshold at which the metrics are computed. For binary classification models this is the positive class threshold. For multi-class classfication models this is the confidence threshold.',
    }),
  ),
}).annotate({
  description:
    'Aggregate metrics for classification/classifier models. For multi-class models, the metrics are either macro-averaged or micro-averaged. When macro-averaged, the metrics are calculated for each label and then an unweighted average is taken of those values. When micro-averaged, the metric is calculated globally by counting the total number of correctly predicted rows.',
})

export type AggregateClassificationMetrics = Schema.Schema.Type<
  typeof AggregateClassificationMetricsSchema
>

export const AggregationThresholdPolicySchema = Schema.Struct({
  privacyUnitColumns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The privacy unit column(s) associated with this policy. For now, only one column per data source object (table, view) is allowed as a privacy unit column. Representing as a repeated field in metadata for extensibility to multiple columns in future. Duplicates and Repeated struct fields are not allowed. For nested fields, use dot notation ("outer.inner")',
    }),
  ),
  threshold: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The threshold for the "aggregation threshold" policy.',
    }),
  ),
}).annotate({
  description: 'Represents privacy policy associated with "aggregation threshold" method.',
})

export type AggregationThresholdPolicy = Schema.Schema.Type<typeof AggregationThresholdPolicySchema>

type StandardSqlDataTypeType = {
  arrayElementType?: StandardSqlDataTypeType
  rangeElementType?: StandardSqlDataTypeType
  structType?: Schema.Schema.Type<typeof StandardSqlStructTypeSchema>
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

export const StandardSqlDataTypeSchema: Schema.Codec<StandardSqlDataTypeType, unknown> =
  Schema.Struct({
    arrayElementType: Schema.optionalKey(
      Schema.suspend(() => StandardSqlDataTypeSchema).annotate({
        description: 'The type of the array\'s elements, if type_kind = "ARRAY".',
      }),
    ),
    rangeElementType: Schema.optionalKey(
      Schema.suspend(() => StandardSqlDataTypeSchema).annotate({
        description: 'The type of the range\'s elements, if type_kind = "RANGE".',
      }),
    ),
    structType: Schema.optionalKey(
      Schema.suspend(() => StandardSqlStructTypeSchema).annotate({
        description: 'The fields of this struct, in order, if type_kind = "STRUCT".',
      }),
    ),
    typeKind: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description:
          'Required. The top level type of this field. Can be any GoogleSQL data type (e.g., "INT64", "DATE", "ARRAY").',
      }),
    ),
  }).annotate({
    description:
      'The data type of a variable such as a function argument. Examples include: * INT64: `{"typeKind": "INT64"}` * ARRAY: { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "STRING"} } * STRUCT>: { "typeKind": "STRUCT", "structType": { "fields": [ { "name": "x", "type": {"typeKind": "STRING"} }, { "name": "y", "type": { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "DATE"} } } ] } }',
  })

export type StandardSqlDataType = Schema.Schema.Type<typeof StandardSqlDataTypeSchema>

type StandardSqlStructTypeType = {
  fields?: readonly Schema.Schema.Type<typeof StandardSqlFieldSchema>[]
}

export const StandardSqlStructTypeSchema: Schema.Codec<StandardSqlStructTypeType, unknown> =
  Schema.Struct({
    fields: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => StandardSqlFieldSchema)).annotate({
        description: 'Fields within the struct.',
      }),
    ),
  }).annotate({ description: 'The representation of a SQL STRUCT type.' })

export type StandardSqlStructType = Schema.Schema.Type<typeof StandardSqlStructTypeSchema>

type StandardSqlFieldType = {
  name?: string
  type?: Schema.Schema.Type<typeof StandardSqlDataTypeSchema>
}

export const StandardSqlFieldSchema: Schema.Codec<StandardSqlFieldType, unknown> = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The name of this field. Can be absent for struct fields.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.suspend(() => StandardSqlDataTypeSchema).annotate({
      description:
        'Optional. The type of this parameter. Absent if not explicitly specified (e.g., CREATE FUNCTION statement can omit the return type; in this case the output parameter does not have this "type" field).',
    }),
  ),
}).annotate({ description: 'A field or a column.' })

export type StandardSqlField = Schema.Schema.Type<typeof StandardSqlFieldSchema>

export const ArgumentSchema = Schema.Struct({
  argumentKind: Schema.optionalKey(
    Schema.Literals(['ARGUMENT_KIND_UNSPECIFIED', 'FIXED_TYPE', 'ANY_TYPE']).annotate({
      description: 'Optional. Defaults to FIXED_TYPE.',
    }),
  ),
  dataType: Schema.optionalKey(
    StandardSqlDataTypeSchema.annotate({
      description: 'Required unless argument_kind = ANY_TYPE.',
    }),
  ),
  isAggregate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether the argument is an aggregate function parameter. Must be Unset for routine types other than AGGREGATE_FUNCTION. For AGGREGATE_FUNCTION, if set to false, it is equivalent to adding "NOT AGGREGATE" clause in DDL; Otherwise, it is equivalent to omitting "NOT AGGREGATE" clause in DDL.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['MODE_UNSPECIFIED', 'IN', 'OUT', 'INOUT']).annotate({
      description:
        'Optional. Specifies whether the argument is input or output. Can be set for procedures only.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of this argument. Can be absent for function return argument.',
    }),
  ),
}).annotate({ description: 'Input/output argument of a function or a stored procedure.' })

export type Argument = Schema.Schema.Type<typeof ArgumentSchema>

export const ArimaCoefficientsSchema = Schema.Struct({
  autoRegressiveCoefficients: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'Auto-regressive coefficients, an array of double.',
    }),
  ),
  interceptCoefficient: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Intercept coefficient, just a double not an array.' }),
  ),
  movingAverageCoefficients: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'Moving-average coefficients, an array of double.',
    }),
  ),
}).annotate({ description: 'Arima coefficients.' })

export type ArimaCoefficients = Schema.Schema.Type<typeof ArimaCoefficientsSchema>

export const ArimaFittingMetricsSchema = Schema.Struct({
  aic: Schema.optionalKey(Schema.Number.annotate({ description: 'AIC.' })),
  logLikelihood: Schema.optionalKey(Schema.Number.annotate({ description: 'Log-likelihood.' })),
  variance: Schema.optionalKey(Schema.Number.annotate({ description: 'Variance.' })),
}).annotate({ description: 'ARIMA model fitting metrics.' })

export type ArimaFittingMetrics = Schema.Schema.Type<typeof ArimaFittingMetricsSchema>

export const ArimaOrderSchema = Schema.Struct({
  d: Schema.optionalKey(Schema.String.annotate({ description: 'Order of the differencing part.' })),
  p: Schema.optionalKey(
    Schema.String.annotate({ description: 'Order of the autoregressive part.' }),
  ),
  q: Schema.optionalKey(
    Schema.String.annotate({ description: 'Order of the moving-average part.' }),
  ),
}).annotate({ description: 'Arima order, can be used for both non-seasonal and seasonal parts.' })

export type ArimaOrder = Schema.Schema.Type<typeof ArimaOrderSchema>

export const ArimaSingleModelForecastingMetricsSchema = Schema.Struct({
  arimaFittingMetrics: Schema.optionalKey(
    ArimaFittingMetricsSchema.annotate({ description: 'Arima fitting metrics.' }),
  ),
  hasDrift: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is arima model fitted with drift or not. It is always false when d is not 1.',
    }),
  ),
  hasHolidayEffect: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, holiday_effect is a part of time series decomposition result.',
    }),
  ),
  hasSpikesAndDips: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, spikes_and_dips is a part of time series decomposition result.',
    }),
  ),
  hasStepChanges: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, step_changes is a part of time series decomposition result.',
    }),
  ),
  nonSeasonalOrder: Schema.optionalKey(
    ArimaOrderSchema.annotate({ description: 'Non-seasonal order.' }),
  ),
  seasonalPeriods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
        'NO_SEASONALITY',
        'DAILY',
        'WEEKLY',
        'MONTHLY',
        'QUARTERLY',
        'YEARLY',
      ]),
    ).annotate({
      description:
        'Seasonal periods. Repeated because multiple periods are supported for one time series.',
    }),
  ),
  timeSeriesId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time_series_id value for this time series. It will be one of the unique values from the time_series_id_column specified during ARIMA model training. Only present when time_series_id_column training option was used.',
    }),
  ),
  timeSeriesIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The tuple of time_series_ids identifying this time series. It will be one of the unique tuples of values present in the time_series_id_columns specified during ARIMA model training. Only present when time_series_id_columns training option was used and the order of values here are same as the order of time_series_id_columns.',
    }),
  ),
}).annotate({ description: 'Model evaluation metrics for a single ARIMA forecasting model.' })

export type ArimaSingleModelForecastingMetrics = Schema.Schema.Type<
  typeof ArimaSingleModelForecastingMetricsSchema
>

export const ArimaForecastingMetricsSchema = Schema.Struct({
  arimaFittingMetrics: Schema.optionalKey(
    Schema.Array(ArimaFittingMetricsSchema).annotate({
      description: 'Arima model fitting metrics.',
      jsonSchemaDeprecated: true,
    }),
  ),
  arimaSingleModelForecastingMetrics: Schema.optionalKey(
    Schema.Array(ArimaSingleModelForecastingMetricsSchema).annotate({
      description:
        'Repeated as there can be many metric sets (one for each model) in auto-arima and the large-scale case.',
    }),
  ),
  hasDrift: Schema.optionalKey(
    Schema.Array(Schema.Boolean).annotate({
      description:
        'Whether Arima model fitted with drift or not. It is always false when d is not 1.',
      jsonSchemaDeprecated: true,
    }),
  ),
  nonSeasonalOrder: Schema.optionalKey(
    Schema.Array(ArimaOrderSchema).annotate({
      description: 'Non-seasonal order.',
      jsonSchemaDeprecated: true,
    }),
  ),
  seasonalPeriods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
        'NO_SEASONALITY',
        'DAILY',
        'WEEKLY',
        'MONTHLY',
        'QUARTERLY',
        'YEARLY',
      ]),
    ).annotate({
      description:
        'Seasonal periods. Repeated because multiple periods are supported for one time series.',
      jsonSchemaDeprecated: true,
    }),
  ),
  timeSeriesId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Id to differentiate different time series for the large-scale case.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'Model evaluation metrics for ARIMA forecasting models.' })

export type ArimaForecastingMetrics = Schema.Schema.Type<typeof ArimaForecastingMetricsSchema>

export const ArimaModelInfoSchema = Schema.Struct({
  arimaCoefficients: Schema.optionalKey(
    ArimaCoefficientsSchema.annotate({ description: 'Arima coefficients.' }),
  ),
  arimaFittingMetrics: Schema.optionalKey(
    ArimaFittingMetricsSchema.annotate({ description: 'Arima fitting metrics.' }),
  ),
  hasDrift: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Arima model fitted with drift or not. It is always false when d is not 1.',
    }),
  ),
  hasHolidayEffect: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, holiday_effect is a part of time series decomposition result.',
    }),
  ),
  hasSpikesAndDips: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, spikes_and_dips is a part of time series decomposition result.',
    }),
  ),
  hasStepChanges: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, step_changes is a part of time series decomposition result.',
    }),
  ),
  nonSeasonalOrder: Schema.optionalKey(
    ArimaOrderSchema.annotate({ description: 'Non-seasonal order.' }),
  ),
  seasonalPeriods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
        'NO_SEASONALITY',
        'DAILY',
        'WEEKLY',
        'MONTHLY',
        'QUARTERLY',
        'YEARLY',
      ]),
    ).annotate({
      description:
        'Seasonal periods. Repeated because multiple periods are supported for one time series.',
    }),
  ),
  timeSeriesId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time_series_id value for this time series. It will be one of the unique values from the time_series_id_column specified during ARIMA model training. Only present when time_series_id_column training option was used.',
    }),
  ),
  timeSeriesIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The tuple of time_series_ids identifying this time series. It will be one of the unique tuples of values present in the time_series_id_columns specified during ARIMA model training. Only present when time_series_id_columns training option was used and the order of values here are same as the order of time_series_id_columns.',
    }),
  ),
}).annotate({ description: 'Arima model information.' })

export type ArimaModelInfo = Schema.Schema.Type<typeof ArimaModelInfoSchema>

export const ArimaResultSchema = Schema.Struct({
  arimaModelInfo: Schema.optionalKey(
    Schema.Array(ArimaModelInfoSchema).annotate({
      description:
        'This message is repeated because there are multiple arima models fitted in auto-arima. For non-auto-arima model, its size is one.',
    }),
  ),
  seasonalPeriods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
        'NO_SEASONALITY',
        'DAILY',
        'WEEKLY',
        'MONTHLY',
        'QUARTERLY',
        'YEARLY',
      ]),
    ).annotate({
      description:
        'Seasonal periods. Repeated because multiple periods are supported for one time series.',
    }),
  ),
}).annotate({
  description:
    '(Auto-)arima fitting result. Wrap everything in ArimaResult for easier refactoring if we want to use model-specific iteration results.',
})

export type ArimaResult = Schema.Schema.Type<typeof ArimaResultSchema>

export const AuditLogConfigSchema = Schema.Struct({
  exemptedMembers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
    }),
  ),
  logType: Schema.optionalKey(
    Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']).annotate({
      description: 'The log type that this config enables.',
    }),
  ),
}).annotate({
  description:
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
})

export type AuditLogConfig = Schema.Schema.Type<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Schema.Struct({
  auditLogConfigs: Schema.optionalKey(
    Schema.Array(AuditLogConfigSchema).annotate({
      description: 'The configuration for logging of each type of permission.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
    }),
  ),
}).annotate({
  description:
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
})

export type AuditConfig = Schema.Schema.Type<typeof AuditConfigSchema>

export const AvroOptionsSchema = Schema.Struct({
  useAvroLogicalTypes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If sourceFormat is set to "AVRO", indicates whether to interpret logical types as the corresponding BigQuery data type (for example, TIMESTAMP), instead of using the raw type (for example, INTEGER).',
    }),
  ),
}).annotate({ description: 'Options for external data sources.' })

export type AvroOptions = Schema.Schema.Type<typeof AvroOptionsSchema>

export const BiEngineReasonSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'CODE_UNSPECIFIED',
      'NO_RESERVATION',
      'INSUFFICIENT_RESERVATION',
      'UNSUPPORTED_SQL_TEXT',
      'INPUT_TOO_LARGE',
      'OTHER_REASON',
      'TABLE_EXCLUDED',
    ]).annotate({
      description: 'Output only. High-level BI Engine reason for partial or disabled acceleration',
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Free form human-readable reason for partial or disabled acceleration.',
      readOnly: true,
    }),
  ),
}).annotate({ description: "Reason why BI Engine didn't accelerate the query (or sub-query)." })

export type BiEngineReason = Schema.Schema.Type<typeof BiEngineReasonSchema>

export const BiEngineStatisticsSchema = Schema.Struct({
  accelerationMode: Schema.optionalKey(
    Schema.Literals([
      'BI_ENGINE_ACCELERATION_MODE_UNSPECIFIED',
      'BI_ENGINE_DISABLED',
      'PARTIAL_INPUT',
      'FULL_INPUT',
      'FULL_QUERY',
    ]).annotate({
      description:
        'Output only. Specifies which mode of BI Engine acceleration was performed (if any).',
      readOnly: true,
    }),
  ),
  biEngineMode: Schema.optionalKey(
    Schema.Literals(['ACCELERATION_MODE_UNSPECIFIED', 'DISABLED', 'PARTIAL', 'FULL']).annotate({
      description:
        'Output only. Specifies which mode of BI Engine acceleration was performed (if any).',
      readOnly: true,
    }),
  ),
  biEngineReasons: Schema.optionalKey(
    Schema.Array(BiEngineReasonSchema).annotate({
      description:
        'In case of DISABLED or PARTIAL bi_engine_mode, these contain the explanatory reasons as to why BI Engine could not accelerate. In case the full query was accelerated, this field is not populated.',
    }),
  ),
}).annotate({
  description: 'Statistics for a BI Engine specific query. Populated as part of JobStatistics2',
})

export type BiEngineStatistics = Schema.Schema.Type<typeof BiEngineStatisticsSchema>

export const BigLakeConfigurationSchema = Schema.Struct({
  connectionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The connection specifying the credentials to be used to read and write to external storage, such as Cloud Storage. The connection_id can have the form "<project\\_id>.<location\\_id>.<connection\\_id>" or "projects/<project\\_id>/locations/<location\\_id>/connections/<connection\\_id>".',
    }),
  ),
  fileFormat: Schema.optionalKey(
    Schema.Literals(['FILE_FORMAT_UNSPECIFIED', 'PARQUET']).annotate({
      description: 'Required. The file format the table data is stored in.',
    }),
  ),
  storageUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The fully qualified location prefix of the external folder where table data is stored. The \'*\' wildcard character is not allowed. The URI should be in the format "gs://bucket/path_to_table/"',
    }),
  ),
  tableFormat: Schema.optionalKey(
    Schema.Literals(['TABLE_FORMAT_UNSPECIFIED', 'ICEBERG']).annotate({
      description: 'Required. The table format the metadata only snapshots are stored in.',
    }),
  ),
}).annotate({ description: 'Configuration for BigLake managed tables.' })

export type BigLakeConfiguration = Schema.Schema.Type<typeof BigLakeConfigurationSchema>

export const BigQueryModelTrainingSchema = Schema.Struct({
  currentIteration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Deprecated.' }),
  ),
  expectedTotalIterations: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated.' }),
  ),
})

export type BigQueryModelTraining = Schema.Schema.Type<typeof BigQueryModelTrainingSchema>

export const BigtableColumnSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The encoding of the values when the type is not STRING. Acceptable encoding values are: TEXT - indicates values are alphanumeric text strings. BINARY - indicates values are encoded using HBase Bytes.toBytes family of functions. 'encoding' can also be set at the column family level. However, the setting at this level takes precedence if 'encoding' is set at both levels.",
    }),
  ),
  fieldName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. If the qualifier is not a valid BigQuery field identifier i.e. does not match a-zA-Z*, a valid identifier must be provided as the column field name and is used as field name in queries.',
    }),
  ),
  onlyReadLatest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If this is set, only the latest version of value in this column are exposed. 'onlyReadLatest' can also be set at the column family level. However, the setting at this level takes precedence if 'onlyReadLatest' is set at both levels.",
    }),
  ),
  qualifierEncoded: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Required] Qualifier of the column. Columns in the parent column family that has this exact qualifier are exposed as . field. If the qualifier is valid UTF-8 string, it can be specified in the qualifier_string field. Otherwise, a base-64 encoded value must be set to qualifier_encoded. The column field name is the same as the column qualifier. However, if the qualifier is not a valid BigQuery field identifier i.e. does not match a-zA-Z*, a valid identifier must be provided as field_name.',
    }),
  ),
  qualifierString: Schema.optionalKey(Schema.String.annotate({ description: 'Qualifier string.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The type to convert the value in cells of this column. The values are expected to be encoded using HBase Bytes.toBytes function when using the BINARY encoding value. Following BigQuery types are allowed (case-sensitive): * BYTES * STRING * INTEGER * FLOAT * BOOLEAN * JSON Default type is BYTES. 'type' can also be set at the column family level. However, the setting at this level takes precedence if 'type' is set at both levels.",
    }),
  ),
}).annotate({ description: 'Information related to a Bigtable column.' })

export type BigtableColumn = Schema.Schema.Type<typeof BigtableColumnSchema>

export const BigtableColumnFamilySchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(BigtableColumnSchema).annotate({
      description:
        'Optional. Lists of columns that should be exposed as individual fields as opposed to a list of (column name, value) pairs. All columns whose qualifier matches a qualifier in this list can be accessed as .. Other columns can be accessed as a list through .Column field.',
    }),
  ),
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The encoding of the values when the type is not STRING. Acceptable encoding values are: TEXT - indicates values are alphanumeric text strings. BINARY - indicates values are encoded using HBase Bytes.toBytes family of functions. This can be overridden for a specific column by listing that column in 'columns' and specifying an encoding for it.",
    }),
  ),
  familyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the column family.' }),
  ),
  onlyReadLatest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If this is set only the latest version of value are exposed for all columns in this column family. This can be overridden for a specific column by listing that column in 'columns' and specifying a different setting for that column.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The type to convert the value in cells of this column family. The values are expected to be encoded using HBase Bytes.toBytes function when using the BINARY encoding value. Following BigQuery types are allowed (case-sensitive): * BYTES * STRING * INTEGER * FLOAT * BOOLEAN * JSON Default type is BYTES. This can be overridden for a specific column by listing that column in 'columns' and specifying a type for it.",
    }),
  ),
}).annotate({ description: 'Information related to a Bigtable column family.' })

export type BigtableColumnFamily = Schema.Schema.Type<typeof BigtableColumnFamilySchema>

export const BigtableOptionsSchema = Schema.Struct({
  columnFamilies: Schema.optionalKey(
    Schema.Array(BigtableColumnFamilySchema).annotate({
      description:
        "Optional. List of column families to expose in the table schema along with their types. This list restricts the column families that can be referenced in queries and specifies their value types. You can use this list to do type conversions - see the 'type' field for more details. If you leave this list empty, all column families are present in the table schema and their values are read as BYTES. During a query only the column families referenced in that query are read from Bigtable.",
    }),
  ),
  ignoreUnspecifiedColumnFamilies: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If field is true, then the column families that are not specified in columnFamilies list are not exposed in the table schema. Otherwise, they are read with BYTES type values. The default value is false.',
    }),
  ),
  outputColumnFamiliesAsJson: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If field is true, then each column family will be read as a single JSON column. Otherwise they are read as a repeated cell structure containing timestamp/value tuples. The default value is false.',
    }),
  ),
  readRowkeyAsString: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If field is true, then the rowkey column families will be read and converted to string. Otherwise they are read with BYTES type values and users need to manually cast them with CAST if necessary. The default value is false.',
    }),
  ),
}).annotate({ description: 'Options specific to Google Cloud Bigtable data sources.' })

export type BigtableOptions = Schema.Schema.Type<typeof BigtableOptionsSchema>

export const BinaryConfusionMatrixSchema = Schema.Struct({
  accuracy: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The fraction of predictions given the correct label.' }),
  ),
  f1Score: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The equally weighted average of recall and precision.',
    }),
  ),
  falseNegatives: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of false samples predicted as false.' }),
  ),
  falsePositives: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of false samples predicted as true.' }),
  ),
  positiveClassThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Threshold value used when computing each of the following metric.',
    }),
  ),
  precision: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The fraction of actual positive predictions that had positive actual labels.',
    }),
  ),
  recall: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The fraction of actual positive labels that were given a positive prediction.',
    }),
  ),
  trueNegatives: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of true samples predicted as false.' }),
  ),
  truePositives: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of true samples predicted as true.' }),
  ),
}).annotate({ description: 'Confusion matrix for binary classification models.' })

export type BinaryConfusionMatrix = Schema.Schema.Type<typeof BinaryConfusionMatrixSchema>

export const BinaryClassificationMetricsSchema = Schema.Struct({
  aggregateClassificationMetrics: Schema.optionalKey(
    AggregateClassificationMetricsSchema.annotate({
      description: 'Aggregate classification metrics.',
    }),
  ),
  binaryConfusionMatrixList: Schema.optionalKey(
    Schema.Array(BinaryConfusionMatrixSchema).annotate({
      description: 'Binary confusion matrix at multiple thresholds.',
    }),
  ),
  negativeLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label representing the negative class.' }),
  ),
  positiveLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label representing the positive class.' }),
  ),
}).annotate({ description: 'Evaluation metrics for binary classification/classifier models.' })

export type BinaryClassificationMetrics = Schema.Schema.Type<
  typeof BinaryClassificationMetricsSchema
>

export const ExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const BqmlIterationResultSchema = Schema.Struct({
  durationMs: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  evalLoss: Schema.optionalKey(Schema.Number.annotate({ description: 'Deprecated.' })),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Deprecated.' }),
  ),
  learnRate: Schema.optionalKey(Schema.Number.annotate({ description: 'Deprecated.' })),
  trainingLoss: Schema.optionalKey(Schema.Number.annotate({ description: 'Deprecated.' })),
})

export type BqmlIterationResult = Schema.Schema.Type<typeof BqmlIterationResultSchema>

export const BqmlTrainingRunSchema = Schema.Struct({
  iterationResults: Schema.optionalKey(
    Schema.Array(BqmlIterationResultSchema).annotate({ description: 'Deprecated.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Deprecated.' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  trainingOptions: Schema.optionalKey(
    Schema.Struct({
      earlyStop: Schema.optionalKey(Schema.Boolean),
      l1Reg: Schema.optionalKey(Schema.Number),
      l2Reg: Schema.optionalKey(Schema.Number),
      learnRate: Schema.optionalKey(Schema.Number),
      learnRateStrategy: Schema.optionalKey(Schema.String),
      lineSearchInitLearnRate: Schema.optionalKey(Schema.Number),
      maxIteration: Schema.optionalKey(Schema.String),
      minRelProgress: Schema.optionalKey(Schema.Number),
      warmStart: Schema.optionalKey(Schema.Boolean),
    }).annotate({ description: 'Deprecated.' }),
  ),
})

export type BqmlTrainingRun = Schema.Schema.Type<typeof BqmlTrainingRunSchema>

export const CategoryCountSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String.annotate({ description: 'The name of category.' })),
  count: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The count of training samples matching the category within the cluster.',
    }),
  ),
}).annotate({ description: 'Represents the count of a single category within the cluster.' })

export type CategoryCount = Schema.Schema.Type<typeof CategoryCountSchema>

export const CategoricalValueSchema = Schema.Struct({
  categoryCounts: Schema.optionalKey(
    Schema.Array(CategoryCountSchema).annotate({
      description:
        'Counts of all categories for the categorical feature. If there are more than ten categories, we return top ten (by count) and return one more CategoryCount with category "_OTHER_" and count as aggregate counts of remaining categories.',
    }),
  ),
}).annotate({ description: 'Representative value of a categorical feature.' })

export type CategoricalValue = Schema.Schema.Type<typeof CategoricalValueSchema>

export const TableReferenceSchema = Schema.Struct({
  datasetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the dataset containing this table.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the project containing this table.',
    }),
  ),
  tableId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID of the table. The ID can contain Unicode characters in category L (letter), M (mark), N (number), Pc (connector, including underscore), Pd (dash), and Zs (space). For more information, see [General Category](https://wikipedia.org/wiki/Unicode_character_property#General_Category). The maximum length is 1,024 characters. Certain operations allow suffixing of the table ID with a partition decorator, such as `sample_table$20190123`.',
    }),
  ),
})

export type TableReference = Schema.Schema.Type<typeof TableReferenceSchema>

export const CloneDefinitionSchema = Schema.Struct({
  baseTableReference: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description: 'Required. Reference describing the ID of the table that was cloned.',
    }),
  ),
  cloneTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Required. The time at which the base table was cloned. This value is reported in the JSON response using RFC3339 format.',
    }),
  ),
}).annotate({ description: 'Information about base table and clone time of a table clone.' })

export type CloneDefinition = Schema.Schema.Type<typeof CloneDefinitionSchema>

export const FeatureValueSchema = Schema.Struct({
  categoricalValue: Schema.optionalKey(
    CategoricalValueSchema.annotate({ description: 'The categorical feature value.' }),
  ),
  featureColumn: Schema.optionalKey(
    Schema.String.annotate({ description: 'The feature column name.' }),
  ),
  numericalValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The numerical feature value. This is the centroid value for this feature.',
    }),
  ),
}).annotate({ description: 'Representative value of a single feature within the cluster.' })

export type FeatureValue = Schema.Schema.Type<typeof FeatureValueSchema>

export const ClusterSchema = Schema.Struct({
  centroidId: Schema.optionalKey(Schema.String.annotate({ description: 'Centroid id.' })),
  count: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of training data rows that were assigned to this cluster.',
    }),
  ),
  featureValues: Schema.optionalKey(
    Schema.Array(FeatureValueSchema).annotate({
      description: 'Values of highly variant features for this cluster.',
    }),
  ),
}).annotate({ description: 'Message containing the information about one cluster.' })

export type Cluster = Schema.Schema.Type<typeof ClusterSchema>

export const ClusterInfoSchema = Schema.Struct({
  centroidId: Schema.optionalKey(Schema.String.annotate({ description: 'Centroid id.' })),
  clusterRadius: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Cluster radius, the average distance from centroid to each point assigned to the cluster.',
    }),
  ),
  clusterSize: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cluster size, the total number of points assigned to the cluster.',
    }),
  ),
}).annotate({ description: 'Information about a single cluster for clustering model.' })

export type ClusterInfo = Schema.Schema.Type<typeof ClusterInfoSchema>

export const ClusteringSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'One or more fields on which data should be clustered. Only top-level, non-repeated, simple-type fields are supported. The ordering of the clustering fields should be prioritized from most to least important for filtering purposes. Additional information on limitations can be found here: https://cloud.google.com/bigquery/docs/creating-clustered-tables#limitations',
    }),
  ),
}).annotate({ description: 'Configures table clustering.' })

export type Clustering = Schema.Schema.Type<typeof ClusteringSchema>

export const ClusteringMetricsSchema = Schema.Struct({
  clusters: Schema.optionalKey(
    Schema.Array(ClusterSchema).annotate({ description: 'Information for all clusters.' }),
  ),
  daviesBouldinIndex: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Davies-Bouldin index.' }),
  ),
  meanSquaredDistance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Mean of squared distances between each sample to its cluster centroid.',
    }),
  ),
}).annotate({ description: 'Evaluation metrics for clustering models.' })

export type ClusteringMetrics = Schema.Schema.Type<typeof ClusteringMetricsSchema>

export const EntrySchema = Schema.Struct({
  itemCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of items being predicted as this label.' }),
  ),
  predictedLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The predicted label. For confidence_threshold > 0, we will also add an entry indicating the number of items under the confidence threshold.',
    }),
  ),
}).annotate({ description: 'A single entry in the confusion matrix.' })

export type Entry = Schema.Schema.Type<typeof EntrySchema>

export const RowSchema = Schema.Struct({
  actualLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'The original label of this row.' }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(EntrySchema).annotate({
      description: 'Info describing predicted label distribution.',
    }),
  ),
}).annotate({ description: 'A single row in the confusion matrix.' })

export type Row = Schema.Schema.Type<typeof RowSchema>

export const ConfusionMatrixSchema = Schema.Struct({
  confidenceThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Confidence threshold used when computing the entries of the confusion matrix.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({ description: 'One row per actual label.' }),
  ),
}).annotate({ description: 'Confusion matrix for multi-class classification models.' })

export type ConfusionMatrix = Schema.Schema.Type<typeof ConfusionMatrixSchema>

export const ConnectionPropertySchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The key of the property to set.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the property to set.' }),
  ),
}).annotate({
  description:
    'A connection-level property to customize query behavior. Under JDBC, these correspond directly to connection properties passed to the DriverManager. Under ODBC, these correspond to properties in the connection string. Currently supported connection properties: * **dataset_project_id**: represents the default project for datasets that are used in the query. Setting the system variable `@@dataset_project_id` achieves the same behavior. For more information about system variables, see: https://cloud.google.com/bigquery/docs/reference/system-variables * **time_zone**: represents the default timezone used to run the query. * **session_id**: associates the query with a given session. * **query_label**: associates the query with a given job label. If set, all subsequent queries in a script or session will have this label. For the format in which a you can specify a query label, see labels in the JobConfiguration resource type: https://cloud.google.com/bigquery/docs/reference/rest/v2/Job#jobconfiguration Additional properties are allowed, but ignored. Specifying multiple connection properties with the same key returns an error.',
})

export type ConnectionProperty = Schema.Schema.Type<typeof ConnectionPropertySchema>

export const CsvOptionsSchema = Schema.Struct({
  allowJaggedRows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates if BigQuery should accept rows that are missing trailing optional columns. If true, BigQuery treats missing trailing columns as null values. If false, records with missing trailing columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false.',
    }),
  ),
  allowQuotedNewlines: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates if BigQuery should allow quoted data sections that contain newline characters in a CSV file. The default value is false.',
    }),
  ),
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The character encoding of the data. The supported values are UTF-8, ISO-8859-1, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8. BigQuery decodes the data after the raw, binary data has been split using the values of the quote and fieldDelimiter properties.',
    }),
  ),
  fieldDelimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The separator character for fields in a CSV file. The separator is interpreted as a single byte. For files encoded in ISO-8859-1, any single character can be used as a separator. For files encoded in UTF-8, characters represented in decimal range 1-127 (U+0001-U+007F) can be used without any modification. UTF-8 characters encoded with multiple bytes (i.e. U+0080 and above) will have only the first byte used for separating fields. The remaining bytes will be treated as a part of the field. BigQuery also supports the escape sequence "\\t" (U+0009) to specify a tab separator. The default value is comma (",", U+002C).',
    }),
  ),
  nullMarker: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Optional] A custom string that will represent a NULL value in CSV import data.',
    }),
  ),
  preserveAsciiControlCharacters: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Indicates if the embedded ASCII control characters (the first 32 characters in the ASCII-table, from '\\x00' to '\\x1F') are preserved.",
    }),
  ),
  quote: Schema.String.check(Schema.isPattern(/.?/))
    .pipe(Schema.withDecodingDefault(Effect.succeed('"')))
    .annotate({
      description:
        'Optional. The value that is used to quote data sections in a CSV file. BigQuery converts the string to ISO-8859-1 encoding, and then uses the first byte of the encoded string to split the data in its raw, binary state. The default value is a double-quote ("). If your data does not contain quoted sections, set the property value to an empty string. If your data contains quoted newline characters, you must also set the allowQuotedNewlines property to true. To include the specific quote character within a quoted value, precede it with an additional matching quote character. For example, if you want to escape the default character \' " \', use \' "" \'.',
    }),
  skipLeadingRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The number of rows at the top of a CSV file that BigQuery will skip when reading the data. The default value is 0. This property is useful if you have header rows in the file that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
    }),
  ),
}).annotate({ description: 'Information related to a CSV data source.' })

export type CsvOptions = Schema.Schema.Type<typeof CsvOptionsSchema>

export const DataFormatOptionsSchema = Schema.Struct({
  useInt64Timestamp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Output timestamp as usec int64. Default is false.',
    }),
  ),
}).annotate({ description: 'Options for data format adjustments.' })

export type DataFormatOptions = Schema.Schema.Type<typeof DataFormatOptionsSchema>

export const DataMaskingStatisticsSchema = Schema.Struct({
  dataMaskingApplied: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether any accessed data was protected by the data masking.',
    }),
  ),
}).annotate({ description: 'Statistics for data-masking.' })

export type DataMaskingStatistics = Schema.Schema.Type<typeof DataMaskingStatisticsSchema>

export const DataSplitResultSchema = Schema.Struct({
  evaluationTable: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description: 'Table reference of the evaluation data after split.',
    }),
  ),
  testTable: Schema.optionalKey(
    TableReferenceSchema.annotate({ description: 'Table reference of the test data after split.' }),
  ),
  trainingTable: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description: 'Table reference of the training data after split.',
    }),
  ),
}).annotate({
  description:
    'Data split result. This contains references to the training and evaluation data tables that were used to train the model.',
})

export type DataSplitResult = Schema.Schema.Type<typeof DataSplitResultSchema>

export const DatasetReferenceSchema = Schema.Struct({
  datasetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A unique ID for this dataset, without the project name. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 1,024 characters.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The ID of the project containing this dataset.',
    }),
  ),
})

export type DatasetReference = Schema.Schema.Type<typeof DatasetReferenceSchema>

export const DatasetAccessEntrySchema = Schema.Struct({
  dataset: Schema.optionalKey(
    DatasetReferenceSchema.annotate({ description: 'The dataset this entry applies to' }),
  ),
  targetTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['TARGET_TYPE_UNSPECIFIED', 'VIEWS', 'ROUTINES'])).annotate({
      description:
        'Which resources in the dataset this entry applies to. Currently, only views are supported, but additional target types may be added in the future.',
    }),
  ),
}).annotate({
  description:
    'Grants all resources of particular types in a particular dataset read access to the current dataset. Similar to how individually authorized views work, updates to any resource granted through its dataset (including creation of new resources) requires read permission to referenced resources, plus write permission to the authorizing dataset.',
})

export type DatasetAccessEntry = Schema.Schema.Type<typeof DatasetAccessEntrySchema>

export const RoutineReferenceSchema = Schema.Struct({
  datasetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the dataset containing this routine.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the project containing this routine.',
    }),
  ),
  routineId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID of the routine. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 256 characters.',
    }),
  ),
}).annotate({ description: 'Id path of a routine.' })

export type RoutineReference = Schema.Schema.Type<typeof RoutineReferenceSchema>

export const EncryptionConfigurationSchema = Schema.Struct({
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Describes the Cloud KMS encryption key that will be used to protect destination BigQuery table. The BigQuery Service Account associated with your project requires access to this encryption key.',
    }),
  ),
})

export type EncryptionConfiguration = Schema.Schema.Type<typeof EncryptionConfigurationSchema>

export const ExternalDatasetReferenceSchema = Schema.Struct({
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The connection id that is used to access the external_source. Format: projects/{project_id}/locations/{location_id}/connections/{connection_id}',
    }),
  ),
  externalSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. External source that backs this dataset.' }),
  ),
}).annotate({
  description: 'Configures the access a dataset defined in an external metadata storage.',
})

export type ExternalDatasetReference = Schema.Schema.Type<typeof ExternalDatasetReferenceSchema>

export const LinkedDatasetSourceSchema = Schema.Struct({
  sourceDataset: Schema.optionalKey(
    DatasetReferenceSchema.annotate({
      description: 'The source dataset reference contains project numbers and not project ids.',
    }),
  ),
}).annotate({ description: 'A dataset source type which refers to another BigQuery dataset.' })

export type LinkedDatasetSource = Schema.Schema.Type<typeof LinkedDatasetSourceSchema>

export const DatasetSchema = Schema.Struct({
  access: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        dataset: Schema.optionalKey(
          DatasetAccessEntrySchema.annotate({
            description:
              '[Pick one] A grant authorizing all resources of a particular type in a particular dataset access to this dataset. Only views are supported for now. The role field is not required when this field is set. If that dataset is deleted and re-created, its access needs to be granted again via an update operation.',
          }),
        ),
        domain: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '[Pick one] A domain to grant access to. Any users signed in with the domain specified will be granted the specified access. Example: "example.com". Maps to IAM policy member "domain:DOMAIN".',
          }),
        ),
        groupByEmail: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '[Pick one] An email address of a Google Group to grant access to. Maps to IAM policy member "group:GROUP".',
          }),
        ),
        iamMember: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "[Pick one] Some other type of member that appears in the IAM Policy but isn't a user, group, domain, or special group.",
          }),
        ),
        role: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An IAM role ID that should be granted to the user, group, or domain specified in this access entry. The following legacy mappings will be applied: OWNER <=> roles/bigquery.dataOwner WRITER <=> roles/bigquery.dataEditor READER <=> roles/bigquery.dataViewer This field will accept any of the above formats, but will return only the legacy format. For example, if you set this field to "roles/bigquery.dataOwner", it will be returned back as "OWNER".',
          }),
        ),
        routine: Schema.optionalKey(
          RoutineReferenceSchema.annotate({
            description:
              '[Pick one] A routine from a different dataset to grant access to. Queries executed against that routine will have read access to views/tables/routines in this dataset. Only UDF is supported for now. The role field is not required when this field is set. If that routine is updated by any user, access to the routine needs to be granted again via an update operation.',
          }),
        ),
        specialGroup: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '[Pick one] A special group to grant access to. Possible values include: projectOwners: Owners of the enclosing project. projectReaders: Readers of the enclosing project. projectWriters: Writers of the enclosing project. allAuthenticatedUsers: All authenticated BigQuery users. Maps to similarly-named IAM members.',
          }),
        ),
        userByEmail: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '[Pick one] An email address of a user to grant access to. For example: fred@example.com. Maps to IAM policy member "user:EMAIL" or "serviceAccount:EMAIL".',
          }),
        ),
        view: Schema.optionalKey(
          TableReferenceSchema.annotate({
            description:
              '[Pick one] A view from a different dataset to grant access to. Queries executed against that view will have read access to views/tables/routines in this dataset. The role field is not required when this field is set. If that view is updated by any user, access to the view needs to be granted again via an update operation.',
          }),
        ),
      }).annotate({ description: 'An object that defines dataset access for an entity.' }),
    ).annotate({
      description:
        'Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER;',
    }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when this dataset was created, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  datasetReference: Schema.optionalKey(
    DatasetReferenceSchema.annotate({
      description: 'Required. A reference that identifies the dataset.',
    }),
  ),
  defaultCollation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
    }),
  ),
  defaultEncryptionConfiguration: Schema.optionalKey(
    EncryptionConfigurationSchema.annotate({
      description:
        'The default encryption key for all tables in the dataset. Once this property is set, all newly-created partitioned tables in the dataset will have encryption key set to this value, unless table creation request (or query) overrides the key.',
    }),
  ),
  defaultPartitionExpirationMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.',
    }),
  ),
  defaultRoundingMode: Schema.optionalKey(
    Schema.Literals([
      'ROUNDING_MODE_UNSPECIFIED',
      'ROUND_HALF_AWAY_FROM_ZERO',
      'ROUND_HALF_EVEN',
    ]).annotate({
      description:
        "Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.",
    }),
  ),
  defaultTableExpirationMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A user-friendly description of the dataset.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. A hash of the resource.', readOnly: true }),
  ),
  externalDatasetReference: Schema.optionalKey(
    ExternalDatasetReferenceSchema.annotate({
      description:
        'Optional. Reference to a read-only external dataset defined in data catalogs outside of BigQuery. Filled out when the dataset type is EXTERNAL.',
    }),
  ),
  friendlyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A descriptive name for the dataset.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.',
      readOnly: true,
    }),
  ),
  isCaseInsensitive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('bigquery#dataset'))).annotate(
    { description: 'Output only. The resource type.', readOnly: true },
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See Creating and Updating Dataset Labels for more information.',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The date when this dataset was last modified, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  linkedDatasetSource: Schema.optionalKey(
    LinkedDatasetSourceSchema.annotate({
      description:
        'Optional. The source dataset reference when the dataset is of type LINKED. For all other dataset types it is not set. This field cannot be updated once it is set. Any attempt to update this field using Update and Patch API Operations will be ignored.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
    }),
  ),
  maxTimeTravelHours: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.',
    }),
  ),
  satisfiesPzi: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Reserved for future use.',
      readOnly: true,
    }),
  ),
  satisfiesPzs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Reserved for future use.',
      readOnly: true,
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.',
      readOnly: true,
    }),
  ),
  storageBillingModel: Schema.optionalKey(
    Schema.Literals(['STORAGE_BILLING_MODEL_UNSPECIFIED', 'LOGICAL', 'PHYSICAL']).annotate({
      description: 'Optional. Updates storage_billing_model for the dataset.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        tagKey: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Required. The namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is org id.',
          }),
        ),
        tagValue: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Required. The friendly short name of the tag value, e.g. "production".',
          }),
        ),
      }).annotate({
        description:
          'A global tag managed by Resource Manager. https://cloud.google.com/iam/docs/tags-access-control#definitions',
      }),
    ).annotate({ description: 'Output only. Tags for the Dataset.', readOnly: true }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog. -- *BIGLAKE_METASTORE - dataset that references a database created in BigLakeMetastore service. --',
      readOnly: true,
    }),
  ),
})

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const DatasetListSchema = Schema.Struct({
  datasets: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        datasetReference: Schema.optionalKey(
          DatasetReferenceSchema.annotate({
            description:
              "The dataset reference. Use this property to access specific parts of the dataset's ID, such as project ID or dataset ID.",
          }),
        ),
        friendlyName: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An alternate name for the dataset. The friendly name is purely decorative in nature.',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The fully-qualified, unique, opaque ID of the dataset.',
          }),
        ),
        kind: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The resource type. This property always returns the value "bigquery#dataset"',
          }),
        ),
        labels: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.String).annotate({
            description:
              'The labels associated with this dataset. You can use these to organize and group your datasets.',
          }),
        ),
        location: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The geographic location where the dataset resides.',
          }),
        ),
      }).annotate({
        description:
          'A dataset resource with only a subset of fields, to be returned in a list of datasets.',
      }),
    ).annotate({
      description:
        'An array of the dataset resources in the project. Each resource contains basic information. For full information about a particular dataset resource, use the Datasets: get method. This property is omitted when there are no datasets in the project.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A hash value of the results page. You can use this property to determine if the page has changed since the last request.',
      readOnly: true,
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('bigquery#datasetList')),
  ).annotate({
    description:
      'Output only. The resource type. This property always returns the value "bigquery#datasetList"',
    readOnly: true,
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be used to request the next results page. This property is omitted on the final results page.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of skipped locations that were unreachable. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations. Example: "europe-west5"',
    }),
  ),
}).annotate({ description: 'Response format for a page of results when listing datasets.' })

export type DatasetList = Schema.Schema.Type<typeof DatasetListSchema>

export const DestinationTablePropertiesSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The description for the destination table. This will only be used if the destination table is newly created. If the table already exists and a value different than the current description is provided, the job will fail.',
    }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Internal use only.' }),
  ),
  friendlyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Friendly name for the destination table. If the table already exists, it should be same as the existing friendly name.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels associated with this table. You can use these to organize and group your tables. This will only be used if the destination table is newly created. If the table already exists and labels are different than the current labels are provided, the job will fail.',
    }),
  ),
}).annotate({ description: 'Properties for the destination table.' })

export type DestinationTableProperties = Schema.Schema.Type<typeof DestinationTablePropertiesSchema>

export const DimensionalityReductionMetricsSchema = Schema.Struct({
  totalExplainedVarianceRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total percentage of variance explained by the selected principal components.',
    }),
  ),
}).annotate({ description: 'Model evaluation metrics for dimensionality reduction models.' })

export type DimensionalityReductionMetrics = Schema.Schema.Type<
  typeof DimensionalityReductionMetricsSchema
>

export const DmlStatisticsSchema = Schema.Struct({
  deletedRowCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Number of deleted Rows. populated by DML DELETE, MERGE and TRUNCATE statements.',
      readOnly: true,
    }),
  ),
  insertedRowCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Number of inserted Rows. Populated by DML INSERT and MERGE statements',
      readOnly: true,
    }),
  ),
  updatedRowCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Number of updated Rows. Populated by DML UPDATE and MERGE statements.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Detailed statistics for DML statements' })

export type DmlStatistics = Schema.Schema.Type<typeof DmlStatisticsSchema>

export const DoubleCandidatesSchema = Schema.Struct({
  candidates: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'Candidates for the double parameter in increasing order.',
    }),
  ),
}).annotate({ description: 'Discrete candidates of a double hyperparameter.' })

export type DoubleCandidates = Schema.Schema.Type<typeof DoubleCandidatesSchema>

export const DoubleRangeSchema = Schema.Struct({
  max: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Max value of the double parameter.' }),
  ),
  min: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Min value of the double parameter.' }),
  ),
}).annotate({ description: 'Range of a double hyperparameter.' })

export type DoubleRange = Schema.Schema.Type<typeof DoubleRangeSchema>

export const DoubleHparamSearchSpaceSchema = Schema.Struct({
  candidates: Schema.optionalKey(
    DoubleCandidatesSchema.annotate({ description: 'Candidates of the double hyperparameter.' }),
  ),
  range: Schema.optionalKey(
    DoubleRangeSchema.annotate({ description: 'Range of the double hyperparameter.' }),
  ),
}).annotate({ description: 'Search space for a double hyperparameter.' })

export type DoubleHparamSearchSpace = Schema.Schema.Type<typeof DoubleHparamSearchSpaceSchema>

export const ErrorProtoSchema = Schema.Struct({
  debugInfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Debugging information. This property is internal to Google and should not be used.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies where the error occurred, if present.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human-readable description of the error.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short error code that summarizes the error.' }),
  ),
}).annotate({ description: 'Error details.' })

export type ErrorProto = Schema.Schema.Type<typeof ErrorProtoSchema>

export const MultiClassClassificationMetricsSchema = Schema.Struct({
  aggregateClassificationMetrics: Schema.optionalKey(
    AggregateClassificationMetricsSchema.annotate({
      description: 'Aggregate classification metrics.',
    }),
  ),
  confusionMatrixList: Schema.optionalKey(
    Schema.Array(ConfusionMatrixSchema).annotate({
      description: 'Confusion matrix at different thresholds.',
    }),
  ),
}).annotate({ description: 'Evaluation metrics for multi-class classification/classifier models.' })

export type MultiClassClassificationMetrics = Schema.Schema.Type<
  typeof MultiClassClassificationMetricsSchema
>

export const RankingMetricsSchema = Schema.Struct({
  averageRank: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Determines the goodness of a ranking by computing the percentile rank from the predicted confidence and dividing it by the original rank.',
    }),
  ),
  meanAveragePrecision: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Calculates a precision per user for all the items by ranking them and then averages all the precisions across all the users.',
    }),
  ),
  meanSquaredError: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Similar to the mean squared error computed in regression and explicit recommendation models except instead of computing the rating directly, the output from evaluate is computed against a preference which is 1 or 0 depending on if the rating exists or not.',
    }),
  ),
  normalizedDiscountedCumulativeGain: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A metric to determine the goodness of a ranking calculated from the predicted confidence by comparing it to an ideal rank measured by the original ratings.',
    }),
  ),
}).annotate({
  description:
    'Evaluation metrics used by weighted-ALS models specified by feedback_type=implicit.',
})

export type RankingMetrics = Schema.Schema.Type<typeof RankingMetricsSchema>

export const RegressionMetricsSchema = Schema.Struct({
  meanAbsoluteError: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Mean absolute error.' }),
  ),
  meanSquaredError: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Mean squared error.' }),
  ),
  meanSquaredLogError: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Mean squared log error.' }),
  ),
  medianAbsoluteError: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Median absolute error.' }),
  ),
  rSquared: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'R^2 score. This corresponds to r2_score in ML.EVALUATE.',
    }),
  ),
}).annotate({
  description:
    'Evaluation metrics for regression and explicit feedback type matrix factorization models.',
})

export type RegressionMetrics = Schema.Schema.Type<typeof RegressionMetricsSchema>

export const EvaluationMetricsSchema = Schema.Struct({
  arimaForecastingMetrics: Schema.optionalKey(
    ArimaForecastingMetricsSchema.annotate({ description: 'Populated for ARIMA models.' }),
  ),
  binaryClassificationMetrics: Schema.optionalKey(
    BinaryClassificationMetricsSchema.annotate({
      description: 'Populated for binary classification/classifier models.',
    }),
  ),
  clusteringMetrics: Schema.optionalKey(
    ClusteringMetricsSchema.annotate({ description: 'Populated for clustering models.' }),
  ),
  dimensionalityReductionMetrics: Schema.optionalKey(
    DimensionalityReductionMetricsSchema.annotate({
      description:
        'Evaluation metrics when the model is a dimensionality reduction model, which currently includes PCA.',
    }),
  ),
  multiClassClassificationMetrics: Schema.optionalKey(
    MultiClassClassificationMetricsSchema.annotate({
      description: 'Populated for multi-class classification/classifier models.',
    }),
  ),
  rankingMetrics: Schema.optionalKey(
    RankingMetricsSchema.annotate({
      description: 'Populated for implicit feedback type matrix factorization models.',
    }),
  ),
  regressionMetrics: Schema.optionalKey(
    RegressionMetricsSchema.annotate({
      description:
        'Populated for regression models and explicit feedback type matrix factorization models.',
    }),
  ),
}).annotate({
  description:
    'Evaluation metrics of a model. These are either computed on all training data or just the eval data based on whether eval data was used during training. These are not present for imported models.',
})

export type EvaluationMetrics = Schema.Schema.Type<typeof EvaluationMetricsSchema>

export const ExplainQueryStepSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'Machine-readable operation type.' }),
  ),
  substeps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Human-readable description of the step(s).',
    }),
  ),
}).annotate({ description: 'An operation within a stage.' })

export type ExplainQueryStep = Schema.Schema.Type<typeof ExplainQueryStepSchema>

export const ExplainQueryStageSchema = Schema.Struct({
  completedParallelInputs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of parallel input segments completed.' }),
  ),
  computeMode: Schema.optionalKey(
    Schema.Literals(['COMPUTE_MODE_UNSPECIFIED', 'BIGQUERY', 'BI_ENGINE']).annotate({
      description: 'Output only. Compute mode for this stage.',
      readOnly: true,
    }),
  ),
  computeMsAvg: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Milliseconds the average shard spent on CPU-bound tasks.',
    }),
  ),
  computeMsMax: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Milliseconds the slowest shard spent on CPU-bound tasks.',
    }),
  ),
  computeRatioAvg: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Relative amount of time the average shard spent on CPU-bound tasks.',
    }),
  ),
  computeRatioMax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Relative amount of time the slowest shard spent on CPU-bound tasks.',
    }),
  ),
  endMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Stage end time represented as milliseconds since the epoch.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique ID for the stage within the plan.' }),
  ),
  inputStages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs for stages that are inputs to this stage.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable name for the stage.' }),
  ),
  parallelInputs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of parallel input segments to be processed' }),
  ),
  readMsAvg: Schema.optionalKey(
    Schema.String.annotate({ description: 'Milliseconds the average shard spent reading input.' }),
  ),
  readMsMax: Schema.optionalKey(
    Schema.String.annotate({ description: 'Milliseconds the slowest shard spent reading input.' }),
  ),
  readRatioAvg: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Relative amount of time the average shard spent reading input.',
    }),
  ),
  readRatioMax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Relative amount of time the slowest shard spent reading input.',
    }),
  ),
  recordsRead: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of records read into the stage.' }),
  ),
  recordsWritten: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of records written by the stage.' }),
  ),
  shuffleOutputBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total number of bytes written to shuffle.' }),
  ),
  shuffleOutputBytesSpilled: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total number of bytes written to shuffle and spilled to disk.',
    }),
  ),
  slotMs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Slot-milliseconds used by the stage.' }),
  ),
  startMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Stage start time represented as milliseconds since the epoch.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Current status for this stage.' }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(ExplainQueryStepSchema).annotate({
      description:
        'List of operations within the stage in dependency order (approximately chronological).',
    }),
  ),
  waitMsAvg: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Milliseconds the average shard spent waiting to be scheduled.',
    }),
  ),
  waitMsMax: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Milliseconds the slowest shard spent waiting to be scheduled.',
    }),
  ),
  waitRatioAvg: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Relative amount of time the average shard spent waiting to be scheduled.',
    }),
  ),
  waitRatioMax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Relative amount of time the slowest shard spent waiting to be scheduled.',
    }),
  ),
  writeMsAvg: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Milliseconds the average shard spent on writing output.',
    }),
  ),
  writeMsMax: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Milliseconds the slowest shard spent on writing output.',
    }),
  ),
  writeRatioAvg: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Relative amount of time the average shard spent on writing output.',
    }),
  ),
  writeRatioMax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Relative amount of time the slowest shard spent on writing output.',
    }),
  ),
}).annotate({ description: 'A single stage of query execution.' })

export type ExplainQueryStage = Schema.Schema.Type<typeof ExplainQueryStageSchema>

export const ExplanationSchema = Schema.Struct({
  attribution: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Attribution of feature.' }),
  ),
  featureName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full feature name. For non-numerical features, will be formatted like `.`. Overall size of feature name will always be truncated to first 120 characters.',
    }),
  ),
}).annotate({ description: 'Explanation for a single feature.' })

export type Explanation = Schema.Schema.Type<typeof ExplanationSchema>

export const ExportDataStatisticsSchema = Schema.Struct({
  fileCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of destination files generated in case of EXPORT DATA statement only.',
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Alpha] Number of destination rows generated in case of EXPORT DATA statement only.',
    }),
  ),
}).annotate({
  description:
    'Statistics for the EXPORT DATA statement as part of Query Job. EXTRACT JOB statistics are populated in JobStatistics4.',
})

export type ExportDataStatistics = Schema.Schema.Type<typeof ExportDataStatisticsSchema>

export const GoogleSheetsOptionsSchema = Schema.Struct({
  range: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Range of a sheet to query from. Only used when non-empty. Typical format: sheet_name!top_left_cell_id:bottom_right_cell_id For example: sheet1!A1:B20',
    }),
  ),
  skipLeadingRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The number of rows at the top of a sheet that BigQuery will skip when reading the data. The default value is 0. This property is useful if you have header rows that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
    }),
  ),
}).annotate({ description: 'Options specific to Google Sheets data sources.' })

export type GoogleSheetsOptions = Schema.Schema.Type<typeof GoogleSheetsOptionsSchema>

export const HivePartitioningOptionsSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. For permanent external tables, this field is populated with the hive partition keys in the order they were inferred. The types of the partition keys can be deduced by checking the table schema (which will include the partition keys). Not every API will populate this field in the output. For example, Tables.Get will populate it, but Tables.List will not contain this field.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. When set, what mode of hive partitioning to use when reading data. The following modes are supported: * AUTO: automatically infer partition key name(s) and type(s). * STRINGS: automatically infer partition key name(s). All types are strings. * CUSTOM: partition key schema is encoded in the source URI prefix. Not all storage formats support hive partitioning. Requesting hive partitioning on an unsupported format will lead to an error. Currently supported formats are: JSON, CSV, ORC, Avro and Parquet.',
    }),
  ),
  requirePartitionFilter: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified. Note that this field should only be true when creating a permanent external table or querying a temporary external table. Hive-partitioned loads with require_partition_filter explicitly set to true will fail.',
  }),
  sourceUriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. When hive partition detection is requested, a common prefix for all source uris must be required. The prefix must end immediately before the partition key encoding begins. For example, consider files following this data layout: gs://bucket/path_to_table/dt=2019-06-01/country=USA/id=7/file.avro gs://bucket/path_to_table/dt=2019-05-31/country=CA/id=3/file.avro When hive partitioning is requested with either AUTO or STRINGS detection, the common prefix can be either of gs://bucket/path_to_table or gs://bucket/path_to_table/. CUSTOM detection requires encoding the partitioning schema immediately after the common prefix. For CUSTOM, any of * gs://bucket/path_to_table/{dt:DATE}/{country:STRING}/{id:INTEGER} * gs://bucket/path_to_table/{dt:STRING}/{country:STRING}/{id:INTEGER} * gs://bucket/path_to_table/{dt:DATE}/{country:STRING}/{id:STRING} would all be valid source URI prefixes.',
    }),
  ),
}).annotate({ description: 'Options for configuring hive partitioning detect.' })

export type HivePartitioningOptions = Schema.Schema.Type<typeof HivePartitioningOptionsSchema>

export const JsonOptionsSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The character encoding of the data. The supported values are UTF-8, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8.',
    }),
  ),
}).annotate({ description: 'Json Options for load and make external tables.' })

export type JsonOptions = Schema.Schema.Type<typeof JsonOptionsSchema>

export const ParquetOptionsSchema = Schema.Struct({
  enableListInference: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether to use schema inference specifically for Parquet LIST logical type.',
    }),
  ),
  enumAsString: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether to infer Parquet ENUM logical type as STRING instead of BYTES by default.',
    }),
  ),
}).annotate({ description: 'Parquet Options for load and make external tables.' })

export type ParquetOptions = Schema.Schema.Type<typeof ParquetOptionsSchema>

type TableFieldSchemaType = {
  categories?: { names?: readonly string[] }
  collation?: string
  defaultValueExpression?: string
  description?: string
  fields?: readonly TableFieldSchemaType[]
  maxLength?: string
  mode?: string
  name?: string
  policyTags?: { names?: readonly string[] }
  precision?: string
  rangeElementType?: { type?: string }
  roundingMode?: 'ROUNDING_MODE_UNSPECIFIED' | 'ROUND_HALF_AWAY_FROM_ZERO' | 'ROUND_HALF_EVEN'
  scale?: string
  type?: string
}

export const TableFieldSchemaSchema: Schema.Codec<TableFieldSchemaType, unknown> = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Struct({
      names: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'Deprecated.' }),
      ),
    }).annotate({ description: 'Deprecated.' }),
  ),
  collation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Field collation can be set only when the type of field is STRING. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
    }),
  ),
  defaultValueExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A SQL expression to specify the [default value] (https://cloud.google.com/bigquery/docs/default-values) for this field.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The field description. The maximum length is 1,024 characters.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => TableFieldSchemaSchema)).annotate({
      description:
        'Optional. Describes the nested schema fields if the type property is set to RECORD.',
    }),
  ),
  maxLength: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Maximum length of values of this field for STRINGS or BYTES. If max_length is not specified, no maximum length constraint is imposed on this field. If type = "STRING", then max_length represents the maximum UTF-8 length of strings in this field. If type = "BYTES", then max_length represents the maximum number of bytes in this field. It is invalid to set this field if type ≠ "STRING" and ≠ "BYTES".',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The field mode. Possible values include NULLABLE, REQUIRED and REPEATED. The default value is NULLABLE.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The field name. The name must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_), and must start with a letter or underscore. The maximum length is 300 characters.',
    }),
  ),
  policyTags: Schema.optionalKey(
    Schema.Struct({
      names: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of policy tag resource names. For example, "projects/1/locations/eu/taxonomies/2/policyTags/3". At most 1 policy tag is currently allowed.',
        }),
      ),
    }).annotate({
      description:
        'Optional. The policy tags attached to this field, used for field-level access control. If not set, defaults to empty policy_tags.',
    }),
  ),
  precision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Precision (maximum number of total digits in base 10) and scale (maximum number of digits in the fractional part in base 10) constraints for values of this field for NUMERIC or BIGNUMERIC. It is invalid to set precision or scale if type ≠ "NUMERIC" and ≠ "BIGNUMERIC". If precision and scale are not specified, no value range constraint is imposed on this field insofar as values are permitted by the type. Values of this NUMERIC or BIGNUMERIC field must be in this range when: * Precision (P) and scale (S) are specified: [-10P-S + 10-S, 10P-S - 10-S] * Precision (P) is specified but not scale (and thus scale is interpreted to be equal to zero): [-10P + 1, 10P - 1]. Acceptable values for precision and scale if both are specified: * If type = "NUMERIC": 1 ≤ precision - scale ≤ 29 and 0 ≤ scale ≤ 9. * If type = "BIGNUMERIC": 1 ≤ precision - scale ≤ 38 and 0 ≤ scale ≤ 38. Acceptable values for precision if only precision is specified but not scale (and thus scale is interpreted to be equal to zero): * If type = "NUMERIC": 1 ≤ precision ≤ 29. * If type = "BIGNUMERIC": 1 ≤ precision ≤ 38. If scale is specified but not precision, then it is invalid.',
    }),
  ),
  rangeElementType: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Required. The type of a field element. See TableFieldSchema.type.',
        }),
      ),
    }).annotate({ description: 'Represents the type of a field element.' }),
  ),
  roundingMode: Schema.optionalKey(
    Schema.Literals([
      'ROUNDING_MODE_UNSPECIFIED',
      'ROUND_HALF_AWAY_FROM_ZERO',
      'ROUND_HALF_EVEN',
    ]).annotate({
      description:
        'Optional. Specifies the rounding mode to be used when storing values of NUMERIC and BIGNUMERIC type.',
    }),
  ),
  scale: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. See documentation for precision.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The field data type. Possible values include: * STRING * BYTES * INTEGER (or INT64) * FLOAT (or FLOAT64) * BOOLEAN (or BOOL) * TIMESTAMP * DATE * TIME * DATETIME * GEOGRAPHY * NUMERIC * BIGNUMERIC * JSON * RECORD (or STRUCT) Use of RECORD/STRUCT indicates that the field contains a nested schema.',
    }),
  ),
}).annotate({ description: 'A field in TableSchema' })

export type TableFieldSchema = Schema.Schema.Type<typeof TableFieldSchemaSchema>

export const TableSchemaSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(TableFieldSchemaSchema).annotate({
      description: 'Describes the fields in a table.',
    }),
  ),
}).annotate({ description: 'Schema of a table' })

export type TableSchema = Schema.Schema.Type<typeof TableSchemaSchema>

export const ExternalDataConfigurationSchema = Schema.Struct({
  autodetect: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Try to detect schema and format options automatically. Any option specified explicitly will be honored.',
    }),
  ),
  avroOptions: Schema.optionalKey(
    AvroOptionsSchema.annotate({
      description: 'Optional. Additional properties to set if sourceFormat is set to AVRO.',
    }),
  ),
  bigtableOptions: Schema.optionalKey(
    BigtableOptionsSchema.annotate({
      description: 'Optional. Additional options if sourceFormat is set to BIGTABLE.',
    }),
  ),
  compression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The compression type of the data source. Possible values include GZIP and NONE. The default value is NONE. This setting is ignored for Google Cloud Bigtable, Google Cloud Datastore backups, Avro, ORC and Parquet formats. An empty string is an invalid value.',
    }),
  ),
  connectionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The connection specifying the credentials to be used to read external storage, such as Azure Blob, Cloud Storage, or S3. The connection_id can have the form "<project\\_id>.<location\\_id>.<connection\\_id>" or "projects/<project\\_id>/locations/<location\\_id>/connections/<connection\\_id>".',
    }),
  ),
  csvOptions: Schema.optionalKey(
    CsvOptionsSchema.annotate({
      description: 'Optional. Additional properties to set if sourceFormat is set to CSV.',
    }),
  ),
  decimalTargetTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['DECIMAL_TARGET_TYPE_UNSPECIFIED', 'NUMERIC', 'BIGNUMERIC', 'STRING']),
    ).annotate({
      description:
        'Defines the list of possible SQL data types to which the source decimal values are converted. This list and the precision and the scale parameters of the decimal field determine the target type. In the order of NUMERIC, BIGNUMERIC, and STRING, a type is picked if it is in the specified list and if it supports the precision and the scale. STRING supports all precision and scale values. If none of the listed types supports the precision and the scale, the type supporting the widest range in the specified list is picked, and if a value exceeds the supported range when reading the data, an error will be thrown. Example: Suppose the value of this field is ["NUMERIC", "BIGNUMERIC"]. If (precision,scale) is: * (38,9) -> NUMERIC; * (39,9) -> BIGNUMERIC (NUMERIC cannot hold 30 integer digits); * (38,10) -> BIGNUMERIC (NUMERIC cannot hold 10 fractional digits); * (76,38) -> BIGNUMERIC; * (77,38) -> BIGNUMERIC (error if value exeeds supported range). This field cannot contain duplicate types. The order of the types in this field is ignored. For example, ["BIGNUMERIC", "NUMERIC"] is the same as ["NUMERIC", "BIGNUMERIC"] and NUMERIC always takes precedence over BIGNUMERIC. Defaults to ["NUMERIC", "STRING"] for ORC and ["NUMERIC"] for the other file formats.',
    }),
  ),
  fileSetSpecType: Schema.optionalKey(
    Schema.Literals([
      'FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH',
      'FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST',
    ]).annotate({
      description:
        'Optional. Specifies how source URIs are interpreted for constructing the file set to load. By default source URIs are expanded against the underlying storage. Other options include specifying manifest files. Only applicable to object storage systems.',
    }),
  ),
  googleSheetsOptions: Schema.optionalKey(
    GoogleSheetsOptionsSchema.annotate({
      description: 'Optional. Additional options if sourceFormat is set to GOOGLE_SHEETS.',
    }),
  ),
  hivePartitioningOptions: Schema.optionalKey(
    HivePartitioningOptionsSchema.annotate({
      description:
        'Optional. When set, configures hive partitioning support. Not all storage formats support hive partitioning -- requesting hive partitioning on an unsupported format will lead to an error, as will providing an invalid specification.',
    }),
  ),
  ignoreUnknownValues: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Indicates if BigQuery should allow extra values that are not represented in the table schema. If true, the extra values are ignored. If false, records with extra columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. The sourceFormat property determines what BigQuery treats as an extra value: CSV: Trailing columns JSON: Named values that don't match any column names Google Cloud Bigtable: This setting is ignored. Google Cloud Datastore backups: This setting is ignored. Avro: This setting is ignored. ORC: This setting is ignored. Parquet: This setting is ignored.",
    }),
  ),
  jsonExtension: Schema.optionalKey(
    Schema.Literals(['JSON_EXTENSION_UNSPECIFIED', 'GEOJSON']).annotate({
      description:
        'Optional. Load option to be used together with source_format newline-delimited JSON to indicate that a variant of JSON is being loaded. To load newline-delimited GeoJSON, specify GEOJSON (and source_format must be set to NEWLINE_DELIMITED_JSON).',
    }),
  ),
  jsonOptions: Schema.optionalKey(
    JsonOptionsSchema.annotate({
      description: 'Optional. Additional properties to set if sourceFormat is set to JSON.',
    }),
  ),
  maxBadRecords: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum number of bad records that BigQuery can ignore when reading data. If the number of bad records exceeds this value, an invalid error is returned in the job result. The default value is 0, which requires that all records are valid. This setting is ignored for Google Cloud Bigtable, Google Cloud Datastore backups, Avro, ORC and Parquet formats.',
    }),
  ),
  metadataCacheMode: Schema.optionalKey(
    Schema.Literals(['METADATA_CACHE_MODE_UNSPECIFIED', 'AUTOMATIC', 'MANUAL']).annotate({
      description:
        'Optional. Metadata Cache Mode for the table. Set this to enable caching of metadata from external data source.',
    }),
  ),
  objectMetadata: Schema.optionalKey(
    Schema.Literals(['OBJECT_METADATA_UNSPECIFIED', 'DIRECTORY', 'SIMPLE']).annotate({
      description:
        'Optional. ObjectMetadata is used to create Object Tables. Object Tables contain a listing of objects (with their metadata) found at the source_uris. If ObjectMetadata is set, source_format should be omitted. Currently SIMPLE is the only supported Object Metadata type.',
    }),
  ),
  parquetOptions: Schema.optionalKey(
    ParquetOptionsSchema.annotate({
      description: 'Optional. Additional properties to set if sourceFormat is set to PARQUET.',
    }),
  ),
  referenceFileSchemaUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. When creating an external table, the user can provide a reference file with the table schema. This is enabled for the following formats: AVRO, PARQUET, ORC.',
    }),
  ),
  schema: Schema.optionalKey(
    TableSchemaSchema.annotate({
      description:
        'Optional. The schema for the data. Schema is required for CSV and JSON formats if autodetect is not on. Schema is disallowed for Google Cloud Bigtable, Cloud Datastore backups, Avro, ORC and Parquet formats.',
    }),
  ),
  sourceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Required] The data format. For CSV files, specify "CSV". For Google sheets, specify "GOOGLE_SHEETS". For newline-delimited JSON, specify "NEWLINE_DELIMITED_JSON". For Avro files, specify "AVRO". For Google Cloud Datastore backups, specify "DATASTORE_BACKUP". For Apache Iceberg tables, specify "ICEBERG". For ORC files, specify "ORC". For Parquet files, specify "PARQUET". [Beta] For Google Cloud Bigtable, specify "BIGTABLE".',
    }),
  ),
  sourceUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "[Required] The fully-qualified URIs that point to your data in Google Cloud. For Google Cloud Storage URIs: Each URI can contain one '*' wildcard character and it must come after the 'bucket' name. Size limits related to load jobs apply to external data sources. For Google Cloud Bigtable URIs: Exactly one URI can be specified and it has be a fully specified and valid HTTPS URL for a Google Cloud Bigtable table. For Google Cloud Datastore backups, exactly one URI can be specified. Also, the '*' wildcard character is not allowed.",
    }),
  ),
})

export type ExternalDataConfiguration = Schema.Schema.Type<typeof ExternalDataConfigurationSchema>

export const ExternalServiceCostSchema = Schema.Struct({
  bytesBilled: Schema.optionalKey(
    Schema.String.annotate({
      description: 'External service cost in terms of bigquery bytes billed.',
    }),
  ),
  bytesProcessed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'External service cost in terms of bigquery bytes processed.',
    }),
  ),
  externalService: Schema.optionalKey(
    Schema.String.annotate({ description: 'External service name.' }),
  ),
  reservedSlotCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Non-preemptable reserved slots used for external job. For example, reserved slots for Cloua AI Platform job are the VM usages converted to BigQuery slot with equivalent mount of price.',
    }),
  ),
  slotMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'External service cost in terms of bigquery slot milliseconds.',
    }),
  ),
}).annotate({
  description:
    'The external service cost is a portion of the total cost, these costs are not additive with total_bytes_billed. Moreover, this field only track external service costs that will show up as BigQuery costs (e.g. training BigQuery ML job with google cloud CAIP or Automl Tables services), not other costs which may be accrued by running the query (e.g. reading from Bigtable or Cloud Storage). The external service costs with different billing sku (e.g. CAIP job is charged based on VM usage) are converted to BigQuery billed_bytes and slot_ms with equivalent amount of US dollars. Services may not directly correlate to these metrics, but these are the equivalents for billing purposes. Output only.',
})

export type ExternalServiceCost = Schema.Schema.Type<typeof ExternalServiceCostSchema>

export const GetPolicyOptionsSchema = Schema.Struct({
  requestedPolicyVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GetPolicyOptions = Schema.Schema.Type<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Schema.Struct({
  options: Schema.optionalKey(
    GetPolicyOptionsSchema.annotate({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }),
  ),
}).annotate({ description: 'Request message for `GetIamPolicy` method.' })

export type GetIamPolicyRequest = Schema.Schema.Type<typeof GetIamPolicyRequestSchema>

export const JobReferenceSchema = Schema.Struct({
  jobId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID of the job. The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-). The maximum length is 1,024 characters.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The geographic location of the job. The default value is US. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The ID of the project containing this job.' }),
  ),
}).annotate({
  description: 'A job reference is a fully qualified identifier for referring to a job.',
})

export type JobReference = Schema.Schema.Type<typeof JobReferenceSchema>

export const TableCellSchema = Schema.Struct({ v: Schema.optionalKey(Schema.Unknown) })

export type TableCell = Schema.Schema.Type<typeof TableCellSchema>

export const TableRowSchema = Schema.Struct({
  f: Schema.optionalKey(
    Schema.Array(TableCellSchema).annotate({
      description: 'Represents a single row in the result set, consisting of one or more fields.',
    }),
  ),
})

export type TableRow = Schema.Schema.Type<typeof TableRowSchema>

export const GetQueryResultsResponseSchema = Schema.Struct({
  cacheHit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the query result was fetched from the query cache.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorProtoSchema).annotate({
      description:
        'Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).',
      readOnly: true,
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'A hash of this response.' })),
  jobComplete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.',
    }),
  ),
  jobReference: Schema.optionalKey(
    JobReferenceSchema.annotate({
      description:
        'Reference to the BigQuery Job that was created to run the query. This field will be present even if the original request timed out, in which case GetQueryResults can be used to read the results once the query has completed. Since this API only returns the first page of results, subsequent pages can be fetched via the same mechanism (GetQueryResults).',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('bigquery#getQueryResultsResponse')),
  ).annotate({ description: 'The resource type of the response.' }),
  numDmlAffectedRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
      readOnly: true,
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token used for paging results. When this token is non-empty, it indicates additional results are available.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(TableRowSchema).annotate({
      description:
        'An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above. Present only when the query completes successfully. The REST-based representation of this data leverages a series of JSON f,v objects for indicating fields and values.',
    }),
  ),
  schema: Schema.optionalKey(
    TableSchemaSchema.annotate({
      description: 'The schema of the results. Present only when the query completes successfully.',
    }),
  ),
  totalBytesProcessed: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total number of bytes processed for this query.' }),
  ),
  totalRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results. Present only when the query completes successfully.',
    }),
  ),
}).annotate({ description: 'Response object of GetQueryResults.' })

export type GetQueryResultsResponse = Schema.Schema.Type<typeof GetQueryResultsResponseSchema>

export const GetServiceAccountResponseSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The service account email address.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('bigquery#getServiceAccountResponse')),
  ).annotate({ description: 'The resource type of the response.' }),
}).annotate({ description: 'Response object of GetServiceAccount' })

export type GetServiceAccountResponse = Schema.Schema.Type<typeof GetServiceAccountResponseSchema>

export const GlobalExplanationSchema = Schema.Struct({
  classLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Class label for this set of global explanations. Will be empty/null for binary logistic and linear regression models. Sorted alphabetically in descending order.',
    }),
  ),
  explanations: Schema.optionalKey(
    Schema.Array(ExplanationSchema).annotate({
      description:
        'A list of the top global explanations. Sorted by absolute value of attribution in descending order.',
    }),
  ),
}).annotate({
  description: 'Global explanations containing the top most important features after training.',
})

export type GlobalExplanation = Schema.Schema.Type<typeof GlobalExplanationSchema>

export const HighCardinalityJoinSchema = Schema.Struct({
  leftRows: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Count of left input rows.',
      readOnly: true,
    }),
  ),
  outputRows: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Count of the output rows.',
      readOnly: true,
    }),
  ),
  rightRows: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Count of right input rows.',
      readOnly: true,
    }),
  ),
  stepIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The index of the join operator in the ExplainQueryStep lists.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'High cardinality join detailed information.' })

export type HighCardinalityJoin = Schema.Schema.Type<typeof HighCardinalityJoinSchema>

export const StringHparamSearchSpaceSchema = Schema.Struct({
  candidates: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Canididates for the string or enum parameter in lower case.',
    }),
  ),
}).annotate({ description: 'Search space for string and enum.' })

export type StringHparamSearchSpace = Schema.Schema.Type<typeof StringHparamSearchSpaceSchema>

export const IntCandidatesSchema = Schema.Struct({
  candidates: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Candidates for the int parameter in increasing order.',
    }),
  ),
}).annotate({ description: 'Discrete candidates of an int hyperparameter.' })

export type IntCandidates = Schema.Schema.Type<typeof IntCandidatesSchema>

export const IntRangeSchema = Schema.Struct({
  max: Schema.optionalKey(
    Schema.String.annotate({ description: 'Max value of the int parameter.' }),
  ),
  min: Schema.optionalKey(
    Schema.String.annotate({ description: 'Min value of the int parameter.' }),
  ),
}).annotate({ description: 'Range of an int hyperparameter.' })

export type IntRange = Schema.Schema.Type<typeof IntRangeSchema>

export const IntHparamSearchSpaceSchema = Schema.Struct({
  candidates: Schema.optionalKey(
    IntCandidatesSchema.annotate({ description: 'Candidates of the int hyperparameter.' }),
  ),
  range: Schema.optionalKey(
    IntRangeSchema.annotate({ description: 'Range of the int hyperparameter.' }),
  ),
}).annotate({ description: 'Search space for an int hyperparameter.' })

export type IntHparamSearchSpace = Schema.Schema.Type<typeof IntHparamSearchSpaceSchema>

export const IntArraySchema = Schema.Struct({
  elements: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Elements in the int array.' }),
  ),
}).annotate({ description: 'An array of int.' })

export type IntArray = Schema.Schema.Type<typeof IntArraySchema>

export const IntArrayHparamSearchSpaceSchema = Schema.Struct({
  candidates: Schema.optionalKey(
    Schema.Array(IntArraySchema).annotate({
      description: 'Candidates for the int array parameter.',
    }),
  ),
}).annotate({ description: 'Search space for int array.' })

export type IntArrayHparamSearchSpace = Schema.Schema.Type<typeof IntArrayHparamSearchSpaceSchema>

export const HparamSearchSpacesSchema = Schema.Struct({
  activationFn: Schema.optionalKey(
    StringHparamSearchSpaceSchema.annotate({
      description: 'Activation functions of neural network models.',
    }),
  ),
  batchSize: Schema.optionalKey(
    IntHparamSearchSpaceSchema.annotate({ description: 'Mini batch sample size.' }),
  ),
  boosterType: Schema.optionalKey(
    StringHparamSearchSpaceSchema.annotate({
      description: 'Booster type for boosted tree models.',
    }),
  ),
  colsampleBylevel: Schema.optionalKey(
    DoubleHparamSearchSpaceSchema.annotate({
      description: 'Subsample ratio of columns for each level for boosted tree models.',
    }),
  ),
  colsampleBynode: Schema.optionalKey(
    DoubleHparamSearchSpaceSchema.annotate({
      description: 'Subsample ratio of columns for each node(split) for boosted tree models.',
    }),
  ),
  colsampleBytree: Schema.optionalKey(
    DoubleHparamSearchSpaceSchema.annotate({
      description:
        'Subsample ratio of columns when constructing each tree for boosted tree models.',
    }),
  ),
  dartNormalizeType: Schema.optionalKey(
    StringHparamSearchSpaceSchema.annotate({
      description: 'Dart normalization type for boosted tree models.',
    }),
  ),
  dropout: Schema.optionalKey(
    DoubleHparamSearchSpaceSchema.annotate({
      description:
        'Dropout probability for dnn model training and boosted tree models using dart booster.',
    }),
  ),
  hiddenUnits: Schema.optionalKey(
    IntArrayHparamSearchSpaceSchema.annotate({
      description: 'Hidden units for neural network models.',
    }),
  ),
  l1Reg: Schema.optionalKey(
    DoubleHparamSearchSpaceSchema.annotate({ description: 'L1 regularization coefficient.' }),
  ),
  l2Reg: Schema.optionalKey(
    DoubleHparamSearchSpaceSchema.annotate({ description: 'L2 regularization coefficient.' }),
  ),
  learnRate: Schema.optionalKey(
    DoubleHparamSearchSpaceSchema.annotate({ description: 'Learning rate of training jobs.' }),
  ),
  maxTreeDepth: Schema.optionalKey(
    IntHparamSearchSpaceSchema.annotate({
      description: 'Maximum depth of a tree for boosted tree models.',
    }),
  ),
  minSplitLoss: Schema.optionalKey(
    DoubleHparamSearchSpaceSchema.annotate({
      description: 'Minimum split loss for boosted tree models.',
    }),
  ),
  minTreeChildWeight: Schema.optionalKey(
    IntHparamSearchSpaceSchema.annotate({
      description: 'Minimum sum of instance weight needed in a child for boosted tree models.',
    }),
  ),
  numClusters: Schema.optionalKey(
    IntHparamSearchSpaceSchema.annotate({ description: 'Number of clusters for k-means.' }),
  ),
  numFactors: Schema.optionalKey(
    IntHparamSearchSpaceSchema.annotate({ description: 'Number of latent factors to train on.' }),
  ),
  numParallelTree: Schema.optionalKey(
    IntHparamSearchSpaceSchema.annotate({
      description: 'Number of parallel trees for boosted tree models.',
    }),
  ),
  optimizer: Schema.optionalKey(
    StringHparamSearchSpaceSchema.annotate({ description: 'Optimizer of TF models.' }),
  ),
  subsample: Schema.optionalKey(
    DoubleHparamSearchSpaceSchema.annotate({
      description:
        'Subsample the training data to grow tree to prevent overfitting for boosted tree models.',
    }),
  ),
  treeMethod: Schema.optionalKey(
    StringHparamSearchSpaceSchema.annotate({
      description: 'Tree construction algorithm for boosted tree models.',
    }),
  ),
  walsAlpha: Schema.optionalKey(
    DoubleHparamSearchSpaceSchema.annotate({
      description:
        'Hyperparameter for matrix factoration when implicit feedback type is specified.',
    }),
  ),
}).annotate({
  description: 'Hyperparameter search spaces. These should be a subset of training_options.',
})

export type HparamSearchSpaces = Schema.Schema.Type<typeof HparamSearchSpacesSchema>

export const TrainingOptionsSchema = Schema.Struct({
  activationFn: Schema.optionalKey(
    Schema.String.annotate({ description: 'Activation function of the neural nets.' }),
  ),
  adjustStepChanges: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, detect step changes and make data adjustment in the input time series.',
    }),
  ),
  approxGlobalFeatureContrib: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to use approximate feature contribution method in XGBoost model explanation for global explain.',
    }),
  ),
  autoArima: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to enable auto ARIMA or not.' }),
  ),
  autoArimaMaxOrder: Schema.optionalKey(
    Schema.String.annotate({ description: 'The max value of the sum of non-seasonal p and q.' }),
  ),
  autoArimaMinOrder: Schema.optionalKey(
    Schema.String.annotate({ description: 'The min value of the sum of non-seasonal p and q.' }),
  ),
  autoClassWeights: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to calculate class weights automatically based on the popularity of each label.',
    }),
  ),
  batchSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'Batch size for dnn models.' }),
  ),
  boosterType: Schema.optionalKey(
    Schema.Literals(['BOOSTER_TYPE_UNSPECIFIED', 'GBTREE', 'DART']).annotate({
      description: 'Booster type for boosted tree models.',
    }),
  ),
  budgetHours: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Budget in hours for AutoML training.' }),
  ),
  calculatePValues: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not p-value test should be computed for this model. Only available for linear and logistic regression models.',
    }),
  ),
  categoryEncodingMethod: Schema.optionalKey(
    Schema.Literals([
      'ENCODING_METHOD_UNSPECIFIED',
      'ONE_HOT_ENCODING',
      'LABEL_ENCODING',
      'DUMMY_ENCODING',
    ]).annotate({ description: 'Categorical feature encoding method.' }),
  ),
  cleanSpikesAndDips: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, clean spikes and dips in the input time series.',
    }),
  ),
  colorSpace: Schema.optionalKey(
    Schema.Literals(['COLOR_SPACE_UNSPECIFIED', 'RGB', 'HSV', 'YIQ', 'YUV', 'GRAYSCALE']).annotate({
      description:
        'Enums for color space, used for processing images in Object Table. See more details at https://www.tensorflow.org/io/tutorials/colorspace.',
    }),
  ),
  colsampleBylevel: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Subsample ratio of columns for each level for boosted tree models.',
    }),
  ),
  colsampleBynode: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Subsample ratio of columns for each node(split) for boosted tree models.',
    }),
  ),
  colsampleBytree: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Subsample ratio of columns when constructing each tree for boosted tree models.',
    }),
  ),
  dartNormalizeType: Schema.optionalKey(
    Schema.Literals(['DART_NORMALIZE_TYPE_UNSPECIFIED', 'TREE', 'FOREST']).annotate({
      description: 'Type of normalization algorithm for boosted tree models using dart booster.',
    }),
  ),
  dataFrequency: Schema.optionalKey(
    Schema.Literals([
      'DATA_FREQUENCY_UNSPECIFIED',
      'AUTO_FREQUENCY',
      'YEARLY',
      'QUARTERLY',
      'MONTHLY',
      'WEEKLY',
      'DAILY',
      'HOURLY',
      'PER_MINUTE',
    ]).annotate({ description: 'The data frequency of a time series.' }),
  ),
  dataSplitColumn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The column to split data with. This column won't be used as a feature. 1. When data_split_method is CUSTOM, the corresponding column should be boolean. The rows with true value tag are eval data, and the false are training data. 2. When data_split_method is SEQ, the first DATA_SPLIT_EVAL_FRACTION rows (from smallest to largest) in the corresponding column are used as training data, and the rest are eval data. It respects the order in Orderable data types: https://cloud.google.com/bigquery/docs/reference/standard-sql/data-types#data-type-properties",
    }),
  ),
  dataSplitEvalFraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The fraction of evaluation data over the whole input data. The rest of data will be used as training data. The format should be double. Accurate to two decimal places. Default value is 0.2.',
    }),
  ),
  dataSplitMethod: Schema.optionalKey(
    Schema.Literals([
      'DATA_SPLIT_METHOD_UNSPECIFIED',
      'RANDOM',
      'CUSTOM',
      'SEQUENTIAL',
      'NO_SPLIT',
      'AUTO_SPLIT',
    ]).annotate({ description: 'The data split type for training and evaluation, e.g. RANDOM.' }),
  ),
  decomposeTimeSeries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, perform decompose time series and save the results.',
    }),
  ),
  distanceType: Schema.optionalKey(
    Schema.Literals(['DISTANCE_TYPE_UNSPECIFIED', 'EUCLIDEAN', 'COSINE']).annotate({
      description: 'Distance type for clustering models.',
    }),
  ),
  dropout: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Dropout probability for dnn models.' }),
  ),
  earlyStop: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to stop early when the loss doesn't improve significantly any more (compared to min_relative_progress). Used only for iterative training algorithms.",
    }),
  ),
  enableGlobalExplain: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, enable global explanation during training.' }),
  ),
  feedbackType: Schema.optionalKey(
    Schema.Literals(['FEEDBACK_TYPE_UNSPECIFIED', 'IMPLICIT', 'EXPLICIT']).annotate({
      description: 'Feedback type that specifies which algorithm to run for matrix factorization.',
    }),
  ),
  fitIntercept: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the model should include intercept during model training.',
    }),
  ),
  hiddenUnits: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Hidden units for dnn models.' }),
  ),
  holidayRegion: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The geographical region based on which the holidays are considered in time series modeling. If a valid value is specified, then holiday effects modeling is enabled.',
    }),
  ),
  holidayRegions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description: 'A list of geographical regions that are used for time series modeling.',
    }),
  ),
  horizon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of periods ahead that need to be forecasted.',
    }),
  ),
  hparamTuningObjectives: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description: 'The target evaluation metrics to optimize the hyperparameters for.',
    }),
  ),
  includeDrift: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Include drift when fitting an ARIMA model.' }),
  ),
  initialLearnRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Specifies the initial learning rate for the line search learn rate strategy.',
    }),
  ),
  inputLabelColumns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Name of input label columns in training data.',
    }),
  ),
  instanceWeightColumn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the instance weight column for training data. This column isn't be used as a feature.",
    }),
  ),
  integratedGradientsNumSteps: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of integral steps for the integrated gradients explain method.',
    }),
  ),
  itemColumn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Item column specified for matrix factorization models.',
    }),
  ),
  kmeansInitializationColumn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The column used to provide the initial centroids for kmeans algorithm when kmeans_initialization_method is CUSTOM.',
    }),
  ),
  kmeansInitializationMethod: Schema.optionalKey(
    Schema.Literals([
      'KMEANS_INITIALIZATION_METHOD_UNSPECIFIED',
      'RANDOM',
      'CUSTOM',
      'KMEANS_PLUS_PLUS',
    ]).annotate({
      description: 'The method used to initialize the centroids for kmeans algorithm.',
    }),
  ),
  l1RegActivation: Schema.optionalKey(
    Schema.Number.annotate({ description: 'L1 regularization coefficient to activations.' }),
  ),
  l1Regularization: Schema.optionalKey(
    Schema.Number.annotate({ description: 'L1 regularization coefficient.' }),
  ),
  l2Regularization: Schema.optionalKey(
    Schema.Number.annotate({ description: 'L2 regularization coefficient.' }),
  ),
  labelClassWeights: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description:
        'Weights associated with each label class, for rebalancing the training data. Only applicable for classification models.',
    }),
  ),
  learnRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Learning rate in training. Used only for iterative training algorithms.',
    }),
  ),
  learnRateStrategy: Schema.optionalKey(
    Schema.Literals(['LEARN_RATE_STRATEGY_UNSPECIFIED', 'LINE_SEARCH', 'CONSTANT']).annotate({
      description: 'The strategy to determine learn rate for the current iteration.',
    }),
  ),
  lossType: Schema.optionalKey(
    Schema.Literals(['LOSS_TYPE_UNSPECIFIED', 'MEAN_SQUARED_LOSS', 'MEAN_LOG_LOSS']).annotate({
      description: 'Type of loss function used during training run.',
    }),
  ),
  maxIterations: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum number of iterations in training. Used only for iterative training algorithms.',
    }),
  ),
  maxParallelTrials: Schema.optionalKey(
    Schema.String.annotate({ description: 'Maximum number of trials to run in parallel.' }),
  ),
  maxTimeSeriesLength: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The maximum number of time points in a time series that can be used in modeling the trend component of the time series. Don't use this option with the `timeSeriesLengthFraction` or `minTimeSeriesLength` options.",
    }),
  ),
  maxTreeDepth: Schema.optionalKey(
    Schema.String.annotate({ description: 'Maximum depth of a tree for boosted tree models.' }),
  ),
  minRelativeProgress: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "When early_stop is true, stops training when accuracy improvement is less than 'min_relative_progress'. Used only for iterative training algorithms.",
    }),
  ),
  minSplitLoss: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Minimum split loss for boosted tree models.' }),
  ),
  minTimeSeriesLength: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The minimum number of time points in a time series that are used in modeling the trend component of the time series. If you use this option you must also set the `timeSeriesLengthFraction` option. This training option ensures that enough time points are available when you use `timeSeriesLengthFraction` in trend modeling. This is particularly important when forecasting multiple time series in a single query using `timeSeriesIdColumn`. If the total number of time points is less than the `minTimeSeriesLength` value, then the query uses all available time points.',
    }),
  ),
  minTreeChildWeight: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Minimum sum of instance weight needed in a child for boosted tree models.',
    }),
  ),
  modelRegistry: Schema.optionalKey(
    Schema.Literals(['MODEL_REGISTRY_UNSPECIFIED', 'VERTEX_AI']).annotate({
      description: 'The model registry.',
    }),
  ),
  modelUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage URI from which the model was imported. Only applicable for imported models.',
    }),
  ),
  nonSeasonalOrder: Schema.optionalKey(
    ArimaOrderSchema.annotate({
      description:
        'A specification of the non-seasonal part of the ARIMA model: the three components (p, d, q) are the AR order, the degree of differencing, and the MA order.',
    }),
  ),
  numClusters: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of clusters for clustering models.' }),
  ),
  numFactors: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Num factors specified for matrix factorization models.',
    }),
  ),
  numParallelTree: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of parallel trees constructed during each iteration for boosted tree models.',
    }),
  ),
  numPrincipalComponents: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of principal components to keep in the PCA model. Must be <= the number of features.',
    }),
  ),
  numTrials: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of trials to run this hyperparameter tuning job.',
    }),
  ),
  optimizationStrategy: Schema.optionalKey(
    Schema.Literals([
      'OPTIMIZATION_STRATEGY_UNSPECIFIED',
      'BATCH_GRADIENT_DESCENT',
      'NORMAL_EQUATION',
    ]).annotate({ description: 'Optimization strategy for training linear regression models.' }),
  ),
  optimizer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optimizer used for training the neural nets.' }),
  ),
  pcaExplainedVarianceRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The minimum ratio of cumulative explained variance that needs to be given by the PCA model.',
    }),
  ),
  pcaSolver: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'FULL', 'RANDOMIZED', 'AUTO']).annotate({
      description: 'The solver for PCA.',
    }),
  ),
  sampledShapleyNumPaths: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of paths for the sampled Shapley explain method.',
    }),
  ),
  scaleFeatures: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, scale the feature values by dividing the feature standard deviation. Currently only apply to PCA.',
    }),
  ),
  standardizeFeatures: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to standardize numerical features. Default to true.',
    }),
  ),
  subsample: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Subsample fraction of the training data to grow tree to prevent overfitting for boosted tree models.',
    }),
  ),
  tfVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Based on the selected TF version, the corresponding docker image is used to train external models.',
    }),
  ),
  timeSeriesDataColumn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Column to be designated as time series data for ARIMA model.',
    }),
  ),
  timeSeriesIdColumn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time series id column that was used during ARIMA model training.',
    }),
  ),
  timeSeriesIdColumns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The time series id columns that were used during ARIMA model training.',
    }),
  ),
  timeSeriesLengthFraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The fraction of the interpolated length of the time series that's used to model the time series trend component. All of the time points of the time series are used to model the non-trend component. This training option accelerates modeling training without sacrificing much forecasting accuracy. You can use this option with `minTimeSeriesLength` but not with `maxTimeSeriesLength`.",
    }),
  ),
  timeSeriesTimestampColumn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Column to be designated as time series timestamp for ARIMA model.',
    }),
  ),
  treeMethod: Schema.optionalKey(
    Schema.Literals(['TREE_METHOD_UNSPECIFIED', 'AUTO', 'EXACT', 'APPROX', 'HIST']).annotate({
      description: 'Tree construction algorithm for boosted tree models.',
    }),
  ),
  trendSmoothingWindowSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Smoothing window size for the trend component. When a positive value is specified, a center moving average smoothing is applied on the history trend. When the smoothing window is out of the boundary at the beginning or the end of the trend, the first element or the last element is padded to fill the smoothing window before the average is applied.',
    }),
  ),
  userColumn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User column specified for matrix factorization models.',
    }),
  ),
  vertexAiModelVersionAliases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The version aliases to apply in Vertex AI model registry. Always overwrite if the version aliases exists in a existing model.',
    }),
  ),
  walsAlpha: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Hyperparameter for matrix factoration when implicit feedback type is specified.',
    }),
  ),
  warmStart: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to train a model from the last checkpoint.' }),
  ),
  xgboostVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User-selected XGBoost versions for training of XGBoost models.',
    }),
  ),
}).annotate({ description: 'Options used in model training.' })

export type TrainingOptions = Schema.Schema.Type<typeof TrainingOptionsSchema>

export const HparamTuningTrialSchema = Schema.Struct({
  endTimeMs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ending time of the trial.' }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message for FAILED and INFEASIBLE trial.' }),
  ),
  evalLoss: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Loss computed on the eval data at the end of trial.' }),
  ),
  evaluationMetrics: Schema.optionalKey(
    EvaluationMetricsSchema.annotate({
      description:
        'Evaluation metrics of this trial calculated on the test data. Empty in Job API.',
    }),
  ),
  hparamTuningEvaluationMetrics: Schema.optionalKey(
    EvaluationMetricsSchema.annotate({
      description:
        'Hyperparameter tuning evaluation metrics of this trial calculated on the eval data. Unlike evaluation_metrics, only the fields corresponding to the hparam_tuning_objectives are set.',
    }),
  ),
  hparams: Schema.optionalKey(
    TrainingOptionsSchema.annotate({ description: 'The hyperprameters selected for this trial.' }),
  ),
  startTimeMs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Starting time of the trial.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'TRIAL_STATUS_UNSPECIFIED',
      'NOT_STARTED',
      'RUNNING',
      'SUCCEEDED',
      'FAILED',
      'INFEASIBLE',
      'STOPPED_EARLY',
    ]).annotate({ description: 'The status of the trial.' }),
  ),
  trainingLoss: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Loss computed on the training data at the end of trial.',
    }),
  ),
  trialId: Schema.optionalKey(
    Schema.String.annotate({ description: '1-based index of the trial.' }),
  ),
}).annotate({
  description:
    'Training info of a trial in [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models.',
})

export type HparamTuningTrial = Schema.Schema.Type<typeof HparamTuningTrialSchema>

export const IndexUnusedReasonSchema = Schema.Struct({
  baseTable: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description: 'Specifies the base table involved in the reason that no search index was used.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Specifies the high-level reason for the scenario when no search index was used.',
    }),
  ),
  indexName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies the name of the unused search index, if available.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free form human-readable reason for the scenario when no search index was used.',
    }),
  ),
}).annotate({
  description: 'Reason about why no search index was used in the search query (or sub-query).',
})

export type IndexUnusedReason = Schema.Schema.Type<typeof IndexUnusedReasonSchema>

export const InputDataChangeSchema = Schema.Struct({
  recordsReadDiffPercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Output only. Records read difference percentage compared to a previous run.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Details about the input data change insight.' })

export type InputDataChange = Schema.Schema.Type<typeof InputDataChangeSchema>

export const PrincipalComponentInfoSchema = Schema.Struct({
  cumulativeExplainedVarianceRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The explained_variance is pre-ordered in the descending order to compute the cumulative explained variance ratio.',
    }),
  ),
  explainedVariance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Explained variance by this principal component, which is simply the eigenvalue.',
    }),
  ),
  explainedVarianceRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Explained_variance over the total explained variance.',
    }),
  ),
  principalComponentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id of the principal component.' }),
  ),
}).annotate({
  description:
    'Principal component infos, used only for eigen decomposition based models, e.g., PCA. Ordered by explained_variance in the descending order.',
})

export type PrincipalComponentInfo = Schema.Schema.Type<typeof PrincipalComponentInfoSchema>

export const IterationResultSchema = Schema.Struct({
  arimaResult: Schema.optionalKey(ArimaResultSchema.annotate({ description: 'Arima result.' })),
  clusterInfos: Schema.optionalKey(
    Schema.Array(ClusterInfoSchema).annotate({
      description: 'Information about top clusters for clustering models.',
    }),
  ),
  durationMs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time taken to run the iteration in milliseconds.' }),
  ),
  evalLoss: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Loss computed on the eval data at the end of iteration.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Index of the iteration, 0 based.',
    }),
  ),
  learnRate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Learn rate used for this iteration.' }),
  ),
  principalComponentInfos: Schema.optionalKey(
    Schema.Array(PrincipalComponentInfoSchema).annotate({
      description: 'The information of the principal components.',
    }),
  ),
  trainingLoss: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Loss computed on the training data at the end of iteration.',
    }),
  ),
}).annotate({ description: 'Information about a single iteration of the training run.' })

export type IterationResult = Schema.Schema.Type<typeof IterationResultSchema>

export const JobConfigurationTableCopySchema = Schema.Struct({
  createDisposition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
    }),
  ),
  destinationEncryptionConfiguration: Schema.optionalKey(
    EncryptionConfigurationSchema.annotate({
      description: 'Custom encryption configuration (e.g., Cloud KMS keys).',
    }),
  ),
  destinationExpirationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The time when the destination table expires. Expired tables will be deleted and their storage reclaimed.',
    }),
  ),
  destinationTable: Schema.optionalKey(
    TableReferenceSchema.annotate({ description: '[Required] The destination table.' }),
  ),
  operationType: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_TYPE_UNSPECIFIED',
      'COPY',
      'SNAPSHOT',
      'RESTORE',
      'CLONE',
    ]).annotate({ description: 'Optional. Supported operation types in table copy job.' }),
  ),
  sourceTable: Schema.optionalKey(
    TableReferenceSchema.annotate({ description: '[Pick one] Source table to copy.' }),
  ),
  sourceTables: Schema.optionalKey(
    Schema.Array(TableReferenceSchema).annotate({
      description: '[Pick one] Source tables to copy.',
    }),
  ),
  writeDisposition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the table data and uses the schema and table constraints from the source table. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_EMPTY. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
    }),
  ),
}).annotate({
  description:
    'JobConfigurationTableCopy configures a job that copies data from one table to another. For more information on copying tables, see [Copy a table](https://cloud.google.com/bigquery/docs/managing-tables#copy-table).',
})

export type JobConfigurationTableCopy = Schema.Schema.Type<typeof JobConfigurationTableCopySchema>

export const ModelExtractOptionsSchema = Schema.Struct({
  trialId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The 1-based ID of the trial to be exported from a hyperparameter tuning model. If not specified, the trial with id = [Model](/bigquery/docs/reference/rest/v2/models#resource:-model).defaultTrialId is exported. This field is ignored for models not trained with hyperparameter tuning.',
    }),
  ),
}).annotate({ description: 'Options related to model extraction.' })

export type ModelExtractOptions = Schema.Schema.Type<typeof ModelExtractOptionsSchema>

export const ModelReferenceSchema = Schema.Struct({
  datasetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the dataset containing this model.',
    }),
  ),
  modelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID of the model. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 1,024 characters.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the project containing this model.',
    }),
  ),
}).annotate({ description: 'Id path of a model.' })

export type ModelReference = Schema.Schema.Type<typeof ModelReferenceSchema>

export const JobConfigurationExtractSchema = Schema.Struct({
  compression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The compression type to use for exported files. Possible values include DEFLATE, GZIP, NONE, SNAPPY, and ZSTD. The default value is NONE. Not all compression formats are support for all file formats. DEFLATE is only supported for Avro. ZSTD is only supported for Parquet. Not applicable when extracting models.',
    }),
  ),
  destinationFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The exported file format. Possible values include CSV, NEWLINE_DELIMITED_JSON, PARQUET, or AVRO for tables and ML_TF_SAVED_MODEL or ML_XGBOOST_BOOSTER for models. The default value for tables is CSV. Tables with nested or repeated fields cannot be exported as CSV. The default value for models is ML_TF_SAVED_MODEL.',
    }),
  ),
  destinationUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Pick one] DEPRECATED: Use destinationUris instead, passing only one URI as necessary. The fully-qualified Google Cloud Storage URI where the extracted table should be written.',
    }),
  ),
  destinationUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '[Pick one] A list of fully-qualified Google Cloud Storage URIs where the extracted table should be written.',
    }),
  ),
  fieldDelimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. When extracting data in CSV format, this defines the delimiter to use between fields in the exported data. Default is ','. Not applicable when extracting models.",
    }),
  ),
  modelExtractOptions: Schema.optionalKey(
    ModelExtractOptionsSchema.annotate({
      description: 'Optional. Model extract options only applicable when extracting models.',
    }),
  ),
  printHeader: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Optional. Whether to print out a header row in the results. Default is true. Not applicable when extracting models.',
  }),
  sourceModel: Schema.optionalKey(
    ModelReferenceSchema.annotate({ description: 'A reference to the model being exported.' }),
  ),
  sourceTable: Schema.optionalKey(
    TableReferenceSchema.annotate({ description: 'A reference to the table being exported.' }),
  ),
  useAvroLogicalTypes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to use logical types when extracting to AVRO format. Not applicable when extracting models.',
    }),
  ),
}).annotate({
  description:
    'JobConfigurationExtract configures a job that exports data from a BigQuery table into Google Cloud Storage.',
})

export type JobConfigurationExtract = Schema.Schema.Type<typeof JobConfigurationExtractSchema>

export const RangePartitioningSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. [Experimental] The table is partitioned by this field. The field must be a top-level NULLABLE/REQUIRED field. The only supported type is INTEGER/INT64.',
    }),
  ),
  range: Schema.optionalKey(
    Schema.Struct({
      end: Schema.optionalKey(
        Schema.String.annotate({
          description: '[Experimental] The end of range partitioning, exclusive.',
        }),
      ),
      interval: Schema.optionalKey(
        Schema.String.annotate({ description: '[Experimental] The width of each interval.' }),
      ),
      start: Schema.optionalKey(
        Schema.String.annotate({
          description: '[Experimental] The start of range partitioning, inclusive.',
        }),
      ),
    }).annotate({ description: '[Experimental] Defines the ranges for range partitioning.' }),
  ),
})

export type RangePartitioning = Schema.Schema.Type<typeof RangePartitioningSchema>

export const TimePartitioningSchema = Schema.Struct({
  expirationMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Number of milliseconds for which to keep the storage for a partition. A wrapper is used here because 0 is an invalid value.',
    }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. If not set, the table is partitioned by pseudo column '_PARTITIONTIME'; if set, the table is partitioned by this field. The field must be a top-level TIMESTAMP or DATE field. Its mode must be NULLABLE or REQUIRED. A wrapper is used here because an empty string is an invalid value.",
    }),
  ),
  requirePartitionFilter: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified. This field is deprecated; please set the field with the same name on the table itself instead. This field needs a wrapper because we want to output the default value, false, if the user explicitly set it.',
    jsonSchemaDeprecated: true,
  }),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The supported types are DAY, HOUR, MONTH, and YEAR, which will generate one partition per day, hour, month, and year, respectively.',
    }),
  ),
})

export type TimePartitioning = Schema.Schema.Type<typeof TimePartitioningSchema>

export const JobConfigurationLoadSchema = Schema.Struct({
  allowJaggedRows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Accept rows that are missing trailing optional columns. The missing values are treated as nulls. If false, records with missing trailing columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. Only applicable to CSV, ignored for other formats.',
    }),
  ),
  allowQuotedNewlines: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if BigQuery should allow quoted data sections that contain newline characters in a CSV file. The default value is false.',
    }),
  ),
  autodetect: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates if we should automatically infer the options and schema for CSV and JSON sources.',
    }),
  ),
  clustering: Schema.optionalKey(
    ClusteringSchema.annotate({
      description: 'Clustering specification for the destination table.',
    }),
  ),
  connectionProperties: Schema.optionalKey(
    Schema.Array(ConnectionPropertySchema).annotate({
      description:
        "Optional. Connection properties which can modify the load job behavior. Currently, only the 'session_id' connection property is supported, and is used to resolve _SESSION appearing as the dataset id.",
    }),
  ),
  copyFilesOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. [Experimental] Configures the load job to only copy files to the destination BigLake managed table with an external storage_uri, without reading file content and writing them to new files. Copying files only is supported when: * source_uris are in the same external storage system as the destination table but they do not overlap with storage_uri of the destination table. * source_format is the same file format as the destination table. * destination_table is an existing BigLake managed table. Its schema does not have default value expression. It schema does not have type parameters other than precision and scale. * No options other than the above are specified.',
    }),
  ),
  createDisposition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
    }),
  ),
  createSession: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If this property is true, the job creates a new session using a randomly generated session_id. To continue using a created session with subsequent queries, pass the existing session identifier as a `ConnectionProperty` value. The session identifier is returned as part of the `SessionInfo` message within the query statistics. The new session's location will be set to `Job.JobReference.location` if it is present, otherwise it's set to the default location based on existing routing logic.",
    }),
  ),
  decimalTargetTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['DECIMAL_TARGET_TYPE_UNSPECIFIED', 'NUMERIC', 'BIGNUMERIC', 'STRING']),
    ).annotate({
      description:
        'Defines the list of possible SQL data types to which the source decimal values are converted. This list and the precision and the scale parameters of the decimal field determine the target type. In the order of NUMERIC, BIGNUMERIC, and STRING, a type is picked if it is in the specified list and if it supports the precision and the scale. STRING supports all precision and scale values. If none of the listed types supports the precision and the scale, the type supporting the widest range in the specified list is picked, and if a value exceeds the supported range when reading the data, an error will be thrown. Example: Suppose the value of this field is ["NUMERIC", "BIGNUMERIC"]. If (precision,scale) is: * (38,9) -> NUMERIC; * (39,9) -> BIGNUMERIC (NUMERIC cannot hold 30 integer digits); * (38,10) -> BIGNUMERIC (NUMERIC cannot hold 10 fractional digits); * (76,38) -> BIGNUMERIC; * (77,38) -> BIGNUMERIC (error if value exeeds supported range). This field cannot contain duplicate types. The order of the types in this field is ignored. For example, ["BIGNUMERIC", "NUMERIC"] is the same as ["NUMERIC", "BIGNUMERIC"] and NUMERIC always takes precedence over BIGNUMERIC. Defaults to ["NUMERIC", "STRING"] for ORC and ["NUMERIC"] for the other file formats.',
    }),
  ),
  destinationEncryptionConfiguration: Schema.optionalKey(
    EncryptionConfigurationSchema.annotate({
      description: 'Custom encryption configuration (e.g., Cloud KMS keys)',
    }),
  ),
  destinationTable: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description: '[Required] The destination table to load the data into.',
    }),
  ),
  destinationTableProperties: Schema.optionalKey(
    DestinationTablePropertiesSchema.annotate({
      description:
        'Optional. [Experimental] Properties with which to create the destination table if it is new.',
    }),
  ),
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The character encoding of the data. The supported values are UTF-8, ISO-8859-1, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8. BigQuery decodes the data after the raw, binary data has been split using the values of the `quote` and `fieldDelimiter` properties. If you don't specify an encoding, or if you specify a UTF-8 encoding when the CSV file is not UTF-8 encoded, BigQuery attempts to convert the data to UTF-8. Generally, your data loads successfully, but it may not match byte-for-byte what you expect. To avoid this, specify the correct encoding by using the `--encoding` flag. If BigQuery can't convert a character other than the ASCII `0` character, BigQuery converts the character to the standard Unicode replacement character: �.",
    }),
  ),
  fieldDelimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The separator character for fields in a CSV file. The separator is interpreted as a single byte. For files encoded in ISO-8859-1, any single character can be used as a separator. For files encoded in UTF-8, characters represented in decimal range 1-127 (U+0001-U+007F) can be used without any modification. UTF-8 characters encoded with multiple bytes (i.e. U+0080 and above) will have only the first byte used for separating fields. The remaining bytes will be treated as a part of the field. BigQuery also supports the escape sequence "\\t" (U+0009) to specify a tab separator. The default value is comma (",", U+002C).',
    }),
  ),
  fileSetSpecType: Schema.optionalKey(
    Schema.Literals([
      'FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH',
      'FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST',
    ]).annotate({
      description:
        'Optional. Specifies how source URIs are interpreted for constructing the file set to load. By default, source URIs are expanded against the underlying storage. You can also specify manifest files to control how the file set is constructed. This option is only applicable to object storage systems.',
    }),
  ),
  hivePartitioningOptions: Schema.optionalKey(
    HivePartitioningOptionsSchema.annotate({
      description:
        'Optional. When set, configures hive partitioning support. Not all storage formats support hive partitioning -- requesting hive partitioning on an unsupported format will lead to an error, as will providing an invalid specification.',
    }),
  ),
  ignoreUnknownValues: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Indicates if BigQuery should allow extra values that are not represented in the table schema. If true, the extra values are ignored. If false, records with extra columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. The sourceFormat property determines what BigQuery treats as an extra value: CSV: Trailing columns JSON: Named values that don't match any column names in the table schema Avro, Parquet, ORC: Fields in the file schema that don't exist in the table schema.",
    }),
  ),
  jsonExtension: Schema.optionalKey(
    Schema.Literals(['JSON_EXTENSION_UNSPECIFIED', 'GEOJSON']).annotate({
      description:
        'Optional. Load option to be used together with source_format newline-delimited JSON to indicate that a variant of JSON is being loaded. To load newline-delimited GeoJSON, specify GEOJSON (and source_format must be set to NEWLINE_DELIMITED_JSON).',
    }),
  ),
  maxBadRecords: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum number of bad records that BigQuery can ignore when running the job. If the number of bad records exceeds this value, an invalid error is returned in the job result. The default value is 0, which requires that all records are valid. This is only supported for CSV and NEWLINE_DELIMITED_JSON file formats.',
    }),
  ),
  nullMarker: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifies a string that represents a null value in a CSV file. For example, if you specify "\\N", BigQuery interprets "\\N" as a null value when loading a CSV file. The default value is the empty string. If you set this property to a custom value, BigQuery throws an error if an empty string is present for all data types except for STRING and BYTE. For STRING and BYTE columns, BigQuery interprets the empty string as an empty value.',
    }),
  ),
  parquetOptions: Schema.optionalKey(
    ParquetOptionsSchema.annotate({
      description: 'Optional. Additional properties to set if sourceFormat is set to PARQUET.',
    }),
  ),
  preserveAsciiControlCharacters: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. When sourceFormat is set to \"CSV\", this indicates whether the embedded ASCII control characters (the first 32 characters in the ASCII-table, from '\\x00' to '\\x1F') are preserved.",
    }),
  ),
  projectionFields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If sourceFormat is set to "DATASTORE_BACKUP", indicates which entity properties to load into BigQuery from a Cloud Datastore backup. Property names are case sensitive and must be top-level properties. If no properties are specified, BigQuery loads all properties. If any named property isn\'t found in the Cloud Datastore backup, an invalid error is returned in the job result.',
    }),
  ),
  quote: Schema.String.check(Schema.isPattern(/.?/))
    .pipe(Schema.withDecodingDefault(Effect.succeed('"')))
    .annotate({
      description:
        "Optional. The value that is used to quote data sections in a CSV file. BigQuery converts the string to ISO-8859-1 encoding, and then uses the first byte of the encoded string to split the data in its raw, binary state. The default value is a double-quote ('\"'). If your data does not contain quoted sections, set the property value to an empty string. If your data contains quoted newline characters, you must also set the allowQuotedNewlines property to true. To include the specific quote character within a quoted value, precede it with an additional matching quote character. For example, if you want to escape the default character ' \" ', use ' \"\" '. @default \"",
    }),
  rangePartitioning: Schema.optionalKey(
    RangePartitioningSchema.annotate({
      description:
        'Range partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
    }),
  ),
  referenceFileSchemaUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The user can provide a reference file with the reader schema. This file is only loaded if it is part of source URIs, but is not loaded otherwise. It is enabled for the following formats: AVRO, PARQUET, ORC.',
    }),
  ),
  schema: Schema.optionalKey(
    TableSchemaSchema.annotate({
      description:
        "Optional. The schema for the destination table. The schema can be omitted if the destination table already exists, or if you're loading data from Google Cloud Datastore.",
    }),
  ),
  schemaInline: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Deprecated] The inline schema. For CSV schemas, specify as "Field1:Type1[,Field2:Type2]*". For example, "foo:STRING, bar:INTEGER, baz:FLOAT".',
    }),
  ),
  schemaInlineFormat: Schema.optionalKey(
    Schema.String.annotate({
      description: '[Deprecated] The format of the schemaInline property.',
    }),
  ),
  schemaUpdateOptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Allows the schema of the destination table to be updated as a side effect of the load job if a schema is autodetected or supplied in the job configuration. Schema update options are supported in two cases: when writeDisposition is WRITE_APPEND; when writeDisposition is WRITE_TRUNCATE and the destination table is a partition of a table, specified by partition decorators. For normal tables, WRITE_TRUNCATE will always overwrite the schema. One or more of the following values are specified: * ALLOW_FIELD_ADDITION: allow adding a nullable field to the schema. * ALLOW_FIELD_RELAXATION: allow relaxing a required field in the original schema to nullable.',
    }),
  ),
  skipLeadingRows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The number of rows at the top of a CSV file that BigQuery will skip when loading the data. The default value is 0. This property is useful if you have header rows in the file that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
    }),
  ),
  sourceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The format of the data files. For CSV files, specify "CSV". For datastore backups, specify "DATASTORE_BACKUP". For newline-delimited JSON, specify "NEWLINE_DELIMITED_JSON". For Avro, specify "AVRO". For parquet, specify "PARQUET". For orc, specify "ORC". The default value is CSV.',
    }),
  ),
  sourceUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "[Required] The fully-qualified URIs that point to your data in Google Cloud. For Google Cloud Storage URIs: Each URI can contain one '*' wildcard character and it must come after the 'bucket' name. Size limits related to load jobs apply to external data sources. For Google Cloud Bigtable URIs: Exactly one URI can be specified and it has be a fully specified and valid HTTPS URL for a Google Cloud Bigtable table. For Google Cloud Datastore backups: Exactly one URI can be specified. Also, the '*' wildcard character is not allowed.",
    }),
  ),
  timePartitioning: Schema.optionalKey(
    TimePartitioningSchema.annotate({
      description:
        'Time-based partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
    }),
  ),
  useAvroLogicalTypes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If sourceFormat is set to "AVRO", indicates whether to interpret logical types as the corresponding BigQuery data type (for example, TIMESTAMP), instead of using the raw type (for example, INTEGER).',
    }),
  ),
  writeDisposition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the data, removes the constraints and uses the schema from the load job. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_APPEND. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
    }),
  ),
}).annotate({
  description:
    'JobConfigurationLoad contains the configuration properties for loading data into a destination table.',
})

export type JobConfigurationLoad = Schema.Schema.Type<typeof JobConfigurationLoadSchema>

type QueryParameterTypeType = {
  arrayType?: QueryParameterTypeType
  rangeElementType?: QueryParameterTypeType
  structTypes?: readonly { description?: string; name?: string; type?: QueryParameterTypeType }[]
  type?: string
}

export const QueryParameterTypeSchema: Schema.Codec<QueryParameterTypeType, unknown> =
  Schema.Struct({
    arrayType: Schema.optionalKey(
      Schema.suspend(() => QueryParameterTypeSchema).annotate({
        description: "Optional. The type of the array's elements, if this is an array.",
      }),
    ),
    rangeElementType: Schema.optionalKey(
      Schema.suspend(() => QueryParameterTypeSchema).annotate({
        description: 'Optional. The element type of the range, if this is a range.',
      }),
    ),
    structTypes: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. Human-oriented description of the field.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional. The name of this field.' }),
          ),
          type: Schema.optionalKey(
            Schema.suspend(() => QueryParameterTypeSchema).annotate({
              description: 'Required. The type of this field.',
            }),
          ),
        }).annotate({ description: 'The type of a struct parameter.' }),
      ).annotate({
        description:
          'Optional. The types of the fields of this struct, in order, if this is a struct.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. The top level type of this field.' }),
    ),
  }).annotate({ description: 'The type of a query parameter.' })

export type QueryParameterType = Schema.Schema.Type<typeof QueryParameterTypeSchema>

type QueryParameterValueType = {
  arrayValues?: readonly QueryParameterValueType[]
  rangeValue?: Schema.Schema.Type<typeof RangeValueSchema>
  structValues?: { [key: string]: QueryParameterValueType }
  value?: string
}

export const QueryParameterValueSchema: Schema.Codec<QueryParameterValueType, unknown> =
  Schema.Struct({
    arrayValues: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => QueryParameterValueSchema)).annotate({
        description: 'Optional. The array values, if this is an array type.',
      }),
    ),
    rangeValue: Schema.optionalKey(
      Schema.suspend(() => RangeValueSchema).annotate({
        description: 'Optional. The range value, if this is a range type.',
      }),
    ),
    structValues: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.suspend(() => QueryParameterValueSchema),
      ).annotate({ description: 'The struct field values.' }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional. The value of this value, if a simple scalar type.',
      }),
    ),
  }).annotate({ description: 'The value of a query parameter.' })

export type QueryParameterValue = Schema.Schema.Type<typeof QueryParameterValueSchema>

type RangeValueType = {
  end?: Schema.Schema.Type<typeof QueryParameterValueSchema>
  start?: Schema.Schema.Type<typeof QueryParameterValueSchema>
}

export const RangeValueSchema: Schema.Codec<RangeValueType, unknown> = Schema.Struct({
  end: Schema.optionalKey(
    Schema.suspend(() => QueryParameterValueSchema).annotate({
      description:
        'Optional. The end value of the range. A missing value represents an unbounded end.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.suspend(() => QueryParameterValueSchema).annotate({
      description:
        'Optional. The start value of the range. A missing value represents an unbounded start.',
    }),
  ),
}).annotate({ description: 'Represents the value of a range.' })

export type RangeValue = Schema.Schema.Type<typeof RangeValueSchema>

export const QueryParameterSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. If unset, this is a positional parameter. Otherwise, should be unique within a query.',
    }),
  ),
  parameterType: Schema.optionalKey(
    QueryParameterTypeSchema.annotate({ description: 'Required. The type of this parameter.' }),
  ),
  parameterValue: Schema.optionalKey(
    QueryParameterValueSchema.annotate({ description: 'Required. The value of this parameter.' }),
  ),
}).annotate({ description: 'A parameter given to a query.' })

export type QueryParameter = Schema.Schema.Type<typeof QueryParameterSchema>

export const ScriptOptionsSchema = Schema.Struct({
  keyResultStatement: Schema.optionalKey(
    Schema.Literals(['KEY_RESULT_STATEMENT_KIND_UNSPECIFIED', 'LAST', 'FIRST_SELECT']).annotate({
      description:
        'Determines which statement in the script represents the "key result", used to populate the schema and query results of the script job. Default is LAST.',
    }),
  ),
  statementByteBudget: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Limit on the number of bytes billed per statement. Exceeding this budget results in an error.',
    }),
  ),
  statementTimeoutMs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timeout period for each statement in a script.' }),
  ),
}).annotate({ description: 'Options related to script execution.' })

export type ScriptOptions = Schema.Schema.Type<typeof ScriptOptionsSchema>

export const SystemVariablesSchema = Schema.Struct({
  types: Schema.optionalKey(
    Schema.Record(Schema.String, StandardSqlDataTypeSchema).annotate({
      description: 'Output only. Data type for each system variable.',
      readOnly: true,
    }),
  ),
  values: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Output only. Value for each system variable.', readOnly: true }),
  ),
}).annotate({ description: 'System variables given to a query.' })

export type SystemVariables = Schema.Schema.Type<typeof SystemVariablesSchema>

export const UserDefinedFunctionResourceSchema = Schema.Struct({
  inlineCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Pick one] An inline resource that contains code for a user-defined function (UDF). Providing a inline code resource is equivalent to providing a URI for a file containing the same code.',
    }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Pick one] A code resource to load from a Google Cloud Storage URI (gs://bucket/path).',
    }),
  ),
}).annotate({
  description:
    ' This is used for defining User Defined Function (UDF) resources only when using legacy SQL. Users of GoogleSQL should leverage either DDL (e.g. CREATE [TEMPORARY] FUNCTION ... ) or the Routines API to define UDF resources. For additional information on migrating, see: https://cloud.google.com/bigquery/docs/reference/standard-sql/migrating-from-legacy-sql#differences_in_user-defined_javascript_functions',
})

export type UserDefinedFunctionResource = Schema.Schema.Type<
  typeof UserDefinedFunctionResourceSchema
>

export const JobConfigurationQuerySchema = Schema.Struct({
  allowLargeResults: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Optional. If true and query uses legacy SQL dialect, allows the query to produce arbitrarily large result tables at a slight cost in performance. Requires destinationTable to be set. For GoogleSQL queries, this flag is ignored and large results are always allowed. However, you must still set destinationTable when result size exceeds the allowed maximum response size.',
  }),
  clustering: Schema.optionalKey(
    ClusteringSchema.annotate({
      description: 'Clustering specification for the destination table.',
    }),
  ),
  connectionProperties: Schema.optionalKey(
    Schema.Array(ConnectionPropertySchema).annotate({
      description: 'Connection properties which can modify the query behavior.',
    }),
  ),
  continuous: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
    }),
  ),
  createDisposition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
    }),
  ),
  createSession: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If this property is true, the job creates a new session using a randomly generated session_id. To continue using a created session with subsequent queries, pass the existing session identifier as a `ConnectionProperty` value. The session identifier is returned as part of the `SessionInfo` message within the query statistics. The new session's location will be set to `Job.JobReference.location` if it is present, otherwise it's set to the default location based on existing routing logic.",
    }),
  ),
  defaultDataset: Schema.optionalKey(
    DatasetReferenceSchema.annotate({
      description:
        'Optional. Specifies the default dataset to use for unqualified table names in the query. This setting does not alter behavior of unqualified dataset names. Setting the system variable `@@dataset_id` achieves the same behavior. See https://cloud.google.com/bigquery/docs/reference/system-variables for more information on system variables.',
    }),
  ),
  destinationEncryptionConfiguration: Schema.optionalKey(
    EncryptionConfigurationSchema.annotate({
      description: 'Custom encryption configuration (e.g., Cloud KMS keys)',
    }),
  ),
  destinationTable: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description:
        'Optional. Describes the table where the query results should be stored. This property must be set for large results that exceed the maximum response size. For queries that produce anonymous (cached) results, this field will be populated by BigQuery.',
    }),
  ),
  flattenResults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Optional. If true and query uses legacy SQL dialect, flattens all nested and repeated fields in the query results. allowLargeResults must be true if this is set to false. For GoogleSQL queries, this flag is ignored and results are never flattened.',
  }),
  maximumBillingTier: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Optional. [Deprecated] Maximum billing tier allowed for this query. The billing tier controls the amount of compute resources allotted to the query, and multiplies the on-demand cost of the query accordingly. A query that runs within its allotted resources will succeed and indicate its billing tier in statistics.query.billingTier, but if the query exceeds its allotted resources, it will fail with billingTierLimitExceeded. WARNING: The billed byte amount can be multiplied by an amount up to this number! Most users should not need to alter this setting, and we recommend that you avoid introducing new uses of it.',
    }),
  maximumBytesBilled: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Limits the bytes billed for this job. Queries that will have bytes billed beyond this limit will fail (without incurring a charge). If unspecified, this will be set to your project default.',
    }),
  ),
  parameterMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
    }),
  ),
  preserveNulls: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '[Deprecated] This property is deprecated.' }),
  ),
  priority: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifies a priority for the query. Possible values include INTERACTIVE and BATCH. The default value is INTERACTIVE.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Required] SQL query text to execute. The useLegacySql field can be used to indicate whether the query uses legacy SQL or GoogleSQL.',
    }),
  ),
  queryParameters: Schema.optionalKey(
    Schema.Array(QueryParameterSchema).annotate({
      description: 'Query parameters for GoogleSQL queries.',
    }),
  ),
  rangePartitioning: Schema.optionalKey(
    RangePartitioningSchema.annotate({
      description:
        'Range partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
    }),
  ),
  schemaUpdateOptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Allows the schema of the destination table to be updated as a side effect of the query job. Schema update options are supported in two cases: when writeDisposition is WRITE_APPEND; when writeDisposition is WRITE_TRUNCATE and the destination table is a partition of a table, specified by partition decorators. For normal tables, WRITE_TRUNCATE will always overwrite the schema. One or more of the following values are specified: * ALLOW_FIELD_ADDITION: allow adding a nullable field to the schema. * ALLOW_FIELD_RELAXATION: allow relaxing a required field in the original schema to nullable.',
    }),
  ),
  scriptOptions: Schema.optionalKey(
    ScriptOptionsSchema.annotate({ description: 'Options controlling the execution of scripts.' }),
  ),
  systemVariables: Schema.optionalKey(
    SystemVariablesSchema.annotate({
      description:
        'Output only. System variables for GoogleSQL queries. A system variable is output if the variable is settable and its value differs from the system default. "@@" prefix is not included in the name of the System variables.',
      readOnly: true,
    }),
  ),
  tableDefinitions: Schema.optionalKey(
    Schema.Record(Schema.String, ExternalDataConfigurationSchema).annotate({
      description:
        'Optional. You can specify external table definitions, which operate as ephemeral tables that can be queried. These definitions are configured using a JSON map, where the string key represents the table identifier, and the value is the corresponding external data configuration object.',
    }),
  ),
  timePartitioning: Schema.optionalKey(
    TimePartitioningSchema.annotate({
      description:
        'Time-based partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
    }),
  ),
  useLegacySql: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      "Optional. Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
  }),
  useQueryCache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. Moreover, the query cache is only available when a query does not have a destination table specified. The default value is true.',
  }),
  userDefinedFunctionResources: Schema.optionalKey(
    Schema.Array(UserDefinedFunctionResourceSchema).annotate({
      description: 'Describes user-defined function resources used in the query.',
    }),
  ),
  writeDisposition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the data, removes the constraints, and uses the schema from the query result. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_EMPTY. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
    }),
  ),
}).annotate({ description: 'JobConfigurationQuery configures a BigQuery query job.' })

export type JobConfigurationQuery = Schema.Schema.Type<typeof JobConfigurationQuerySchema>

export const JobConfigurationSchema = Schema.Struct({
  copy: Schema.optionalKey(
    JobConfigurationTableCopySchema.annotate({ description: '[Pick one] Copies a table.' }),
  ),
  dryRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If set, don't actually run this job. A valid query will return a mostly empty response with some processing statistics, while an invalid query will return the same error it would if it wasn't a dry run. Behavior of non-query jobs is undefined.",
    }),
  ),
  extract: Schema.optionalKey(
    JobConfigurationExtractSchema.annotate({
      description: '[Pick one] Configures an extract job.',
    }),
  ),
  jobTimeoutMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Job timeout in milliseconds. If this time limit is exceeded, BigQuery might attempt to stop the job.',
    }),
  ),
  jobType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The type of the job. Can be QUERY, LOAD, EXTRACT, COPY or UNKNOWN.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The labels associated with this job. You can use these to organize and group your jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
    }),
  ),
  load: Schema.optionalKey(
    JobConfigurationLoadSchema.annotate({ description: '[Pick one] Configures a load job.' }),
  ),
  query: Schema.optionalKey(
    JobConfigurationQuerySchema.annotate({ description: '[Pick one] Configures a query job.' }),
  ),
})

export type JobConfiguration = Schema.Schema.Type<typeof JobConfigurationSchema>

export const JobCreationReasonSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'CODE_UNSPECIFIED',
      'REQUESTED',
      'LONG_RUNNING',
      'LARGE_RESULTS',
      'OTHER',
    ]).annotate({
      description: 'Output only. Specifies the high level reason why a Job was created.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Reason about why a Job was created from a [`jobs.query`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/query) method when used with `JOB_CREATION_OPTIONAL` Job creation mode. For [`jobs.insert`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/insert) method calls it will always be `REQUESTED`. This feature is not yet available. Jobs will always be created.',
})

export type JobCreationReason = Schema.Schema.Type<typeof JobCreationReasonSchema>

export const JobStatistics5Schema = Schema.Struct({
  copiedLogicalBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of logical bytes copied to the destination table.',
      readOnly: true,
    }),
  ),
  copiedRows: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of rows copied to the destination table.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Statistics for a copy job.' })

export type JobStatistics5 = Schema.Schema.Type<typeof JobStatistics5Schema>

export const QueryTimelineSampleSchema = Schema.Struct({
  activeUnits: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total number of active workers. This does not correspond directly to slot usage. This is the largest value observed since the last sample.',
    }),
  ),
  completedUnits: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total parallel units of work completed by this query.',
    }),
  ),
  elapsedMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Milliseconds elapsed since the start of query execution.',
    }),
  ),
  estimatedRunnableUnits: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Units of work that can be scheduled immediately. Providing additional slots for these units of work will accelerate the query, if no other query in the reservation needs additional slots.',
    }),
  ),
  pendingUnits: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total units of work remaining for the query. This number can be revised (increased or decreased) while the query is running.',
    }),
  ),
  totalSlotMs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cumulative slot-ms consumed by the query.' }),
  ),
}).annotate({ description: 'Summary of the state of query execution at a given time.' })

export type QueryTimelineSample = Schema.Schema.Type<typeof QueryTimelineSampleSchema>

export const JobStatistics4Schema = Schema.Struct({
  destinationUriFileCounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Output only. Number of files per destination URI or URI pattern specified in the extract configuration. These values will be in the same order as the URIs specified in the 'destinationUris' field.",
      readOnly: true,
    }),
  ),
  inputBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Number of user bytes extracted into the result. This is the byte count as computed by BigQuery for billing purposes and doesn't have any relationship with the number of actual result bytes extracted in the desired format.",
      readOnly: true,
    }),
  ),
  timeline: Schema.optionalKey(
    Schema.Array(QueryTimelineSampleSchema).annotate({
      description: 'Output only. Describes a timeline of job execution.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Statistics for an extract job.' })

export type JobStatistics4 = Schema.Schema.Type<typeof JobStatistics4Schema>

export const JobStatistics3Schema = Schema.Struct({
  badRecords: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of bad records encountered. Note that if the job has failed because of more bad records encountered than the maximum allowed in the load job configuration, then this number can be less than the total number of bad records present in the input data.',
      readOnly: true,
    }),
  ),
  inputFileBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of bytes of source data in a load job.',
      readOnly: true,
    }),
  ),
  inputFiles: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of source files in a load job.',
      readOnly: true,
    }),
  ),
  outputBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Size of the loaded data in bytes. Note that while a load job is in the running state, this value may change.',
      readOnly: true,
    }),
  ),
  outputRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Number of rows imported in a load job. Note that while an import job is in the running state, this value may change.',
      readOnly: true,
    }),
  ),
  timeline: Schema.optionalKey(
    Schema.Array(QueryTimelineSampleSchema).annotate({
      description: 'Output only. Describes a timeline of job execution.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Statistics for a load job.' })

export type JobStatistics3 = Schema.Schema.Type<typeof JobStatistics3Schema>

export const RowAccessPolicyReferenceSchema = Schema.Struct({
  datasetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the dataset containing this row access policy.',
    }),
  ),
  policyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID of the row access policy. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 256 characters.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the project containing this row access policy.',
    }),
  ),
  tableId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the table containing this row access policy.',
    }),
  ),
}).annotate({ description: 'Id path of a row access policy.' })

export type RowAccessPolicyReference = Schema.Schema.Type<typeof RowAccessPolicyReferenceSchema>

export const LoadQueryStatisticsSchema = Schema.Struct({
  badRecords: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of bad records encountered while processing a LOAD query. Note that if the job has failed because of more bad records encountered than the maximum allowed in the load job configuration, then this number can be less than the total number of bad records present in the input data.',
      readOnly: true,
    }),
  ),
  bytesTransferred: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. This field is deprecated. The number of bytes of source data copied over the network for a `LOAD` query. `transferred_bytes` has the canonical value for physical transferred bytes, which is used for BigQuery Omni billing.',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  inputFileBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of bytes of source data in a LOAD query.',
      readOnly: true,
    }),
  ),
  inputFiles: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of source files in a LOAD query.',
      readOnly: true,
    }),
  ),
  outputBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Size of the loaded data in bytes. Note that while a LOAD query is in the running state, this value may change.',
      readOnly: true,
    }),
  ),
  outputRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Number of rows imported in a LOAD query. Note that while a LOAD query is in the running state, this value may change.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Statistics for a LOAD query.' })

export type LoadQueryStatistics = Schema.Schema.Type<typeof LoadQueryStatisticsSchema>

export const MaterializedViewSchema = Schema.Struct({
  chosen: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the materialized view is chosen for the query. A materialized view can be chosen to rewrite multiple parts of the same query. If a materialized view is chosen to rewrite any part of the query, then this field is true, even if the materialized view was not chosen to rewrite others parts.',
    }),
  ),
  estimatedBytesSaved: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If present, specifies a best-effort estimation of the bytes saved by using the materialized view rather than its base tables.',
    }),
  ),
  rejectedReason: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'If present, specifies the reason why the materialized view was not chosen for the query.',
    }),
  ),
  tableReference: Schema.optionalKey(
    TableReferenceSchema.annotate({ description: 'The candidate materialized view.' }),
  ),
}).annotate({ description: 'A materialized view considered for a query job.' })

export type MaterializedView = Schema.Schema.Type<typeof MaterializedViewSchema>

export const MaterializedViewStatisticsSchema = Schema.Struct({
  materializedView: Schema.optionalKey(
    Schema.Array(MaterializedViewSchema).annotate({
      description:
        'Materialized views considered for the query job. Only certain materialized views are used. For a detailed list, see the child message. If many materialized views are considered, then the list might be incomplete.',
    }),
  ),
}).annotate({ description: 'Statistics of materialized views considered in a query job.' })

export type MaterializedViewStatistics = Schema.Schema.Type<typeof MaterializedViewStatisticsSchema>

export const TableMetadataCacheUsageSchema = Schema.Struct({
  explanation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Free form human-readable reason metadata caching was unused for the job.',
    }),
  ),
  tableReference: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description: 'Metadata caching eligible table referenced in the query.',
    }),
  ),
  tableType: Schema.optionalKey(
    Schema.String.annotate({
      description: '[Table type](/bigquery/docs/reference/rest/v2/tables#Table.FIELDS.type).',
    }),
  ),
  unusedReason: Schema.optionalKey(
    Schema.Literals([
      'UNUSED_REASON_UNSPECIFIED',
      'EXCEEDED_MAX_STALENESS',
      'METADATA_CACHING_NOT_ENABLED',
      'OTHER_REASON',
    ]).annotate({ description: 'Reason for not using metadata caching for the table.' }),
  ),
}).annotate({
  description:
    'Table level detail on the usage of metadata caching. Only set for Metadata caching eligible tables referenced in the query.',
})

export type TableMetadataCacheUsage = Schema.Schema.Type<typeof TableMetadataCacheUsageSchema>

export const MetadataCacheStatisticsSchema = Schema.Struct({
  tableMetadataCacheUsage: Schema.optionalKey(
    Schema.Array(TableMetadataCacheUsageSchema).annotate({
      description: 'Set for the Metadata caching eligible tables referenced in the query.',
    }),
  ),
}).annotate({ description: 'Statistics for metadata caching in BigLake tables.' })

export type MetadataCacheStatistics = Schema.Schema.Type<typeof MetadataCacheStatisticsSchema>

export const MlStatisticsSchema = Schema.Struct({
  hparamTrials: Schema.optionalKey(
    Schema.Array(HparamTuningTrialSchema).annotate({
      description:
        'Output only. Trials of a [hyperparameter tuning job](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) sorted by trial_id.',
      readOnly: true,
    }),
  ),
  iterationResults: Schema.optionalKey(
    Schema.Array(IterationResultSchema).annotate({
      description:
        'Results for all completed iterations. Empty for [hyperparameter tuning jobs](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview).',
    }),
  ),
  maxIterations: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Maximum number of iterations specified as max_iterations in the 'CREATE MODEL' query. The actual number of iterations may be less than this number due to early stop.",
      readOnly: true,
    }),
  ),
  modelType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Output only. The type of the model that is being trained.',
      readOnly: true,
    }),
  ),
  trainingType: Schema.optionalKey(
    Schema.Literals(['TRAINING_TYPE_UNSPECIFIED', 'SINGLE_TRAINING', 'HPARAM_TUNING']).annotate({
      description: 'Output only. Training type of the job.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Job statistics specific to a BigQuery ML training job.' })

export type MlStatistics = Schema.Schema.Type<typeof MlStatisticsSchema>

export const StagePerformanceChangeInsightSchema = Schema.Struct({
  inputDataChange: Schema.optionalKey(
    InputDataChangeSchema.annotate({
      description: 'Output only. Input data change insight of the query stage.',
      readOnly: true,
    }),
  ),
  stageId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The stage id that the insight mapped to.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Performance insights compared to the previous executions for a specific stage.',
})

export type StagePerformanceChangeInsight = Schema.Schema.Type<
  typeof StagePerformanceChangeInsightSchema
>

export const StagePerformanceStandaloneInsightSchema = Schema.Struct({
  biEngineReasons: Schema.optionalKey(
    Schema.Array(BiEngineReasonSchema).annotate({
      description:
        'Output only. If present, the stage had the following reasons for being disqualified from BI Engine execution.',
      readOnly: true,
    }),
  ),
  highCardinalityJoins: Schema.optionalKey(
    Schema.Array(HighCardinalityJoinSchema).annotate({
      description: 'Output only. High cardinality joins in the stage.',
      readOnly: true,
    }),
  ),
  insufficientShuffleQuota: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. True if the stage has insufficient shuffle quota.',
      readOnly: true,
    }),
  ),
  slotContention: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. True if the stage has a slot contention issue.',
      readOnly: true,
    }),
  ),
  stageId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The stage id that the insight mapped to.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Standalone performance insights for a specific stage.' })

export type StagePerformanceStandaloneInsight = Schema.Schema.Type<
  typeof StagePerformanceStandaloneInsightSchema
>

export const PerformanceInsightsSchema = Schema.Struct({
  avgPreviousExecutionMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Average execution ms of previous runs. Indicates the job ran slow compared to previous executions. To find previous executions, use INFORMATION_SCHEMA tables and filter jobs with same query hash.',
      readOnly: true,
    }),
  ),
  stagePerformanceChangeInsights: Schema.optionalKey(
    Schema.Array(StagePerformanceChangeInsightSchema).annotate({
      description:
        'Output only. Query stage performance insights compared to previous runs, for diagnosing performance regression.',
      readOnly: true,
    }),
  ),
  stagePerformanceStandaloneInsights: Schema.optionalKey(
    Schema.Array(StagePerformanceStandaloneInsightSchema).annotate({
      description:
        'Output only. Standalone query stage performance insights, for exploring potential improvements.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Performance insights for the job.' })

export type PerformanceInsights = Schema.Schema.Type<typeof PerformanceInsightsSchema>

export const QueryInfoSchema = Schema.Struct({
  optimizationDetails: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description: 'Output only. Information about query optimizations.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Query optimization information for a QUERY job.' })

export type QueryInfo = Schema.Schema.Type<typeof QueryInfoSchema>

export const SearchStatisticsSchema = Schema.Struct({
  indexUnusedReasons: Schema.optionalKey(
    Schema.Array(IndexUnusedReasonSchema).annotate({
      description:
        'When `indexUsageMode` is `UNUSED` or `PARTIALLY_USED`, this field explains why indexes were not used in all or part of the search query. If `indexUsageMode` is `FULLY_USED`, this field is not populated.',
    }),
  ),
  indexUsageMode: Schema.optionalKey(
    Schema.Literals([
      'INDEX_USAGE_MODE_UNSPECIFIED',
      'UNUSED',
      'PARTIALLY_USED',
      'FULLY_USED',
    ]).annotate({ description: 'Specifies the index usage mode for the query.' }),
  ),
}).annotate({ description: 'Statistics for a search query. Populated as part of JobStatistics2.' })

export type SearchStatistics = Schema.Schema.Type<typeof SearchStatisticsSchema>

export const SparkLoggingInfoSchema = Schema.Struct({
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Project ID where the Spark logs were written.',
      readOnly: true,
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Resource type used for logging.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Spark job logs can be filtered by these fields in Cloud Logging.' })

export type SparkLoggingInfo = Schema.Schema.Type<typeof SparkLoggingInfoSchema>

export const SparkStatisticsSchema = Schema.Struct({
  endpoints: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Output only. Endpoints returned from Dataproc. Key list: - history_server_endpoint: A link to Spark job UI.',
      readOnly: true,
    }),
  ),
  gcsStagingBucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The Google Cloud Storage bucket that is used as the default filesystem by the Spark application. This fields is only filled when the Spark procedure uses the INVOKER security mode. It is inferred from the system variable @@spark_proc_properties.staging_bucket if it is provided. Otherwise, BigQuery creates a default staging bucket for the job and returns the bucket name in this field. Example: * `gs://[bucket_name]`',
      readOnly: true,
    }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The Cloud KMS encryption key that is used to protect the resources created by the Spark job. If the Spark procedure uses DEFINER security mode, the Cloud KMS key is inferred from the Spark connection associated with the procedure if it is provided. Otherwise the key is inferred from the default key of the Spark connection's project if the CMEK organization policy is enforced. If the Spark procedure uses INVOKER security mode, the Cloud KMS encryption key is inferred from the system variable @@spark_proc_properties.kms_key_name if it is provided. Otherwise, the key is inferred fromt he default key of the BigQuery job's project if the CMEK organization policy is enforced. Example: * `projects/[kms_project_id]/locations/[region]/keyRings/[key_region]/cryptoKeys/[key]`",
      readOnly: true,
    }),
  ),
  loggingInfo: Schema.optionalKey(
    SparkLoggingInfoSchema.annotate({
      description: 'Output only. Logging info is used to generate a link to Cloud Logging.',
      readOnly: true,
    }),
  ),
  sparkJobId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Spark job ID if a Spark job is created successfully.',
      readOnly: true,
    }),
  ),
  sparkJobLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Location where the Spark job is executed. A location is selected by BigQueury for jobs configured to run in a multi-region.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Statistics for a BigSpark query. Populated as part of JobStatistics2' })

export type SparkStatistics = Schema.Schema.Type<typeof SparkStatisticsSchema>

export const VectorSearchStatisticsSchema = Schema.Struct({
  indexUnusedReasons: Schema.optionalKey(
    Schema.Array(IndexUnusedReasonSchema).annotate({
      description:
        'When `indexUsageMode` is `UNUSED` or `PARTIALLY_USED`, this field explains why indexes were not used in all or part of the vector search query. If `indexUsageMode` is `FULLY_USED`, this field is not populated.',
    }),
  ),
  indexUsageMode: Schema.optionalKey(
    Schema.Literals([
      'INDEX_USAGE_MODE_UNSPECIFIED',
      'UNUSED',
      'PARTIALLY_USED',
      'FULLY_USED',
    ]).annotate({ description: 'Specifies the index usage mode for the query.' }),
  ),
}).annotate({
  description: 'Statistics for a vector search query. Populated as part of JobStatistics2.',
})

export type VectorSearchStatistics = Schema.Schema.Type<typeof VectorSearchStatisticsSchema>

export const JobStatistics2Schema = Schema.Struct({
  biEngineStatistics: Schema.optionalKey(
    BiEngineStatisticsSchema.annotate({
      description: 'Output only. BI Engine specific Statistics.',
      readOnly: true,
    }),
  ),
  billingTier: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. Billing tier for the job. This is a BigQuery-specific concept which is not related to the Google Cloud notion of "free tier". The value here is a measure of the query\'s resource consumption relative to the amount of data scanned. For on-demand queries, the limit is 100, and all queries within this limit are billed at the standard on-demand rates. On-demand queries that exceed this limit will fail with a billingTierLimitExceeded error.',
      readOnly: true,
    }),
  ),
  cacheHit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the query result was fetched from the query cache.',
      readOnly: true,
    }),
  ),
  dclTargetDataset: Schema.optionalKey(
    DatasetReferenceSchema.annotate({
      description: 'Output only. Referenced dataset for DCL statement.',
      readOnly: true,
    }),
  ),
  dclTargetTable: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description: 'Output only. Referenced table for DCL statement.',
      readOnly: true,
    }),
  ),
  dclTargetView: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description: 'Output only. Referenced view for DCL statement.',
      readOnly: true,
    }),
  ),
  ddlAffectedRowAccessPolicyCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of row access policies affected by a DDL statement. Present only for DROP ALL ROW ACCESS POLICIES queries.',
      readOnly: true,
    }),
  ),
  ddlDestinationTable: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description:
        'Output only. The table after rename. Present only for ALTER TABLE RENAME TO query.',
      readOnly: true,
    }),
  ),
  ddlOperationPerformed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The DDL operation performed, possibly dependent on the pre-existence of the DDL target.',
      readOnly: true,
    }),
  ),
  ddlTargetDataset: Schema.optionalKey(
    DatasetReferenceSchema.annotate({
      description:
        'Output only. The DDL target dataset. Present only for CREATE/ALTER/DROP SCHEMA(dataset) queries.',
      readOnly: true,
    }),
  ),
  ddlTargetRoutine: Schema.optionalKey(
    RoutineReferenceSchema.annotate({
      description:
        'Output only. [Beta] The DDL target routine. Present only for CREATE/DROP FUNCTION/PROCEDURE queries.',
      readOnly: true,
    }),
  ),
  ddlTargetRowAccessPolicy: Schema.optionalKey(
    RowAccessPolicyReferenceSchema.annotate({
      description:
        'Output only. The DDL target row access policy. Present only for CREATE/DROP ROW ACCESS POLICY queries.',
      readOnly: true,
    }),
  ),
  ddlTargetTable: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description:
        'Output only. The DDL target table. Present only for CREATE/DROP TABLE/VIEW and DROP ALL ROW ACCESS POLICIES queries.',
      readOnly: true,
    }),
  ),
  dmlStats: Schema.optionalKey(
    DmlStatisticsSchema.annotate({
      description:
        'Output only. Detailed statistics for DML statements INSERT, UPDATE, DELETE, MERGE or TRUNCATE.',
      readOnly: true,
    }),
  ),
  estimatedBytesProcessed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The original estimate of bytes processed for the job.',
      readOnly: true,
    }),
  ),
  exportDataStatistics: Schema.optionalKey(
    ExportDataStatisticsSchema.annotate({
      description: 'Output only. Stats for EXPORT DATA statement.',
      readOnly: true,
    }),
  ),
  externalServiceCosts: Schema.optionalKey(
    Schema.Array(ExternalServiceCostSchema).annotate({
      description:
        'Output only. Job cost breakdown as bigquery internal cost and external service costs.',
      readOnly: true,
    }),
  ),
  loadQueryStatistics: Schema.optionalKey(
    LoadQueryStatisticsSchema.annotate({
      description: 'Output only. Statistics for a LOAD query.',
      readOnly: true,
    }),
  ),
  materializedViewStatistics: Schema.optionalKey(
    MaterializedViewStatisticsSchema.annotate({
      description: 'Output only. Statistics of materialized views of a query job.',
      readOnly: true,
    }),
  ),
  metadataCacheStatistics: Schema.optionalKey(
    MetadataCacheStatisticsSchema.annotate({
      description: 'Output only. Statistics of metadata cache usage in a query for BigLake tables.',
      readOnly: true,
    }),
  ),
  mlStatistics: Schema.optionalKey(
    MlStatisticsSchema.annotate({
      description: 'Output only. Statistics of a BigQuery ML training job.',
      readOnly: true,
    }),
  ),
  modelTraining: Schema.optionalKey(
    BigQueryModelTrainingSchema.annotate({ description: 'Deprecated.' }),
  ),
  modelTrainingCurrentIteration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Deprecated.' }),
  ),
  modelTrainingExpectedTotalIteration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated.' }),
  ),
  numDmlAffectedRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
      readOnly: true,
    }),
  ),
  performanceInsights: Schema.optionalKey(
    PerformanceInsightsSchema.annotate({
      description: 'Output only. Performance insights.',
      readOnly: true,
    }),
  ),
  queryInfo: Schema.optionalKey(
    QueryInfoSchema.annotate({
      description: 'Output only. Query optimization information for a QUERY job.',
      readOnly: true,
    }),
  ),
  queryPlan: Schema.optionalKey(
    Schema.Array(ExplainQueryStageSchema).annotate({
      description: 'Output only. Describes execution plan for the query.',
      readOnly: true,
    }),
  ),
  referencedRoutines: Schema.optionalKey(
    Schema.Array(RoutineReferenceSchema).annotate({
      description: 'Output only. Referenced routines for the job.',
      readOnly: true,
    }),
  ),
  referencedTables: Schema.optionalKey(
    Schema.Array(TableReferenceSchema).annotate({
      description:
        'Output only. Referenced tables for the job. Queries that reference more than 50 tables will not have a complete list.',
      readOnly: true,
    }),
  ),
  reservationUsage: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Reservation name or "unreserved" for on-demand resources usage.',
          }),
        ),
        slotMs: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Total slot milliseconds used by the reservation for a particular job.',
          }),
        ),
      }).annotate({ description: 'Job resource usage breakdown by reservation.' }),
    ).annotate({
      description:
        'Output only. Job resource usage breakdown by reservation. This field reported misleading information and will no longer be populated.',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  schema: Schema.optionalKey(
    TableSchemaSchema.annotate({
      description:
        'Output only. The schema of the results. Present only for successful dry run of non-legacy SQL queries.',
      readOnly: true,
    }),
  ),
  searchStatistics: Schema.optionalKey(
    SearchStatisticsSchema.annotate({
      description: 'Output only. Search query specific statistics.',
      readOnly: true,
    }),
  ),
  sparkStatistics: Schema.optionalKey(
    SparkStatisticsSchema.annotate({
      description: 'Output only. Statistics of a Spark procedure job.',
      readOnly: true,
    }),
  ),
  statementType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The type of query statement, if valid. Possible values: * `SELECT`: [`SELECT`](/bigquery/docs/reference/standard-sql/query-syntax#select_list) statement. * `ASSERT`: [`ASSERT`](/bigquery/docs/reference/standard-sql/debugging-statements#assert) statement. * `INSERT`: [`INSERT`](/bigquery/docs/reference/standard-sql/dml-syntax#insert_statement) statement. * `UPDATE`: [`UPDATE`](/bigquery/docs/reference/standard-sql/query-syntax#update_statement) statement. * `DELETE`: [`DELETE`](/bigquery/docs/reference/standard-sql/data-manipulation-language) statement. * `MERGE`: [`MERGE`](/bigquery/docs/reference/standard-sql/data-manipulation-language) statement. * `CREATE_TABLE`: [`CREATE TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_table_statement) statement, without `AS SELECT`. * `CREATE_TABLE_AS_SELECT`: [`CREATE TABLE AS SELECT`](/bigquery/docs/reference/standard-sql/data-definition-language#query_statement) statement. * `CREATE_VIEW`: [`CREATE VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#create_view_statement) statement. * `CREATE_MODEL`: [`CREATE MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-create#create_model_statement) statement. * `CREATE_MATERIALIZED_VIEW`: [`CREATE MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#create_materialized_view_statement) statement. * `CREATE_FUNCTION`: [`CREATE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#create_function_statement) statement. * `CREATE_TABLE_FUNCTION`: [`CREATE TABLE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#create_table_function_statement) statement. * `CREATE_PROCEDURE`: [`CREATE PROCEDURE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_procedure) statement. * `CREATE_ROW_ACCESS_POLICY`: [`CREATE ROW ACCESS POLICY`](/bigquery/docs/reference/standard-sql/data-definition-language#create_row_access_policy_statement) statement. * `CREATE_SCHEMA`: [`CREATE SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#create_schema_statement) statement. * `CREATE_SNAPSHOT_TABLE`: [`CREATE SNAPSHOT TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_snapshot_table_statement) statement. * `CREATE_SEARCH_INDEX`: [`CREATE SEARCH INDEX`](/bigquery/docs/reference/standard-sql/data-definition-language#create_search_index_statement) statement. * `DROP_TABLE`: [`DROP TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_table_statement) statement. * `DROP_EXTERNAL_TABLE`: [`DROP EXTERNAL TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_external_table_statement) statement. * `DROP_VIEW`: [`DROP VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_view_statement) statement. * `DROP_MODEL`: [`DROP MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-drop-model) statement. * `DROP_MATERIALIZED_VIEW`: [`DROP MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_materialized_view_statement) statement. * `DROP_FUNCTION` : [`DROP FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_function_statement) statement. * `DROP_TABLE_FUNCTION` : [`DROP TABLE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_table_function) statement. * `DROP_PROCEDURE`: [`DROP PROCEDURE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_procedure_statement) statement. * `DROP_SEARCH_INDEX`: [`DROP SEARCH INDEX`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_search_index) statement. * `DROP_SCHEMA`: [`DROP SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_schema_statement) statement. * `DROP_SNAPSHOT_TABLE`: [`DROP SNAPSHOT TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_snapshot_table_statement) statement. * `DROP_ROW_ACCESS_POLICY`: [`DROP [ALL] ROW ACCESS POLICY|POLICIES`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_row_access_policy_statement) statement. * `ALTER_TABLE`: [`ALTER TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_table_set_options_statement) statement. * `ALTER_VIEW`: [`ALTER VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_view_set_options_statement) statement. * `ALTER_MATERIALIZED_VIEW`: [`ALTER MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_materialized_view_set_options_statement) statement. * `ALTER_SCHEMA`: [`ALTER SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#aalter_schema_set_options_statement) statement. * `SCRIPT`: [`SCRIPT`](/bigquery/docs/reference/standard-sql/procedural-language). * `TRUNCATE_TABLE`: [`TRUNCATE TABLE`](/bigquery/docs/reference/standard-sql/dml-syntax#truncate_table_statement) statement. * `CREATE_EXTERNAL_TABLE`: [`CREATE EXTERNAL TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_external_table_statement) statement. * `EXPORT_DATA`: [`EXPORT DATA`](/bigquery/docs/reference/standard-sql/other-statements#export_data_statement) statement. * `EXPORT_MODEL`: [`EXPORT MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-export-model) statement. * `LOAD_DATA`: [`LOAD DATA`](/bigquery/docs/reference/standard-sql/other-statements#load_data_statement) statement. * `CALL`: [`CALL`](/bigquery/docs/reference/standard-sql/procedural-language#call) statement.',
      readOnly: true,
    }),
  ),
  timeline: Schema.optionalKey(
    Schema.Array(QueryTimelineSampleSchema).annotate({
      description: 'Output only. Describes a timeline of job execution.',
      readOnly: true,
    }),
  ),
  totalBytesBilled: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If the project is configured to use on-demand pricing, then this field contains the total bytes billed for the job. If the project is configured to use flat-rate pricing, then you are not billed for bytes and this field is informational only.',
      readOnly: true,
    }),
  ),
  totalBytesProcessed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Total bytes processed for the job.',
      readOnly: true,
    }),
  ),
  totalBytesProcessedAccuracy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. For dry-run jobs, totalBytesProcessed is an estimate and this field specifies the accuracy of the estimate. Possible values can be: UNKNOWN: accuracy of the estimate is unknown. PRECISE: estimate is precise. LOWER_BOUND: estimate is lower bound of what the query would cost. UPPER_BOUND: estimate is upper bound of what the query would cost.',
      readOnly: true,
    }),
  ),
  totalPartitionsProcessed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Total number of partitions processed from all partitioned tables referenced in the job.',
      readOnly: true,
    }),
  ),
  totalSlotMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Slot-milliseconds for the job.',
      readOnly: true,
    }),
  ),
  transferredBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Total bytes transferred for cross-cloud queries such as Cross Cloud Transfer and CREATE TABLE AS SELECT (CTAS).',
      readOnly: true,
    }),
  ),
  undeclaredQueryParameters: Schema.optionalKey(
    Schema.Array(QueryParameterSchema).annotate({
      description:
        'Output only. GoogleSQL only: list of undeclared query parameters detected during a dry run validation.',
      readOnly: true,
    }),
  ),
  vectorSearchStatistics: Schema.optionalKey(
    VectorSearchStatisticsSchema.annotate({
      description: 'Output only. Vector Search query specific statistics.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Statistics for a query job.' })

export type JobStatistics2 = Schema.Schema.Type<typeof JobStatistics2Schema>

export const RowLevelSecurityStatisticsSchema = Schema.Struct({
  rowLevelSecurityApplied: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether any accessed data was protected by row access policies.',
    }),
  ),
}).annotate({ description: 'Statistics for row-level security.' })

export type RowLevelSecurityStatistics = Schema.Schema.Type<typeof RowLevelSecurityStatisticsSchema>

export const ScriptStackFrameSchema = Schema.Struct({
  endColumn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. One-based end column.',
      readOnly: true,
    }),
  ),
  endLine: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. One-based end line.',
      readOnly: true,
    }),
  ),
  procedureId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the active procedure, empty if in a top-level script.',
      readOnly: true,
    }),
  ),
  startColumn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. One-based start column.',
      readOnly: true,
    }),
  ),
  startLine: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. One-based start line.',
      readOnly: true,
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Text of the current statement/expression.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents the location of the statement/expression being evaluated. Line and column numbers are defined as follows: - Line and column numbers start with one. That is, line 1 column 1 denotes the start of the script. - When inside a stored procedure, all line/column numbers are relative to the procedure body, not the script in which the procedure was defined. - Start/end positions exclude leading/trailing comments and whitespace. The end position always ends with a ";", when present. - Multi-byte Unicode characters are treated as just one column. - If the original script (or procedure definition) contains TAB characters, a tab "snaps" the indentation forward to the nearest multiple of 8 characters, plus 1. For example, a TAB on column 1, 2, 3, 4, 5, 6 , or 8 will advance the next character to column 9. A TAB on column 9, 10, 11, 12, 13, 14, 15, or 16 will advance the next character to column 17.',
})

export type ScriptStackFrame = Schema.Schema.Type<typeof ScriptStackFrameSchema>

export const ScriptStatisticsSchema = Schema.Struct({
  evaluationKind: Schema.optionalKey(
    Schema.Literals(['EVALUATION_KIND_UNSPECIFIED', 'STATEMENT', 'EXPRESSION']).annotate({
      description: 'Whether this child job was a statement or expression.',
    }),
  ),
  stackFrames: Schema.optionalKey(
    Schema.Array(ScriptStackFrameSchema).annotate({
      description:
        'Stack trace showing the line/column/procedure name of each frame on the stack at the point where the current evaluation happened. The leaf frame is first, the primary script is last. Never empty.',
    }),
  ),
}).annotate({ description: 'Job statistics specific to the child job of a script.' })

export type ScriptStatistics = Schema.Schema.Type<typeof ScriptStatisticsSchema>

export const SessionInfoSchema = Schema.Struct({
  sessionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The id of the session.', readOnly: true }),
  ),
}).annotate({ description: '[Preview] Information related to sessions.' })

export type SessionInfo = Schema.Schema.Type<typeof SessionInfoSchema>

export const TransactionInfoSchema = Schema.Struct({
  transactionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. [Alpha] Id of the transaction.',
      readOnly: true,
    }),
  ),
}).annotate({ description: '[Alpha] Information of a multi-statement transaction.' })

export type TransactionInfo = Schema.Schema.Type<typeof TransactionInfoSchema>

export const JobStatisticsSchema = Schema.Struct({
  completionRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Output only. [TrustedTester] Job progress (0.0 -> 1.0) for LOAD and EXTRACT jobs.',
      readOnly: true,
    }),
  ),
  copy: Schema.optionalKey(
    JobStatistics5Schema.annotate({
      description: 'Output only. Statistics for a copy job.',
      readOnly: true,
    }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Creation time of this job, in milliseconds since the epoch. This field will be present on all jobs.',
      readOnly: true,
    }),
  ),
  dataMaskingStatistics: Schema.optionalKey(
    DataMaskingStatisticsSchema.annotate({
      description:
        'Output only. Statistics for data-masking. Present only for query and extract jobs.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. End time of this job, in milliseconds since the epoch. This field will be present whenever a job is in the DONE state.',
      readOnly: true,
    }),
  ),
  extract: Schema.optionalKey(
    JobStatistics4Schema.annotate({
      description: 'Output only. Statistics for an extract job.',
      readOnly: true,
    }),
  ),
  finalExecutionDurationMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The duration in milliseconds of the execution of the final attempt of this job, as BigQuery may internally re-attempt to execute the job.',
      readOnly: true,
    }),
  ),
  load: Schema.optionalKey(
    JobStatistics3Schema.annotate({
      description: 'Output only. Statistics for a load job.',
      readOnly: true,
    }),
  ),
  numChildJobs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of child jobs executed.',
      readOnly: true,
    }),
  ),
  parentJobId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. If this is a child job, specifies the job ID of the parent.',
      readOnly: true,
    }),
  ),
  query: Schema.optionalKey(
    JobStatistics2Schema.annotate({
      description: 'Output only. Statistics for a query job.',
      readOnly: true,
    }),
  ),
  quotaDeferments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Output only. Quotas which delayed this job's start time.",
      readOnly: true,
    }),
  ),
  reservationUsage: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Reservation name or "unreserved" for on-demand resources usage.',
          }),
        ),
        slotMs: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Total slot milliseconds used by the reservation for a particular job.',
          }),
        ),
      }).annotate({ description: 'Job resource usage breakdown by reservation.' }),
    ).annotate({
      description:
        'Output only. Job resource usage breakdown by reservation. This field reported misleading information and will no longer be populated.',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  reservation_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Name of the primary reservation assigned to this job. Note that this could be different than reservations reported in the reservation usage field if parent reservations were used to execute this job.',
      readOnly: true,
    }),
  ),
  rowLevelSecurityStatistics: Schema.optionalKey(
    RowLevelSecurityStatisticsSchema.annotate({
      description:
        'Output only. Statistics for row-level security. Present only for query and extract jobs.',
      readOnly: true,
    }),
  ),
  scriptStatistics: Schema.optionalKey(
    ScriptStatisticsSchema.annotate({
      description:
        'Output only. If this a child job of a script, specifies information about the context of this job within the script.',
      readOnly: true,
    }),
  ),
  sessionInfo: Schema.optionalKey(
    SessionInfoSchema.annotate({
      description: 'Output only. Information of the session if this job is part of one.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Start time of this job, in milliseconds since the epoch. This field will be present when the job transitions from the PENDING state to either RUNNING or DONE.',
      readOnly: true,
    }),
  ),
  totalBytesProcessed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Total bytes processed for the job.',
      readOnly: true,
    }),
  ),
  totalSlotMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Slot-milliseconds for the job.',
      readOnly: true,
    }),
  ),
  transactionInfo: Schema.optionalKey(
    TransactionInfoSchema.annotate({
      description:
        'Output only. [Alpha] Information of the multi-statement transaction if this job is part of one. This property is only expected on a child job or a job that is in a session. A script parent job is not part of the transaction started in the script.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Statistics for a single job execution.' })

export type JobStatistics = Schema.Schema.Type<typeof JobStatisticsSchema>

export const JobStatusSchema = Schema.Struct({
  errorResult: Schema.optionalKey(
    ErrorProtoSchema.annotate({
      description:
        'Output only. Final error result of the job. If present, indicates that the job has completed and was unsuccessful.',
      readOnly: true,
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorProtoSchema).annotate({
      description:
        'Output only. The first errors encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has not completed or was unsuccessful.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Running state of the job. Valid states include 'PENDING', 'RUNNING', and 'DONE'.",
      readOnly: true,
    }),
  ),
})

export type JobStatus = Schema.Schema.Type<typeof JobStatusSchema>

export const JobSchema = Schema.Struct({
  configuration: Schema.optionalKey(
    JobConfigurationSchema.annotate({ description: 'Required. Describes the job configuration.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A hash of this resource.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Opaque ID field of the job.',
      readOnly: true,
    }),
  ),
  jobCreationReason: Schema.optionalKey(
    JobCreationReasonSchema.annotate({
      description:
        'Output only. If set, it provides the reason why a Job was created. If not set, it should be treated as the default: REQUESTED. This feature is not yet available. Jobs will always be created.',
      readOnly: true,
    }),
  ),
  jobReference: Schema.optionalKey(
    JobReferenceSchema.annotate({
      description: 'Optional. Reference describing the unique-per-user name of the job.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('bigquery#job'))).annotate({
    description: 'Output only. The type of the resource.',
    readOnly: true,
  }),
  principal_subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. [Full-projection-only] String representation of identity of requesting party. Populated for both first- and third-party identities. Only present for APIs that support third-party identities.',
      readOnly: true,
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A URL that can be used to access the resource again.',
      readOnly: true,
    }),
  ),
  statistics: Schema.optionalKey(
    JobStatisticsSchema.annotate({
      description:
        'Output only. Information about the job, including starting time and ending time of the job.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    JobStatusSchema.annotate({
      description:
        'Output only. The status of this job. Examine this value when polling an asynchronous job to see if the job is complete.',
      readOnly: true,
    }),
  ),
  user_email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Email address of the user who ran the job.',
      readOnly: true,
    }),
  ),
})

export type Job = Schema.Schema.Type<typeof JobSchema>

export const JobCancelResponseSchema = Schema.Struct({
  job: Schema.optionalKey(JobSchema.annotate({ description: 'The final state of the job.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('bigquery#jobCancelResponse')),
  ).annotate({ description: 'The resource type of the response.' }),
}).annotate({ description: 'Describes format of a jobs cancellation response.' })

export type JobCancelResponse = Schema.Schema.Type<typeof JobCancelResponseSchema>

export const JobListSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'A hash of this page of results.' }),
  ),
  jobs: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        configuration: Schema.optionalKey(
          JobConfigurationSchema.annotate({
            description: 'Required. Describes the job configuration.',
          }),
        ),
        errorResult: Schema.optionalKey(
          ErrorProtoSchema.annotate({
            description: 'A result object that will be present only if the job has failed.',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique opaque ID of the job.' }),
        ),
        jobReference: Schema.optionalKey(
          JobReferenceSchema.annotate({ description: 'Unique opaque ID of the job.' }),
        ),
        kind: Schema.optionalKey(Schema.String.annotate({ description: 'The resource type.' })),
        principal_subject: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '[Full-projection-only] String representation of identity of requesting party. Populated for both first- and third-party identities. Only present for APIs that support third-party identities.',
          }),
        ),
        state: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Running state of the job. When the state is DONE, errorResult can be checked to determine whether the job succeeded or failed.',
          }),
        ),
        statistics: Schema.optionalKey(
          JobStatisticsSchema.annotate({
            description:
              'Output only. Information about the job, including starting time and ending time of the job.',
            readOnly: true,
          }),
        ),
        status: Schema.optionalKey(
          JobStatusSchema.annotate({
            description: '[Full-projection-only] Describes the status of this job.',
          }),
        ),
        user_email: Schema.optionalKey(
          Schema.String.annotate({
            description: '[Full-projection-only] Email address of the user who ran the job.',
          }),
        ),
      }).annotate({
        description:
          'ListFormatJob is a partial projection of job information returned as part of a jobs.list response.',
      }),
    ).annotate({ description: 'List of jobs that were requested.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('bigquery#jobList'))).annotate(
    { description: 'The resource type of the response.' },
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to request the next page of results.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of skipped locations that were unreachable. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations. Example: "europe-west5"',
    }),
  ),
}).annotate({ description: 'JobList is the response format for a jobs.list call.' })

export type JobList = Schema.Schema.Type<typeof JobListSchema>

export const JsonValueSchema = Schema.Unknown

export type JsonValue = Schema.Schema.Type<typeof JsonValueSchema>

export const JsonObjectSchema = Schema.Record(Schema.String, JsonValueSchema).annotate({
  description: 'Represents a single JSON object.',
})

export type JsonObject = Schema.Schema.Type<typeof JsonObjectSchema>

export const RemoteModelInfoSchema = Schema.Struct({
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Fully qualified name of the user-provided connection object of the remote model. Format: ```"projects/{project_id}/locations/{location_id}/connections/{connection_id}"```',
      readOnly: true,
    }),
  ),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The endpoint for remote model.',
      readOnly: true,
    }),
  ),
  maxBatchingRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Max number of rows in each batch sent to the remote service. If unset, the number of rows in each batch is set dynamically.',
      readOnly: true,
    }),
  ),
  remoteModelVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The model version for LLM.',
      readOnly: true,
    }),
  ),
  remoteServiceType: Schema.optionalKey(
    Schema.Literals([
      'REMOTE_SERVICE_TYPE_UNSPECIFIED',
      'CLOUD_AI_TRANSLATE_V3',
      'CLOUD_AI_VISION_V1',
      'CLOUD_AI_NATURAL_LANGUAGE_V1',
      'CLOUD_AI_SPEECH_TO_TEXT_V2',
    ]).annotate({
      description: 'Output only. The remote service type for remote model.',
      readOnly: true,
    }),
  ),
  speechRecognizer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the speech recognizer to use for speech recognition. The expected format is `projects/{project}/locations/{location}/recognizers/{recognizer}`. Customers can specify this field at model creation. If not specified, a default recognizer `projects/{model project}/locations/global/recognizers/_` will be used. See more details at [recognizers](https://cloud.google.com/speech-to-text/v2/docs/reference/rest/v2/projects.locations.recognizers)',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Remote Model Info' })

export type RemoteModelInfo = Schema.Schema.Type<typeof RemoteModelInfoSchema>

export const TrainingRunSchema = Schema.Struct({
  classLevelGlobalExplanations: Schema.optionalKey(
    Schema.Array(GlobalExplanationSchema).annotate({
      description:
        'Output only. Global explanation contains the explanation of top features on the class level. Applies to classification models only.',
      readOnly: true,
    }),
  ),
  dataSplitResult: Schema.optionalKey(
    DataSplitResultSchema.annotate({
      description:
        'Output only. Data split result of the training run. Only set when the input data is actually split.',
      readOnly: true,
    }),
  ),
  evaluationMetrics: Schema.optionalKey(
    EvaluationMetricsSchema.annotate({
      description:
        'Output only. The evaluation metrics over training/eval data that were computed at the end of training.',
      readOnly: true,
    }),
  ),
  modelLevelGlobalExplanation: Schema.optionalKey(
    GlobalExplanationSchema.annotate({
      description:
        'Output only. Global explanation contains the explanation of top features on the model level. Applies to both regression and classification models.',
      readOnly: true,
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(IterationResultSchema).annotate({
      description: 'Output only. Output of each iteration run, results.size() <= max_iterations.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The start time of this training run.',
      readOnly: true,
    }),
  ),
  trainingOptions: Schema.optionalKey(
    TrainingOptionsSchema.annotate({
      description:
        'Output only. Options that were used for this training run, includes user specified and default options that were used.',
      readOnly: true,
    }),
  ),
  trainingStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The start time of this training run, in milliseconds since epoch.',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  vertexAiModelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The model id in the [Vertex AI Model Registry](https://cloud.google.com/vertex-ai/docs/model-registry/introduction) for this training run.',
    }),
  ),
  vertexAiModelVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The model version in the [Vertex AI Model Registry](https://cloud.google.com/vertex-ai/docs/model-registry/introduction) for this training run.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information about a single training query run for the model.' })

export type TrainingRun = Schema.Schema.Type<typeof TrainingRunSchema>

export const TransformColumnSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Name of the column.', readOnly: true }),
  ),
  transformSql: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The SQL expression used in the column transform.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    StandardSqlDataTypeSchema.annotate({
      description: 'Output only. Data type of the column after the transform.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information about a single transform column.' })

export type TransformColumn = Schema.Schema.Type<typeof TransformColumnSchema>

export const ModelSchema = Schema.Struct({
  bestTrialId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The best trial_id across all training runs.',
      jsonSchemaDeprecated: true,
    }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when this model was created, in millisecs since the epoch.',
      readOnly: true,
    }),
  ),
  defaultTrialId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The default trial_id to use in TVFs when the trial_id is not passed in. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the best trial ID. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the smallest trial ID among all Pareto optimal trials.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A user-friendly description of this model.' }),
  ),
  encryptionConfiguration: Schema.optionalKey(
    EncryptionConfigurationSchema.annotate({
      description:
        'Custom encryption configuration (e.g., Cloud KMS keys). This shows the encryption configuration of the model data while stored in BigQuery storage. This field can be used with PatchModel to update encryption key for an already encrypted model.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A hash of this resource.',
      readOnly: true,
    }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The time when this model expires, in milliseconds since the epoch. If not present, the model will persist indefinitely. Expired models will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created models.',
    }),
  ),
  featureColumns: Schema.optionalKey(
    Schema.Array(StandardSqlFieldSchema).annotate({
      description:
        'Output only. Input feature columns for the model inference. If the model is trained with TRANSFORM clause, these are the input of the TRANSFORM clause.',
      readOnly: true,
    }),
  ),
  friendlyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A descriptive name for this model.' }),
  ),
  hparamSearchSpaces: Schema.optionalKey(
    HparamSearchSpacesSchema.annotate({
      description: 'Output only. All hyperparameter search spaces in this model.',
      readOnly: true,
    }),
  ),
  hparamTrials: Schema.optionalKey(
    Schema.Array(HparamTuningTrialSchema).annotate({
      description:
        'Output only. Trials of a [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) model sorted by trial_id.',
      readOnly: true,
    }),
  ),
  labelColumns: Schema.optionalKey(
    Schema.Array(StandardSqlFieldSchema).annotate({
      description:
        'Output only. Label columns that were used to train this model. The output of the model will have a "predicted_" prefix to these columns.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The labels associated with this model. You can use these to organize and group your models. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when this model was last modified, in millisecs since the epoch.',
      readOnly: true,
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The geographic location where the model resides. This value is inherited from the dataset.',
      readOnly: true,
    }),
  ),
  modelReference: Schema.optionalKey(
    ModelReferenceSchema.annotate({ description: 'Required. Unique identifier for this model.' }),
  ),
  modelType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Output only. Type of the model resource.', readOnly: true }),
  ),
  optimalTrialIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it only contains the best trial. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it contains all Pareto optimal trials sorted by trial_id.',
      readOnly: true,
    }),
  ),
  remoteModelInfo: Schema.optionalKey(
    RemoteModelInfoSchema.annotate({
      description: 'Output only. Remote model info',
      readOnly: true,
    }),
  ),
  trainingRuns: Schema.optionalKey(
    Schema.Array(TrainingRunSchema).annotate({
      description: 'Information for all training runs in increasing order of start_time.',
    }),
  ),
  transformColumns: Schema.optionalKey(
    Schema.Array(TransformColumnSchema).annotate({
      description:
        'Output only. This field will be populated if a TRANSFORM clause was used to train a model. TRANSFORM clause (if used) takes feature_columns as input and outputs transform_columns. transform_columns then are used to train the model.',
      readOnly: true,
    }),
  ),
})

export type Model = Schema.Schema.Type<typeof ModelSchema>

export const ListModelsResponseSchema = Schema.Struct({
  models: Schema.optionalKey(
    Schema.Array(ModelSchema).annotate({
      description:
        'Models in the requested dataset. Only the following fields are populated: model_reference, model_type, creation_time, last_modified_time and labels.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to request the next page of results.' }),
  ),
}).annotate({ description: 'Response format for a single page when listing BigQuery ML models.' })

export type ListModelsResponse = Schema.Schema.Type<typeof ListModelsResponseSchema>

export const RemoteFunctionOptionsSchema = Schema.Struct({
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fully qualified name of the user-provided connection object which holds the authentication information to send requests to the remote service. Format: ```"projects/{projectId}/locations/{locationId}/connections/{connectionId}"```',
    }),
  ),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Endpoint of the user-provided remote service, e.g. ```https://us-east1-my_gcf_project.cloudfunctions.net/remote_add```',
    }),
  ),
  maxBatchingRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Max number of rows in each batch sent to the remote service. If absent or if 0, BigQuery dynamically decides the number of rows in a batch.',
    }),
  ),
  userDefinedContext: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User-defined context as a set of key/value pairs, which will be sent as function invocation context together with batched arguments in the requests to the remote service. The total number of bytes of keys and values must be less than 8KB.',
    }),
  ),
}).annotate({ description: 'Options for a remote user-defined function.' })

export type RemoteFunctionOptions = Schema.Schema.Type<typeof RemoteFunctionOptionsSchema>

export const StandardSqlTableTypeSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(StandardSqlFieldSchema).annotate({
      description: 'The columns in this table type',
    }),
  ),
}).annotate({ description: 'A table type' })

export type StandardSqlTableType = Schema.Schema.Type<typeof StandardSqlTableTypeSchema>

export const SparkOptionsSchema = Schema.Struct({
  archiveUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Archive files to be extracted into the working directory of each executor. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
    }),
  ),
  connection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fully qualified name of the user-provided Spark connection object. Format: ```"projects/{project_id}/locations/{location_id}/connections/{connection_id}"```',
    }),
  ),
  containerImage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom container image for the runtime environment.' }),
  ),
  fileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Files to be placed in the working directory of each executor. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
    }),
  ),
  jarUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'JARs to include on the driver and executor CLASSPATH. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
    }),
  ),
  mainClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully qualified name of a class in jar_uris, for example, com.example.wordcount. Exactly one of main_class and main_jar_uri field should be set for Java/Scala language type.',
    }),
  ),
  mainFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The main file/jar URI of the Spark application. Exactly one of the definition_body field and the main_file_uri field must be set for Python. Exactly one of main_class and main_file_uri field should be set for Java/Scala language type.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Configuration properties as a set of key/value pairs, which will be passed on to the Spark application. For more information, see [Apache Spark](https://spark.apache.org/docs/latest/index.html) and the [procedure option list](https://cloud.google.com/bigquery/docs/reference/standard-sql/data-definition-language#procedure_option_list).',
    }),
  ),
  pyFileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Python files to be placed on the PYTHONPATH for PySpark application. Supported file types: `.py`, `.egg`, and `.zip`. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
    }),
  ),
  runtimeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Runtime version. If not specified, the default runtime version is used.',
    }),
  ),
}).annotate({ description: 'Options for a user-defined Spark routine.' })

export type SparkOptions = Schema.Schema.Type<typeof SparkOptionsSchema>

export const RoutineSchema = Schema.Struct({
  arguments: Schema.optionalKey(
    Schema.Array(ArgumentSchema).annotate({ description: 'Optional.' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when this routine was created, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  dataGovernanceType: Schema.optionalKey(
    Schema.Literals(['DATA_GOVERNANCE_TYPE_UNSPECIFIED', 'DATA_MASKING']).annotate({
      description:
        'Optional. If set to `DATA_MASKING`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask).',
    }),
  ),
  definitionBody: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The body of the routine. For functions, this is the expression in the AS clause. If language=SQL, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: `CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "\\n", y))` The definition_body is `concat(x, "\\n", y)` (\\n is not replaced with linebreak). If language=JAVASCRIPT, it is the evaluated string in the AS clause. For example, for the function created with the following statement: `CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS \'return "\\n";\\n\'` The definition_body is `return "\\n";\\n` Note that both \\n are replaced with linebreaks.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The description of the routine, if defined.',
    }),
  ),
  determinismLevel: Schema.optionalKey(
    Schema.Literals([
      'DETERMINISM_LEVEL_UNSPECIFIED',
      'DETERMINISTIC',
      'NOT_DETERMINISTIC',
    ]).annotate({
      description: 'Optional. The determinism level of the JavaScript UDF, if defined.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A hash of this resource.',
      readOnly: true,
    }),
  ),
  importedLibraries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.',
    }),
  ),
  language: Schema.optionalKey(
    Schema.Literals([
      'LANGUAGE_UNSPECIFIED',
      'SQL',
      'JAVASCRIPT',
      'PYTHON',
      'JAVA',
      'SCALA',
    ]).annotate({
      description:
        'Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise.',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when this routine was last modified, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  remoteFunctionOptions: Schema.optionalKey(
    RemoteFunctionOptionsSchema.annotate({
      description: 'Optional. Remote function specific options.',
    }),
  ),
  returnTableType: Schema.optionalKey(
    StandardSqlTableTypeSchema.annotate({
      description:
        'Optional. Can be set only if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return table type is inferred from definition_body at query time in each query that references this routine. If present, then the columns in the evaluated table result will be cast to match the column types specified in return table type, at query time.',
    }),
  ),
  returnType: Schema.optionalKey(
    StandardSqlDataTypeSchema.annotate({
      description:
        'Optional if language = "SQL"; required otherwise. Cannot be set if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return type is inferred from definition_body at query time in each query that references this routine. If present, then the evaluated result will be cast to the specified returned type at query time. For example, for the functions created with the following statements: * `CREATE FUNCTION Add(x FLOAT64, y FLOAT64) RETURNS FLOAT64 AS (x + y);` * `CREATE FUNCTION Increment(x FLOAT64) AS (Add(x, 1));` * `CREATE FUNCTION Decrement(x FLOAT64) RETURNS FLOAT64 AS (Add(x, -1));` The return_type is `{type_kind: "FLOAT64"}` for `Add` and `Decrement`, and is absent for `Increment` (inferred as FLOAT64 at query time). Suppose the function `Add` is replaced by `CREATE OR REPLACE FUNCTION Add(x INT64, y INT64) AS (x + y);` Then the inferred return type of `Increment` is automatically changed to INT64 at query time, while the return type of `Decrement` remains FLOAT64.',
    }),
  ),
  routineReference: Schema.optionalKey(
    RoutineReferenceSchema.annotate({
      description: 'Required. Reference describing the ID of this routine.',
    }),
  ),
  routineType: Schema.optionalKey(
    Schema.Literals([
      'ROUTINE_TYPE_UNSPECIFIED',
      'SCALAR_FUNCTION',
      'PROCEDURE',
      'TABLE_VALUED_FUNCTION',
      'AGGREGATE_FUNCTION',
    ]).annotate({ description: 'Required. The type of routine.' }),
  ),
  securityMode: Schema.optionalKey(
    Schema.Literals(['SECURITY_MODE_UNSPECIFIED', 'DEFINER', 'INVOKER']).annotate({
      description:
        "Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration.",
    }),
  ),
  sparkOptions: Schema.optionalKey(
    SparkOptionsSchema.annotate({ description: 'Optional. Spark specific options.' }),
  ),
  strictMode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If `strictMode` is set to `TRUE`, the procedure body is further checked for errors such as non-existent tables or columns. The `CREATE PROCEDURE` statement fails if the body fails any of these checks. If `strictMode` is set to `FALSE`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify `strictMode=FALSE` to avoid non-existent procedure errors during validation. Default value is `TRUE`.",
    }),
  ),
}).annotate({ description: 'A user-defined function or a stored procedure.' })

export type Routine = Schema.Schema.Type<typeof RoutineSchema>

export const ListRoutinesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to request the next page of results.' }),
  ),
  routines: Schema.optionalKey(
    Schema.Array(RoutineSchema).annotate({
      description:
        'Routines in the requested dataset. Unless read_mask is set in the request, only the following fields are populated: etag, project_id, dataset_id, routine_id, routine_type, creation_time, last_modified_time, language, and remote_function_options.',
    }),
  ),
}).annotate({ description: 'Describes the format of a single result page when listing routines.' })

export type ListRoutinesResponse = Schema.Schema.Type<typeof ListRoutinesResponseSchema>

export const RowAccessPolicySchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when this row access policy was created, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A hash of this resource.',
      readOnly: true,
    }),
  ),
  filterPredicate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A SQL boolean expression that represents the rows defined by this row access policy, similar to the boolean expression in a WHERE clause of a SELECT query on a table. References to other tables, routines, and temporary functions are not supported. Examples: region="EU" date_field = CAST(\'2019-9-27\' as DATE) nullable_field is not NULL numeric_field BETWEEN 1.0 AND 5.0',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when this row access policy was last modified, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  rowAccessPolicyReference: Schema.optionalKey(
    RowAccessPolicyReferenceSchema.annotate({
      description: 'Required. Reference describing the ID of this row access policy.',
    }),
  ),
}).annotate({
  description:
    'Represents access on a subset of rows on the specified table, defined by its filter predicate. Access to the subset of rows is controlled by its IAM policy.',
})

export type RowAccessPolicy = Schema.Schema.Type<typeof RowAccessPolicySchema>

export const ListRowAccessPoliciesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to request the next page of results.' }),
  ),
  rowAccessPolicies: Schema.optionalKey(
    Schema.Array(RowAccessPolicySchema).annotate({
      description: 'Row access policies on the requested table.',
    }),
  ),
}).annotate({ description: 'Response message for the ListRowAccessPolicies method.' })

export type ListRowAccessPoliciesResponse = Schema.Schema.Type<
  typeof ListRowAccessPoliciesResponseSchema
>

export const LocationMetadataSchema = Schema.Struct({
  legacyLocationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The legacy BigQuery location ID, e.g. “EU” for the “europe” location. This is for any API consumers that need the legacy “US” and “EU” locations.',
    }),
  ),
}).annotate({
  description:
    'BigQuery-specific metadata about a location. This will be set on google.cloud.location.Location.metadata in Cloud Location API responses.',
})

export type LocationMetadata = Schema.Schema.Type<typeof LocationMetadataSchema>

export const MaterializedViewDefinitionSchema = Schema.Struct({
  allowNonIncrementalDefinition: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. This option declares authors intention to construct a materialized view that will not be refreshed incrementally.',
    }),
  ),
  enableRefresh: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Enable automatic refresh of the materialized view when the base table is updated. The default value is "true".',
    }),
  ),
  lastRefreshTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when this materialized view was last refreshed, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  maxStaleness: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Optional] Max staleness of data that could be returned when materizlized view is queried (formatted as Google SQL Interval type).',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A query whose results are persisted.' }),
  ),
  refreshIntervalMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The maximum frequency at which this materialized view will be refreshed. The default value is "1800000" (30 minutes).',
    }),
  ),
}).annotate({ description: 'Definition and configuration of a materialized view.' })

export type MaterializedViewDefinition = Schema.Schema.Type<typeof MaterializedViewDefinitionSchema>

export const MaterializedViewStatusSchema = Schema.Struct({
  lastRefreshStatus: Schema.optionalKey(
    ErrorProtoSchema.annotate({
      description:
        'Output only. Error result of the last automatic refresh. If present, indicates that the last automatic refresh was unsuccessful.',
      readOnly: true,
    }),
  ),
  refreshWatermark: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Refresh watermark of materialized view. The base tables' data were collected into the materialized view cache until this time.",
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Status of a materialized view. The last refresh timestamp status is omitted here, but is present in the MaterializedViewDefinition message.',
})

export type MaterializedViewStatus = Schema.Schema.Type<typeof MaterializedViewStatusSchema>

export const ModelDefinitionSchema = Schema.Struct({
  modelOptions: Schema.optionalKey(
    Schema.Struct({
      labels: Schema.optionalKey(Schema.Array(Schema.String)),
      lossType: Schema.optionalKey(Schema.String),
      modelType: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Deprecated.' }),
  ),
  trainingRuns: Schema.optionalKey(
    Schema.Array(BqmlTrainingRunSchema).annotate({ description: 'Deprecated.' }),
  ),
})

export type ModelDefinition = Schema.Schema.Type<typeof ModelDefinitionSchema>

export const PolicySchema = Schema.Struct({
  auditConfigs: Schema.optionalKey(
    Schema.Array(AuditConfigSchema).annotate({
      description: 'Specifies cloud audit logging configuration for this policy.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const PrivacyPolicySchema = Schema.Struct({
  aggregationThresholdPolicy: Schema.optionalKey(
    AggregationThresholdPolicySchema.annotate({
      description: 'Optional. Policy used for aggregation thresholds.',
    }),
  ),
}).annotate({
  description:
    'Represents privacy policy that contains the privacy requirements specified by the data owner. Currently, this is only supported on views.',
})

export type PrivacyPolicy = Schema.Schema.Type<typeof PrivacyPolicySchema>

export const ProjectReferenceSchema = Schema.Struct({
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. ID of the project. Can be either the numeric ID or the assigned ID of the project.',
    }),
  ),
}).annotate({ description: 'A unique reference to a project.' })

export type ProjectReference = Schema.Schema.Type<typeof ProjectReferenceSchema>

export const ProjectListSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'A hash of the page of results.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('bigquery#projectList')),
  ).annotate({ description: 'The resource type of the response.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Use this token to request the next page of results.' }),
  ),
  projects: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        friendlyName: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A descriptive name for this project. A wrapper is used here because friendlyName can be set to the empty string.',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'An opaque ID of this project.' }),
        ),
        kind: Schema.optionalKey(Schema.String.annotate({ description: 'The resource type.' })),
        numericId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The numeric ID of this project.' }),
        ),
        projectReference: Schema.optionalKey(
          ProjectReferenceSchema.annotate({ description: 'A unique reference to this project.' }),
        ),
      }).annotate({ description: 'Information about a single project.' }),
    ).annotate({ description: 'Projects to which the user has at least READ access.' }),
  ),
  totalItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of projects in the page. A wrapper is used here because the field should still be in the response when the value is 0.',
    }),
  ),
}).annotate({ description: 'Response object of ListProjects' })

export type ProjectList = Schema.Schema.Type<typeof ProjectListSchema>

export const QueryRequestSchema = Schema.Struct({
  connectionProperties: Schema.optionalKey(
    Schema.Array(ConnectionPropertySchema).annotate({
      description: 'Optional. Connection properties which can modify the query behavior.',
    }),
  ),
  continuous: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
    }),
  ),
  createSession: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If true, creates a new session using a randomly generated session_id. If false, runs query with an existing session_id passed in ConnectionProperty, otherwise runs query in non-session mode. The session location will be set to QueryRequest.location if it is present, otherwise it's set to the default location based on existing routing logic.",
    }),
  ),
  defaultDataset: Schema.optionalKey(
    DatasetReferenceSchema.annotate({
      description:
        "Optional. Specifies the default datasetId and projectId to assume for any unqualified table names in the query. If not set, all table names in the query string must be qualified in the format 'datasetId.tableId'.",
    }),
  ),
  dryRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If set to true, BigQuery doesn't run the job. Instead, if the query is valid, BigQuery returns statistics about the job such as how many bytes would be processed. If the query is invalid, an error returns. The default value is false.",
    }),
  ),
  formatOptions: Schema.optionalKey(
    DataFormatOptionsSchema.annotate({ description: 'Optional. Output format adjustments.' }),
  ),
  jobCreationMode: Schema.optionalKey(
    Schema.Literals([
      'JOB_CREATION_MODE_UNSPECIFIED',
      'JOB_CREATION_REQUIRED',
      'JOB_CREATION_OPTIONAL',
    ]).annotate({
      description:
        'Optional. If not set, jobs are always required. If set, the query request will follow the behavior described JobCreationMode. This feature is not yet available. Jobs will always be created.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('bigquery#queryRequest')),
  ).annotate({ description: 'The resource type of the request.' }),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels associated with this query. Labels can be used to organize and group query jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label keys must start with a letter and each label in the list must have a different key.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The geographic location where the job should run. See details at https://cloud.google.com/bigquery/docs/locations#specifying_your_location.',
    }),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Optional. The maximum number of rows of data to return per page of results. Setting this flag to a small value such as 1000 and then paging through results might improve reliability when the query result set is large. In addition to this limit, responses are also limited to 10 MB. By default, there is no maximum row count, and only the byte limit applies.',
    }),
  ),
  maximumBytesBilled: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Limits the bytes billed for this query. Queries with bytes billed above this limit will fail (without incurring a charge). If unspecified, the project default is used.',
    }),
  ),
  parameterMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
    }),
  ),
  preserveNulls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This property is deprecated.',
      jsonSchemaDeprecated: true,
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A query string to execute, using Google Standard SQL or legacy SQL syntax. Example: "SELECT COUNT(f1) FROM myProjectId.myDatasetId.myTableId".',
    }),
  ),
  queryParameters: Schema.optionalKey(
    Schema.Array(QueryParameterSchema).annotate({
      description: 'Query parameters for GoogleSQL queries.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. A unique user provided identifier to ensure idempotent behavior for queries. Note that this is different from the job_id. It has the following properties: 1. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended. 2. Read only queries can ignore this token since they are nullipotent by definition. 3. For the purposes of idempotency ensured by the request_id, a request is considered duplicate of another only if they have the same request_id and are actually duplicates. When determining whether a request is a duplicate of another request, all parameters in the request that may affect the result are considered. For example, query, connection_properties, query_parameters, use_legacy_sql are parameters that affect the result and are considered when determining whether a request is a duplicate, but properties like timeout_ms don't affect the result and are thus not considered. Dry run query requests are never considered duplicate of another request. 4. When a duplicate mutating query request is detected, it returns: a. the results of the mutation if it completes successfully within the timeout. b. the running operation if it is still in progress at the end of the timeout. 5. Its lifetime is limited to 15 minutes. In other words, if two requests are sent with the same request_id, but more than 15 minutes apart, idempotency is not guaranteed.",
    }),
  ),
  timeoutMs: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Optional. Optional: Specifies the maximum amount of time, in milliseconds, that the client is willing to wait for the query to complete. By default, this limit is 10 seconds (10,000 milliseconds). If the query is complete, the jobComplete field in the response is true. If the query has not yet completed, jobComplete is false. You can request a longer timeout period in the timeoutMs field. However, the call is not guaranteed to wait for the specified timeout; it typically returns after around 200 seconds (200,000 milliseconds), even if the query is not complete. If jobComplete is false, you can continue to wait for the query to complete by calling the getQueryResults method until the jobComplete field in the getQueryResults response is true.',
    }),
  ),
  useLegacySql: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      "Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
  }),
  useQueryCache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. The default value is true.',
  }),
}).annotate({ description: 'Describes the format of the jobs.query request.' })

export type QueryRequest = Schema.Schema.Type<typeof QueryRequestSchema>

export const QueryResponseSchema = Schema.Struct({
  cacheHit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the query result was fetched from the query cache.',
    }),
  ),
  dmlStats: Schema.optionalKey(
    DmlStatisticsSchema.annotate({
      description:
        'Output only. Detailed statistics for DML statements INSERT, UPDATE, DELETE, MERGE or TRUNCATE.',
      readOnly: true,
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorProtoSchema).annotate({
      description:
        'Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).',
      readOnly: true,
    }),
  ),
  jobComplete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.',
    }),
  ),
  jobCreationReason: Schema.optionalKey(
    JobCreationReasonSchema.annotate({
      description:
        'Optional. Only relevant when a job_reference is present in the response. If job_reference is not present it will always be unset. When job_reference is present, this field should be interpreted as follows: If set, it will provide the reason of why a Job was created. If not set, it should be treated as the default: REQUESTED. This feature is not yet available. Jobs will always be created.',
    }),
  ),
  jobReference: Schema.optionalKey(
    JobReferenceSchema.annotate({
      description:
        'Reference to the Job that was created to run the query. This field will be present even if the original request timed out, in which case GetQueryResults can be used to read the results once the query has completed. Since this API only returns the first page of results, subsequent pages can be fetched via the same mechanism (GetQueryResults).',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('bigquery#queryResponse')),
  ).annotate({ description: 'The resource type.' }),
  numDmlAffectedRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
      readOnly: true,
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token used for paging results. A non-empty token indicates that additional results are available. To see additional results, query the [`jobs.getQueryResults`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/getQueryResults) method. For more information, see [Paging through table data](https://cloud.google.com/bigquery/docs/paging-results).',
    }),
  ),
  queryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Query ID for the completed query. This ID will be auto-generated. This field is not yet available and it is currently not guaranteed to be populated.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(TableRowSchema).annotate({
      description:
        'An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above.',
    }),
  ),
  schema: Schema.optionalKey(
    TableSchemaSchema.annotate({
      description: 'The schema of the results. Present only when the query completes successfully.',
    }),
  ),
  sessionInfo: Schema.optionalKey(
    SessionInfoSchema.annotate({
      description: 'Output only. Information of the session if this job is part of one.',
      readOnly: true,
    }),
  ),
  totalBytesProcessed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of bytes processed for this query. If this query was a dry run, this is the number of bytes that would be processed if the query were run.',
    }),
  ),
  totalRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results.',
    }),
  ),
})

export type QueryResponse = Schema.Schema.Type<typeof QueryResponseSchema>

export const SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
    }),
  ),
}).annotate({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = Schema.Schema.Type<typeof SetIamPolicyRequestSchema>

export const SnapshotDefinitionSchema = Schema.Struct({
  baseTableReference: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description: 'Required. Reference describing the ID of the table that was snapshot.',
    }),
  ),
  snapshotTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Required. The time at which the base table was snapshot. This value is reported in the JSON response using RFC3339 format.',
    }),
  ),
}).annotate({ description: 'Information about base table and snapshot time of the snapshot.' })

export type SnapshotDefinition = Schema.Schema.Type<typeof SnapshotDefinitionSchema>

export const StreamingbufferSchema = Schema.Struct({
  estimatedBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A lower-bound estimate of the number of bytes currently in the streaming buffer.',
      readOnly: true,
    }),
  ),
  estimatedRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A lower-bound estimate of the number of rows currently in the streaming buffer.',
      readOnly: true,
    }),
  ),
  oldestEntryTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Contains the timestamp of the oldest entry in the streaming buffer, in milliseconds since the epoch, if the streaming buffer is available.',
      readOnly: true,
    }),
  ),
})

export type Streamingbuffer = Schema.Schema.Type<typeof StreamingbufferSchema>

export const TableConstraintsSchema = Schema.Struct({
  foreignKeys: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        columnReferences: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              referencedColumn: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Required. The column in the primary key that are referenced by the referencing_column.',
                }),
              ),
              referencingColumn: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Required. The column that composes the foreign key.',
                }),
              ),
            }).annotate({
              description: 'The pair of the foreign key column and primary key column.',
            }),
          ).annotate({ description: 'Required. The columns that compose the foreign key.' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Optional. Set only if the foreign key constraint is named.',
          }),
        ),
        referencedTable: Schema.optionalKey(
          Schema.Struct({
            datasetId: Schema.optionalKey(Schema.String),
            projectId: Schema.optionalKey(Schema.String),
            tableId: Schema.optionalKey(Schema.String),
          }),
        ),
      }).annotate({ description: "Represents a foreign key constraint on a table's columns." }),
    ).annotate({
      description:
        'Optional. Present only if the table has a foreign key. The foreign key is not enforced.',
    }),
  ),
  primaryKey: Schema.optionalKey(
    Schema.Struct({
      columns: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Required. The columns that are composed of the primary key constraint.',
        }),
      ),
    }).annotate({ description: "Represents the primary key constraint on a table's columns." }),
  ),
}).annotate({ description: 'The TableConstraints defines the primary key and foreign key.' })

export type TableConstraints = Schema.Schema.Type<typeof TableConstraintsSchema>

export const TableReplicationInfoSchema = Schema.Struct({
  replicatedSourceLastRefreshTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Output only. If source is a materialized view, this field signifies the last refresh time of the source.',
      readOnly: true,
    }),
  ),
  replicationError: Schema.optionalKey(
    ErrorProtoSchema.annotate({
      description:
        'Optional. Output only. Replication error that will permanently stopped table replication.',
      readOnly: true,
    }),
  ),
  replicationIntervalMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Specifies the interval at which the source table is polled for updates.',
    }),
  ),
  replicationStatus: Schema.optionalKey(
    Schema.Literals([
      'REPLICATION_STATUS_UNSPECIFIED',
      'ACTIVE',
      'SOURCE_DELETED',
      'PERMISSION_DENIED',
      'UNSUPPORTED_CONFIGURATION',
    ]).annotate({
      description: 'Optional. Output only. Replication status of configured replication.',
      readOnly: true,
    }),
  ),
  sourceTable: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description: 'Required. Source table reference that is replicated.',
    }),
  ),
}).annotate({
  description:
    'Replication info of a table created using `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
})

export type TableReplicationInfo = Schema.Schema.Type<typeof TableReplicationInfoSchema>

export const ViewDefinitionSchema = Schema.Struct({
  privacyPolicy: Schema.optionalKey(
    PrivacyPolicySchema.annotate({
      description: 'Optional. Specifices the privacy policy for the view.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. A query that BigQuery executes when the view is referenced.',
    }),
  ),
  useExplicitColumnNames: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if the column names are explicitly specified. For example by using the 'CREATE VIEW v(c1, c2) AS ...' syntax. Can only be set for GoogleSQL views.",
    }),
  ),
  useLegacySql: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to use BigQuery's legacy SQL for this view. The default value is true. If set to false, the view will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ Queries and views that reference this view must use the same flag value. A wrapper is used here because the default value is True.",
    }),
  ),
  userDefinedFunctionResources: Schema.optionalKey(
    Schema.Array(UserDefinedFunctionResourceSchema).annotate({
      description: 'Describes user-defined function resources used in the query.',
    }),
  ),
}).annotate({ description: 'Describes the definition of a logical view.' })

export type ViewDefinition = Schema.Schema.Type<typeof ViewDefinitionSchema>

export const TableSchema = Schema.Struct({
  biglakeConfiguration: Schema.optionalKey(
    BigLakeConfigurationSchema.annotate({
      description: 'Optional. Specifies the configuration of a BigLake managed table.',
    }),
  ),
  cloneDefinition: Schema.optionalKey(
    CloneDefinitionSchema.annotate({
      description:
        'Output only. Contains information about the clone. This value is set via the clone operation.',
      readOnly: true,
    }),
  ),
  clustering: Schema.optionalKey(
    ClusteringSchema.annotate({
      description:
        'Clustering specification for the table. Must be specified with time-based partitioning, data in the table will be first partitioned and subsequently clustered.',
    }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when this table was created, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  defaultCollation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Defines the default collation specification of new STRING fields in the table. During table creation or update, if a STRING field is added to this table without explicit collation specified, then the table inherits the table default collation. A change to this field affects only fields added afterwards, and does not alter the existing fields. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
    }),
  ),
  defaultRoundingMode: Schema.optionalKey(
    Schema.Literals([
      'ROUNDING_MODE_UNSPECIFIED',
      'ROUND_HALF_AWAY_FROM_ZERO',
      'ROUND_HALF_EVEN',
    ]).annotate({
      description:
        "Optional. Defines the default rounding mode specification of new decimal fields (NUMERIC OR BIGNUMERIC) in the table. During table creation or update, if a decimal field is added to this table without an explicit rounding mode specified, then the field inherits the table default rounding mode. Changing this field doesn't affect existing fields.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A user-friendly description of this table.' }),
  ),
  encryptionConfiguration: Schema.optionalKey(
    EncryptionConfigurationSchema.annotate({
      description: 'Custom encryption configuration (e.g., Cloud KMS keys).',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A hash of this resource.',
      readOnly: true,
    }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created tables.',
    }),
  ),
  externalDataConfiguration: Schema.optionalKey(
    ExternalDataConfigurationSchema.annotate({
      description:
        'Optional. Describes the data format, location, and other properties of a table stored outside of BigQuery. By defining these properties, the data source can then be queried as if it were a standard BigQuery table.',
    }),
  ),
  friendlyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A descriptive name for this table.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. An opaque ID uniquely identifying the table.',
      readOnly: true,
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('bigquery#table'))).annotate({
    description: 'The type of resource ID.',
  }),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The labels associated with this table. You can use these to organize and group your tables. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when this table was last modified, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The geographic location where the table resides. This value is inherited from the dataset.',
      readOnly: true,
    }),
  ),
  materializedView: Schema.optionalKey(
    MaterializedViewDefinitionSchema.annotate({
      description: 'Optional. The materialized view definition.',
    }),
  ),
  materializedViewStatus: Schema.optionalKey(
    MaterializedViewStatusSchema.annotate({
      description: 'Output only. The materialized view status.',
      readOnly: true,
    }),
  ),
  maxStaleness: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.',
    }),
  ),
  model: Schema.optionalKey(ModelDefinitionSchema.annotate({ description: 'Deprecated.' })),
  numActiveLogicalBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of logical bytes that are less than 90 days old.',
      readOnly: true,
    }),
  ),
  numActivePhysicalBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Number of physical bytes less than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    }),
  ),
  numBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The size of this table in logical bytes, excluding any data in the streaming buffer.',
      readOnly: true,
    }),
  ),
  numLongTermBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of logical bytes in the table that are considered "long-term storage".',
      readOnly: true,
    }),
  ),
  numLongTermLogicalBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of logical bytes that are more than 90 days old.',
      readOnly: true,
    }),
  ),
  numLongTermPhysicalBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Number of physical bytes more than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    }),
  ),
  numPartitions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of partitions present in the table or materialized view. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    }),
  ),
  numPhysicalBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The physical size of this table in bytes. This includes storage used for time travel.',
      readOnly: true,
    }),
  ),
  numRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of rows of data in this table, excluding any data in the streaming buffer.',
      readOnly: true,
    }),
  ),
  numTimeTravelPhysicalBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Number of physical bytes used by time travel storage (deleted or changed data). This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    }),
  ),
  numTotalLogicalBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Total number of logical bytes in the table or materialized view.',
      readOnly: true,
    }),
  ),
  numTotalPhysicalBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The physical size of this table in bytes. This also includes storage used for time travel. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    }),
  ),
  rangePartitioning: Schema.optionalKey(
    RangePartitioningSchema.annotate({
      description: 'If specified, configures range partitioning for this table.',
    }),
  ),
  replicas: Schema.optionalKey(
    Schema.Array(TableReferenceSchema).annotate({
      description:
        'Optional. Output only. Table references of all replicas currently active on the table.',
      readOnly: true,
    }),
  ),
  requirePartitionFilter: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified.',
  }),
  resourceTags: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        '[Optional] The tags associated with this table. Tag keys are globally unique. See additional information on [tags](https://cloud.google.com/iam/docs/tags-access-control#definitions). An object containing a list of "key": value pairs. The key is the namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is parent id. The value is the friendly short name of the tag value, e.g. "production".',
    }),
  ),
  schema: Schema.optionalKey(
    TableSchemaSchema.annotate({ description: 'Optional. Describes the schema of this table.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A URL that can be used to access this resource again.',
      readOnly: true,
    }),
  ),
  snapshotDefinition: Schema.optionalKey(
    SnapshotDefinitionSchema.annotate({
      description:
        'Output only. Contains information about the snapshot. This value is set via snapshot creation.',
      readOnly: true,
    }),
  ),
  streamingBuffer: Schema.optionalKey(
    StreamingbufferSchema.annotate({
      description:
        "Output only. Contains information regarding this table's streaming buffer, if one is present. This field will be absent if the table is not being streamed to or if there is no data in the streaming buffer.",
      readOnly: true,
    }),
  ),
  tableConstraints: Schema.optionalKey(
    TableConstraintsSchema.annotate({
      description: 'Optional. Tables Primary Key and Foreign Key information',
    }),
  ),
  tableReference: Schema.optionalKey(
    TableReferenceSchema.annotate({
      description: 'Required. Reference describing the ID of this table.',
    }),
  ),
  tableReplicationInfo: Schema.optionalKey(
    TableReplicationInfoSchema.annotate({
      description:
        'Optional. Table replication info for table created `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
    }),
  ),
  timePartitioning: Schema.optionalKey(
    TimePartitioningSchema.annotate({
      description: 'If specified, configures time-based partitioning for this table.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Describes the table type. The following values are supported: * `TABLE`: A normal BigQuery table. * `VIEW`: A virtual table defined by a SQL query. * `EXTERNAL`: A table that references data stored in an external storage system, such as Google Cloud Storage. * `MATERIALIZED_VIEW`: A precomputed view defined by a SQL query. * `SNAPSHOT`: An immutable BigQuery table that preserves the contents of a base table at a particular time. See additional information on [table snapshots](/bigquery/docs/table-snapshots-intro). The default value is `TABLE`.',
      readOnly: true,
    }),
  ),
  view: Schema.optionalKey(
    ViewDefinitionSchema.annotate({ description: 'Optional. The view definition.' }),
  ),
})

export type Table = Schema.Schema.Type<typeof TableSchema>

export const TableDataInsertAllRequestSchema = Schema.Struct({
  ignoreUnknownValues: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Accept rows that contain values that do not match the schema. The unknown values are ignored. Default is false, which treats unknown values as errors.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('bigquery#tableDataInsertAllRequest')),
  ).annotate({
    description:
      'Optional. The resource type of the response. The value is not checked at the backend. Historically, it has been set to "bigquery#tableDataInsertAllRequest" but you are not required to set it.',
  }),
  rows: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        insertId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Insertion ID for best-effort deduplication. This feature is not recommended, and users seeking stronger insertion semantics are encouraged to use other mechanisms such as the BigQuery Write API.',
          }),
        ),
        json: Schema.optionalKey(
          JsonObjectSchema.annotate({ description: 'Data for a single row.' }),
        ),
      }).annotate({ description: 'Data for a single insertion row.' }),
    ),
  ),
  skipInvalidRows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Insert all valid rows of a request, even if invalid rows exist. The default value is false, which causes the entire request to fail if any invalid rows exist.',
    }),
  ),
  templateSuffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. If specified, treats the destination table as a base template, and inserts the rows into an instance table named "{destination}{templateSuffix}". BigQuery will manage creation of the instance table, using the schema of the base template table. See https://cloud.google.com/bigquery/streaming-data-into-bigquery#template-tables for considerations when working with templates tables.',
    }),
  ),
  traceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Unique request trace id. Used for debugging purposes only. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended.',
    }),
  ),
}).annotate({ description: 'Request for sending a single streaming insert.' })

export type TableDataInsertAllRequest = Schema.Schema.Type<typeof TableDataInsertAllRequestSchema>

export const TableDataInsertAllResponseSchema = Schema.Struct({
  insertErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        errors: Schema.optionalKey(
          Schema.Array(ErrorProtoSchema).annotate({
            description: 'Error information for the row indicated by the index property.',
          }),
        ),
        index: Schema.optionalKey(
          Schema.Number.check(Schema.isUint32()).annotate({
            description: 'The index of the row that error applies to.',
          }),
        ),
      }).annotate({ description: "Error details about a single row's insertion." }),
    ).annotate({
      description: 'Describes specific errors encountered while processing the request.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('bigquery#tableDataInsertAllResponse')),
  ).annotate({ description: 'Returns "bigquery#tableDataInsertAllResponse".' }),
}).annotate({ description: 'Describes the format of a streaming insert response.' })

export type TableDataInsertAllResponse = Schema.Schema.Type<typeof TableDataInsertAllResponseSchema>

export const TableDataListSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'A hash of this page of results.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('bigquery#tableDataList')),
  ).annotate({ description: 'The resource type of the response.' }),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token used for paging results. Providing this token instead of the startIndex parameter can help you retrieve stable results when an underlying table is changing.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(TableRowSchema).annotate({ description: 'Rows of results.' }),
  ),
  totalRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total rows of the entire table. In order to show default value 0 we have to present it as string.',
    }),
  ),
})

export type TableDataList = Schema.Schema.Type<typeof TableDataListSchema>

export const TableListSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'A hash of this page of results.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('bigquery#tableList')),
  ).annotate({ description: 'The type of list.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to request the next page of results.' }),
  ),
  tables: Schema.Array(
    Schema.Struct({
      clustering: Schema.optionalKey(
        ClusteringSchema.annotate({
          description: 'Clustering specification for this table, if configured.',
        }),
      ),
      creationTime: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Output only. The time when this table was created, in milliseconds since the epoch.',
          readOnly: true,
        }),
      ),
      expirationTime: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed.',
        }),
      ),
      friendlyName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The user-friendly name for this table.' }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'An opaque ID of the table.' })),
      kind: Schema.optionalKey(Schema.String.annotate({ description: 'The resource type.' })),
      labels: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'The labels associated with this table. You can use these to organize and group your tables.',
        }),
      ),
      rangePartitioning: Schema.optionalKey(
        RangePartitioningSchema.annotate({ description: 'The range partitioning for this table.' }),
      ),
      requirePartitionFilter: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Optional. If set to true, queries including this table must specify a partition filter. This filter is used for partition elimination.',
      }),
      tableReference: Schema.optionalKey(
        TableReferenceSchema.annotate({ description: 'A reference uniquely identifying table.' }),
      ),
      timePartitioning: Schema.optionalKey(
        TimePartitioningSchema.annotate({
          description: 'The time-based partitioning for this table.',
        }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of table.' })),
      view: Schema.optionalKey(
        Schema.Struct({
          privacyPolicy: Schema.optionalKey(
            PrivacyPolicySchema.annotate({
              description: 'Specifices the privacy policy for the view.',
            }),
          ),
          useLegacySql: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if view is defined in legacy SQL dialect, false if in GoogleSQL.',
            }),
          ),
        }).annotate({ description: 'Information about a logical view.' }),
      ),
    }),
  ).annotate({ description: 'Tables in the requested dataset.' }),
  totalItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of tables in the dataset.',
    }),
  ),
}).annotate({
  description: 'Partial projection of the metadata for a given table in a list response.',
})

export type TableList = Schema.Schema.Type<typeof TableListSchema>

export const TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = Schema.Schema.Type<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = Schema.Schema.Type<typeof TestIamPermissionsResponseSchema>

export const UndeleteDatasetRequestSchema = Schema.Struct({
  deletionTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The exact time when the dataset was deleted. If not specified, it will undelete the most recently deleted version.',
    }),
  ),
}).annotate({ description: 'Request format for undeleting a dataset.' })

export type UndeleteDatasetRequest = Schema.Schema.Type<typeof UndeleteDatasetRequestSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectListSchema),
})

export const getProjectsProjectIdDatasetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      all: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetListSchema),
})

export const postProjectsProjectIdDatasetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatasetSchema),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      datasetView: Schema.optionalKey(
        Schema.Literals(['DATASET_VIEW_UNSPECIFIED', 'METADATA', 'ACL', 'FULL']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const putProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatasetSchema),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const deleteProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      deleteContents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const patchProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatasetSchema),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getProjectsProjectIdDatasetsDatasetIdModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListModelsResponseSchema),
})

export const getProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, modelId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelSchema),
})

export const deleteProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, modelId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, modelId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ModelSchema),
  response: Schema.toStandardSchemaV1(ModelSchema),
})

export const getProjectsProjectIdDatasetsDatasetIdRoutinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRoutinesResponseSchema),
})

export const postProjectsProjectIdDatasetsDatasetIdRoutinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RoutineSchema),
  response: Schema.toStandardSchemaV1(RoutineSchema),
})

export const getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, routineId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoutineSchema),
})

export const putProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, routineId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RoutineSchema),
  response: Schema.toStandardSchemaV1(RoutineSchema),
})

export const deleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, routineId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProjectsProjectIdDatasetsDatasetIdTablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TableListSchema),
})

export const postProjectsProjectIdDatasetsDatasetIdTablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TableSchema),
  response: Schema.toStandardSchemaV1(TableSchema),
})

export const getProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, tableId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      selectedFields: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals(['TABLE_METADATA_VIEW_UNSPECIFIED', 'BASIC', 'STORAGE_STATS', 'FULL']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TableSchema),
})

export const putProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, tableId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      autodetect_schema: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TableSchema),
  response: Schema.toStandardSchemaV1(TableSchema),
})

export const deleteProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, tableId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, tableId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      autodetect_schema: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TableSchema),
  response: Schema.toStandardSchemaV1(TableSchema),
})

export const getProjectsProjectIdDatasetsDatasetIdTablesTableIdDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, tableId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'formatOptions.useInt64Timestamp': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      selectedFields: Schema.optionalKey(Schema.String),
      startIndex: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TableDataListSchema),
})

export const postProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, tableId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TableDataInsertAllRequestSchema),
  response: Schema.toStandardSchemaV1(TableDataInsertAllResponseSchema),
})

export const getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPoliciesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, datasetId: Schema.String, tableId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListRowAccessPoliciesResponseSchema),
  })

export const postProjectsProjectIdDatasetsDatasetIdUndeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, datasetId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UndeleteDatasetRequestSchema),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getProjectsProjectIdJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      allUsers: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      maxCreationTime: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      minCreationTime: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      parentJobId: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['full', 'minimal'])),
      stateFilter: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['done', 'pending', 'running']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobListSchema),
})

export const postProjectsProjectIdJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const getProjectsProjectIdJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      location: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const postProjectsProjectIdJobsJobIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      location: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobCancelResponseSchema),
})

export const deleteProjectsProjectIdJobsJobIdDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      location: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProjectsProjectIdQueriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryRequestSchema),
  response: Schema.toStandardSchemaV1(QueryResponseSchema),
})

export const getProjectsProjectIdQueriesJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'formatOptions.useInt64Timestamp': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      location: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      startIndex: Schema.optionalKey(Schema.String),
      timeoutMs: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetQueryResultsResponseSchema),
})

export const getProjectsProjectIdServiceAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetServiceAccountResponseSchema),
})

export const postResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema),
})
