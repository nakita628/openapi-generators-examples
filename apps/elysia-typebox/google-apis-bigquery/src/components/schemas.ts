import { t } from 'elysia'

export const AggregateClassificationMetricsSchema = t.Object(
  {
    accuracy: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Accuracy is the fraction of predictions given the correct label. For multiclass this is a micro-averaged metric.',
      }),
    ),
    f1Score: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The F1 score is an average of recall and precision. For multiclass this is a macro-averaged metric.',
      }),
    ),
    logLoss: t.Optional(
      t.Number({
        format: 'double',
        description: 'Logarithmic Loss. For multiclass this is a macro-averaged metric.',
      }),
    ),
    precision: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Precision is the fraction of actual positive predictions that had positive actual labels. For multiclass this is a macro-averaged metric treating each class as a binary classifier.',
      }),
    ),
    recall: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Recall is the fraction of actual positive labels that were given a positive prediction. For multiclass this is a macro-averaged metric.',
      }),
    ),
    rocAuc: t.Optional(
      t.Number({
        format: 'double',
        description: 'Area Under a ROC Curve. For multiclass this is a macro-averaged metric.',
      }),
    ),
    threshold: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Threshold at which the metrics are computed. For binary classification models this is the positive class threshold. For multi-class classfication models this is the confidence threshold.',
      }),
    ),
  },
  {
    description:
      'Aggregate metrics for classification/classifier models. For multi-class models, the metrics are either macro-averaged or micro-averaged. When macro-averaged, the metrics are calculated for each label and then an unweighted average is taken of those values. When micro-averaged, the metric is calculated globally by counting the total number of correctly predicted rows.',
  },
)

export const AggregationThresholdPolicySchema = t.Object(
  {
    privacyUnitColumns: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The privacy unit column(s) associated with this policy. For now, only one column per data source object (table, view) is allowed as a privacy unit column. Representing as a repeated field in metadata for extensibility to multiple columns in future. Duplicates and Repeated struct fields are not allowed. For nested fields, use dot notation ("outer.inner")',
      }),
    ),
    threshold: t.Optional(
      t.String({ description: 'Optional. The threshold for the "aggregation threshold" policy.' }),
    ),
  },
  { description: 'Represents privacy policy associated with "aggregation threshold" method.' },
)

const StandardSqlFieldModule = t.Module({
  StandardSqlField: t.Object(
    {
      name: t.Optional(
        t.String({
          description: 'Optional. The name of this field. Can be absent for struct fields.',
        }),
      ),
      type: t.Optional(t.Ref('StandardSqlDataType')),
    },
    { description: 'A field or a column.' },
  ),
  StandardSqlStructType: t.Object(
    {
      fields: t.Optional(
        t.Array(t.Ref('StandardSqlField'), { description: 'Fields within the struct.' }),
      ),
    },
    { description: 'The representation of a SQL STRUCT type.' },
  ),
  StandardSqlDataType: t.Object(
    {
      arrayElementType: t.Optional(t.Ref('StandardSqlDataType')),
      rangeElementType: t.Optional(t.Ref('StandardSqlDataType')),
      structType: t.Optional(t.Ref('StandardSqlStructType')),
      typeKind: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              'Required. The top level type of this field. Can be any GoogleSQL data type (e.g., "INT64", "DATE", "ARRAY").',
            default: undefined,
          },
        ),
      ),
    },
    {
      description:
        'The data type of a variable such as a function argument. Examples include: * INT64: `{"typeKind": "INT64"}` * ARRAY: { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "STRING"} } * STRUCT>: { "typeKind": "STRUCT", "structType": { "fields": [ { "name": "x", "type": {"typeKind": "STRING"} }, { "name": "y", "type": { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "DATE"} } } ] } }',
    },
  ),
})

export const StandardSqlFieldSchema = StandardSqlFieldModule.Import('StandardSqlField')

export const StandardSqlStructTypeSchema = StandardSqlFieldModule.Import('StandardSqlStructType')

export const StandardSqlDataTypeSchema = StandardSqlFieldModule.Import('StandardSqlDataType')

export const ArgumentSchema = t.Object(
  {
    argumentKind: t.Optional(
      t.UnionEnum(['ARGUMENT_KIND_UNSPECIFIED', 'FIXED_TYPE', 'ANY_TYPE'], {
        description: 'Optional. Defaults to FIXED_TYPE.',
        default: undefined,
      }),
    ),
    dataType: t.Optional(StandardSqlDataTypeSchema),
    isAggregate: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether the argument is an aggregate function parameter. Must be Unset for routine types other than AGGREGATE_FUNCTION. For AGGREGATE_FUNCTION, if set to false, it is equivalent to adding "NOT AGGREGATE" clause in DDL; Otherwise, it is equivalent to omitting "NOT AGGREGATE" clause in DDL.',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['MODE_UNSPECIFIED', 'IN', 'OUT', 'INOUT'], {
        description:
          'Optional. Specifies whether the argument is input or output. Can be set for procedures only.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Optional. The name of this argument. Can be absent for function return argument.',
      }),
    ),
  },
  { description: 'Input/output argument of a function or a stored procedure.' },
)

export const ArimaCoefficientsSchema = t.Object(
  {
    autoRegressiveCoefficients: t.Optional(
      t.Array(t.Number({ format: 'double' }), {
        description: 'Auto-regressive coefficients, an array of double.',
      }),
    ),
    interceptCoefficient: t.Optional(
      t.Number({
        format: 'double',
        description: 'Intercept coefficient, just a double not an array.',
      }),
    ),
    movingAverageCoefficients: t.Optional(
      t.Array(t.Number({ format: 'double' }), {
        description: 'Moving-average coefficients, an array of double.',
      }),
    ),
  },
  { description: 'Arima coefficients.' },
)

export const ArimaFittingMetricsSchema = t.Object(
  {
    aic: t.Optional(t.Number({ format: 'double', description: 'AIC.' })),
    logLikelihood: t.Optional(t.Number({ format: 'double', description: 'Log-likelihood.' })),
    variance: t.Optional(t.Number({ format: 'double', description: 'Variance.' })),
  },
  { description: 'ARIMA model fitting metrics.' },
)

export const ArimaOrderSchema = t.Object(
  {
    d: t.Optional(t.String({ description: 'Order of the differencing part.' })),
    p: t.Optional(t.String({ description: 'Order of the autoregressive part.' })),
    q: t.Optional(t.String({ description: 'Order of the moving-average part.' })),
  },
  { description: 'Arima order, can be used for both non-seasonal and seasonal parts.' },
)

export const ArimaSingleModelForecastingMetricsSchema = t.Object(
  {
    arimaFittingMetrics: t.Optional(ArimaFittingMetricsSchema),
    hasDrift: t.Optional(
      t.Boolean({
        description: 'Is arima model fitted with drift or not. It is always false when d is not 1.',
      }),
    ),
    hasHolidayEffect: t.Optional(
      t.Boolean({
        description: 'If true, holiday_effect is a part of time series decomposition result.',
      }),
    ),
    hasSpikesAndDips: t.Optional(
      t.Boolean({
        description: 'If true, spikes_and_dips is a part of time series decomposition result.',
      }),
    ),
    hasStepChanges: t.Optional(
      t.Boolean({
        description: 'If true, step_changes is a part of time series decomposition result.',
      }),
    ),
    nonSeasonalOrder: t.Optional(ArimaOrderSchema),
    seasonalPeriods: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
            'NO_SEASONALITY',
            'DAILY',
            'WEEKLY',
            'MONTHLY',
            'QUARTERLY',
            'YEARLY',
          ],
          { default: undefined },
        ),
        {
          description:
            'Seasonal periods. Repeated because multiple periods are supported for one time series.',
        },
      ),
    ),
    timeSeriesId: t.Optional(
      t.String({
        description:
          'The time_series_id value for this time series. It will be one of the unique values from the time_series_id_column specified during ARIMA model training. Only present when time_series_id_column training option was used.',
      }),
    ),
    timeSeriesIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The tuple of time_series_ids identifying this time series. It will be one of the unique tuples of values present in the time_series_id_columns specified during ARIMA model training. Only present when time_series_id_columns training option was used and the order of values here are same as the order of time_series_id_columns.',
      }),
    ),
  },
  { description: 'Model evaluation metrics for a single ARIMA forecasting model.' },
)

export const ArimaForecastingMetricsSchema = t.Object(
  {
    arimaFittingMetrics: t.Optional(
      t.Array(ArimaFittingMetricsSchema, {
        description: 'Arima model fitting metrics.',
        deprecated: true,
      }),
    ),
    arimaSingleModelForecastingMetrics: t.Optional(
      t.Array(ArimaSingleModelForecastingMetricsSchema, {
        description:
          'Repeated as there can be many metric sets (one for each model) in auto-arima and the large-scale case.',
      }),
    ),
    hasDrift: t.Optional(
      t.Array(t.Boolean(), {
        description:
          'Whether Arima model fitted with drift or not. It is always false when d is not 1.',
        deprecated: true,
      }),
    ),
    nonSeasonalOrder: t.Optional(
      t.Array(ArimaOrderSchema, { description: 'Non-seasonal order.', deprecated: true }),
    ),
    seasonalPeriods: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
            'NO_SEASONALITY',
            'DAILY',
            'WEEKLY',
            'MONTHLY',
            'QUARTERLY',
            'YEARLY',
          ],
          { default: undefined },
        ),
        {
          description:
            'Seasonal periods. Repeated because multiple periods are supported for one time series.',
          deprecated: true,
        },
      ),
    ),
    timeSeriesId: t.Optional(
      t.Array(t.String(), {
        description: 'Id to differentiate different time series for the large-scale case.',
        deprecated: true,
      }),
    ),
  },
  { description: 'Model evaluation metrics for ARIMA forecasting models.' },
)

export const ArimaModelInfoSchema = t.Object(
  {
    arimaCoefficients: t.Optional(ArimaCoefficientsSchema),
    arimaFittingMetrics: t.Optional(ArimaFittingMetricsSchema),
    hasDrift: t.Optional(
      t.Boolean({
        description:
          'Whether Arima model fitted with drift or not. It is always false when d is not 1.',
      }),
    ),
    hasHolidayEffect: t.Optional(
      t.Boolean({
        description: 'If true, holiday_effect is a part of time series decomposition result.',
      }),
    ),
    hasSpikesAndDips: t.Optional(
      t.Boolean({
        description: 'If true, spikes_and_dips is a part of time series decomposition result.',
      }),
    ),
    hasStepChanges: t.Optional(
      t.Boolean({
        description: 'If true, step_changes is a part of time series decomposition result.',
      }),
    ),
    nonSeasonalOrder: t.Optional(ArimaOrderSchema),
    seasonalPeriods: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
            'NO_SEASONALITY',
            'DAILY',
            'WEEKLY',
            'MONTHLY',
            'QUARTERLY',
            'YEARLY',
          ],
          { default: undefined },
        ),
        {
          description:
            'Seasonal periods. Repeated because multiple periods are supported for one time series.',
        },
      ),
    ),
    timeSeriesId: t.Optional(
      t.String({
        description:
          'The time_series_id value for this time series. It will be one of the unique values from the time_series_id_column specified during ARIMA model training. Only present when time_series_id_column training option was used.',
      }),
    ),
    timeSeriesIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The tuple of time_series_ids identifying this time series. It will be one of the unique tuples of values present in the time_series_id_columns specified during ARIMA model training. Only present when time_series_id_columns training option was used and the order of values here are same as the order of time_series_id_columns.',
      }),
    ),
  },
  { description: 'Arima model information.' },
)

export const ArimaResultSchema = t.Object(
  {
    arimaModelInfo: t.Optional(
      t.Array(ArimaModelInfoSchema, {
        description:
          'This message is repeated because there are multiple arima models fitted in auto-arima. For non-auto-arima model, its size is one.',
      }),
    ),
    seasonalPeriods: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'SEASONAL_PERIOD_TYPE_UNSPECIFIED',
            'NO_SEASONALITY',
            'DAILY',
            'WEEKLY',
            'MONTHLY',
            'QUARTERLY',
            'YEARLY',
          ],
          { default: undefined },
        ),
        {
          description:
            'Seasonal periods. Repeated because multiple periods are supported for one time series.',
        },
      ),
    ),
  },
  {
    description:
      '(Auto-)arima fitting result. Wrap everything in ArimaResult for easier refactoring if we want to use model-specific iteration results.',
  },
)

export const AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export const AvroOptionsSchema = t.Object(
  {
    useAvroLogicalTypes: t.Optional(
      t.Boolean({
        description:
          'Optional. If sourceFormat is set to "AVRO", indicates whether to interpret logical types as the corresponding BigQuery data type (for example, TIMESTAMP), instead of using the raw type (for example, INTEGER).',
      }),
    ),
  },
  { description: 'Options for external data sources.' },
)

export const BiEngineReasonSchema = t.Object(
  {
    code: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'CODE_UNSPECIFIED',
          'NO_RESERVATION',
          'INSUFFICIENT_RESERVATION',
          'UNSUPPORTED_SQL_TEXT',
          'INPUT_TOO_LARGE',
          'OTHER_REASON',
          'TABLE_EXCLUDED',
        ],
        {
          description:
            'Output only. High-level BI Engine reason for partial or disabled acceleration',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Free form human-readable reason for partial or disabled acceleration.',
        readOnly: true,
      }),
    ),
  },
  { description: "Reason why BI Engine didn't accelerate the query (or sub-query)." },
)

export const BiEngineStatisticsSchema = t.Object(
  {
    accelerationMode: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'BI_ENGINE_ACCELERATION_MODE_UNSPECIFIED',
          'BI_ENGINE_DISABLED',
          'PARTIAL_INPUT',
          'FULL_INPUT',
          'FULL_QUERY',
        ],
        {
          description:
            'Output only. Specifies which mode of BI Engine acceleration was performed (if any).',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    biEngineMode: t.ReadonlyOptional(
      t.UnionEnum(['ACCELERATION_MODE_UNSPECIFIED', 'DISABLED', 'PARTIAL', 'FULL'], {
        description:
          'Output only. Specifies which mode of BI Engine acceleration was performed (if any).',
        readOnly: true,
        default: undefined,
      }),
    ),
    biEngineReasons: t.Optional(
      t.Array(BiEngineReasonSchema, {
        description:
          'In case of DISABLED or PARTIAL bi_engine_mode, these contain the explanatory reasons as to why BI Engine could not accelerate. In case the full query was accelerated, this field is not populated.',
      }),
    ),
  },
  { description: 'Statistics for a BI Engine specific query. Populated as part of JobStatistics2' },
)

export const BigLakeConfigurationSchema = t.Object(
  {
    connectionId: t.Optional(
      t.String({
        description:
          'Required. The connection specifying the credentials to be used to read and write to external storage, such as Cloud Storage. The connection_id can have the form "<project\\_id>.<location\\_id>.<connection\\_id>" or "projects/<project\\_id>/locations/<location\\_id>/connections/<connection\\_id>".',
      }),
    ),
    fileFormat: t.Optional(
      t.UnionEnum(['FILE_FORMAT_UNSPECIFIED', 'PARQUET'], {
        description: 'Required. The file format the table data is stored in.',
        default: undefined,
      }),
    ),
    storageUri: t.Optional(
      t.String({
        description:
          'Required. The fully qualified location prefix of the external folder where table data is stored. The \'*\' wildcard character is not allowed. The URI should be in the format "gs://bucket/path_to_table/"',
      }),
    ),
    tableFormat: t.Optional(
      t.UnionEnum(['TABLE_FORMAT_UNSPECIFIED', 'ICEBERG'], {
        description: 'Required. The table format the metadata only snapshots are stored in.',
        default: undefined,
      }),
    ),
  },
  { description: 'Configuration for BigLake managed tables.' },
)

export const BigQueryModelTrainingSchema = t.Object({
  currentIteration: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Deprecated.',
    }),
  ),
  expectedTotalIterations: t.Optional(t.String({ description: 'Deprecated.' })),
})

export const BigtableColumnSchema = t.Object(
  {
    encoding: t.Optional(
      t.String({
        description:
          "Optional. The encoding of the values when the type is not STRING. Acceptable encoding values are: TEXT - indicates values are alphanumeric text strings. BINARY - indicates values are encoded using HBase Bytes.toBytes family of functions. 'encoding' can also be set at the column family level. However, the setting at this level takes precedence if 'encoding' is set at both levels.",
      }),
    ),
    fieldName: t.Optional(
      t.String({
        description:
          'Optional. If the qualifier is not a valid BigQuery field identifier i.e. does not match a-zA-Z*, a valid identifier must be provided as the column field name and is used as field name in queries.',
      }),
    ),
    onlyReadLatest: t.Optional(
      t.Boolean({
        description:
          "Optional. If this is set, only the latest version of value in this column are exposed. 'onlyReadLatest' can also be set at the column family level. However, the setting at this level takes precedence if 'onlyReadLatest' is set at both levels.",
      }),
    ),
    qualifierEncoded: t.Optional(
      t.String({
        format: 'byte',
        description:
          '[Required] Qualifier of the column. Columns in the parent column family that has this exact qualifier are exposed as . field. If the qualifier is valid UTF-8 string, it can be specified in the qualifier_string field. Otherwise, a base-64 encoded value must be set to qualifier_encoded. The column field name is the same as the column qualifier. However, if the qualifier is not a valid BigQuery field identifier i.e. does not match a-zA-Z*, a valid identifier must be provided as field_name.',
      }),
    ),
    qualifierString: t.Optional(t.String({ description: 'Qualifier string.' })),
    type: t.Optional(
      t.String({
        description:
          "Optional. The type to convert the value in cells of this column. The values are expected to be encoded using HBase Bytes.toBytes function when using the BINARY encoding value. Following BigQuery types are allowed (case-sensitive): * BYTES * STRING * INTEGER * FLOAT * BOOLEAN * JSON Default type is BYTES. 'type' can also be set at the column family level. However, the setting at this level takes precedence if 'type' is set at both levels.",
      }),
    ),
  },
  { description: 'Information related to a Bigtable column.' },
)

export const BigtableColumnFamilySchema = t.Object(
  {
    columns: t.Optional(
      t.Array(BigtableColumnSchema, {
        description:
          'Optional. Lists of columns that should be exposed as individual fields as opposed to a list of (column name, value) pairs. All columns whose qualifier matches a qualifier in this list can be accessed as .. Other columns can be accessed as a list through .Column field.',
      }),
    ),
    encoding: t.Optional(
      t.String({
        description:
          "Optional. The encoding of the values when the type is not STRING. Acceptable encoding values are: TEXT - indicates values are alphanumeric text strings. BINARY - indicates values are encoded using HBase Bytes.toBytes family of functions. This can be overridden for a specific column by listing that column in 'columns' and specifying an encoding for it.",
      }),
    ),
    familyId: t.Optional(t.String({ description: 'Identifier of the column family.' })),
    onlyReadLatest: t.Optional(
      t.Boolean({
        description:
          "Optional. If this is set only the latest version of value are exposed for all columns in this column family. This can be overridden for a specific column by listing that column in 'columns' and specifying a different setting for that column.",
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          "Optional. The type to convert the value in cells of this column family. The values are expected to be encoded using HBase Bytes.toBytes function when using the BINARY encoding value. Following BigQuery types are allowed (case-sensitive): * BYTES * STRING * INTEGER * FLOAT * BOOLEAN * JSON Default type is BYTES. This can be overridden for a specific column by listing that column in 'columns' and specifying a type for it.",
      }),
    ),
  },
  { description: 'Information related to a Bigtable column family.' },
)

export const BigtableOptionsSchema = t.Object(
  {
    columnFamilies: t.Optional(
      t.Array(BigtableColumnFamilySchema, {
        description:
          "Optional. List of column families to expose in the table schema along with their types. This list restricts the column families that can be referenced in queries and specifies their value types. You can use this list to do type conversions - see the 'type' field for more details. If you leave this list empty, all column families are present in the table schema and their values are read as BYTES. During a query only the column families referenced in that query are read from Bigtable.",
      }),
    ),
    ignoreUnspecifiedColumnFamilies: t.Optional(
      t.Boolean({
        description:
          'Optional. If field is true, then the column families that are not specified in columnFamilies list are not exposed in the table schema. Otherwise, they are read with BYTES type values. The default value is false.',
      }),
    ),
    outputColumnFamiliesAsJson: t.Optional(
      t.Boolean({
        description:
          'Optional. If field is true, then each column family will be read as a single JSON column. Otherwise they are read as a repeated cell structure containing timestamp/value tuples. The default value is false.',
      }),
    ),
    readRowkeyAsString: t.Optional(
      t.Boolean({
        description:
          'Optional. If field is true, then the rowkey column families will be read and converted to string. Otherwise they are read with BYTES type values and users need to manually cast them with CAST if necessary. The default value is false.',
      }),
    ),
  },
  { description: 'Options specific to Google Cloud Bigtable data sources.' },
)

export const BinaryConfusionMatrixSchema = t.Object(
  {
    accuracy: t.Optional(
      t.Number({
        format: 'double',
        description: 'The fraction of predictions given the correct label.',
      }),
    ),
    f1Score: t.Optional(
      t.Number({
        format: 'double',
        description: 'The equally weighted average of recall and precision.',
      }),
    ),
    falseNegatives: t.Optional(
      t.String({ description: 'Number of false samples predicted as false.' }),
    ),
    falsePositives: t.Optional(
      t.String({ description: 'Number of false samples predicted as true.' }),
    ),
    positiveClassThreshold: t.Optional(
      t.Number({
        format: 'double',
        description: 'Threshold value used when computing each of the following metric.',
      }),
    ),
    precision: t.Optional(
      t.Number({
        format: 'double',
        description: 'The fraction of actual positive predictions that had positive actual labels.',
      }),
    ),
    recall: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The fraction of actual positive labels that were given a positive prediction.',
      }),
    ),
    trueNegatives: t.Optional(
      t.String({ description: 'Number of true samples predicted as false.' }),
    ),
    truePositives: t.Optional(
      t.String({ description: 'Number of true samples predicted as true.' }),
    ),
  },
  { description: 'Confusion matrix for binary classification models.' },
)

export const BinaryClassificationMetricsSchema = t.Object(
  {
    aggregateClassificationMetrics: t.Optional(AggregateClassificationMetricsSchema),
    binaryConfusionMatrixList: t.Optional(
      t.Array(BinaryConfusionMatrixSchema, {
        description: 'Binary confusion matrix at multiple thresholds.',
      }),
    ),
    negativeLabel: t.Optional(t.String({ description: 'Label representing the negative class.' })),
    positiveLabel: t.Optional(t.String({ description: 'Label representing the positive class.' })),
  },
  { description: 'Evaluation metrics for binary classification/classifier models.' },
)

export const ExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const BindingSchema = t.Object(
  {
    condition: t.Optional(ExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const BqmlIterationResultSchema = t.Object({
  durationMs: t.Optional(t.String({ description: 'Deprecated.' })),
  evalLoss: t.Optional(t.Number({ format: 'double', description: 'Deprecated.' })),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Deprecated.',
    }),
  ),
  learnRate: t.Optional(t.Number({ format: 'double', description: 'Deprecated.' })),
  trainingLoss: t.Optional(t.Number({ format: 'double', description: 'Deprecated.' })),
})

export const BqmlTrainingRunSchema = t.Object({
  iterationResults: t.Optional(t.Array(BqmlIterationResultSchema, { description: 'Deprecated.' })),
  startTime: t.Optional(t.Date({ description: 'Deprecated.' })),
  state: t.Optional(t.String({ description: 'Deprecated.' })),
  trainingOptions: t.Optional(
    t.Object(
      {
        earlyStop: t.Optional(t.Boolean()),
        l1Reg: t.Optional(t.Number({ format: 'double' })),
        l2Reg: t.Optional(t.Number({ format: 'double' })),
        learnRate: t.Optional(t.Number({ format: 'double' })),
        learnRateStrategy: t.Optional(t.String()),
        lineSearchInitLearnRate: t.Optional(t.Number({ format: 'double' })),
        maxIteration: t.Optional(t.String()),
        minRelProgress: t.Optional(t.Number({ format: 'double' })),
        warmStart: t.Optional(t.Boolean()),
      },
      { description: 'Deprecated.' },
    ),
  ),
})

export const CategoryCountSchema = t.Object(
  {
    category: t.Optional(t.String({ description: 'The name of category.' })),
    count: t.Optional(
      t.String({
        description: 'The count of training samples matching the category within the cluster.',
      }),
    ),
  },
  { description: 'Represents the count of a single category within the cluster.' },
)

export const CategoricalValueSchema = t.Object(
  {
    categoryCounts: t.Optional(
      t.Array(CategoryCountSchema, {
        description:
          'Counts of all categories for the categorical feature. If there are more than ten categories, we return top ten (by count) and return one more CategoryCount with category "_OTHER_" and count as aggregate counts of remaining categories.',
      }),
    ),
  },
  { description: 'Representative value of a categorical feature.' },
)

