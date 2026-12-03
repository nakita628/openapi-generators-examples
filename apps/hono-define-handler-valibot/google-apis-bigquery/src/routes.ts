import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AggregateClassificationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      accuracy: v.pipe(
        v.number(),
        v.description(
          'Accuracy is the fraction of predictions given the correct label. For multiclass this is a micro-averaged metric.',
        ),
      ),
      f1Score: v.pipe(
        v.number(),
        v.description(
          'The F1 score is an average of recall and precision. For multiclass this is a macro-averaged metric.',
        ),
      ),
      logLoss: v.pipe(
        v.number(),
        v.description('Logarithmic Loss. For multiclass this is a macro-averaged metric.'),
      ),
      precision: v.pipe(
        v.number(),
        v.description(
          'Precision is the fraction of actual positive predictions that had positive actual labels. For multiclass this is a macro-averaged metric treating each class as a binary classifier.',
        ),
      ),
      recall: v.pipe(
        v.number(),
        v.description(
          'Recall is the fraction of actual positive labels that were given a positive prediction. For multiclass this is a macro-averaged metric.',
        ),
      ),
      rocAuc: v.pipe(
        v.number(),
        v.description('Area Under a ROC Curve. For multiclass this is a macro-averaged metric.'),
      ),
      threshold: v.pipe(
        v.number(),
        v.description(
          'Threshold at which the metrics are computed. For binary classification models this is the positive class threshold. For multi-class classfication models this is the confidence threshold.',
        ),
      ),
    }),
  ),
  v.description(
    'Aggregate metrics for classification/classifier models. For multi-class models, the metrics are either macro-averaged or micro-averaged. When macro-averaged, the metrics are calculated for each label and then an unweighted average is taken of those values. When micro-averaged, the metric is calculated globally by counting the total number of correctly predicted rows.',
  ),
)

export type AggregateClassificationMetrics = v.InferOutput<
  typeof AggregateClassificationMetricsSchema
>

export const AggregationThresholdPolicySchema = v.pipe(
  v.partial(
    v.object({
      privacyUnitColumns: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The privacy unit column(s) associated with this policy. For now, only one column per data source object (table, view) is allowed as a privacy unit column. Representing as a repeated field in metadata for extensibility to multiple columns in future. Duplicates and Repeated struct fields are not allowed. For nested fields, use dot notation ("outer.inner")',
        ),
      ),
      threshold: v.pipe(
        v.string(),
        v.description('Optional. The threshold for the "aggregation threshold" policy.'),
      ),
    }),
  ),
  v.description('Represents privacy policy associated with "aggregation threshold" method.'),
)

export type AggregationThresholdPolicy = v.InferOutput<typeof AggregationThresholdPolicySchema>

type StandardSqlDataTypeType = {
  arrayElementType?: StandardSqlDataTypeType | undefined
  rangeElementType?: StandardSqlDataTypeType | undefined
  structType?: v.InferOutput<typeof StandardSqlStructTypeSchema> | undefined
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
    | undefined
}

export const StandardSqlDataTypeSchema: v.GenericSchema<StandardSqlDataTypeType> = v.pipe(
  v.partial(
    v.object({
      arrayElementType: v.pipe(
        v.lazy(() => StandardSqlDataTypeSchema),
        v.description('The type of the array\'s elements, if type_kind = "ARRAY".'),
      ),
      rangeElementType: v.pipe(
        v.lazy(() => StandardSqlDataTypeSchema),
        v.description('The type of the range\'s elements, if type_kind = "RANGE".'),
      ),
      structType: v.pipe(
        v.lazy(() => StandardSqlStructTypeSchema),
        v.description('The fields of this struct, in order, if type_kind = "STRUCT".'),
      ),
      typeKind: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Required. The top level type of this field. Can be any GoogleSQL data type (e.g., "INT64", "DATE", "ARRAY").',
        ),
      ),
    }),
  ),
  v.description(
    'The data type of a variable such as a function argument. Examples include: * INT64: `{"typeKind": "INT64"}` * ARRAY: { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "STRING"} } * STRUCT>: { "typeKind": "STRUCT", "structType": { "fields": [ { "name": "x", "type": {"typeKind": "STRING"} }, { "name": "y", "type": { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "DATE"} } } ] } }',
  ),
)

export type StandardSqlDataType = v.InferOutput<typeof StandardSqlDataTypeSchema>

type StandardSqlStructTypeType = {
  fields?: v.InferOutput<typeof StandardSqlFieldSchema>[] | undefined
}

export const StandardSqlStructTypeSchema: v.GenericSchema<StandardSqlStructTypeType> = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.array(v.lazy(() => StandardSqlFieldSchema)),
        v.description('Fields within the struct.'),
      ),
    }),
  ),
  v.description('The representation of a SQL STRUCT type.'),
)

export type StandardSqlStructType = v.InferOutput<typeof StandardSqlStructTypeSchema>

type StandardSqlFieldType = {
  name?: string | undefined
  type?: v.InferOutput<typeof StandardSqlDataTypeSchema> | undefined
}

export const StandardSqlFieldSchema: v.GenericSchema<StandardSqlFieldType> = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Optional. The name of this field. Can be absent for struct fields.'),
      ),
      type: v.pipe(
        v.lazy(() => StandardSqlDataTypeSchema),
        v.description(
          'Optional. The type of this parameter. Absent if not explicitly specified (e.g., CREATE FUNCTION statement can omit the return type; in this case the output parameter does not have this "type" field).',
        ),
      ),
    }),
  ),
  v.description('A field or a column.'),
)

export type StandardSqlField = v.InferOutput<typeof StandardSqlFieldSchema>

export const ArgumentSchema = v.pipe(
  v.partial(
    v.object({
      argumentKind: v.pipe(
        v.picklist(['ARGUMENT_KIND_UNSPECIFIED', 'FIXED_TYPE', 'ANY_TYPE']),
        v.description('Optional. Defaults to FIXED_TYPE.'),
      ),
      dataType: v.pipe(
        StandardSqlDataTypeSchema,
        v.description('Required unless argument_kind = ANY_TYPE.'),
      ),
      isAggregate: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Whether the argument is an aggregate function parameter. Must be Unset for routine types other than AGGREGATE_FUNCTION. For AGGREGATE_FUNCTION, if set to false, it is equivalent to adding "NOT AGGREGATE" clause in DDL; Otherwise, it is equivalent to omitting "NOT AGGREGATE" clause in DDL.',
        ),
      ),
      mode: v.pipe(
        v.picklist(['MODE_UNSPECIFIED', 'IN', 'OUT', 'INOUT']),
        v.description(
          'Optional. Specifies whether the argument is input or output. Can be set for procedures only.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Optional. The name of this argument. Can be absent for function return argument.',
        ),
      ),
    }),
  ),
  v.description('Input/output argument of a function or a stored procedure.'),
)

export type Argument = v.InferOutput<typeof ArgumentSchema>

export const ArimaCoefficientsSchema = v.pipe(
  v.partial(
    v.object({
      autoRegressiveCoefficients: v.pipe(
        v.array(v.number()),
        v.description('Auto-regressive coefficients, an array of double.'),
      ),
      interceptCoefficient: v.pipe(
        v.number(),
        v.description('Intercept coefficient, just a double not an array.'),
      ),
      movingAverageCoefficients: v.pipe(
        v.array(v.number()),
        v.description('Moving-average coefficients, an array of double.'),
      ),
    }),
  ),
  v.description('Arima coefficients.'),
)

export type ArimaCoefficients = v.InferOutput<typeof ArimaCoefficientsSchema>

export const ArimaFittingMetricsSchema = v.pipe(
  v.partial(
    v.object({
      aic: v.pipe(v.number(), v.description('AIC.')),
      logLikelihood: v.pipe(v.number(), v.description('Log-likelihood.')),
      variance: v.pipe(v.number(), v.description('Variance.')),
    }),
  ),
  v.description('ARIMA model fitting metrics.'),
)

export type ArimaFittingMetrics = v.InferOutput<typeof ArimaFittingMetricsSchema>

export const ArimaOrderSchema = v.pipe(
  v.partial(
    v.object({
      d: v.pipe(v.string(), v.description('Order of the differencing part.')),
      p: v.pipe(v.string(), v.description('Order of the autoregressive part.')),
      q: v.pipe(v.string(), v.description('Order of the moving-average part.')),
    }),
  ),
  v.description('Arima order, can be used for both non-seasonal and seasonal parts.'),
)

export type ArimaOrder = v.InferOutput<typeof ArimaOrderSchema>

export const ArimaSingleModelForecastingMetricsSchema = v.pipe(
  v.partial(
    v.object({
      arimaFittingMetrics: v.pipe(
        ArimaFittingMetricsSchema,
        v.description('Arima fitting metrics.'),
      ),
      hasDrift: v.pipe(
        v.boolean(),
        v.description(
          'Is arima model fitted with drift or not. It is always false when d is not 1.',
        ),
      ),
      hasHolidayEffect: v.pipe(
        v.boolean(),
        v.description('If true, holiday_effect is a part of time series decomposition result.'),
      ),
      hasSpikesAndDips: v.pipe(
        v.boolean(),
        v.description('If true, spikes_and_dips is a part of time series decomposition result.'),
      ),
      hasStepChanges: v.pipe(
        v.boolean(),
        v.description('If true, step_changes is a part of time series decomposition result.'),
      ),
      nonSeasonalOrder: v.pipe(ArimaOrderSchema, v.description('Non-seasonal order.')),
      seasonalPeriods: v.pipe(
        v.array(
          v.picklist([
            'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
            'NO_SEASONALITY',
            'DAILY',
            'WEEKLY',
            'MONTHLY',
            'QUARTERLY',
            'YEARLY',
          ]),
        ),
        v.description(
          'Seasonal periods. Repeated because multiple periods are supported for one time series.',
        ),
      ),
      timeSeriesId: v.pipe(
        v.string(),
        v.description(
          'The time_series_id value for this time series. It will be one of the unique values from the time_series_id_column specified during ARIMA model training. Only present when time_series_id_column training option was used.',
        ),
      ),
      timeSeriesIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The tuple of time_series_ids identifying this time series. It will be one of the unique tuples of values present in the time_series_id_columns specified during ARIMA model training. Only present when time_series_id_columns training option was used and the order of values here are same as the order of time_series_id_columns.',
        ),
      ),
    }),
  ),
  v.description('Model evaluation metrics for a single ARIMA forecasting model.'),
)

export type ArimaSingleModelForecastingMetrics = v.InferOutput<
  typeof ArimaSingleModelForecastingMetricsSchema
>

export const ArimaForecastingMetricsSchema = v.pipe(
  v.partial(
    v.object({
      arimaFittingMetrics: v.pipe(
        v.array(ArimaFittingMetricsSchema),
        v.description('Arima model fitting metrics.'),
        v.metadata({ deprecated: true }),
      ),
      arimaSingleModelForecastingMetrics: v.pipe(
        v.array(ArimaSingleModelForecastingMetricsSchema),
        v.description(
          'Repeated as there can be many metric sets (one for each model) in auto-arima and the large-scale case.',
        ),
      ),
      hasDrift: v.pipe(
        v.array(v.boolean()),
        v.description(
          'Whether Arima model fitted with drift or not. It is always false when d is not 1.',
        ),
        v.metadata({ deprecated: true }),
      ),
      nonSeasonalOrder: v.pipe(
        v.array(ArimaOrderSchema),
        v.description('Non-seasonal order.'),
        v.metadata({ deprecated: true }),
      ),
      seasonalPeriods: v.pipe(
        v.array(
          v.picklist([
            'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
            'NO_SEASONALITY',
            'DAILY',
            'WEEKLY',
            'MONTHLY',
            'QUARTERLY',
            'YEARLY',
          ]),
        ),
        v.description(
          'Seasonal periods. Repeated because multiple periods are supported for one time series.',
        ),
        v.metadata({ deprecated: true }),
      ),
      timeSeriesId: v.pipe(
        v.array(v.string()),
        v.description('Id to differentiate different time series for the large-scale case.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Model evaluation metrics for ARIMA forecasting models.'),
)

export type ArimaForecastingMetrics = v.InferOutput<typeof ArimaForecastingMetricsSchema>

export const ArimaModelInfoSchema = v.pipe(
  v.partial(
    v.object({
      arimaCoefficients: v.pipe(ArimaCoefficientsSchema, v.description('Arima coefficients.')),
      arimaFittingMetrics: v.pipe(
        ArimaFittingMetricsSchema,
        v.description('Arima fitting metrics.'),
      ),
      hasDrift: v.pipe(
        v.boolean(),
        v.description(
          'Whether Arima model fitted with drift or not. It is always false when d is not 1.',
        ),
      ),
      hasHolidayEffect: v.pipe(
        v.boolean(),
        v.description('If true, holiday_effect is a part of time series decomposition result.'),
      ),
      hasSpikesAndDips: v.pipe(
        v.boolean(),
        v.description('If true, spikes_and_dips is a part of time series decomposition result.'),
      ),
      hasStepChanges: v.pipe(
        v.boolean(),
        v.description('If true, step_changes is a part of time series decomposition result.'),
      ),
      nonSeasonalOrder: v.pipe(ArimaOrderSchema, v.description('Non-seasonal order.')),
      seasonalPeriods: v.pipe(
        v.array(
          v.picklist([
            'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
            'NO_SEASONALITY',
            'DAILY',
            'WEEKLY',
            'MONTHLY',
            'QUARTERLY',
            'YEARLY',
          ]),
        ),
        v.description(
          'Seasonal periods. Repeated because multiple periods are supported for one time series.',
        ),
      ),
      timeSeriesId: v.pipe(
        v.string(),
        v.description(
          'The time_series_id value for this time series. It will be one of the unique values from the time_series_id_column specified during ARIMA model training. Only present when time_series_id_column training option was used.',
        ),
      ),
      timeSeriesIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The tuple of time_series_ids identifying this time series. It will be one of the unique tuples of values present in the time_series_id_columns specified during ARIMA model training. Only present when time_series_id_columns training option was used and the order of values here are same as the order of time_series_id_columns.',
        ),
      ),
    }),
  ),
  v.description('Arima model information.'),
)

export type ArimaModelInfo = v.InferOutput<typeof ArimaModelInfoSchema>

export const ArimaResultSchema = v.pipe(
  v.partial(
    v.object({
      arimaModelInfo: v.pipe(
        v.array(ArimaModelInfoSchema),
        v.description(
          'This message is repeated because there are multiple arima models fitted in auto-arima. For non-auto-arima model, its size is one.',
        ),
      ),
      seasonalPeriods: v.pipe(
        v.array(
          v.picklist([
            'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
            'NO_SEASONALITY',
            'DAILY',
            'WEEKLY',
            'MONTHLY',
            'QUARTERLY',
            'YEARLY',
          ]),
        ),
        v.description(
          'Seasonal periods. Repeated because multiple periods are supported for one time series.',
        ),
      ),
    }),
  ),
  v.description(
    '(Auto-)arima fitting result. Wrap everything in ArimaResult for easier refactoring if we want to use model-specific iteration results.',
  ),
)

export type ArimaResult = v.InferOutput<typeof ArimaResultSchema>

export const AuditLogConfigSchema = v.pipe(
  v.partial(
    v.object({
      exemptedMembers: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
        ),
      ),
      logType: v.pipe(
        v.picklist(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']),
        v.description('The log type that this config enables.'),
      ),
    }),
  ),
  v.description(
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  ),
)

export type AuditLogConfig = v.InferOutput<typeof AuditLogConfigSchema>

export const AuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfigs: v.pipe(
        v.array(AuditLogConfigSchema),
        v.description('The configuration for logging of each type of permission.'),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  ),
)

export type AuditConfig = v.InferOutput<typeof AuditConfigSchema>

export const AvroOptionsSchema = v.pipe(
  v.partial(
    v.object({
      useAvroLogicalTypes: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If sourceFormat is set to "AVRO", indicates whether to interpret logical types as the corresponding BigQuery data type (for example, TIMESTAMP), instead of using the raw type (for example, INTEGER).',
        ),
      ),
    }),
  ),
  v.description('Options for external data sources.'),
)

export type AvroOptions = v.InferOutput<typeof AvroOptionsSchema>

export const BiEngineReasonSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist([
          'CODE_UNSPECIFIED',
          'NO_RESERVATION',
          'INSUFFICIENT_RESERVATION',
          'UNSUPPORTED_SQL_TEXT',
          'INPUT_TOO_LARGE',
          'OTHER_REASON',
          'TABLE_EXCLUDED',
        ]),
        v.description(
          'Output only. High-level BI Engine reason for partial or disabled acceleration',
        ),
        v.metadata({ readOnly: true }),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'Output only. Free form human-readable reason for partial or disabled acceleration.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Reason why BI Engine didn't accelerate the query (or sub-query)."),
)

export type BiEngineReason = v.InferOutput<typeof BiEngineReasonSchema>

export const BiEngineStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      accelerationMode: v.pipe(
        v.picklist([
          'BI_ENGINE_ACCELERATION_MODE_UNSPECIFIED',
          'BI_ENGINE_DISABLED',
          'PARTIAL_INPUT',
          'FULL_INPUT',
          'FULL_QUERY',
        ]),
        v.description(
          'Output only. Specifies which mode of BI Engine acceleration was performed (if any).',
        ),
        v.metadata({ readOnly: true }),
      ),
      biEngineMode: v.pipe(
        v.picklist(['ACCELERATION_MODE_UNSPECIFIED', 'DISABLED', 'PARTIAL', 'FULL']),
        v.description(
          'Output only. Specifies which mode of BI Engine acceleration was performed (if any).',
        ),
        v.metadata({ readOnly: true }),
      ),
      biEngineReasons: v.pipe(
        v.array(BiEngineReasonSchema),
        v.description(
          'In case of DISABLED or PARTIAL bi_engine_mode, these contain the explanatory reasons as to why BI Engine could not accelerate. In case the full query was accelerated, this field is not populated.',
        ),
      ),
    }),
  ),
  v.description('Statistics for a BI Engine specific query. Populated as part of JobStatistics2'),
)

export type BiEngineStatistics = v.InferOutput<typeof BiEngineStatisticsSchema>

export const BigLakeConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      connectionId: v.pipe(
        v.string(),
        v.description(
          'Required. The connection specifying the credentials to be used to read and write to external storage, such as Cloud Storage. The connection_id can have the form "<project\\_id>.<location\\_id>.<connection\\_id>" or "projects/<project\\_id>/locations/<location\\_id>/connections/<connection\\_id>".',
        ),
      ),
      fileFormat: v.pipe(
        v.picklist(['FILE_FORMAT_UNSPECIFIED', 'PARQUET']),
        v.description('Required. The file format the table data is stored in.'),
      ),
      storageUri: v.pipe(
        v.string(),
        v.description(
          'Required. The fully qualified location prefix of the external folder where table data is stored. The \'*\' wildcard character is not allowed. The URI should be in the format "gs://bucket/path_to_table/"',
        ),
      ),
      tableFormat: v.pipe(
        v.picklist(['TABLE_FORMAT_UNSPECIFIED', 'ICEBERG']),
        v.description('Required. The table format the metadata only snapshots are stored in.'),
      ),
    }),
  ),
  v.description('Configuration for BigLake managed tables.'),
)

export type BigLakeConfiguration = v.InferOutput<typeof BigLakeConfigurationSchema>

export const BigQueryModelTrainingSchema = v.partial(
  v.object({
    currentIteration: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Deprecated.'),
    ),
    expectedTotalIterations: v.pipe(v.string(), v.description('Deprecated.')),
  }),
)

export type BigQueryModelTraining = v.InferOutput<typeof BigQueryModelTrainingSchema>

export const BigtableColumnSchema = v.pipe(
  v.partial(
    v.object({
      encoding: v.pipe(
        v.string(),
        v.description(
          "Optional. The encoding of the values when the type is not STRING. Acceptable encoding values are: TEXT - indicates values are alphanumeric text strings. BINARY - indicates values are encoded using HBase Bytes.toBytes family of functions. 'encoding' can also be set at the column family level. However, the setting at this level takes precedence if 'encoding' is set at both levels.",
        ),
      ),
      fieldName: v.pipe(
        v.string(),
        v.description(
          'Optional. If the qualifier is not a valid BigQuery field identifier i.e. does not match a-zA-Z*, a valid identifier must be provided as the column field name and is used as field name in queries.',
        ),
      ),
      onlyReadLatest: v.pipe(
        v.boolean(),
        v.description(
          "Optional. If this is set, only the latest version of value in this column are exposed. 'onlyReadLatest' can also be set at the column family level. However, the setting at this level takes precedence if 'onlyReadLatest' is set at both levels.",
        ),
      ),
      qualifierEncoded: v.pipe(
        v.string(),
        v.description(
          '[Required] Qualifier of the column. Columns in the parent column family that has this exact qualifier are exposed as . field. If the qualifier is valid UTF-8 string, it can be specified in the qualifier_string field. Otherwise, a base-64 encoded value must be set to qualifier_encoded. The column field name is the same as the column qualifier. However, if the qualifier is not a valid BigQuery field identifier i.e. does not match a-zA-Z*, a valid identifier must be provided as field_name.',
        ),
      ),
      qualifierString: v.pipe(v.string(), v.description('Qualifier string.')),
      type: v.pipe(
        v.string(),
        v.description(
          "Optional. The type to convert the value in cells of this column. The values are expected to be encoded using HBase Bytes.toBytes function when using the BINARY encoding value. Following BigQuery types are allowed (case-sensitive): * BYTES * STRING * INTEGER * FLOAT * BOOLEAN * JSON Default type is BYTES. 'type' can also be set at the column family level. However, the setting at this level takes precedence if 'type' is set at both levels.",
        ),
      ),
    }),
  ),
  v.description('Information related to a Bigtable column.'),
)

export type BigtableColumn = v.InferOutput<typeof BigtableColumnSchema>

export const BigtableColumnFamilySchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(BigtableColumnSchema),
        v.description(
          'Optional. Lists of columns that should be exposed as individual fields as opposed to a list of (column name, value) pairs. All columns whose qualifier matches a qualifier in this list can be accessed as .. Other columns can be accessed as a list through .Column field.',
        ),
      ),
      encoding: v.pipe(
        v.string(),
        v.description(
          "Optional. The encoding of the values when the type is not STRING. Acceptable encoding values are: TEXT - indicates values are alphanumeric text strings. BINARY - indicates values are encoded using HBase Bytes.toBytes family of functions. This can be overridden for a specific column by listing that column in 'columns' and specifying an encoding for it.",
        ),
      ),
      familyId: v.pipe(v.string(), v.description('Identifier of the column family.')),
      onlyReadLatest: v.pipe(
        v.boolean(),
        v.description(
          "Optional. If this is set only the latest version of value are exposed for all columns in this column family. This can be overridden for a specific column by listing that column in 'columns' and specifying a different setting for that column.",
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          "Optional. The type to convert the value in cells of this column family. The values are expected to be encoded using HBase Bytes.toBytes function when using the BINARY encoding value. Following BigQuery types are allowed (case-sensitive): * BYTES * STRING * INTEGER * FLOAT * BOOLEAN * JSON Default type is BYTES. This can be overridden for a specific column by listing that column in 'columns' and specifying a type for it.",
        ),
      ),
    }),
  ),
  v.description('Information related to a Bigtable column family.'),
)

export type BigtableColumnFamily = v.InferOutput<typeof BigtableColumnFamilySchema>

export const BigtableOptionsSchema = v.pipe(
  v.partial(
    v.object({
      columnFamilies: v.pipe(
        v.array(BigtableColumnFamilySchema),
        v.description(
          "Optional. List of column families to expose in the table schema along with their types. This list restricts the column families that can be referenced in queries and specifies their value types. You can use this list to do type conversions - see the 'type' field for more details. If you leave this list empty, all column families are present in the table schema and their values are read as BYTES. During a query only the column families referenced in that query are read from Bigtable.",
        ),
      ),
      ignoreUnspecifiedColumnFamilies: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If field is true, then the column families that are not specified in columnFamilies list are not exposed in the table schema. Otherwise, they are read with BYTES type values. The default value is false.',
        ),
      ),
      outputColumnFamiliesAsJson: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If field is true, then each column family will be read as a single JSON column. Otherwise they are read as a repeated cell structure containing timestamp/value tuples. The default value is false.',
        ),
      ),
      readRowkeyAsString: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If field is true, then the rowkey column families will be read and converted to string. Otherwise they are read with BYTES type values and users need to manually cast them with CAST if necessary. The default value is false.',
        ),
      ),
    }),
  ),
  v.description('Options specific to Google Cloud Bigtable data sources.'),
)

export type BigtableOptions = v.InferOutput<typeof BigtableOptionsSchema>

export const BinaryConfusionMatrixSchema = v.pipe(
  v.partial(
    v.object({
      accuracy: v.pipe(
        v.number(),
        v.description('The fraction of predictions given the correct label.'),
      ),
      f1Score: v.pipe(
        v.number(),
        v.description('The equally weighted average of recall and precision.'),
      ),
      falseNegatives: v.pipe(
        v.string(),
        v.description('Number of false samples predicted as false.'),
      ),
      falsePositives: v.pipe(
        v.string(),
        v.description('Number of false samples predicted as true.'),
      ),
      positiveClassThreshold: v.pipe(
        v.number(),
        v.description('Threshold value used when computing each of the following metric.'),
      ),
      precision: v.pipe(
        v.number(),
        v.description(
          'The fraction of actual positive predictions that had positive actual labels.',
        ),
      ),
      recall: v.pipe(
        v.number(),
        v.description(
          'The fraction of actual positive labels that were given a positive prediction.',
        ),
      ),
      trueNegatives: v.pipe(
        v.string(),
        v.description('Number of true samples predicted as false.'),
      ),
      truePositives: v.pipe(v.string(), v.description('Number of true samples predicted as true.')),
    }),
  ),
  v.description('Confusion matrix for binary classification models.'),
)

export type BinaryConfusionMatrix = v.InferOutput<typeof BinaryConfusionMatrixSchema>

export const BinaryClassificationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      aggregateClassificationMetrics: v.pipe(
        AggregateClassificationMetricsSchema,
        v.description('Aggregate classification metrics.'),
      ),
      binaryConfusionMatrixList: v.pipe(
        v.array(BinaryConfusionMatrixSchema),
        v.description('Binary confusion matrix at multiple thresholds.'),
      ),
      negativeLabel: v.pipe(v.string(), v.description('Label representing the negative class.')),
      positiveLabel: v.pipe(v.string(), v.description('Label representing the positive class.')),
    }),
  ),
  v.description('Evaluation metrics for binary classification/classifier models.'),
)

export type BinaryClassificationMetrics = v.InferOutput<typeof BinaryClassificationMetricsSchema>

export const ExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        ExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const BqmlIterationResultSchema = v.partial(
  v.object({
    durationMs: v.pipe(v.string(), v.description('Deprecated.')),
    evalLoss: v.pipe(v.number(), v.description('Deprecated.')),
    index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Deprecated.'),
    ),
    learnRate: v.pipe(v.number(), v.description('Deprecated.')),
    trainingLoss: v.pipe(v.number(), v.description('Deprecated.')),
  }),
)

export type BqmlIterationResult = v.InferOutput<typeof BqmlIterationResultSchema>

export const BqmlTrainingRunSchema = v.partial(
  v.object({
    iterationResults: v.pipe(v.array(BqmlIterationResultSchema), v.description('Deprecated.')),
    startTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Deprecated.'),
    ),
    state: v.pipe(v.string(), v.description('Deprecated.')),
    trainingOptions: v.pipe(
      v.partial(
        v.object({
          earlyStop: v.boolean(),
          l1Reg: v.number(),
          l2Reg: v.number(),
          learnRate: v.number(),
          learnRateStrategy: v.string(),
          lineSearchInitLearnRate: v.number(),
          maxIteration: v.string(),
          minRelProgress: v.number(),
          warmStart: v.boolean(),
        }),
      ),
      v.description('Deprecated.'),
    ),
  }),
)

export type BqmlTrainingRun = v.InferOutput<typeof BqmlTrainingRunSchema>

export const CategoryCountSchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(v.string(), v.description('The name of category.')),
      count: v.pipe(
        v.string(),
        v.description('The count of training samples matching the category within the cluster.'),
      ),
    }),
  ),
  v.description('Represents the count of a single category within the cluster.'),
)

export type CategoryCount = v.InferOutput<typeof CategoryCountSchema>

export const CategoricalValueSchema = v.pipe(
  v.partial(
    v.object({
      categoryCounts: v.pipe(
        v.array(CategoryCountSchema),
        v.description(
          'Counts of all categories for the categorical feature. If there are more than ten categories, we return top ten (by count) and return one more CategoryCount with category "_OTHER_" and count as aggregate counts of remaining categories.',
        ),
      ),
    }),
  ),
  v.description('Representative value of a categorical feature.'),
)

export type CategoricalValue = v.InferOutput<typeof CategoricalValueSchema>

export const TableReferenceSchema = v.partial(
  v.object({
    datasetId: v.pipe(
      v.string(),
      v.description('Required. The ID of the dataset containing this table.'),
    ),
    projectId: v.pipe(
      v.string(),
      v.description('Required. The ID of the project containing this table.'),
    ),
    tableId: v.pipe(
      v.string(),
      v.description(
        'Required. The ID of the table. The ID can contain Unicode characters in category L (letter), M (mark), N (number), Pc (connector, including underscore), Pd (dash), and Zs (space). For more information, see [General Category](https://wikipedia.org/wiki/Unicode_character_property#General_Category). The maximum length is 1,024 characters. Certain operations allow suffixing of the table ID with a partition decorator, such as `sample_table$20190123`.',
      ),
    ),
  }),
)

export type TableReference = v.InferOutput<typeof TableReferenceSchema>

export const CloneDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      baseTableReference: v.pipe(
        TableReferenceSchema,
        v.description('Required. Reference describing the ID of the table that was cloned.'),
      ),
      cloneTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Required. The time at which the base table was cloned. This value is reported in the JSON response using RFC3339 format.',
        ),
      ),
    }),
  ),
  v.description('Information about base table and clone time of a table clone.'),
)

export type CloneDefinition = v.InferOutput<typeof CloneDefinitionSchema>

export const FeatureValueSchema = v.pipe(
  v.partial(
    v.object({
      categoricalValue: v.pipe(
        CategoricalValueSchema,
        v.description('The categorical feature value.'),
      ),
      featureColumn: v.pipe(v.string(), v.description('The feature column name.')),
      numericalValue: v.pipe(
        v.number(),
        v.description('The numerical feature value. This is the centroid value for this feature.'),
      ),
    }),
  ),
  v.description('Representative value of a single feature within the cluster.'),
)

export type FeatureValue = v.InferOutput<typeof FeatureValueSchema>

export const ClusterSchema = v.pipe(
  v.partial(
    v.object({
      centroidId: v.pipe(v.string(), v.description('Centroid id.')),
      count: v.pipe(
        v.string(),
        v.description('Count of training data rows that were assigned to this cluster.'),
      ),
      featureValues: v.pipe(
        v.array(FeatureValueSchema),
        v.description('Values of highly variant features for this cluster.'),
      ),
    }),
  ),
  v.description('Message containing the information about one cluster.'),
)

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const ClusterInfoSchema = v.pipe(
  v.partial(
    v.object({
      centroidId: v.pipe(v.string(), v.description('Centroid id.')),
      clusterRadius: v.pipe(
        v.number(),
        v.description(
          'Cluster radius, the average distance from centroid to each point assigned to the cluster.',
        ),
      ),
      clusterSize: v.pipe(
        v.string(),
        v.description('Cluster size, the total number of points assigned to the cluster.'),
      ),
    }),
  ),
  v.description('Information about a single cluster for clustering model.'),
)

export type ClusterInfo = v.InferOutput<typeof ClusterInfoSchema>

export const ClusteringSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.array(v.string()),
        v.description(
          'One or more fields on which data should be clustered. Only top-level, non-repeated, simple-type fields are supported. The ordering of the clustering fields should be prioritized from most to least important for filtering purposes. Additional information on limitations can be found here: https://cloud.google.com/bigquery/docs/creating-clustered-tables#limitations',
        ),
      ),
    }),
  ),
  v.description('Configures table clustering.'),
)

export type Clustering = v.InferOutput<typeof ClusteringSchema>

export const ClusteringMetricsSchema = v.pipe(
  v.partial(
    v.object({
      clusters: v.pipe(v.array(ClusterSchema), v.description('Information for all clusters.')),
      daviesBouldinIndex: v.pipe(v.number(), v.description('Davies-Bouldin index.')),
      meanSquaredDistance: v.pipe(
        v.number(),
        v.description('Mean of squared distances between each sample to its cluster centroid.'),
      ),
    }),
  ),
  v.description('Evaluation metrics for clustering models.'),
)

export type ClusteringMetrics = v.InferOutput<typeof ClusteringMetricsSchema>

export const EntrySchema = v.pipe(
  v.partial(
    v.object({
      itemCount: v.pipe(
        v.string(),
        v.description('Number of items being predicted as this label.'),
      ),
      predictedLabel: v.pipe(
        v.string(),
        v.description(
          'The predicted label. For confidence_threshold > 0, we will also add an entry indicating the number of items under the confidence threshold.',
        ),
      ),
    }),
  ),
  v.description('A single entry in the confusion matrix.'),
)

export type Entry = v.InferOutput<typeof EntrySchema>

export const RowSchema = v.pipe(
  v.partial(
    v.object({
      actualLabel: v.pipe(v.string(), v.description('The original label of this row.')),
      entries: v.pipe(
        v.array(EntrySchema),
        v.description('Info describing predicted label distribution.'),
      ),
    }),
  ),
  v.description('A single row in the confusion matrix.'),
)

export type Row = v.InferOutput<typeof RowSchema>

export const ConfusionMatrixSchema = v.pipe(
  v.partial(
    v.object({
      confidenceThreshold: v.pipe(
        v.number(),
        v.description(
          'Confidence threshold used when computing the entries of the confusion matrix.',
        ),
      ),
      rows: v.pipe(v.array(RowSchema), v.description('One row per actual label.')),
    }),
  ),
  v.description('Confusion matrix for multi-class classification models.'),
)

export type ConfusionMatrix = v.InferOutput<typeof ConfusionMatrixSchema>

export const ConnectionPropertySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('The key of the property to set.')),
      value: v.pipe(v.string(), v.description('The value of the property to set.')),
    }),
  ),
  v.description(
    'A connection-level property to customize query behavior. Under JDBC, these correspond directly to connection properties passed to the DriverManager. Under ODBC, these correspond to properties in the connection string. Currently supported connection properties: * **dataset_project_id**: represents the default project for datasets that are used in the query. Setting the system variable `@@dataset_project_id` achieves the same behavior. For more information about system variables, see: https://cloud.google.com/bigquery/docs/reference/system-variables * **time_zone**: represents the default timezone used to run the query. * **session_id**: associates the query with a given session. * **query_label**: associates the query with a given job label. If set, all subsequent queries in a script or session will have this label. For the format in which a you can specify a query label, see labels in the JobConfiguration resource type: https://cloud.google.com/bigquery/docs/reference/rest/v2/Job#jobconfiguration Additional properties are allowed, but ignored. Specifying multiple connection properties with the same key returns an error.',
  ),
)

export type ConnectionProperty = v.InferOutput<typeof ConnectionPropertySchema>

export const CsvOptionsSchema = v.pipe(
  v.object({
    allowJaggedRows: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates if BigQuery should accept rows that are missing trailing optional columns. If true, BigQuery treats missing trailing columns as null values. If false, records with missing trailing columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false.',
        ),
      ),
    ),
    allowQuotedNewlines: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates if BigQuery should allow quoted data sections that contain newline characters in a CSV file. The default value is false.',
        ),
      ),
    ),
    encoding: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The character encoding of the data. The supported values are UTF-8, ISO-8859-1, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8. BigQuery decodes the data after the raw, binary data has been split using the values of the quote and fieldDelimiter properties.',
        ),
      ),
    ),
    fieldDelimiter: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The separator character for fields in a CSV file. The separator is interpreted as a single byte. For files encoded in ISO-8859-1, any single character can be used as a separator. For files encoded in UTF-8, characters represented in decimal range 1-127 (U+0001-U+007F) can be used without any modification. UTF-8 characters encoded with multiple bytes (i.e. U+0080 and above) will have only the first byte used for separating fields. The remaining bytes will be treated as a part of the field. BigQuery also supports the escape sequence "\\t" (U+0009) to specify a tab separator. The default value is comma (",", U+002C).',
        ),
      ),
    ),
    nullMarker: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Optional] A custom string that will represent a NULL value in CSV import data.',
        ),
      ),
    ),
    preserveAsciiControlCharacters: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Optional. Indicates if the embedded ASCII control characters (the first 32 characters in the ASCII-table, from '\\x00' to '\\x1F') are preserved.",
        ),
      ),
    ),
    quote: v.pipe(
      v.optional(v.pipe(v.string(), v.regex(/.?/)), '"'),
      v.description(
        'Optional. The value that is used to quote data sections in a CSV file. BigQuery converts the string to ISO-8859-1 encoding, and then uses the first byte of the encoded string to split the data in its raw, binary state. The default value is a double-quote ("). If your data does not contain quoted sections, set the property value to an empty string. If your data contains quoted newline characters, you must also set the allowQuotedNewlines property to true. To include the specific quote character within a quoted value, precede it with an additional matching quote character. For example, if you want to escape the default character \' " \', use \' "" \'.',
      ),
    ),
    skipLeadingRows: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The number of rows at the top of a CSV file that BigQuery will skip when reading the data. The default value is 0. This property is useful if you have header rows in the file that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
        ),
      ),
    ),
  }),
  v.description('Information related to a CSV data source.'),
)

export type CsvOptions = v.InferOutput<typeof CsvOptionsSchema>

export const DataFormatOptionsSchema = v.pipe(
  v.partial(
    v.object({
      useInt64Timestamp: v.pipe(
        v.boolean(),
        v.description('Optional. Output timestamp as usec int64. Default is false.'),
      ),
    }),
  ),
  v.description('Options for data format adjustments.'),
)

export type DataFormatOptions = v.InferOutput<typeof DataFormatOptionsSchema>

export const DataMaskingStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      dataMaskingApplied: v.pipe(
        v.boolean(),
        v.description('Whether any accessed data was protected by the data masking.'),
      ),
    }),
  ),
  v.description('Statistics for data-masking.'),
)

export type DataMaskingStatistics = v.InferOutput<typeof DataMaskingStatisticsSchema>

export const DataSplitResultSchema = v.pipe(
  v.partial(
    v.object({
      evaluationTable: v.pipe(
        TableReferenceSchema,
        v.description('Table reference of the evaluation data after split.'),
      ),
      testTable: v.pipe(
        TableReferenceSchema,
        v.description('Table reference of the test data after split.'),
      ),
      trainingTable: v.pipe(
        TableReferenceSchema,
        v.description('Table reference of the training data after split.'),
      ),
    }),
  ),
  v.description(
    'Data split result. This contains references to the training and evaluation data tables that were used to train the model.',
  ),
)

export type DataSplitResult = v.InferOutput<typeof DataSplitResultSchema>

export const DatasetReferenceSchema = v.partial(
  v.object({
    datasetId: v.pipe(
      v.string(),
      v.description(
        'Required. A unique ID for this dataset, without the project name. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 1,024 characters.',
      ),
    ),
    projectId: v.pipe(
      v.string(),
      v.description('Optional. The ID of the project containing this dataset.'),
    ),
  }),
)

export type DatasetReference = v.InferOutput<typeof DatasetReferenceSchema>

export const DatasetAccessEntrySchema = v.pipe(
  v.partial(
    v.object({
      dataset: v.pipe(DatasetReferenceSchema, v.description('The dataset this entry applies to')),
      targetTypes: v.pipe(
        v.array(v.picklist(['TARGET_TYPE_UNSPECIFIED', 'VIEWS', 'ROUTINES'])),
        v.description(
          'Which resources in the dataset this entry applies to. Currently, only views are supported, but additional target types may be added in the future.',
        ),
      ),
    }),
  ),
  v.description(
    'Grants all resources of particular types in a particular dataset read access to the current dataset. Similar to how individually authorized views work, updates to any resource granted through its dataset (including creation of new resources) requires read permission to referenced resources, plus write permission to the authorizing dataset.',
  ),
)

export type DatasetAccessEntry = v.InferOutput<typeof DatasetAccessEntrySchema>

export const RoutineReferenceSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.pipe(
        v.string(),
        v.description('Required. The ID of the dataset containing this routine.'),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Required. The ID of the project containing this routine.'),
      ),
      routineId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID of the routine. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 256 characters.',
        ),
      ),
    }),
  ),
  v.description('Id path of a routine.'),
)

export type RoutineReference = v.InferOutput<typeof RoutineReferenceSchema>

export const EncryptionConfigurationSchema = v.partial(
  v.object({
    kmsKeyName: v.pipe(
      v.string(),
      v.description(
        'Optional. Describes the Cloud KMS encryption key that will be used to protect destination BigQuery table. The BigQuery Service Account associated with your project requires access to this encryption key.',
      ),
    ),
  }),
)

export type EncryptionConfiguration = v.InferOutput<typeof EncryptionConfigurationSchema>

export const ExternalDatasetReferenceSchema = v.pipe(
  v.partial(
    v.object({
      connection: v.pipe(
        v.string(),
        v.description(
          'Required. The connection id that is used to access the external_source. Format: projects/{project_id}/locations/{location_id}/connections/{connection_id}',
        ),
      ),
      externalSource: v.pipe(
        v.string(),
        v.description('Required. External source that backs this dataset.'),
      ),
    }),
  ),
  v.description('Configures the access a dataset defined in an external metadata storage.'),
)

export type ExternalDatasetReference = v.InferOutput<typeof ExternalDatasetReferenceSchema>

export const LinkedDatasetSourceSchema = v.pipe(
  v.partial(
    v.object({
      sourceDataset: v.pipe(
        DatasetReferenceSchema,
        v.description('The source dataset reference contains project numbers and not project ids.'),
      ),
    }),
  ),
  v.description('A dataset source type which refers to another BigQuery dataset.'),
)

export type LinkedDatasetSource = v.InferOutput<typeof LinkedDatasetSourceSchema>

export const DatasetSchema = v.object({
  access: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              dataset: v.pipe(
                DatasetAccessEntrySchema,
                v.description(
                  '[Pick one] A grant authorizing all resources of a particular type in a particular dataset access to this dataset. Only views are supported for now. The role field is not required when this field is set. If that dataset is deleted and re-created, its access needs to be granted again via an update operation.',
                ),
              ),
              domain: v.pipe(
                v.string(),
                v.description(
                  '[Pick one] A domain to grant access to. Any users signed in with the domain specified will be granted the specified access. Example: "example.com". Maps to IAM policy member "domain:DOMAIN".',
                ),
              ),
              groupByEmail: v.pipe(
                v.string(),
                v.description(
                  '[Pick one] An email address of a Google Group to grant access to. Maps to IAM policy member "group:GROUP".',
                ),
              ),
              iamMember: v.pipe(
                v.string(),
                v.description(
                  "[Pick one] Some other type of member that appears in the IAM Policy but isn't a user, group, domain, or special group.",
                ),
              ),
              role: v.pipe(
                v.string(),
                v.description(
                  'An IAM role ID that should be granted to the user, group, or domain specified in this access entry. The following legacy mappings will be applied: OWNER <=> roles/bigquery.dataOwner WRITER <=> roles/bigquery.dataEditor READER <=> roles/bigquery.dataViewer This field will accept any of the above formats, but will return only the legacy format. For example, if you set this field to "roles/bigquery.dataOwner", it will be returned back as "OWNER".',
                ),
              ),
              routine: v.pipe(
                RoutineReferenceSchema,
                v.description(
                  '[Pick one] A routine from a different dataset to grant access to. Queries executed against that routine will have read access to views/tables/routines in this dataset. Only UDF is supported for now. The role field is not required when this field is set. If that routine is updated by any user, access to the routine needs to be granted again via an update operation.',
                ),
              ),
              specialGroup: v.pipe(
                v.string(),
                v.description(
                  '[Pick one] A special group to grant access to. Possible values include: projectOwners: Owners of the enclosing project. projectReaders: Readers of the enclosing project. projectWriters: Writers of the enclosing project. allAuthenticatedUsers: All authenticated BigQuery users. Maps to similarly-named IAM members.',
                ),
              ),
              userByEmail: v.pipe(
                v.string(),
                v.description(
                  '[Pick one] An email address of a user to grant access to. For example: fred@example.com. Maps to IAM policy member "user:EMAIL" or "serviceAccount:EMAIL".',
                ),
              ),
              view: v.pipe(
                TableReferenceSchema,
                v.description(
                  '[Pick one] A view from a different dataset to grant access to. Queries executed against that view will have read access to views/tables/routines in this dataset. The role field is not required when this field is set. If that view is updated by any user, access to the view needs to be granted again via an update operation.',
                ),
              ),
            }),
          ),
          v.description('An object that defines dataset access for an entity.'),
        ),
      ),
      v.description(
        'Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER;',
      ),
    ),
  ),
  creationTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The time when this dataset was created, in milliseconds since the epoch.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  datasetReference: v.optional(
    v.pipe(
      DatasetReferenceSchema,
      v.description('Required. A reference that identifies the dataset.'),
    ),
  ),
  defaultCollation: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
      ),
    ),
  ),
  defaultEncryptionConfiguration: v.optional(
    v.pipe(
      EncryptionConfigurationSchema,
      v.description(
        'The default encryption key for all tables in the dataset. Once this property is set, all newly-created partitioned tables in the dataset will have encryption key set to this value, unless table creation request (or query) overrides the key.',
      ),
    ),
  ),
  defaultPartitionExpirationMs: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.',
      ),
    ),
  ),
  defaultRoundingMode: v.optional(
    v.pipe(
      v.picklist(['ROUNDING_MODE_UNSPECIFIED', 'ROUND_HALF_AWAY_FROM_ZERO', 'ROUND_HALF_EVEN']),
      v.description(
        "Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.",
      ),
    ),
  ),
  defaultTableExpirationMs: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.",
      ),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('Optional. A user-friendly description of the dataset.')),
  ),
  etag: v.optional(
    v.pipe(
      v.string(),
      v.description('Output only. A hash of the resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  externalDatasetReference: v.optional(
    v.pipe(
      ExternalDatasetReferenceSchema,
      v.description(
        'Optional. Reference to a read-only external dataset defined in data catalogs outside of BigQuery. Filled out when the dataset type is EXTERNAL.',
      ),
    ),
  ),
  friendlyName: v.optional(
    v.pipe(v.string(), v.description('Optional. A descriptive name for the dataset.')),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  isCaseInsensitive: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.',
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'bigquery#dataset'),
    v.description('Output only. The resource type.'),
    v.metadata({ readOnly: true }),
  ),
  labels: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See Creating and Updating Dataset Labels for more information.',
      ),
    ),
  ),
  lastModifiedTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The date when this dataset was last modified, in milliseconds since the epoch.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  linkedDatasetSource: v.optional(
    v.pipe(
      LinkedDatasetSourceSchema,
      v.description(
        'Optional. The source dataset reference when the dataset is of type LINKED. For all other dataset types it is not set. This field cannot be updated once it is set. Any attempt to update this field using Update and Patch API Operations will be ignored.',
      ),
    ),
  ),
  location: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
      ),
    ),
  ),
  maxTimeTravelHours: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.',
      ),
    ),
  ),
  satisfiesPzi: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Output only. Reserved for future use.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  satisfiesPzs: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Output only. Reserved for future use.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  selfLink: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  storageBillingModel: v.optional(
    v.pipe(
      v.picklist(['STORAGE_BILLING_MODEL_UNSPECIFIED', 'LOGICAL', 'PHYSICAL']),
      v.description('Optional. Updates storage_billing_model for the dataset.'),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              tagKey: v.pipe(
                v.string(),
                v.description(
                  'Required. The namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is org id.',
                ),
              ),
              tagValue: v.pipe(
                v.string(),
                v.description(
                  'Required. The friendly short name of the tag value, e.g. "production".',
                ),
              ),
            }),
          ),
          v.description(
            'A global tag managed by Resource Manager. https://cloud.google.com/iam/docs/tags-access-control#definitions',
          ),
        ),
      ),
      v.description('Output only. Tags for the Dataset.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog. -- *BIGLAKE_METASTORE - dataset that references a database created in BigLakeMetastore service. --',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const DatasetListSchema = v.pipe(
  v.object({
    datasets: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                datasetReference: v.pipe(
                  DatasetReferenceSchema,
                  v.description(
                    "The dataset reference. Use this property to access specific parts of the dataset's ID, such as project ID or dataset ID.",
                  ),
                ),
                friendlyName: v.pipe(
                  v.string(),
                  v.description(
                    'An alternate name for the dataset. The friendly name is purely decorative in nature.',
                  ),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('The fully-qualified, unique, opaque ID of the dataset.'),
                ),
                kind: v.pipe(
                  v.string(),
                  v.description(
                    'The resource type. This property always returns the value "bigquery#dataset"',
                  ),
                ),
                labels: v.pipe(
                  v.record(v.string(), v.string()),
                  v.description(
                    'The labels associated with this dataset. You can use these to organize and group your datasets.',
                  ),
                ),
                location: v.pipe(
                  v.string(),
                  v.description('The geographic location where the dataset resides.'),
                ),
              }),
            ),
            v.description(
              'A dataset resource with only a subset of fields, to be returned in a list of datasets.',
            ),
          ),
        ),
        v.description(
          'An array of the dataset resources in the project. Each resource contains basic information. For full information about a particular dataset resource, use the Datasets: get method. This property is omitted when there are no datasets in the project.',
        ),
      ),
    ),
    etag: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Output only. A hash value of the results page. You can use this property to determine if the page has changed since the last request.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'bigquery#datasetList'),
      v.description(
        'Output only. The resource type. This property always returns the value "bigquery#datasetList"',
      ),
      v.metadata({ readOnly: true }),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A token that can be used to request the next results page. This property is omitted on the final results page.',
        ),
      ),
    ),
    unreachable: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'A list of skipped locations that were unreachable. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations. Example: "europe-west5"',
        ),
      ),
    ),
  }),
  v.description('Response format for a page of results when listing datasets.'),
)

export type DatasetList = v.InferOutput<typeof DatasetListSchema>

export const DestinationTablePropertiesSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. The description for the destination table. This will only be used if the destination table is newly created. If the table already exists and a value different than the current description is provided, the job will fail.',
        ),
      ),
      expirationTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Internal use only.'),
      ),
      friendlyName: v.pipe(
        v.string(),
        v.description(
          'Optional. Friendly name for the destination table. If the table already exists, it should be same as the existing friendly name.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. The labels associated with this table. You can use these to organize and group your tables. This will only be used if the destination table is newly created. If the table already exists and labels are different than the current labels are provided, the job will fail.',
        ),
      ),
    }),
  ),
  v.description('Properties for the destination table.'),
)

export type DestinationTableProperties = v.InferOutput<typeof DestinationTablePropertiesSchema>

export const DimensionalityReductionMetricsSchema = v.pipe(
  v.partial(
    v.object({
      totalExplainedVarianceRatio: v.pipe(
        v.number(),
        v.description(
          'Total percentage of variance explained by the selected principal components.',
        ),
      ),
    }),
  ),
  v.description('Model evaluation metrics for dimensionality reduction models.'),
)

export type DimensionalityReductionMetrics = v.InferOutput<
  typeof DimensionalityReductionMetricsSchema
>

export const DmlStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      deletedRowCount: v.pipe(
        v.string(),
        v.description(
          'Output only. Number of deleted Rows. populated by DML DELETE, MERGE and TRUNCATE statements.',
        ),
        v.metadata({ readOnly: true }),
      ),
      insertedRowCount: v.pipe(
        v.string(),
        v.description(
          'Output only. Number of inserted Rows. Populated by DML INSERT and MERGE statements',
        ),
        v.metadata({ readOnly: true }),
      ),
      updatedRowCount: v.pipe(
        v.string(),
        v.description(
          'Output only. Number of updated Rows. Populated by DML UPDATE and MERGE statements.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Detailed statistics for DML statements'),
)

export type DmlStatistics = v.InferOutput<typeof DmlStatisticsSchema>

export const DoubleCandidatesSchema = v.pipe(
  v.partial(
    v.object({
      candidates: v.pipe(
        v.array(v.number()),
        v.description('Candidates for the double parameter in increasing order.'),
      ),
    }),
  ),
  v.description('Discrete candidates of a double hyperparameter.'),
)

export type DoubleCandidates = v.InferOutput<typeof DoubleCandidatesSchema>

export const DoubleRangeSchema = v.pipe(
  v.partial(
    v.object({
      max: v.pipe(v.number(), v.description('Max value of the double parameter.')),
      min: v.pipe(v.number(), v.description('Min value of the double parameter.')),
    }),
  ),
  v.description('Range of a double hyperparameter.'),
)

export type DoubleRange = v.InferOutput<typeof DoubleRangeSchema>

export const DoubleHparamSearchSpaceSchema = v.pipe(
  v.partial(
    v.object({
      candidates: v.pipe(
        DoubleCandidatesSchema,
        v.description('Candidates of the double hyperparameter.'),
      ),
      range: v.pipe(DoubleRangeSchema, v.description('Range of the double hyperparameter.')),
    }),
  ),
  v.description('Search space for a double hyperparameter.'),
)

export type DoubleHparamSearchSpace = v.InferOutput<typeof DoubleHparamSearchSpaceSchema>

export const ErrorProtoSchema = v.pipe(
  v.partial(
    v.object({
      debugInfo: v.pipe(
        v.string(),
        v.description(
          'Debugging information. This property is internal to Google and should not be used.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description('Specifies where the error occurred, if present.'),
      ),
      message: v.pipe(v.string(), v.description('A human-readable description of the error.')),
      reason: v.pipe(v.string(), v.description('A short error code that summarizes the error.')),
    }),
  ),
  v.description('Error details.'),
)

export type ErrorProto = v.InferOutput<typeof ErrorProtoSchema>

export const MultiClassClassificationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      aggregateClassificationMetrics: v.pipe(
        AggregateClassificationMetricsSchema,
        v.description('Aggregate classification metrics.'),
      ),
      confusionMatrixList: v.pipe(
        v.array(ConfusionMatrixSchema),
        v.description('Confusion matrix at different thresholds.'),
      ),
    }),
  ),
  v.description('Evaluation metrics for multi-class classification/classifier models.'),
)

export type MultiClassClassificationMetrics = v.InferOutput<
  typeof MultiClassClassificationMetricsSchema
>

export const RankingMetricsSchema = v.pipe(
  v.partial(
    v.object({
      averageRank: v.pipe(
        v.number(),
        v.description(
          'Determines the goodness of a ranking by computing the percentile rank from the predicted confidence and dividing it by the original rank.',
        ),
      ),
      meanAveragePrecision: v.pipe(
        v.number(),
        v.description(
          'Calculates a precision per user for all the items by ranking them and then averages all the precisions across all the users.',
        ),
      ),
      meanSquaredError: v.pipe(
        v.number(),
        v.description(
          'Similar to the mean squared error computed in regression and explicit recommendation models except instead of computing the rating directly, the output from evaluate is computed against a preference which is 1 or 0 depending on if the rating exists or not.',
        ),
      ),
      normalizedDiscountedCumulativeGain: v.pipe(
        v.number(),
        v.description(
          'A metric to determine the goodness of a ranking calculated from the predicted confidence by comparing it to an ideal rank measured by the original ratings.',
        ),
      ),
    }),
  ),
  v.description(
    'Evaluation metrics used by weighted-ALS models specified by feedback_type=implicit.',
  ),
)

export type RankingMetrics = v.InferOutput<typeof RankingMetricsSchema>

export const RegressionMetricsSchema = v.pipe(
  v.partial(
    v.object({
      meanAbsoluteError: v.pipe(v.number(), v.description('Mean absolute error.')),
      meanSquaredError: v.pipe(v.number(), v.description('Mean squared error.')),
      meanSquaredLogError: v.pipe(v.number(), v.description('Mean squared log error.')),
      medianAbsoluteError: v.pipe(v.number(), v.description('Median absolute error.')),
      rSquared: v.pipe(
        v.number(),
        v.description('R^2 score. This corresponds to r2_score in ML.EVALUATE.'),
      ),
    }),
  ),
  v.description(
    'Evaluation metrics for regression and explicit feedback type matrix factorization models.',
  ),
)

export type RegressionMetrics = v.InferOutput<typeof RegressionMetricsSchema>

export const EvaluationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      arimaForecastingMetrics: v.pipe(
        ArimaForecastingMetricsSchema,
        v.description('Populated for ARIMA models.'),
      ),
      binaryClassificationMetrics: v.pipe(
        BinaryClassificationMetricsSchema,
        v.description('Populated for binary classification/classifier models.'),
      ),
      clusteringMetrics: v.pipe(
        ClusteringMetricsSchema,
        v.description('Populated for clustering models.'),
      ),
      dimensionalityReductionMetrics: v.pipe(
        DimensionalityReductionMetricsSchema,
        v.description(
          'Evaluation metrics when the model is a dimensionality reduction model, which currently includes PCA.',
        ),
      ),
      multiClassClassificationMetrics: v.pipe(
        MultiClassClassificationMetricsSchema,
        v.description('Populated for multi-class classification/classifier models.'),
      ),
      rankingMetrics: v.pipe(
        RankingMetricsSchema,
        v.description('Populated for implicit feedback type matrix factorization models.'),
      ),
      regressionMetrics: v.pipe(
        RegressionMetricsSchema,
        v.description(
          'Populated for regression models and explicit feedback type matrix factorization models.',
        ),
      ),
    }),
  ),
  v.description(
    'Evaluation metrics of a model. These are either computed on all training data or just the eval data based on whether eval data was used during training. These are not present for imported models.',
  ),
)

export type EvaluationMetrics = v.InferOutput<typeof EvaluationMetricsSchema>

export const ExplainQueryStepSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('Machine-readable operation type.')),
      substeps: v.pipe(
        v.array(v.string()),
        v.description('Human-readable description of the step(s).'),
      ),
    }),
  ),
  v.description('An operation within a stage.'),
)

export type ExplainQueryStep = v.InferOutput<typeof ExplainQueryStepSchema>

export const ExplainQueryStageSchema = v.pipe(
  v.partial(
    v.object({
      completedParallelInputs: v.pipe(
        v.string(),
        v.description('Number of parallel input segments completed.'),
      ),
      computeMode: v.pipe(
        v.picklist(['COMPUTE_MODE_UNSPECIFIED', 'BIGQUERY', 'BI_ENGINE']),
        v.description('Output only. Compute mode for this stage.'),
        v.metadata({ readOnly: true }),
      ),
      computeMsAvg: v.pipe(
        v.string(),
        v.description('Milliseconds the average shard spent on CPU-bound tasks.'),
      ),
      computeMsMax: v.pipe(
        v.string(),
        v.description('Milliseconds the slowest shard spent on CPU-bound tasks.'),
      ),
      computeRatioAvg: v.pipe(
        v.number(),
        v.description('Relative amount of time the average shard spent on CPU-bound tasks.'),
      ),
      computeRatioMax: v.pipe(
        v.number(),
        v.description('Relative amount of time the slowest shard spent on CPU-bound tasks.'),
      ),
      endMs: v.pipe(
        v.string(),
        v.description('Stage end time represented as milliseconds since the epoch.'),
      ),
      id: v.pipe(v.string(), v.description('Unique ID for the stage within the plan.')),
      inputStages: v.pipe(
        v.array(v.string()),
        v.description('IDs for stages that are inputs to this stage.'),
      ),
      name: v.pipe(v.string(), v.description('Human-readable name for the stage.')),
      parallelInputs: v.pipe(
        v.string(),
        v.description('Number of parallel input segments to be processed'),
      ),
      readMsAvg: v.pipe(
        v.string(),
        v.description('Milliseconds the average shard spent reading input.'),
      ),
      readMsMax: v.pipe(
        v.string(),
        v.description('Milliseconds the slowest shard spent reading input.'),
      ),
      readRatioAvg: v.pipe(
        v.number(),
        v.description('Relative amount of time the average shard spent reading input.'),
      ),
      readRatioMax: v.pipe(
        v.number(),
        v.description('Relative amount of time the slowest shard spent reading input.'),
      ),
      recordsRead: v.pipe(v.string(), v.description('Number of records read into the stage.')),
      recordsWritten: v.pipe(v.string(), v.description('Number of records written by the stage.')),
      shuffleOutputBytes: v.pipe(
        v.string(),
        v.description('Total number of bytes written to shuffle.'),
      ),
      shuffleOutputBytesSpilled: v.pipe(
        v.string(),
        v.description('Total number of bytes written to shuffle and spilled to disk.'),
      ),
      slotMs: v.pipe(v.string(), v.description('Slot-milliseconds used by the stage.')),
      startMs: v.pipe(
        v.string(),
        v.description('Stage start time represented as milliseconds since the epoch.'),
      ),
      status: v.pipe(v.string(), v.description('Current status for this stage.')),
      steps: v.pipe(
        v.array(ExplainQueryStepSchema),
        v.description(
          'List of operations within the stage in dependency order (approximately chronological).',
        ),
      ),
      waitMsAvg: v.pipe(
        v.string(),
        v.description('Milliseconds the average shard spent waiting to be scheduled.'),
      ),
      waitMsMax: v.pipe(
        v.string(),
        v.description('Milliseconds the slowest shard spent waiting to be scheduled.'),
      ),
      waitRatioAvg: v.pipe(
        v.number(),
        v.description('Relative amount of time the average shard spent waiting to be scheduled.'),
      ),
      waitRatioMax: v.pipe(
        v.number(),
        v.description('Relative amount of time the slowest shard spent waiting to be scheduled.'),
      ),
      writeMsAvg: v.pipe(
        v.string(),
        v.description('Milliseconds the average shard spent on writing output.'),
      ),
      writeMsMax: v.pipe(
        v.string(),
        v.description('Milliseconds the slowest shard spent on writing output.'),
      ),
      writeRatioAvg: v.pipe(
        v.number(),
        v.description('Relative amount of time the average shard spent on writing output.'),
      ),
      writeRatioMax: v.pipe(
        v.number(),
        v.description('Relative amount of time the slowest shard spent on writing output.'),
      ),
    }),
  ),
  v.description('A single stage of query execution.'),
)