export const TableReferenceSchema = t.Object({
  datasetId: t.Optional(
    t.String({ description: 'Required. The ID of the dataset containing this table.' }),
  ),
  projectId: t.Optional(
    t.String({ description: 'Required. The ID of the project containing this table.' }),
  ),
  tableId: t.Optional(
    t.String({
      description:
        'Required. The ID of the table. The ID can contain Unicode characters in category L (letter), M (mark), N (number), Pc (connector, including underscore), Pd (dash), and Zs (space). For more information, see [General Category](https://wikipedia.org/wiki/Unicode_character_property#General_Category). The maximum length is 1,024 characters. Certain operations allow suffixing of the table ID with a partition decorator, such as `sample_table$20190123`.',
    }),
  ),
})

export const CloneDefinitionSchema = t.Object(
  {
    baseTableReference: t.Optional(TableReferenceSchema),
    cloneTime: t.Optional(
      t.Date({
        description:
          'Required. The time at which the base table was cloned. This value is reported in the JSON response using RFC3339 format.',
      }),
    ),
  },
  { description: 'Information about base table and clone time of a table clone.' },
)

export const FeatureValueSchema = t.Object(
  {
    categoricalValue: t.Optional(CategoricalValueSchema),
    featureColumn: t.Optional(t.String({ description: 'The feature column name.' })),
    numericalValue: t.Optional(
      t.Number({
        format: 'double',
        description: 'The numerical feature value. This is the centroid value for this feature.',
      }),
    ),
  },
  { description: 'Representative value of a single feature within the cluster.' },
)

export const ClusterSchema = t.Object(
  {
    centroidId: t.Optional(t.String({ description: 'Centroid id.' })),
    count: t.Optional(
      t.String({ description: 'Count of training data rows that were assigned to this cluster.' }),
    ),
    featureValues: t.Optional(
      t.Array(FeatureValueSchema, {
        description: 'Values of highly variant features for this cluster.',
      }),
    ),
  },
  { description: 'Message containing the information about one cluster.' },
)

export const ClusterInfoSchema = t.Object(
  {
    centroidId: t.Optional(t.String({ description: 'Centroid id.' })),
    clusterRadius: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Cluster radius, the average distance from centroid to each point assigned to the cluster.',
      }),
    ),
    clusterSize: t.Optional(
      t.String({
        description: 'Cluster size, the total number of points assigned to the cluster.',
      }),
    ),
  },
  { description: 'Information about a single cluster for clustering model.' },
)

export const ClusteringSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(t.String(), {
        description:
          'One or more fields on which data should be clustered. Only top-level, non-repeated, simple-type fields are supported. The ordering of the clustering fields should be prioritized from most to least important for filtering purposes. Additional information on limitations can be found here: https://cloud.google.com/bigquery/docs/creating-clustered-tables#limitations',
      }),
    ),
  },
  { description: 'Configures table clustering.' },
)

export const ClusteringMetricsSchema = t.Object(
  {
    clusters: t.Optional(t.Array(ClusterSchema, { description: 'Information for all clusters.' })),
    daviesBouldinIndex: t.Optional(
      t.Number({ format: 'double', description: 'Davies-Bouldin index.' }),
    ),
    meanSquaredDistance: t.Optional(
      t.Number({
        format: 'double',
        description: 'Mean of squared distances between each sample to its cluster centroid.',
      }),
    ),
  },
  { description: 'Evaluation metrics for clustering models.' },
)

export const EntrySchema = t.Object(
  {
    itemCount: t.Optional(
      t.String({ description: 'Number of items being predicted as this label.' }),
    ),
    predictedLabel: t.Optional(
      t.String({
        description:
          'The predicted label. For confidence_threshold > 0, we will also add an entry indicating the number of items under the confidence threshold.',
      }),
    ),
  },
  { description: 'A single entry in the confusion matrix.' },
)

export const RowSchema = t.Object(
  {
    actualLabel: t.Optional(t.String({ description: 'The original label of this row.' })),
    entries: t.Optional(
      t.Array(EntrySchema, { description: 'Info describing predicted label distribution.' }),
    ),
  },
  { description: 'A single row in the confusion matrix.' },
)

export const ConfusionMatrixSchema = t.Object(
  {
    confidenceThreshold: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Confidence threshold used when computing the entries of the confusion matrix.',
      }),
    ),
    rows: t.Optional(t.Array(RowSchema, { description: 'One row per actual label.' })),
  },
  { description: 'Confusion matrix for multi-class classification models.' },
)

export const ConnectionPropertySchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'The key of the property to set.' })),
    value: t.Optional(t.String({ description: 'The value of the property to set.' })),
  },
  {
    description:
      'A connection-level property to customize query behavior. Under JDBC, these correspond directly to connection properties passed to the DriverManager. Under ODBC, these correspond to properties in the connection string. Currently supported connection properties: * **dataset_project_id**: represents the default project for datasets that are used in the query. Setting the system variable `@@dataset_project_id` achieves the same behavior. For more information about system variables, see: https://cloud.google.com/bigquery/docs/reference/system-variables * **time_zone**: represents the default timezone used to run the query. * **session_id**: associates the query with a given session. * **query_label**: associates the query with a given job label. If set, all subsequent queries in a script or session will have this label. For the format in which a you can specify a query label, see labels in the JobConfiguration resource type: https://cloud.google.com/bigquery/docs/reference/rest/v2/Job#jobconfiguration Additional properties are allowed, but ignored. Specifying multiple connection properties with the same key returns an error.',
  },
)

export const CsvOptionsSchema = t.Object(
  {
    allowJaggedRows: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates if BigQuery should accept rows that are missing trailing optional columns. If true, BigQuery treats missing trailing columns as null values. If false, records with missing trailing columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false.',
      }),
    ),
    allowQuotedNewlines: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates if BigQuery should allow quoted data sections that contain newline characters in a CSV file. The default value is false.',
      }),
    ),
    encoding: t.Optional(
      t.String({
        description:
          'Optional. The character encoding of the data. The supported values are UTF-8, ISO-8859-1, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8. BigQuery decodes the data after the raw, binary data has been split using the values of the quote and fieldDelimiter properties.',
      }),
    ),
    fieldDelimiter: t.Optional(
      t.String({
        description:
          'Optional. The separator character for fields in a CSV file. The separator is interpreted as a single byte. For files encoded in ISO-8859-1, any single character can be used as a separator. For files encoded in UTF-8, characters represented in decimal range 1-127 (U+0001-U+007F) can be used without any modification. UTF-8 characters encoded with multiple bytes (i.e. U+0080 and above) will have only the first byte used for separating fields. The remaining bytes will be treated as a part of the field. BigQuery also supports the escape sequence "\\t" (U+0009) to specify a tab separator. The default value is comma (",", U+002C).',
      }),
    ),
    nullMarker: t.Optional(
      t.String({
        description:
          '[Optional] A custom string that will represent a NULL value in CSV import data.',
      }),
    ),
    preserveAsciiControlCharacters: t.Optional(
      t.Boolean({
        description:
          "Optional. Indicates if the embedded ASCII control characters (the first 32 characters in the ASCII-table, from '\\x00' to '\\x1F') are preserved.",
      }),
    ),
    quote: t.Optional(
      t.String({
        pattern: '.?',
        description:
          'Optional. The value that is used to quote data sections in a CSV file. BigQuery converts the string to ISO-8859-1 encoding, and then uses the first byte of the encoded string to split the data in its raw, binary state. The default value is a double-quote ("). If your data does not contain quoted sections, set the property value to an empty string. If your data contains quoted newline characters, you must also set the allowQuotedNewlines property to true. To include the specific quote character within a quoted value, precede it with an additional matching quote character. For example, if you want to escape the default character \' " \', use \' "" \'.',
        default: '"',
      }),
    ),
    skipLeadingRows: t.Optional(
      t.String({
        description:
          'Optional. The number of rows at the top of a CSV file that BigQuery will skip when reading the data. The default value is 0. This property is useful if you have header rows in the file that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
      }),
    ),
  },
  { description: 'Information related to a CSV data source.' },
)

export const DataFormatOptionsSchema = t.Object(
  {
    useInt64Timestamp: t.Optional(
      t.Boolean({ description: 'Optional. Output timestamp as usec int64. Default is false.' }),
    ),
  },
  { description: 'Options for data format adjustments.' },
)

export const DataMaskingStatisticsSchema = t.Object(
  {
    dataMaskingApplied: t.Optional(
      t.Boolean({ description: 'Whether any accessed data was protected by the data masking.' }),
    ),
  },
  { description: 'Statistics for data-masking.' },
)

export const DataSplitResultSchema = t.Object(
  {
    evaluationTable: t.Optional(TableReferenceSchema),
    testTable: t.Optional(TableReferenceSchema),
    trainingTable: t.Optional(TableReferenceSchema),
  },
  {
    description:
      'Data split result. This contains references to the training and evaluation data tables that were used to train the model.',
  },
)

export const DatasetReferenceSchema = t.Object({
  datasetId: t.Optional(
    t.String({
      description:
        'Required. A unique ID for this dataset, without the project name. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 1,024 characters.',
    }),
  ),
  projectId: t.Optional(
    t.String({ description: 'Optional. The ID of the project containing this dataset.' }),
  ),
})

export const DatasetAccessEntrySchema = t.Object(
  {
    dataset: t.Optional(DatasetReferenceSchema),
    targetTypes: t.Optional(
      t.Array(
        t.UnionEnum(['TARGET_TYPE_UNSPECIFIED', 'VIEWS', 'ROUTINES'], { default: undefined }),
        {
          description:
            'Which resources in the dataset this entry applies to. Currently, only views are supported, but additional target types may be added in the future.',
        },
      ),
    ),
  },
  {
    description:
      'Grants all resources of particular types in a particular dataset read access to the current dataset. Similar to how individually authorized views work, updates to any resource granted through its dataset (including creation of new resources) requires read permission to referenced resources, plus write permission to the authorizing dataset.',
  },
)

export const RoutineReferenceSchema = t.Object(
  {
    datasetId: t.Optional(
      t.String({ description: 'Required. The ID of the dataset containing this routine.' }),
    ),
    projectId: t.Optional(
      t.String({ description: 'Required. The ID of the project containing this routine.' }),
    ),
    routineId: t.Optional(
      t.String({
        description:
          'Required. The ID of the routine. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 256 characters.',
      }),
    ),
  },
  { description: 'Id path of a routine.' },
)

export const EncryptionConfigurationSchema = t.Object({
  kmsKeyName: t.Optional(
    t.String({
      description:
        'Optional. Describes the Cloud KMS encryption key that will be used to protect destination BigQuery table. The BigQuery Service Account associated with your project requires access to this encryption key.',
    }),
  ),
})

export const ExternalDatasetReferenceSchema = t.Object(
  {
    connection: t.Optional(
      t.String({
        description:
          'Required. The connection id that is used to access the external_source. Format: projects/{project_id}/locations/{location_id}/connections/{connection_id}',
      }),
    ),
    externalSource: t.Optional(
      t.String({ description: 'Required. External source that backs this dataset.' }),
    ),
  },
  { description: 'Configures the access a dataset defined in an external metadata storage.' },
)

export const LinkedDatasetSourceSchema = t.Object(
  { sourceDataset: t.Optional(DatasetReferenceSchema) },
  { description: 'A dataset source type which refers to another BigQuery dataset.' },
)

export const DatasetSchema = t.Object({
  access: t.Optional(
    t.Array(
      t.Object(
        {
          dataset: t.Optional(DatasetAccessEntrySchema),
          domain: t.Optional(
            t.String({
              description:
                '[Pick one] A domain to grant access to. Any users signed in with the domain specified will be granted the specified access. Example: "example.com". Maps to IAM policy member "domain:DOMAIN".',
            }),
          ),
          groupByEmail: t.Optional(
            t.String({
              description:
                '[Pick one] An email address of a Google Group to grant access to. Maps to IAM policy member "group:GROUP".',
            }),
          ),
          iamMember: t.Optional(
            t.String({
              description:
                "[Pick one] Some other type of member that appears in the IAM Policy but isn't a user, group, domain, or special group.",
            }),
          ),
          role: t.Optional(
            t.String({
              description:
                'An IAM role ID that should be granted to the user, group, or domain specified in this access entry. The following legacy mappings will be applied: OWNER <=> roles/bigquery.dataOwner WRITER <=> roles/bigquery.dataEditor READER <=> roles/bigquery.dataViewer This field will accept any of the above formats, but will return only the legacy format. For example, if you set this field to "roles/bigquery.dataOwner", it will be returned back as "OWNER".',
            }),
          ),
          routine: t.Optional(RoutineReferenceSchema),
          specialGroup: t.Optional(
            t.String({
              description:
                '[Pick one] A special group to grant access to. Possible values include: projectOwners: Owners of the enclosing project. projectReaders: Readers of the enclosing project. projectWriters: Writers of the enclosing project. allAuthenticatedUsers: All authenticated BigQuery users. Maps to similarly-named IAM members.',
            }),
          ),
          userByEmail: t.Optional(
            t.String({
              description:
                '[Pick one] An email address of a user to grant access to. For example: fred@example.com. Maps to IAM policy member "user:EMAIL" or "serviceAccount:EMAIL".',
            }),
          ),
          view: t.Optional(TableReferenceSchema),
        },
        { description: 'An object that defines dataset access for an entity.' },
      ),
      {
        description:
          'Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER;',
      },
    ),
  ),
  creationTime: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The time when this dataset was created, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  datasetReference: t.Optional(DatasetReferenceSchema),
  defaultCollation: t.Optional(
    t.String({
      description:
        "Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
    }),
  ),
  defaultEncryptionConfiguration: t.Optional(EncryptionConfigurationSchema),
  defaultPartitionExpirationMs: t.Optional(
    t.String({
      description:
        'This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.',
    }),
  ),
  defaultRoundingMode: t.Optional(
    t.UnionEnum(['ROUNDING_MODE_UNSPECIFIED', 'ROUND_HALF_AWAY_FROM_ZERO', 'ROUND_HALF_EVEN'], {
      description:
        "Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.",
      default: undefined,
    }),
  ),
  defaultTableExpirationMs: t.Optional(
    t.String({
      description:
        "Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.",
    }),
  ),
  description: t.Optional(
    t.String({ description: 'Optional. A user-friendly description of the dataset.' }),
  ),
  etag: t.ReadonlyOptional(
    t.String({ description: 'Output only. A hash of the resource.', readOnly: true }),
  ),
  externalDatasetReference: t.Optional(ExternalDatasetReferenceSchema),
  friendlyName: t.Optional(
    t.String({ description: 'Optional. A descriptive name for the dataset.' }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.',
      readOnly: true,
    }),
  ),
  isCaseInsensitive: t.Optional(
    t.Boolean({
      description:
        'Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.',
    }),
  ),
  kind: t.ReadonlyOptional(
    t.String({
      description: 'Output only. The resource type.',
      default: 'bigquery#dataset',
      readOnly: true,
    }),
  ),
  labels: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See Creating and Updating Dataset Labels for more information.',
    }),
  ),
  lastModifiedTime: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The date when this dataset was last modified, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  linkedDatasetSource: t.Optional(LinkedDatasetSourceSchema),
  location: t.Optional(
    t.String({
      description:
        'The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
    }),
  ),
  maxTimeTravelHours: t.Optional(
    t.String({
      description:
        'Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.',
    }),
  ),
  satisfiesPzi: t.ReadonlyOptional(
    t.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
  ),
  satisfiesPzs: t.ReadonlyOptional(
    t.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
  ),
  selfLink: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.',
      readOnly: true,
    }),
  ),
  storageBillingModel: t.Optional(
    t.UnionEnum(['STORAGE_BILLING_MODEL_UNSPECIFIED', 'LOGICAL', 'PHYSICAL'], {
      description: 'Optional. Updates storage_billing_model for the dataset.',
      default: undefined,
    }),
  ),
  tags: t.ReadonlyOptional(
    t.Array(
      t.Object(
        {
          tagKey: t.Optional(
            t.String({
              description:
                'Required. The namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is org id.',
            }),
          ),
          tagValue: t.Optional(
            t.String({
              description: 'Required. The friendly short name of the tag value, e.g. "production".',
            }),
          ),
        },
        {
          description:
            'A global tag managed by Resource Manager. https://cloud.google.com/iam/docs/tags-access-control#definitions',
        },
      ),
      { description: 'Output only. Tags for the Dataset.', readOnly: true },
    ),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog. -- *BIGLAKE_METASTORE - dataset that references a database created in BigLakeMetastore service. --',
      readOnly: true,
    }),
  ),
})

export const DatasetListSchema = t.Object(
  {
    datasets: t.Optional(
      t.Array(
        t.Object(
          {
            datasetReference: t.Optional(DatasetReferenceSchema),
            friendlyName: t.Optional(
              t.String({
                description:
                  'An alternate name for the dataset. The friendly name is purely decorative in nature.',
              }),
            ),
            id: t.Optional(
              t.String({ description: 'The fully-qualified, unique, opaque ID of the dataset.' }),
            ),
            kind: t.Optional(
              t.String({
                description:
                  'The resource type. This property always returns the value "bigquery#dataset"',
              }),
            ),
            labels: t.Optional(
              t.Record(t.String(), t.String(), {
                description:
                  'The labels associated with this dataset. You can use these to organize and group your datasets.',
              }),
            ),
            location: t.Optional(
              t.String({ description: 'The geographic location where the dataset resides.' }),
            ),
          },
          {
            description:
              'A dataset resource with only a subset of fields, to be returned in a list of datasets.',
          },
        ),
        {
          description:
            'An array of the dataset resources in the project. Each resource contains basic information. For full information about a particular dataset resource, use the Datasets: get method. This property is omitted when there are no datasets in the project.',
        },
      ),
    ),
    etag: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A hash value of the results page. You can use this property to determine if the page has changed since the last request.',
        readOnly: true,
      }),
    ),
    kind: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource type. This property always returns the value "bigquery#datasetList"',
        default: 'bigquery#datasetList',
        readOnly: true,
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be used to request the next results page. This property is omitted on the final results page.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of skipped locations that were unreachable. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations. Example: "europe-west5"',
      }),
    ),
  },
  { description: 'Response format for a page of results when listing datasets.' },
)

export const DestinationTablePropertiesSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. The description for the destination table. This will only be used if the destination table is newly created. If the table already exists and a value different than the current description is provided, the job will fail.',
      }),
    ),
    expirationTime: t.Optional(t.Date({ description: 'Internal use only.' })),
    friendlyName: t.Optional(
      t.String({
        description:
          'Optional. Friendly name for the destination table. If the table already exists, it should be same as the existing friendly name.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The labels associated with this table. You can use these to organize and group your tables. This will only be used if the destination table is newly created. If the table already exists and labels are different than the current labels are provided, the job will fail.',
      }),
    ),
  },
  { description: 'Properties for the destination table.' },
)

export const DimensionalityReductionMetricsSchema = t.Object(
  {
    totalExplainedVarianceRatio: t.Optional(
      t.Number({
        format: 'double',
        description: 'Total percentage of variance explained by the selected principal components.',
      }),
    ),
  },
  { description: 'Model evaluation metrics for dimensionality reduction models.' },
)

export const DmlStatisticsSchema = t.Object(
  {
    deletedRowCount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Number of deleted Rows. populated by DML DELETE, MERGE and TRUNCATE statements.',
        readOnly: true,
      }),
    ),
    insertedRowCount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Number of inserted Rows. Populated by DML INSERT and MERGE statements',
        readOnly: true,
      }),
    ),
    updatedRowCount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Number of updated Rows. Populated by DML UPDATE and MERGE statements.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Detailed statistics for DML statements' },
)

export const DoubleCandidatesSchema = t.Object(
  {
    candidates: t.Optional(
      t.Array(t.Number({ format: 'double' }), {
        description: 'Candidates for the double parameter in increasing order.',
      }),
    ),
  },
  { description: 'Discrete candidates of a double hyperparameter.' },
)

export const DoubleRangeSchema = t.Object(
  {
    max: t.Optional(
      t.Number({ format: 'double', description: 'Max value of the double parameter.' }),
    ),
    min: t.Optional(
      t.Number({ format: 'double', description: 'Min value of the double parameter.' }),
    ),
  },
  { description: 'Range of a double hyperparameter.' },
)

export const DoubleHparamSearchSpaceSchema = t.Object(
  { candidates: t.Optional(DoubleCandidatesSchema), range: t.Optional(DoubleRangeSchema) },
  { description: 'Search space for a double hyperparameter.' },
)

export const ErrorProtoSchema = t.Object(
  {
    debugInfo: t.Optional(
      t.String({
        description:
          'Debugging information. This property is internal to Google and should not be used.',
      }),
    ),
    location: t.Optional(
      t.String({ description: 'Specifies where the error occurred, if present.' }),
    ),
    message: t.Optional(t.String({ description: 'A human-readable description of the error.' })),
    reason: t.Optional(t.String({ description: 'A short error code that summarizes the error.' })),
  },
  { description: 'Error details.' },
)

export const MultiClassClassificationMetricsSchema = t.Object(
  {
    aggregateClassificationMetrics: t.Optional(AggregateClassificationMetricsSchema),
    confusionMatrixList: t.Optional(
      t.Array(ConfusionMatrixSchema, { description: 'Confusion matrix at different thresholds.' }),
    ),
  },
  { description: 'Evaluation metrics for multi-class classification/classifier models.' },
)

export const RankingMetricsSchema = t.Object(
  {
    averageRank: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Determines the goodness of a ranking by computing the percentile rank from the predicted confidence and dividing it by the original rank.',
      }),
    ),
    meanAveragePrecision: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Calculates a precision per user for all the items by ranking them and then averages all the precisions across all the users.',
      }),
    ),
    meanSquaredError: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Similar to the mean squared error computed in regression and explicit recommendation models except instead of computing the rating directly, the output from evaluate is computed against a preference which is 1 or 0 depending on if the rating exists or not.',
      }),
    ),
    normalizedDiscountedCumulativeGain: t.Optional(
      t.Number({
        format: 'double',
        description:
          'A metric to determine the goodness of a ranking calculated from the predicted confidence by comparing it to an ideal rank measured by the original ratings.',
      }),
    ),
  },
  {
    description:
      'Evaluation metrics used by weighted-ALS models specified by feedback_type=implicit.',
  },
)

export const RegressionMetricsSchema = t.Object(
  {
    meanAbsoluteError: t.Optional(
      t.Number({ format: 'double', description: 'Mean absolute error.' }),
    ),
    meanSquaredError: t.Optional(
      t.Number({ format: 'double', description: 'Mean squared error.' }),
    ),
    meanSquaredLogError: t.Optional(
      t.Number({ format: 'double', description: 'Mean squared log error.' }),
    ),
    medianAbsoluteError: t.Optional(
      t.Number({ format: 'double', description: 'Median absolute error.' }),
    ),
    rSquared: t.Optional(
      t.Number({
        format: 'double',
        description: 'R^2 score. This corresponds to r2_score in ML.EVALUATE.',
      }),
    ),
  },
  {
    description:
      'Evaluation metrics for regression and explicit feedback type matrix factorization models.',
  },
)

export const EvaluationMetricsSchema = t.Object(
  {
    arimaForecastingMetrics: t.Optional(ArimaForecastingMetricsSchema),
    binaryClassificationMetrics: t.Optional(BinaryClassificationMetricsSchema),
    clusteringMetrics: t.Optional(ClusteringMetricsSchema),
    dimensionalityReductionMetrics: t.Optional(DimensionalityReductionMetricsSchema),
    multiClassClassificationMetrics: t.Optional(MultiClassClassificationMetricsSchema),
    rankingMetrics: t.Optional(RankingMetricsSchema),
    regressionMetrics: t.Optional(RegressionMetricsSchema),
  },
  {
    description:
      'Evaluation metrics of a model. These are either computed on all training data or just the eval data based on whether eval data was used during training. These are not present for imported models.',
  },
)

export const ExplainQueryStepSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'Machine-readable operation type.' })),
    substeps: t.Optional(
      t.Array(t.String(), { description: 'Human-readable description of the step(s).' }),
    ),
  },
  { description: 'An operation within a stage.' },
)