export type ExplainQueryStage = v.InferOutput<typeof ExplainQueryStageSchema>

export const ExplanationSchema = v.pipe(
  v.partial(
    v.object({
      attribution: v.pipe(v.number(), v.description('Attribution of feature.')),
      featureName: v.pipe(
        v.string(),
        v.description(
          'The full feature name. For non-numerical features, will be formatted like `.`. Overall size of feature name will always be truncated to first 120 characters.',
        ),
      ),
    }),
  ),
  v.description('Explanation for a single feature.'),
)

export type Explanation = v.InferOutput<typeof ExplanationSchema>

export const ExportDataStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      fileCount: v.pipe(
        v.string(),
        v.description(
          'Number of destination files generated in case of EXPORT DATA statement only.',
        ),
      ),
      rowCount: v.pipe(
        v.string(),
        v.description(
          '[Alpha] Number of destination rows generated in case of EXPORT DATA statement only.',
        ),
      ),
    }),
  ),
  v.description(
    'Statistics for the EXPORT DATA statement as part of Query Job. EXTRACT JOB statistics are populated in JobStatistics4.',
  ),
)

export type ExportDataStatistics = v.InferOutput<typeof ExportDataStatisticsSchema>

export const GoogleSheetsOptionsSchema = v.pipe(
  v.partial(
    v.object({
      range: v.pipe(
        v.string(),
        v.description(
          'Optional. Range of a sheet to query from. Only used when non-empty. Typical format: sheet_name!top_left_cell_id:bottom_right_cell_id For example: sheet1!A1:B20',
        ),
      ),
      skipLeadingRows: v.pipe(
        v.string(),
        v.description(
          'Optional. The number of rows at the top of a sheet that BigQuery will skip when reading the data. The default value is 0. This property is useful if you have header rows that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
        ),
      ),
    }),
  ),
  v.description('Options specific to Google Sheets data sources.'),
)

export type GoogleSheetsOptions = v.InferOutput<typeof GoogleSheetsOptionsSchema>

export const HivePartitioningOptionsSchema = v.pipe(
  v.object({
    fields: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. For permanent external tables, this field is populated with the hive partition keys in the order they were inferred. The types of the partition keys can be deduced by checking the table schema (which will include the partition keys). Not every API will populate this field in the output. For example, Tables.Get will populate it, but Tables.List will not contain this field.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    mode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. When set, what mode of hive partitioning to use when reading data. The following modes are supported: * AUTO: automatically infer partition key name(s) and type(s). * STRINGS: automatically infer partition key name(s). All types are strings. * CUSTOM: partition key schema is encoded in the source URI prefix. Not all storage formats support hive partitioning. Requesting hive partitioning on an unsupported format will lead to an error. Currently supported formats are: JSON, CSV, ORC, Avro and Parquet.',
        ),
      ),
    ),
    requirePartitionFilter: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified. Note that this field should only be true when creating a permanent external table or querying a temporary external table. Hive-partitioned loads with require_partition_filter explicitly set to true will fail.',
      ),
    ),
    sourceUriPrefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. When hive partition detection is requested, a common prefix for all source uris must be required. The prefix must end immediately before the partition key encoding begins. For example, consider files following this data layout: gs://bucket/path_to_table/dt=2019-06-01/country=USA/id=7/file.avro gs://bucket/path_to_table/dt=2019-05-31/country=CA/id=3/file.avro When hive partitioning is requested with either AUTO or STRINGS detection, the common prefix can be either of gs://bucket/path_to_table or gs://bucket/path_to_table/. CUSTOM detection requires encoding the partitioning schema immediately after the common prefix. For CUSTOM, any of * gs://bucket/path_to_table/{dt:DATE}/{country:STRING}/{id:INTEGER} * gs://bucket/path_to_table/{dt:STRING}/{country:STRING}/{id:INTEGER} * gs://bucket/path_to_table/{dt:DATE}/{country:STRING}/{id:STRING} would all be valid source URI prefixes.',
        ),
      ),
    ),
  }),
  v.description('Options for configuring hive partitioning detect.'),
)

export type HivePartitioningOptions = v.InferOutput<typeof HivePartitioningOptionsSchema>

export const JsonOptionsSchema = v.pipe(
  v.partial(
    v.object({
      encoding: v.pipe(
        v.string(),
        v.description(
          'Optional. The character encoding of the data. The supported values are UTF-8, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8.',
        ),
      ),
    }),
  ),
  v.description('Json Options for load and make external tables.'),
)

export type JsonOptions = v.InferOutput<typeof JsonOptionsSchema>

export const ParquetOptionsSchema = v.pipe(
  v.partial(
    v.object({
      enableListInference: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates whether to use schema inference specifically for Parquet LIST logical type.',
        ),
      ),
      enumAsString: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates whether to infer Parquet ENUM logical type as STRING instead of BYTES by default.',
        ),
      ),
    }),
  ),
  v.description('Parquet Options for load and make external tables.'),
)

export type ParquetOptions = v.InferOutput<typeof ParquetOptionsSchema>

type TableFieldSchemaType = {
  categories?: { names?: string[] | undefined } | undefined
  collation?: string | undefined
  defaultValueExpression?: string | undefined
  description?: string | undefined
  fields?: TableFieldSchemaType[] | undefined
  maxLength?: string | undefined
  mode?: string | undefined
  name?: string | undefined
  policyTags?: { names?: string[] | undefined } | undefined
  precision?: string | undefined
  rangeElementType?: { type?: string | undefined } | undefined
  roundingMode?:
    | 'ROUNDING_MODE_UNSPECIFIED'
    | 'ROUND_HALF_AWAY_FROM_ZERO'
    | 'ROUND_HALF_EVEN'
    | undefined
  scale?: string | undefined
  type?: string | undefined
}

export const TableFieldSchemaSchema: v.GenericSchema<TableFieldSchemaType> = v.pipe(
  v.partial(
    v.object({
      categories: v.pipe(
        v.partial(v.object({ names: v.pipe(v.array(v.string()), v.description('Deprecated.')) })),
        v.description('Deprecated.'),
      ),
      collation: v.pipe(
        v.string(),
        v.description(
          "Optional. Field collation can be set only when the type of field is STRING. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
        ),
      ),
      defaultValueExpression: v.pipe(
        v.string(),
        v.description(
          'Optional. A SQL expression to specify the [default value] (https://cloud.google.com/bigquery/docs/default-values) for this field.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional. The field description. The maximum length is 1,024 characters.'),
      ),
      fields: v.pipe(
        v.array(v.lazy(() => TableFieldSchemaSchema)),
        v.description(
          'Optional. Describes the nested schema fields if the type property is set to RECORD.',
        ),
      ),
      maxLength: v.pipe(
        v.string(),
        v.description(
          'Optional. Maximum length of values of this field for STRINGS or BYTES. If max_length is not specified, no maximum length constraint is imposed on this field. If type = "STRING", then max_length represents the maximum UTF-8 length of strings in this field. If type = "BYTES", then max_length represents the maximum number of bytes in this field. It is invalid to set this field if type ≠ "STRING" and ≠ "BYTES".',
        ),
      ),
      mode: v.pipe(
        v.string(),
        v.description(
          'Optional. The field mode. Possible values include NULLABLE, REQUIRED and REPEATED. The default value is NULLABLE.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The field name. The name must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_), and must start with a letter or underscore. The maximum length is 300 characters.',
        ),
      ),
      policyTags: v.pipe(
        v.partial(
          v.object({
            names: v.pipe(
              v.array(v.string()),
              v.description(
                'A list of policy tag resource names. For example, "projects/1/locations/eu/taxonomies/2/policyTags/3". At most 1 policy tag is currently allowed.',
              ),
            ),
          }),
        ),
        v.description(
          'Optional. The policy tags attached to this field, used for field-level access control. If not set, defaults to empty policy_tags.',
        ),
      ),
      precision: v.pipe(
        v.string(),
        v.description(
          'Optional. Precision (maximum number of total digits in base 10) and scale (maximum number of digits in the fractional part in base 10) constraints for values of this field for NUMERIC or BIGNUMERIC. It is invalid to set precision or scale if type ≠ "NUMERIC" and ≠ "BIGNUMERIC". If precision and scale are not specified, no value range constraint is imposed on this field insofar as values are permitted by the type. Values of this NUMERIC or BIGNUMERIC field must be in this range when: * Precision (P) and scale (S) are specified: [-10P-S + 10-S, 10P-S - 10-S] * Precision (P) is specified but not scale (and thus scale is interpreted to be equal to zero): [-10P + 1, 10P - 1]. Acceptable values for precision and scale if both are specified: * If type = "NUMERIC": 1 ≤ precision - scale ≤ 29 and 0 ≤ scale ≤ 9. * If type = "BIGNUMERIC": 1 ≤ precision - scale ≤ 38 and 0 ≤ scale ≤ 38. Acceptable values for precision if only precision is specified but not scale (and thus scale is interpreted to be equal to zero): * If type = "NUMERIC": 1 ≤ precision ≤ 29. * If type = "BIGNUMERIC": 1 ≤ precision ≤ 38. If scale is specified but not precision, then it is invalid.',
        ),
      ),
      rangeElementType: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.string(),
              v.description('Required. The type of a field element. See TableFieldSchema.type.'),
            ),
          }),
        ),
        v.description('Represents the type of a field element.'),
      ),
      roundingMode: v.pipe(
        v.picklist(['ROUNDING_MODE_UNSPECIFIED', 'ROUND_HALF_AWAY_FROM_ZERO', 'ROUND_HALF_EVEN']),
        v.description(
          'Optional. Specifies the rounding mode to be used when storing values of NUMERIC and BIGNUMERIC type.',
        ),
      ),
      scale: v.pipe(v.string(), v.description('Optional. See documentation for precision.')),
      type: v.pipe(
        v.string(),
        v.description(
          'Required. The field data type. Possible values include: * STRING * BYTES * INTEGER (or INT64) * FLOAT (or FLOAT64) * BOOLEAN (or BOOL) * TIMESTAMP * DATE * TIME * DATETIME * GEOGRAPHY * NUMERIC * BIGNUMERIC * JSON * RECORD (or STRUCT) Use of RECORD/STRUCT indicates that the field contains a nested schema.',
        ),
      ),
    }),
  ),
  v.description('A field in TableSchema'),
)

export type TableFieldSchema = v.InferOutput<typeof TableFieldSchemaSchema>

export const TableSchemaSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.array(TableFieldSchemaSchema),
        v.description('Describes the fields in a table.'),
      ),
    }),
  ),
  v.description('Schema of a table'),
)

export type TableSchema = v.InferOutput<typeof TableSchemaSchema>

export const ExternalDataConfigurationSchema = v.partial(
  v.object({
    autodetect: v.pipe(
      v.boolean(),
      v.description(
        'Try to detect schema and format options automatically. Any option specified explicitly will be honored.',
      ),
    ),
    avroOptions: v.pipe(
      AvroOptionsSchema,
      v.description('Optional. Additional properties to set if sourceFormat is set to AVRO.'),
    ),
    bigtableOptions: v.pipe(
      BigtableOptionsSchema,
      v.description('Optional. Additional options if sourceFormat is set to BIGTABLE.'),
    ),
    compression: v.pipe(
      v.string(),
      v.description(
        'Optional. The compression type of the data source. Possible values include GZIP and NONE. The default value is NONE. This setting is ignored for Google Cloud Bigtable, Google Cloud Datastore backups, Avro, ORC and Parquet formats. An empty string is an invalid value.',
      ),
    ),
    connectionId: v.pipe(
      v.string(),
      v.description(
        'Optional. The connection specifying the credentials to be used to read external storage, such as Azure Blob, Cloud Storage, or S3. The connection_id can have the form "<project\\_id>.<location\\_id>.<connection\\_id>" or "projects/<project\\_id>/locations/<location\\_id>/connections/<connection\\_id>".',
      ),
    ),
    csvOptions: v.pipe(
      CsvOptionsSchema,
      v.description('Optional. Additional properties to set if sourceFormat is set to CSV.'),
    ),
    decimalTargetTypes: v.pipe(
      v.array(v.picklist(['DECIMAL_TARGET_TYPE_UNSPECIFIED', 'NUMERIC', 'BIGNUMERIC', 'STRING'])),
      v.description(
        'Defines the list of possible SQL data types to which the source decimal values are converted. This list and the precision and the scale parameters of the decimal field determine the target type. In the order of NUMERIC, BIGNUMERIC, and STRING, a type is picked if it is in the specified list and if it supports the precision and the scale. STRING supports all precision and scale values. If none of the listed types supports the precision and the scale, the type supporting the widest range in the specified list is picked, and if a value exceeds the supported range when reading the data, an error will be thrown. Example: Suppose the value of this field is ["NUMERIC", "BIGNUMERIC"]. If (precision,scale) is: * (38,9) -> NUMERIC; * (39,9) -> BIGNUMERIC (NUMERIC cannot hold 30 integer digits); * (38,10) -> BIGNUMERIC (NUMERIC cannot hold 10 fractional digits); * (76,38) -> BIGNUMERIC; * (77,38) -> BIGNUMERIC (error if value exeeds supported range). This field cannot contain duplicate types. The order of the types in this field is ignored. For example, ["BIGNUMERIC", "NUMERIC"] is the same as ["NUMERIC", "BIGNUMERIC"] and NUMERIC always takes precedence over BIGNUMERIC. Defaults to ["NUMERIC", "STRING"] for ORC and ["NUMERIC"] for the other file formats.',
      ),
    ),
    fileSetSpecType: v.pipe(
      v.picklist([
        'FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH',
        'FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST',
      ]),
      v.description(
        'Optional. Specifies how source URIs are interpreted for constructing the file set to load. By default source URIs are expanded against the underlying storage. Other options include specifying manifest files. Only applicable to object storage systems.',
      ),
    ),
    googleSheetsOptions: v.pipe(
      GoogleSheetsOptionsSchema,
      v.description('Optional. Additional options if sourceFormat is set to GOOGLE_SHEETS.'),
    ),
    hivePartitioningOptions: v.pipe(
      HivePartitioningOptionsSchema,
      v.description(
        'Optional. When set, configures hive partitioning support. Not all storage formats support hive partitioning -- requesting hive partitioning on an unsupported format will lead to an error, as will providing an invalid specification.',
      ),
    ),
    ignoreUnknownValues: v.pipe(
      v.boolean(),
      v.description(
        "Optional. Indicates if BigQuery should allow extra values that are not represented in the table schema. If true, the extra values are ignored. If false, records with extra columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. The sourceFormat property determines what BigQuery treats as an extra value: CSV: Trailing columns JSON: Named values that don't match any column names Google Cloud Bigtable: This setting is ignored. Google Cloud Datastore backups: This setting is ignored. Avro: This setting is ignored. ORC: This setting is ignored. Parquet: This setting is ignored.",
      ),
    ),
    jsonExtension: v.pipe(
      v.picklist(['JSON_EXTENSION_UNSPECIFIED', 'GEOJSON']),
      v.description(
        'Optional. Load option to be used together with source_format newline-delimited JSON to indicate that a variant of JSON is being loaded. To load newline-delimited GeoJSON, specify GEOJSON (and source_format must be set to NEWLINE_DELIMITED_JSON).',
      ),
    ),
    jsonOptions: v.pipe(
      JsonOptionsSchema,
      v.description('Optional. Additional properties to set if sourceFormat is set to JSON.'),
    ),
    maxBadRecords: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Optional. The maximum number of bad records that BigQuery can ignore when reading data. If the number of bad records exceeds this value, an invalid error is returned in the job result. The default value is 0, which requires that all records are valid. This setting is ignored for Google Cloud Bigtable, Google Cloud Datastore backups, Avro, ORC and Parquet formats.',
      ),
    ),
    metadataCacheMode: v.pipe(
      v.picklist(['METADATA_CACHE_MODE_UNSPECIFIED', 'AUTOMATIC', 'MANUAL']),
      v.description(
        'Optional. Metadata Cache Mode for the table. Set this to enable caching of metadata from external data source.',
      ),
    ),
    objectMetadata: v.pipe(
      v.picklist(['OBJECT_METADATA_UNSPECIFIED', 'DIRECTORY', 'SIMPLE']),
      v.description(
        'Optional. ObjectMetadata is used to create Object Tables. Object Tables contain a listing of objects (with their metadata) found at the source_uris. If ObjectMetadata is set, source_format should be omitted. Currently SIMPLE is the only supported Object Metadata type.',
      ),
    ),
    parquetOptions: v.pipe(
      ParquetOptionsSchema,
      v.description('Optional. Additional properties to set if sourceFormat is set to PARQUET.'),
    ),
    referenceFileSchemaUri: v.pipe(
      v.string(),
      v.description(
        'Optional. When creating an external table, the user can provide a reference file with the table schema. This is enabled for the following formats: AVRO, PARQUET, ORC.',
      ),
    ),
    schema: v.pipe(
      TableSchemaSchema,
      v.description(
        'Optional. The schema for the data. Schema is required for CSV and JSON formats if autodetect is not on. Schema is disallowed for Google Cloud Bigtable, Cloud Datastore backups, Avro, ORC and Parquet formats.',
      ),
    ),
    sourceFormat: v.pipe(
      v.string(),
      v.description(
        '[Required] The data format. For CSV files, specify "CSV". For Google sheets, specify "GOOGLE_SHEETS". For newline-delimited JSON, specify "NEWLINE_DELIMITED_JSON". For Avro files, specify "AVRO". For Google Cloud Datastore backups, specify "DATASTORE_BACKUP". For Apache Iceberg tables, specify "ICEBERG". For ORC files, specify "ORC". For Parquet files, specify "PARQUET". [Beta] For Google Cloud Bigtable, specify "BIGTABLE".',
      ),
    ),
    sourceUris: v.pipe(
      v.array(v.string()),
      v.description(
        "[Required] The fully-qualified URIs that point to your data in Google Cloud. For Google Cloud Storage URIs: Each URI can contain one '*' wildcard character and it must come after the 'bucket' name. Size limits related to load jobs apply to external data sources. For Google Cloud Bigtable URIs: Exactly one URI can be specified and it has be a fully specified and valid HTTPS URL for a Google Cloud Bigtable table. For Google Cloud Datastore backups, exactly one URI can be specified. Also, the '*' wildcard character is not allowed.",
      ),
    ),
  }),
)

export type ExternalDataConfiguration = v.InferOutput<typeof ExternalDataConfigurationSchema>

export const ExternalServiceCostSchema = v.pipe(
  v.partial(
    v.object({
      bytesBilled: v.pipe(
        v.string(),
        v.description('External service cost in terms of bigquery bytes billed.'),
      ),
      bytesProcessed: v.pipe(
        v.string(),
        v.description('External service cost in terms of bigquery bytes processed.'),
      ),
      externalService: v.pipe(v.string(), v.description('External service name.')),
      reservedSlotCount: v.pipe(
        v.string(),
        v.description(
          'Non-preemptable reserved slots used for external job. For example, reserved slots for Cloua AI Platform job are the VM usages converted to BigQuery slot with equivalent mount of price.',
        ),
      ),
      slotMs: v.pipe(
        v.string(),
        v.description('External service cost in terms of bigquery slot milliseconds.'),
      ),
    }),
  ),
  v.description(
    'The external service cost is a portion of the total cost, these costs are not additive with total_bytes_billed. Moreover, this field only track external service costs that will show up as BigQuery costs (e.g. training BigQuery ML job with google cloud CAIP or Automl Tables services), not other costs which may be accrued by running the query (e.g. reading from Bigtable or Cloud Storage). The external service costs with different billing sku (e.g. CAIP job is charged based on VM usage) are converted to BigQuery billed_bytes and slot_ms with equivalent amount of US dollars. Services may not directly correlate to these metrics, but these are the equivalents for billing purposes. Output only.',
  ),
)

export type ExternalServiceCost = v.InferOutput<typeof ExternalServiceCostSchema>

export const GetPolicyOptionsSchema = v.pipe(
  v.partial(
    v.object({
      requestedPolicyVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description('Encapsulates settings provided to GetIamPolicy.'),
)

export type GetPolicyOptions = v.InferOutput<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      options: v.pipe(
        GetPolicyOptionsSchema,
        v.description(
          'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        ),
      ),
    }),
  ),
  v.description('Request message for `GetIamPolicy` method.'),
)

export type GetIamPolicyRequest = v.InferOutput<typeof GetIamPolicyRequestSchema>

export const JobReferenceSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID of the job. The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-). The maximum length is 1,024 characters.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. The geographic location of the job. The default value is US. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Required. The ID of the project containing this job.'),
      ),
    }),
  ),
  v.description('A job reference is a fully qualified identifier for referring to a job.'),
)

export type JobReference = v.InferOutput<typeof JobReferenceSchema>

export const TableCellSchema = v.partial(v.object({ v: v.any() }))

export type TableCell = v.InferOutput<typeof TableCellSchema>

export const TableRowSchema = v.partial(
  v.object({
    f: v.pipe(
      v.array(TableCellSchema),
      v.description('Represents a single row in the result set, consisting of one or more fields.'),
    ),
  }),
)

export type TableRow = v.InferOutput<typeof TableRowSchema>

export const GetQueryResultsResponseSchema = v.pipe(
  v.object({
    cacheHit: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the query result was fetched from the query cache.'),
      ),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorProtoSchema),
        v.description(
          'Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('A hash of this response.'))),
    jobComplete: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.',
        ),
      ),
    ),
    jobReference: v.optional(
      v.pipe(
        JobReferenceSchema,
        v.description(
          'Reference to the BigQuery Job that was created to run the query. This field will be present even if the original request timed out, in which case GetQueryResults can be used to read the results once the query has completed. Since this API only returns the first page of results, subsequent pages can be fetched via the same mechanism (GetQueryResults).',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'bigquery#getQueryResultsResponse'),
      v.description('The resource type of the response.'),
    ),
    numDmlAffectedRows: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    pageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A token used for paging results. When this token is non-empty, it indicates additional results are available.',
        ),
      ),
    ),
    rows: v.optional(
      v.pipe(
        v.array(TableRowSchema),
        v.description(
          'An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above. Present only when the query completes successfully. The REST-based representation of this data leverages a series of JSON f,v objects for indicating fields and values.',
        ),
      ),
    ),
    schema: v.optional(
      v.pipe(
        TableSchemaSchema,
        v.description(
          'The schema of the results. Present only when the query completes successfully.',
        ),
      ),
    ),
    totalBytesProcessed: v.optional(
      v.pipe(v.string(), v.description('The total number of bytes processed for this query.')),
    ),
    totalRows: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results. Present only when the query completes successfully.',
        ),
      ),
    ),
  }),
  v.description('Response object of GetQueryResults.'),
)

export type GetQueryResultsResponse = v.InferOutput<typeof GetQueryResultsResponseSchema>

export const GetServiceAccountResponseSchema = v.pipe(
  v.object({
    email: v.optional(v.pipe(v.string(), v.description('The service account email address.'))),
    kind: v.pipe(
      v.optional(v.string(), 'bigquery#getServiceAccountResponse'),
      v.description('The resource type of the response.'),
    ),
  }),
  v.description('Response object of GetServiceAccount'),
)

export type GetServiceAccountResponse = v.InferOutput<typeof GetServiceAccountResponseSchema>

export const GlobalExplanationSchema = v.pipe(
  v.partial(
    v.object({
      classLabel: v.pipe(
        v.string(),
        v.description(
          'Class label for this set of global explanations. Will be empty/null for binary logistic and linear regression models. Sorted alphabetically in descending order.',
        ),
      ),
      explanations: v.pipe(
        v.array(ExplanationSchema),
        v.description(
          'A list of the top global explanations. Sorted by absolute value of attribution in descending order.',
        ),
      ),
    }),
  ),
  v.description('Global explanations containing the top most important features after training.'),
)

export type GlobalExplanation = v.InferOutput<typeof GlobalExplanationSchema>