export const ExplainQueryStageSchema = t.Object(
  {
    completedParallelInputs: t.Optional(
      t.String({ description: 'Number of parallel input segments completed.' }),
    ),
    computeMode: t.ReadonlyOptional(
      t.UnionEnum(['COMPUTE_MODE_UNSPECIFIED', 'BIGQUERY', 'BI_ENGINE'], {
        description: 'Output only. Compute mode for this stage.',
        readOnly: true,
        default: undefined,
      }),
    ),
    computeMsAvg: t.Optional(
      t.String({ description: 'Milliseconds the average shard spent on CPU-bound tasks.' }),
    ),
    computeMsMax: t.Optional(
      t.String({ description: 'Milliseconds the slowest shard spent on CPU-bound tasks.' }),
    ),
    computeRatioAvg: t.Optional(
      t.Number({
        format: 'double',
        description: 'Relative amount of time the average shard spent on CPU-bound tasks.',
      }),
    ),
    computeRatioMax: t.Optional(
      t.Number({
        format: 'double',
        description: 'Relative amount of time the slowest shard spent on CPU-bound tasks.',
      }),
    ),
    endMs: t.Optional(
      t.String({ description: 'Stage end time represented as milliseconds since the epoch.' }),
    ),
    id: t.Optional(t.String({ description: 'Unique ID for the stage within the plan.' })),
    inputStages: t.Optional(
      t.Array(t.String(), { description: 'IDs for stages that are inputs to this stage.' }),
    ),
    name: t.Optional(t.String({ description: 'Human-readable name for the stage.' })),
    parallelInputs: t.Optional(
      t.String({ description: 'Number of parallel input segments to be processed' }),
    ),
    readMsAvg: t.Optional(
      t.String({ description: 'Milliseconds the average shard spent reading input.' }),
    ),
    readMsMax: t.Optional(
      t.String({ description: 'Milliseconds the slowest shard spent reading input.' }),
    ),
    readRatioAvg: t.Optional(
      t.Number({
        format: 'double',
        description: 'Relative amount of time the average shard spent reading input.',
      }),
    ),
    readRatioMax: t.Optional(
      t.Number({
        format: 'double',
        description: 'Relative amount of time the slowest shard spent reading input.',
      }),
    ),
    recordsRead: t.Optional(t.String({ description: 'Number of records read into the stage.' })),
    recordsWritten: t.Optional(
      t.String({ description: 'Number of records written by the stage.' }),
    ),
    shuffleOutputBytes: t.Optional(
      t.String({ description: 'Total number of bytes written to shuffle.' }),
    ),
    shuffleOutputBytesSpilled: t.Optional(
      t.String({ description: 'Total number of bytes written to shuffle and spilled to disk.' }),
    ),
    slotMs: t.Optional(t.String({ description: 'Slot-milliseconds used by the stage.' })),
    startMs: t.Optional(
      t.String({ description: 'Stage start time represented as milliseconds since the epoch.' }),
    ),
    status: t.Optional(t.String({ description: 'Current status for this stage.' })),
    steps: t.Optional(
      t.Array(ExplainQueryStepSchema, {
        description:
          'List of operations within the stage in dependency order (approximately chronological).',
      }),
    ),
    waitMsAvg: t.Optional(
      t.String({ description: 'Milliseconds the average shard spent waiting to be scheduled.' }),
    ),
    waitMsMax: t.Optional(
      t.String({ description: 'Milliseconds the slowest shard spent waiting to be scheduled.' }),
    ),
    waitRatioAvg: t.Optional(
      t.Number({
        format: 'double',
        description: 'Relative amount of time the average shard spent waiting to be scheduled.',
      }),
    ),
    waitRatioMax: t.Optional(
      t.Number({
        format: 'double',
        description: 'Relative amount of time the slowest shard spent waiting to be scheduled.',
      }),
    ),
    writeMsAvg: t.Optional(
      t.String({ description: 'Milliseconds the average shard spent on writing output.' }),
    ),
    writeMsMax: t.Optional(
      t.String({ description: 'Milliseconds the slowest shard spent on writing output.' }),
    ),
    writeRatioAvg: t.Optional(
      t.Number({
        format: 'double',
        description: 'Relative amount of time the average shard spent on writing output.',
      }),
    ),
    writeRatioMax: t.Optional(
      t.Number({
        format: 'double',
        description: 'Relative amount of time the slowest shard spent on writing output.',
      }),
    ),
  },
  { description: 'A single stage of query execution.' },
)

export const ExplanationSchema = t.Object(
  {
    attribution: t.Optional(t.Number({ format: 'double', description: 'Attribution of feature.' })),
    featureName: t.Optional(
      t.String({
        description:
          'The full feature name. For non-numerical features, will be formatted like `.`. Overall size of feature name will always be truncated to first 120 characters.',
      }),
    ),
  },
  { description: 'Explanation for a single feature.' },
)

export const ExportDataStatisticsSchema = t.Object(
  {
    fileCount: t.Optional(
      t.String({
        description: 'Number of destination files generated in case of EXPORT DATA statement only.',
      }),
    ),
    rowCount: t.Optional(
      t.String({
        description:
          '[Alpha] Number of destination rows generated in case of EXPORT DATA statement only.',
      }),
    ),
  },
  {
    description:
      'Statistics for the EXPORT DATA statement as part of Query Job. EXTRACT JOB statistics are populated in JobStatistics4.',
  },
)

export const GoogleSheetsOptionsSchema = t.Object(
  {
    range: t.Optional(
      t.String({
        description:
          'Optional. Range of a sheet to query from. Only used when non-empty. Typical format: sheet_name!top_left_cell_id:bottom_right_cell_id For example: sheet1!A1:B20',
      }),
    ),
    skipLeadingRows: t.Optional(
      t.String({
        description:
          'Optional. The number of rows at the top of a sheet that BigQuery will skip when reading the data. The default value is 0. This property is useful if you have header rows that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
      }),
    ),
  },
  { description: 'Options specific to Google Sheets data sources.' },
)

export const HivePartitioningOptionsSchema = t.Object(
  {
    fields: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. For permanent external tables, this field is populated with the hive partition keys in the order they were inferred. The types of the partition keys can be deduced by checking the table schema (which will include the partition keys). Not every API will populate this field in the output. For example, Tables.Get will populate it, but Tables.List will not contain this field.',
        readOnly: true,
      }),
    ),
    mode: t.Optional(
      t.String({
        description:
          'Optional. When set, what mode of hive partitioning to use when reading data. The following modes are supported: * AUTO: automatically infer partition key name(s) and type(s). * STRINGS: automatically infer partition key name(s). All types are strings. * CUSTOM: partition key schema is encoded in the source URI prefix. Not all storage formats support hive partitioning. Requesting hive partitioning on an unsupported format will lead to an error. Currently supported formats are: JSON, CSV, ORC, Avro and Parquet.',
      }),
    ),
    requirePartitionFilter: t.Optional(
      t.Boolean({
        description:
          'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified. Note that this field should only be true when creating a permanent external table or querying a temporary external table. Hive-partitioned loads with require_partition_filter explicitly set to true will fail.',
        default: false,
      }),
    ),
    sourceUriPrefix: t.Optional(
      t.String({
        description:
          'Optional. When hive partition detection is requested, a common prefix for all source uris must be required. The prefix must end immediately before the partition key encoding begins. For example, consider files following this data layout: gs://bucket/path_to_table/dt=2019-06-01/country=USA/id=7/file.avro gs://bucket/path_to_table/dt=2019-05-31/country=CA/id=3/file.avro When hive partitioning is requested with either AUTO or STRINGS detection, the common prefix can be either of gs://bucket/path_to_table or gs://bucket/path_to_table/. CUSTOM detection requires encoding the partitioning schema immediately after the common prefix. For CUSTOM, any of * gs://bucket/path_to_table/{dt:DATE}/{country:STRING}/{id:INTEGER} * gs://bucket/path_to_table/{dt:STRING}/{country:STRING}/{id:INTEGER} * gs://bucket/path_to_table/{dt:DATE}/{country:STRING}/{id:STRING} would all be valid source URI prefixes.',
      }),
    ),
  },
  { description: 'Options for configuring hive partitioning detect.' },
)

export const JsonOptionsSchema = t.Object(
  {
    encoding: t.Optional(
      t.String({
        description:
          'Optional. The character encoding of the data. The supported values are UTF-8, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8.',
      }),
    ),
  },
  { description: 'Json Options for load and make external tables.' },
)

export const ParquetOptionsSchema = t.Object(
  {
    enableListInference: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether to use schema inference specifically for Parquet LIST logical type.',
      }),
    ),
    enumAsString: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether to infer Parquet ENUM logical type as STRING instead of BYTES by default.',
      }),
    ),
  },
  { description: 'Parquet Options for load and make external tables.' },
)

export const TableFieldSchemaSchema = t.Recursive((Self) =>
  t.Object(
    {
      categories: t.Optional(
        t.Object(
          { names: t.Optional(t.Array(t.String(), { description: 'Deprecated.' })) },
          { description: 'Deprecated.' },
        ),
      ),
      collation: t.Optional(
        t.String({
          description:
            "Optional. Field collation can be set only when the type of field is STRING. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
        }),
      ),
      defaultValueExpression: t.Optional(
        t.String({
          description:
            'Optional. A SQL expression to specify the [default value] (https://cloud.google.com/bigquery/docs/default-values) for this field.',
        }),
      ),
      description: t.Optional(
        t.String({
          description: 'Optional. The field description. The maximum length is 1,024 characters.',
        }),
      ),
      fields: t.Optional(
        t.Array(Self, {
          description:
            'Optional. Describes the nested schema fields if the type property is set to RECORD.',
        }),
      ),
      maxLength: t.Optional(
        t.String({
          description:
            'Optional. Maximum length of values of this field for STRINGS or BYTES. If max_length is not specified, no maximum length constraint is imposed on this field. If type = "STRING", then max_length represents the maximum UTF-8 length of strings in this field. If type = "BYTES", then max_length represents the maximum number of bytes in this field. It is invalid to set this field if type ≠ "STRING" and ≠ "BYTES".',
        }),
      ),
      mode: t.Optional(
        t.String({
          description:
            'Optional. The field mode. Possible values include NULLABLE, REQUIRED and REPEATED. The default value is NULLABLE.',
        }),
      ),
      name: t.Optional(
        t.String({
          description:
            'Required. The field name. The name must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_), and must start with a letter or underscore. The maximum length is 300 characters.',
        }),
      ),
      policyTags: t.Optional(
        t.Object(
          {
            names: t.Optional(
              t.Array(t.String(), {
                description:
                  'A list of policy tag resource names. For example, "projects/1/locations/eu/taxonomies/2/policyTags/3". At most 1 policy tag is currently allowed.',
              }),
            ),
          },
          {
            description:
              'Optional. The policy tags attached to this field, used for field-level access control. If not set, defaults to empty policy_tags.',
          },
        ),
      ),
      precision: t.Optional(
        t.String({
          description:
            'Optional. Precision (maximum number of total digits in base 10) and scale (maximum number of digits in the fractional part in base 10) constraints for values of this field for NUMERIC or BIGNUMERIC. It is invalid to set precision or scale if type ≠ "NUMERIC" and ≠ "BIGNUMERIC". If precision and scale are not specified, no value range constraint is imposed on this field insofar as values are permitted by the type. Values of this NUMERIC or BIGNUMERIC field must be in this range when: * Precision (P) and scale (S) are specified: [-10P-S + 10-S, 10P-S - 10-S] * Precision (P) is specified but not scale (and thus scale is interpreted to be equal to zero): [-10P + 1, 10P - 1]. Acceptable values for precision and scale if both are specified: * If type = "NUMERIC": 1 ≤ precision - scale ≤ 29 and 0 ≤ scale ≤ 9. * If type = "BIGNUMERIC": 1 ≤ precision - scale ≤ 38 and 0 ≤ scale ≤ 38. Acceptable values for precision if only precision is specified but not scale (and thus scale is interpreted to be equal to zero): * If type = "NUMERIC": 1 ≤ precision ≤ 29. * If type = "BIGNUMERIC": 1 ≤ precision ≤ 38. If scale is specified but not precision, then it is invalid.',
        }),
      ),
      rangeElementType: t.Optional(
        t.Object(
          {
            type: t.Optional(
              t.String({
                description: 'Required. The type of a field element. See TableFieldSchema.type.',
              }),
            ),
          },
          { description: 'Represents the type of a field element.' },
        ),
      ),
      roundingMode: t.Optional(
        t.UnionEnum(['ROUNDING_MODE_UNSPECIFIED', 'ROUND_HALF_AWAY_FROM_ZERO', 'ROUND_HALF_EVEN'], {
          description:
            'Optional. Specifies the rounding mode to be used when storing values of NUMERIC and BIGNUMERIC type.',
          default: undefined,
        }),
      ),
      scale: t.Optional(t.String({ description: 'Optional. See documentation for precision.' })),
      type: t.Optional(
        t.String({
          description:
            'Required. The field data type. Possible values include: * STRING * BYTES * INTEGER (or INT64) * FLOAT (or FLOAT64) * BOOLEAN (or BOOL) * TIMESTAMP * DATE * TIME * DATETIME * GEOGRAPHY * NUMERIC * BIGNUMERIC * JSON * RECORD (or STRUCT) Use of RECORD/STRUCT indicates that the field contains a nested schema.',
        }),
      ),
    },
    { description: 'A field in TableSchema' },
  ),
)

export const TableSchemaSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(TableFieldSchemaSchema, { description: 'Describes the fields in a table.' }),
    ),
  },
  { description: 'Schema of a table' },
)

export const ExternalDataConfigurationSchema = t.Object({
  autodetect: t.Optional(
    t.Boolean({
      description:
        'Try to detect schema and format options automatically. Any option specified explicitly will be honored.',
    }),
  ),
  avroOptions: t.Optional(AvroOptionsSchema),
  bigtableOptions: t.Optional(BigtableOptionsSchema),
  compression: t.Optional(
    t.String({
      description:
        'Optional. The compression type of the data source. Possible values include GZIP and NONE. The default value is NONE. This setting is ignored for Google Cloud Bigtable, Google Cloud Datastore backups, Avro, ORC and Parquet formats. An empty string is an invalid value.',
    }),
  ),
  connectionId: t.Optional(
    t.String({
      description:
        'Optional. The connection specifying the credentials to be used to read external storage, such as Azure Blob, Cloud Storage, or S3. The connection_id can have the form "<project\\_id>.<location\\_id>.<connection\\_id>" or "projects/<project\\_id>/locations/<location\\_id>/connections/<connection\\_id>".',
    }),
  ),
  csvOptions: t.Optional(CsvOptionsSchema),
  decimalTargetTypes: t.Optional(
    t.Array(
      t.UnionEnum(['DECIMAL_TARGET_TYPE_UNSPECIFIED', 'NUMERIC', 'BIGNUMERIC', 'STRING'], {
        default: undefined,
      }),
      {
        description:
          'Defines the list of possible SQL data types to which the source decimal values are converted. This list and the precision and the scale parameters of the decimal field determine the target type. In the order of NUMERIC, BIGNUMERIC, and STRING, a type is picked if it is in the specified list and if it supports the precision and the scale. STRING supports all precision and scale values. If none of the listed types supports the precision and the scale, the type supporting the widest range in the specified list is picked, and if a value exceeds the supported range when reading the data, an error will be thrown. Example: Suppose the value of this field is ["NUMERIC", "BIGNUMERIC"]. If (precision,scale) is: * (38,9) -> NUMERIC; * (39,9) -> BIGNUMERIC (NUMERIC cannot hold 30 integer digits); * (38,10) -> BIGNUMERIC (NUMERIC cannot hold 10 fractional digits); * (76,38) -> BIGNUMERIC; * (77,38) -> BIGNUMERIC (error if value exeeds supported range). This field cannot contain duplicate types. The order of the types in this field is ignored. For example, ["BIGNUMERIC", "NUMERIC"] is the same as ["NUMERIC", "BIGNUMERIC"] and NUMERIC always takes precedence over BIGNUMERIC. Defaults to ["NUMERIC", "STRING"] for ORC and ["NUMERIC"] for the other file formats.',
      },
    ),
  ),
  fileSetSpecType: t.Optional(
    t.UnionEnum(
      ['FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH', 'FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST'],
      {
        description:
          'Optional. Specifies how source URIs are interpreted for constructing the file set to load. By default source URIs are expanded against the underlying storage. Other options include specifying manifest files. Only applicable to object storage systems.',
        default: undefined,
      },
    ),
  ),
  googleSheetsOptions: t.Optional(GoogleSheetsOptionsSchema),
  hivePartitioningOptions: t.Optional(HivePartitioningOptionsSchema),
  ignoreUnknownValues: t.Optional(
    t.Boolean({
      description:
        "Optional. Indicates if BigQuery should allow extra values that are not represented in the table schema. If true, the extra values are ignored. If false, records with extra columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. The sourceFormat property determines what BigQuery treats as an extra value: CSV: Trailing columns JSON: Named values that don't match any column names Google Cloud Bigtable: This setting is ignored. Google Cloud Datastore backups: This setting is ignored. Avro: This setting is ignored. ORC: This setting is ignored. Parquet: This setting is ignored.",
    }),
  ),
  jsonExtension: t.Optional(
    t.UnionEnum(['JSON_EXTENSION_UNSPECIFIED', 'GEOJSON'], {
      description:
        'Optional. Load option to be used together with source_format newline-delimited JSON to indicate that a variant of JSON is being loaded. To load newline-delimited GeoJSON, specify GEOJSON (and source_format must be set to NEWLINE_DELIMITED_JSON).',
      default: undefined,
    }),
  ),
  jsonOptions: t.Optional(JsonOptionsSchema),
  maxBadRecords: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Optional. The maximum number of bad records that BigQuery can ignore when reading data. If the number of bad records exceeds this value, an invalid error is returned in the job result. The default value is 0, which requires that all records are valid. This setting is ignored for Google Cloud Bigtable, Google Cloud Datastore backups, Avro, ORC and Parquet formats.',
    }),
  ),
  metadataCacheMode: t.Optional(
    t.UnionEnum(['METADATA_CACHE_MODE_UNSPECIFIED', 'AUTOMATIC', 'MANUAL'], {
      description:
        'Optional. Metadata Cache Mode for the table. Set this to enable caching of metadata from external data source.',
      default: undefined,
    }),
  ),
  objectMetadata: t.Optional(
    t.UnionEnum(['OBJECT_METADATA_UNSPECIFIED', 'DIRECTORY', 'SIMPLE'], {
      description:
        'Optional. ObjectMetadata is used to create Object Tables. Object Tables contain a listing of objects (with their metadata) found at the source_uris. If ObjectMetadata is set, source_format should be omitted. Currently SIMPLE is the only supported Object Metadata type.',
      default: undefined,
    }),
  ),
  parquetOptions: t.Optional(ParquetOptionsSchema),
  referenceFileSchemaUri: t.Optional(
    t.String({
      description:
        'Optional. When creating an external table, the user can provide a reference file with the table schema. This is enabled for the following formats: AVRO, PARQUET, ORC.',
    }),
  ),
  schema: t.Optional(TableSchemaSchema),
  sourceFormat: t.Optional(
    t.String({
      description:
        '[Required] The data format. For CSV files, specify "CSV". For Google sheets, specify "GOOGLE_SHEETS". For newline-delimited JSON, specify "NEWLINE_DELIMITED_JSON". For Avro files, specify "AVRO". For Google Cloud Datastore backups, specify "DATASTORE_BACKUP". For Apache Iceberg tables, specify "ICEBERG". For ORC files, specify "ORC". For Parquet files, specify "PARQUET". [Beta] For Google Cloud Bigtable, specify "BIGTABLE".',
    }),
  ),
  sourceUris: t.Optional(
    t.Array(t.String(), {
      description:
        "[Required] The fully-qualified URIs that point to your data in Google Cloud. For Google Cloud Storage URIs: Each URI can contain one '*' wildcard character and it must come after the 'bucket' name. Size limits related to load jobs apply to external data sources. For Google Cloud Bigtable URIs: Exactly one URI can be specified and it has be a fully specified and valid HTTPS URL for a Google Cloud Bigtable table. For Google Cloud Datastore backups, exactly one URI can be specified. Also, the '*' wildcard character is not allowed.",
    }),
  ),
})

export const ExternalServiceCostSchema = t.Object(
  {
    bytesBilled: t.Optional(
      t.String({ description: 'External service cost in terms of bigquery bytes billed.' }),
    ),
    bytesProcessed: t.Optional(
      t.String({ description: 'External service cost in terms of bigquery bytes processed.' }),
    ),
    externalService: t.Optional(t.String({ description: 'External service name.' })),
    reservedSlotCount: t.Optional(
      t.String({
        description:
          'Non-preemptable reserved slots used for external job. For example, reserved slots for Cloua AI Platform job are the VM usages converted to BigQuery slot with equivalent mount of price.',
      }),
    ),
    slotMs: t.Optional(
      t.String({ description: 'External service cost in terms of bigquery slot milliseconds.' }),
    ),
  },
  {
    description:
      'The external service cost is a portion of the total cost, these costs are not additive with total_bytes_billed. Moreover, this field only track external service costs that will show up as BigQuery costs (e.g. training BigQuery ML job with google cloud CAIP or Automl Tables services), not other costs which may be accrued by running the query (e.g. reading from Bigtable or Cloud Storage). The external service costs with different billing sku (e.g. CAIP job is charged based on VM usage) are converted to BigQuery billed_bytes and slot_ms with equivalent amount of US dollars. Services may not directly correlate to these metrics, but these are the equivalents for billing purposes. Output only.',
  },
)

export const GetPolicyOptionsSchema = t.Object(
  {
    requestedPolicyVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  { description: 'Encapsulates settings provided to GetIamPolicy.' },
)

export const GetIamPolicyRequestSchema = t.Object(
  { options: t.Optional(GetPolicyOptionsSchema) },
  { description: 'Request message for `GetIamPolicy` method.' },
)

export const JobReferenceSchema = t.Object(
  {
    jobId: t.Optional(
      t.String({
        description:
          'Required. The ID of the job. The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-). The maximum length is 1,024 characters.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. The geographic location of the job. The default value is US. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations',
      }),
    ),
    projectId: t.Optional(
      t.String({ description: 'Required. The ID of the project containing this job.' }),
    ),
  },
  { description: 'A job reference is a fully qualified identifier for referring to a job.' },
)

export const TableCellSchema = t.Object({ v: t.Optional(t.Unknown()) })

export const TableRowSchema = t.Object({
  f: t.Optional(
    t.Array(TableCellSchema, {
      description: 'Represents a single row in the result set, consisting of one or more fields.',
    }),
  ),
})

export const GetQueryResultsResponseSchema = t.Object(
  {
    cacheHit: t.Optional(
      t.Boolean({ description: 'Whether the query result was fetched from the query cache.' }),
    ),
    errors: t.ReadonlyOptional(
      t.Array(ErrorProtoSchema, {
        description:
          'Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).',
        readOnly: true,
      }),
    ),
    etag: t.Optional(t.String({ description: 'A hash of this response.' })),
    jobComplete: t.Optional(
      t.Boolean({
        description:
          'Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.',
      }),
    ),
    jobReference: t.Optional(JobReferenceSchema),
    kind: t.Optional(
      t.String({
        description: 'The resource type of the response.',
        default: 'bigquery#getQueryResultsResponse',
      }),
    ),
    numDmlAffectedRows: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
        readOnly: true,
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'A token used for paging results. When this token is non-empty, it indicates additional results are available.',
      }),
    ),
    rows: t.Optional(
      t.Array(TableRowSchema, {
        description:
          'An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above. Present only when the query completes successfully. The REST-based representation of this data leverages a series of JSON f,v objects for indicating fields and values.',
      }),
    ),
    schema: t.Optional(TableSchemaSchema),
    totalBytesProcessed: t.Optional(
      t.String({ description: 'The total number of bytes processed for this query.' }),
    ),
    totalRows: t.Optional(
      t.String({
        description:
          'The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results. Present only when the query completes successfully.',
      }),
    ),
  },
  { description: 'Response object of GetQueryResults.' },
)

export const GetServiceAccountResponseSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'The service account email address.' })),
    kind: t.Optional(
      t.String({
        description: 'The resource type of the response.',
        default: 'bigquery#getServiceAccountResponse',
      }),
    ),
  },
  { description: 'Response object of GetServiceAccount' },
)

export const GlobalExplanationSchema = t.Object(
  {
    classLabel: t.Optional(
      t.String({
        description:
          'Class label for this set of global explanations. Will be empty/null for binary logistic and linear regression models. Sorted alphabetically in descending order.',
      }),
    ),
    explanations: t.Optional(
      t.Array(ExplanationSchema, {
        description:
          'A list of the top global explanations. Sorted by absolute value of attribution in descending order.',
      }),
    ),
  },
  { description: 'Global explanations containing the top most important features after training.' },
)

export const HighCardinalityJoinSchema = t.Object(
  {
    leftRows: t.ReadonlyOptional(
      t.String({ description: 'Output only. Count of left input rows.', readOnly: true }),
    ),
    outputRows: t.ReadonlyOptional(
      t.String({ description: 'Output only. Count of the output rows.', readOnly: true }),
    ),
    rightRows: t.ReadonlyOptional(
      t.String({ description: 'Output only. Count of right input rows.', readOnly: true }),
    ),
    stepIndex: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The index of the join operator in the ExplainQueryStep lists.',
        readOnly: true,
      }),
    ),
  },
  { description: 'High cardinality join detailed information.' },
)

export const StringHparamSearchSpaceSchema = t.Object(
  {
    candidates: t.Optional(
      t.Array(t.String(), {
        description: 'Canididates for the string or enum parameter in lower case.',
      }),
    ),
  },
  { description: 'Search space for string and enum.' },
)

export const IntCandidatesSchema = t.Object(
  {
    candidates: t.Optional(
      t.Array(t.String(), { description: 'Candidates for the int parameter in increasing order.' }),
    ),
  },
  { description: 'Discrete candidates of an int hyperparameter.' },
)

export const IntRangeSchema = t.Object(
  {
    max: t.Optional(t.String({ description: 'Max value of the int parameter.' })),
    min: t.Optional(t.String({ description: 'Min value of the int parameter.' })),
  },
  { description: 'Range of an int hyperparameter.' },
)

export const IntHparamSearchSpaceSchema = t.Object(
  { candidates: t.Optional(IntCandidatesSchema), range: t.Optional(IntRangeSchema) },
  { description: 'Search space for an int hyperparameter.' },
)

export const IntArraySchema = t.Object(
  { elements: t.Optional(t.Array(t.String(), { description: 'Elements in the int array.' })) },
  { description: 'An array of int.' },
)

export const IntArrayHparamSearchSpaceSchema = t.Object(
  {
    candidates: t.Optional(
      t.Array(IntArraySchema, { description: 'Candidates for the int array parameter.' }),
    ),
  },
  { description: 'Search space for int array.' },
)

export const HparamSearchSpacesSchema = t.Object(
  {
    activationFn: t.Optional(StringHparamSearchSpaceSchema),
    batchSize: t.Optional(IntHparamSearchSpaceSchema),
    boosterType: t.Optional(StringHparamSearchSpaceSchema),
    colsampleBylevel: t.Optional(DoubleHparamSearchSpaceSchema),
    colsampleBynode: t.Optional(DoubleHparamSearchSpaceSchema),
    colsampleBytree: t.Optional(DoubleHparamSearchSpaceSchema),
    dartNormalizeType: t.Optional(StringHparamSearchSpaceSchema),
    dropout: t.Optional(DoubleHparamSearchSpaceSchema),
    hiddenUnits: t.Optional(IntArrayHparamSearchSpaceSchema),
    l1Reg: t.Optional(DoubleHparamSearchSpaceSchema),
    l2Reg: t.Optional(DoubleHparamSearchSpaceSchema),
    learnRate: t.Optional(DoubleHparamSearchSpaceSchema),
    maxTreeDepth: t.Optional(IntHparamSearchSpaceSchema),
    minSplitLoss: t.Optional(DoubleHparamSearchSpaceSchema),
    minTreeChildWeight: t.Optional(IntHparamSearchSpaceSchema),
    numClusters: t.Optional(IntHparamSearchSpaceSchema),
    numFactors: t.Optional(IntHparamSearchSpaceSchema),
    numParallelTree: t.Optional(IntHparamSearchSpaceSchema),
    optimizer: t.Optional(StringHparamSearchSpaceSchema),
    subsample: t.Optional(DoubleHparamSearchSpaceSchema),
    treeMethod: t.Optional(StringHparamSearchSpaceSchema),
    walsAlpha: t.Optional(DoubleHparamSearchSpaceSchema),
  },
  { description: 'Hyperparameter search spaces. These should be a subset of training_options.' },
)

export const TrainingOptionsSchema = t.Object(
  {
    activationFn: t.Optional(t.String({ description: 'Activation function of the neural nets.' })),
    adjustStepChanges: t.Optional(
      t.Boolean({
        description:
          'If true, detect step changes and make data adjustment in the input time series.',
      }),
    ),
    approxGlobalFeatureContrib: t.Optional(
      t.Boolean({
        description:
          'Whether to use approximate feature contribution method in XGBoost model explanation for global explain.',
      }),
    ),
    autoArima: t.Optional(t.Boolean({ description: 'Whether to enable auto ARIMA or not.' })),
    autoArimaMaxOrder: t.Optional(
      t.String({ description: 'The max value of the sum of non-seasonal p and q.' }),
    ),
    autoArimaMinOrder: t.Optional(
      t.String({ description: 'The min value of the sum of non-seasonal p and q.' }),
    ),
    autoClassWeights: t.Optional(
      t.Boolean({
        description:
          'Whether to calculate class weights automatically based on the popularity of each label.',
      }),
    ),
    batchSize: t.Optional(t.String({ description: 'Batch size for dnn models.' })),
    boosterType: t.Optional(
      t.UnionEnum(['BOOSTER_TYPE_UNSPECIFIED', 'GBTREE', 'DART'], {
        description: 'Booster type for boosted tree models.',
        default: undefined,
      }),
    ),
    budgetHours: t.Optional(
      t.Number({ format: 'double', description: 'Budget in hours for AutoML training.' }),
    ),
    calculatePValues: t.Optional(
      t.Boolean({
        description:
          'Whether or not p-value test should be computed for this model. Only available for linear and logistic regression models.',
      }),
    ),
    categoryEncodingMethod: t.Optional(
      t.UnionEnum(
        ['ENCODING_METHOD_UNSPECIFIED', 'ONE_HOT_ENCODING', 'LABEL_ENCODING', 'DUMMY_ENCODING'],
        { description: 'Categorical feature encoding method.', default: undefined },
      ),
    ),
    cleanSpikesAndDips: t.Optional(
      t.Boolean({ description: 'If true, clean spikes and dips in the input time series.' }),
    ),
    colorSpace: t.Optional(
      t.UnionEnum(['COLOR_SPACE_UNSPECIFIED', 'RGB', 'HSV', 'YIQ', 'YUV', 'GRAYSCALE'], {
        description:
          'Enums for color space, used for processing images in Object Table. See more details at https://www.tensorflow.org/io/tutorials/colorspace.',
        default: undefined,
      }),
    ),
    colsampleBylevel: t.Optional(
      t.Number({
        format: 'double',
        description: 'Subsample ratio of columns for each level for boosted tree models.',
      }),
    ),
    colsampleBynode: t.Optional(
      t.Number({
        format: 'double',
        description: 'Subsample ratio of columns for each node(split) for boosted tree models.',
      }),
    ),
    colsampleBytree: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Subsample ratio of columns when constructing each tree for boosted tree models.',
      }),
    ),
    dartNormalizeType: t.Optional(
      t.UnionEnum(['DART_NORMALIZE_TYPE_UNSPECIFIED', 'TREE', 'FOREST'], {
        description: 'Type of normalization algorithm for boosted tree models using dart booster.',
        default: undefined,
      }),
    ),
    dataFrequency: t.Optional(
      t.UnionEnum(
        [
          'DATA_FREQUENCY_UNSPECIFIED',
          'AUTO_FREQUENCY',
          'YEARLY',
          'QUARTERLY',
          'MONTHLY',
          'WEEKLY',
          'DAILY',
          'HOURLY',
          'PER_MINUTE',
        ],
        { description: 'The data frequency of a time series.', default: undefined },
      ),
    ),
    dataSplitColumn: t.Optional(
      t.String({
        description:
          "The column to split data with. This column won't be used as a feature. 1. When data_split_method is CUSTOM, the corresponding column should be boolean. The rows with true value tag are eval data, and the false are training data. 2. When data_split_method is SEQ, the first DATA_SPLIT_EVAL_FRACTION rows (from smallest to largest) in the corresponding column are used as training data, and the rest are eval data. It respects the order in Orderable data types: https://cloud.google.com/bigquery/docs/reference/standard-sql/data-types#data-type-properties",
      }),
    ),
    dataSplitEvalFraction: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The fraction of evaluation data over the whole input data. The rest of data will be used as training data. The format should be double. Accurate to two decimal places. Default value is 0.2.',
      }),
    ),
    dataSplitMethod: t.Optional(
      t.UnionEnum(
        [
          'DATA_SPLIT_METHOD_UNSPECIFIED',
          'RANDOM',
          'CUSTOM',
          'SEQUENTIAL',
          'NO_SPLIT',
          'AUTO_SPLIT',
        ],
        {
          description: 'The data split type for training and evaluation, e.g. RANDOM.',
          default: undefined,
        },
      ),
    ),
    decomposeTimeSeries: t.Optional(
      t.Boolean({ description: 'If true, perform decompose time series and save the results.' }),
    ),
    distanceType: t.Optional(
      t.UnionEnum(['DISTANCE_TYPE_UNSPECIFIED', 'EUCLIDEAN', 'COSINE'], {
        description: 'Distance type for clustering models.',
        default: undefined,
      }),
    ),
    dropout: t.Optional(
      t.Number({ format: 'double', description: 'Dropout probability for dnn models.' }),
    ),
    earlyStop: t.Optional(
      t.Boolean({
        description:
          "Whether to stop early when the loss doesn't improve significantly any more (compared to min_relative_progress). Used only for iterative training algorithms.",
      }),
    ),
    enableGlobalExplain: t.Optional(
      t.Boolean({ description: 'If true, enable global explanation during training.' }),
    ),
    feedbackType: t.Optional(
      t.UnionEnum(['FEEDBACK_TYPE_UNSPECIFIED', 'IMPLICIT', 'EXPLICIT'], {
        description:
          'Feedback type that specifies which algorithm to run for matrix factorization.',
        default: undefined,
      }),
    ),
    fitIntercept: t.Optional(
      t.Boolean({
        description: 'Whether the model should include intercept during model training.',
      }),
    ),
    hiddenUnits: t.Optional(t.Array(t.String(), { description: 'Hidden units for dnn models.' })),
    holidayRegion: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The geographical region based on which the holidays are considered in time series modeling. If a valid value is specified, then holiday effects modeling is enabled.',
          default: undefined,
        },
      ),
    ),
    holidayRegions: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { description: 'A list of geographical regions that are used for time series modeling.' },
      ),
    ),
    horizon: t.Optional(
      t.String({ description: 'The number of periods ahead that need to be forecasted.' }),
    ),
    hparamTuningObjectives: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { description: 'The target evaluation metrics to optimize the hyperparameters for.' },
      ),
    ),
    includeDrift: t.Optional(
      t.Boolean({ description: 'Include drift when fitting an ARIMA model.' }),
    ),
    initialLearnRate: t.Optional(
      t.Number({
        format: 'double',
        description: 'Specifies the initial learning rate for the line search learn rate strategy.',
      }),
    ),
    inputLabelColumns: t.Optional(
      t.Array(t.String(), { description: 'Name of input label columns in training data.' }),
    ),
    instanceWeightColumn: t.Optional(
      t.String({
        description:
          "Name of the instance weight column for training data. This column isn't be used as a feature.",
      }),
    ),
    integratedGradientsNumSteps: t.Optional(
      t.String({
        description: 'Number of integral steps for the integrated gradients explain method.',
      }),
    ),
    itemColumn: t.Optional(
      t.String({ description: 'Item column specified for matrix factorization models.' }),
    ),
    kmeansInitializationColumn: t.Optional(
      t.String({
        description:
          'The column used to provide the initial centroids for kmeans algorithm when kmeans_initialization_method is CUSTOM.',
      }),
    ),
    kmeansInitializationMethod: t.Optional(
      t.UnionEnum(
        ['KMEANS_INITIALIZATION_METHOD_UNSPECIFIED', 'RANDOM', 'CUSTOM', 'KMEANS_PLUS_PLUS'],
        {
          description: 'The method used to initialize the centroids for kmeans algorithm.',
          default: undefined,
        },
      ),
    ),
    l1RegActivation: t.Optional(
      t.Number({ format: 'double', description: 'L1 regularization coefficient to activations.' }),
    ),
    l1Regularization: t.Optional(
      t.Number({ format: 'double', description: 'L1 regularization coefficient.' }),
    ),
    l2Regularization: t.Optional(
      t.Number({ format: 'double', description: 'L2 regularization coefficient.' }),
    ),
    labelClassWeights: t.Optional(
      t.Record(t.String(), t.Number({ format: 'double' }), {
        description:
          'Weights associated with each label class, for rebalancing the training data. Only applicable for classification models.',
      }),
    ),
    learnRate: t.Optional(
      t.Number({
        format: 'double',
        description: 'Learning rate in training. Used only for iterative training algorithms.',
      }),
    ),
    learnRateStrategy: t.Optional(
      t.UnionEnum(['LEARN_RATE_STRATEGY_UNSPECIFIED', 'LINE_SEARCH', 'CONSTANT'], {
        description: 'The strategy to determine learn rate for the current iteration.',
        default: undefined,
      }),
    ),
    lossType: t.Optional(
      t.UnionEnum(['LOSS_TYPE_UNSPECIFIED', 'MEAN_SQUARED_LOSS', 'MEAN_LOG_LOSS'], {
        description: 'Type of loss function used during training run.',
        default: undefined,
      }),
    ),
    maxIterations: t.Optional(
      t.String({
        description:
          'The maximum number of iterations in training. Used only for iterative training algorithms.',
      }),
    ),
    maxParallelTrials: t.Optional(
      t.String({ description: 'Maximum number of trials to run in parallel.' }),
    ),
    maxTimeSeriesLength: t.Optional(
      t.String({
        description:
          "The maximum number of time points in a time series that can be used in modeling the trend component of the time series. Don't use this option with the `timeSeriesLengthFraction` or `minTimeSeriesLength` options.",
      }),
    ),
    maxTreeDepth: t.Optional(
      t.String({ description: 'Maximum depth of a tree for boosted tree models.' }),
    ),
    minRelativeProgress: t.Optional(
      t.Number({
        format: 'double',
        description:
          "When early_stop is true, stops training when accuracy improvement is less than 'min_relative_progress'. Used only for iterative training algorithms.",
      }),
    ),
    minSplitLoss: t.Optional(
      t.Number({ format: 'double', description: 'Minimum split loss for boosted tree models.' }),
    ),
    minTimeSeriesLength: t.Optional(
      t.String({
        description:
          'The minimum number of time points in a time series that are used in modeling the trend component of the time series. If you use this option you must also set the `timeSeriesLengthFraction` option. This training option ensures that enough time points are available when you use `timeSeriesLengthFraction` in trend modeling. This is particularly important when forecasting multiple time series in a single query using `timeSeriesIdColumn`. If the total number of time points is less than the `minTimeSeriesLength` value, then the query uses all available time points.',
      }),
    ),
    minTreeChildWeight: t.Optional(
      t.String({
        description: 'Minimum sum of instance weight needed in a child for boosted tree models.',
      }),
    ),
    modelRegistry: t.Optional(
      t.UnionEnum(['MODEL_REGISTRY_UNSPECIFIED', 'VERTEX_AI'], {
        description: 'The model registry.',
        default: undefined,
      }),
    ),
    modelUri: t.Optional(
      t.String({
        description:
          'Google Cloud Storage URI from which the model was imported. Only applicable for imported models.',
      }),
    ),
    nonSeasonalOrder: t.Optional(ArimaOrderSchema),
    numClusters: t.Optional(t.String({ description: 'Number of clusters for clustering models.' })),
    numFactors: t.Optional(
      t.String({ description: 'Num factors specified for matrix factorization models.' }),
    ),
    numParallelTree: t.Optional(
      t.String({
        description:
          'Number of parallel trees constructed during each iteration for boosted tree models.',
      }),
    ),
    numPrincipalComponents: t.Optional(
      t.String({
        description:
          'Number of principal components to keep in the PCA model. Must be <= the number of features.',
      }),
    ),
    numTrials: t.Optional(
      t.String({ description: 'Number of trials to run this hyperparameter tuning job.' }),
    ),
    optimizationStrategy: t.Optional(
      t.UnionEnum(
        ['OPTIMIZATION_STRATEGY_UNSPECIFIED', 'BATCH_GRADIENT_DESCENT', 'NORMAL_EQUATION'],
        {
          description: 'Optimization strategy for training linear regression models.',
          default: undefined,
        },
      ),
    ),
    optimizer: t.Optional(
      t.String({ description: 'Optimizer used for training the neural nets.' }),
    ),
    pcaExplainedVarianceRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The minimum ratio of cumulative explained variance that needs to be given by the PCA model.',
      }),
    ),
    pcaSolver: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'FULL', 'RANDOMIZED', 'AUTO'], {
        description: 'The solver for PCA.',
        default: undefined,
      }),
    ),
    sampledShapleyNumPaths: t.Optional(
      t.String({ description: 'Number of paths for the sampled Shapley explain method.' }),
    ),
    scaleFeatures: t.Optional(
      t.Boolean({
        description:
          'If true, scale the feature values by dividing the feature standard deviation. Currently only apply to PCA.',
      }),
    ),
    standardizeFeatures: t.Optional(
      t.Boolean({ description: 'Whether to standardize numerical features. Default to true.' }),
    ),
    subsample: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Subsample fraction of the training data to grow tree to prevent overfitting for boosted tree models.',
      }),
    ),
    tfVersion: t.Optional(
      t.String({
        description:
          'Based on the selected TF version, the corresponding docker image is used to train external models.',
      }),
    ),
    timeSeriesDataColumn: t.Optional(
      t.String({ description: 'Column to be designated as time series data for ARIMA model.' }),
    ),
    timeSeriesIdColumn: t.Optional(
      t.String({
        description: 'The time series id column that was used during ARIMA model training.',
      }),
    ),
    timeSeriesIdColumns: t.Optional(
      t.Array(t.String(), {
        description: 'The time series id columns that were used during ARIMA model training.',
      }),
    ),
    timeSeriesLengthFraction: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The fraction of the interpolated length of the time series that's used to model the time series trend component. All of the time points of the time series are used to model the non-trend component. This training option accelerates modeling training without sacrificing much forecasting accuracy. You can use this option with `minTimeSeriesLength` but not with `maxTimeSeriesLength`.",
      }),
    ),
    timeSeriesTimestampColumn: t.Optional(
      t.String({
        description: 'Column to be designated as time series timestamp for ARIMA model.',
      }),
    ),
    treeMethod: t.Optional(
      t.UnionEnum(['TREE_METHOD_UNSPECIFIED', 'AUTO', 'EXACT', 'APPROX', 'HIST'], {
        description: 'Tree construction algorithm for boosted tree models.',
        default: undefined,
      }),
    ),
    trendSmoothingWindowSize: t.Optional(
      t.String({
        description:
          'Smoothing window size for the trend component. When a positive value is specified, a center moving average smoothing is applied on the history trend. When the smoothing window is out of the boundary at the beginning or the end of the trend, the first element or the last element is padded to fill the smoothing window before the average is applied.',
      }),
    ),
    userColumn: t.Optional(
      t.String({ description: 'User column specified for matrix factorization models.' }),
    ),
    vertexAiModelVersionAliases: t.Optional(
      t.Array(t.String(), {
        description:
          'The version aliases to apply in Vertex AI model registry. Always overwrite if the version aliases exists in a existing model.',
      }),
    ),
    walsAlpha: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Hyperparameter for matrix factoration when implicit feedback type is specified.',
      }),
    ),
    warmStart: t.Optional(
      t.Boolean({ description: 'Whether to train a model from the last checkpoint.' }),
    ),
    xgboostVersion: t.Optional(
      t.String({ description: 'User-selected XGBoost versions for training of XGBoost models.' }),
    ),
  },
  { description: 'Options used in model training.' },
)

export const HparamTuningTrialSchema = t.Object(
  {
    endTimeMs: t.Optional(t.String({ description: 'Ending time of the trial.' })),
    errorMessage: t.Optional(
      t.String({ description: 'Error message for FAILED and INFEASIBLE trial.' }),
    ),
    evalLoss: t.Optional(
      t.Number({
        format: 'double',
        description: 'Loss computed on the eval data at the end of trial.',
      }),
    ),
    evaluationMetrics: t.Optional(EvaluationMetricsSchema),
    hparamTuningEvaluationMetrics: t.Optional(EvaluationMetricsSchema),
    hparams: t.Optional(TrainingOptionsSchema),
    startTimeMs: t.Optional(t.String({ description: 'Starting time of the trial.' })),
    status: t.Optional(
      t.UnionEnum(
        [
          'TRIAL_STATUS_UNSPECIFIED',
          'NOT_STARTED',
          'RUNNING',
          'SUCCEEDED',
          'FAILED',
          'INFEASIBLE',
          'STOPPED_EARLY',
        ],
        { description: 'The status of the trial.', default: undefined },
      ),
    ),
    trainingLoss: t.Optional(
      t.Number({
        format: 'double',
        description: 'Loss computed on the training data at the end of trial.',
      }),
    ),
    trialId: t.Optional(t.String({ description: '1-based index of the trial.' })),
  },
  {
    description:
      'Training info of a trial in [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models.',
  },
)

export const IndexUnusedReasonSchema = t.Object(
  {
    baseTable: t.Optional(TableReferenceSchema),
    code: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Specifies the high-level reason for the scenario when no search index was used.',
          default: undefined,
        },
      ),
    ),
    indexName: t.Optional(
      t.String({ description: 'Specifies the name of the unused search index, if available.' }),
    ),
    message: t.Optional(
      t.String({
        description:
          'Free form human-readable reason for the scenario when no search index was used.',
      }),
    ),
  },
  { description: 'Reason about why no search index was used in the search query (or sub-query).' },
)

export const InputDataChangeSchema = t.Object(
  {
    recordsReadDiffPercentage: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description: 'Output only. Records read difference percentage compared to a previous run.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Details about the input data change insight.' },
)

export const PrincipalComponentInfoSchema = t.Object(
  {
    cumulativeExplainedVarianceRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The explained_variance is pre-ordered in the descending order to compute the cumulative explained variance ratio.',
      }),
    ),
    explainedVariance: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Explained variance by this principal component, which is simply the eigenvalue.',
      }),
    ),
    explainedVarianceRatio: t.Optional(
      t.Number({
        format: 'double',
        description: 'Explained_variance over the total explained variance.',
      }),
    ),
    principalComponentId: t.Optional(t.String({ description: 'Id of the principal component.' })),
  },
  {
    description:
      'Principal component infos, used only for eigen decomposition based models, e.g., PCA. Ordered by explained_variance in the descending order.',
  },
)

export const IterationResultSchema = t.Object(
  {
    arimaResult: t.Optional(ArimaResultSchema),
    clusterInfos: t.Optional(
      t.Array(ClusterInfoSchema, {
        description: 'Information about top clusters for clustering models.',
      }),
    ),
    durationMs: t.Optional(
      t.String({ description: 'Time taken to run the iteration in milliseconds.' }),
    ),
    evalLoss: t.Optional(
      t.Number({
        format: 'double',
        description: 'Loss computed on the eval data at the end of iteration.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the iteration, 0 based.',
      }),
    ),
    learnRate: t.Optional(
      t.Number({ format: 'double', description: 'Learn rate used for this iteration.' }),
    ),
    principalComponentInfos: t.Optional(
      t.Array(PrincipalComponentInfoSchema, {
        description: 'The information of the principal components.',
      }),
    ),
    trainingLoss: t.Optional(
      t.Number({
        format: 'double',
        description: 'Loss computed on the training data at the end of iteration.',
      }),
    ),
  },
  { description: 'Information about a single iteration of the training run.' },
)

export const JobConfigurationTableCopySchema = t.Object(
  {
    createDisposition: t.Optional(
      t.String({
        description:
          "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
      }),
    ),
    destinationEncryptionConfiguration: t.Optional(EncryptionConfigurationSchema),
    destinationExpirationTime: t.Optional(
      t.String({
        description:
          'Optional. The time when the destination table expires. Expired tables will be deleted and their storage reclaimed.',
      }),
    ),
    destinationTable: t.Optional(TableReferenceSchema),
    operationType: t.Optional(
      t.UnionEnum(['OPERATION_TYPE_UNSPECIFIED', 'COPY', 'SNAPSHOT', 'RESTORE', 'CLONE'], {
        description: 'Optional. Supported operation types in table copy job.',
        default: undefined,
      }),
    ),
    sourceTable: t.Optional(TableReferenceSchema),
    sourceTables: t.Optional(
      t.Array(TableReferenceSchema, { description: '[Pick one] Source tables to copy.' }),
    ),
    writeDisposition: t.Optional(
      t.String({
        description:
          "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the table data and uses the schema and table constraints from the source table. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_EMPTY. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
      }),
    ),
  },
  {
    description:
      'JobConfigurationTableCopy configures a job that copies data from one table to another. For more information on copying tables, see [Copy a table](https://cloud.google.com/bigquery/docs/managing-tables#copy-table).',
  },
)

export const ModelExtractOptionsSchema = t.Object(
  {
    trialId: t.Optional(
      t.String({
        description:
          'The 1-based ID of the trial to be exported from a hyperparameter tuning model. If not specified, the trial with id = [Model](/bigquery/docs/reference/rest/v2/models#resource:-model).defaultTrialId is exported. This field is ignored for models not trained with hyperparameter tuning.',
      }),
    ),
  },
  { description: 'Options related to model extraction.' },
)

export const ModelReferenceSchema = t.Object(
  {
    datasetId: t.Optional(
      t.String({ description: 'Required. The ID of the dataset containing this model.' }),
    ),
    modelId: t.Optional(
      t.String({
        description:
          'Required. The ID of the model. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 1,024 characters.',
      }),
    ),
    projectId: t.Optional(
      t.String({ description: 'Required. The ID of the project containing this model.' }),
    ),
  },
  { description: 'Id path of a model.' },
)

export const JobConfigurationExtractSchema = t.Object(
  {
    compression: t.Optional(
      t.String({
        description:
          'Optional. The compression type to use for exported files. Possible values include DEFLATE, GZIP, NONE, SNAPPY, and ZSTD. The default value is NONE. Not all compression formats are support for all file formats. DEFLATE is only supported for Avro. ZSTD is only supported for Parquet. Not applicable when extracting models.',
      }),
    ),
    destinationFormat: t.Optional(
      t.String({
        description:
          'Optional. The exported file format. Possible values include CSV, NEWLINE_DELIMITED_JSON, PARQUET, or AVRO for tables and ML_TF_SAVED_MODEL or ML_XGBOOST_BOOSTER for models. The default value for tables is CSV. Tables with nested or repeated fields cannot be exported as CSV. The default value for models is ML_TF_SAVED_MODEL.',
      }),
    ),
    destinationUri: t.Optional(
      t.String({
        description:
          '[Pick one] DEPRECATED: Use destinationUris instead, passing only one URI as necessary. The fully-qualified Google Cloud Storage URI where the extracted table should be written.',
      }),
    ),
    destinationUris: t.Optional(
      t.Array(t.String(), {
        description:
          '[Pick one] A list of fully-qualified Google Cloud Storage URIs where the extracted table should be written.',
      }),
    ),
    fieldDelimiter: t.Optional(
      t.String({
        description:
          "Optional. When extracting data in CSV format, this defines the delimiter to use between fields in the exported data. Default is ','. Not applicable when extracting models.",
      }),
    ),
    modelExtractOptions: t.Optional(ModelExtractOptionsSchema),
    printHeader: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether to print out a header row in the results. Default is true. Not applicable when extracting models.',
        default: true,
      }),
    ),
    sourceModel: t.Optional(ModelReferenceSchema),
    sourceTable: t.Optional(TableReferenceSchema),
    useAvroLogicalTypes: t.Optional(
      t.Boolean({
        description:
          'Whether to use logical types when extracting to AVRO format. Not applicable when extracting models.',
      }),
    ),
  },
  {
    description:
      'JobConfigurationExtract configures a job that exports data from a BigQuery table into Google Cloud Storage.',
  },
)