export const HighCardinalityJoinSchema = v.pipe(
  v.partial(
    v.object({
      leftRows: v.pipe(
        v.string(),
        v.description('Output only. Count of left input rows.'),
        v.metadata({ readOnly: true }),
      ),
      outputRows: v.pipe(
        v.string(),
        v.description('Output only. Count of the output rows.'),
        v.metadata({ readOnly: true }),
      ),
      rightRows: v.pipe(
        v.string(),
        v.description('Output only. Count of right input rows.'),
        v.metadata({ readOnly: true }),
      ),
      stepIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The index of the join operator in the ExplainQueryStep lists.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('High cardinality join detailed information.'),
)

export type HighCardinalityJoin = v.InferOutput<typeof HighCardinalityJoinSchema>

export const StringHparamSearchSpaceSchema = v.pipe(
  v.partial(
    v.object({
      candidates: v.pipe(
        v.array(v.string()),
        v.description('Canididates for the string or enum parameter in lower case.'),
      ),
    }),
  ),
  v.description('Search space for string and enum.'),
)

export type StringHparamSearchSpace = v.InferOutput<typeof StringHparamSearchSpaceSchema>

export const IntCandidatesSchema = v.pipe(
  v.partial(
    v.object({
      candidates: v.pipe(
        v.array(v.string()),
        v.description('Candidates for the int parameter in increasing order.'),
      ),
    }),
  ),
  v.description('Discrete candidates of an int hyperparameter.'),
)

export type IntCandidates = v.InferOutput<typeof IntCandidatesSchema>

export const IntRangeSchema = v.pipe(
  v.partial(
    v.object({
      max: v.pipe(v.string(), v.description('Max value of the int parameter.')),
      min: v.pipe(v.string(), v.description('Min value of the int parameter.')),
    }),
  ),
  v.description('Range of an int hyperparameter.'),
)

export type IntRange = v.InferOutput<typeof IntRangeSchema>

export const IntHparamSearchSpaceSchema = v.pipe(
  v.partial(
    v.object({
      candidates: v.pipe(
        IntCandidatesSchema,
        v.description('Candidates of the int hyperparameter.'),
      ),
      range: v.pipe(IntRangeSchema, v.description('Range of the int hyperparameter.')),
    }),
  ),
  v.description('Search space for an int hyperparameter.'),
)

export type IntHparamSearchSpace = v.InferOutput<typeof IntHparamSearchSpaceSchema>

export const IntArraySchema = v.pipe(
  v.partial(
    v.object({
      elements: v.pipe(v.array(v.string()), v.description('Elements in the int array.')),
    }),
  ),
  v.description('An array of int.'),
)

export type IntArray = v.InferOutput<typeof IntArraySchema>

export const IntArrayHparamSearchSpaceSchema = v.pipe(
  v.partial(
    v.object({
      candidates: v.pipe(
        v.array(IntArraySchema),
        v.description('Candidates for the int array parameter.'),
      ),
    }),
  ),
  v.description('Search space for int array.'),
)

export type IntArrayHparamSearchSpace = v.InferOutput<typeof IntArrayHparamSearchSpaceSchema>

export const HparamSearchSpacesSchema = v.pipe(
  v.partial(
    v.object({
      activationFn: v.pipe(
        StringHparamSearchSpaceSchema,
        v.description('Activation functions of neural network models.'),
      ),
      batchSize: v.pipe(IntHparamSearchSpaceSchema, v.description('Mini batch sample size.')),
      boosterType: v.pipe(
        StringHparamSearchSpaceSchema,
        v.description('Booster type for boosted tree models.'),
      ),
      colsampleBylevel: v.pipe(
        DoubleHparamSearchSpaceSchema,
        v.description('Subsample ratio of columns for each level for boosted tree models.'),
      ),
      colsampleBynode: v.pipe(
        DoubleHparamSearchSpaceSchema,
        v.description('Subsample ratio of columns for each node(split) for boosted tree models.'),
      ),
      colsampleBytree: v.pipe(
        DoubleHparamSearchSpaceSchema,
        v.description(
          'Subsample ratio of columns when constructing each tree for boosted tree models.',
        ),
      ),
      dartNormalizeType: v.pipe(
        StringHparamSearchSpaceSchema,
        v.description('Dart normalization type for boosted tree models.'),
      ),
      dropout: v.pipe(
        DoubleHparamSearchSpaceSchema,
        v.description(
          'Dropout probability for dnn model training and boosted tree models using dart booster.',
        ),
      ),
      hiddenUnits: v.pipe(
        IntArrayHparamSearchSpaceSchema,
        v.description('Hidden units for neural network models.'),
      ),
      l1Reg: v.pipe(DoubleHparamSearchSpaceSchema, v.description('L1 regularization coefficient.')),
      l2Reg: v.pipe(DoubleHparamSearchSpaceSchema, v.description('L2 regularization coefficient.')),
      learnRate: v.pipe(
        DoubleHparamSearchSpaceSchema,
        v.description('Learning rate of training jobs.'),
      ),
      maxTreeDepth: v.pipe(
        IntHparamSearchSpaceSchema,
        v.description('Maximum depth of a tree for boosted tree models.'),
      ),
      minSplitLoss: v.pipe(
        DoubleHparamSearchSpaceSchema,
        v.description('Minimum split loss for boosted tree models.'),
      ),
      minTreeChildWeight: v.pipe(
        IntHparamSearchSpaceSchema,
        v.description('Minimum sum of instance weight needed in a child for boosted tree models.'),
      ),
      numClusters: v.pipe(
        IntHparamSearchSpaceSchema,
        v.description('Number of clusters for k-means.'),
      ),
      numFactors: v.pipe(
        IntHparamSearchSpaceSchema,
        v.description('Number of latent factors to train on.'),
      ),
      numParallelTree: v.pipe(
        IntHparamSearchSpaceSchema,
        v.description('Number of parallel trees for boosted tree models.'),
      ),
      optimizer: v.pipe(StringHparamSearchSpaceSchema, v.description('Optimizer of TF models.')),
      subsample: v.pipe(
        DoubleHparamSearchSpaceSchema,
        v.description(
          'Subsample the training data to grow tree to prevent overfitting for boosted tree models.',
        ),
      ),
      treeMethod: v.pipe(
        StringHparamSearchSpaceSchema,
        v.description('Tree construction algorithm for boosted tree models.'),
      ),
      walsAlpha: v.pipe(
        DoubleHparamSearchSpaceSchema,
        v.description(
          'Hyperparameter for matrix factoration when implicit feedback type is specified.',
        ),
      ),
    }),
  ),
  v.description('Hyperparameter search spaces. These should be a subset of training_options.'),
)

export type HparamSearchSpaces = v.InferOutput<typeof HparamSearchSpacesSchema>

export const TrainingOptionsSchema = v.pipe(
  v.partial(
    v.object({
      activationFn: v.pipe(v.string(), v.description('Activation function of the neural nets.')),
      adjustStepChanges: v.pipe(
        v.boolean(),
        v.description(
          'If true, detect step changes and make data adjustment in the input time series.',
        ),
      ),
      approxGlobalFeatureContrib: v.pipe(
        v.boolean(),
        v.description(
          'Whether to use approximate feature contribution method in XGBoost model explanation for global explain.',
        ),
      ),
      autoArima: v.pipe(v.boolean(), v.description('Whether to enable auto ARIMA or not.')),
      autoArimaMaxOrder: v.pipe(
        v.string(),
        v.description('The max value of the sum of non-seasonal p and q.'),
      ),
      autoArimaMinOrder: v.pipe(
        v.string(),
        v.description('The min value of the sum of non-seasonal p and q.'),
      ),
      autoClassWeights: v.pipe(
        v.boolean(),
        v.description(
          'Whether to calculate class weights automatically based on the popularity of each label.',
        ),
      ),
      batchSize: v.pipe(v.string(), v.description('Batch size for dnn models.')),
      boosterType: v.pipe(
        v.picklist(['BOOSTER_TYPE_UNSPECIFIED', 'GBTREE', 'DART']),
        v.description('Booster type for boosted tree models.'),
      ),
      budgetHours: v.pipe(v.number(), v.description('Budget in hours for AutoML training.')),
      calculatePValues: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not p-value test should be computed for this model. Only available for linear and logistic regression models.',
        ),
      ),
      categoryEncodingMethod: v.pipe(
        v.picklist([
          'ENCODING_METHOD_UNSPECIFIED',
          'ONE_HOT_ENCODING',
          'LABEL_ENCODING',
          'DUMMY_ENCODING',
        ]),
        v.description('Categorical feature encoding method.'),
      ),
      cleanSpikesAndDips: v.pipe(
        v.boolean(),
        v.description('If true, clean spikes and dips in the input time series.'),
      ),
      colorSpace: v.pipe(
        v.picklist(['COLOR_SPACE_UNSPECIFIED', 'RGB', 'HSV', 'YIQ', 'YUV', 'GRAYSCALE']),
        v.description(
          'Enums for color space, used for processing images in Object Table. See more details at https://www.tensorflow.org/io/tutorials/colorspace.',
        ),
      ),
      colsampleBylevel: v.pipe(
        v.number(),
        v.description('Subsample ratio of columns for each level for boosted tree models.'),
      ),
      colsampleBynode: v.pipe(
        v.number(),
        v.description('Subsample ratio of columns for each node(split) for boosted tree models.'),
      ),
      colsampleBytree: v.pipe(
        v.number(),
        v.description(
          'Subsample ratio of columns when constructing each tree for boosted tree models.',
        ),
      ),
      dartNormalizeType: v.pipe(
        v.picklist(['DART_NORMALIZE_TYPE_UNSPECIFIED', 'TREE', 'FOREST']),
        v.description(
          'Type of normalization algorithm for boosted tree models using dart booster.',
        ),
      ),
      dataFrequency: v.pipe(
        v.picklist([
          'DATA_FREQUENCY_UNSPECIFIED',
          'AUTO_FREQUENCY',
          'YEARLY',
          'QUARTERLY',
          'MONTHLY',
          'WEEKLY',
          'DAILY',
          'HOURLY',
          'PER_MINUTE',
        ]),
        v.description('The data frequency of a time series.'),
      ),
      dataSplitColumn: v.pipe(
        v.string(),
        v.description(
          "The column to split data with. This column won't be used as a feature. 1. When data_split_method is CUSTOM, the corresponding column should be boolean. The rows with true value tag are eval data, and the false are training data. 2. When data_split_method is SEQ, the first DATA_SPLIT_EVAL_FRACTION rows (from smallest to largest) in the corresponding column are used as training data, and the rest are eval data. It respects the order in Orderable data types: https://cloud.google.com/bigquery/docs/reference/standard-sql/data-types#data-type-properties",
        ),
      ),
      dataSplitEvalFraction: v.pipe(
        v.number(),
        v.description(
          'The fraction of evaluation data over the whole input data. The rest of data will be used as training data. The format should be double. Accurate to two decimal places. Default value is 0.2.',
        ),
      ),
      dataSplitMethod: v.pipe(
        v.picklist([
          'DATA_SPLIT_METHOD_UNSPECIFIED',
          'RANDOM',
          'CUSTOM',
          'SEQUENTIAL',
          'NO_SPLIT',
          'AUTO_SPLIT',
        ]),
        v.description('The data split type for training and evaluation, e.g. RANDOM.'),
      ),
      decomposeTimeSeries: v.pipe(
        v.boolean(),
        v.description('If true, perform decompose time series and save the results.'),
      ),
      distanceType: v.pipe(
        v.picklist(['DISTANCE_TYPE_UNSPECIFIED', 'EUCLIDEAN', 'COSINE']),
        v.description('Distance type for clustering models.'),
      ),
      dropout: v.pipe(v.number(), v.description('Dropout probability for dnn models.')),
      earlyStop: v.pipe(
        v.boolean(),
        v.description(
          "Whether to stop early when the loss doesn't improve significantly any more (compared to min_relative_progress). Used only for iterative training algorithms.",
        ),
      ),
      enableGlobalExplain: v.pipe(
        v.boolean(),
        v.description('If true, enable global explanation during training.'),
      ),
      feedbackType: v.pipe(
        v.picklist(['FEEDBACK_TYPE_UNSPECIFIED', 'IMPLICIT', 'EXPLICIT']),
        v.description(
          'Feedback type that specifies which algorithm to run for matrix factorization.',
        ),
      ),
      fitIntercept: v.pipe(
        v.boolean(),
        v.description('Whether the model should include intercept during model training.'),
      ),
      hiddenUnits: v.pipe(v.array(v.string()), v.description('Hidden units for dnn models.')),
      holidayRegion: v.pipe(
        v.picklist([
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
        v.description(
          'The geographical region based on which the holidays are considered in time series modeling. If a valid value is specified, then holiday effects modeling is enabled.',
        ),
      ),
      holidayRegions: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description('A list of geographical regions that are used for time series modeling.'),
      ),
      horizon: v.pipe(
        v.string(),
        v.description('The number of periods ahead that need to be forecasted.'),
      ),
      hparamTuningObjectives: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description('The target evaluation metrics to optimize the hyperparameters for.'),
      ),
      includeDrift: v.pipe(
        v.boolean(),
        v.description('Include drift when fitting an ARIMA model.'),
      ),
      initialLearnRate: v.pipe(
        v.number(),
        v.description(
          'Specifies the initial learning rate for the line search learn rate strategy.',
        ),
      ),
      inputLabelColumns: v.pipe(
        v.array(v.string()),
        v.description('Name of input label columns in training data.'),
      ),
      instanceWeightColumn: v.pipe(
        v.string(),
        v.description(
          "Name of the instance weight column for training data. This column isn't be used as a feature.",
        ),
      ),
      integratedGradientsNumSteps: v.pipe(
        v.string(),
        v.description('Number of integral steps for the integrated gradients explain method.'),
      ),
      itemColumn: v.pipe(
        v.string(),
        v.description('Item column specified for matrix factorization models.'),
      ),
      kmeansInitializationColumn: v.pipe(
        v.string(),
        v.description(
          'The column used to provide the initial centroids for kmeans algorithm when kmeans_initialization_method is CUSTOM.',
        ),
      ),
      kmeansInitializationMethod: v.pipe(
        v.picklist([
          'KMEANS_INITIALIZATION_METHOD_UNSPECIFIED',
          'RANDOM',
          'CUSTOM',
          'KMEANS_PLUS_PLUS',
        ]),
        v.description('The method used to initialize the centroids for kmeans algorithm.'),
      ),
      l1RegActivation: v.pipe(
        v.number(),
        v.description('L1 regularization coefficient to activations.'),
      ),
      l1Regularization: v.pipe(v.number(), v.description('L1 regularization coefficient.')),
      l2Regularization: v.pipe(v.number(), v.description('L2 regularization coefficient.')),
      labelClassWeights: v.pipe(
        v.record(v.string(), v.number()),
        v.description(
          'Weights associated with each label class, for rebalancing the training data. Only applicable for classification models.',
        ),
      ),
      learnRate: v.pipe(
        v.number(),
        v.description('Learning rate in training. Used only for iterative training algorithms.'),
      ),
      learnRateStrategy: v.pipe(
        v.picklist(['LEARN_RATE_STRATEGY_UNSPECIFIED', 'LINE_SEARCH', 'CONSTANT']),
        v.description('The strategy to determine learn rate for the current iteration.'),
      ),
      lossType: v.pipe(
        v.picklist(['LOSS_TYPE_UNSPECIFIED', 'MEAN_SQUARED_LOSS', 'MEAN_LOG_LOSS']),
        v.description('Type of loss function used during training run.'),
      ),
      maxIterations: v.pipe(
        v.string(),
        v.description(
          'The maximum number of iterations in training. Used only for iterative training algorithms.',
        ),
      ),
      maxParallelTrials: v.pipe(
        v.string(),
        v.description('Maximum number of trials to run in parallel.'),
      ),
      maxTimeSeriesLength: v.pipe(
        v.string(),
        v.description(
          "The maximum number of time points in a time series that can be used in modeling the trend component of the time series. Don't use this option with the `timeSeriesLengthFraction` or `minTimeSeriesLength` options.",
        ),
      ),
      maxTreeDepth: v.pipe(
        v.string(),
        v.description('Maximum depth of a tree for boosted tree models.'),
      ),
      minRelativeProgress: v.pipe(
        v.number(),
        v.description(
          "When early_stop is true, stops training when accuracy improvement is less than 'min_relative_progress'. Used only for iterative training algorithms.",
        ),
      ),
      minSplitLoss: v.pipe(
        v.number(),
        v.description('Minimum split loss for boosted tree models.'),
      ),
      minTimeSeriesLength: v.pipe(
        v.string(),
        v.description(
          'The minimum number of time points in a time series that are used in modeling the trend component of the time series. If you use this option you must also set the `timeSeriesLengthFraction` option. This training option ensures that enough time points are available when you use `timeSeriesLengthFraction` in trend modeling. This is particularly important when forecasting multiple time series in a single query using `timeSeriesIdColumn`. If the total number of time points is less than the `minTimeSeriesLength` value, then the query uses all available time points.',
        ),
      ),
      minTreeChildWeight: v.pipe(
        v.string(),
        v.description('Minimum sum of instance weight needed in a child for boosted tree models.'),
      ),
      modelRegistry: v.pipe(
        v.picklist(['MODEL_REGISTRY_UNSPECIFIED', 'VERTEX_AI']),
        v.description('The model registry.'),
      ),
      modelUri: v.pipe(
        v.string(),
        v.description(
          'Google Cloud Storage URI from which the model was imported. Only applicable for imported models.',
        ),
      ),
      nonSeasonalOrder: v.pipe(
        ArimaOrderSchema,
        v.description(
          'A specification of the non-seasonal part of the ARIMA model: the three components (p, d, q) are the AR order, the degree of differencing, and the MA order.',
        ),
      ),
      numClusters: v.pipe(v.string(), v.description('Number of clusters for clustering models.')),
      numFactors: v.pipe(
        v.string(),
        v.description('Num factors specified for matrix factorization models.'),
      ),
      numParallelTree: v.pipe(
        v.string(),
        v.description(
          'Number of parallel trees constructed during each iteration for boosted tree models.',
        ),
      ),
      numPrincipalComponents: v.pipe(
        v.string(),
        v.description(
          'Number of principal components to keep in the PCA model. Must be <= the number of features.',
        ),
      ),
      numTrials: v.pipe(
        v.string(),
        v.description('Number of trials to run this hyperparameter tuning job.'),
      ),
      optimizationStrategy: v.pipe(
        v.picklist([
          'OPTIMIZATION_STRATEGY_UNSPECIFIED',
          'BATCH_GRADIENT_DESCENT',
          'NORMAL_EQUATION',
        ]),
        v.description('Optimization strategy for training linear regression models.'),
      ),
      optimizer: v.pipe(v.string(), v.description('Optimizer used for training the neural nets.')),
      pcaExplainedVarianceRatio: v.pipe(
        v.number(),
        v.description(
          'The minimum ratio of cumulative explained variance that needs to be given by the PCA model.',
        ),
      ),
      pcaSolver: v.pipe(
        v.picklist(['UNSPECIFIED', 'FULL', 'RANDOMIZED', 'AUTO']),
        v.description('The solver for PCA.'),
      ),
      sampledShapleyNumPaths: v.pipe(
        v.string(),
        v.description('Number of paths for the sampled Shapley explain method.'),
      ),
      scaleFeatures: v.pipe(
        v.boolean(),
        v.description(
          'If true, scale the feature values by dividing the feature standard deviation. Currently only apply to PCA.',
        ),
      ),
      standardizeFeatures: v.pipe(
        v.boolean(),
        v.description('Whether to standardize numerical features. Default to true.'),
      ),
      subsample: v.pipe(
        v.number(),
        v.description(
          'Subsample fraction of the training data to grow tree to prevent overfitting for boosted tree models.',
        ),
      ),
      tfVersion: v.pipe(
        v.string(),
        v.description(
          'Based on the selected TF version, the corresponding docker image is used to train external models.',
        ),
      ),
      timeSeriesDataColumn: v.pipe(
        v.string(),
        v.description('Column to be designated as time series data for ARIMA model.'),
      ),
      timeSeriesIdColumn: v.pipe(
        v.string(),
        v.description('The time series id column that was used during ARIMA model training.'),
      ),
      timeSeriesIdColumns: v.pipe(
        v.array(v.string()),
        v.description('The time series id columns that were used during ARIMA model training.'),
      ),
      timeSeriesLengthFraction: v.pipe(
        v.number(),
        v.description(
          "The fraction of the interpolated length of the time series that's used to model the time series trend component. All of the time points of the time series are used to model the non-trend component. This training option accelerates modeling training without sacrificing much forecasting accuracy. You can use this option with `minTimeSeriesLength` but not with `maxTimeSeriesLength`.",
        ),
      ),
      timeSeriesTimestampColumn: v.pipe(
        v.string(),
        v.description('Column to be designated as time series timestamp for ARIMA model.'),
      ),
      treeMethod: v.pipe(
        v.picklist(['TREE_METHOD_UNSPECIFIED', 'AUTO', 'EXACT', 'APPROX', 'HIST']),
        v.description('Tree construction algorithm for boosted tree models.'),
      ),
      trendSmoothingWindowSize: v.pipe(
        v.string(),
        v.description(
          'Smoothing window size for the trend component. When a positive value is specified, a center moving average smoothing is applied on the history trend. When the smoothing window is out of the boundary at the beginning or the end of the trend, the first element or the last element is padded to fill the smoothing window before the average is applied.',
        ),
      ),
      userColumn: v.pipe(
        v.string(),
        v.description('User column specified for matrix factorization models.'),
      ),
      vertexAiModelVersionAliases: v.pipe(
        v.array(v.string()),
        v.description(
          'The version aliases to apply in Vertex AI model registry. Always overwrite if the version aliases exists in a existing model.',
        ),
      ),
      walsAlpha: v.pipe(
        v.number(),
        v.description(
          'Hyperparameter for matrix factoration when implicit feedback type is specified.',
        ),
      ),
      warmStart: v.pipe(
        v.boolean(),
        v.description('Whether to train a model from the last checkpoint.'),
      ),
      xgboostVersion: v.pipe(
        v.string(),
        v.description('User-selected XGBoost versions for training of XGBoost models.'),
      ),
    }),
  ),
  v.description('Options used in model training.'),
)

export type TrainingOptions = v.InferOutput<typeof TrainingOptionsSchema>

export const HparamTuningTrialSchema = v.pipe(
  v.partial(
    v.object({
      endTimeMs: v.pipe(v.string(), v.description('Ending time of the trial.')),
      errorMessage: v.pipe(
        v.string(),
        v.description('Error message for FAILED and INFEASIBLE trial.'),
      ),
      evalLoss: v.pipe(
        v.number(),
        v.description('Loss computed on the eval data at the end of trial.'),
      ),
      evaluationMetrics: v.pipe(
        EvaluationMetricsSchema,
        v.description(
          'Evaluation metrics of this trial calculated on the test data. Empty in Job API.',
        ),
      ),
      hparamTuningEvaluationMetrics: v.pipe(
        EvaluationMetricsSchema,
        v.description(
          'Hyperparameter tuning evaluation metrics of this trial calculated on the eval data. Unlike evaluation_metrics, only the fields corresponding to the hparam_tuning_objectives are set.',
        ),
      ),
      hparams: v.pipe(
        TrainingOptionsSchema,
        v.description('The hyperprameters selected for this trial.'),
      ),
      startTimeMs: v.pipe(v.string(), v.description('Starting time of the trial.')),
      status: v.pipe(
        v.picklist([
          'TRIAL_STATUS_UNSPECIFIED',
          'NOT_STARTED',
          'RUNNING',
          'SUCCEEDED',
          'FAILED',
          'INFEASIBLE',
          'STOPPED_EARLY',
        ]),
        v.description('The status of the trial.'),
      ),
      trainingLoss: v.pipe(
        v.number(),
        v.description('Loss computed on the training data at the end of trial.'),
      ),
      trialId: v.pipe(v.string(), v.description('1-based index of the trial.')),
    }),
  ),
  v.description(
    'Training info of a trial in [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models.',
  ),
)

export type HparamTuningTrial = v.InferOutput<typeof HparamTuningTrialSchema>

export const IndexUnusedReasonSchema = v.pipe(
  v.partial(
    v.object({
      baseTable: v.pipe(
        TableReferenceSchema,
        v.description(
          'Specifies the base table involved in the reason that no search index was used.',
        ),
      ),
      code: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Specifies the high-level reason for the scenario when no search index was used.',
        ),
      ),
      indexName: v.pipe(
        v.string(),
        v.description('Specifies the name of the unused search index, if available.'),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'Free form human-readable reason for the scenario when no search index was used.',
        ),
      ),
    }),
  ),
  v.description('Reason about why no search index was used in the search query (or sub-query).'),
)

export type IndexUnusedReason = v.InferOutput<typeof IndexUnusedReasonSchema>

export const InputDataChangeSchema = v.pipe(
  v.partial(
    v.object({
      recordsReadDiffPercentage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Output only. Records read difference percentage compared to a previous run.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about the input data change insight.'),
)

export type InputDataChange = v.InferOutput<typeof InputDataChangeSchema>

export const PrincipalComponentInfoSchema = v.pipe(
  v.partial(
    v.object({
      cumulativeExplainedVarianceRatio: v.pipe(
        v.number(),
        v.description(
          'The explained_variance is pre-ordered in the descending order to compute the cumulative explained variance ratio.',
        ),
      ),
      explainedVariance: v.pipe(
        v.number(),
        v.description(
          'Explained variance by this principal component, which is simply the eigenvalue.',
        ),
      ),
      explainedVarianceRatio: v.pipe(
        v.number(),
        v.description('Explained_variance over the total explained variance.'),
      ),
      principalComponentId: v.pipe(v.string(), v.description('Id of the principal component.')),
    }),
  ),
  v.description(
    'Principal component infos, used only for eigen decomposition based models, e.g., PCA. Ordered by explained_variance in the descending order.',
  ),
)

export type PrincipalComponentInfo = v.InferOutput<typeof PrincipalComponentInfoSchema>

export const IterationResultSchema = v.pipe(
  v.partial(
    v.object({
      arimaResult: v.pipe(ArimaResultSchema, v.description('Arima result.')),
      clusterInfos: v.pipe(
        v.array(ClusterInfoSchema),
        v.description('Information about top clusters for clustering models.'),
      ),
      durationMs: v.pipe(
        v.string(),
        v.description('Time taken to run the iteration in milliseconds.'),
      ),
      evalLoss: v.pipe(
        v.number(),
        v.description('Loss computed on the eval data at the end of iteration.'),
      ),
      index: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the iteration, 0 based.'),
      ),
      learnRate: v.pipe(v.number(), v.description('Learn rate used for this iteration.')),
      principalComponentInfos: v.pipe(
        v.array(PrincipalComponentInfoSchema),
        v.description('The information of the principal components.'),
      ),
      trainingLoss: v.pipe(
        v.number(),
        v.description('Loss computed on the training data at the end of iteration.'),
      ),
    }),
  ),
  v.description('Information about a single iteration of the training run.'),
)

export type IterationResult = v.InferOutput<typeof IterationResultSchema>

export const JobConfigurationTableCopySchema = v.pipe(
  v.partial(
    v.object({
      createDisposition: v.pipe(
        v.string(),
        v.description(
          "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
        ),
      ),
      destinationEncryptionConfiguration: v.pipe(
        EncryptionConfigurationSchema,
        v.description('Custom encryption configuration (e.g., Cloud KMS keys).'),
      ),
      destinationExpirationTime: v.pipe(
        v.string(),
        v.description(
          'Optional. The time when the destination table expires. Expired tables will be deleted and their storage reclaimed.',
        ),
      ),
      destinationTable: v.pipe(
        TableReferenceSchema,
        v.description('[Required] The destination table.'),
      ),
      operationType: v.pipe(
        v.picklist(['OPERATION_TYPE_UNSPECIFIED', 'COPY', 'SNAPSHOT', 'RESTORE', 'CLONE']),
        v.description('Optional. Supported operation types in table copy job.'),
      ),
      sourceTable: v.pipe(TableReferenceSchema, v.description('[Pick one] Source table to copy.')),
      sourceTables: v.pipe(
        v.array(TableReferenceSchema),
        v.description('[Pick one] Source tables to copy.'),
      ),
      writeDisposition: v.pipe(
        v.string(),
        v.description(
          "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the table data and uses the schema and table constraints from the source table. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_EMPTY. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
        ),
      ),
    }),
  ),
  v.description(
    'JobConfigurationTableCopy configures a job that copies data from one table to another. For more information on copying tables, see [Copy a table](https://cloud.google.com/bigquery/docs/managing-tables#copy-table).',
  ),
)

export type JobConfigurationTableCopy = v.InferOutput<typeof JobConfigurationTableCopySchema>

export const ModelExtractOptionsSchema = v.pipe(
  v.partial(
    v.object({
      trialId: v.pipe(
        v.string(),
        v.description(
          'The 1-based ID of the trial to be exported from a hyperparameter tuning model. If not specified, the trial with id = [Model](/bigquery/docs/reference/rest/v2/models#resource:-model).defaultTrialId is exported. This field is ignored for models not trained with hyperparameter tuning.',
        ),
      ),
    }),
  ),
  v.description('Options related to model extraction.'),
)

export type ModelExtractOptions = v.InferOutput<typeof ModelExtractOptionsSchema>

export const ModelReferenceSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.pipe(
        v.string(),
        v.description('Required. The ID of the dataset containing this model.'),
      ),
      modelId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID of the model. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 1,024 characters.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Required. The ID of the project containing this model.'),
      ),
    }),
  ),
  v.description('Id path of a model.'),
)

export type ModelReference = v.InferOutput<typeof ModelReferenceSchema>

export const JobConfigurationExtractSchema = v.pipe(
  v.object({
    compression: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The compression type to use for exported files. Possible values include DEFLATE, GZIP, NONE, SNAPPY, and ZSTD. The default value is NONE. Not all compression formats are support for all file formats. DEFLATE is only supported for Avro. ZSTD is only supported for Parquet. Not applicable when extracting models.',
        ),
      ),
    ),
    destinationFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The exported file format. Possible values include CSV, NEWLINE_DELIMITED_JSON, PARQUET, or AVRO for tables and ML_TF_SAVED_MODEL or ML_XGBOOST_BOOSTER for models. The default value for tables is CSV. Tables with nested or repeated fields cannot be exported as CSV. The default value for models is ML_TF_SAVED_MODEL.',
        ),
      ),
    ),
    destinationUri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Pick one] DEPRECATED: Use destinationUris instead, passing only one URI as necessary. The fully-qualified Google Cloud Storage URI where the extracted table should be written.',
        ),
      ),
    ),
    destinationUris: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          '[Pick one] A list of fully-qualified Google Cloud Storage URIs where the extracted table should be written.',
        ),
      ),
    ),
    fieldDelimiter: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Optional. When extracting data in CSV format, this defines the delimiter to use between fields in the exported data. Default is ','. Not applicable when extracting models.",
        ),
      ),
    ),
    modelExtractOptions: v.optional(
      v.pipe(
        ModelExtractOptionsSchema,
        v.description('Optional. Model extract options only applicable when extracting models.'),
      ),
    ),
    printHeader: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Optional. Whether to print out a header row in the results. Default is true. Not applicable when extracting models.',
      ),
    ),
    sourceModel: v.optional(
      v.pipe(ModelReferenceSchema, v.description('A reference to the model being exported.')),
    ),
    sourceTable: v.optional(
      v.pipe(TableReferenceSchema, v.description('A reference to the table being exported.')),
    ),
    useAvroLogicalTypes: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether to use logical types when extracting to AVRO format. Not applicable when extracting models.',
        ),
      ),
    ),
  }),
  v.description(
    'JobConfigurationExtract configures a job that exports data from a BigQuery table into Google Cloud Storage.',
  ),
)

export type JobConfigurationExtract = v.InferOutput<typeof JobConfigurationExtractSchema>

export const RangePartitioningSchema = v.partial(
  v.object({
    field: v.pipe(
      v.string(),
      v.description(
        'Required. [Experimental] The table is partitioned by this field. The field must be a top-level NULLABLE/REQUIRED field. The only supported type is INTEGER/INT64.',
      ),
    ),
    range: v.pipe(
      v.partial(
        v.object({
          end: v.pipe(
            v.string(),
            v.description('[Experimental] The end of range partitioning, exclusive.'),
          ),
          interval: v.pipe(v.string(), v.description('[Experimental] The width of each interval.')),
          start: v.pipe(
            v.string(),
            v.description('[Experimental] The start of range partitioning, inclusive.'),
          ),
        }),
      ),
      v.description('[Experimental] Defines the ranges for range partitioning.'),
    ),
  }),
)

export type RangePartitioning = v.InferOutput<typeof RangePartitioningSchema>

export const TimePartitioningSchema = v.object({
  expirationMs: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional. Number of milliseconds for which to keep the storage for a partition. A wrapper is used here because 0 is an invalid value.',
      ),
    ),
  ),
  field: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Optional. If not set, the table is partitioned by pseudo column '_PARTITIONTIME'; if set, the table is partitioned by this field. The field must be a top-level TIMESTAMP or DATE field. Its mode must be NULLABLE or REQUIRED. A wrapper is used here because an empty string is an invalid value.",
      ),
    ),
  ),
  requirePartitionFilter: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified. This field is deprecated; please set the field with the same name on the table itself instead. This field needs a wrapper because we want to output the default value, false, if the user explicitly set it.',
    ),
    v.metadata({ deprecated: true }),
  ),
  type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required. The supported types are DAY, HOUR, MONTH, and YEAR, which will generate one partition per day, hour, month, and year, respectively.',
      ),
    ),
  ),
})

export type TimePartitioning = v.InferOutput<typeof TimePartitioningSchema>

export const JobConfigurationLoadSchema = v.pipe(
  v.object({
    allowJaggedRows: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. Accept rows that are missing trailing optional columns. The missing values are treated as nulls. If false, records with missing trailing columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. Only applicable to CSV, ignored for other formats.',
        ),
      ),
    ),
    allowQuotedNewlines: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if BigQuery should allow quoted data sections that contain newline characters in a CSV file. The default value is false.',
        ),
      ),
    ),
    autodetect: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates if we should automatically infer the options and schema for CSV and JSON sources.',
        ),
      ),
    ),
    clustering: v.optional(
      v.pipe(
        ClusteringSchema,
        v.description('Clustering specification for the destination table.'),
      ),
    ),
    connectionProperties: v.optional(
      v.pipe(
        v.array(ConnectionPropertySchema),
        v.description(
          "Optional. Connection properties which can modify the load job behavior. Currently, only the 'session_id' connection property is supported, and is used to resolve _SESSION appearing as the dataset id.",
        ),
      ),
    ),
    copyFilesOnly: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. [Experimental] Configures the load job to only copy files to the destination BigLake managed table with an external storage_uri, without reading file content and writing them to new files. Copying files only is supported when: * source_uris are in the same external storage system as the destination table but they do not overlap with storage_uri of the destination table. * source_format is the same file format as the destination table. * destination_table is an existing BigLake managed table. Its schema does not have default value expression. It schema does not have type parameters other than precision and scale. * No options other than the above are specified.',
        ),
      ),
    ),
    createDisposition: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
        ),
      ),
    ),
    createSession: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Optional. If this property is true, the job creates a new session using a randomly generated session_id. To continue using a created session with subsequent queries, pass the existing session identifier as a `ConnectionProperty` value. The session identifier is returned as part of the `SessionInfo` message within the query statistics. The new session's location will be set to `Job.JobReference.location` if it is present, otherwise it's set to the default location based on existing routing logic.",
        ),
      ),
    ),
    decimalTargetTypes: v.optional(
      v.pipe(
        v.array(v.picklist(['DECIMAL_TARGET_TYPE_UNSPECIFIED', 'NUMERIC', 'BIGNUMERIC', 'STRING'])),
        v.description(
          'Defines the list of possible SQL data types to which the source decimal values are converted. This list and the precision and the scale parameters of the decimal field determine the target type. In the order of NUMERIC, BIGNUMERIC, and STRING, a type is picked if it is in the specified list and if it supports the precision and the scale. STRING supports all precision and scale values. If none of the listed types supports the precision and the scale, the type supporting the widest range in the specified list is picked, and if a value exceeds the supported range when reading the data, an error will be thrown. Example: Suppose the value of this field is ["NUMERIC", "BIGNUMERIC"]. If (precision,scale) is: * (38,9) -> NUMERIC; * (39,9) -> BIGNUMERIC (NUMERIC cannot hold 30 integer digits); * (38,10) -> BIGNUMERIC (NUMERIC cannot hold 10 fractional digits); * (76,38) -> BIGNUMERIC; * (77,38) -> BIGNUMERIC (error if value exeeds supported range). This field cannot contain duplicate types. The order of the types in this field is ignored. For example, ["BIGNUMERIC", "NUMERIC"] is the same as ["NUMERIC", "BIGNUMERIC"] and NUMERIC always takes precedence over BIGNUMERIC. Defaults to ["NUMERIC", "STRING"] for ORC and ["NUMERIC"] for the other file formats.',
        ),
      ),
    ),
    destinationEncryptionConfiguration: v.optional(
      v.pipe(
        EncryptionConfigurationSchema,
        v.description('Custom encryption configuration (e.g., Cloud KMS keys)'),
      ),
    ),
    destinationTable: v.optional(
      v.pipe(
        TableReferenceSchema,
        v.description('[Required] The destination table to load the data into.'),
      ),
    ),
    destinationTableProperties: v.optional(
      v.pipe(
        DestinationTablePropertiesSchema,
        v.description(
          'Optional. [Experimental] Properties with which to create the destination table if it is new.',
        ),
      ),
    ),
    encoding: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Optional. The character encoding of the data. The supported values are UTF-8, ISO-8859-1, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8. BigQuery decodes the data after the raw, binary data has been split using the values of the `quote` and `fieldDelimiter` properties. If you don't specify an encoding, or if you specify a UTF-8 encoding when the CSV file is not UTF-8 encoded, BigQuery attempts to convert the data to UTF-8. Generally, your data loads successfully, but it may not match byte-for-byte what you expect. To avoid this, specify the correct encoding by using the `--encoding` flag. If BigQuery can't convert a character other than the ASCII `0` character, BigQuery converts the character to the standard Unicode replacement character: �.",
        ),
      ),
    ),
    fieldDelimiter: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The separator character for fields in a CSV file. The separator is interpreted as a single byte. For files encoded in ISO-8859-1, any single character can be used as a separator. For files encoded in UTF-8, characters represented in decimal range 1-127 (U+0001-U+007F) can be used without any modification. UTF-8 characters encoded with multiple bytes (i.e. U+0080 and above) will have only the first byte used for separating fields. The remaining bytes will be treated as a part of the field. BigQuery also supports the escape sequence "\\t" (U+0009) to specify a tab separator. The default value is comma (",", U+002C).',
        ),
      ),
    ),
    fileSetSpecType: v.optional(
      v.pipe(
        v.picklist([
          'FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH',
          'FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST',
        ]),
        v.description(
          'Optional. Specifies how source URIs are interpreted for constructing the file set to load. By default, source URIs are expanded against the underlying storage. You can also specify manifest files to control how the file set is constructed. This option is only applicable to object storage systems.',
        ),
      ),
    ),
    hivePartitioningOptions: v.optional(
      v.pipe(
        HivePartitioningOptionsSchema,
        v.description(
          'Optional. When set, configures hive partitioning support. Not all storage formats support hive partitioning -- requesting hive partitioning on an unsupported format will lead to an error, as will providing an invalid specification.',
        ),
      ),
    ),
    ignoreUnknownValues: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Optional. Indicates if BigQuery should allow extra values that are not represented in the table schema. If true, the extra values are ignored. If false, records with extra columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. The sourceFormat property determines what BigQuery treats as an extra value: CSV: Trailing columns JSON: Named values that don't match any column names in the table schema Avro, Parquet, ORC: Fields in the file schema that don't exist in the table schema.",
        ),
      ),
    ),
    jsonExtension: v.optional(
      v.pipe(
        v.picklist(['JSON_EXTENSION_UNSPECIFIED', 'GEOJSON']),
        v.description(
          'Optional. Load option to be used together with source_format newline-delimited JSON to indicate that a variant of JSON is being loaded. To load newline-delimited GeoJSON, specify GEOJSON (and source_format must be set to NEWLINE_DELIMITED_JSON).',
        ),
      ),
    ),
    maxBadRecords: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum number of bad records that BigQuery can ignore when running the job. If the number of bad records exceeds this value, an invalid error is returned in the job result. The default value is 0, which requires that all records are valid. This is only supported for CSV and NEWLINE_DELIMITED_JSON file formats.',
        ),
      ),
    ),
    nullMarker: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. Specifies a string that represents a null value in a CSV file. For example, if you specify "\\N", BigQuery interprets "\\N" as a null value when loading a CSV file. The default value is the empty string. If you set this property to a custom value, BigQuery throws an error if an empty string is present for all data types except for STRING and BYTE. For STRING and BYTE columns, BigQuery interprets the empty string as an empty value.',
        ),
      ),
    ),
    parquetOptions: v.optional(
      v.pipe(
        ParquetOptionsSchema,
        v.description('Optional. Additional properties to set if sourceFormat is set to PARQUET.'),
      ),
    ),
    preserveAsciiControlCharacters: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Optional. When sourceFormat is set to \"CSV\", this indicates whether the embedded ASCII control characters (the first 32 characters in the ASCII-table, from '\\x00' to '\\x1F') are preserved.",
        ),
      ),
    ),
    projectionFields: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'If sourceFormat is set to "DATASTORE_BACKUP", indicates which entity properties to load into BigQuery from a Cloud Datastore backup. Property names are case sensitive and must be top-level properties. If no properties are specified, BigQuery loads all properties. If any named property isn\'t found in the Cloud Datastore backup, an invalid error is returned in the job result.',
        ),
      ),
    ),
    quote: v.pipe(
      v.optional(v.pipe(v.string(), v.regex(/.?/)), '"'),
      v.description(
        "Optional. The value that is used to quote data sections in a CSV file. BigQuery converts the string to ISO-8859-1 encoding, and then uses the first byte of the encoded string to split the data in its raw, binary state. The default value is a double-quote ('\"'). If your data does not contain quoted sections, set the property value to an empty string. If your data contains quoted newline characters, you must also set the allowQuotedNewlines property to true. To include the specific quote character within a quoted value, precede it with an additional matching quote character. For example, if you want to escape the default character ' \" ', use ' \"\" '. @default \"",
      ),
    ),
    rangePartitioning: v.optional(
      v.pipe(
        RangePartitioningSchema,
        v.description(
          'Range partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
        ),
      ),
    ),
    referenceFileSchemaUri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The user can provide a reference file with the reader schema. This file is only loaded if it is part of source URIs, but is not loaded otherwise. It is enabled for the following formats: AVRO, PARQUET, ORC.',
        ),
      ),
    ),
    schema: v.optional(
      v.pipe(
        TableSchemaSchema,
        v.description(
          "Optional. The schema for the destination table. The schema can be omitted if the destination table already exists, or if you're loading data from Google Cloud Datastore.",
        ),
      ),
    ),
    schemaInline: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Deprecated] The inline schema. For CSV schemas, specify as "Field1:Type1[,Field2:Type2]*". For example, "foo:STRING, bar:INTEGER, baz:FLOAT".',
        ),
      ),
    ),
    schemaInlineFormat: v.optional(
      v.pipe(v.string(), v.description('[Deprecated] The format of the schemaInline property.')),
    ),
    schemaUpdateOptions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Allows the schema of the destination table to be updated as a side effect of the load job if a schema is autodetected or supplied in the job configuration. Schema update options are supported in two cases: when writeDisposition is WRITE_APPEND; when writeDisposition is WRITE_TRUNCATE and the destination table is a partition of a table, specified by partition decorators. For normal tables, WRITE_TRUNCATE will always overwrite the schema. One or more of the following values are specified: * ALLOW_FIELD_ADDITION: allow adding a nullable field to the schema. * ALLOW_FIELD_RELAXATION: allow relaxing a required field in the original schema to nullable.',
        ),
      ),
    ),
    skipLeadingRows: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The number of rows at the top of a CSV file that BigQuery will skip when loading the data. The default value is 0. This property is useful if you have header rows in the file that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
        ),
      ),
    ),
    sourceFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The format of the data files. For CSV files, specify "CSV". For datastore backups, specify "DATASTORE_BACKUP". For newline-delimited JSON, specify "NEWLINE_DELIMITED_JSON". For Avro, specify "AVRO". For parquet, specify "PARQUET". For orc, specify "ORC". The default value is CSV.',
        ),
      ),
    ),
    sourceUris: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "[Required] The fully-qualified URIs that point to your data in Google Cloud. For Google Cloud Storage URIs: Each URI can contain one '*' wildcard character and it must come after the 'bucket' name. Size limits related to load jobs apply to external data sources. For Google Cloud Bigtable URIs: Exactly one URI can be specified and it has be a fully specified and valid HTTPS URL for a Google Cloud Bigtable table. For Google Cloud Datastore backups: Exactly one URI can be specified. Also, the '*' wildcard character is not allowed.",
        ),
      ),
    ),
    timePartitioning: v.optional(
      v.pipe(
        TimePartitioningSchema,
        v.description(
          'Time-based partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
        ),
      ),
    ),
    useAvroLogicalTypes: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. If sourceFormat is set to "AVRO", indicates whether to interpret logical types as the corresponding BigQuery data type (for example, TIMESTAMP), instead of using the raw type (for example, INTEGER).',
        ),
      ),
    ),
    writeDisposition: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the data, removes the constraints and uses the schema from the load job. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_APPEND. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
        ),
      ),
    ),
  }),
  v.description(
    'JobConfigurationLoad contains the configuration properties for loading data into a destination table.',
  ),
)

export type JobConfigurationLoad = v.InferOutput<typeof JobConfigurationLoadSchema>

type QueryParameterTypeType = {
  arrayType?: QueryParameterTypeType | undefined
  rangeElementType?: QueryParameterTypeType | undefined
  structTypes?:
    | {
        description?: string | undefined
        name?: string | undefined
        type?: QueryParameterTypeType | undefined
      }[]
    | undefined
  type?: string | undefined
}

export const QueryParameterTypeSchema: v.GenericSchema<QueryParameterTypeType> = v.pipe(
  v.partial(
    v.object({
      arrayType: v.pipe(
        v.lazy(() => QueryParameterTypeSchema),
        v.description("Optional. The type of the array's elements, if this is an array."),
      ),
      rangeElementType: v.pipe(
        v.lazy(() => QueryParameterTypeSchema),
        v.description('Optional. The element type of the range, if this is a range.'),
      ),
      structTypes: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                description: v.pipe(
                  v.string(),
                  v.description('Optional. Human-oriented description of the field.'),
                ),
                name: v.pipe(v.string(), v.description('Optional. The name of this field.')),
                type: v.pipe(
                  v.lazy(() => QueryParameterTypeSchema),
                  v.description('Required. The type of this field.'),
                ),
              }),
            ),
            v.description('The type of a struct parameter.'),
          ),
        ),
        v.description(
          'Optional. The types of the fields of this struct, in order, if this is a struct.',
        ),
      ),
      type: v.pipe(v.string(), v.description('Required. The top level type of this field.')),
    }),
  ),
  v.description('The type of a query parameter.'),
)

export type QueryParameterType = v.InferOutput<typeof QueryParameterTypeSchema>

type QueryParameterValueType = {
  arrayValues?: QueryParameterValueType[] | undefined
  rangeValue?: v.InferOutput<typeof RangeValueSchema> | undefined
  structValues?: { [key: string]: QueryParameterValueType } | undefined
  value?: string | undefined
}

export const QueryParameterValueSchema: v.GenericSchema<QueryParameterValueType> = v.pipe(
  v.partial(
    v.object({
      arrayValues: v.pipe(
        v.array(v.lazy(() => QueryParameterValueSchema)),
        v.description('Optional. The array values, if this is an array type.'),
      ),
      rangeValue: v.pipe(
        v.lazy(() => RangeValueSchema),
        v.description('Optional. The range value, if this is a range type.'),
      ),
      structValues: v.pipe(
        v.record(
          v.string(),
          v.lazy(() => QueryParameterValueSchema),
        ),
        v.description('The struct field values.'),
      ),
      value: v.pipe(
        v.string(),
        v.description('Optional. The value of this value, if a simple scalar type.'),
      ),
    }),
  ),
  v.description('The value of a query parameter.'),
)

export type QueryParameterValue = v.InferOutput<typeof QueryParameterValueSchema>

type RangeValueType = {
  end?: v.InferOutput<typeof QueryParameterValueSchema> | undefined
  start?: v.InferOutput<typeof QueryParameterValueSchema> | undefined
}

export const RangeValueSchema: v.GenericSchema<RangeValueType> = v.pipe(
  v.partial(
    v.object({
      end: v.pipe(
        v.lazy(() => QueryParameterValueSchema),
        v.description(
          'Optional. The end value of the range. A missing value represents an unbounded end.',
        ),
      ),
      start: v.pipe(
        v.lazy(() => QueryParameterValueSchema),
        v.description(
          'Optional. The start value of the range. A missing value represents an unbounded start.',
        ),
      ),
    }),
  ),
  v.description('Represents the value of a range.'),
)

export type RangeValue = v.InferOutput<typeof RangeValueSchema>

export const QueryParameterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Optional. If unset, this is a positional parameter. Otherwise, should be unique within a query.',
        ),
      ),
      parameterType: v.pipe(
        QueryParameterTypeSchema,
        v.description('Required. The type of this parameter.'),
      ),
      parameterValue: v.pipe(
        QueryParameterValueSchema,
        v.description('Required. The value of this parameter.'),
      ),
    }),
  ),
  v.description('A parameter given to a query.'),
)

export type QueryParameter = v.InferOutput<typeof QueryParameterSchema>

export const ScriptOptionsSchema = v.pipe(
  v.partial(
    v.object({
      keyResultStatement: v.pipe(
        v.picklist(['KEY_RESULT_STATEMENT_KIND_UNSPECIFIED', 'LAST', 'FIRST_SELECT']),
        v.description(
          'Determines which statement in the script represents the "key result", used to populate the schema and query results of the script job. Default is LAST.',
        ),
      ),
      statementByteBudget: v.pipe(
        v.string(),
        v.description(
          'Limit on the number of bytes billed per statement. Exceeding this budget results in an error.',
        ),
      ),
      statementTimeoutMs: v.pipe(
        v.string(),
        v.description('Timeout period for each statement in a script.'),
      ),
    }),
  ),
  v.description('Options related to script execution.'),
)

export type ScriptOptions = v.InferOutput<typeof ScriptOptionsSchema>

export const SystemVariablesSchema = v.pipe(
  v.partial(
    v.object({
      types: v.pipe(
        v.record(v.string(), StandardSqlDataTypeSchema),
        v.description('Output only. Data type for each system variable.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Output only. Value for each system variable.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('System variables given to a query.'),
)

export type SystemVariables = v.InferOutput<typeof SystemVariablesSchema>

export const UserDefinedFunctionResourceSchema = v.pipe(
  v.partial(
    v.object({
      inlineCode: v.pipe(
        v.string(),
        v.description(
          '[Pick one] An inline resource that contains code for a user-defined function (UDF). Providing a inline code resource is equivalent to providing a URI for a file containing the same code.',
        ),
      ),
      resourceUri: v.pipe(
        v.string(),
        v.description(
          '[Pick one] A code resource to load from a Google Cloud Storage URI (gs://bucket/path).',
        ),
      ),
    }),
  ),
  v.description(
    ' This is used for defining User Defined Function (UDF) resources only when using legacy SQL. Users of GoogleSQL should leverage either DDL (e.g. CREATE [TEMPORARY] FUNCTION ... ) or the Routines API to define UDF resources. For additional information on migrating, see: https://cloud.google.com/bigquery/docs/reference/standard-sql/migrating-from-legacy-sql#differences_in_user-defined_javascript_functions',
  ),
)

export type UserDefinedFunctionResource = v.InferOutput<typeof UserDefinedFunctionResourceSchema>

export const JobConfigurationQuerySchema = v.pipe(
  v.object({
    allowLargeResults: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Optional. If true and query uses legacy SQL dialect, allows the query to produce arbitrarily large result tables at a slight cost in performance. Requires destinationTable to be set. For GoogleSQL queries, this flag is ignored and large results are always allowed. However, you must still set destinationTable when result size exceeds the allowed maximum response size.',
      ),
    ),
    clustering: v.optional(
      v.pipe(
        ClusteringSchema,
        v.description('Clustering specification for the destination table.'),
      ),
    ),
    connectionProperties: v.optional(
      v.pipe(
        v.array(ConnectionPropertySchema),
        v.description('Connection properties which can modify the query behavior.'),
      ),
    ),
    continuous: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
        ),
      ),
    ),
    createDisposition: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
        ),
      ),
    ),
    createSession: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "If this property is true, the job creates a new session using a randomly generated session_id. To continue using a created session with subsequent queries, pass the existing session identifier as a `ConnectionProperty` value. The session identifier is returned as part of the `SessionInfo` message within the query statistics. The new session's location will be set to `Job.JobReference.location` if it is present, otherwise it's set to the default location based on existing routing logic.",
        ),
      ),
    ),
    defaultDataset: v.optional(
      v.pipe(
        DatasetReferenceSchema,
        v.description(
          'Optional. Specifies the default dataset to use for unqualified table names in the query. This setting does not alter behavior of unqualified dataset names. Setting the system variable `@@dataset_id` achieves the same behavior. See https://cloud.google.com/bigquery/docs/reference/system-variables for more information on system variables.',
        ),
      ),
    ),
    destinationEncryptionConfiguration: v.optional(
      v.pipe(
        EncryptionConfigurationSchema,
        v.description('Custom encryption configuration (e.g., Cloud KMS keys)'),
      ),
    ),
    destinationTable: v.optional(
      v.pipe(
        TableReferenceSchema,
        v.description(
          'Optional. Describes the table where the query results should be stored. This property must be set for large results that exceed the maximum response size. For queries that produce anonymous (cached) results, this field will be populated by BigQuery.',
        ),
      ),
    ),
    flattenResults: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Optional. If true and query uses legacy SQL dialect, flattens all nested and repeated fields in the query results. allowLargeResults must be true if this is set to false. For GoogleSQL queries, this flag is ignored and results are never flattened.',
      ),
    ),
    maximumBillingTier: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        1,
      ),
      v.description(
        'Optional. [Deprecated] Maximum billing tier allowed for this query. The billing tier controls the amount of compute resources allotted to the query, and multiplies the on-demand cost of the query accordingly. A query that runs within its allotted resources will succeed and indicate its billing tier in statistics.query.billingTier, but if the query exceeds its allotted resources, it will fail with billingTierLimitExceeded. WARNING: The billed byte amount can be multiplied by an amount up to this number! Most users should not need to alter this setting, and we recommend that you avoid introducing new uses of it.',
      ),
    ),
    maximumBytesBilled: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Limits the bytes billed for this job. Queries that will have bytes billed beyond this limit will fail (without incurring a charge). If unspecified, this will be set to your project default.',
        ),
      ),
    ),
    parameterMode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
        ),
      ),
    ),
    preserveNulls: v.optional(
      v.pipe(v.boolean(), v.description('[Deprecated] This property is deprecated.')),
    ),
    priority: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. Specifies a priority for the query. Possible values include INTERACTIVE and BATCH. The default value is INTERACTIVE.',
        ),
      ),
    ),
    query: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Required] SQL query text to execute. The useLegacySql field can be used to indicate whether the query uses legacy SQL or GoogleSQL.',
        ),
      ),
    ),
    queryParameters: v.optional(
      v.pipe(
        v.array(QueryParameterSchema),
        v.description('Query parameters for GoogleSQL queries.'),
      ),
    ),
    rangePartitioning: v.optional(
      v.pipe(
        RangePartitioningSchema,
        v.description(
          'Range partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
        ),
      ),
    ),
    schemaUpdateOptions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Allows the schema of the destination table to be updated as a side effect of the query job. Schema update options are supported in two cases: when writeDisposition is WRITE_APPEND; when writeDisposition is WRITE_TRUNCATE and the destination table is a partition of a table, specified by partition decorators. For normal tables, WRITE_TRUNCATE will always overwrite the schema. One or more of the following values are specified: * ALLOW_FIELD_ADDITION: allow adding a nullable field to the schema. * ALLOW_FIELD_RELAXATION: allow relaxing a required field in the original schema to nullable.',
        ),
      ),
    ),
    scriptOptions: v.optional(
      v.pipe(ScriptOptionsSchema, v.description('Options controlling the execution of scripts.')),
    ),
    systemVariables: v.optional(
      v.pipe(
        SystemVariablesSchema,
        v.description(
          'Output only. System variables for GoogleSQL queries. A system variable is output if the variable is settable and its value differs from the system default. "@@" prefix is not included in the name of the System variables.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    tableDefinitions: v.optional(
      v.pipe(
        v.record(v.string(), ExternalDataConfigurationSchema),
        v.description(
          'Optional. You can specify external table definitions, which operate as ephemeral tables that can be queried. These definitions are configured using a JSON map, where the string key represents the table identifier, and the value is the corresponding external data configuration object.',
        ),
      ),
    ),
    timePartitioning: v.optional(
      v.pipe(
        TimePartitioningSchema,
        v.description(
          'Time-based partitioning specification for the destination table. Only one of timePartitioning and rangePartitioning should be specified.',
        ),
      ),
    ),
    useLegacySql: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        "Optional. Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
      ),
    ),
    useQueryCache: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. Moreover, the query cache is only available when a query does not have a destination table specified. The default value is true.',
      ),
    ),
    userDefinedFunctionResources: v.optional(
      v.pipe(
        v.array(UserDefinedFunctionResourceSchema),
        v.description('Describes user-defined function resources used in the query.'),
      ),
    ),
    writeDisposition: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the data, removes the constraints, and uses the schema from the query result. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_EMPTY. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
        ),
      ),
    ),
  }),
  v.description('JobConfigurationQuery configures a BigQuery query job.'),
)

export type JobConfigurationQuery = v.InferOutput<typeof JobConfigurationQuerySchema>

export const JobConfigurationSchema = v.partial(
  v.object({
    copy: v.pipe(JobConfigurationTableCopySchema, v.description('[Pick one] Copies a table.')),
    dryRun: v.pipe(
      v.boolean(),
      v.description(
        "Optional. If set, don't actually run this job. A valid query will return a mostly empty response with some processing statistics, while an invalid query will return the same error it would if it wasn't a dry run. Behavior of non-query jobs is undefined.",
      ),
    ),
    extract: v.pipe(
      JobConfigurationExtractSchema,
      v.description('[Pick one] Configures an extract job.'),
    ),
    jobTimeoutMs: v.pipe(
      v.string(),
      v.description(
        'Optional. Job timeout in milliseconds. If this time limit is exceeded, BigQuery might attempt to stop the job.',
      ),
    ),
    jobType: v.pipe(
      v.string(),
      v.description(
        'Output only. The type of the job. Can be QUERY, LOAD, EXTRACT, COPY or UNKNOWN.',
      ),
    ),
    labels: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'The labels associated with this job. You can use these to organize and group your jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
      ),
    ),
    load: v.pipe(JobConfigurationLoadSchema, v.description('[Pick one] Configures a load job.')),
    query: v.pipe(JobConfigurationQuerySchema, v.description('[Pick one] Configures a query job.')),
  }),
)

export type JobConfiguration = v.InferOutput<typeof JobConfigurationSchema>

export const JobCreationReasonSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist(['CODE_UNSPECIFIED', 'REQUESTED', 'LONG_RUNNING', 'LARGE_RESULTS', 'OTHER']),
        v.description('Output only. Specifies the high level reason why a Job was created.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Reason about why a Job was created from a [`jobs.query`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/query) method when used with `JOB_CREATION_OPTIONAL` Job creation mode. For [`jobs.insert`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/insert) method calls it will always be `REQUESTED`. This feature is not yet available. Jobs will always be created.',
  ),
)

export type JobCreationReason = v.InferOutput<typeof JobCreationReasonSchema>

export const JobStatistics5Schema = v.pipe(
  v.partial(
    v.object({
      copiedLogicalBytes: v.pipe(
        v.string(),
        v.description('Output only. Number of logical bytes copied to the destination table.'),
        v.metadata({ readOnly: true }),
      ),
      copiedRows: v.pipe(
        v.string(),
        v.description('Output only. Number of rows copied to the destination table.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Statistics for a copy job.'),
)

export type JobStatistics5 = v.InferOutput<typeof JobStatistics5Schema>

export const QueryTimelineSampleSchema = v.pipe(
  v.partial(
    v.object({
      activeUnits: v.pipe(
        v.string(),
        v.description(
          'Total number of active workers. This does not correspond directly to slot usage. This is the largest value observed since the last sample.',
        ),
      ),
      completedUnits: v.pipe(
        v.string(),
        v.description('Total parallel units of work completed by this query.'),
      ),
      elapsedMs: v.pipe(
        v.string(),
        v.description('Milliseconds elapsed since the start of query execution.'),
      ),
      estimatedRunnableUnits: v.pipe(
        v.string(),
        v.description(
          'Units of work that can be scheduled immediately. Providing additional slots for these units of work will accelerate the query, if no other query in the reservation needs additional slots.',
        ),
      ),
      pendingUnits: v.pipe(
        v.string(),
        v.description(
          'Total units of work remaining for the query. This number can be revised (increased or decreased) while the query is running.',
        ),
      ),
      totalSlotMs: v.pipe(v.string(), v.description('Cumulative slot-ms consumed by the query.')),
    }),
  ),
  v.description('Summary of the state of query execution at a given time.'),
)

export type QueryTimelineSample = v.InferOutput<typeof QueryTimelineSampleSchema>

export const JobStatistics4Schema = v.pipe(
  v.partial(
    v.object({
      destinationUriFileCounts: v.pipe(
        v.array(v.string()),
        v.description(
          "Output only. Number of files per destination URI or URI pattern specified in the extract configuration. These values will be in the same order as the URIs specified in the 'destinationUris' field.",
        ),
        v.metadata({ readOnly: true }),
      ),
      inputBytes: v.pipe(
        v.string(),
        v.description(
          "Output only. Number of user bytes extracted into the result. This is the byte count as computed by BigQuery for billing purposes and doesn't have any relationship with the number of actual result bytes extracted in the desired format.",
        ),
        v.metadata({ readOnly: true }),
      ),
      timeline: v.pipe(
        v.array(QueryTimelineSampleSchema),
        v.description('Output only. Describes a timeline of job execution.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Statistics for an extract job.'),
)

export type JobStatistics4 = v.InferOutput<typeof JobStatistics4Schema>

export const JobStatistics3Schema = v.pipe(
  v.partial(
    v.object({
      badRecords: v.pipe(
        v.string(),
        v.description(
          'Output only. The number of bad records encountered. Note that if the job has failed because of more bad records encountered than the maximum allowed in the load job configuration, then this number can be less than the total number of bad records present in the input data.',
        ),
        v.metadata({ readOnly: true }),
      ),
      inputFileBytes: v.pipe(
        v.string(),
        v.description('Output only. Number of bytes of source data in a load job.'),
        v.metadata({ readOnly: true }),
      ),
      inputFiles: v.pipe(
        v.string(),
        v.description('Output only. Number of source files in a load job.'),
        v.metadata({ readOnly: true }),
      ),
      outputBytes: v.pipe(
        v.string(),
        v.description(
          'Output only. Size of the loaded data in bytes. Note that while a load job is in the running state, this value may change.',
        ),
        v.metadata({ readOnly: true }),
      ),
      outputRows: v.pipe(
        v.string(),
        v.description(
          'Output only. Number of rows imported in a load job. Note that while an import job is in the running state, this value may change.',
        ),
        v.metadata({ readOnly: true }),
      ),
      timeline: v.pipe(
        v.array(QueryTimelineSampleSchema),
        v.description('Output only. Describes a timeline of job execution.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Statistics for a load job.'),
)

export type JobStatistics3 = v.InferOutput<typeof JobStatistics3Schema>

export const RowAccessPolicyReferenceSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.pipe(
        v.string(),
        v.description('Required. The ID of the dataset containing this row access policy.'),
      ),
      policyId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID of the row access policy. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 256 characters.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Required. The ID of the project containing this row access policy.'),
      ),
      tableId: v.pipe(
        v.string(),
        v.description('Required. The ID of the table containing this row access policy.'),
      ),
    }),
  ),
  v.description('Id path of a row access policy.'),
)

export type RowAccessPolicyReference = v.InferOutput<typeof RowAccessPolicyReferenceSchema>

export const LoadQueryStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      badRecords: v.pipe(
        v.string(),
        v.description(
          'Output only. The number of bad records encountered while processing a LOAD query. Note that if the job has failed because of more bad records encountered than the maximum allowed in the load job configuration, then this number can be less than the total number of bad records present in the input data.',
        ),
        v.metadata({ readOnly: true }),
      ),
      bytesTransferred: v.pipe(
        v.string(),
        v.description(
          'Output only. This field is deprecated. The number of bytes of source data copied over the network for a `LOAD` query. `transferred_bytes` has the canonical value for physical transferred bytes, which is used for BigQuery Omni billing.',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      inputFileBytes: v.pipe(
        v.string(),
        v.description('Output only. Number of bytes of source data in a LOAD query.'),
        v.metadata({ readOnly: true }),
      ),
      inputFiles: v.pipe(
        v.string(),
        v.description('Output only. Number of source files in a LOAD query.'),
        v.metadata({ readOnly: true }),
      ),
      outputBytes: v.pipe(
        v.string(),
        v.description(
          'Output only. Size of the loaded data in bytes. Note that while a LOAD query is in the running state, this value may change.',
        ),
        v.metadata({ readOnly: true }),
      ),
      outputRows: v.pipe(
        v.string(),
        v.description(
          'Output only. Number of rows imported in a LOAD query. Note that while a LOAD query is in the running state, this value may change.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Statistics for a LOAD query.'),
)

export type LoadQueryStatistics = v.InferOutput<typeof LoadQueryStatisticsSchema>

export const MaterializedViewSchema = v.pipe(
  v.partial(
    v.object({
      chosen: v.pipe(
        v.boolean(),
        v.description(
          'Whether the materialized view is chosen for the query. A materialized view can be chosen to rewrite multiple parts of the same query. If a materialized view is chosen to rewrite any part of the query, then this field is true, even if the materialized view was not chosen to rewrite others parts.',
        ),
      ),
      estimatedBytesSaved: v.pipe(
        v.string(),
        v.description(
          'If present, specifies a best-effort estimation of the bytes saved by using the materialized view rather than its base tables.',
        ),
      ),
      rejectedReason: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'If present, specifies the reason why the materialized view was not chosen for the query.',
        ),
      ),
      tableReference: v.pipe(
        TableReferenceSchema,
        v.description('The candidate materialized view.'),
      ),
    }),
  ),
  v.description('A materialized view considered for a query job.'),
)

export type MaterializedView = v.InferOutput<typeof MaterializedViewSchema>

export const MaterializedViewStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      materializedView: v.pipe(
        v.array(MaterializedViewSchema),
        v.description(
          'Materialized views considered for the query job. Only certain materialized views are used. For a detailed list, see the child message. If many materialized views are considered, then the list might be incomplete.',
        ),
      ),
    }),
  ),
  v.description('Statistics of materialized views considered in a query job.'),
)

export type MaterializedViewStatistics = v.InferOutput<typeof MaterializedViewStatisticsSchema>

export const TableMetadataCacheUsageSchema = v.pipe(
  v.partial(
    v.object({
      explanation: v.pipe(
        v.string(),
        v.description('Free form human-readable reason metadata caching was unused for the job.'),
      ),
      tableReference: v.pipe(
        TableReferenceSchema,
        v.description('Metadata caching eligible table referenced in the query.'),
      ),
      tableType: v.pipe(
        v.string(),
        v.description('[Table type](/bigquery/docs/reference/rest/v2/tables#Table.FIELDS.type).'),
      ),
      unusedReason: v.pipe(
        v.picklist([
          'UNUSED_REASON_UNSPECIFIED',
          'EXCEEDED_MAX_STALENESS',
          'METADATA_CACHING_NOT_ENABLED',
          'OTHER_REASON',
        ]),
        v.description('Reason for not using metadata caching for the table.'),
      ),
    }),
  ),
  v.description(
    'Table level detail on the usage of metadata caching. Only set for Metadata caching eligible tables referenced in the query.',
  ),
)

export type TableMetadataCacheUsage = v.InferOutput<typeof TableMetadataCacheUsageSchema>

export const MetadataCacheStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      tableMetadataCacheUsage: v.pipe(
        v.array(TableMetadataCacheUsageSchema),
        v.description('Set for the Metadata caching eligible tables referenced in the query.'),
      ),
    }),
  ),
  v.description('Statistics for metadata caching in BigLake tables.'),
)