export const RangePartitioningSchema = t.Object({
  field: t.Optional(
    t.String({
      description:
        'Required. [Experimental] The table is partitioned by this field. The field must be a top-level NULLABLE/REQUIRED field. The only supported type is INTEGER/INT64.',
    }),
  ),
  range: t.Optional(
    t.Object(
      {
        end: t.Optional(
          t.String({ description: '[Experimental] The end of range partitioning, exclusive.' }),
        ),
        interval: t.Optional(
          t.String({ description: '[Experimental] The width of each interval.' }),
        ),
        start: t.Optional(
          t.String({ description: '[Experimental] The start of range partitioning, inclusive.' }),
        ),
      },
      { description: '[Experimental] Defines the ranges for range partitioning.' },
    ),
  ),
})

export const TimePartitioningSchema = t.Object({
  expirationMs: t.Optional(
    t.String({
      description:
        'Optional. Number of milliseconds for which to keep the storage for a partition. A wrapper is used here because 0 is an invalid value.',
    }),
  ),
  field: t.Optional(
    t.String({
      description:
        "Optional. If not set, the table is partitioned by pseudo column '_PARTITIONTIME'; if set, the table is partitioned by this field. The field must be a top-level TIMESTAMP or DATE field. Its mode must be NULLABLE or REQUIRED. A wrapper is used here because an empty string is an invalid value.",
    }),
  ),
  requirePartitionFilter: t.Optional(
    t.Boolean({
      description:
        'If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified. This field is deprecated; please set the field with the same name on the table itself instead. This field needs a wrapper because we want to output the default value, false, if the user explicitly set it.',
      default: false,
      deprecated: true,
    }),
  ),
  type: t.Optional(
    t.String({
      description:
        'Required. The supported types are DAY, HOUR, MONTH, and YEAR, which will generate one partition per day, hour, month, and year, respectively.',
    }),
  ),
})

export const JobConfigurationLoadSchema = t.Object(
  {
    allowJaggedRows: t.Optional(
      t.Boolean({
        description:
          'Optional. Accept rows that are missing trailing optional columns. The missing values are treated as nulls. If false, records with missing trailing columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. Only applicable to CSV, ignored for other formats.',
      }),
    ),
    allowQuotedNewlines: t.Optional(
      t.Boolean({
        description:
          'Indicates if BigQuery should allow quoted data sections that contain newline characters in a CSV file. The default value is false.',
      }),
    ),
    autodetect: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates if we should automatically infer the options and schema for CSV and JSON sources.',
      }),
    ),
    clustering: t.Optional(ClusteringSchema),
    connectionProperties: t.Optional(
      t.Array(ConnectionPropertySchema, {
        description:
          "Optional. Connection properties which can modify the load job behavior. Currently, only the 'session_id' connection property is supported, and is used to resolve _SESSION appearing as the dataset id.",
      }),
    ),
    copyFilesOnly: t.Optional(
      t.Boolean({
        description:
          'Optional. [Experimental] Configures the load job to only copy files to the destination BigLake managed table with an external storage_uri, without reading file content and writing them to new files. Copying files only is supported when: * source_uris are in the same external storage system as the destination table but they do not overlap with storage_uri of the destination table. * source_format is the same file format as the destination table. * destination_table is an existing BigLake managed table. Its schema does not have default value expression. It schema does not have type parameters other than precision and scale. * No options other than the above are specified.',
      }),
    ),
    createDisposition: t.Optional(
      t.String({
        description:
          "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
      }),
    ),
    createSession: t.Optional(
      t.Boolean({
        description:
          "Optional. If this property is true, the job creates a new session using a randomly generated session_id. To continue using a created session with subsequent queries, pass the existing session identifier as a `ConnectionProperty` value. The session identifier is returned as part of the `SessionInfo` message within the query statistics. The new session's location will be set to `Job.JobReference.location` if it is present, otherwise it's set to the default location based on existing routing logic.",
      }),
    ),
    decimalTargetTypes: t.Optional(
      t.Array(
        t.UnionEnum(['DECIMAL_TARGET_TYPE_UNSPECIFIED', 'NUMERIC', 'BIGNUMERIC', 'STRING'], {
          default: undefined,
        }),
        {
          description:
            'Defines the list of possible SQL data types to which the source decimal values are converted. This list and the precision and the scale parameters of the decimal field determine the target type. In the order of NUMERIC, BIGNUMERIC, and STRING, a type is picked if it is in the specified list and if it supports the precision and the scale. STRING supports all precision and scale values. If none of the listed types supports the precision and the scale, the type supporting the widest range in the specified list is picked, and if a value exceeds the supported range when reading the data, an error will be thrown. Example: Suppose the value of this field is ["NUMERIC", "BIGNUMERIC"]. If (precision,scale) is: * (38,9) -> NUMERIC; * (39,9) -> BIGNUMERIC (NUMERIC cannot hold 30 integer digits); * (38,10) -> BIGNUMERIC (NUMERIC cannot hold 10 fractional digits); * (76,38) -> BIGNUMERIC; * (77,38) -> BIGNUMERIC (error if value exeeds supported range). This field cannot contain duplicate types. The order of the types in this field is ignored. For example, ["BIGNUMERIC", "NUMERIC"] is the same as ["NUMERIC", "BIGNUMERIC"] and NUMERIC always takes precedence over BIGNUMERIC. Defaults to ["NUMERIC", "STRING"] for ORC and ["NUMERIC"] for the other file formats.',
        },
      ),
    ),
    destinationEncryptionConfiguration: t.Optional(EncryptionConfigurationSchema),
    destinationTable: t.Optional(TableReferenceSchema),
    destinationTableProperties: t.Optional(DestinationTablePropertiesSchema),
    encoding: t.Optional(
      t.String({
        description:
          "Optional. The character encoding of the data. The supported values are UTF-8, ISO-8859-1, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8. BigQuery decodes the data after the raw, binary data has been split using the values of the `quote` and `fieldDelimiter` properties. If you don't specify an encoding, or if you specify a UTF-8 encoding when the CSV file is not UTF-8 encoded, BigQuery attempts to convert the data to UTF-8. Generally, your data loads successfully, but it may not match byte-for-byte what you expect. To avoid this, specify the correct encoding by using the `--encoding` flag. If BigQuery can't convert a character other than the ASCII `0` character, BigQuery converts the character to the standard Unicode replacement character: �.",
      }),
    ),
    fieldDelimiter: t.Optional(
      t.String({
        description:
          'Optional. The separator character for fields in a CSV file. The separator is interpreted as a single byte. For files encoded in ISO-8859-1, any single character can be used as a separator. For files encoded in UTF-8, characters represented in decimal range 1-127 (U+0001-U+007F) can be used without any modification. UTF-8 characters encoded with multiple bytes (i.e. U+0080 and above) will have only the first byte used for separating fields. The remaining bytes will be treated as a part of the field. BigQuery also supports the escape sequence "\\t" (U+0009) to specify a tab separator. The default value is comma (",", U+002C).',
      }),
    ),
    fileSetSpecType: t.Optional(
      t.UnionEnum(
        ['FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH', 'FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST'],
        {
          description:
            'Optional. Specifies how source URIs are interpreted for constructing the file set to load. By default, source URIs are expanded against the underlying storage. You can also specify manifest files to control how the file set is constructed. This option is only applicable to object storage systems.',
          default: undefined,
        },
      ),
    ),
    hivePartitioningOptions: t.Optional(HivePartitioningOptionsSchema),
    ignoreUnknownValues: t.Optional(
      t.Boolean({
        description:
          "Optional. Indicates if BigQuery should allow extra values that are not represented in the table schema. If true, the extra values are ignored. If false, records with extra columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. The sourceFormat property determines what BigQuery treats as an extra value: CSV: Trailing columns JSON: Named values that don't match any column names in the table schema Avro, Parquet, ORC: Fields in the file schema that don't exist in the table schema.",
      }),
    ),
    jsonExtension: t.Optional(
      t.UnionEnum(['JSON_EXTENSION_UNSPECIFIED', 'GEOJSON'], {
        description:
          'Optional. Load option to be used together with source_format newline-delimited JSON to indicate that a variant of JSON is being loaded. To load newline-delimited GeoJSON, specify GEOJSON (and source_format must be set to NEWLINE_DELIMITED_JSON).',
        default: undefined,
      }),
    ),
    maxBadRecords: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The maximum number of bad records that BigQuery can ignore when running the job. If the number of bad records exceeds this value, an invalid error is returned in the job result. The default value is 0, which requires that all records are valid. This is only supported for CSV and NEWLINE_DELIMITED_JSON file formats.',
      }),
    ),
    nullMarker: t.Optional(
      t.String({
        description:
          'Optional. Specifies a string that represents a null value in a CSV file. For example, if you specify "\\N", BigQuery interprets "\\N" as a null value when loading a CSV file. The default value is the empty string. If you set this property to a custom value, BigQuery throws an error if an empty string is present for all data types except for STRING and BYTE. For STRING and BYTE columns, BigQuery interprets the empty string as an empty value.',
      }),
    ),
    parquetOptions: t.Optional(ParquetOptionsSchema),
    preserveAsciiControlCharacters: t.Optional(
      t.Boolean({
        description:
          "Optional. When sourceFormat is set to \"CSV\", this indicates whether the embedded ASCII control characters (the first 32 characters in the ASCII-table, from '\\x00' to '\\x1F') are preserved.",
      }),
    ),
    projectionFields: t.Optional(
      t.Array(t.String(), {
        description:
          'If sourceFormat is set to "DATASTORE_BACKUP", indicates which entity properties to load into BigQuery from a Cloud Datastore backup. Property names are case sensitive and must be top-level properties. If no properties are specified, BigQuery loads all properties. If any named property isn\'t found in the Cloud Datastore backup, an invalid error is returned in the job result.',
      }),
    ),
    quote: t.Optional(
      t.String({
        pattern: '.?',
        description:
          "Optional. The value that is used to quote data sections in a CSV file. BigQuery converts the string to ISO-8859-1 encoding, and then uses the first byte of the encoded string to split the data in its raw, binary state. The default value is a double-quote ('\"'). If your data does not contain quoted sections, set the property value to an empty string. If your data contains quoted newline characters, you must also set the allowQuotedNewlines property to true. To include the specific quote character within a quoted value, precede it with an additional matching quote character. For example, if you want to escape the default character ' \" ', use ' \"\" '. @default \"",
        default: '"',
      }),
    ),
    rangePartitioning: t.Optional(RangePartitioningSchema),
    referenceFileSchemaUri: t.Optional(
      t.String({
        description:
          'Optional. The user can provide a reference file with the reader schema. This file is only loaded if it is part of source URIs, but is not loaded otherwise. It is enabled for the following formats: AVRO, PARQUET, ORC.',
      }),
    ),
    schema: t.Optional(TableSchemaSchema),
    schemaInline: t.Optional(
      t.String({
        description:
          '[Deprecated] The inline schema. For CSV schemas, specify as "Field1:Type1[,Field2:Type2]*". For example, "foo:STRING, bar:INTEGER, baz:FLOAT".',
      }),
    ),
    schemaInlineFormat: t.Optional(
      t.String({ description: '[Deprecated] The format of the schemaInline property.' }),
    ),
    schemaUpdateOptions: t.Optional(
      t.Array(t.String(), {
        description:
          'Allows the schema of the destination table to be updated as a side effect of the load job if a schema is autodetected or supplied in the job configuration. Schema update options are supported in two cases: when writeDisposition is WRITE_APPEND; when writeDisposition is WRITE_TRUNCATE and the destination table is a partition of a table, specified by partition decorators. For normal tables, WRITE_TRUNCATE will always overwrite the schema. One or more of the following values are specified: * ALLOW_FIELD_ADDITION: allow adding a nullable field to the schema. * ALLOW_FIELD_RELAXATION: allow relaxing a required field in the original schema to nullable.',
      }),
    ),
    skipLeadingRows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The number of rows at the top of a CSV file that BigQuery will skip when loading the data. The default value is 0. This property is useful if you have header rows in the file that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
      }),
    ),
    sourceFormat: t.Optional(
      t.String({
        description:
          'Optional. The format of the data files. For CSV files, specify "CSV". For datastore backups, specify "DATASTORE_BACKUP". For newline-delimited JSON, specify "NEWLINE_DELIMITED_JSON". For Avro, specify "AVRO". For parquet, specify "PARQUET". For orc, specify "ORC". The default value is CSV.',
      }),
    ),
    sourceUris: t.Optional(
      t.Array(t.String(), {
        description:
          "[Required] The fully-qualified URIs that point to your data in Google Cloud. For Google Cloud Storage URIs: Each URI can contain one '*' wildcard character and it must come after the 'bucket' name. Size limits related to load jobs apply to external data sources. For Google Cloud Bigtable URIs: Exactly one URI can be specified and it has be a fully specified and valid HTTPS URL for a Google Cloud Bigtable table. For Google Cloud Datastore backups: Exactly one URI can be specified. Also, the '*' wildcard character is not allowed.",
      }),
    ),
    timePartitioning: t.Optional(TimePartitioningSchema),
    useAvroLogicalTypes: t.Optional(
      t.Boolean({
        description:
          'Optional. If sourceFormat is set to "AVRO", indicates whether to interpret logical types as the corresponding BigQuery data type (for example, TIMESTAMP), instead of using the raw type (for example, INTEGER).',
      }),
    ),
    writeDisposition: t.Optional(
      t.String({
        description:
          "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the data, removes the constraints and uses the schema from the load job. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_APPEND. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
      }),
    ),
  },
  {
    description:
      'JobConfigurationLoad contains the configuration properties for loading data into a destination table.',
  },
)

export const QueryParameterTypeSchema = t.Recursive((Self) =>
  t.Object(
    {
      arrayType: t.Optional(Self),
      rangeElementType: t.Optional(Self),
      structTypes: t.Optional(
        t.Array(
          t.Object(
            {
              description: t.Optional(
                t.String({ description: 'Optional. Human-oriented description of the field.' }),
              ),
              name: t.Optional(t.String({ description: 'Optional. The name of this field.' })),
              type: t.Optional(Self),
            },
            { description: 'The type of a struct parameter.' },
          ),
          {
            description:
              'Optional. The types of the fields of this struct, in order, if this is a struct.',
          },
        ),
      ),
      type: t.Optional(t.String({ description: 'Required. The top level type of this field.' })),
    },
    { description: 'The type of a query parameter.' },
  ),
)

export const QueryParameterValueSchema = t.Recursive((Self) =>
  t.Object(
    {
      arrayValues: t.Optional(
        t.Array(Self, { description: 'Optional. The array values, if this is an array type.' }),
      ),
      rangeValue: t.Optional(
        t.Object(
          { end: t.Optional(Self), start: t.Optional(Self) },
          { description: 'Represents the value of a range.' },
        ),
      ),
      structValues: t.Optional(
        t.Record(t.String(), Self, { description: 'The struct field values.' }),
      ),
      value: t.Optional(
        t.String({ description: 'Optional. The value of this value, if a simple scalar type.' }),
      ),
    },
    { description: 'The value of a query parameter.' },
  ),
)

export const RangeValueSchema = t.Object(
  { end: t.Optional(QueryParameterValueSchema), start: t.Optional(QueryParameterValueSchema) },
  { description: 'Represents the value of a range.' },
)

export const QueryParameterSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Optional. If unset, this is a positional parameter. Otherwise, should be unique within a query.',
      }),
    ),
    parameterType: t.Optional(QueryParameterTypeSchema),
    parameterValue: t.Optional(QueryParameterValueSchema),
  },
  { description: 'A parameter given to a query.' },
)

export const ScriptOptionsSchema = t.Object(
  {
    keyResultStatement: t.Optional(
      t.UnionEnum(['KEY_RESULT_STATEMENT_KIND_UNSPECIFIED', 'LAST', 'FIRST_SELECT'], {
        description:
          'Determines which statement in the script represents the "key result", used to populate the schema and query results of the script job. Default is LAST.',
        default: undefined,
      }),
    ),
    statementByteBudget: t.Optional(
      t.String({
        description:
          'Limit on the number of bytes billed per statement. Exceeding this budget results in an error.',
      }),
    ),
    statementTimeoutMs: t.Optional(
      t.String({ description: 'Timeout period for each statement in a script.' }),
    ),
  },
  { description: 'Options related to script execution.' },
)

export const SystemVariablesSchema = t.Object(
  {
    types: t.ReadonlyOptional(
      t.Record(t.String(), StandardSqlDataTypeSchema, {
        description: 'Output only. Data type for each system variable.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Output only. Value for each system variable.',
        readOnly: true,
      }),
    ),
  },
  { description: 'System variables given to a query.' },
)

export const UserDefinedFunctionResourceSchema = t.Object(
  {
    inlineCode: t.Optional(
      t.String({
        description:
          '[Pick one] An inline resource that contains code for a user-defined function (UDF). Providing a inline code resource is equivalent to providing a URI for a file containing the same code.',
      }),
    ),
    resourceUri: t.Optional(
      t.String({
        description:
          '[Pick one] A code resource to load from a Google Cloud Storage URI (gs://bucket/path).',
      }),
    ),
  },
  {
    description:
      ' This is used for defining User Defined Function (UDF) resources only when using legacy SQL. Users of GoogleSQL should leverage either DDL (e.g. CREATE [TEMPORARY] FUNCTION ... ) or the Routines API to define UDF resources. For additional information on migrating, see: https://cloud.google.com/bigquery/docs/reference/standard-sql/migrating-from-legacy-sql#differences_in_user-defined_javascript_functions',
  },
)

export const JobConfigurationQuerySchema = t.Object(
  {
    allowLargeResults: t.Optional(
      t.Boolean({
        description:
          'Optional. If true and query uses legacy SQL dialect, allows the query to produce arbitrarily large result tables at a slight cost in performance. Requires destinationTable to be set. For GoogleSQL queries, this flag is ignored and large results are always allowed. However, you must still set destinationTable when result size exceeds the allowed maximum response size.',
        default: false,
      }),
    ),
    clustering: t.Optional(ClusteringSchema),
    connectionProperties: t.Optional(
      t.Array(ConnectionPropertySchema, {
        description: 'Connection properties which can modify the query behavior.',
      }),
    ),
    continuous: t.Optional(
      t.Boolean({
        description:
          '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
      }),
    ),
    createDisposition: t.Optional(
      t.String({
        description:
          "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
      }),
    ),
    createSession: t.Optional(
      t.Boolean({
        description:
          "If this property is true, the job creates a new session using a randomly generated session_id. To continue using a created session with subsequent queries, pass the existing session identifier as a `ConnectionProperty` value. The session identifier is returned as part of the `SessionInfo` message within the query statistics. The new session's location will be set to `Job.JobReference.location` if it is present, otherwise it's set to the default location based on existing routing logic.",
      }),
    ),
    defaultDataset: t.Optional(DatasetReferenceSchema),
    destinationEncryptionConfiguration: t.Optional(EncryptionConfigurationSchema),
    destinationTable: t.Optional(TableReferenceSchema),
    flattenResults: t.Optional(
      t.Boolean({
        description:
          'Optional. If true and query uses legacy SQL dialect, flattens all nested and repeated fields in the query results. allowLargeResults must be true if this is set to false. For GoogleSQL queries, this flag is ignored and results are never flattened.',
        default: true,
      }),
    ),
    maximumBillingTier: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. [Deprecated] Maximum billing tier allowed for this query. The billing tier controls the amount of compute resources allotted to the query, and multiplies the on-demand cost of the query accordingly. A query that runs within its allotted resources will succeed and indicate its billing tier in statistics.query.billingTier, but if the query exceeds its allotted resources, it will fail with billingTierLimitExceeded. WARNING: The billed byte amount can be multiplied by an amount up to this number! Most users should not need to alter this setting, and we recommend that you avoid introducing new uses of it.',
        default: 1,
      }),
    ),
    maximumBytesBilled: t.Optional(
      t.String({
        description:
          'Limits the bytes billed for this job. Queries that will have bytes billed beyond this limit will fail (without incurring a charge). If unspecified, this will be set to your project default.',
      }),
    ),
    parameterMode: t.Optional(
      t.String({
        description:
          'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
      }),
    ),
    preserveNulls: t.Optional(
      t.Boolean({ description: '[Deprecated] This property is deprecated.' }),
    ),
    priority: t.Optional(
      t.String({
        description:
          'Optional. Specifies a priority for the query. Possible values include INTERACTIVE and BATCH. The default value is INTERACTIVE.',
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          '[Required] SQL query text to execute. The useLegacySql field can be used to indicate whether the query uses legacy SQL or GoogleSQL.',
      }),
    ),
    queryParameters: t.Optional(
      t.Array(QueryParameterSchema, { description: 'Query parameters for GoogleSQL queries.' }),
    ),
    rangePartitioning: t.Optional(RangePartitioningSchema),
    schemaUpdateOptions: t.Optional(
      t.Array(t.String(), {
        description:
          'Allows the schema of the destination table to be updated as a side effect of the query job. Schema update options are supported in two cases: when writeDisposition is WRITE_APPEND; when writeDisposition is WRITE_TRUNCATE and the destination table is a partition of a table, specified by partition decorators. For normal tables, WRITE_TRUNCATE will always overwrite the schema. One or more of the following values are specified: * ALLOW_FIELD_ADDITION: allow adding a nullable field to the schema. * ALLOW_FIELD_RELAXATION: allow relaxing a required field in the original schema to nullable.',
      }),
    ),
    scriptOptions: t.Optional(ScriptOptionsSchema),
    systemVariables: t.ReadonlyOptional(SystemVariablesSchema),
    tableDefinitions: t.Optional(
      t.Record(t.String(), ExternalDataConfigurationSchema, {
        description:
          'Optional. You can specify external table definitions, which operate as ephemeral tables that can be queried. These definitions are configured using a JSON map, where the string key represents the table identifier, and the value is the corresponding external data configuration object.',
      }),
    ),
    timePartitioning: t.Optional(TimePartitioningSchema),
    useLegacySql: t.Optional(
      t.Boolean({
        description:
          "Optional. Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
        default: true,
      }),
    ),
    useQueryCache: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. Moreover, the query cache is only available when a query does not have a destination table specified. The default value is true.',
        default: true,
      }),
    ),
    userDefinedFunctionResources: t.Optional(
      t.Array(UserDefinedFunctionResourceSchema, {
        description: 'Describes user-defined function resources used in the query.',
      }),
    ),
    writeDisposition: t.Optional(
      t.String({
        description:
          "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the data, removes the constraints, and uses the schema from the query result. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_EMPTY. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
      }),
    ),
  },
  { description: 'JobConfigurationQuery configures a BigQuery query job.' },
)

export const JobConfigurationSchema = t.Object({
  copy: t.Optional(JobConfigurationTableCopySchema),
  dryRun: t.Optional(
    t.Boolean({
      description:
        "Optional. If set, don't actually run this job. A valid query will return a mostly empty response with some processing statistics, while an invalid query will return the same error it would if it wasn't a dry run. Behavior of non-query jobs is undefined.",
    }),
  ),
  extract: t.Optional(JobConfigurationExtractSchema),
  jobTimeoutMs: t.Optional(
    t.String({
      description:
        'Optional. Job timeout in milliseconds. If this time limit is exceeded, BigQuery might attempt to stop the job.',
    }),
  ),
  jobType: t.Optional(
    t.String({
      description:
        'Output only. The type of the job. Can be QUERY, LOAD, EXTRACT, COPY or UNKNOWN.',
    }),
  ),
  labels: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'The labels associated with this job. You can use these to organize and group your jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
    }),
  ),
  load: t.Optional(JobConfigurationLoadSchema),
  query: t.Optional(JobConfigurationQuerySchema),
})