export type MetadataCacheStatistics = v.InferOutput<typeof MetadataCacheStatisticsSchema>

export const MlStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      hparamTrials: v.pipe(
        v.array(HparamTuningTrialSchema),
        v.description(
          'Output only. Trials of a [hyperparameter tuning job](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) sorted by trial_id.',
        ),
        v.metadata({ readOnly: true }),
      ),
      iterationResults: v.pipe(
        v.array(IterationResultSchema),
        v.description(
          'Results for all completed iterations. Empty for [hyperparameter tuning jobs](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview).',
        ),
      ),
      maxIterations: v.pipe(
        v.string(),
        v.description(
          "Output only. Maximum number of iterations specified as max_iterations in the 'CREATE MODEL' query. The actual number of iterations may be less than this number due to early stop.",
        ),
        v.metadata({ readOnly: true }),
      ),
      modelType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. The type of the model that is being trained.'),
        v.metadata({ readOnly: true }),
      ),
      trainingType: v.pipe(
        v.picklist(['TRAINING_TYPE_UNSPECIFIED', 'SINGLE_TRAINING', 'HPARAM_TUNING']),
        v.description('Output only. Training type of the job.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Job statistics specific to a BigQuery ML training job.'),
)

export type MlStatistics = v.InferOutput<typeof MlStatisticsSchema>

export const StagePerformanceChangeInsightSchema = v.pipe(
  v.partial(
    v.object({
      inputDataChange: v.pipe(
        InputDataChangeSchema,
        v.description('Output only. Input data change insight of the query stage.'),
        v.metadata({ readOnly: true }),
      ),
      stageId: v.pipe(
        v.string(),
        v.description('Output only. The stage id that the insight mapped to.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Performance insights compared to the previous executions for a specific stage.'),
)

export type StagePerformanceChangeInsight = v.InferOutput<
  typeof StagePerformanceChangeInsightSchema
>

export const StagePerformanceStandaloneInsightSchema = v.pipe(
  v.partial(
    v.object({
      biEngineReasons: v.pipe(
        v.array(BiEngineReasonSchema),
        v.description(
          'Output only. If present, the stage had the following reasons for being disqualified from BI Engine execution.',
        ),
        v.metadata({ readOnly: true }),
      ),
      highCardinalityJoins: v.pipe(
        v.array(HighCardinalityJoinSchema),
        v.description('Output only. High cardinality joins in the stage.'),
        v.metadata({ readOnly: true }),
      ),
      insufficientShuffleQuota: v.pipe(
        v.boolean(),
        v.description('Output only. True if the stage has insufficient shuffle quota.'),
        v.metadata({ readOnly: true }),
      ),
      slotContention: v.pipe(
        v.boolean(),
        v.description('Output only. True if the stage has a slot contention issue.'),
        v.metadata({ readOnly: true }),
      ),
      stageId: v.pipe(
        v.string(),
        v.description('Output only. The stage id that the insight mapped to.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Standalone performance insights for a specific stage.'),
)

export type StagePerformanceStandaloneInsight = v.InferOutput<
  typeof StagePerformanceStandaloneInsightSchema
>

export const PerformanceInsightsSchema = v.pipe(
  v.partial(
    v.object({
      avgPreviousExecutionMs: v.pipe(
        v.string(),
        v.description(
          'Output only. Average execution ms of previous runs. Indicates the job ran slow compared to previous executions. To find previous executions, use INFORMATION_SCHEMA tables and filter jobs with same query hash.',
        ),
        v.metadata({ readOnly: true }),
      ),
      stagePerformanceChangeInsights: v.pipe(
        v.array(StagePerformanceChangeInsightSchema),
        v.description(
          'Output only. Query stage performance insights compared to previous runs, for diagnosing performance regression.',
        ),
        v.metadata({ readOnly: true }),
      ),
      stagePerformanceStandaloneInsights: v.pipe(
        v.array(StagePerformanceStandaloneInsightSchema),
        v.description(
          'Output only. Standalone query stage performance insights, for exploring potential improvements.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Performance insights for the job.'),
)

export type PerformanceInsights = v.InferOutput<typeof PerformanceInsightsSchema>

export const QueryInfoSchema = v.pipe(
  v.partial(
    v.object({
      optimizationDetails: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Output only. Information about query optimizations.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Query optimization information for a QUERY job.'),
)

export type QueryInfo = v.InferOutput<typeof QueryInfoSchema>

export const SearchStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      indexUnusedReasons: v.pipe(
        v.array(IndexUnusedReasonSchema),
        v.description(
          'When `indexUsageMode` is `UNUSED` or `PARTIALLY_USED`, this field explains why indexes were not used in all or part of the search query. If `indexUsageMode` is `FULLY_USED`, this field is not populated.',
        ),
      ),
      indexUsageMode: v.pipe(
        v.picklist(['INDEX_USAGE_MODE_UNSPECIFIED', 'UNUSED', 'PARTIALLY_USED', 'FULLY_USED']),
        v.description('Specifies the index usage mode for the query.'),
      ),
    }),
  ),
  v.description('Statistics for a search query. Populated as part of JobStatistics2.'),
)

export type SearchStatistics = v.InferOutput<typeof SearchStatisticsSchema>

export const SparkLoggingInfoSchema = v.pipe(
  v.partial(
    v.object({
      projectId: v.pipe(
        v.string(),
        v.description('Output only. Project ID where the Spark logs were written.'),
        v.metadata({ readOnly: true }),
      ),
      resourceType: v.pipe(
        v.string(),
        v.description('Output only. Resource type used for logging.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Spark job logs can be filtered by these fields in Cloud Logging.'),
)

export type SparkLoggingInfo = v.InferOutput<typeof SparkLoggingInfoSchema>

export const SparkStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      endpoints: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Output only. Endpoints returned from Dataproc. Key list: - history_server_endpoint: A link to Spark job UI.',
        ),
        v.metadata({ readOnly: true }),
      ),
      gcsStagingBucket: v.pipe(
        v.string(),
        v.description(
          'Output only. The Google Cloud Storage bucket that is used as the default filesystem by the Spark application. This fields is only filled when the Spark procedure uses the INVOKER security mode. It is inferred from the system variable @@spark_proc_properties.staging_bucket if it is provided. Otherwise, BigQuery creates a default staging bucket for the job and returns the bucket name in this field. Example: * `gs://[bucket_name]`',
        ),
        v.metadata({ readOnly: true }),
      ),
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          "Output only. The Cloud KMS encryption key that is used to protect the resources created by the Spark job. If the Spark procedure uses DEFINER security mode, the Cloud KMS key is inferred from the Spark connection associated with the procedure if it is provided. Otherwise the key is inferred from the default key of the Spark connection's project if the CMEK organization policy is enforced. If the Spark procedure uses INVOKER security mode, the Cloud KMS encryption key is inferred from the system variable @@spark_proc_properties.kms_key_name if it is provided. Otherwise, the key is inferred fromt he default key of the BigQuery job's project if the CMEK organization policy is enforced. Example: * `projects/[kms_project_id]/locations/[region]/keyRings/[key_region]/cryptoKeys/[key]`",
        ),
        v.metadata({ readOnly: true }),
      ),
      loggingInfo: v.pipe(
        SparkLoggingInfoSchema,
        v.description('Output only. Logging info is used to generate a link to Cloud Logging.'),
        v.metadata({ readOnly: true }),
      ),
      sparkJobId: v.pipe(
        v.string(),
        v.description('Output only. Spark job ID if a Spark job is created successfully.'),
        v.metadata({ readOnly: true }),
      ),
      sparkJobLocation: v.pipe(
        v.string(),
        v.description(
          'Output only. Location where the Spark job is executed. A location is selected by BigQueury for jobs configured to run in a multi-region.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Statistics for a BigSpark query. Populated as part of JobStatistics2'),
)

export type SparkStatistics = v.InferOutput<typeof SparkStatisticsSchema>

export const VectorSearchStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      indexUnusedReasons: v.pipe(
        v.array(IndexUnusedReasonSchema),
        v.description(
          'When `indexUsageMode` is `UNUSED` or `PARTIALLY_USED`, this field explains why indexes were not used in all or part of the vector search query. If `indexUsageMode` is `FULLY_USED`, this field is not populated.',
        ),
      ),
      indexUsageMode: v.pipe(
        v.picklist(['INDEX_USAGE_MODE_UNSPECIFIED', 'UNUSED', 'PARTIALLY_USED', 'FULLY_USED']),
        v.description('Specifies the index usage mode for the query.'),
      ),
    }),
  ),
  v.description('Statistics for a vector search query. Populated as part of JobStatistics2.'),
)

export type VectorSearchStatistics = v.InferOutput<typeof VectorSearchStatisticsSchema>

export const JobStatistics2Schema = v.pipe(
  v.partial(
    v.object({
      biEngineStatistics: v.pipe(
        BiEngineStatisticsSchema,
        v.description('Output only. BI Engine specific Statistics.'),
        v.metadata({ readOnly: true }),
      ),
      billingTier: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Output only. Billing tier for the job. This is a BigQuery-specific concept which is not related to the Google Cloud notion of "free tier". The value here is a measure of the query\'s resource consumption relative to the amount of data scanned. For on-demand queries, the limit is 100, and all queries within this limit are billed at the standard on-demand rates. On-demand queries that exceed this limit will fail with a billingTierLimitExceeded error.',
        ),
        v.metadata({ readOnly: true }),
      ),
      cacheHit: v.pipe(
        v.boolean(),
        v.description('Output only. Whether the query result was fetched from the query cache.'),
        v.metadata({ readOnly: true }),
      ),
      dclTargetDataset: v.pipe(
        DatasetReferenceSchema,
        v.description('Output only. Referenced dataset for DCL statement.'),
        v.metadata({ readOnly: true }),
      ),
      dclTargetTable: v.pipe(
        TableReferenceSchema,
        v.description('Output only. Referenced table for DCL statement.'),
        v.metadata({ readOnly: true }),
      ),
      dclTargetView: v.pipe(
        TableReferenceSchema,
        v.description('Output only. Referenced view for DCL statement.'),
        v.metadata({ readOnly: true }),
      ),
      ddlAffectedRowAccessPolicyCount: v.pipe(
        v.string(),
        v.description(
          'Output only. The number of row access policies affected by a DDL statement. Present only for DROP ALL ROW ACCESS POLICIES queries.',
        ),
        v.metadata({ readOnly: true }),
      ),
      ddlDestinationTable: v.pipe(
        TableReferenceSchema,
        v.description(
          'Output only. The table after rename. Present only for ALTER TABLE RENAME TO query.',
        ),
        v.metadata({ readOnly: true }),
      ),
      ddlOperationPerformed: v.pipe(
        v.string(),
        v.description(
          'Output only. The DDL operation performed, possibly dependent on the pre-existence of the DDL target.',
        ),
        v.metadata({ readOnly: true }),
      ),
      ddlTargetDataset: v.pipe(
        DatasetReferenceSchema,
        v.description(
          'Output only. The DDL target dataset. Present only for CREATE/ALTER/DROP SCHEMA(dataset) queries.',
        ),
        v.metadata({ readOnly: true }),
      ),
      ddlTargetRoutine: v.pipe(
        RoutineReferenceSchema,
        v.description(
          'Output only. [Beta] The DDL target routine. Present only for CREATE/DROP FUNCTION/PROCEDURE queries.',
        ),
        v.metadata({ readOnly: true }),
      ),
      ddlTargetRowAccessPolicy: v.pipe(
        RowAccessPolicyReferenceSchema,
        v.description(
          'Output only. The DDL target row access policy. Present only for CREATE/DROP ROW ACCESS POLICY queries.',
        ),
        v.metadata({ readOnly: true }),
      ),
      ddlTargetTable: v.pipe(
        TableReferenceSchema,
        v.description(
          'Output only. The DDL target table. Present only for CREATE/DROP TABLE/VIEW and DROP ALL ROW ACCESS POLICIES queries.',
        ),
        v.metadata({ readOnly: true }),
      ),
      dmlStats: v.pipe(
        DmlStatisticsSchema,
        v.description(
          'Output only. Detailed statistics for DML statements INSERT, UPDATE, DELETE, MERGE or TRUNCATE.',
        ),
        v.metadata({ readOnly: true }),
      ),
      estimatedBytesProcessed: v.pipe(
        v.string(),
        v.description('Output only. The original estimate of bytes processed for the job.'),
        v.metadata({ readOnly: true }),
      ),
      exportDataStatistics: v.pipe(
        ExportDataStatisticsSchema,
        v.description('Output only. Stats for EXPORT DATA statement.'),
        v.metadata({ readOnly: true }),
      ),
      externalServiceCosts: v.pipe(
        v.array(ExternalServiceCostSchema),
        v.description(
          'Output only. Job cost breakdown as bigquery internal cost and external service costs.',
        ),
        v.metadata({ readOnly: true }),
      ),
      loadQueryStatistics: v.pipe(
        LoadQueryStatisticsSchema,
        v.description('Output only. Statistics for a LOAD query.'),
        v.metadata({ readOnly: true }),
      ),
      materializedViewStatistics: v.pipe(
        MaterializedViewStatisticsSchema,
        v.description('Output only. Statistics of materialized views of a query job.'),
        v.metadata({ readOnly: true }),
      ),
      metadataCacheStatistics: v.pipe(
        MetadataCacheStatisticsSchema,
        v.description(
          'Output only. Statistics of metadata cache usage in a query for BigLake tables.',
        ),
        v.metadata({ readOnly: true }),
      ),
      mlStatistics: v.pipe(
        MlStatisticsSchema,
        v.description('Output only. Statistics of a BigQuery ML training job.'),
        v.metadata({ readOnly: true }),
      ),
      modelTraining: v.pipe(BigQueryModelTrainingSchema, v.description('Deprecated.')),
      modelTrainingCurrentIteration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Deprecated.'),
      ),
      modelTrainingExpectedTotalIteration: v.pipe(v.string(), v.description('Deprecated.')),
      numDmlAffectedRows: v.pipe(
        v.string(),
        v.description(
          'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
        ),
        v.metadata({ readOnly: true }),
      ),
      performanceInsights: v.pipe(
        PerformanceInsightsSchema,
        v.description('Output only. Performance insights.'),
        v.metadata({ readOnly: true }),
      ),
      queryInfo: v.pipe(
        QueryInfoSchema,
        v.description('Output only. Query optimization information for a QUERY job.'),
        v.metadata({ readOnly: true }),
      ),
      queryPlan: v.pipe(
        v.array(ExplainQueryStageSchema),
        v.description('Output only. Describes execution plan for the query.'),
        v.metadata({ readOnly: true }),
      ),
      referencedRoutines: v.pipe(
        v.array(RoutineReferenceSchema),
        v.description('Output only. Referenced routines for the job.'),
        v.metadata({ readOnly: true }),
      ),
      referencedTables: v.pipe(
        v.array(TableReferenceSchema),
        v.description(
          'Output only. Referenced tables for the job. Queries that reference more than 50 tables will not have a complete list.',
        ),
        v.metadata({ readOnly: true }),
      ),
      reservationUsage: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('Reservation name or "unreserved" for on-demand resources usage.'),
                ),
                slotMs: v.pipe(
                  v.string(),
                  v.description(
                    'Total slot milliseconds used by the reservation for a particular job.',
                  ),
                ),
              }),
            ),
            v.description('Job resource usage breakdown by reservation.'),
          ),
        ),
        v.description(
          'Output only. Job resource usage breakdown by reservation. This field reported misleading information and will no longer be populated.',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      schema: v.pipe(
        TableSchemaSchema,
        v.description(
          'Output only. The schema of the results. Present only for successful dry run of non-legacy SQL queries.',
        ),
        v.metadata({ readOnly: true }),
      ),
      searchStatistics: v.pipe(
        SearchStatisticsSchema,
        v.description('Output only. Search query specific statistics.'),
        v.metadata({ readOnly: true }),
      ),
      sparkStatistics: v.pipe(
        SparkStatisticsSchema,
        v.description('Output only. Statistics of a Spark procedure job.'),
        v.metadata({ readOnly: true }),
      ),
      statementType: v.pipe(
        v.string(),
        v.description(
          'Output only. The type of query statement, if valid. Possible values: * `SELECT`: [`SELECT`](/bigquery/docs/reference/standard-sql/query-syntax#select_list) statement. * `ASSERT`: [`ASSERT`](/bigquery/docs/reference/standard-sql/debugging-statements#assert) statement. * `INSERT`: [`INSERT`](/bigquery/docs/reference/standard-sql/dml-syntax#insert_statement) statement. * `UPDATE`: [`UPDATE`](/bigquery/docs/reference/standard-sql/query-syntax#update_statement) statement. * `DELETE`: [`DELETE`](/bigquery/docs/reference/standard-sql/data-manipulation-language) statement. * `MERGE`: [`MERGE`](/bigquery/docs/reference/standard-sql/data-manipulation-language) statement. * `CREATE_TABLE`: [`CREATE TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_table_statement) statement, without `AS SELECT`. * `CREATE_TABLE_AS_SELECT`: [`CREATE TABLE AS SELECT`](/bigquery/docs/reference/standard-sql/data-definition-language#query_statement) statement. * `CREATE_VIEW`: [`CREATE VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#create_view_statement) statement. * `CREATE_MODEL`: [`CREATE MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-create#create_model_statement) statement. * `CREATE_MATERIALIZED_VIEW`: [`CREATE MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#create_materialized_view_statement) statement. * `CREATE_FUNCTION`: [`CREATE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#create_function_statement) statement. * `CREATE_TABLE_FUNCTION`: [`CREATE TABLE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#create_table_function_statement) statement. * `CREATE_PROCEDURE`: [`CREATE PROCEDURE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_procedure) statement. * `CREATE_ROW_ACCESS_POLICY`: [`CREATE ROW ACCESS POLICY`](/bigquery/docs/reference/standard-sql/data-definition-language#create_row_access_policy_statement) statement. * `CREATE_SCHEMA`: [`CREATE SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#create_schema_statement) statement. * `CREATE_SNAPSHOT_TABLE`: [`CREATE SNAPSHOT TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_snapshot_table_statement) statement. * `CREATE_SEARCH_INDEX`: [`CREATE SEARCH INDEX`](/bigquery/docs/reference/standard-sql/data-definition-language#create_search_index_statement) statement. * `DROP_TABLE`: [`DROP TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_table_statement) statement. * `DROP_EXTERNAL_TABLE`: [`DROP EXTERNAL TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_external_table_statement) statement. * `DROP_VIEW`: [`DROP VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_view_statement) statement. * `DROP_MODEL`: [`DROP MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-drop-model) statement. * `DROP_MATERIALIZED_VIEW`: [`DROP MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_materialized_view_statement) statement. * `DROP_FUNCTION` : [`DROP FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_function_statement) statement. * `DROP_TABLE_FUNCTION` : [`DROP TABLE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_table_function) statement. * `DROP_PROCEDURE`: [`DROP PROCEDURE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_procedure_statement) statement. * `DROP_SEARCH_INDEX`: [`DROP SEARCH INDEX`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_search_index) statement. * `DROP_SCHEMA`: [`DROP SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_schema_statement) statement. * `DROP_SNAPSHOT_TABLE`: [`DROP SNAPSHOT TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_snapshot_table_statement) statement. * `DROP_ROW_ACCESS_POLICY`: [`DROP [ALL] ROW ACCESS POLICY|POLICIES`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_row_access_policy_statement) statement. * `ALTER_TABLE`: [`ALTER TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_table_set_options_statement) statement. * `ALTER_VIEW`: [`ALTER VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_view_set_options_statement) statement. * `ALTER_MATERIALIZED_VIEW`: [`ALTER MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_materialized_view_set_options_statement) statement. * `ALTER_SCHEMA`: [`ALTER SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#aalter_schema_set_options_statement) statement. * `SCRIPT`: [`SCRIPT`](/bigquery/docs/reference/standard-sql/procedural-language). * `TRUNCATE_TABLE`: [`TRUNCATE TABLE`](/bigquery/docs/reference/standard-sql/dml-syntax#truncate_table_statement) statement. * `CREATE_EXTERNAL_TABLE`: [`CREATE EXTERNAL TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_external_table_statement) statement. * `EXPORT_DATA`: [`EXPORT DATA`](/bigquery/docs/reference/standard-sql/other-statements#export_data_statement) statement. * `EXPORT_MODEL`: [`EXPORT MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-export-model) statement. * `LOAD_DATA`: [`LOAD DATA`](/bigquery/docs/reference/standard-sql/other-statements#load_data_statement) statement. * `CALL`: [`CALL`](/bigquery/docs/reference/standard-sql/procedural-language#call) statement.',
        ),
        v.metadata({ readOnly: true }),
      ),
      timeline: v.pipe(
        v.array(QueryTimelineSampleSchema),
        v.description('Output only. Describes a timeline of job execution.'),
        v.metadata({ readOnly: true }),
      ),
      totalBytesBilled: v.pipe(
        v.string(),
        v.description(
          'Output only. If the project is configured to use on-demand pricing, then this field contains the total bytes billed for the job. If the project is configured to use flat-rate pricing, then you are not billed for bytes and this field is informational only.',
        ),
        v.metadata({ readOnly: true }),
      ),
      totalBytesProcessed: v.pipe(
        v.string(),
        v.description('Output only. Total bytes processed for the job.'),
        v.metadata({ readOnly: true }),
      ),
      totalBytesProcessedAccuracy: v.pipe(
        v.string(),
        v.description(
          'Output only. For dry-run jobs, totalBytesProcessed is an estimate and this field specifies the accuracy of the estimate. Possible values can be: UNKNOWN: accuracy of the estimate is unknown. PRECISE: estimate is precise. LOWER_BOUND: estimate is lower bound of what the query would cost. UPPER_BOUND: estimate is upper bound of what the query would cost.',
        ),
        v.metadata({ readOnly: true }),
      ),
      totalPartitionsProcessed: v.pipe(
        v.string(),
        v.description(
          'Output only. Total number of partitions processed from all partitioned tables referenced in the job.',
        ),
        v.metadata({ readOnly: true }),
      ),
      totalSlotMs: v.pipe(
        v.string(),
        v.description('Output only. Slot-milliseconds for the job.'),
        v.metadata({ readOnly: true }),
      ),
      transferredBytes: v.pipe(
        v.string(),
        v.description(
          'Output only. Total bytes transferred for cross-cloud queries such as Cross Cloud Transfer and CREATE TABLE AS SELECT (CTAS).',
        ),
        v.metadata({ readOnly: true }),
      ),
      undeclaredQueryParameters: v.pipe(
        v.array(QueryParameterSchema),
        v.description(
          'Output only. GoogleSQL only: list of undeclared query parameters detected during a dry run validation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      vectorSearchStatistics: v.pipe(
        VectorSearchStatisticsSchema,
        v.description('Output only. Vector Search query specific statistics.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Statistics for a query job.'),
)

export type JobStatistics2 = v.InferOutput<typeof JobStatistics2Schema>

export const RowLevelSecurityStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      rowLevelSecurityApplied: v.pipe(
        v.boolean(),
        v.description('Whether any accessed data was protected by row access policies.'),
      ),
    }),
  ),
  v.description('Statistics for row-level security.'),
)

export type RowLevelSecurityStatistics = v.InferOutput<typeof RowLevelSecurityStatisticsSchema>

export const ScriptStackFrameSchema = v.pipe(
  v.partial(
    v.object({
      endColumn: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. One-based end column.'),
        v.metadata({ readOnly: true }),
      ),
      endLine: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. One-based end line.'),
        v.metadata({ readOnly: true }),
      ),
      procedureId: v.pipe(
        v.string(),
        v.description('Output only. Name of the active procedure, empty if in a top-level script.'),
        v.metadata({ readOnly: true }),
      ),
      startColumn: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. One-based start column.'),
        v.metadata({ readOnly: true }),
      ),
      startLine: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. One-based start line.'),
        v.metadata({ readOnly: true }),
      ),
      text: v.pipe(
        v.string(),
        v.description('Output only. Text of the current statement/expression.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents the location of the statement/expression being evaluated. Line and column numbers are defined as follows: - Line and column numbers start with one. That is, line 1 column 1 denotes the start of the script. - When inside a stored procedure, all line/column numbers are relative to the procedure body, not the script in which the procedure was defined. - Start/end positions exclude leading/trailing comments and whitespace. The end position always ends with a ";", when present. - Multi-byte Unicode characters are treated as just one column. - If the original script (or procedure definition) contains TAB characters, a tab "snaps" the indentation forward to the nearest multiple of 8 characters, plus 1. For example, a TAB on column 1, 2, 3, 4, 5, 6 , or 8 will advance the next character to column 9. A TAB on column 9, 10, 11, 12, 13, 14, 15, or 16 will advance the next character to column 17.',
  ),
)

export type ScriptStackFrame = v.InferOutput<typeof ScriptStackFrameSchema>

export const ScriptStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      evaluationKind: v.pipe(
        v.picklist(['EVALUATION_KIND_UNSPECIFIED', 'STATEMENT', 'EXPRESSION']),
        v.description('Whether this child job was a statement or expression.'),
      ),
      stackFrames: v.pipe(
        v.array(ScriptStackFrameSchema),
        v.description(
          'Stack trace showing the line/column/procedure name of each frame on the stack at the point where the current evaluation happened. The leaf frame is first, the primary script is last. Never empty.',
        ),
      ),
    }),
  ),
  v.description('Job statistics specific to the child job of a script.'),
)

export type ScriptStatistics = v.InferOutput<typeof ScriptStatisticsSchema>

export const SessionInfoSchema = v.pipe(
  v.partial(
    v.object({
      sessionId: v.pipe(
        v.string(),
        v.description('Output only. The id of the session.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('[Preview] Information related to sessions.'),
)

export type SessionInfo = v.InferOutput<typeof SessionInfoSchema>

export const TransactionInfoSchema = v.pipe(
  v.partial(
    v.object({
      transactionId: v.pipe(
        v.string(),
        v.description('Output only. [Alpha] Id of the transaction.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('[Alpha] Information of a multi-statement transaction.'),
)

export type TransactionInfo = v.InferOutput<typeof TransactionInfoSchema>

export const JobStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      completionRatio: v.pipe(
        v.number(),
        v.description(
          'Output only. [TrustedTester] Job progress (0.0 -> 1.0) for LOAD and EXTRACT jobs.',
        ),
        v.metadata({ readOnly: true }),
      ),
      copy: v.pipe(
        JobStatistics5Schema,
        v.description('Output only. Statistics for a copy job.'),
        v.metadata({ readOnly: true }),
      ),
      creationTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Creation time of this job, in milliseconds since the epoch. This field will be present on all jobs.',
        ),
        v.metadata({ readOnly: true }),
      ),
      dataMaskingStatistics: v.pipe(
        DataMaskingStatisticsSchema,
        v.description(
          'Output only. Statistics for data-masking. Present only for query and extract jobs.',
        ),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Output only. End time of this job, in milliseconds since the epoch. This field will be present whenever a job is in the DONE state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      extract: v.pipe(
        JobStatistics4Schema,
        v.description('Output only. Statistics for an extract job.'),
        v.metadata({ readOnly: true }),
      ),
      finalExecutionDurationMs: v.pipe(
        v.string(),
        v.description(
          'Output only. The duration in milliseconds of the execution of the final attempt of this job, as BigQuery may internally re-attempt to execute the job.',
        ),
        v.metadata({ readOnly: true }),
      ),
      load: v.pipe(
        JobStatistics3Schema,
        v.description('Output only. Statistics for a load job.'),
        v.metadata({ readOnly: true }),
      ),
      numChildJobs: v.pipe(
        v.string(),
        v.description('Output only. Number of child jobs executed.'),
        v.metadata({ readOnly: true }),
      ),
      parentJobId: v.pipe(
        v.string(),
        v.description('Output only. If this is a child job, specifies the job ID of the parent.'),
        v.metadata({ readOnly: true }),
      ),
      query: v.pipe(
        JobStatistics2Schema,
        v.description('Output only. Statistics for a query job.'),
        v.metadata({ readOnly: true }),
      ),
      quotaDeferments: v.pipe(
        v.array(v.string()),
        v.description("Output only. Quotas which delayed this job's start time."),
        v.metadata({ readOnly: true }),
      ),
      reservationUsage: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('Reservation name or "unreserved" for on-demand resources usage.'),
                ),
                slotMs: v.pipe(
                  v.string(),
                  v.description(
                    'Total slot milliseconds used by the reservation for a particular job.',
                  ),
                ),
              }),
            ),
            v.description('Job resource usage breakdown by reservation.'),
          ),
        ),
        v.description(
          'Output only. Job resource usage breakdown by reservation. This field reported misleading information and will no longer be populated.',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      reservation_id: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the primary reservation assigned to this job. Note that this could be different than reservations reported in the reservation usage field if parent reservations were used to execute this job.',
        ),
        v.metadata({ readOnly: true }),
      ),
      rowLevelSecurityStatistics: v.pipe(
        RowLevelSecurityStatisticsSchema,
        v.description(
          'Output only. Statistics for row-level security. Present only for query and extract jobs.',
        ),
        v.metadata({ readOnly: true }),
      ),
      scriptStatistics: v.pipe(
        ScriptStatisticsSchema,
        v.description(
          'Output only. If this a child job of a script, specifies information about the context of this job within the script.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sessionInfo: v.pipe(
        SessionInfoSchema,
        v.description('Output only. Information of the session if this job is part of one.'),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Start time of this job, in milliseconds since the epoch. This field will be present when the job transitions from the PENDING state to either RUNNING or DONE.',
        ),
        v.metadata({ readOnly: true }),
      ),
      totalBytesProcessed: v.pipe(
        v.string(),
        v.description('Output only. Total bytes processed for the job.'),
        v.metadata({ readOnly: true }),
      ),
      totalSlotMs: v.pipe(
        v.string(),
        v.description('Output only. Slot-milliseconds for the job.'),
        v.metadata({ readOnly: true }),
      ),
      transactionInfo: v.pipe(
        TransactionInfoSchema,
        v.description(
          'Output only. [Alpha] Information of the multi-statement transaction if this job is part of one. This property is only expected on a child job or a job that is in a session. A script parent job is not part of the transaction started in the script.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Statistics for a single job execution.'),
)

export type JobStatistics = v.InferOutput<typeof JobStatisticsSchema>

export const JobStatusSchema = v.partial(
  v.object({
    errorResult: v.pipe(
      ErrorProtoSchema,
      v.description(
        'Output only. Final error result of the job. If present, indicates that the job has completed and was unsuccessful.',
      ),
      v.metadata({ readOnly: true }),
    ),
    errors: v.pipe(
      v.array(ErrorProtoSchema),
      v.description(
        'Output only. The first errors encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has not completed or was unsuccessful.',
      ),
      v.metadata({ readOnly: true }),
    ),
    state: v.pipe(
      v.string(),
      v.description(
        "Output only. Running state of the job. Valid states include 'PENDING', 'RUNNING', and 'DONE'.",
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const JobSchema = v.object({
  configuration: v.optional(
    v.pipe(JobConfigurationSchema, v.description('Required. Describes the job configuration.')),
  ),
  etag: v.optional(
    v.pipe(
      v.string(),
      v.description('Output only. A hash of this resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Output only. Opaque ID field of the job.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  jobCreationReason: v.optional(
    v.pipe(
      JobCreationReasonSchema,
      v.description(
        'Output only. If set, it provides the reason why a Job was created. If not set, it should be treated as the default: REQUESTED. This feature is not yet available. Jobs will always be created.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  jobReference: v.optional(
    v.pipe(
      JobReferenceSchema,
      v.description('Optional. Reference describing the unique-per-user name of the job.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'bigquery#job'),
    v.description('Output only. The type of the resource.'),
    v.metadata({ readOnly: true }),
  ),
  principal_subject: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. [Full-projection-only] String representation of identity of requesting party. Populated for both first- and third-party identities. Only present for APIs that support third-party identities.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  selfLink: v.optional(
    v.pipe(
      v.string(),
      v.description('Output only. A URL that can be used to access the resource again.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  statistics: v.optional(
    v.pipe(
      JobStatisticsSchema,
      v.description(
        'Output only. Information about the job, including starting time and ending time of the job.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  status: v.optional(
    v.pipe(
      JobStatusSchema,
      v.description(
        'Output only. The status of this job. Examine this value when polling an asynchronous job to see if the job is complete.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  user_email: v.optional(
    v.pipe(
      v.string(),
      v.description('Output only. Email address of the user who ran the job.'),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type Job = v.InferOutput<typeof JobSchema>

export const JobCancelResponseSchema = v.pipe(
  v.object({
    job: v.optional(v.pipe(JobSchema, v.description('The final state of the job.'))),
    kind: v.pipe(
      v.optional(v.string(), 'bigquery#jobCancelResponse'),
      v.description('The resource type of the response.'),
    ),
  }),
  v.description('Describes format of a jobs cancellation response.'),
)

export type JobCancelResponse = v.InferOutput<typeof JobCancelResponseSchema>

export const JobListSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('A hash of this page of results.'))),
    jobs: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                configuration: v.pipe(
                  JobConfigurationSchema,
                  v.description('Required. Describes the job configuration.'),
                ),
                errorResult: v.pipe(
                  ErrorProtoSchema,
                  v.description('A result object that will be present only if the job has failed.'),
                ),
                id: v.pipe(v.string(), v.description('Unique opaque ID of the job.')),
                jobReference: v.pipe(
                  JobReferenceSchema,
                  v.description('Unique opaque ID of the job.'),
                ),
                kind: v.pipe(v.string(), v.description('The resource type.')),
                principal_subject: v.pipe(
                  v.string(),
                  v.description(
                    '[Full-projection-only] String representation of identity of requesting party. Populated for both first- and third-party identities. Only present for APIs that support third-party identities.',
                  ),
                ),
                state: v.pipe(
                  v.string(),
                  v.description(
                    'Running state of the job. When the state is DONE, errorResult can be checked to determine whether the job succeeded or failed.',
                  ),
                ),
                statistics: v.pipe(
                  JobStatisticsSchema,
                  v.description(
                    'Output only. Information about the job, including starting time and ending time of the job.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                status: v.pipe(
                  JobStatusSchema,
                  v.description('[Full-projection-only] Describes the status of this job.'),
                ),
                user_email: v.pipe(
                  v.string(),
                  v.description(
                    '[Full-projection-only] Email address of the user who ran the job.',
                  ),
                ),
              }),
            ),
            v.description(
              'ListFormatJob is a partial projection of job information returned as part of a jobs.list response.',
            ),
          ),
        ),
        v.description('List of jobs that were requested.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'bigquery#jobList'),
      v.description('The resource type of the response.'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('A token to request the next page of results.')),
    ),
    unreachable: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'A list of skipped locations that were unreachable. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations. Example: "europe-west5"',
        ),
      ),
    ),
  }),
  v.description('JobList is the response format for a jobs.list call.'),
)

export type JobList = v.InferOutput<typeof JobListSchema>

export const JsonValueSchema = v.any()

export type JsonValue = v.InferOutput<typeof JsonValueSchema>

export const JsonObjectSchema = v.pipe(
  v.record(v.string(), JsonValueSchema),
  v.description('Represents a single JSON object.'),
)

export type JsonObject = v.InferOutput<typeof JsonObjectSchema>

export const RemoteModelInfoSchema = v.pipe(
  v.partial(
    v.object({
      connection: v.pipe(
        v.string(),
        v.description(
          'Output only. Fully qualified name of the user-provided connection object of the remote model. Format: ```"projects/{project_id}/locations/{location_id}/connections/{connection_id}"```',
        ),
        v.metadata({ readOnly: true }),
      ),
      endpoint: v.pipe(
        v.string(),
        v.description('Output only. The endpoint for remote model.'),
        v.metadata({ readOnly: true }),
      ),
      maxBatchingRows: v.pipe(
        v.string(),
        v.description(
          'Output only. Max number of rows in each batch sent to the remote service. If unset, the number of rows in each batch is set dynamically.',
        ),
        v.metadata({ readOnly: true }),
      ),
      remoteModelVersion: v.pipe(
        v.string(),
        v.description('Output only. The model version for LLM.'),
        v.metadata({ readOnly: true }),
      ),
      remoteServiceType: v.pipe(
        v.picklist([
          'REMOTE_SERVICE_TYPE_UNSPECIFIED',
          'CLOUD_AI_TRANSLATE_V3',
          'CLOUD_AI_VISION_V1',
          'CLOUD_AI_NATURAL_LANGUAGE_V1',
          'CLOUD_AI_SPEECH_TO_TEXT_V2',
        ]),
        v.description('Output only. The remote service type for remote model.'),
        v.metadata({ readOnly: true }),
      ),
      speechRecognizer: v.pipe(
        v.string(),
        v.description(
          'Output only. The name of the speech recognizer to use for speech recognition. The expected format is `projects/{project}/locations/{location}/recognizers/{recognizer}`. Customers can specify this field at model creation. If not specified, a default recognizer `projects/{model project}/locations/global/recognizers/_` will be used. See more details at [recognizers](https://cloud.google.com/speech-to-text/v2/docs/reference/rest/v2/projects.locations.recognizers)',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Remote Model Info'),
)

export type RemoteModelInfo = v.InferOutput<typeof RemoteModelInfoSchema>

export const TrainingRunSchema = v.pipe(
  v.partial(
    v.object({
      classLevelGlobalExplanations: v.pipe(
        v.array(GlobalExplanationSchema),
        v.description(
          'Output only. Global explanation contains the explanation of top features on the class level. Applies to classification models only.',
        ),
        v.metadata({ readOnly: true }),
      ),
      dataSplitResult: v.pipe(
        DataSplitResultSchema,
        v.description(
          'Output only. Data split result of the training run. Only set when the input data is actually split.',
        ),
        v.metadata({ readOnly: true }),
      ),
      evaluationMetrics: v.pipe(
        EvaluationMetricsSchema,
        v.description(
          'Output only. The evaluation metrics over training/eval data that were computed at the end of training.',
        ),
        v.metadata({ readOnly: true }),
      ),
      modelLevelGlobalExplanation: v.pipe(
        GlobalExplanationSchema,
        v.description(
          'Output only. Global explanation contains the explanation of top features on the model level. Applies to both regression and classification models.',
        ),
        v.metadata({ readOnly: true }),
      ),
      results: v.pipe(
        v.array(IterationResultSchema),
        v.description(
          'Output only. Output of each iteration run, results.size() <= max_iterations.',
        ),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Output only. The start time of this training run.'),
        v.metadata({ readOnly: true }),
      ),
      trainingOptions: v.pipe(
        TrainingOptionsSchema,
        v.description(
          'Output only. Options that were used for this training run, includes user specified and default options that were used.',
        ),
        v.metadata({ readOnly: true }),
      ),
      trainingStartTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The start time of this training run, in milliseconds since epoch.',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      vertexAiModelId: v.pipe(
        v.string(),
        v.description(
          'The model id in the [Vertex AI Model Registry](https://cloud.google.com/vertex-ai/docs/model-registry/introduction) for this training run.',
        ),
      ),
      vertexAiModelVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. The model version in the [Vertex AI Model Registry](https://cloud.google.com/vertex-ai/docs/model-registry/introduction) for this training run.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information about a single training query run for the model.'),
)

export type TrainingRun = v.InferOutput<typeof TrainingRunSchema>

export const TransformColumnSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Output only. Name of the column.'),
        v.metadata({ readOnly: true }),
      ),
      transformSql: v.pipe(
        v.string(),
        v.description('Output only. The SQL expression used in the column transform.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        StandardSqlDataTypeSchema,
        v.description('Output only. Data type of the column after the transform.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information about a single transform column.'),
)

export type TransformColumn = v.InferOutput<typeof TransformColumnSchema>

export const ModelSchema = v.partial(
  v.object({
    bestTrialId: v.pipe(
      v.string(),
      v.description('The best trial_id across all training runs.'),
      v.metadata({ deprecated: true }),
    ),
    creationTime: v.pipe(
      v.string(),
      v.description(
        'Output only. The time when this model was created, in millisecs since the epoch.',
      ),
      v.metadata({ readOnly: true }),
    ),
    defaultTrialId: v.pipe(
      v.string(),
      v.description(
        'Output only. The default trial_id to use in TVFs when the trial_id is not passed in. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the best trial ID. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the smallest trial ID among all Pareto optimal trials.',
      ),
      v.metadata({ readOnly: true }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional. A user-friendly description of this model.'),
    ),
    encryptionConfiguration: v.pipe(
      EncryptionConfigurationSchema,
      v.description(
        'Custom encryption configuration (e.g., Cloud KMS keys). This shows the encryption configuration of the model data while stored in BigQuery storage. This field can be used with PatchModel to update encryption key for an already encrypted model.',
      ),
    ),
    etag: v.pipe(
      v.string(),
      v.description('Output only. A hash of this resource.'),
      v.metadata({ readOnly: true }),
    ),
    expirationTime: v.pipe(
      v.string(),
      v.description(
        'Optional. The time when this model expires, in milliseconds since the epoch. If not present, the model will persist indefinitely. Expired models will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created models.',
      ),
    ),
    featureColumns: v.pipe(
      v.array(StandardSqlFieldSchema),
      v.description(
        'Output only. Input feature columns for the model inference. If the model is trained with TRANSFORM clause, these are the input of the TRANSFORM clause.',
      ),
      v.metadata({ readOnly: true }),
    ),
    friendlyName: v.pipe(v.string(), v.description('Optional. A descriptive name for this model.')),
    hparamSearchSpaces: v.pipe(
      HparamSearchSpacesSchema,
      v.description('Output only. All hyperparameter search spaces in this model.'),
      v.metadata({ readOnly: true }),
    ),
    hparamTrials: v.pipe(
      v.array(HparamTuningTrialSchema),
      v.description(
        'Output only. Trials of a [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) model sorted by trial_id.',
      ),
      v.metadata({ readOnly: true }),
    ),
    labelColumns: v.pipe(
      v.array(StandardSqlFieldSchema),
      v.description(
        'Output only. Label columns that were used to train this model. The output of the model will have a "predicted_" prefix to these columns.',
      ),
      v.metadata({ readOnly: true }),
    ),
    labels: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'The labels associated with this model. You can use these to organize and group your models. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
      ),
    ),
    lastModifiedTime: v.pipe(
      v.string(),
      v.description(
        'Output only. The time when this model was last modified, in millisecs since the epoch.',
      ),
      v.metadata({ readOnly: true }),
    ),
    location: v.pipe(
      v.string(),
      v.description(
        'Output only. The geographic location where the model resides. This value is inherited from the dataset.',
      ),
      v.metadata({ readOnly: true }),
    ),
    modelReference: v.pipe(
      ModelReferenceSchema,
      v.description('Required. Unique identifier for this model.'),
    ),
    modelType: v.pipe(
      v.picklist([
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
      ]),
      v.description('Output only. Type of the model resource.'),
      v.metadata({ readOnly: true }),
    ),
    optimalTrialIds: v.pipe(
      v.array(v.string()),
      v.description(
        'Output only. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it only contains the best trial. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it contains all Pareto optimal trials sorted by trial_id.',
      ),
      v.metadata({ readOnly: true }),
    ),
    remoteModelInfo: v.pipe(
      RemoteModelInfoSchema,
      v.description('Output only. Remote model info'),
      v.metadata({ readOnly: true }),
    ),
    trainingRuns: v.pipe(
      v.array(TrainingRunSchema),
      v.description('Information for all training runs in increasing order of start_time.'),
    ),
    transformColumns: v.pipe(
      v.array(TransformColumnSchema),
      v.description(
        'Output only. This field will be populated if a TRANSFORM clause was used to train a model. TRANSFORM clause (if used) takes feature_columns as input and outputs transform_columns. transform_columns then are used to train the model.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Model = v.InferOutput<typeof ModelSchema>

export const ListModelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      models: v.pipe(
        v.array(ModelSchema),
        v.description(
          'Models in the requested dataset. Only the following fields are populated: model_reference, model_type, creation_time, last_modified_time and labels.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to request the next page of results.'),
      ),
    }),
  ),
  v.description('Response format for a single page when listing BigQuery ML models.'),
)

export type ListModelsResponse = v.InferOutput<typeof ListModelsResponseSchema>

export const RemoteFunctionOptionsSchema = v.pipe(
  v.partial(
    v.object({
      connection: v.pipe(
        v.string(),
        v.description(
          'Fully qualified name of the user-provided connection object which holds the authentication information to send requests to the remote service. Format: ```"projects/{projectId}/locations/{locationId}/connections/{connectionId}"```',
        ),
      ),
      endpoint: v.pipe(
        v.string(),
        v.description(
          'Endpoint of the user-provided remote service, e.g. ```https://us-east1-my_gcf_project.cloudfunctions.net/remote_add```',
        ),
      ),
      maxBatchingRows: v.pipe(
        v.string(),
        v.description(
          'Max number of rows in each batch sent to the remote service. If absent or if 0, BigQuery dynamically decides the number of rows in a batch.',
        ),
      ),
      userDefinedContext: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'User-defined context as a set of key/value pairs, which will be sent as function invocation context together with batched arguments in the requests to the remote service. The total number of bytes of keys and values must be less than 8KB.',
        ),
      ),
    }),
  ),
  v.description('Options for a remote user-defined function.'),
)

export type RemoteFunctionOptions = v.InferOutput<typeof RemoteFunctionOptionsSchema>

export const StandardSqlTableTypeSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(StandardSqlFieldSchema),
        v.description('The columns in this table type'),
      ),
    }),
  ),
  v.description('A table type'),
)

export type StandardSqlTableType = v.InferOutput<typeof StandardSqlTableTypeSchema>

export const SparkOptionsSchema = v.pipe(
  v.partial(
    v.object({
      archiveUris: v.pipe(
        v.array(v.string()),
        v.description(
          'Archive files to be extracted into the working directory of each executor. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
        ),
      ),
      connection: v.pipe(
        v.string(),
        v.description(
          'Fully qualified name of the user-provided Spark connection object. Format: ```"projects/{project_id}/locations/{location_id}/connections/{connection_id}"```',
        ),
      ),
      containerImage: v.pipe(
        v.string(),
        v.description('Custom container image for the runtime environment.'),
      ),
      fileUris: v.pipe(
        v.array(v.string()),
        v.description(
          'Files to be placed in the working directory of each executor. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
        ),
      ),
      jarUris: v.pipe(
        v.array(v.string()),
        v.description(
          'JARs to include on the driver and executor CLASSPATH. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
        ),
      ),
      mainClass: v.pipe(
        v.string(),
        v.description(
          'The fully qualified name of a class in jar_uris, for example, com.example.wordcount. Exactly one of main_class and main_jar_uri field should be set for Java/Scala language type.',
        ),
      ),
      mainFileUri: v.pipe(
        v.string(),
        v.description(
          'The main file/jar URI of the Spark application. Exactly one of the definition_body field and the main_file_uri field must be set for Python. Exactly one of main_class and main_file_uri field should be set for Java/Scala language type.',
        ),
      ),
      properties: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Configuration properties as a set of key/value pairs, which will be passed on to the Spark application. For more information, see [Apache Spark](https://spark.apache.org/docs/latest/index.html) and the [procedure option list](https://cloud.google.com/bigquery/docs/reference/standard-sql/data-definition-language#procedure_option_list).',
        ),
      ),
      pyFileUris: v.pipe(
        v.array(v.string()),
        v.description(
          'Python files to be placed on the PYTHONPATH for PySpark application. Supported file types: `.py`, `.egg`, and `.zip`. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
        ),
      ),
      runtimeVersion: v.pipe(
        v.string(),
        v.description('Runtime version. If not specified, the default runtime version is used.'),
      ),
    }),
  ),
  v.description('Options for a user-defined Spark routine.'),
)

export type SparkOptions = v.InferOutput<typeof SparkOptionsSchema>

export const RoutineSchema = v.pipe(
  v.partial(
    v.object({
      arguments: v.pipe(v.array(ArgumentSchema), v.description('Optional.')),
      creationTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when this routine was created, in milliseconds since the epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      dataGovernanceType: v.pipe(
        v.picklist(['DATA_GOVERNANCE_TYPE_UNSPECIFIED', 'DATA_MASKING']),
        v.description(
          'Optional. If set to `DATA_MASKING`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask).',
        ),
      ),
      definitionBody: v.pipe(
        v.string(),
        v.description(
          'Required. The body of the routine. For functions, this is the expression in the AS clause. If language=SQL, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: `CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "\\n", y))` The definition_body is `concat(x, "\\n", y)` (\\n is not replaced with linebreak). If language=JAVASCRIPT, it is the evaluated string in the AS clause. For example, for the function created with the following statement: `CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS \'return "\\n";\\n\'` The definition_body is `return "\\n";\\n` Note that both \\n are replaced with linebreaks.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional. The description of the routine, if defined.'),
      ),
      determinismLevel: v.pipe(
        v.picklist(['DETERMINISM_LEVEL_UNSPECIFIED', 'DETERMINISTIC', 'NOT_DETERMINISTIC']),
        v.description('Optional. The determinism level of the JavaScript UDF, if defined.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description('Output only. A hash of this resource.'),
        v.metadata({ readOnly: true }),
      ),
      importedLibraries: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.',
        ),
      ),
      language: v.pipe(
        v.picklist(['LANGUAGE_UNSPECIFIED', 'SQL', 'JAVASCRIPT', 'PYTHON', 'JAVA', 'SCALA']),
        v.description(
          'Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise.',
        ),
      ),
      lastModifiedTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when this routine was last modified, in milliseconds since the epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      remoteFunctionOptions: v.pipe(
        RemoteFunctionOptionsSchema,
        v.description('Optional. Remote function specific options.'),
      ),
      returnTableType: v.pipe(
        StandardSqlTableTypeSchema,
        v.description(
          'Optional. Can be set only if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return table type is inferred from definition_body at query time in each query that references this routine. If present, then the columns in the evaluated table result will be cast to match the column types specified in return table type, at query time.',
        ),
      ),
      returnType: v.pipe(
        StandardSqlDataTypeSchema,
        v.description(
          'Optional if language = "SQL"; required otherwise. Cannot be set if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return type is inferred from definition_body at query time in each query that references this routine. If present, then the evaluated result will be cast to the specified returned type at query time. For example, for the functions created with the following statements: * `CREATE FUNCTION Add(x FLOAT64, y FLOAT64) RETURNS FLOAT64 AS (x + y);` * `CREATE FUNCTION Increment(x FLOAT64) AS (Add(x, 1));` * `CREATE FUNCTION Decrement(x FLOAT64) RETURNS FLOAT64 AS (Add(x, -1));` The return_type is `{type_kind: "FLOAT64"}` for `Add` and `Decrement`, and is absent for `Increment` (inferred as FLOAT64 at query time). Suppose the function `Add` is replaced by `CREATE OR REPLACE FUNCTION Add(x INT64, y INT64) AS (x + y);` Then the inferred return type of `Increment` is automatically changed to INT64 at query time, while the return type of `Decrement` remains FLOAT64.',
        ),
      ),
      routineReference: v.pipe(
        RoutineReferenceSchema,
        v.description('Required. Reference describing the ID of this routine.'),
      ),
      routineType: v.pipe(
        v.picklist([
          'ROUTINE_TYPE_UNSPECIFIED',
          'SCALAR_FUNCTION',
          'PROCEDURE',
          'TABLE_VALUED_FUNCTION',
          'AGGREGATE_FUNCTION',
        ]),
        v.description('Required. The type of routine.'),
      ),
      securityMode: v.pipe(
        v.picklist(['SECURITY_MODE_UNSPECIFIED', 'DEFINER', 'INVOKER']),
        v.description(
          "Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration.",
        ),
      ),
      sparkOptions: v.pipe(SparkOptionsSchema, v.description('Optional. Spark specific options.')),
      strictMode: v.pipe(
        v.boolean(),
        v.description(
          "Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If `strictMode` is set to `TRUE`, the procedure body is further checked for errors such as non-existent tables or columns. The `CREATE PROCEDURE` statement fails if the body fails any of these checks. If `strictMode` is set to `FALSE`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify `strictMode=FALSE` to avoid non-existent procedure errors during validation. Default value is `TRUE`.",
        ),
      ),
    }),
  ),
  v.description('A user-defined function or a stored procedure.'),
)

export type Routine = v.InferOutput<typeof RoutineSchema>

export const ListRoutinesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to request the next page of results.'),
      ),
      routines: v.pipe(
        v.array(RoutineSchema),
        v.description(
          'Routines in the requested dataset. Unless read_mask is set in the request, only the following fields are populated: etag, project_id, dataset_id, routine_id, routine_type, creation_time, last_modified_time, language, and remote_function_options.',
        ),
      ),
    }),
  ),
  v.description('Describes the format of a single result page when listing routines.'),
)

export type ListRoutinesResponse = v.InferOutput<typeof ListRoutinesResponseSchema>

export const RowAccessPolicySchema = v.pipe(
  v.partial(
    v.object({
      creationTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when this row access policy was created, in milliseconds since the epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      etag: v.pipe(
        v.string(),
        v.description('Output only. A hash of this resource.'),
        v.metadata({ readOnly: true }),
      ),
      filterPredicate: v.pipe(
        v.string(),
        v.description(
          'Required. A SQL boolean expression that represents the rows defined by this row access policy, similar to the boolean expression in a WHERE clause of a SELECT query on a table. References to other tables, routines, and temporary functions are not supported. Examples: region="EU" date_field = CAST(\'2019-9-27\' as DATE) nullable_field is not NULL numeric_field BETWEEN 1.0 AND 5.0',
        ),
      ),
      lastModifiedTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when this row access policy was last modified, in milliseconds since the epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      rowAccessPolicyReference: v.pipe(
        RowAccessPolicyReferenceSchema,
        v.description('Required. Reference describing the ID of this row access policy.'),
      ),
    }),
  ),
  v.description(
    'Represents access on a subset of rows on the specified table, defined by its filter predicate. Access to the subset of rows is controlled by its IAM policy.',
  ),
)

export type RowAccessPolicy = v.InferOutput<typeof RowAccessPolicySchema>

export const ListRowAccessPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to request the next page of results.'),
      ),
      rowAccessPolicies: v.pipe(
        v.array(RowAccessPolicySchema),
        v.description('Row access policies on the requested table.'),
      ),
    }),
  ),
  v.description('Response message for the ListRowAccessPolicies method.'),
)

export type ListRowAccessPoliciesResponse = v.InferOutput<
  typeof ListRowAccessPoliciesResponseSchema
>

export const LocationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      legacyLocationId: v.pipe(
        v.string(),
        v.description(
          'The legacy BigQuery location ID, e.g. “EU” for the “europe” location. This is for any API consumers that need the legacy “US” and “EU” locations.',
        ),
      ),
    }),
  ),
  v.description(
    'BigQuery-specific metadata about a location. This will be set on google.cloud.location.Location.metadata in Cloud Location API responses.',
  ),
)

export type LocationMetadata = v.InferOutput<typeof LocationMetadataSchema>

export const MaterializedViewDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      allowNonIncrementalDefinition: v.pipe(
        v.boolean(),
        v.description(
          'Optional. This option declares authors intention to construct a materialized view that will not be refreshed incrementally.',
        ),
      ),
      enableRefresh: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Enable automatic refresh of the materialized view when the base table is updated. The default value is "true".',
        ),
      ),
      lastRefreshTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when this materialized view was last refreshed, in milliseconds since the epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      maxStaleness: v.pipe(
        v.string(),
        v.description(
          '[Optional] Max staleness of data that could be returned when materizlized view is queried (formatted as Google SQL Interval type).',
        ),
      ),
      query: v.pipe(v.string(), v.description('Required. A query whose results are persisted.')),
      refreshIntervalMs: v.pipe(
        v.string(),
        v.description(
          'Optional. The maximum frequency at which this materialized view will be refreshed. The default value is "1800000" (30 minutes).',
        ),
      ),
    }),
  ),
  v.description('Definition and configuration of a materialized view.'),
)

export type MaterializedViewDefinition = v.InferOutput<typeof MaterializedViewDefinitionSchema>

export const MaterializedViewStatusSchema = v.pipe(
  v.partial(
    v.object({
      lastRefreshStatus: v.pipe(
        ErrorProtoSchema,
        v.description(
          'Output only. Error result of the last automatic refresh. If present, indicates that the last automatic refresh was unsuccessful.',
        ),
        v.metadata({ readOnly: true }),
      ),
      refreshWatermark: v.pipe(
        v.string(),
        v.description(
          "Output only. Refresh watermark of materialized view. The base tables' data were collected into the materialized view cache until this time.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Status of a materialized view. The last refresh timestamp status is omitted here, but is present in the MaterializedViewDefinition message.',
  ),
)

export type MaterializedViewStatus = v.InferOutput<typeof MaterializedViewStatusSchema>

export const ModelDefinitionSchema = v.partial(
  v.object({
    modelOptions: v.pipe(
      v.partial(
        v.object({ labels: v.array(v.string()), lossType: v.string(), modelType: v.string() }),
      ),
      v.description('Deprecated.'),
    ),
    trainingRuns: v.pipe(v.array(BqmlTrainingRunSchema), v.description('Deprecated.')),
  }),
)

export type ModelDefinition = v.InferOutput<typeof ModelDefinitionSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      auditConfigs: v.pipe(
        v.array(AuditConfigSchema),
        v.description('Specifies cloud audit logging configuration for this policy.'),
      ),
      bindings: v.pipe(
        v.array(BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const PrivacyPolicySchema = v.pipe(
  v.partial(
    v.object({
      aggregationThresholdPolicy: v.pipe(
        AggregationThresholdPolicySchema,
        v.description('Optional. Policy used for aggregation thresholds.'),
      ),
    }),
  ),
  v.description(
    'Represents privacy policy that contains the privacy requirements specified by the data owner. Currently, this is only supported on views.',
  ),
)

export type PrivacyPolicy = v.InferOutput<typeof PrivacyPolicySchema>

export const ProjectReferenceSchema = v.pipe(
  v.partial(
    v.object({
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. ID of the project. Can be either the numeric ID or the assigned ID of the project.',
        ),
      ),
    }),
  ),
  v.description('A unique reference to a project.'),
)

export type ProjectReference = v.InferOutput<typeof ProjectReferenceSchema>

export const ProjectListSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('A hash of the page of results.'))),
    kind: v.pipe(
      v.optional(v.string(), 'bigquery#projectList'),
      v.description('The resource type of the response.'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Use this token to request the next page of results.')),
    ),
    projects: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                friendlyName: v.pipe(
                  v.string(),
                  v.description(
                    'A descriptive name for this project. A wrapper is used here because friendlyName can be set to the empty string.',
                  ),
                ),
                id: v.pipe(v.string(), v.description('An opaque ID of this project.')),
                kind: v.pipe(v.string(), v.description('The resource type.')),
                numericId: v.pipe(v.string(), v.description('The numeric ID of this project.')),
                projectReference: v.pipe(
                  ProjectReferenceSchema,
                  v.description('A unique reference to this project.'),
                ),
              }),
            ),
            v.description('Information about a single project.'),
          ),
        ),
        v.description('Projects to which the user has at least READ access.'),
      ),
    ),
    totalItems: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of projects in the page. A wrapper is used here because the field should still be in the response when the value is 0.',
        ),
      ),
    ),
  }),
  v.description('Response object of ListProjects'),
)