export const JobCreationReasonSchema = t.Object(
  {
    code: t.ReadonlyOptional(
      t.UnionEnum(['CODE_UNSPECIFIED', 'REQUESTED', 'LONG_RUNNING', 'LARGE_RESULTS', 'OTHER'], {
        description: 'Output only. Specifies the high level reason why a Job was created.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Reason about why a Job was created from a [`jobs.query`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/query) method when used with `JOB_CREATION_OPTIONAL` Job creation mode. For [`jobs.insert`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/insert) method calls it will always be `REQUESTED`. This feature is not yet available. Jobs will always be created.',
  },
)

export const JobStatistics5Schema = t.Object(
  {
    copiedLogicalBytes: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Number of logical bytes copied to the destination table.',
        readOnly: true,
      }),
    ),
    copiedRows: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Number of rows copied to the destination table.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Statistics for a copy job.' },
)

export const QueryTimelineSampleSchema = t.Object(
  {
    activeUnits: t.Optional(
      t.String({
        description:
          'Total number of active workers. This does not correspond directly to slot usage. This is the largest value observed since the last sample.',
      }),
    ),
    completedUnits: t.Optional(
      t.String({ description: 'Total parallel units of work completed by this query.' }),
    ),
    elapsedMs: t.Optional(
      t.String({ description: 'Milliseconds elapsed since the start of query execution.' }),
    ),
    estimatedRunnableUnits: t.Optional(
      t.String({
        description:
          'Units of work that can be scheduled immediately. Providing additional slots for these units of work will accelerate the query, if no other query in the reservation needs additional slots.',
      }),
    ),
    pendingUnits: t.Optional(
      t.String({
        description:
          'Total units of work remaining for the query. This number can be revised (increased or decreased) while the query is running.',
      }),
    ),
    totalSlotMs: t.Optional(t.String({ description: 'Cumulative slot-ms consumed by the query.' })),
  },
  { description: 'Summary of the state of query execution at a given time.' },
)

export const JobStatistics4Schema = t.Object(
  {
    destinationUriFileCounts: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          "Output only. Number of files per destination URI or URI pattern specified in the extract configuration. These values will be in the same order as the URIs specified in the 'destinationUris' field.",
        readOnly: true,
      }),
    ),
    inputBytes: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Number of user bytes extracted into the result. This is the byte count as computed by BigQuery for billing purposes and doesn't have any relationship with the number of actual result bytes extracted in the desired format.",
        readOnly: true,
      }),
    ),
    timeline: t.ReadonlyOptional(
      t.Array(QueryTimelineSampleSchema, {
        description: 'Output only. Describes a timeline of job execution.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Statistics for an extract job.' },
)

export const JobStatistics3Schema = t.Object(
  {
    badRecords: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The number of bad records encountered. Note that if the job has failed because of more bad records encountered than the maximum allowed in the load job configuration, then this number can be less than the total number of bad records present in the input data.',
        readOnly: true,
      }),
    ),
    inputFileBytes: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Number of bytes of source data in a load job.',
        readOnly: true,
      }),
    ),
    inputFiles: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Number of source files in a load job.',
        readOnly: true,
      }),
    ),
    outputBytes: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Size of the loaded data in bytes. Note that while a load job is in the running state, this value may change.',
        readOnly: true,
      }),
    ),
    outputRows: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Number of rows imported in a load job. Note that while an import job is in the running state, this value may change.',
        readOnly: true,
      }),
    ),
    timeline: t.ReadonlyOptional(
      t.Array(QueryTimelineSampleSchema, {
        description: 'Output only. Describes a timeline of job execution.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Statistics for a load job.' },
)

export const RowAccessPolicyReferenceSchema = t.Object(
  {
    datasetId: t.Optional(
      t.String({
        description: 'Required. The ID of the dataset containing this row access policy.',
      }),
    ),
    policyId: t.Optional(
      t.String({
        description:
          'Required. The ID of the row access policy. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 256 characters.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description: 'Required. The ID of the project containing this row access policy.',
      }),
    ),
    tableId: t.Optional(
      t.String({ description: 'Required. The ID of the table containing this row access policy.' }),
    ),
  },
  { description: 'Id path of a row access policy.' },
)

export const LoadQueryStatisticsSchema = t.Object(
  {
    badRecords: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The number of bad records encountered while processing a LOAD query. Note that if the job has failed because of more bad records encountered than the maximum allowed in the load job configuration, then this number can be less than the total number of bad records present in the input data.',
        readOnly: true,
      }),
    ),
    bytesTransferred: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. This field is deprecated. The number of bytes of source data copied over the network for a `LOAD` query. `transferred_bytes` has the canonical value for physical transferred bytes, which is used for BigQuery Omni billing.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    inputFileBytes: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Number of bytes of source data in a LOAD query.',
        readOnly: true,
      }),
    ),
    inputFiles: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Number of source files in a LOAD query.',
        readOnly: true,
      }),
    ),
    outputBytes: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Size of the loaded data in bytes. Note that while a LOAD query is in the running state, this value may change.',
        readOnly: true,
      }),
    ),
    outputRows: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Number of rows imported in a LOAD query. Note that while a LOAD query is in the running state, this value may change.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Statistics for a LOAD query.' },
)

export const MaterializedViewSchema = t.Object(
  {
    chosen: t.Optional(
      t.Boolean({
        description:
          'Whether the materialized view is chosen for the query. A materialized view can be chosen to rewrite multiple parts of the same query. If a materialized view is chosen to rewrite any part of the query, then this field is true, even if the materialized view was not chosen to rewrite others parts.',
      }),
    ),
    estimatedBytesSaved: t.Optional(
      t.String({
        description:
          'If present, specifies a best-effort estimation of the bytes saved by using the materialized view rather than its base tables.',
      }),
    ),
    rejectedReason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'If present, specifies the reason why the materialized view was not chosen for the query.',
          default: undefined,
        },
      ),
    ),
    tableReference: t.Optional(TableReferenceSchema),
  },
  { description: 'A materialized view considered for a query job.' },
)

export const MaterializedViewStatisticsSchema = t.Object(
  {
    materializedView: t.Optional(
      t.Array(MaterializedViewSchema, {
        description:
          'Materialized views considered for the query job. Only certain materialized views are used. For a detailed list, see the child message. If many materialized views are considered, then the list might be incomplete.',
      }),
    ),
  },
  { description: 'Statistics of materialized views considered in a query job.' },
)

export const TableMetadataCacheUsageSchema = t.Object(
  {
    explanation: t.Optional(
      t.String({
        description: 'Free form human-readable reason metadata caching was unused for the job.',
      }),
    ),
    tableReference: t.Optional(TableReferenceSchema),
    tableType: t.Optional(
      t.String({
        description: '[Table type](/bigquery/docs/reference/rest/v2/tables#Table.FIELDS.type).',
      }),
    ),
    unusedReason: t.Optional(
      t.UnionEnum(
        [
          'UNUSED_REASON_UNSPECIFIED',
          'EXCEEDED_MAX_STALENESS',
          'METADATA_CACHING_NOT_ENABLED',
          'OTHER_REASON',
        ],
        { description: 'Reason for not using metadata caching for the table.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Table level detail on the usage of metadata caching. Only set for Metadata caching eligible tables referenced in the query.',
  },
)

export const MetadataCacheStatisticsSchema = t.Object(
  {
    tableMetadataCacheUsage: t.Optional(
      t.Array(TableMetadataCacheUsageSchema, {
        description: 'Set for the Metadata caching eligible tables referenced in the query.',
      }),
    ),
  },
  { description: 'Statistics for metadata caching in BigLake tables.' },
)

export const MlStatisticsSchema = t.Object(
  {
    hparamTrials: t.ReadonlyOptional(
      t.Array(HparamTuningTrialSchema, {
        description:
          'Output only. Trials of a [hyperparameter tuning job](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) sorted by trial_id.',
        readOnly: true,
      }),
    ),
    iterationResults: t.Optional(
      t.Array(IterationResultSchema, {
        description:
          'Results for all completed iterations. Empty for [hyperparameter tuning jobs](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview).',
      }),
    ),
    maxIterations: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Maximum number of iterations specified as max_iterations in the 'CREATE MODEL' query. The actual number of iterations may be less than this number due to early stop.",
        readOnly: true,
      }),
    ),
    modelType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. The type of the model that is being trained.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    trainingType: t.ReadonlyOptional(
      t.UnionEnum(['TRAINING_TYPE_UNSPECIFIED', 'SINGLE_TRAINING', 'HPARAM_TUNING'], {
        description: 'Output only. Training type of the job.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Job statistics specific to a BigQuery ML training job.' },
)

export const StagePerformanceChangeInsightSchema = t.Object(
  {
    inputDataChange: t.ReadonlyOptional(InputDataChangeSchema),
    stageId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The stage id that the insight mapped to.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Performance insights compared to the previous executions for a specific stage.' },
)

export const StagePerformanceStandaloneInsightSchema = t.Object(
  {
    biEngineReasons: t.ReadonlyOptional(
      t.Array(BiEngineReasonSchema, {
        description:
          'Output only. If present, the stage had the following reasons for being disqualified from BI Engine execution.',
        readOnly: true,
      }),
    ),
    highCardinalityJoins: t.ReadonlyOptional(
      t.Array(HighCardinalityJoinSchema, {
        description: 'Output only. High cardinality joins in the stage.',
        readOnly: true,
      }),
    ),
    insufficientShuffleQuota: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. True if the stage has insufficient shuffle quota.',
        readOnly: true,
      }),
    ),
    slotContention: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. True if the stage has a slot contention issue.',
        readOnly: true,
      }),
    ),
    stageId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The stage id that the insight mapped to.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Standalone performance insights for a specific stage.' },
)

export const PerformanceInsightsSchema = t.Object(
  {
    avgPreviousExecutionMs: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Average execution ms of previous runs. Indicates the job ran slow compared to previous executions. To find previous executions, use INFORMATION_SCHEMA tables and filter jobs with same query hash.',
        readOnly: true,
      }),
    ),
    stagePerformanceChangeInsights: t.ReadonlyOptional(
      t.Array(StagePerformanceChangeInsightSchema, {
        description:
          'Output only. Query stage performance insights compared to previous runs, for diagnosing performance regression.',
        readOnly: true,
      }),
    ),
    stagePerformanceStandaloneInsights: t.ReadonlyOptional(
      t.Array(StagePerformanceStandaloneInsightSchema, {
        description:
          'Output only. Standalone query stage performance insights, for exploring potential improvements.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Performance insights for the job.' },
)

export const QueryInfoSchema = t.Object(
  {
    optimizationDetails: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Output only. Information about query optimizations.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Query optimization information for a QUERY job.' },
)

export const SearchStatisticsSchema = t.Object(
  {
    indexUnusedReasons: t.Optional(
      t.Array(IndexUnusedReasonSchema, {
        description:
          'When `indexUsageMode` is `UNUSED` or `PARTIALLY_USED`, this field explains why indexes were not used in all or part of the search query. If `indexUsageMode` is `FULLY_USED`, this field is not populated.',
      }),
    ),
    indexUsageMode: t.Optional(
      t.UnionEnum(['INDEX_USAGE_MODE_UNSPECIFIED', 'UNUSED', 'PARTIALLY_USED', 'FULLY_USED'], {
        description: 'Specifies the index usage mode for the query.',
        default: undefined,
      }),
    ),
  },
  { description: 'Statistics for a search query. Populated as part of JobStatistics2.' },
)

export const SparkLoggingInfoSchema = t.Object(
  {
    projectId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Project ID where the Spark logs were written.',
        readOnly: true,
      }),
    ),
    resourceType: t.ReadonlyOptional(
      t.String({ description: 'Output only. Resource type used for logging.', readOnly: true }),
    ),
  },
  { description: 'Spark job logs can be filtered by these fields in Cloud Logging.' },
)

export const SparkStatisticsSchema = t.Object(
  {
    endpoints: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        description:
          'Output only. Endpoints returned from Dataproc. Key list: - history_server_endpoint: A link to Spark job UI.',
        readOnly: true,
      }),
    ),
    gcsStagingBucket: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The Google Cloud Storage bucket that is used as the default filesystem by the Spark application. This fields is only filled when the Spark procedure uses the INVOKER security mode. It is inferred from the system variable @@spark_proc_properties.staging_bucket if it is provided. Otherwise, BigQuery creates a default staging bucket for the job and returns the bucket name in this field. Example: * `gs://[bucket_name]`',
        readOnly: true,
      }),
    ),
    kmsKeyName: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The Cloud KMS encryption key that is used to protect the resources created by the Spark job. If the Spark procedure uses DEFINER security mode, the Cloud KMS key is inferred from the Spark connection associated with the procedure if it is provided. Otherwise the key is inferred from the default key of the Spark connection's project if the CMEK organization policy is enforced. If the Spark procedure uses INVOKER security mode, the Cloud KMS encryption key is inferred from the system variable @@spark_proc_properties.kms_key_name if it is provided. Otherwise, the key is inferred fromt he default key of the BigQuery job's project if the CMEK organization policy is enforced. Example: * `projects/[kms_project_id]/locations/[region]/keyRings/[key_region]/cryptoKeys/[key]`",
        readOnly: true,
      }),
    ),
    loggingInfo: t.ReadonlyOptional(SparkLoggingInfoSchema),
    sparkJobId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Spark job ID if a Spark job is created successfully.',
        readOnly: true,
      }),
    ),
    sparkJobLocation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Location where the Spark job is executed. A location is selected by BigQueury for jobs configured to run in a multi-region.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Statistics for a BigSpark query. Populated as part of JobStatistics2' },
)

export const VectorSearchStatisticsSchema = t.Object(
  {
    indexUnusedReasons: t.Optional(
      t.Array(IndexUnusedReasonSchema, {
        description:
          'When `indexUsageMode` is `UNUSED` or `PARTIALLY_USED`, this field explains why indexes were not used in all or part of the vector search query. If `indexUsageMode` is `FULLY_USED`, this field is not populated.',
      }),
    ),
    indexUsageMode: t.Optional(
      t.UnionEnum(['INDEX_USAGE_MODE_UNSPECIFIED', 'UNUSED', 'PARTIALLY_USED', 'FULLY_USED'], {
        description: 'Specifies the index usage mode for the query.',
        default: undefined,
      }),
    ),
  },
  { description: 'Statistics for a vector search query. Populated as part of JobStatistics2.' },
)

export const JobStatistics2Schema = t.Object(
  {
    biEngineStatistics: t.ReadonlyOptional(BiEngineStatisticsSchema),
    billingTier: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. Billing tier for the job. This is a BigQuery-specific concept which is not related to the Google Cloud notion of "free tier". The value here is a measure of the query\'s resource consumption relative to the amount of data scanned. For on-demand queries, the limit is 100, and all queries within this limit are billed at the standard on-demand rates. On-demand queries that exceed this limit will fail with a billingTierLimitExceeded error.',
        readOnly: true,
      }),
    ),
    cacheHit: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether the query result was fetched from the query cache.',
        readOnly: true,
      }),
    ),
    dclTargetDataset: t.ReadonlyOptional(DatasetReferenceSchema),
    dclTargetTable: t.ReadonlyOptional(TableReferenceSchema),
    dclTargetView: t.ReadonlyOptional(TableReferenceSchema),
    ddlAffectedRowAccessPolicyCount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The number of row access policies affected by a DDL statement. Present only for DROP ALL ROW ACCESS POLICIES queries.',
        readOnly: true,
      }),
    ),
    ddlDestinationTable: t.ReadonlyOptional(TableReferenceSchema),
    ddlOperationPerformed: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The DDL operation performed, possibly dependent on the pre-existence of the DDL target.',
        readOnly: true,
      }),
    ),
    ddlTargetDataset: t.ReadonlyOptional(DatasetReferenceSchema),
    ddlTargetRoutine: t.ReadonlyOptional(RoutineReferenceSchema),
    ddlTargetRowAccessPolicy: t.ReadonlyOptional(RowAccessPolicyReferenceSchema),
    ddlTargetTable: t.ReadonlyOptional(TableReferenceSchema),
    dmlStats: t.ReadonlyOptional(DmlStatisticsSchema),
    estimatedBytesProcessed: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The original estimate of bytes processed for the job.',
        readOnly: true,
      }),
    ),
    exportDataStatistics: t.ReadonlyOptional(ExportDataStatisticsSchema),
    externalServiceCosts: t.ReadonlyOptional(
      t.Array(ExternalServiceCostSchema, {
        description:
          'Output only. Job cost breakdown as bigquery internal cost and external service costs.',
        readOnly: true,
      }),
    ),
    loadQueryStatistics: t.ReadonlyOptional(LoadQueryStatisticsSchema),
    materializedViewStatistics: t.ReadonlyOptional(MaterializedViewStatisticsSchema),
    metadataCacheStatistics: t.ReadonlyOptional(MetadataCacheStatisticsSchema),
    mlStatistics: t.ReadonlyOptional(MlStatisticsSchema),
    modelTraining: t.Optional(BigQueryModelTrainingSchema),
    modelTrainingCurrentIteration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Deprecated.',
      }),
    ),
    modelTrainingExpectedTotalIteration: t.Optional(t.String({ description: 'Deprecated.' })),
    numDmlAffectedRows: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
        readOnly: true,
      }),
    ),
    performanceInsights: t.ReadonlyOptional(PerformanceInsightsSchema),
    queryInfo: t.ReadonlyOptional(QueryInfoSchema),
    queryPlan: t.ReadonlyOptional(
      t.Array(ExplainQueryStageSchema, {
        description: 'Output only. Describes execution plan for the query.',
        readOnly: true,
      }),
    ),
    referencedRoutines: t.ReadonlyOptional(
      t.Array(RoutineReferenceSchema, {
        description: 'Output only. Referenced routines for the job.',
        readOnly: true,
      }),
    ),
    referencedTables: t.ReadonlyOptional(
      t.Array(TableReferenceSchema, {
        description:
          'Output only. Referenced tables for the job. Queries that reference more than 50 tables will not have a complete list.',
        readOnly: true,
      }),
    ),
    reservationUsage: t.ReadonlyOptional(
      t.Array(
        t.Object(
          {
            name: t.Optional(
              t.String({
                description: 'Reservation name or "unreserved" for on-demand resources usage.',
              }),
            ),
            slotMs: t.Optional(
              t.String({
                description:
                  'Total slot milliseconds used by the reservation for a particular job.',
              }),
            ),
          },
          { description: 'Job resource usage breakdown by reservation.' },
        ),
        {
          description:
            'Output only. Job resource usage breakdown by reservation. This field reported misleading information and will no longer be populated.',
          readOnly: true,
          deprecated: true,
        },
      ),
    ),
    schema: t.ReadonlyOptional(TableSchemaSchema),
    searchStatistics: t.ReadonlyOptional(SearchStatisticsSchema),
    sparkStatistics: t.ReadonlyOptional(SparkStatisticsSchema),
    statementType: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The type of query statement, if valid. Possible values: * `SELECT`: [`SELECT`](/bigquery/docs/reference/standard-sql/query-syntax#select_list) statement. * `ASSERT`: [`ASSERT`](/bigquery/docs/reference/standard-sql/debugging-statements#assert) statement. * `INSERT`: [`INSERT`](/bigquery/docs/reference/standard-sql/dml-syntax#insert_statement) statement. * `UPDATE`: [`UPDATE`](/bigquery/docs/reference/standard-sql/query-syntax#update_statement) statement. * `DELETE`: [`DELETE`](/bigquery/docs/reference/standard-sql/data-manipulation-language) statement. * `MERGE`: [`MERGE`](/bigquery/docs/reference/standard-sql/data-manipulation-language) statement. * `CREATE_TABLE`: [`CREATE TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_table_statement) statement, without `AS SELECT`. * `CREATE_TABLE_AS_SELECT`: [`CREATE TABLE AS SELECT`](/bigquery/docs/reference/standard-sql/data-definition-language#query_statement) statement. * `CREATE_VIEW`: [`CREATE VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#create_view_statement) statement. * `CREATE_MODEL`: [`CREATE MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-create#create_model_statement) statement. * `CREATE_MATERIALIZED_VIEW`: [`CREATE MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#create_materialized_view_statement) statement. * `CREATE_FUNCTION`: [`CREATE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#create_function_statement) statement. * `CREATE_TABLE_FUNCTION`: [`CREATE TABLE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#create_table_function_statement) statement. * `CREATE_PROCEDURE`: [`CREATE PROCEDURE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_procedure) statement. * `CREATE_ROW_ACCESS_POLICY`: [`CREATE ROW ACCESS POLICY`](/bigquery/docs/reference/standard-sql/data-definition-language#create_row_access_policy_statement) statement. * `CREATE_SCHEMA`: [`CREATE SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#create_schema_statement) statement. * `CREATE_SNAPSHOT_TABLE`: [`CREATE SNAPSHOT TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_snapshot_table_statement) statement. * `CREATE_SEARCH_INDEX`: [`CREATE SEARCH INDEX`](/bigquery/docs/reference/standard-sql/data-definition-language#create_search_index_statement) statement. * `DROP_TABLE`: [`DROP TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_table_statement) statement. * `DROP_EXTERNAL_TABLE`: [`DROP EXTERNAL TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_external_table_statement) statement. * `DROP_VIEW`: [`DROP VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_view_statement) statement. * `DROP_MODEL`: [`DROP MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-drop-model) statement. * `DROP_MATERIALIZED_VIEW`: [`DROP MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_materialized_view_statement) statement. * `DROP_FUNCTION` : [`DROP FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_function_statement) statement. * `DROP_TABLE_FUNCTION` : [`DROP TABLE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_table_function) statement. * `DROP_PROCEDURE`: [`DROP PROCEDURE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_procedure_statement) statement. * `DROP_SEARCH_INDEX`: [`DROP SEARCH INDEX`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_search_index) statement. * `DROP_SCHEMA`: [`DROP SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_schema_statement) statement. * `DROP_SNAPSHOT_TABLE`: [`DROP SNAPSHOT TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_snapshot_table_statement) statement. * `DROP_ROW_ACCESS_POLICY`: [`DROP [ALL] ROW ACCESS POLICY|POLICIES`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_row_access_policy_statement) statement. * `ALTER_TABLE`: [`ALTER TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_table_set_options_statement) statement. * `ALTER_VIEW`: [`ALTER VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_view_set_options_statement) statement. * `ALTER_MATERIALIZED_VIEW`: [`ALTER MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_materialized_view_set_options_statement) statement. * `ALTER_SCHEMA`: [`ALTER SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#aalter_schema_set_options_statement) statement. * `SCRIPT`: [`SCRIPT`](/bigquery/docs/reference/standard-sql/procedural-language). * `TRUNCATE_TABLE`: [`TRUNCATE TABLE`](/bigquery/docs/reference/standard-sql/dml-syntax#truncate_table_statement) statement. * `CREATE_EXTERNAL_TABLE`: [`CREATE EXTERNAL TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_external_table_statement) statement. * `EXPORT_DATA`: [`EXPORT DATA`](/bigquery/docs/reference/standard-sql/other-statements#export_data_statement) statement. * `EXPORT_MODEL`: [`EXPORT MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-export-model) statement. * `LOAD_DATA`: [`LOAD DATA`](/bigquery/docs/reference/standard-sql/other-statements#load_data_statement) statement. * `CALL`: [`CALL`](/bigquery/docs/reference/standard-sql/procedural-language#call) statement.',
        readOnly: true,
      }),
    ),
    timeline: t.ReadonlyOptional(
      t.Array(QueryTimelineSampleSchema, {
        description: 'Output only. Describes a timeline of job execution.',
        readOnly: true,
      }),
    ),
    totalBytesBilled: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. If the project is configured to use on-demand pricing, then this field contains the total bytes billed for the job. If the project is configured to use flat-rate pricing, then you are not billed for bytes and this field is informational only.',
        readOnly: true,
      }),
    ),
    totalBytesProcessed: t.ReadonlyOptional(
      t.String({ description: 'Output only. Total bytes processed for the job.', readOnly: true }),
    ),
    totalBytesProcessedAccuracy: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. For dry-run jobs, totalBytesProcessed is an estimate and this field specifies the accuracy of the estimate. Possible values can be: UNKNOWN: accuracy of the estimate is unknown. PRECISE: estimate is precise. LOWER_BOUND: estimate is lower bound of what the query would cost. UPPER_BOUND: estimate is upper bound of what the query would cost.',
        readOnly: true,
      }),
    ),
    totalPartitionsProcessed: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Total number of partitions processed from all partitioned tables referenced in the job.',
        readOnly: true,
      }),
    ),
    totalSlotMs: t.ReadonlyOptional(
      t.String({ description: 'Output only. Slot-milliseconds for the job.', readOnly: true }),
    ),
    transferredBytes: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Total bytes transferred for cross-cloud queries such as Cross Cloud Transfer and CREATE TABLE AS SELECT (CTAS).',
        readOnly: true,
      }),
    ),
    undeclaredQueryParameters: t.ReadonlyOptional(
      t.Array(QueryParameterSchema, {
        description:
          'Output only. GoogleSQL only: list of undeclared query parameters detected during a dry run validation.',
        readOnly: true,
      }),
    ),
    vectorSearchStatistics: t.ReadonlyOptional(VectorSearchStatisticsSchema),
  },
  { description: 'Statistics for a query job.' },
)

export const RowLevelSecurityStatisticsSchema = t.Object(
  {
    rowLevelSecurityApplied: t.Optional(
      t.Boolean({ description: 'Whether any accessed data was protected by row access policies.' }),
    ),
  },
  { description: 'Statistics for row-level security.' },
)

export const ScriptStackFrameSchema = t.Object(
  {
    endColumn: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. One-based end column.',
        readOnly: true,
      }),
    ),
    endLine: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. One-based end line.',
        readOnly: true,
      }),
    ),
    procedureId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the active procedure, empty if in a top-level script.',
        readOnly: true,
      }),
    ),
    startColumn: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. One-based start column.',
        readOnly: true,
      }),
    ),
    startLine: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. One-based start line.',
        readOnly: true,
      }),
    ),
    text: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Text of the current statement/expression.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents the location of the statement/expression being evaluated. Line and column numbers are defined as follows: - Line and column numbers start with one. That is, line 1 column 1 denotes the start of the script. - When inside a stored procedure, all line/column numbers are relative to the procedure body, not the script in which the procedure was defined. - Start/end positions exclude leading/trailing comments and whitespace. The end position always ends with a ";", when present. - Multi-byte Unicode characters are treated as just one column. - If the original script (or procedure definition) contains TAB characters, a tab "snaps" the indentation forward to the nearest multiple of 8 characters, plus 1. For example, a TAB on column 1, 2, 3, 4, 5, 6 , or 8 will advance the next character to column 9. A TAB on column 9, 10, 11, 12, 13, 14, 15, or 16 will advance the next character to column 17.',
  },
)

export const ScriptStatisticsSchema = t.Object(
  {
    evaluationKind: t.Optional(
      t.UnionEnum(['EVALUATION_KIND_UNSPECIFIED', 'STATEMENT', 'EXPRESSION'], {
        description: 'Whether this child job was a statement or expression.',
        default: undefined,
      }),
    ),
    stackFrames: t.Optional(
      t.Array(ScriptStackFrameSchema, {
        description:
          'Stack trace showing the line/column/procedure name of each frame on the stack at the point where the current evaluation happened. The leaf frame is first, the primary script is last. Never empty.',
      }),
    ),
  },
  { description: 'Job statistics specific to the child job of a script.' },
)

export const SessionInfoSchema = t.Object(
  {
    sessionId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The id of the session.', readOnly: true }),
    ),
  },
  { description: '[Preview] Information related to sessions.' },
)

export const TransactionInfoSchema = t.Object(
  {
    transactionId: t.ReadonlyOptional(
      t.String({ description: 'Output only. [Alpha] Id of the transaction.', readOnly: true }),
    ),
  },
  { description: '[Alpha] Information of a multi-statement transaction.' },
)

export const JobStatisticsSchema = t.Object(
  {
    completionRatio: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Output only. [TrustedTester] Job progress (0.0 -> 1.0) for LOAD and EXTRACT jobs.',
        readOnly: true,
      }),
    ),
    copy: t.ReadonlyOptional(JobStatistics5Schema),
    creationTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Creation time of this job, in milliseconds since the epoch. This field will be present on all jobs.',
        readOnly: true,
      }),
    ),
    dataMaskingStatistics: t.ReadonlyOptional(DataMaskingStatisticsSchema),
    endTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. End time of this job, in milliseconds since the epoch. This field will be present whenever a job is in the DONE state.',
        readOnly: true,
      }),
    ),
    extract: t.ReadonlyOptional(JobStatistics4Schema),
    finalExecutionDurationMs: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The duration in milliseconds of the execution of the final attempt of this job, as BigQuery may internally re-attempt to execute the job.',
        readOnly: true,
      }),
    ),
    load: t.ReadonlyOptional(JobStatistics3Schema),
    numChildJobs: t.ReadonlyOptional(
      t.String({ description: 'Output only. Number of child jobs executed.', readOnly: true }),
    ),
    parentJobId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. If this is a child job, specifies the job ID of the parent.',
        readOnly: true,
      }),
    ),
    query: t.ReadonlyOptional(JobStatistics2Schema),
    quotaDeferments: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: "Output only. Quotas which delayed this job's start time.",
        readOnly: true,
      }),
    ),
    reservationUsage: t.ReadonlyOptional(
      t.Array(
        t.Object(
          {
            name: t.Optional(
              t.String({
                description: 'Reservation name or "unreserved" for on-demand resources usage.',
              }),
            ),
            slotMs: t.Optional(
              t.String({
                description:
                  'Total slot milliseconds used by the reservation for a particular job.',
              }),
            ),
          },
          { description: 'Job resource usage breakdown by reservation.' },
        ),
        {
          description:
            'Output only. Job resource usage breakdown by reservation. This field reported misleading information and will no longer be populated.',
          readOnly: true,
          deprecated: true,
        },
      ),
    ),
    reservation_id: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the primary reservation assigned to this job. Note that this could be different than reservations reported in the reservation usage field if parent reservations were used to execute this job.',
        readOnly: true,
      }),
    ),
    rowLevelSecurityStatistics: t.ReadonlyOptional(RowLevelSecurityStatisticsSchema),
    scriptStatistics: t.ReadonlyOptional(ScriptStatisticsSchema),
    sessionInfo: t.ReadonlyOptional(SessionInfoSchema),
    startTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Start time of this job, in milliseconds since the epoch. This field will be present when the job transitions from the PENDING state to either RUNNING or DONE.',
        readOnly: true,
      }),
    ),
    totalBytesProcessed: t.ReadonlyOptional(
      t.String({ description: 'Output only. Total bytes processed for the job.', readOnly: true }),
    ),
    totalSlotMs: t.ReadonlyOptional(
      t.String({ description: 'Output only. Slot-milliseconds for the job.', readOnly: true }),
    ),
    transactionInfo: t.ReadonlyOptional(TransactionInfoSchema),
  },
  { description: 'Statistics for a single job execution.' },
)

export const JobStatusSchema = t.Object({
  errorResult: t.ReadonlyOptional(ErrorProtoSchema),
  errors: t.ReadonlyOptional(
    t.Array(ErrorProtoSchema, {
      description:
        'Output only. The first errors encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has not completed or was unsuccessful.',
      readOnly: true,
    }),
  ),
  state: t.ReadonlyOptional(
    t.String({
      description:
        "Output only. Running state of the job. Valid states include 'PENDING', 'RUNNING', and 'DONE'.",
      readOnly: true,
    }),
  ),
})

export const JobSchema = t.Object({
  configuration: t.Optional(JobConfigurationSchema),
  etag: t.ReadonlyOptional(
    t.String({ description: 'Output only. A hash of this resource.', readOnly: true }),
  ),
  id: t.ReadonlyOptional(
    t.String({ description: 'Output only. Opaque ID field of the job.', readOnly: true }),
  ),
  jobCreationReason: t.ReadonlyOptional(JobCreationReasonSchema),
  jobReference: t.Optional(JobReferenceSchema),
  kind: t.ReadonlyOptional(
    t.String({
      description: 'Output only. The type of the resource.',
      default: 'bigquery#job',
      readOnly: true,
    }),
  ),
  principal_subject: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. [Full-projection-only] String representation of identity of requesting party. Populated for both first- and third-party identities. Only present for APIs that support third-party identities.',
      readOnly: true,
    }),
  ),
  selfLink: t.ReadonlyOptional(
    t.String({
      description: 'Output only. A URL that can be used to access the resource again.',
      readOnly: true,
    }),
  ),
  statistics: t.ReadonlyOptional(JobStatisticsSchema),
  status: t.ReadonlyOptional(JobStatusSchema),
  user_email: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Email address of the user who ran the job.',
      readOnly: true,
    }),
  ),
})

export const JobCancelResponseSchema = t.Object(
  {
    job: t.Optional(JobSchema),
    kind: t.Optional(
      t.String({
        description: 'The resource type of the response.',
        default: 'bigquery#jobCancelResponse',
      }),
    ),
  },
  { description: 'Describes format of a jobs cancellation response.' },
)

export const JobListSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'A hash of this page of results.' })),
    jobs: t.Optional(
      t.Array(
        t.Object(
          {
            configuration: t.Optional(JobConfigurationSchema),
            errorResult: t.Optional(ErrorProtoSchema),
            id: t.Optional(t.String({ description: 'Unique opaque ID of the job.' })),
            jobReference: t.Optional(JobReferenceSchema),
            kind: t.Optional(t.String({ description: 'The resource type.' })),
            principal_subject: t.Optional(
              t.String({
                description:
                  '[Full-projection-only] String representation of identity of requesting party. Populated for both first- and third-party identities. Only present for APIs that support third-party identities.',
              }),
            ),
            state: t.Optional(
              t.String({
                description:
                  'Running state of the job. When the state is DONE, errorResult can be checked to determine whether the job succeeded or failed.',
              }),
            ),
            statistics: t.ReadonlyOptional(JobStatisticsSchema),
            status: t.Optional(JobStatusSchema),
            user_email: t.Optional(
              t.String({
                description: '[Full-projection-only] Email address of the user who ran the job.',
              }),
            ),
          },
          {
            description:
              'ListFormatJob is a partial projection of job information returned as part of a jobs.list response.',
          },
        ),
        { description: 'List of jobs that were requested.' },
      ),
    ),
    kind: t.Optional(
      t.String({ description: 'The resource type of the response.', default: 'bigquery#jobList' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to request the next page of results.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of skipped locations that were unreachable. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations. Example: "europe-west5"',
      }),
    ),
  },
  { description: 'JobList is the response format for a jobs.list call.' },
)

export const JsonValueSchema = t.Unknown()

export const JsonObjectSchema = t.Record(t.String(), JsonValueSchema, {
  description: 'Represents a single JSON object.',
})

export const RemoteModelInfoSchema = t.Object(
  {
    connection: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Fully qualified name of the user-provided connection object of the remote model. Format: ```"projects/{project_id}/locations/{location_id}/connections/{connection_id}"```',
        readOnly: true,
      }),
    ),
    endpoint: t.ReadonlyOptional(
      t.String({ description: 'Output only. The endpoint for remote model.', readOnly: true }),
    ),
    maxBatchingRows: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Max number of rows in each batch sent to the remote service. If unset, the number of rows in each batch is set dynamically.',
        readOnly: true,
      }),
    ),
    remoteModelVersion: t.ReadonlyOptional(
      t.String({ description: 'Output only. The model version for LLM.', readOnly: true }),
    ),
    remoteServiceType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'REMOTE_SERVICE_TYPE_UNSPECIFIED',
          'CLOUD_AI_TRANSLATE_V3',
          'CLOUD_AI_VISION_V1',
          'CLOUD_AI_NATURAL_LANGUAGE_V1',
          'CLOUD_AI_SPEECH_TO_TEXT_V2',
        ],
        {
          description: 'Output only. The remote service type for remote model.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    speechRecognizer: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of the speech recognizer to use for speech recognition. The expected format is `projects/{project}/locations/{location}/recognizers/{recognizer}`. Customers can specify this field at model creation. If not specified, a default recognizer `projects/{model project}/locations/global/recognizers/_` will be used. See more details at [recognizers](https://cloud.google.com/speech-to-text/v2/docs/reference/rest/v2/projects.locations.recognizers)',
        readOnly: true,
      }),
    ),
  },
  { description: 'Remote Model Info' },
)

export const TrainingRunSchema = t.Object(
  {
    classLevelGlobalExplanations: t.ReadonlyOptional(
      t.Array(GlobalExplanationSchema, {
        description:
          'Output only. Global explanation contains the explanation of top features on the class level. Applies to classification models only.',
        readOnly: true,
      }),
    ),
    dataSplitResult: t.ReadonlyOptional(DataSplitResultSchema),
    evaluationMetrics: t.ReadonlyOptional(EvaluationMetricsSchema),
    modelLevelGlobalExplanation: t.ReadonlyOptional(GlobalExplanationSchema),
    results: t.ReadonlyOptional(
      t.Array(IterationResultSchema, {
        description: 'Output only. Output of each iteration run, results.size() <= max_iterations.',
        readOnly: true,
      }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The start time of this training run.',
        readOnly: true,
      }),
    ),
    trainingOptions: t.ReadonlyOptional(TrainingOptionsSchema),
    trainingStartTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The start time of this training run, in milliseconds since epoch.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    vertexAiModelId: t.Optional(
      t.String({
        description:
          'The model id in the [Vertex AI Model Registry](https://cloud.google.com/vertex-ai/docs/model-registry/introduction) for this training run.',
      }),
    ),
    vertexAiModelVersion: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The model version in the [Vertex AI Model Registry](https://cloud.google.com/vertex-ai/docs/model-registry/introduction) for this training run.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Information about a single training query run for the model.' },
)

export const TransformColumnSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Name of the column.', readOnly: true }),
    ),
    transformSql: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The SQL expression used in the column transform.',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(StandardSqlDataTypeSchema),
  },
  { description: 'Information about a single transform column.' },
)

export const ModelSchema = t.Object({
  bestTrialId: t.Optional(
    t.String({ description: 'The best trial_id across all training runs.', deprecated: true }),
  ),
  creationTime: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The time when this model was created, in millisecs since the epoch.',
      readOnly: true,
    }),
  ),
  defaultTrialId: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The default trial_id to use in TVFs when the trial_id is not passed in. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the best trial ID. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the smallest trial ID among all Pareto optimal trials.',
      readOnly: true,
    }),
  ),
  description: t.Optional(
    t.String({ description: 'Optional. A user-friendly description of this model.' }),
  ),
  encryptionConfiguration: t.Optional(EncryptionConfigurationSchema),
  etag: t.ReadonlyOptional(
    t.String({ description: 'Output only. A hash of this resource.', readOnly: true }),
  ),
  expirationTime: t.Optional(
    t.String({
      description:
        'Optional. The time when this model expires, in milliseconds since the epoch. If not present, the model will persist indefinitely. Expired models will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created models.',
    }),
  ),
  featureColumns: t.ReadonlyOptional(
    t.Array(StandardSqlFieldSchema, {
      description:
        'Output only. Input feature columns for the model inference. If the model is trained with TRANSFORM clause, these are the input of the TRANSFORM clause.',
      readOnly: true,
    }),
  ),
  friendlyName: t.Optional(
    t.String({ description: 'Optional. A descriptive name for this model.' }),
  ),
  hparamSearchSpaces: t.ReadonlyOptional(HparamSearchSpacesSchema),
  hparamTrials: t.ReadonlyOptional(
    t.Array(HparamTuningTrialSchema, {
      description:
        'Output only. Trials of a [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) model sorted by trial_id.',
      readOnly: true,
    }),
  ),
  labelColumns: t.ReadonlyOptional(
    t.Array(StandardSqlFieldSchema, {
      description:
        'Output only. Label columns that were used to train this model. The output of the model will have a "predicted_" prefix to these columns.',
      readOnly: true,
    }),
  ),
  labels: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'The labels associated with this model. You can use these to organize and group your models. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
    }),
  ),
  lastModifiedTime: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The time when this model was last modified, in millisecs since the epoch.',
      readOnly: true,
    }),
  ),
  location: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The geographic location where the model resides. This value is inherited from the dataset.',
      readOnly: true,
    }),
  ),
  modelReference: t.Optional(ModelReferenceSchema),
  modelType: t.ReadonlyOptional(
    t.UnionEnum(
      [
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
      ],
      {
        description: 'Output only. Type of the model resource.',
        readOnly: true,
        default: undefined,
      },
    ),
  ),
  optimalTrialIds: t.ReadonlyOptional(
    t.Array(t.String(), {
      description:
        'Output only. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it only contains the best trial. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it contains all Pareto optimal trials sorted by trial_id.',
      readOnly: true,
    }),
  ),
  remoteModelInfo: t.ReadonlyOptional(RemoteModelInfoSchema),
  trainingRuns: t.Optional(
    t.Array(TrainingRunSchema, {
      description: 'Information for all training runs in increasing order of start_time.',
    }),
  ),
  transformColumns: t.ReadonlyOptional(
    t.Array(TransformColumnSchema, {
      description:
        'Output only. This field will be populated if a TRANSFORM clause was used to train a model. TRANSFORM clause (if used) takes feature_columns as input and outputs transform_columns. transform_columns then are used to train the model.',
      readOnly: true,
    }),
  ),
})

export const ListModelsResponseSchema = t.Object(
  {
    models: t.Optional(
      t.Array(ModelSchema, {
        description:
          'Models in the requested dataset. Only the following fields are populated: model_reference, model_type, creation_time, last_modified_time and labels.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to request the next page of results.' }),
    ),
  },
  { description: 'Response format for a single page when listing BigQuery ML models.' },
)

export const RemoteFunctionOptionsSchema = t.Object(
  {
    connection: t.Optional(
      t.String({
        description:
          'Fully qualified name of the user-provided connection object which holds the authentication information to send requests to the remote service. Format: ```"projects/{projectId}/locations/{locationId}/connections/{connectionId}"```',
      }),
    ),
    endpoint: t.Optional(
      t.String({
        description:
          'Endpoint of the user-provided remote service, e.g. ```https://us-east1-my_gcf_project.cloudfunctions.net/remote_add```',
      }),
    ),
    maxBatchingRows: t.Optional(
      t.String({
        description:
          'Max number of rows in each batch sent to the remote service. If absent or if 0, BigQuery dynamically decides the number of rows in a batch.',
      }),
    ),
    userDefinedContext: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'User-defined context as a set of key/value pairs, which will be sent as function invocation context together with batched arguments in the requests to the remote service. The total number of bytes of keys and values must be less than 8KB.',
      }),
    ),
  },
  { description: 'Options for a remote user-defined function.' },
)

export const StandardSqlTableTypeSchema = t.Object(
  {
    columns: t.Optional(
      t.Array(StandardSqlFieldSchema, { description: 'The columns in this table type' }),
    ),
  },
  { description: 'A table type' },
)

export const SparkOptionsSchema = t.Object(
  {
    archiveUris: t.Optional(
      t.Array(t.String(), {
        description:
          'Archive files to be extracted into the working directory of each executor. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
      }),
    ),
    connection: t.Optional(
      t.String({
        description:
          'Fully qualified name of the user-provided Spark connection object. Format: ```"projects/{project_id}/locations/{location_id}/connections/{connection_id}"```',
      }),
    ),
    containerImage: t.Optional(
      t.String({ description: 'Custom container image for the runtime environment.' }),
    ),
    fileUris: t.Optional(
      t.Array(t.String(), {
        description:
          'Files to be placed in the working directory of each executor. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
      }),
    ),
    jarUris: t.Optional(
      t.Array(t.String(), {
        description:
          'JARs to include on the driver and executor CLASSPATH. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
      }),
    ),
    mainClass: t.Optional(
      t.String({
        description:
          'The fully qualified name of a class in jar_uris, for example, com.example.wordcount. Exactly one of main_class and main_jar_uri field should be set for Java/Scala language type.',
      }),
    ),
    mainFileUri: t.Optional(
      t.String({
        description:
          'The main file/jar URI of the Spark application. Exactly one of the definition_body field and the main_file_uri field must be set for Python. Exactly one of main_class and main_file_uri field should be set for Java/Scala language type.',
      }),
    ),
    properties: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Configuration properties as a set of key/value pairs, which will be passed on to the Spark application. For more information, see [Apache Spark](https://spark.apache.org/docs/latest/index.html) and the [procedure option list](https://cloud.google.com/bigquery/docs/reference/standard-sql/data-definition-language#procedure_option_list).',
      }),
    ),
    pyFileUris: t.Optional(
      t.Array(t.String(), {
        description:
          'Python files to be placed on the PYTHONPATH for PySpark application. Supported file types: `.py`, `.egg`, and `.zip`. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
      }),
    ),
    runtimeVersion: t.Optional(
      t.String({
        description: 'Runtime version. If not specified, the default runtime version is used.',
      }),
    ),
  },
  { description: 'Options for a user-defined Spark routine.' },
)

export const RoutineSchema = t.Object(
  {
    arguments: t.Optional(t.Array(ArgumentSchema, { description: 'Optional.' })),
    creationTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when this routine was created, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    dataGovernanceType: t.Optional(
      t.UnionEnum(['DATA_GOVERNANCE_TYPE_UNSPECIFIED', 'DATA_MASKING'], {
        description:
          'Optional. If set to `DATA_MASKING`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask).',
        default: undefined,
      }),
    ),
    definitionBody: t.Optional(
      t.String({
        description:
          'Required. The body of the routine. For functions, this is the expression in the AS clause. If language=SQL, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: `CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "\\n", y))` The definition_body is `concat(x, "\\n", y)` (\\n is not replaced with linebreak). If language=JAVASCRIPT, it is the evaluated string in the AS clause. For example, for the function created with the following statement: `CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS \'return "\\n";\\n\'` The definition_body is `return "\\n";\\n` Note that both \\n are replaced with linebreaks.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional. The description of the routine, if defined.' }),
    ),
    determinismLevel: t.Optional(
      t.UnionEnum(['DETERMINISM_LEVEL_UNSPECIFIED', 'DETERMINISTIC', 'NOT_DETERMINISTIC'], {
        description: 'Optional. The determinism level of the JavaScript UDF, if defined.',
        default: undefined,
      }),
    ),
    etag: t.ReadonlyOptional(
      t.String({ description: 'Output only. A hash of this resource.', readOnly: true }),
    ),
    importedLibraries: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.',
      }),
    ),
    language: t.Optional(
      t.UnionEnum(['LANGUAGE_UNSPECIFIED', 'SQL', 'JAVASCRIPT', 'PYTHON', 'JAVA', 'SCALA'], {
        description:
          'Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise.',
        default: undefined,
      }),
    ),
    lastModifiedTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when this routine was last modified, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    remoteFunctionOptions: t.Optional(RemoteFunctionOptionsSchema),
    returnTableType: t.Optional(StandardSqlTableTypeSchema),
    returnType: t.Optional(StandardSqlDataTypeSchema),
    routineReference: t.Optional(RoutineReferenceSchema),
    routineType: t.Optional(
      t.UnionEnum(
        [
          'ROUTINE_TYPE_UNSPECIFIED',
          'SCALAR_FUNCTION',
          'PROCEDURE',
          'TABLE_VALUED_FUNCTION',
          'AGGREGATE_FUNCTION',
        ],
        { description: 'Required. The type of routine.', default: undefined },
      ),
    ),
    securityMode: t.Optional(
      t.UnionEnum(['SECURITY_MODE_UNSPECIFIED', 'DEFINER', 'INVOKER'], {
        description:
          "Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration.",
        default: undefined,
      }),
    ),
    sparkOptions: t.Optional(SparkOptionsSchema),
    strictMode: t.Optional(
      t.Boolean({
        description:
          "Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If `strictMode` is set to `TRUE`, the procedure body is further checked for errors such as non-existent tables or columns. The `CREATE PROCEDURE` statement fails if the body fails any of these checks. If `strictMode` is set to `FALSE`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify `strictMode=FALSE` to avoid non-existent procedure errors during validation. Default value is `TRUE`.",
      }),
    ),
  },
  { description: 'A user-defined function or a stored procedure.' },
)

export const ListRoutinesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token to request the next page of results.' }),
    ),
    routines: t.Optional(
      t.Array(RoutineSchema, {
        description:
          'Routines in the requested dataset. Unless read_mask is set in the request, only the following fields are populated: etag, project_id, dataset_id, routine_id, routine_type, creation_time, last_modified_time, language, and remote_function_options.',
      }),
    ),
  },
  { description: 'Describes the format of a single result page when listing routines.' },
)

export const RowAccessPolicySchema = t.Object(
  {
    creationTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when this row access policy was created, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    etag: t.ReadonlyOptional(
      t.String({ description: 'Output only. A hash of this resource.', readOnly: true }),
    ),
    filterPredicate: t.Optional(
      t.String({
        description:
          'Required. A SQL boolean expression that represents the rows defined by this row access policy, similar to the boolean expression in a WHERE clause of a SELECT query on a table. References to other tables, routines, and temporary functions are not supported. Examples: region="EU" date_field = CAST(\'2019-9-27\' as DATE) nullable_field is not NULL numeric_field BETWEEN 1.0 AND 5.0',
      }),
    ),
    lastModifiedTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when this row access policy was last modified, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    rowAccessPolicyReference: t.Optional(RowAccessPolicyReferenceSchema),
  },
  {
    description:
      'Represents access on a subset of rows on the specified table, defined by its filter predicate. Access to the subset of rows is controlled by its IAM policy.',
  },
)

export const ListRowAccessPoliciesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token to request the next page of results.' }),
    ),
    rowAccessPolicies: t.Optional(
      t.Array(RowAccessPolicySchema, {
        description: 'Row access policies on the requested table.',
      }),
    ),
  },
  { description: 'Response message for the ListRowAccessPolicies method.' },
)

export const LocationMetadataSchema = t.Object(
  {
    legacyLocationId: t.Optional(
      t.String({
        description:
          'The legacy BigQuery location ID, e.g. “EU” for the “europe” location. This is for any API consumers that need the legacy “US” and “EU” locations.',
      }),
    ),
  },
  {
    description:
      'BigQuery-specific metadata about a location. This will be set on google.cloud.location.Location.metadata in Cloud Location API responses.',
  },
)

export const MaterializedViewDefinitionSchema = t.Object(
  {
    allowNonIncrementalDefinition: t.Optional(
      t.Boolean({
        description:
          'Optional. This option declares authors intention to construct a materialized view that will not be refreshed incrementally.',
      }),
    ),
    enableRefresh: t.Optional(
      t.Boolean({
        description:
          'Optional. Enable automatic refresh of the materialized view when the base table is updated. The default value is "true".',
      }),
    ),
    lastRefreshTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when this materialized view was last refreshed, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    maxStaleness: t.Optional(
      t.String({
        format: 'byte',
        description:
          '[Optional] Max staleness of data that could be returned when materizlized view is queried (formatted as Google SQL Interval type).',
      }),
    ),
    query: t.Optional(t.String({ description: 'Required. A query whose results are persisted.' })),
    refreshIntervalMs: t.Optional(
      t.String({
        description:
          'Optional. The maximum frequency at which this materialized view will be refreshed. The default value is "1800000" (30 minutes).',
      }),
    ),
  },
  { description: 'Definition and configuration of a materialized view.' },
)