export type ProjectList = v.InferOutput<typeof ProjectListSchema>

export const QueryRequestSchema = v.pipe(
  v.object({
    connectionProperties: v.optional(
      v.pipe(
        v.array(ConnectionPropertySchema),
        v.description('Optional. Connection properties which can modify the query behavior.'),
      ),
    ),
    continuous: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
        ),
      ),
    ),
    createSession: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Optional. If true, creates a new session using a randomly generated session_id. If false, runs query with an existing session_id passed in ConnectionProperty, otherwise runs query in non-session mode. The session location will be set to QueryRequest.location if it is present, otherwise it's set to the default location based on existing routing logic.",
        ),
      ),
    ),
    defaultDataset: v.optional(
      v.pipe(
        DatasetReferenceSchema,
        v.description(
          "Optional. Specifies the default datasetId and projectId to assume for any unqualified table names in the query. If not set, all table names in the query string must be qualified in the format 'datasetId.tableId'.",
        ),
      ),
    ),
    dryRun: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Optional. If set to true, BigQuery doesn't run the job. Instead, if the query is valid, BigQuery returns statistics about the job such as how many bytes would be processed. If the query is invalid, an error returns. The default value is false.",
        ),
      ),
    ),
    formatOptions: v.optional(
      v.pipe(DataFormatOptionsSchema, v.description('Optional. Output format adjustments.')),
    ),
    jobCreationMode: v.optional(
      v.pipe(
        v.picklist([
          'JOB_CREATION_MODE_UNSPECIFIED',
          'JOB_CREATION_REQUIRED',
          'JOB_CREATION_OPTIONAL',
        ]),
        v.description(
          'Optional. If not set, jobs are always required. If set, the query request will follow the behavior described JobCreationMode. This feature is not yet available. Jobs will always be created.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'bigquery#queryRequest'),
      v.description('The resource type of the request.'),
    ),
    labels: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. The labels associated with this query. Labels can be used to organize and group query jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label keys must start with a letter and each label in the list must have a different key.',
        ),
      ),
    ),
    location: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The geographic location where the job should run. See details at https://cloud.google.com/bigquery/docs/locations#specifying_your_location.',
        ),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          'Optional. The maximum number of rows of data to return per page of results. Setting this flag to a small value such as 1000 and then paging through results might improve reliability when the query result set is large. In addition to this limit, responses are also limited to 10 MB. By default, there is no maximum row count, and only the byte limit applies.',
        ),
      ),
    ),
    maximumBytesBilled: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. Limits the bytes billed for this query. Queries with bytes billed above this limit will fail (without incurring a charge). If unspecified, the project default is used.',
        ),
      ),
    ),
    parameterMode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
        ),
      ),
    ),
    preserveNulls: v.optional(
      v.pipe(
        v.boolean(),
        v.description('This property is deprecated.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    query: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required. A query string to execute, using Google Standard SQL or legacy SQL syntax. Example: "SELECT COUNT(f1) FROM myProjectId.myDatasetId.myTableId".',
        ),
      ),
    ),
    queryParameters: v.optional(
      v.pipe(
        v.array(QueryParameterSchema),
        v.description('Query parameters for GoogleSQL queries.'),
      ),
    ),
    requestId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Optional. A unique user provided identifier to ensure idempotent behavior for queries. Note that this is different from the job_id. It has the following properties: 1. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended. 2. Read only queries can ignore this token since they are nullipotent by definition. 3. For the purposes of idempotency ensured by the request_id, a request is considered duplicate of another only if they have the same request_id and are actually duplicates. When determining whether a request is a duplicate of another request, all parameters in the request that may affect the result are considered. For example, query, connection_properties, query_parameters, use_legacy_sql are parameters that affect the result and are considered when determining whether a request is a duplicate, but properties like timeout_ms don't affect the result and are thus not considered. Dry run query requests are never considered duplicate of another request. 4. When a duplicate mutating query request is detected, it returns: a. the results of the mutation if it completes successfully within the timeout. b. the running operation if it is still in progress at the end of the timeout. 5. Its lifetime is limited to 15 minutes. In other words, if two requests are sent with the same request_id, but more than 15 minutes apart, idempotency is not guaranteed.",
        ),
      ),
    ),
    timeoutMs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          'Optional. Optional: Specifies the maximum amount of time, in milliseconds, that the client is willing to wait for the query to complete. By default, this limit is 10 seconds (10,000 milliseconds). If the query is complete, the jobComplete field in the response is true. If the query has not yet completed, jobComplete is false. You can request a longer timeout period in the timeoutMs field. However, the call is not guaranteed to wait for the specified timeout; it typically returns after around 200 seconds (200,000 milliseconds), even if the query is not complete. If jobComplete is false, you can continue to wait for the query to complete by calling the getQueryResults method until the jobComplete field in the getQueryResults response is true.',
        ),
      ),
    ),
    useLegacySql: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        "Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
      ),
    ),
    useQueryCache: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. The default value is true.',
      ),
    ),
  }),
  v.description('Describes the format of the jobs.query request.'),
)

export type QueryRequest = v.InferOutput<typeof QueryRequestSchema>

export const QueryResponseSchema = v.object({
  cacheHit: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the query result was fetched from the query cache.'),
    ),
  ),
  dmlStats: v.optional(
    v.pipe(
      DmlStatisticsSchema,
      v.description(
        'Output only. Detailed statistics for DML statements INSERT, UPDATE, DELETE, MERGE or TRUNCATE.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  errors: v.optional(
    v.pipe(
      v.array(ErrorProtoSchema),
      v.description(
        'Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  jobComplete: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.',
      ),
    ),
  ),
  jobCreationReason: v.optional(
    v.pipe(
      JobCreationReasonSchema,
      v.description(
        'Optional. Only relevant when a job_reference is present in the response. If job_reference is not present it will always be unset. When job_reference is present, this field should be interpreted as follows: If set, it will provide the reason of why a Job was created. If not set, it should be treated as the default: REQUESTED. This feature is not yet available. Jobs will always be created.',
      ),
    ),
  ),
  jobReference: v.optional(
    v.pipe(
      JobReferenceSchema,
      v.description(
        'Reference to the Job that was created to run the query. This field will be present even if the original request timed out, in which case GetQueryResults can be used to read the results once the query has completed. Since this API only returns the first page of results, subsequent pages can be fetched via the same mechanism (GetQueryResults).',
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'bigquery#queryResponse'),
    v.description('The resource type.'),
  ),
  numDmlAffectedRows: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  pageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A token used for paging results. A non-empty token indicates that additional results are available. To see additional results, query the [`jobs.getQueryResults`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/getQueryResults) method. For more information, see [Paging through table data](https://cloud.google.com/bigquery/docs/paging-results).',
      ),
    ),
  ),
  queryId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Query ID for the completed query. This ID will be auto-generated. This field is not yet available and it is currently not guaranteed to be populated.',
      ),
    ),
  ),
  rows: v.optional(
    v.pipe(
      v.array(TableRowSchema),
      v.description(
        'An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above.',
      ),
    ),
  ),
  schema: v.optional(
    v.pipe(
      TableSchemaSchema,
      v.description(
        'The schema of the results. Present only when the query completes successfully.',
      ),
    ),
  ),
  sessionInfo: v.optional(
    v.pipe(
      SessionInfoSchema,
      v.description('Output only. Information of the session if this job is part of one.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  totalBytesProcessed: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The total number of bytes processed for this query. If this query was a dry run, this is the number of bytes that would be processed if the query were run.',
      ),
    ),
  ),
  totalRows: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results.',
      ),
    ),
  ),
})

export type QueryResponse = v.InferOutput<typeof QueryResponseSchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

export const SnapshotDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      baseTableReference: v.pipe(
        TableReferenceSchema,
        v.description('Required. Reference describing the ID of the table that was snapshot.'),
      ),
      snapshotTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Required. The time at which the base table was snapshot. This value is reported in the JSON response using RFC3339 format.',
        ),
      ),
    }),
  ),
  v.description('Information about base table and snapshot time of the snapshot.'),
)

export type SnapshotDefinition = v.InferOutput<typeof SnapshotDefinitionSchema>

export const StreamingbufferSchema = v.partial(
  v.object({
    estimatedBytes: v.pipe(
      v.string(),
      v.description(
        'Output only. A lower-bound estimate of the number of bytes currently in the streaming buffer.',
      ),
      v.metadata({ readOnly: true }),
    ),
    estimatedRows: v.pipe(
      v.string(),
      v.description(
        'Output only. A lower-bound estimate of the number of rows currently in the streaming buffer.',
      ),
      v.metadata({ readOnly: true }),
    ),
    oldestEntryTime: v.pipe(
      v.string(),
      v.description(
        'Output only. Contains the timestamp of the oldest entry in the streaming buffer, in milliseconds since the epoch, if the streaming buffer is available.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Streamingbuffer = v.InferOutput<typeof StreamingbufferSchema>

export const TableConstraintsSchema = v.pipe(
  v.partial(
    v.object({
      foreignKeys: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                columnReferences: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          referencedColumn: v.pipe(
                            v.string(),
                            v.description(
                              'Required. The column in the primary key that are referenced by the referencing_column.',
                            ),
                          ),
                          referencingColumn: v.pipe(
                            v.string(),
                            v.description('Required. The column that composes the foreign key.'),
                          ),
                        }),
                      ),
                      v.description('The pair of the foreign key column and primary key column.'),
                    ),
                  ),
                  v.description('Required. The columns that compose the foreign key.'),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Optional. Set only if the foreign key constraint is named.'),
                ),
                referencedTable: v.partial(
                  v.object({ datasetId: v.string(), projectId: v.string(), tableId: v.string() }),
                ),
              }),
            ),
            v.description("Represents a foreign key constraint on a table's columns."),
          ),
        ),
        v.description(
          'Optional. Present only if the table has a foreign key. The foreign key is not enforced.',
        ),
      ),
      primaryKey: v.pipe(
        v.partial(
          v.object({
            columns: v.pipe(
              v.array(v.string()),
              v.description(
                'Required. The columns that are composed of the primary key constraint.',
              ),
            ),
          }),
        ),
        v.description("Represents the primary key constraint on a table's columns."),
      ),
    }),
  ),
  v.description('The TableConstraints defines the primary key and foreign key.'),
)

export type TableConstraints = v.InferOutput<typeof TableConstraintsSchema>

export const TableReplicationInfoSchema = v.pipe(
  v.partial(
    v.object({
      replicatedSourceLastRefreshTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Output only. If source is a materialized view, this field signifies the last refresh time of the source.',
        ),
        v.metadata({ readOnly: true }),
      ),
      replicationError: v.pipe(
        ErrorProtoSchema,
        v.description(
          'Optional. Output only. Replication error that will permanently stopped table replication.',
        ),
        v.metadata({ readOnly: true }),
      ),
      replicationIntervalMs: v.pipe(
        v.string(),
        v.description(
          'Required. Specifies the interval at which the source table is polled for updates.',
        ),
      ),
      replicationStatus: v.pipe(
        v.picklist([
          'REPLICATION_STATUS_UNSPECIFIED',
          'ACTIVE',
          'SOURCE_DELETED',
          'PERMISSION_DENIED',
          'UNSUPPORTED_CONFIGURATION',
        ]),
        v.description('Optional. Output only. Replication status of configured replication.'),
        v.metadata({ readOnly: true }),
      ),
      sourceTable: v.pipe(
        TableReferenceSchema,
        v.description('Required. Source table reference that is replicated.'),
      ),
    }),
  ),
  v.description(
    'Replication info of a table created using `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
  ),
)

export type TableReplicationInfo = v.InferOutput<typeof TableReplicationInfoSchema>

export const ViewDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      privacyPolicy: v.pipe(
        PrivacyPolicySchema,
        v.description('Optional. Specifices the privacy policy for the view.'),
      ),
      query: v.pipe(
        v.string(),
        v.description('Required. A query that BigQuery executes when the view is referenced.'),
      ),
      useExplicitColumnNames: v.pipe(
        v.boolean(),
        v.description(
          "True if the column names are explicitly specified. For example by using the 'CREATE VIEW v(c1, c2) AS ...' syntax. Can only be set for GoogleSQL views.",
        ),
      ),
      useLegacySql: v.pipe(
        v.boolean(),
        v.description(
          "Specifies whether to use BigQuery's legacy SQL for this view. The default value is true. If set to false, the view will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ Queries and views that reference this view must use the same flag value. A wrapper is used here because the default value is True.",
        ),
      ),
      userDefinedFunctionResources: v.pipe(
        v.array(UserDefinedFunctionResourceSchema),
        v.description('Describes user-defined function resources used in the query.'),
      ),
    }),
  ),
  v.description('Describes the definition of a logical view.'),
)

export type ViewDefinition = v.InferOutput<typeof ViewDefinitionSchema>

export const TableSchema = v.object({
  biglakeConfiguration: v.optional(
    v.pipe(
      BigLakeConfigurationSchema,
      v.description('Optional. Specifies the configuration of a BigLake managed table.'),
    ),
  ),
  cloneDefinition: v.optional(
    v.pipe(
      CloneDefinitionSchema,
      v.description(
        'Output only. Contains information about the clone. This value is set via the clone operation.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  clustering: v.optional(
    v.pipe(
      ClusteringSchema,
      v.description(
        'Clustering specification for the table. Must be specified with time-based partitioning, data in the table will be first partitioned and subsequently clustered.',
      ),
    ),
  ),
  creationTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The time when this table was created, in milliseconds since the epoch.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  defaultCollation: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Optional. Defines the default collation specification of new STRING fields in the table. During table creation or update, if a STRING field is added to this table without explicit collation specified, then the table inherits the table default collation. A change to this field affects only fields added afterwards, and does not alter the existing fields. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
      ),
    ),
  ),
  defaultRoundingMode: v.optional(
    v.pipe(
      v.picklist(['ROUNDING_MODE_UNSPECIFIED', 'ROUND_HALF_AWAY_FROM_ZERO', 'ROUND_HALF_EVEN']),
      v.description(
        "Optional. Defines the default rounding mode specification of new decimal fields (NUMERIC OR BIGNUMERIC) in the table. During table creation or update, if a decimal field is added to this table without an explicit rounding mode specified, then the field inherits the table default rounding mode. Changing this field doesn't affect existing fields.",
      ),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('Optional. A user-friendly description of this table.')),
  ),
  encryptionConfiguration: v.optional(
    v.pipe(
      EncryptionConfigurationSchema,
      v.description('Custom encryption configuration (e.g., Cloud KMS keys).'),
    ),
  ),
  etag: v.optional(
    v.pipe(
      v.string(),
      v.description('Output only. A hash of this resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  expirationTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional. The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created tables.',
      ),
    ),
  ),
  externalDataConfiguration: v.optional(
    v.pipe(
      ExternalDataConfigurationSchema,
      v.description(
        'Optional. Describes the data format, location, and other properties of a table stored outside of BigQuery. By defining these properties, the data source can then be queried as if it were a standard BigQuery table.',
      ),
    ),
  ),
  friendlyName: v.optional(
    v.pipe(v.string(), v.description('Optional. A descriptive name for this table.')),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Output only. An opaque ID uniquely identifying the table.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  kind: v.pipe(v.optional(v.string(), 'bigquery#table'), v.description('The type of resource ID.')),
  labels: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'The labels associated with this table. You can use these to organize and group your tables. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
      ),
    ),
  ),
  lastModifiedTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The time when this table was last modified, in milliseconds since the epoch.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  location: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The geographic location where the table resides. This value is inherited from the dataset.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  materializedView: v.optional(
    v.pipe(
      MaterializedViewDefinitionSchema,
      v.description('Optional. The materialized view definition.'),
    ),
  ),
  materializedViewStatus: v.optional(
    v.pipe(
      MaterializedViewStatusSchema,
      v.description('Output only. The materialized view status.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  maxStaleness: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.',
      ),
    ),
  ),
  model: v.optional(v.pipe(ModelDefinitionSchema, v.description('Deprecated.'))),
  numActiveLogicalBytes: v.optional(
    v.pipe(
      v.string(),
      v.description('Output only. Number of logical bytes that are less than 90 days old.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  numActivePhysicalBytes: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. Number of physical bytes less than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  numBytes: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The size of this table in logical bytes, excluding any data in the streaming buffer.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  numLongTermBytes: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The number of logical bytes in the table that are considered "long-term storage".',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  numLongTermLogicalBytes: v.optional(
    v.pipe(
      v.string(),
      v.description('Output only. Number of logical bytes that are more than 90 days old.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  numLongTermPhysicalBytes: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. Number of physical bytes more than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  numPartitions: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The number of partitions present in the table or materialized view. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  numPhysicalBytes: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The physical size of this table in bytes. This includes storage used for time travel.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  numRows: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The number of rows of data in this table, excluding any data in the streaming buffer.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  numTimeTravelPhysicalBytes: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. Number of physical bytes used by time travel storage (deleted or changed data). This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  numTotalLogicalBytes: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. Total number of logical bytes in the table or materialized view.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  numTotalPhysicalBytes: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. The physical size of this table in bytes. This also includes storage used for time travel. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  rangePartitioning: v.optional(
    v.pipe(
      RangePartitioningSchema,
      v.description('If specified, configures range partitioning for this table.'),
    ),
  ),
  replicas: v.optional(
    v.pipe(
      v.array(TableReferenceSchema),
      v.description(
        'Optional. Output only. Table references of all replicas currently active on the table.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  requirePartitionFilter: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified.',
    ),
  ),
  resourceTags: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        '[Optional] The tags associated with this table. Tag keys are globally unique. See additional information on [tags](https://cloud.google.com/iam/docs/tags-access-control#definitions). An object containing a list of "key": value pairs. The key is the namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is parent id. The value is the friendly short name of the tag value, e.g. "production".',
      ),
    ),
  ),
  schema: v.optional(
    v.pipe(TableSchemaSchema, v.description('Optional. Describes the schema of this table.')),
  ),
  selfLink: v.optional(
    v.pipe(
      v.string(),
      v.description('Output only. A URL that can be used to access this resource again.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  snapshotDefinition: v.optional(
    v.pipe(
      SnapshotDefinitionSchema,
      v.description(
        'Output only. Contains information about the snapshot. This value is set via snapshot creation.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  streamingBuffer: v.optional(
    v.pipe(
      StreamingbufferSchema,
      v.description(
        "Output only. Contains information regarding this table's streaming buffer, if one is present. This field will be absent if the table is not being streamed to or if there is no data in the streaming buffer.",
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  tableConstraints: v.optional(
    v.pipe(
      TableConstraintsSchema,
      v.description('Optional. Tables Primary Key and Foreign Key information'),
    ),
  ),
  tableReference: v.optional(
    v.pipe(
      TableReferenceSchema,
      v.description('Required. Reference describing the ID of this table.'),
    ),
  ),
  tableReplicationInfo: v.optional(
    v.pipe(
      TableReplicationInfoSchema,
      v.description(
        'Optional. Table replication info for table created `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
      ),
    ),
  ),
  timePartitioning: v.optional(
    v.pipe(
      TimePartitioningSchema,
      v.description('If specified, configures time-based partitioning for this table.'),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Output only. Describes the table type. The following values are supported: * `TABLE`: A normal BigQuery table. * `VIEW`: A virtual table defined by a SQL query. * `EXTERNAL`: A table that references data stored in an external storage system, such as Google Cloud Storage. * `MATERIALIZED_VIEW`: A precomputed view defined by a SQL query. * `SNAPSHOT`: An immutable BigQuery table that preserves the contents of a base table at a particular time. See additional information on [table snapshots](/bigquery/docs/table-snapshots-intro). The default value is `TABLE`.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  view: v.optional(v.pipe(ViewDefinitionSchema, v.description('Optional. The view definition.'))),
})

export type Table = v.InferOutput<typeof TableSchema>

export const TableDataInsertAllRequestSchema = v.pipe(
  v.object({
    ignoreUnknownValues: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. Accept rows that contain values that do not match the schema. The unknown values are ignored. Default is false, which treats unknown values as errors.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'bigquery#tableDataInsertAllRequest'),
      v.description(
        'Optional. The resource type of the response. The value is not checked at the backend. Historically, it has been set to "bigquery#tableDataInsertAllRequest" but you are not required to set it.',
      ),
    ),
    rows: v.optional(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              insertId: v.pipe(
                v.string(),
                v.description(
                  'Insertion ID for best-effort deduplication. This feature is not recommended, and users seeking stronger insertion semantics are encouraged to use other mechanisms such as the BigQuery Write API.',
                ),
              ),
              json: v.pipe(JsonObjectSchema, v.description('Data for a single row.')),
            }),
          ),
          v.description('Data for a single insertion row.'),
        ),
      ),
    ),
    skipInvalidRows: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. Insert all valid rows of a request, even if invalid rows exist. The default value is false, which causes the entire request to fail if any invalid rows exist.',
        ),
      ),
    ),
    templateSuffix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. If specified, treats the destination table as a base template, and inserts the rows into an instance table named "{destination}{templateSuffix}". BigQuery will manage creation of the instance table, using the schema of the base template table. See https://cloud.google.com/bigquery/streaming-data-into-bigquery#template-tables for considerations when working with templates tables.',
        ),
      ),
    ),
    traceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. Unique request trace id. Used for debugging purposes only. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended.',
        ),
      ),
    ),
  }),
  v.description('Request for sending a single streaming insert.'),
)

export type TableDataInsertAllRequest = v.InferOutput<typeof TableDataInsertAllRequestSchema>

export const TableDataInsertAllResponseSchema = v.pipe(
  v.object({
    insertErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                errors: v.pipe(
                  v.array(ErrorProtoSchema),
                  v.description('Error information for the row indicated by the index property.'),
                ),
                index: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
                  v.description('The index of the row that error applies to.'),
                ),
              }),
            ),
            v.description("Error details about a single row's insertion."),
          ),
        ),
        v.description('Describes specific errors encountered while processing the request.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'bigquery#tableDataInsertAllResponse'),
      v.description('Returns "bigquery#tableDataInsertAllResponse".'),
    ),
  }),
  v.description('Describes the format of a streaming insert response.'),
)

export type TableDataInsertAllResponse = v.InferOutput<typeof TableDataInsertAllResponseSchema>

export const TableDataListSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('A hash of this page of results.'))),
  kind: v.pipe(
    v.optional(v.string(), 'bigquery#tableDataList'),
    v.description('The resource type of the response.'),
  ),
  pageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A token used for paging results. Providing this token instead of the startIndex parameter can help you retrieve stable results when an underlying table is changing.',
      ),
    ),
  ),
  rows: v.optional(v.pipe(v.array(TableRowSchema), v.description('Rows of results.'))),
  totalRows: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Total rows of the entire table. In order to show default value 0 we have to present it as string.',
      ),
    ),
  ),
})

export type TableDataList = v.InferOutput<typeof TableDataListSchema>

export const TableListSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('A hash of this page of results.'))),
    kind: v.pipe(v.optional(v.string(), 'bigquery#tableList'), v.description('The type of list.')),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('A token to request the next page of results.')),
    ),
    tables: v.optional(
      v.pipe(
        v.array(
          v.object({
            clustering: v.optional(
              v.pipe(
                ClusteringSchema,
                v.description('Clustering specification for this table, if configured.'),
              ),
            ),
            creationTime: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Output only. The time when this table was created, in milliseconds since the epoch.',
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            expirationTime: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed.',
                ),
              ),
            ),
            friendlyName: v.optional(
              v.pipe(v.string(), v.description('The user-friendly name for this table.')),
            ),
            id: v.optional(v.pipe(v.string(), v.description('An opaque ID of the table.'))),
            kind: v.optional(v.pipe(v.string(), v.description('The resource type.'))),
            labels: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description(
                  'The labels associated with this table. You can use these to organize and group your tables.',
                ),
              ),
            ),
            rangePartitioning: v.optional(
              v.pipe(
                RangePartitioningSchema,
                v.description('The range partitioning for this table.'),
              ),
            ),
            requirePartitionFilter: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Optional. If set to true, queries including this table must specify a partition filter. This filter is used for partition elimination.',
              ),
            ),
            tableReference: v.optional(
              v.pipe(
                TableReferenceSchema,
                v.description('A reference uniquely identifying table.'),
              ),
            ),
            timePartitioning: v.optional(
              v.pipe(
                TimePartitioningSchema,
                v.description('The time-based partitioning for this table.'),
              ),
            ),
            type: v.optional(v.pipe(v.string(), v.description('The type of table.'))),
            view: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    privacyPolicy: v.pipe(
                      PrivacyPolicySchema,
                      v.description('Specifices the privacy policy for the view.'),
                    ),
                    useLegacySql: v.pipe(
                      v.boolean(),
                      v.description(
                        'True if view is defined in legacy SQL dialect, false if in GoogleSQL.',
                      ),
                    ),
                  }),
                ),
                v.description('Information about a logical view.'),
              ),
            ),
          }),
        ),
        v.description('Tables in the requested dataset.'),
      ),
    ),
    totalItems: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of tables in the dataset.'),
      ),
    ),
  }),
  v.description('Partial projection of the metadata for a given table in a list response.'),
)

export type TableList = v.InferOutput<typeof TableListSchema>

export const TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsRequest = v.InferOutput<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsResponse = v.InferOutput<typeof TestIamPermissionsResponseSchema>

export const UndeleteDatasetRequestSchema = v.pipe(
  v.partial(
    v.object({
      deletionTime: v.pipe(
        v.string(),
        v.description(
          'Optional. The exact time when the dataset was deleted. If not specified, it will undelete the most recently deleted version.',
        ),
      ),
    }),
  ),
  v.description('Request format for undeleting a dataset.'),
)

export type UndeleteDatasetRequest = v.InferOutput<typeof UndeleteDatasetRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ProjectListSchema,
})

export const getProjectsProjectIdDatasetsHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      all: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filter: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: DatasetListSchema,
})

export const postProjectsProjectIdDatasetsHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatasetSchema,
  response: DatasetSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      datasetView: v.picklist(['DATASET_VIEW_UNSPECIFIED', 'METADATA', 'ACL', 'FULL']),
    }),
  ),
  response: DatasetSchema,
})

export const putProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatasetSchema,
  response: DatasetSchema,
})

export const deleteProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      deleteContents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const patchProjectsProjectIdDatasetsDatasetIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatasetSchema,
  response: DatasetSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdModelsHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListModelsResponseSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string(), modelId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ModelSchema,
})

export const deleteProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string(), modelId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string(), modelId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ModelSchema,
  response: ModelSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdRoutinesHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      readMask: v.string(),
    }),
  ),
  response: ListRoutinesResponseSchema,
})

export const postProjectsProjectIdDatasetsDatasetIdRoutinesHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RoutineSchema,
  response: RoutineSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string(), routineId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      readMask: v.string(),
    }),
  ),
  response: RoutineSchema,
})

export const putProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string(), routineId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RoutineSchema,
  response: RoutineSchema,
})

export const deleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string(), routineId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getProjectsProjectIdDatasetsDatasetIdTablesHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: TableListSchema,
})

export const postProjectsProjectIdDatasetsDatasetIdTablesHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TableSchema,
  response: TableSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string(), tableId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      selectedFields: v.string(),
      view: v.picklist(['TABLE_METADATA_VIEW_UNSPECIFIED', 'BASIC', 'STORAGE_STATS', 'FULL']),
    }),
  ),
  response: TableSchema,
})

export const putProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string(), tableId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      autodetect_schema: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: TableSchema,
  response: TableSchema,
})

export const deleteProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string(), tableId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string(), tableId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      autodetect_schema: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: TableSchema,
  response: TableSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdTablesTableIdDataHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string(), tableId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      'formatOptions.useInt64Timestamp': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      selectedFields: v.string(),
      startIndex: v.string(),
    }),
  ),
  response: TableDataListSchema,
})

export const postProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAllHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string(), tableId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TableDataInsertAllRequestSchema,
  response: TableDataInsertAllResponseSchema,
})

export const getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPoliciesHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), datasetId: v.string(), tableId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListRowAccessPoliciesResponseSchema,
  })

export const postProjectsProjectIdDatasetsDatasetIdUndeleteHandler = defineHandler({
  param: v.object({ projectId: v.string(), datasetId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UndeleteDatasetRequestSchema,
  response: DatasetSchema,
})

export const getProjectsProjectIdJobsHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      allUsers: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxCreationTime: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      minCreationTime: v.string(),
      pageToken: v.string(),
      parentJobId: v.string(),
      projection: v.picklist(['full', 'minimal']),
      stateFilter: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['done', 'pending', 'running'])),
      ),
    }),
  ),
  response: JobListSchema,
})

export const postProjectsProjectIdJobsHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: JobSchema,
})

export const getProjectsProjectIdJobsJobIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      location: v.string(),
    }),
  ),
  response: JobSchema,
})

export const postProjectsProjectIdJobsJobIdCancelHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      location: v.string(),
    }),
  ),
  response: JobCancelResponseSchema,
})

export const deleteProjectsProjectIdJobsJobIdDeleteHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      location: v.string(),
    }),
  ),
})

export const postProjectsProjectIdQueriesHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: QueryRequestSchema,
  response: QueryResponseSchema,
})

export const getProjectsProjectIdQueriesJobIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      'formatOptions.useInt64Timestamp': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      location: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      startIndex: v.string(),
      timeoutMs: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: GetQueryResultsResponseSchema,
})

export const getProjectsProjectIdServiceAccountHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GetServiceAccountResponseSchema,
})

export const postResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