export const MaterializedViewStatusSchema = t.Object(
  {
    lastRefreshStatus: t.ReadonlyOptional(ErrorProtoSchema),
    refreshWatermark: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Refresh watermark of materialized view. The base tables' data were collected into the materialized view cache until this time.",
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Status of a materialized view. The last refresh timestamp status is omitted here, but is present in the MaterializedViewDefinition message.',
  },
)

export const ModelDefinitionSchema = t.Object({
  modelOptions: t.Optional(
    t.Object(
      {
        labels: t.Optional(t.Array(t.String())),
        lossType: t.Optional(t.String()),
        modelType: t.Optional(t.String()),
      },
      { description: 'Deprecated.' },
    ),
  ),
  trainingRuns: t.Optional(t.Array(BqmlTrainingRunSchema, { description: 'Deprecated.' })),
})

export const PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const PrivacyPolicySchema = t.Object(
  { aggregationThresholdPolicy: t.Optional(AggregationThresholdPolicySchema) },
  {
    description:
      'Represents privacy policy that contains the privacy requirements specified by the data owner. Currently, this is only supported on views.',
  },
)

export const ProjectReferenceSchema = t.Object(
  {
    projectId: t.Optional(
      t.String({
        description:
          'Required. ID of the project. Can be either the numeric ID or the assigned ID of the project.',
      }),
    ),
  },
  { description: 'A unique reference to a project.' },
)

export const ProjectListSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'A hash of the page of results.' })),
    kind: t.Optional(
      t.String({
        description: 'The resource type of the response.',
        default: 'bigquery#projectList',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Use this token to request the next page of results.' }),
    ),
    projects: t.Optional(
      t.Array(
        t.Object(
          {
            friendlyName: t.Optional(
              t.String({
                description:
                  'A descriptive name for this project. A wrapper is used here because friendlyName can be set to the empty string.',
              }),
            ),
            id: t.Optional(t.String({ description: 'An opaque ID of this project.' })),
            kind: t.Optional(t.String({ description: 'The resource type.' })),
            numericId: t.Optional(t.String({ description: 'The numeric ID of this project.' })),
            projectReference: t.Optional(ProjectReferenceSchema),
          },
          { description: 'Information about a single project.' },
        ),
        { description: 'Projects to which the user has at least READ access.' },
      ),
    ),
    totalItems: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of projects in the page. A wrapper is used here because the field should still be in the response when the value is 0.',
      }),
    ),
  },
  { description: 'Response object of ListProjects' },
)

export const QueryRequestSchema = t.Object(
  {
    connectionProperties: t.Optional(
      t.Array(ConnectionPropertySchema, {
        description: 'Optional. Connection properties which can modify the query behavior.',
      }),
    ),
    continuous: t.Optional(
      t.Boolean({
        description:
          '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
      }),
    ),
    createSession: t.Optional(
      t.Boolean({
        description:
          "Optional. If true, creates a new session using a randomly generated session_id. If false, runs query with an existing session_id passed in ConnectionProperty, otherwise runs query in non-session mode. The session location will be set to QueryRequest.location if it is present, otherwise it's set to the default location based on existing routing logic.",
      }),
    ),
    defaultDataset: t.Optional(DatasetReferenceSchema),
    dryRun: t.Optional(
      t.Boolean({
        description:
          "Optional. If set to true, BigQuery doesn't run the job. Instead, if the query is valid, BigQuery returns statistics about the job such as how many bytes would be processed. If the query is invalid, an error returns. The default value is false.",
      }),
    ),
    formatOptions: t.Optional(DataFormatOptionsSchema),
    jobCreationMode: t.Optional(
      t.UnionEnum(
        ['JOB_CREATION_MODE_UNSPECIFIED', 'JOB_CREATION_REQUIRED', 'JOB_CREATION_OPTIONAL'],
        {
          description:
            'Optional. If not set, jobs are always required. If set, the query request will follow the behavior described JobCreationMode. This feature is not yet available. Jobs will always be created.',
          default: undefined,
        },
      ),
    ),
    kind: t.Optional(
      t.String({
        description: 'The resource type of the request.',
        default: 'bigquery#queryRequest',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The labels associated with this query. Labels can be used to organize and group query jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label keys must start with a letter and each label in the list must have a different key.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'The geographic location where the job should run. See details at https://cloud.google.com/bigquery/docs/locations#specifying_your_location.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'Optional. The maximum number of rows of data to return per page of results. Setting this flag to a small value such as 1000 and then paging through results might improve reliability when the query result set is large. In addition to this limit, responses are also limited to 10 MB. By default, there is no maximum row count, and only the byte limit applies.',
      }),
    ),
    maximumBytesBilled: t.Optional(
      t.String({
        description:
          'Optional. Limits the bytes billed for this query. Queries with bytes billed above this limit will fail (without incurring a charge). If unspecified, the project default is used.',
      }),
    ),
    parameterMode: t.Optional(
      t.String({
        description:
          'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
      }),
    ),
    preserveNulls: t.Optional(
      t.Boolean({ description: 'This property is deprecated.', deprecated: true }),
    ),
    query: t.Optional(
      t.String({
        description:
          'Required. A query string to execute, using Google Standard SQL or legacy SQL syntax. Example: "SELECT COUNT(f1) FROM myProjectId.myDatasetId.myTableId".',
      }),
    ),
    queryParameters: t.Optional(
      t.Array(QueryParameterSchema, { description: 'Query parameters for GoogleSQL queries.' }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          "Optional. A unique user provided identifier to ensure idempotent behavior for queries. Note that this is different from the job_id. It has the following properties: 1. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended. 2. Read only queries can ignore this token since they are nullipotent by definition. 3. For the purposes of idempotency ensured by the request_id, a request is considered duplicate of another only if they have the same request_id and are actually duplicates. When determining whether a request is a duplicate of another request, all parameters in the request that may affect the result are considered. For example, query, connection_properties, query_parameters, use_legacy_sql are parameters that affect the result and are considered when determining whether a request is a duplicate, but properties like timeout_ms don't affect the result and are thus not considered. Dry run query requests are never considered duplicate of another request. 4. When a duplicate mutating query request is detected, it returns: a. the results of the mutation if it completes successfully within the timeout. b. the running operation if it is still in progress at the end of the timeout. 5. Its lifetime is limited to 15 minutes. In other words, if two requests are sent with the same request_id, but more than 15 minutes apart, idempotency is not guaranteed.",
      }),
    ),
    timeoutMs: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'Optional. Optional: Specifies the maximum amount of time, in milliseconds, that the client is willing to wait for the query to complete. By default, this limit is 10 seconds (10,000 milliseconds). If the query is complete, the jobComplete field in the response is true. If the query has not yet completed, jobComplete is false. You can request a longer timeout period in the timeoutMs field. However, the call is not guaranteed to wait for the specified timeout; it typically returns after around 200 seconds (200,000 milliseconds), even if the query is not complete. If jobComplete is false, you can continue to wait for the query to complete by calling the getQueryResults method until the jobComplete field in the getQueryResults response is true.',
      }),
    ),
    useLegacySql: t.Optional(
      t.Boolean({
        description:
          "Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
        default: true,
      }),
    ),
    useQueryCache: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. The default value is true.',
        default: true,
      }),
    ),
  },
  { description: 'Describes the format of the jobs.query request.' },
)

export const QueryResponseSchema = t.Object({
  cacheHit: t.Optional(
    t.Boolean({ description: 'Whether the query result was fetched from the query cache.' }),
  ),
  dmlStats: t.ReadonlyOptional(DmlStatisticsSchema),
  errors: t.ReadonlyOptional(
    t.Array(ErrorProtoSchema, {
      description:
        'Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).',
      readOnly: true,
    }),
  ),
  jobComplete: t.Optional(
    t.Boolean({
      description:
        'Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.',
    }),
  ),
  jobCreationReason: t.Optional(JobCreationReasonSchema),
  jobReference: t.Optional(JobReferenceSchema),
  kind: t.Optional(
    t.String({ description: 'The resource type.', default: 'bigquery#queryResponse' }),
  ),
  numDmlAffectedRows: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
      readOnly: true,
    }),
  ),
  pageToken: t.Optional(
    t.String({
      description:
        'A token used for paging results. A non-empty token indicates that additional results are available. To see additional results, query the [`jobs.getQueryResults`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/getQueryResults) method. For more information, see [Paging through table data](https://cloud.google.com/bigquery/docs/paging-results).',
    }),
  ),
  queryId: t.Optional(
    t.String({
      description:
        'Query ID for the completed query. This ID will be auto-generated. This field is not yet available and it is currently not guaranteed to be populated.',
    }),
  ),
  rows: t.Optional(
    t.Array(TableRowSchema, {
      description:
        'An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above.',
    }),
  ),
  schema: t.Optional(TableSchemaSchema),
  sessionInfo: t.ReadonlyOptional(SessionInfoSchema),
  totalBytesProcessed: t.Optional(
    t.String({
      description:
        'The total number of bytes processed for this query. If this query was a dry run, this is the number of bytes that would be processed if the query were run.',
    }),
  ),
  totalRows: t.Optional(
    t.String({
      description:
        'The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results.',
    }),
  ),
})

export const SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const SnapshotDefinitionSchema = t.Object(
  {
    baseTableReference: t.Optional(TableReferenceSchema),
    snapshotTime: t.Optional(
      t.Date({
        description:
          'Required. The time at which the base table was snapshot. This value is reported in the JSON response using RFC3339 format.',
      }),
    ),
  },
  { description: 'Information about base table and snapshot time of the snapshot.' },
)

export const StreamingbufferSchema = t.Object({
  estimatedBytes: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. A lower-bound estimate of the number of bytes currently in the streaming buffer.',
      readOnly: true,
    }),
  ),
  estimatedRows: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. A lower-bound estimate of the number of rows currently in the streaming buffer.',
      readOnly: true,
    }),
  ),
  oldestEntryTime: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Contains the timestamp of the oldest entry in the streaming buffer, in milliseconds since the epoch, if the streaming buffer is available.',
      readOnly: true,
    }),
  ),
})

export const TableConstraintsSchema = t.Object(
  {
    foreignKeys: t.Optional(
      t.Array(
        t.Object(
          {
            columnReferences: t.Optional(
              t.Array(
                t.Object(
                  {
                    referencedColumn: t.Optional(
                      t.String({
                        description:
                          'Required. The column in the primary key that are referenced by the referencing_column.',
                      }),
                    ),
                    referencingColumn: t.Optional(
                      t.String({
                        description: 'Required. The column that composes the foreign key.',
                      }),
                    ),
                  },
                  { description: 'The pair of the foreign key column and primary key column.' },
                ),
                { description: 'Required. The columns that compose the foreign key.' },
              ),
            ),
            name: t.Optional(
              t.String({
                description: 'Optional. Set only if the foreign key constraint is named.',
              }),
            ),
            referencedTable: t.Optional(
              t.Object({
                datasetId: t.Optional(t.String()),
                projectId: t.Optional(t.String()),
                tableId: t.Optional(t.String()),
              }),
            ),
          },
          { description: "Represents a foreign key constraint on a table's columns." },
        ),
        {
          description:
            'Optional. Present only if the table has a foreign key. The foreign key is not enforced.',
        },
      ),
    ),
    primaryKey: t.Optional(
      t.Object(
        {
          columns: t.Optional(
            t.Array(t.String(), {
              description: 'Required. The columns that are composed of the primary key constraint.',
            }),
          ),
        },
        { description: "Represents the primary key constraint on a table's columns." },
      ),
    ),
  },
  { description: 'The TableConstraints defines the primary key and foreign key.' },
)

export const TableReplicationInfoSchema = t.Object(
  {
    replicatedSourceLastRefreshTime: t.ReadonlyOptional(
      t.String({
        description:
          'Optional. Output only. If source is a materialized view, this field signifies the last refresh time of the source.',
        readOnly: true,
      }),
    ),
    replicationError: t.ReadonlyOptional(ErrorProtoSchema),
    replicationIntervalMs: t.Optional(
      t.String({
        description:
          'Required. Specifies the interval at which the source table is polled for updates.',
      }),
    ),
    replicationStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'REPLICATION_STATUS_UNSPECIFIED',
          'ACTIVE',
          'SOURCE_DELETED',
          'PERMISSION_DENIED',
          'UNSUPPORTED_CONFIGURATION',
        ],
        {
          description: 'Optional. Output only. Replication status of configured replication.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    sourceTable: t.Optional(TableReferenceSchema),
  },
  {
    description:
      'Replication info of a table created using `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
  },
)

export const ViewDefinitionSchema = t.Object(
  {
    privacyPolicy: t.Optional(PrivacyPolicySchema),
    query: t.Optional(
      t.String({
        description: 'Required. A query that BigQuery executes when the view is referenced.',
      }),
    ),
    useExplicitColumnNames: t.Optional(
      t.Boolean({
        description:
          "True if the column names are explicitly specified. For example by using the 'CREATE VIEW v(c1, c2) AS ...' syntax. Can only be set for GoogleSQL views.",
      }),
    ),
    useLegacySql: t.Optional(
      t.Boolean({
        description:
          "Specifies whether to use BigQuery's legacy SQL for this view. The default value is true. If set to false, the view will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ Queries and views that reference this view must use the same flag value. A wrapper is used here because the default value is True.",
      }),
    ),
    userDefinedFunctionResources: t.Optional(
      t.Array(UserDefinedFunctionResourceSchema, {
        description: 'Describes user-defined function resources used in the query.',
      }),
    ),
  },
  { description: 'Describes the definition of a logical view.' },
)

export const TableSchema = t.Object({
  biglakeConfiguration: t.Optional(BigLakeConfigurationSchema),
  cloneDefinition: t.ReadonlyOptional(CloneDefinitionSchema),
  clustering: t.Optional(ClusteringSchema),
  creationTime: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The time when this table was created, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  defaultCollation: t.Optional(
    t.String({
      description:
        "Optional. Defines the default collation specification of new STRING fields in the table. During table creation or update, if a STRING field is added to this table without explicit collation specified, then the table inherits the table default collation. A change to this field affects only fields added afterwards, and does not alter the existing fields. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
    }),
  ),
  defaultRoundingMode: t.Optional(
    t.UnionEnum(['ROUNDING_MODE_UNSPECIFIED', 'ROUND_HALF_AWAY_FROM_ZERO', 'ROUND_HALF_EVEN'], {
      description:
        "Optional. Defines the default rounding mode specification of new decimal fields (NUMERIC OR BIGNUMERIC) in the table. During table creation or update, if a decimal field is added to this table without an explicit rounding mode specified, then the field inherits the table default rounding mode. Changing this field doesn't affect existing fields.",
      default: undefined,
    }),
  ),
  description: t.Optional(
    t.String({ description: 'Optional. A user-friendly description of this table.' }),
  ),
  encryptionConfiguration: t.Optional(EncryptionConfigurationSchema),
  etag: t.ReadonlyOptional(
    t.String({ description: 'Output only. A hash of this resource.', readOnly: true }),
  ),
  expirationTime: t.Optional(
    t.String({
      description:
        'Optional. The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created tables.',
    }),
  ),
  externalDataConfiguration: t.Optional(ExternalDataConfigurationSchema),
  friendlyName: t.Optional(
    t.String({ description: 'Optional. A descriptive name for this table.' }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      description: 'Output only. An opaque ID uniquely identifying the table.',
      readOnly: true,
    }),
  ),
  kind: t.Optional(
    t.String({ description: 'The type of resource ID.', default: 'bigquery#table' }),
  ),
  labels: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'The labels associated with this table. You can use these to organize and group your tables. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
    }),
  ),
  lastModifiedTime: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The time when this table was last modified, in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  location: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The geographic location where the table resides. This value is inherited from the dataset.',
      readOnly: true,
    }),
  ),
  materializedView: t.Optional(MaterializedViewDefinitionSchema),
  materializedViewStatus: t.ReadonlyOptional(MaterializedViewStatusSchema),
  maxStaleness: t.Optional(
    t.String({
      description:
        'Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.',
    }),
  ),
  model: t.Optional(ModelDefinitionSchema),
  numActiveLogicalBytes: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Number of logical bytes that are less than 90 days old.',
      readOnly: true,
    }),
  ),
  numActivePhysicalBytes: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Number of physical bytes less than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    }),
  ),
  numBytes: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The size of this table in logical bytes, excluding any data in the streaming buffer.',
      readOnly: true,
    }),
  ),
  numLongTermBytes: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The number of logical bytes in the table that are considered "long-term storage".',
      readOnly: true,
    }),
  ),
  numLongTermLogicalBytes: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Number of logical bytes that are more than 90 days old.',
      readOnly: true,
    }),
  ),
  numLongTermPhysicalBytes: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Number of physical bytes more than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    }),
  ),
  numPartitions: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The number of partitions present in the table or materialized view. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    }),
  ),
  numPhysicalBytes: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The physical size of this table in bytes. This includes storage used for time travel.',
      readOnly: true,
    }),
  ),
  numRows: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The number of rows of data in this table, excluding any data in the streaming buffer.',
      readOnly: true,
    }),
  ),
  numTimeTravelPhysicalBytes: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Number of physical bytes used by time travel storage (deleted or changed data). This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    }),
  ),
  numTotalLogicalBytes: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Total number of logical bytes in the table or materialized view.',
      readOnly: true,
    }),
  ),
  numTotalPhysicalBytes: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The physical size of this table in bytes. This also includes storage used for time travel. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
      readOnly: true,
    }),
  ),
  rangePartitioning: t.Optional(RangePartitioningSchema),
  replicas: t.ReadonlyOptional(
    t.Array(TableReferenceSchema, {
      description:
        'Optional. Output only. Table references of all replicas currently active on the table.',
      readOnly: true,
    }),
  ),
  requirePartitionFilter: t.Optional(
    t.Boolean({
      description:
        'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified.',
      default: false,
    }),
  ),
  resourceTags: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        '[Optional] The tags associated with this table. Tag keys are globally unique. See additional information on [tags](https://cloud.google.com/iam/docs/tags-access-control#definitions). An object containing a list of "key": value pairs. The key is the namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is parent id. The value is the friendly short name of the tag value, e.g. "production".',
    }),
  ),
  schema: t.Optional(TableSchemaSchema),
  selfLink: t.ReadonlyOptional(
    t.String({
      description: 'Output only. A URL that can be used to access this resource again.',
      readOnly: true,
    }),
  ),
  snapshotDefinition: t.ReadonlyOptional(SnapshotDefinitionSchema),
  streamingBuffer: t.ReadonlyOptional(StreamingbufferSchema),
  tableConstraints: t.Optional(TableConstraintsSchema),
  tableReference: t.Optional(TableReferenceSchema),
  tableReplicationInfo: t.Optional(TableReplicationInfoSchema),
  timePartitioning: t.Optional(TimePartitioningSchema),
  type: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Describes the table type. The following values are supported: * `TABLE`: A normal BigQuery table. * `VIEW`: A virtual table defined by a SQL query. * `EXTERNAL`: A table that references data stored in an external storage system, such as Google Cloud Storage. * `MATERIALIZED_VIEW`: A precomputed view defined by a SQL query. * `SNAPSHOT`: An immutable BigQuery table that preserves the contents of a base table at a particular time. See additional information on [table snapshots](/bigquery/docs/table-snapshots-intro). The default value is `TABLE`.',
      readOnly: true,
    }),
  ),
  view: t.Optional(ViewDefinitionSchema),
})

export const TableDataInsertAllRequestSchema = t.Object(
  {
    ignoreUnknownValues: t.Optional(
      t.Boolean({
        description:
          'Optional. Accept rows that contain values that do not match the schema. The unknown values are ignored. Default is false, which treats unknown values as errors.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Optional. The resource type of the response. The value is not checked at the backend. Historically, it has been set to "bigquery#tableDataInsertAllRequest" but you are not required to set it.',
        default: 'bigquery#tableDataInsertAllRequest',
      }),
    ),
    rows: t.Optional(
      t.Array(
        t.Object(
          {
            insertId: t.Optional(
              t.String({
                description:
                  'Insertion ID for best-effort deduplication. This feature is not recommended, and users seeking stronger insertion semantics are encouraged to use other mechanisms such as the BigQuery Write API.',
              }),
            ),
            json: t.Optional(JsonObjectSchema),
          },
          { description: 'Data for a single insertion row.' },
        ),
      ),
    ),
    skipInvalidRows: t.Optional(
      t.Boolean({
        description:
          'Optional. Insert all valid rows of a request, even if invalid rows exist. The default value is false, which causes the entire request to fail if any invalid rows exist.',
      }),
    ),
    templateSuffix: t.Optional(
      t.String({
        description:
          'Optional. If specified, treats the destination table as a base template, and inserts the rows into an instance table named "{destination}{templateSuffix}". BigQuery will manage creation of the instance table, using the schema of the base template table. See https://cloud.google.com/bigquery/streaming-data-into-bigquery#template-tables for considerations when working with templates tables.',
      }),
    ),
    traceId: t.Optional(
      t.String({
        description:
          'Optional. Unique request trace id. Used for debugging purposes only. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended.',
      }),
    ),
  },
  { description: 'Request for sending a single streaming insert.' },
)

export const TableDataInsertAllResponseSchema = t.Object(
  {
    insertErrors: t.Optional(
      t.Array(
        t.Object(
          {
            errors: t.Optional(
              t.Array(ErrorProtoSchema, {
                description: 'Error information for the row indicated by the index property.',
              }),
            ),
            index: t.Optional(
              t.Integer({
                format: 'uint32',
                maximum: 9007199254740991,
                description: 'The index of the row that error applies to.',
              }),
            ),
          },
          { description: "Error details about a single row's insertion." },
        ),
        { description: 'Describes specific errors encountered while processing the request.' },
      ),
    ),
    kind: t.Optional(
      t.String({
        description: 'Returns "bigquery#tableDataInsertAllResponse".',
        default: 'bigquery#tableDataInsertAllResponse',
      }),
    ),
  },
  { description: 'Describes the format of a streaming insert response.' },
)

export const TableDataListSchema = t.Object({
  etag: t.Optional(t.String({ description: 'A hash of this page of results.' })),
  kind: t.Optional(
    t.String({
      description: 'The resource type of the response.',
      default: 'bigquery#tableDataList',
    }),
  ),
  pageToken: t.Optional(
    t.String({
      description:
        'A token used for paging results. Providing this token instead of the startIndex parameter can help you retrieve stable results when an underlying table is changing.',
    }),
  ),
  rows: t.Optional(t.Array(TableRowSchema, { description: 'Rows of results.' })),
  totalRows: t.Optional(
    t.String({
      description:
        'Total rows of the entire table. In order to show default value 0 we have to present it as string.',
    }),
  ),
})

export const TableListSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'A hash of this page of results.' })),
    kind: t.Optional(t.String({ description: 'The type of list.', default: 'bigquery#tableList' })),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to request the next page of results.' }),
    ),
    tables: t.Optional(
      t.Array(
        t.Object({
          clustering: t.Optional(ClusteringSchema),
          creationTime: t.ReadonlyOptional(
            t.String({
              description:
                'Output only. The time when this table was created, in milliseconds since the epoch.',
              readOnly: true,
            }),
          ),
          expirationTime: t.Optional(
            t.String({
              description:
                'The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed.',
            }),
          ),
          friendlyName: t.Optional(
            t.String({ description: 'The user-friendly name for this table.' }),
          ),
          id: t.Optional(t.String({ description: 'An opaque ID of the table.' })),
          kind: t.Optional(t.String({ description: 'The resource type.' })),
          labels: t.Optional(
            t.Record(t.String(), t.String(), {
              description:
                'The labels associated with this table. You can use these to organize and group your tables.',
            }),
          ),
          rangePartitioning: t.Optional(RangePartitioningSchema),
          requirePartitionFilter: t.Optional(
            t.Boolean({
              description:
                'Optional. If set to true, queries including this table must specify a partition filter. This filter is used for partition elimination.',
              default: false,
            }),
          ),
          tableReference: t.Optional(TableReferenceSchema),
          timePartitioning: t.Optional(TimePartitioningSchema),
          type: t.Optional(t.String({ description: 'The type of table.' })),
          view: t.Optional(
            t.Object(
              {
                privacyPolicy: t.Optional(PrivacyPolicySchema),
                useLegacySql: t.Optional(
                  t.Boolean({
                    description:
                      'True if view is defined in legacy SQL dialect, false if in GoogleSQL.',
                  }),
                ),
              },
              { description: 'Information about a logical view.' },
            ),
          ),
        }),
        { description: 'Tables in the requested dataset.' },
      ),
    ),
    totalItems: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of tables in the dataset.',
      }),
    ),
  },
  { description: 'Partial projection of the metadata for a given table in a list response.' },
)

export const TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)

export const UndeleteDatasetRequestSchema = t.Object(
  {
    deletionTime: t.Optional(
      t.String({
        description:
          'Optional. The exact time when the dataset was deleted. If not specified, it will undelete the most recently deleted version.',
      }),
    ),
  },
  { description: 'Request format for undeleting a dataset.' },
)
