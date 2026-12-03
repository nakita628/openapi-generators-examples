import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const AggregateClassificationMetricsSchema = Type.Object(
  {
    accuracy: Type.Optional(
      Type.Number({
        description:
          'Accuracy is the fraction of predictions given the correct label. For multiclass this is a micro-averaged metric.',
      }),
    ),
    f1Score: Type.Optional(
      Type.Number({
        description:
          'The F1 score is an average of recall and precision. For multiclass this is a macro-averaged metric.',
      }),
    ),
    logLoss: Type.Optional(
      Type.Number({
        description: 'Logarithmic Loss. For multiclass this is a macro-averaged metric.',
      }),
    ),
    precision: Type.Optional(
      Type.Number({
        description:
          'Precision is the fraction of actual positive predictions that had positive actual labels. For multiclass this is a macro-averaged metric treating each class as a binary classifier.',
      }),
    ),
    recall: Type.Optional(
      Type.Number({
        description:
          'Recall is the fraction of actual positive labels that were given a positive prediction. For multiclass this is a macro-averaged metric.',
      }),
    ),
    rocAuc: Type.Optional(
      Type.Number({
        description: 'Area Under a ROC Curve. For multiclass this is a macro-averaged metric.',
      }),
    ),
    threshold: Type.Optional(
      Type.Number({
        description:
          'Threshold at which the metrics are computed. For binary classification models this is the positive class threshold. For multi-class classfication models this is the confidence threshold.',
      }),
    ),
  },
  {
    ref: 'AggregateClassificationMetrics',
    description:
      'Aggregate metrics for classification/classifier models. For multi-class models, the metrics are either macro-averaged or micro-averaged. When macro-averaged, the metrics are calculated for each label and then an unweighted average is taken of those values. When micro-averaged, the metric is calculated globally by counting the total number of correctly predicted rows.',
  },
)

export type AggregateClassificationMetrics = Static<typeof AggregateClassificationMetricsSchema>

export const AggregationThresholdPolicySchema = Type.Object(
  {
    privacyUnitColumns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The privacy unit column(s) associated with this policy. For now, only one column per data source object (table, view) is allowed as a privacy unit column. Representing as a repeated field in metadata for extensibility to multiple columns in future. Duplicates and Repeated struct fields are not allowed. For nested fields, use dot notation ("outer.inner")',
      }),
    ),
    threshold: Type.Optional(
      Type.String({
        description: 'Optional. The threshold for the "aggregation threshold" policy.',
      }),
    ),
  },
  {
    ref: 'AggregationThresholdPolicy',
    description: 'Represents privacy policy associated with "aggregation threshold" method.',
  },
)

export type AggregationThresholdPolicy = Static<typeof AggregationThresholdPolicySchema>

export const StandardSqlDataTypeSchema = Type.Cyclic(
  {
    StandardSqlFieldSchema: Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description: 'Optional. The name of this field. Can be absent for struct fields.',
          }),
        ),
        type: Type.Optional(
          Type.Ref('StandardSqlDataTypeSchema', {
            description:
              'Optional. The type of this parameter. Absent if not explicitly specified (e.g., CREATE FUNCTION statement can omit the return type; in this case the output parameter does not have this "type" field).',
          }),
        ),
      },
      { description: 'A field or a column.' },
    ),
    StandardSqlStructTypeSchema: Type.Object(
      {
        fields: Type.Optional(
          Type.Array(Type.Ref('StandardSqlFieldSchema'), {
            description: 'Fields within the struct.',
          }),
        ),
      },
      { description: 'The representation of a SQL STRUCT type.' },
    ),
    StandardSqlDataTypeSchema: Type.Object(
      {
        arrayElementType: Type.Optional(
          Type.Ref('StandardSqlDataTypeSchema', {
            description: 'The type of the array\'s elements, if type_kind = "ARRAY".',
          }),
        ),
        rangeElementType: Type.Optional(
          Type.Ref('StandardSqlDataTypeSchema', {
            description: 'The type of the range\'s elements, if type_kind = "RANGE".',
          }),
        ),
        structType: Type.Optional(
          Type.Ref('StandardSqlStructTypeSchema', {
            description: 'The fields of this struct, in order, if type_kind = "STRUCT".',
          }),
        ),
        typeKind: Type.Optional(
          Type.Union(
            [
              Type.Literal('TYPE_KIND_UNSPECIFIED'),
              Type.Literal('INT64'),
              Type.Literal('BOOL'),
              Type.Literal('FLOAT64'),
              Type.Literal('STRING'),
              Type.Literal('BYTES'),
              Type.Literal('TIMESTAMP'),
              Type.Literal('DATE'),
              Type.Literal('TIME'),
              Type.Literal('DATETIME'),
              Type.Literal('INTERVAL'),
              Type.Literal('GEOGRAPHY'),
              Type.Literal('NUMERIC'),
              Type.Literal('BIGNUMERIC'),
              Type.Literal('JSON'),
              Type.Literal('ARRAY'),
              Type.Literal('STRUCT'),
              Type.Literal('RANGE'),
            ],
            {
              description:
                'Required. The top level type of this field. Can be any GoogleSQL data type (e.g., "INT64", "DATE", "ARRAY").',
            },
          ),
        ),
      },
      {
        description:
          'The data type of a variable such as a function argument. Examples include: * INT64: `{"typeKind": "INT64"}` * ARRAY: { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "STRING"} } * STRUCT>: { "typeKind": "STRUCT", "structType": { "fields": [ { "name": "x", "type": {"typeKind": "STRING"} }, { "name": "y", "type": { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "DATE"} } } ] } }',
      },
    ),
  },
  'StandardSqlDataTypeSchema',
  { ref: 'StandardSqlDataType' },
)

export type StandardSqlDataType = Static<typeof StandardSqlDataTypeSchema>

export const StandardSqlStructTypeSchema = Type.Cyclic(
  {
    StandardSqlFieldSchema: Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description: 'Optional. The name of this field. Can be absent for struct fields.',
          }),
        ),
        type: Type.Optional(
          Type.Ref('StandardSqlDataTypeSchema', {
            description:
              'Optional. The type of this parameter. Absent if not explicitly specified (e.g., CREATE FUNCTION statement can omit the return type; in this case the output parameter does not have this "type" field).',
          }),
        ),
      },
      { description: 'A field or a column.' },
    ),
    StandardSqlDataTypeSchema: Type.Object(
      {
        arrayElementType: Type.Optional(
          Type.Ref('StandardSqlDataTypeSchema', {
            description: 'The type of the array\'s elements, if type_kind = "ARRAY".',
          }),
        ),
        rangeElementType: Type.Optional(
          Type.Ref('StandardSqlDataTypeSchema', {
            description: 'The type of the range\'s elements, if type_kind = "RANGE".',
          }),
        ),
        structType: Type.Optional(
          Type.Ref('StandardSqlStructTypeSchema', {
            description: 'The fields of this struct, in order, if type_kind = "STRUCT".',
          }),
        ),
        typeKind: Type.Optional(
          Type.Union(
            [
              Type.Literal('TYPE_KIND_UNSPECIFIED'),
              Type.Literal('INT64'),
              Type.Literal('BOOL'),
              Type.Literal('FLOAT64'),
              Type.Literal('STRING'),
              Type.Literal('BYTES'),
              Type.Literal('TIMESTAMP'),
              Type.Literal('DATE'),
              Type.Literal('TIME'),
              Type.Literal('DATETIME'),
              Type.Literal('INTERVAL'),
              Type.Literal('GEOGRAPHY'),
              Type.Literal('NUMERIC'),
              Type.Literal('BIGNUMERIC'),
              Type.Literal('JSON'),
              Type.Literal('ARRAY'),
              Type.Literal('STRUCT'),
              Type.Literal('RANGE'),
            ],
            {
              description:
                'Required. The top level type of this field. Can be any GoogleSQL data type (e.g., "INT64", "DATE", "ARRAY").',
            },
          ),
        ),
      },
      {
        description:
          'The data type of a variable such as a function argument. Examples include: * INT64: `{"typeKind": "INT64"}` * ARRAY: { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "STRING"} } * STRUCT>: { "typeKind": "STRUCT", "structType": { "fields": [ { "name": "x", "type": {"typeKind": "STRING"} }, { "name": "y", "type": { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "DATE"} } } ] } }',
      },
    ),
    StandardSqlStructTypeSchema: Type.Object(
      {
        fields: Type.Optional(
          Type.Array(Type.Ref('StandardSqlFieldSchema'), {
            description: 'Fields within the struct.',
          }),
        ),
      },
      { description: 'The representation of a SQL STRUCT type.' },
    ),
  },
  'StandardSqlStructTypeSchema',
  { ref: 'StandardSqlStructType' },
)

export type StandardSqlStructType = Static<typeof StandardSqlStructTypeSchema>

export const StandardSqlFieldSchema = Type.Cyclic(
  {
    StandardSqlStructTypeSchema: Type.Object(
      {
        fields: Type.Optional(
          Type.Array(Type.Ref('StandardSqlFieldSchema'), {
            description: 'Fields within the struct.',
          }),
        ),
      },
      { description: 'The representation of a SQL STRUCT type.' },
    ),
    StandardSqlDataTypeSchema: Type.Object(
      {
        arrayElementType: Type.Optional(
          Type.Ref('StandardSqlDataTypeSchema', {
            description: 'The type of the array\'s elements, if type_kind = "ARRAY".',
          }),
        ),
        rangeElementType: Type.Optional(
          Type.Ref('StandardSqlDataTypeSchema', {
            description: 'The type of the range\'s elements, if type_kind = "RANGE".',
          }),
        ),
        structType: Type.Optional(
          Type.Ref('StandardSqlStructTypeSchema', {
            description: 'The fields of this struct, in order, if type_kind = "STRUCT".',
          }),
        ),
        typeKind: Type.Optional(
          Type.Union(
            [
              Type.Literal('TYPE_KIND_UNSPECIFIED'),
              Type.Literal('INT64'),
              Type.Literal('BOOL'),
              Type.Literal('FLOAT64'),
              Type.Literal('STRING'),
              Type.Literal('BYTES'),
              Type.Literal('TIMESTAMP'),
              Type.Literal('DATE'),
              Type.Literal('TIME'),
              Type.Literal('DATETIME'),
              Type.Literal('INTERVAL'),
              Type.Literal('GEOGRAPHY'),
              Type.Literal('NUMERIC'),
              Type.Literal('BIGNUMERIC'),
              Type.Literal('JSON'),
              Type.Literal('ARRAY'),
              Type.Literal('STRUCT'),
              Type.Literal('RANGE'),
            ],
            {
              description:
                'Required. The top level type of this field. Can be any GoogleSQL data type (e.g., "INT64", "DATE", "ARRAY").',
            },
          ),
        ),
      },
      {
        description:
          'The data type of a variable such as a function argument. Examples include: * INT64: `{"typeKind": "INT64"}` * ARRAY: { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "STRING"} } * STRUCT>: { "typeKind": "STRUCT", "structType": { "fields": [ { "name": "x", "type": {"typeKind": "STRING"} }, { "name": "y", "type": { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "DATE"} } } ] } }',
      },
    ),
    StandardSqlFieldSchema: Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description: 'Optional. The name of this field. Can be absent for struct fields.',
          }),
        ),
        type: Type.Optional(
          Type.Ref('StandardSqlDataTypeSchema', {
            description:
              'Optional. The type of this parameter. Absent if not explicitly specified (e.g., CREATE FUNCTION statement can omit the return type; in this case the output parameter does not have this "type" field).',
          }),
        ),
      },
      { description: 'A field or a column.' },
    ),
  },
  'StandardSqlFieldSchema',
  { ref: 'StandardSqlField' },
)

export type StandardSqlField = Static<typeof StandardSqlFieldSchema>

export const ArgumentSchema = Type.Object(
  {
    argumentKind: Type.Optional(
      Type.Union(
        [
          Type.Literal('ARGUMENT_KIND_UNSPECIFIED'),
          Type.Literal('FIXED_TYPE'),
          Type.Literal('ANY_TYPE'),
        ],
        { description: 'Optional. Defaults to FIXED_TYPE.' },
      ),
    ),
    dataType: Type.Optional(StandardSqlDataTypeSchema),
    isAggregate: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether the argument is an aggregate function parameter. Must be Unset for routine types other than AGGREGATE_FUNCTION. For AGGREGATE_FUNCTION, if set to false, it is equivalent to adding "NOT AGGREGATE" clause in DDL; Otherwise, it is equivalent to omitting "NOT AGGREGATE" clause in DDL.',
      }),
    ),
    mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODE_UNSPECIFIED'),
          Type.Literal('IN'),
          Type.Literal('OUT'),
          Type.Literal('INOUT'),
        ],
        {
          description:
            'Optional. Specifies whether the argument is input or output. Can be set for procedures only.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. The name of this argument. Can be absent for function return argument.',
      }),
    ),
  },
  { ref: 'Argument', description: 'Input/output argument of a function or a stored procedure.' },
)

export type Argument = Static<typeof ArgumentSchema>

export const ArimaCoefficientsSchema = Type.Object(
  {
    autoRegressiveCoefficients: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Auto-regressive coefficients, an array of double.',
      }),
    ),
    interceptCoefficient: Type.Optional(
      Type.Number({ description: 'Intercept coefficient, just a double not an array.' }),
    ),
    movingAverageCoefficients: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Moving-average coefficients, an array of double.',
      }),
    ),
  },
  { ref: 'ArimaCoefficients', description: 'Arima coefficients.' },
)

export type ArimaCoefficients = Static<typeof ArimaCoefficientsSchema>

export const ArimaFittingMetricsSchema = Type.Object(
  {
    aic: Type.Optional(Type.Number({ description: 'AIC.' })),
    logLikelihood: Type.Optional(Type.Number({ description: 'Log-likelihood.' })),
    variance: Type.Optional(Type.Number({ description: 'Variance.' })),
  },
  { ref: 'ArimaFittingMetrics', description: 'ARIMA model fitting metrics.' },
)

export type ArimaFittingMetrics = Static<typeof ArimaFittingMetricsSchema>

export const ArimaOrderSchema = Type.Object(
  {
    d: Type.Optional(Type.String({ description: 'Order of the differencing part.' })),
    p: Type.Optional(Type.String({ description: 'Order of the autoregressive part.' })),
    q: Type.Optional(Type.String({ description: 'Order of the moving-average part.' })),
  },
  {
    ref: 'ArimaOrder',
    description: 'Arima order, can be used for both non-seasonal and seasonal parts.',
  },
)

export type ArimaOrder = Static<typeof ArimaOrderSchema>

export const ArimaSingleModelForecastingMetricsSchema = Type.Object(
  {
    arimaFittingMetrics: Type.Optional(ArimaFittingMetricsSchema),
    hasDrift: Type.Optional(
      Type.Boolean({
        description: 'Is arima model fitted with drift or not. It is always false when d is not 1.',
      }),
    ),
    hasHolidayEffect: Type.Optional(
      Type.Boolean({
        description: 'If true, holiday_effect is a part of time series decomposition result.',
      }),
    ),
    hasSpikesAndDips: Type.Optional(
      Type.Boolean({
        description: 'If true, spikes_and_dips is a part of time series decomposition result.',
      }),
    ),
    hasStepChanges: Type.Optional(
      Type.Boolean({
        description: 'If true, step_changes is a part of time series decomposition result.',
      }),
    ),
    nonSeasonalOrder: Type.Optional(ArimaOrderSchema),
    seasonalPeriods: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SEASONAL_PERIOD_TYPE_UNSPECIFIED'),
          Type.Literal('NO_SEASONALITY'),
          Type.Literal('DAILY'),
          Type.Literal('WEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('QUARTERLY'),
          Type.Literal('YEARLY'),
        ]),
        {
          description:
            'Seasonal periods. Repeated because multiple periods are supported for one time series.',
        },
      ),
    ),
    timeSeriesId: Type.Optional(
      Type.String({
        description:
          'The time_series_id value for this time series. It will be one of the unique values from the time_series_id_column specified during ARIMA model training. Only present when time_series_id_column training option was used.',
      }),
    ),
    timeSeriesIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The tuple of time_series_ids identifying this time series. It will be one of the unique tuples of values present in the time_series_id_columns specified during ARIMA model training. Only present when time_series_id_columns training option was used and the order of values here are same as the order of time_series_id_columns.',
      }),
    ),
  },
  {
    ref: 'ArimaSingleModelForecastingMetrics',
    description: 'Model evaluation metrics for a single ARIMA forecasting model.',
  },
)

export type ArimaSingleModelForecastingMetrics = Static<
  typeof ArimaSingleModelForecastingMetricsSchema
>

export const ArimaForecastingMetricsSchema = Type.Object(
  {
    arimaFittingMetrics: Type.Optional(
      Type.Array(ArimaFittingMetricsSchema, {
        description: 'Arima model fitting metrics.',
        deprecated: true,
      }),
    ),
    arimaSingleModelForecastingMetrics: Type.Optional(
      Type.Array(ArimaSingleModelForecastingMetricsSchema, {
        description:
          'Repeated as there can be many metric sets (one for each model) in auto-arima and the large-scale case.',
      }),
    ),
    hasDrift: Type.Optional(
      Type.Array(Type.Boolean(), {
        description:
          'Whether Arima model fitted with drift or not. It is always false when d is not 1.',
        deprecated: true,
      }),
    ),
    nonSeasonalOrder: Type.Optional(
      Type.Array(ArimaOrderSchema, { description: 'Non-seasonal order.', deprecated: true }),
    ),
    seasonalPeriods: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SEASONAL_PERIOD_TYPE_UNSPECIFIED'),
          Type.Literal('NO_SEASONALITY'),
          Type.Literal('DAILY'),
          Type.Literal('WEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('QUARTERLY'),
          Type.Literal('YEARLY'),
        ]),
        {
          description:
            'Seasonal periods. Repeated because multiple periods are supported for one time series.',
          deprecated: true,
        },
      ),
    ),
    timeSeriesId: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Id to differentiate different time series for the large-scale case.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'ArimaForecastingMetrics',
    description: 'Model evaluation metrics for ARIMA forecasting models.',
  },
)

export type ArimaForecastingMetrics = Static<typeof ArimaForecastingMetricsSchema>

export const ArimaModelInfoSchema = Type.Object(
  {
    arimaCoefficients: Type.Optional(ArimaCoefficientsSchema),
    arimaFittingMetrics: Type.Optional(ArimaFittingMetricsSchema),
    hasDrift: Type.Optional(
      Type.Boolean({
        description:
          'Whether Arima model fitted with drift or not. It is always false when d is not 1.',
      }),
    ),
    hasHolidayEffect: Type.Optional(
      Type.Boolean({
        description: 'If true, holiday_effect is a part of time series decomposition result.',
      }),
    ),
    hasSpikesAndDips: Type.Optional(
      Type.Boolean({
        description: 'If true, spikes_and_dips is a part of time series decomposition result.',
      }),
    ),
    hasStepChanges: Type.Optional(
      Type.Boolean({
        description: 'If true, step_changes is a part of time series decomposition result.',
      }),
    ),
    nonSeasonalOrder: Type.Optional(ArimaOrderSchema),
    seasonalPeriods: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SEASONAL_PERIOD_TYPE_UNSPECIFIED'),
          Type.Literal('NO_SEASONALITY'),
          Type.Literal('DAILY'),
          Type.Literal('WEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('QUARTERLY'),
          Type.Literal('YEARLY'),
        ]),
        {
          description:
            'Seasonal periods. Repeated because multiple periods are supported for one time series.',
        },
      ),
    ),
    timeSeriesId: Type.Optional(
      Type.String({
        description:
          'The time_series_id value for this time series. It will be one of the unique values from the time_series_id_column specified during ARIMA model training. Only present when time_series_id_column training option was used.',
      }),
    ),
    timeSeriesIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The tuple of time_series_ids identifying this time series. It will be one of the unique tuples of values present in the time_series_id_columns specified during ARIMA model training. Only present when time_series_id_columns training option was used and the order of values here are same as the order of time_series_id_columns.',
      }),
    ),
  },
  { ref: 'ArimaModelInfo', description: 'Arima model information.' },
)

export type ArimaModelInfo = Static<typeof ArimaModelInfoSchema>

export const ArimaResultSchema = Type.Object(
  {
    arimaModelInfo: Type.Optional(
      Type.Array(ArimaModelInfoSchema, {
        description:
          'This message is repeated because there are multiple arima models fitted in auto-arima. For non-auto-arima model, its size is one.',
      }),
    ),
    seasonalPeriods: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SEASONAL_PERIOD_TYPE_UNSPECIFIED'),
          Type.Literal('NO_SEASONALITY'),
          Type.Literal('DAILY'),
          Type.Literal('WEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('QUARTERLY'),
          Type.Literal('YEARLY'),
        ]),
        {
          description:
            'Seasonal periods. Repeated because multiple periods are supported for one time series.',
        },
      ),
    ),
  },
  {
    ref: 'ArimaResult',
    description:
      '(Auto-)arima fitting result. Wrap everything in ArimaResult for easier refactoring if we want to use model-specific iteration results.',
  },
)

export type ArimaResult = Static<typeof ArimaResultSchema>

export const AuditLogConfigSchema = Type.Object(
  {
    exemptedMembers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('ADMIN_READ'),
          Type.Literal('DATA_WRITE'),
          Type.Literal('DATA_READ'),
        ],
        { description: 'The log type that this config enables.' },
      ),
    ),
  },
  {
    ref: 'AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type AuditLogConfig = Static<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type AuditConfig = Static<typeof AuditConfigSchema>

export const AvroOptionsSchema = Type.Object(
  {
    useAvroLogicalTypes: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If sourceFormat is set to "AVRO", indicates whether to interpret logical types as the corresponding BigQuery data type (for example, TIMESTAMP), instead of using the raw type (for example, INTEGER).',
      }),
    ),
  },
  { ref: 'AvroOptions', description: 'Options for external data sources.' },
)

export type AvroOptions = Static<typeof AvroOptionsSchema>

export const BiEngineReasonSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('NO_RESERVATION'),
          Type.Literal('INSUFFICIENT_RESERVATION'),
          Type.Literal('UNSUPPORTED_SQL_TEXT'),
          Type.Literal('INPUT_TOO_LARGE'),
          Type.Literal('OTHER_REASON'),
          Type.Literal('TABLE_EXCLUDED'),
        ],
        {
          description:
            'Output only. High-level BI Engine reason for partial or disabled acceleration',
          readOnly: true,
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'Output only. Free form human-readable reason for partial or disabled acceleration.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'BiEngineReason',
    description: "Reason why BI Engine didn't accelerate the query (or sub-query).",
  },
)

export type BiEngineReason = Static<typeof BiEngineReasonSchema>

export const BiEngineStatisticsSchema = Type.Object(
  {
    accelerationMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('BI_ENGINE_ACCELERATION_MODE_UNSPECIFIED'),
          Type.Literal('BI_ENGINE_DISABLED'),
          Type.Literal('PARTIAL_INPUT'),
          Type.Literal('FULL_INPUT'),
          Type.Literal('FULL_QUERY'),
        ],
        {
          description:
            'Output only. Specifies which mode of BI Engine acceleration was performed (if any).',
          readOnly: true,
        },
      ),
    ),
    biEngineMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCELERATION_MODE_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('PARTIAL'),
          Type.Literal('FULL'),
        ],
        {
          description:
            'Output only. Specifies which mode of BI Engine acceleration was performed (if any).',
          readOnly: true,
        },
      ),
    ),
    biEngineReasons: Type.Optional(
      Type.Array(BiEngineReasonSchema, {
        description:
          'In case of DISABLED or PARTIAL bi_engine_mode, these contain the explanatory reasons as to why BI Engine could not accelerate. In case the full query was accelerated, this field is not populated.',
      }),
    ),
  },
  {
    ref: 'BiEngineStatistics',
    description: 'Statistics for a BI Engine specific query. Populated as part of JobStatistics2',
  },
)

export type BiEngineStatistics = Static<typeof BiEngineStatisticsSchema>

export const BigLakeConfigurationSchema = Type.Object(
  {
    connectionId: Type.Optional(
      Type.String({
        description:
          'Required. The connection specifying the credentials to be used to read and write to external storage, such as Cloud Storage. The connection_id can have the form "<project\\_id>.<location\\_id>.<connection\\_id>" or "projects/<project\\_id>/locations/<location\\_id>/connections/<connection\\_id>".',
      }),
    ),
    fileFormat: Type.Optional(
      Type.Union([Type.Literal('FILE_FORMAT_UNSPECIFIED'), Type.Literal('PARQUET')], {
        description: 'Required. The file format the table data is stored in.',
      }),
    ),
    storageUri: Type.Optional(
      Type.String({
        description:
          'Required. The fully qualified location prefix of the external folder where table data is stored. The \'*\' wildcard character is not allowed. The URI should be in the format "gs://bucket/path_to_table/"',
      }),
    ),
    tableFormat: Type.Optional(
      Type.Union([Type.Literal('TABLE_FORMAT_UNSPECIFIED'), Type.Literal('ICEBERG')], {
        description: 'Required. The table format the metadata only snapshots are stored in.',
      }),
    ),
  },
  { ref: 'BigLakeConfiguration', description: 'Configuration for BigLake managed tables.' },
)

export type BigLakeConfiguration = Static<typeof BigLakeConfigurationSchema>

export const BigQueryModelTrainingSchema = Type.Object(
  {
    currentIteration: Type.Optional(Type.Integer({ description: 'Deprecated.' })),
    expectedTotalIterations: Type.Optional(Type.String({ description: 'Deprecated.' })),
  },
  { ref: 'BigQueryModelTraining' },
)

export type BigQueryModelTraining = Static<typeof BigQueryModelTrainingSchema>

export const BigtableColumnSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.String({
        description:
          "Optional. The encoding of the values when the type is not STRING. Acceptable encoding values are: TEXT - indicates values are alphanumeric text strings. BINARY - indicates values are encoded using HBase Bytes.toBytes family of functions. 'encoding' can also be set at the column family level. However, the setting at this level takes precedence if 'encoding' is set at both levels.",
      }),
    ),
    fieldName: Type.Optional(
      Type.String({
        description:
          'Optional. If the qualifier is not a valid BigQuery field identifier i.e. does not match a-zA-Z*, a valid identifier must be provided as the column field name and is used as field name in queries.',
      }),
    ),
    onlyReadLatest: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If this is set, only the latest version of value in this column are exposed. 'onlyReadLatest' can also be set at the column family level. However, the setting at this level takes precedence if 'onlyReadLatest' is set at both levels.",
      }),
    ),
    qualifierEncoded: Type.Optional(
      Type.String({
        description:
          '[Required] Qualifier of the column. Columns in the parent column family that has this exact qualifier are exposed as . field. If the qualifier is valid UTF-8 string, it can be specified in the qualifier_string field. Otherwise, a base-64 encoded value must be set to qualifier_encoded. The column field name is the same as the column qualifier. However, if the qualifier is not a valid BigQuery field identifier i.e. does not match a-zA-Z*, a valid identifier must be provided as field_name.',
      }),
    ),
    qualifierString: Type.Optional(Type.String({ description: 'Qualifier string.' })),
    type: Type.Optional(
      Type.String({
        description:
          "Optional. The type to convert the value in cells of this column. The values are expected to be encoded using HBase Bytes.toBytes function when using the BINARY encoding value. Following BigQuery types are allowed (case-sensitive): * BYTES * STRING * INTEGER * FLOAT * BOOLEAN * JSON Default type is BYTES. 'type' can also be set at the column family level. However, the setting at this level takes precedence if 'type' is set at both levels.",
      }),
    ),
  },
  { ref: 'BigtableColumn', description: 'Information related to a Bigtable column.' },
)

export type BigtableColumn = Static<typeof BigtableColumnSchema>

export const BigtableColumnFamilySchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(BigtableColumnSchema, {
        description:
          'Optional. Lists of columns that should be exposed as individual fields as opposed to a list of (column name, value) pairs. All columns whose qualifier matches a qualifier in this list can be accessed as .. Other columns can be accessed as a list through .Column field.',
      }),
    ),
    encoding: Type.Optional(
      Type.String({
        description:
          "Optional. The encoding of the values when the type is not STRING. Acceptable encoding values are: TEXT - indicates values are alphanumeric text strings. BINARY - indicates values are encoded using HBase Bytes.toBytes family of functions. This can be overridden for a specific column by listing that column in 'columns' and specifying an encoding for it.",
      }),
    ),
    familyId: Type.Optional(Type.String({ description: 'Identifier of the column family.' })),
    onlyReadLatest: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If this is set only the latest version of value are exposed for all columns in this column family. This can be overridden for a specific column by listing that column in 'columns' and specifying a different setting for that column.",
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          "Optional. The type to convert the value in cells of this column family. The values are expected to be encoded using HBase Bytes.toBytes function when using the BINARY encoding value. Following BigQuery types are allowed (case-sensitive): * BYTES * STRING * INTEGER * FLOAT * BOOLEAN * JSON Default type is BYTES. This can be overridden for a specific column by listing that column in 'columns' and specifying a type for it.",
      }),
    ),
  },
  { ref: 'BigtableColumnFamily', description: 'Information related to a Bigtable column family.' },
)

export type BigtableColumnFamily = Static<typeof BigtableColumnFamilySchema>

export const BigtableOptionsSchema = Type.Object(
  {
    columnFamilies: Type.Optional(
      Type.Array(BigtableColumnFamilySchema, {
        description:
          "Optional. List of column families to expose in the table schema along with their types. This list restricts the column families that can be referenced in queries and specifies their value types. You can use this list to do type conversions - see the 'type' field for more details. If you leave this list empty, all column families are present in the table schema and their values are read as BYTES. During a query only the column families referenced in that query are read from Bigtable.",
      }),
    ),
    ignoreUnspecifiedColumnFamilies: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If field is true, then the column families that are not specified in columnFamilies list are not exposed in the table schema. Otherwise, they are read with BYTES type values. The default value is false.',
      }),
    ),
    outputColumnFamiliesAsJson: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If field is true, then each column family will be read as a single JSON column. Otherwise they are read as a repeated cell structure containing timestamp/value tuples. The default value is false.',
      }),
    ),
    readRowkeyAsString: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If field is true, then the rowkey column families will be read and converted to string. Otherwise they are read with BYTES type values and users need to manually cast them with CAST if necessary. The default value is false.',
      }),
    ),
  },
  {
    ref: 'BigtableOptions',
    description: 'Options specific to Google Cloud Bigtable data sources.',
  },
)

export type BigtableOptions = Static<typeof BigtableOptionsSchema>

export const BinaryConfusionMatrixSchema = Type.Object(
  {
    accuracy: Type.Optional(
      Type.Number({ description: 'The fraction of predictions given the correct label.' }),
    ),
    f1Score: Type.Optional(
      Type.Number({ description: 'The equally weighted average of recall and precision.' }),
    ),
    falseNegatives: Type.Optional(
      Type.String({ description: 'Number of false samples predicted as false.' }),
    ),
    falsePositives: Type.Optional(
      Type.String({ description: 'Number of false samples predicted as true.' }),
    ),
    positiveClassThreshold: Type.Optional(
      Type.Number({
        description: 'Threshold value used when computing each of the following metric.',
      }),
    ),
    precision: Type.Optional(
      Type.Number({
        description: 'The fraction of actual positive predictions that had positive actual labels.',
      }),
    ),
    recall: Type.Optional(
      Type.Number({
        description:
          'The fraction of actual positive labels that were given a positive prediction.',
      }),
    ),
    trueNegatives: Type.Optional(
      Type.String({ description: 'Number of true samples predicted as false.' }),
    ),
    truePositives: Type.Optional(
      Type.String({ description: 'Number of true samples predicted as true.' }),
    ),
  },
  {
    ref: 'BinaryConfusionMatrix',
    description: 'Confusion matrix for binary classification models.',
  },
)

export type BinaryConfusionMatrix = Static<typeof BinaryConfusionMatrixSchema>

export const BinaryClassificationMetricsSchema = Type.Object(
  {
    aggregateClassificationMetrics: Type.Optional(AggregateClassificationMetricsSchema),
    binaryConfusionMatrixList: Type.Optional(
      Type.Array(BinaryConfusionMatrixSchema, {
        description: 'Binary confusion matrix at multiple thresholds.',
      }),
    ),
    negativeLabel: Type.Optional(
      Type.String({ description: 'Label representing the negative class.' }),
    ),
    positiveLabel: Type.Optional(
      Type.String({ description: 'Label representing the positive class.' }),
    ),
  },
  {
    ref: 'BinaryClassificationMetrics',
    description: 'Evaluation metrics for binary classification/classifier models.',
  },
)

export type BinaryClassificationMetrics = Static<typeof BinaryClassificationMetricsSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const BqmlIterationResultSchema = Type.Object(
  {
    durationMs: Type.Optional(Type.String({ description: 'Deprecated.' })),
    evalLoss: Type.Optional(Type.Number({ description: 'Deprecated.' })),
    index: Type.Optional(Type.Integer({ description: 'Deprecated.' })),
    learnRate: Type.Optional(Type.Number({ description: 'Deprecated.' })),
    trainingLoss: Type.Optional(Type.Number({ description: 'Deprecated.' })),
  },
  { ref: 'BqmlIterationResult' },
)

export type BqmlIterationResult = Static<typeof BqmlIterationResultSchema>

export const BqmlTrainingRunSchema = Type.Object(
  {
    iterationResults: Type.Optional(
      Type.Array(BqmlIterationResultSchema, { description: 'Deprecated.' }),
    ),
    startTime: Type.Optional(Type.String({ format: 'date-time', description: 'Deprecated.' })),
    state: Type.Optional(Type.String({ description: 'Deprecated.' })),
    trainingOptions: Type.Optional(
      Type.Object(
        {
          earlyStop: Type.Optional(Type.Boolean()),
          l1Reg: Type.Optional(Type.Number()),
          l2Reg: Type.Optional(Type.Number()),
          learnRate: Type.Optional(Type.Number()),
          learnRateStrategy: Type.Optional(Type.String()),
          lineSearchInitLearnRate: Type.Optional(Type.Number()),
          maxIteration: Type.Optional(Type.String()),
          minRelProgress: Type.Optional(Type.Number()),
          warmStart: Type.Optional(Type.Boolean()),
        },
        { description: 'Deprecated.' },
      ),
    ),
  },
  { ref: 'BqmlTrainingRun' },
)

export type BqmlTrainingRun = Static<typeof BqmlTrainingRunSchema>

export const CategoryCountSchema = Type.Object(
  {
    category: Type.Optional(Type.String({ description: 'The name of category.' })),
    count: Type.Optional(
      Type.String({
        description: 'The count of training samples matching the category within the cluster.',
      }),
    ),
  },
  {
    ref: 'CategoryCount',
    description: 'Represents the count of a single category within the cluster.',
  },
)

export type CategoryCount = Static<typeof CategoryCountSchema>

export const CategoricalValueSchema = Type.Object(
  {
    categoryCounts: Type.Optional(
      Type.Array(CategoryCountSchema, {
        description:
          'Counts of all categories for the categorical feature. If there are more than ten categories, we return top ten (by count) and return one more CategoryCount with category "_OTHER_" and count as aggregate counts of remaining categories.',
      }),
    ),
  },
  { ref: 'CategoricalValue', description: 'Representative value of a categorical feature.' },
)

export type CategoricalValue = Static<typeof CategoricalValueSchema>

export const TableReferenceSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.String({ description: 'Required. The ID of the dataset containing this table.' }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'Required. The ID of the project containing this table.' }),
    ),
    tableId: Type.Optional(
      Type.String({
        description:
          'Required. The ID of the table. The ID can contain Unicode characters in category L (letter), M (mark), N (number), Pc (connector, including underscore), Pd (dash), and Zs (space). For more information, see [General Category](https://wikipedia.org/wiki/Unicode_character_property#General_Category). The maximum length is 1,024 characters. Certain operations allow suffixing of the table ID with a partition decorator, such as `sample_table$20190123`.',
      }),
    ),
  },
  { ref: 'TableReference' },
)

export type TableReference = Static<typeof TableReferenceSchema>

export const CloneDefinitionSchema = Type.Object(
  {
    baseTableReference: Type.Optional(TableReferenceSchema),
    cloneTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Required. The time at which the base table was cloned. This value is reported in the JSON response using RFC3339 format.',
      }),
    ),
  },
  {
    ref: 'CloneDefinition',
    description: 'Information about base table and clone time of a table clone.',
  },
)

export type CloneDefinition = Static<typeof CloneDefinitionSchema>

export const FeatureValueSchema = Type.Object(
  {
    categoricalValue: Type.Optional(CategoricalValueSchema),
    featureColumn: Type.Optional(Type.String({ description: 'The feature column name.' })),
    numericalValue: Type.Optional(
      Type.Number({
        description: 'The numerical feature value. This is the centroid value for this feature.',
      }),
    ),
  },
  {
    ref: 'FeatureValue',
    description: 'Representative value of a single feature within the cluster.',
  },
)

export type FeatureValue = Static<typeof FeatureValueSchema>

export const ClusterSchema = Type.Object(
  {
    centroidId: Type.Optional(Type.String({ description: 'Centroid id.' })),
    count: Type.Optional(
      Type.String({
        description: 'Count of training data rows that were assigned to this cluster.',
      }),
    ),
    featureValues: Type.Optional(
      Type.Array(FeatureValueSchema, {
        description: 'Values of highly variant features for this cluster.',
      }),
    ),
  },
  { ref: 'Cluster', description: 'Message containing the information about one cluster.' },
)

export type Cluster = Static<typeof ClusterSchema>

export const ClusterInfoSchema = Type.Object(
  {
    centroidId: Type.Optional(Type.String({ description: 'Centroid id.' })),
    clusterRadius: Type.Optional(
      Type.Number({
        description:
          'Cluster radius, the average distance from centroid to each point assigned to the cluster.',
      }),
    ),
    clusterSize: Type.Optional(
      Type.String({
        description: 'Cluster size, the total number of points assigned to the cluster.',
      }),
    ),
  },
  { ref: 'ClusterInfo', description: 'Information about a single cluster for clustering model.' },
)

export type ClusterInfo = Static<typeof ClusterInfoSchema>

export const ClusteringSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'One or more fields on which data should be clustered. Only top-level, non-repeated, simple-type fields are supported. The ordering of the clustering fields should be prioritized from most to least important for filtering purposes. Additional information on limitations can be found here: https://cloud.google.com/bigquery/docs/creating-clustered-tables#limitations',
      }),
    ),
  },
  { ref: 'Clustering', description: 'Configures table clustering.' },
)

export type Clustering = Static<typeof ClusteringSchema>

export const ClusteringMetricsSchema = Type.Object(
  {
    clusters: Type.Optional(
      Type.Array(ClusterSchema, { description: 'Information for all clusters.' }),
    ),
    daviesBouldinIndex: Type.Optional(Type.Number({ description: 'Davies-Bouldin index.' })),
    meanSquaredDistance: Type.Optional(
      Type.Number({
        description: 'Mean of squared distances between each sample to its cluster centroid.',
      }),
    ),
  },
  { ref: 'ClusteringMetrics', description: 'Evaluation metrics for clustering models.' },
)

export type ClusteringMetrics = Static<typeof ClusteringMetricsSchema>

export const EntrySchema = Type.Object(
  {
    itemCount: Type.Optional(
      Type.String({ description: 'Number of items being predicted as this label.' }),
    ),
    predictedLabel: Type.Optional(
      Type.String({
        description:
          'The predicted label. For confidence_threshold > 0, we will also add an entry indicating the number of items under the confidence threshold.',
      }),
    ),
  },
  { ref: 'Entry', description: 'A single entry in the confusion matrix.' },
)

export type Entry = Static<typeof EntrySchema>

export const RowSchema = Type.Object(
  {
    actualLabel: Type.Optional(Type.String({ description: 'The original label of this row.' })),
    entries: Type.Optional(
      Type.Array(EntrySchema, { description: 'Info describing predicted label distribution.' }),
    ),
  },
  { ref: 'Row', description: 'A single row in the confusion matrix.' },
)

export type Row = Static<typeof RowSchema>

export const ConfusionMatrixSchema = Type.Object(
  {
    confidenceThreshold: Type.Optional(
      Type.Number({
        description:
          'Confidence threshold used when computing the entries of the confusion matrix.',
      }),
    ),
    rows: Type.Optional(Type.Array(RowSchema, { description: 'One row per actual label.' })),
  },
  {
    ref: 'ConfusionMatrix',
    description: 'Confusion matrix for multi-class classification models.',
  },
)

export type ConfusionMatrix = Static<typeof ConfusionMatrixSchema>

export const ConnectionPropertySchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The key of the property to set.' })),
    value: Type.Optional(Type.String({ description: 'The value of the property to set.' })),
  },
  {
    ref: 'ConnectionProperty',
    description:
      'A connection-level property to customize query behavior. Under JDBC, these correspond directly to connection properties passed to the DriverManager. Under ODBC, these correspond to properties in the connection string. Currently supported connection properties: * **dataset_project_id**: represents the default project for datasets that are used in the query. Setting the system variable `@@dataset_project_id` achieves the same behavior. For more information about system variables, see: https://cloud.google.com/bigquery/docs/reference/system-variables * **time_zone**: represents the default timezone used to run the query. * **session_id**: associates the query with a given session. * **query_label**: associates the query with a given job label. If set, all subsequent queries in a script or session will have this label. For the format in which a you can specify a query label, see labels in the JobConfiguration resource type: https://cloud.google.com/bigquery/docs/reference/rest/v2/Job#jobconfiguration Additional properties are allowed, but ignored. Specifying multiple connection properties with the same key returns an error.',
  },
)

export type ConnectionProperty = Static<typeof ConnectionPropertySchema>

export const CsvOptionsSchema = Type.Object(
  {
    allowJaggedRows: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates if BigQuery should accept rows that are missing trailing optional columns. If true, BigQuery treats missing trailing columns as null values. If false, records with missing trailing columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false.',
      }),
    ),
    allowQuotedNewlines: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates if BigQuery should allow quoted data sections that contain newline characters in a CSV file. The default value is false.',
      }),
    ),
    encoding: Type.Optional(
      Type.String({
        description:
          'Optional. The character encoding of the data. The supported values are UTF-8, ISO-8859-1, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8. BigQuery decodes the data after the raw, binary data has been split using the values of the quote and fieldDelimiter properties.',
      }),
    ),
    fieldDelimiter: Type.Optional(
      Type.String({
        description:
          'Optional. The separator character for fields in a CSV file. The separator is interpreted as a single byte. For files encoded in ISO-8859-1, any single character can be used as a separator. For files encoded in UTF-8, characters represented in decimal range 1-127 (U+0001-U+007F) can be used without any modification. UTF-8 characters encoded with multiple bytes (i.e. U+0080 and above) will have only the first byte used for separating fields. The remaining bytes will be treated as a part of the field. BigQuery also supports the escape sequence "\\t" (U+0009) to specify a tab separator. The default value is comma (",", U+002C).',
      }),
    ),
    nullMarker: Type.Optional(
      Type.String({
        description:
          '[Optional] A custom string that will represent a NULL value in CSV import data.',
      }),
    ),
    preserveAsciiControlCharacters: Type.Optional(
      Type.Boolean({
        description:
          "Optional. Indicates if the embedded ASCII control characters (the first 32 characters in the ASCII-table, from '\\x00' to '\\x1F') are preserved.",
      }),
    ),
    quote: Type.Optional(
      Type.String({
        pattern: '.?',
        description:
          'Optional. The value that is used to quote data sections in a CSV file. BigQuery converts the string to ISO-8859-1 encoding, and then uses the first byte of the encoded string to split the data in its raw, binary state. The default value is a double-quote ("). If your data does not contain quoted sections, set the property value to an empty string. If your data contains quoted newline characters, you must also set the allowQuotedNewlines property to true. To include the specific quote character within a quoted value, precede it with an additional matching quote character. For example, if you want to escape the default character \' " \', use \' "" \'.',
        default: '"',
      }),
    ),
    skipLeadingRows: Type.Optional(
      Type.String({
        description:
          'Optional. The number of rows at the top of a CSV file that BigQuery will skip when reading the data. The default value is 0. This property is useful if you have header rows in the file that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
      }),
    ),
  },
  { ref: 'CsvOptions', description: 'Information related to a CSV data source.' },
)

export type CsvOptions = Static<typeof CsvOptionsSchema>

export const DataFormatOptionsSchema = Type.Object(
  {
    useInt64Timestamp: Type.Optional(
      Type.Boolean({ description: 'Optional. Output timestamp as usec int64. Default is false.' }),
    ),
  },
  { ref: 'DataFormatOptions', description: 'Options for data format adjustments.' },
)

export type DataFormatOptions = Static<typeof DataFormatOptionsSchema>

export const DataMaskingStatisticsSchema = Type.Object(
  {
    dataMaskingApplied: Type.Optional(
      Type.Boolean({ description: 'Whether any accessed data was protected by the data masking.' }),
    ),
  },
  { ref: 'DataMaskingStatistics', description: 'Statistics for data-masking.' },
)

export type DataMaskingStatistics = Static<typeof DataMaskingStatisticsSchema>

export const DataSplitResultSchema = Type.Object(
  {
    evaluationTable: Type.Optional(TableReferenceSchema),
    testTable: Type.Optional(TableReferenceSchema),
    trainingTable: Type.Optional(TableReferenceSchema),
  },
  {
    ref: 'DataSplitResult',
    description:
      'Data split result. This contains references to the training and evaluation data tables that were used to train the model.',
  },
)

export type DataSplitResult = Static<typeof DataSplitResultSchema>

export const DatasetReferenceSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.String({
        description:
          'Required. A unique ID for this dataset, without the project name. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 1,024 characters.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'Optional. The ID of the project containing this dataset.' }),
    ),
  },
  { ref: 'DatasetReference' },
)

export type DatasetReference = Static<typeof DatasetReferenceSchema>

export const DatasetAccessEntrySchema = Type.Object(
  {
    dataset: Type.Optional(DatasetReferenceSchema),
    targetTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('TARGET_TYPE_UNSPECIFIED'),
          Type.Literal('VIEWS'),
          Type.Literal('ROUTINES'),
        ]),
        {
          description:
            'Which resources in the dataset this entry applies to. Currently, only views are supported, but additional target types may be added in the future.',
        },
      ),
    ),
  },
  {
    ref: 'DatasetAccessEntry',
    description:
      'Grants all resources of particular types in a particular dataset read access to the current dataset. Similar to how individually authorized views work, updates to any resource granted through its dataset (including creation of new resources) requires read permission to referenced resources, plus write permission to the authorizing dataset.',
  },
)

export type DatasetAccessEntry = Static<typeof DatasetAccessEntrySchema>

export const RoutineReferenceSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.String({ description: 'Required. The ID of the dataset containing this routine.' }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'Required. The ID of the project containing this routine.' }),
    ),
    routineId: Type.Optional(
      Type.String({
        description:
          'Required. The ID of the routine. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 256 characters.',
      }),
    ),
  },
  { ref: 'RoutineReference', description: 'Id path of a routine.' },
)

export type RoutineReference = Static<typeof RoutineReferenceSchema>

export const EncryptionConfigurationSchema = Type.Object(
  {
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'Optional. Describes the Cloud KMS encryption key that will be used to protect destination BigQuery table. The BigQuery Service Account associated with your project requires access to this encryption key.',
      }),
    ),
  },
  { ref: 'EncryptionConfiguration' },
)

export type EncryptionConfiguration = Static<typeof EncryptionConfigurationSchema>

export const ExternalDatasetReferenceSchema = Type.Object(
  {
    connection: Type.Optional(
      Type.String({
        description:
          'Required. The connection id that is used to access the external_source. Format: projects/{project_id}/locations/{location_id}/connections/{connection_id}',
      }),
    ),
    externalSource: Type.Optional(
      Type.String({ description: 'Required. External source that backs this dataset.' }),
    ),
  },
  {
    ref: 'ExternalDatasetReference',
    description: 'Configures the access a dataset defined in an external metadata storage.',
  },
)

export type ExternalDatasetReference = Static<typeof ExternalDatasetReferenceSchema>

export const LinkedDatasetSourceSchema = Type.Object(
  { sourceDataset: Type.Optional(DatasetReferenceSchema) },
  {
    ref: 'LinkedDatasetSource',
    description: 'A dataset source type which refers to another BigQuery dataset.',
  },
)

export type LinkedDatasetSource = Static<typeof LinkedDatasetSourceSchema>

export const DatasetSchema = Type.Object(
  {
    access: Type.Optional(
      Type.Array(
        Type.Object(
          {
            dataset: Type.Optional(DatasetAccessEntrySchema),
            domain: Type.Optional(
              Type.String({
                description:
                  '[Pick one] A domain to grant access to. Any users signed in with the domain specified will be granted the specified access. Example: "example.com". Maps to IAM policy member "domain:DOMAIN".',
              }),
            ),
            groupByEmail: Type.Optional(
              Type.String({
                description:
                  '[Pick one] An email address of a Google Group to grant access to. Maps to IAM policy member "group:GROUP".',
              }),
            ),
            iamMember: Type.Optional(
              Type.String({
                description:
                  "[Pick one] Some other type of member that appears in the IAM Policy but isn't a user, group, domain, or special group.",
              }),
            ),
            role: Type.Optional(
              Type.String({
                description:
                  'An IAM role ID that should be granted to the user, group, or domain specified in this access entry. The following legacy mappings will be applied: OWNER <=> roles/bigquery.dataOwner WRITER <=> roles/bigquery.dataEditor READER <=> roles/bigquery.dataViewer This field will accept any of the above formats, but will return only the legacy format. For example, if you set this field to "roles/bigquery.dataOwner", it will be returned back as "OWNER".',
              }),
            ),
            routine: Type.Optional(RoutineReferenceSchema),
            specialGroup: Type.Optional(
              Type.String({
                description:
                  '[Pick one] A special group to grant access to. Possible values include: projectOwners: Owners of the enclosing project. projectReaders: Readers of the enclosing project. projectWriters: Writers of the enclosing project. allAuthenticatedUsers: All authenticated BigQuery users. Maps to similarly-named IAM members.',
              }),
            ),
            userByEmail: Type.Optional(
              Type.String({
                description:
                  '[Pick one] An email address of a user to grant access to. For example: fred@example.com. Maps to IAM policy member "user:EMAIL" or "serviceAccount:EMAIL".',
              }),
            ),
            view: Type.Optional(TableReferenceSchema),
          },
          { description: 'An object that defines dataset access for an entity.' },
        ),
        {
          description:
            'Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER;',
        },
      ),
    ),
    creationTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when this dataset was created, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    datasetReference: Type.Optional(DatasetReferenceSchema),
    defaultCollation: Type.Optional(
      Type.String({
        description:
          "Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
      }),
    ),
    defaultEncryptionConfiguration: Type.Optional(EncryptionConfigurationSchema),
    defaultPartitionExpirationMs: Type.Optional(
      Type.String({
        description:
          'This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.',
      }),
    ),
    defaultRoundingMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROUNDING_MODE_UNSPECIFIED'),
          Type.Literal('ROUND_HALF_AWAY_FROM_ZERO'),
          Type.Literal('ROUND_HALF_EVEN'),
        ],
        {
          description:
            "Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.",
        },
      ),
    ),
    defaultTableExpirationMs: Type.Optional(
      Type.String({
        description:
          "Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.",
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. A user-friendly description of the dataset.' }),
    ),
    etag: Type.Optional(
      Type.String({ description: 'Output only. A hash of the resource.', readOnly: true }),
    ),
    externalDatasetReference: Type.Optional(ExternalDatasetReferenceSchema),
    friendlyName: Type.Optional(
      Type.String({ description: 'Optional. A descriptive name for the dataset.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.',
        readOnly: true,
      }),
    ),
    isCaseInsensitive: Type.Optional(
      Type.Boolean({
        description:
          'Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Output only. The resource type.',
        readOnly: true,
        default: 'bigquery#dataset',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See Creating and Updating Dataset Labels for more information.',
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The date when this dataset was last modified, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    linkedDatasetSource: Type.Optional(LinkedDatasetSourceSchema),
    location: Type.Optional(
      Type.String({
        description:
          'The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
      }),
    ),
    maxTimeTravelHours: Type.Optional(
      Type.String({
        description:
          'Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.',
      }),
    ),
    satisfiesPzi: Type.Optional(
      Type.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    selfLink: Type.Optional(
      Type.String({
        description:
          'Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.',
        readOnly: true,
      }),
    ),
    storageBillingModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('STORAGE_BILLING_MODEL_UNSPECIFIED'),
          Type.Literal('LOGICAL'),
          Type.Literal('PHYSICAL'),
        ],
        { description: 'Optional. Updates storage_billing_model for the dataset.' },
      ),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.Object(
          {
            tagKey: Type.Optional(
              Type.String({
                description:
                  'Required. The namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is org id.',
              }),
            ),
            tagValue: Type.Optional(
              Type.String({
                description:
                  'Required. The friendly short name of the tag value, e.g. "production".',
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
    type: Type.Optional(
      Type.String({
        description:
          'Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog. -- *BIGLAKE_METASTORE - dataset that references a database created in BigLakeMetastore service. --',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Dataset' },
)

export type Dataset = Static<typeof DatasetSchema>

export const DatasetListSchema = Type.Object(
  {
    datasets: Type.Optional(
      Type.Array(
        Type.Object(
          {
            datasetReference: Type.Optional(DatasetReferenceSchema),
            friendlyName: Type.Optional(
              Type.String({
                description:
                  'An alternate name for the dataset. The friendly name is purely decorative in nature.',
              }),
            ),
            id: Type.Optional(
              Type.String({
                description: 'The fully-qualified, unique, opaque ID of the dataset.',
              }),
            ),
            kind: Type.Optional(
              Type.String({
                description:
                  'The resource type. This property always returns the value "bigquery#dataset"',
              }),
            ),
            labels: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                description:
                  'The labels associated with this dataset. You can use these to organize and group your datasets.',
              }),
            ),
            location: Type.Optional(
              Type.String({ description: 'The geographic location where the dataset resides.' }),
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
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. A hash value of the results page. You can use this property to determine if the page has changed since the last request.',
        readOnly: true,
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Output only. The resource type. This property always returns the value "bigquery#datasetList"',
        readOnly: true,
        default: 'bigquery#datasetList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be used to request the next results page. This property is omitted on the final results page.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of skipped locations that were unreachable. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations. Example: "europe-west5"',
      }),
    ),
  },
  {
    ref: 'DatasetList',
    description: 'Response format for a page of results when listing datasets.',
  },
)

export type DatasetList = Static<typeof DatasetListSchema>

export const DestinationTablePropertiesSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. The description for the destination table. This will only be used if the destination table is newly created. If the table already exists and a value different than the current description is provided, the job will fail.',
      }),
    ),
    expirationTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Internal use only.' }),
    ),
    friendlyName: Type.Optional(
      Type.String({
        description:
          'Optional. Friendly name for the destination table. If the table already exists, it should be same as the existing friendly name.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels associated with this table. You can use these to organize and group your tables. This will only be used if the destination table is newly created. If the table already exists and labels are different than the current labels are provided, the job will fail.',
      }),
    ),
  },
  { ref: 'DestinationTableProperties', description: 'Properties for the destination table.' },
)

export type DestinationTableProperties = Static<typeof DestinationTablePropertiesSchema>

export const DimensionalityReductionMetricsSchema = Type.Object(
  {
    totalExplainedVarianceRatio: Type.Optional(
      Type.Number({
        description: 'Total percentage of variance explained by the selected principal components.',
      }),
    ),
  },
  {
    ref: 'DimensionalityReductionMetrics',
    description: 'Model evaluation metrics for dimensionality reduction models.',
  },
)

export type DimensionalityReductionMetrics = Static<typeof DimensionalityReductionMetricsSchema>

export const DmlStatisticsSchema = Type.Object(
  {
    deletedRowCount: Type.Optional(
      Type.String({
        description:
          'Output only. Number of deleted Rows. populated by DML DELETE, MERGE and TRUNCATE statements.',
        readOnly: true,
      }),
    ),
    insertedRowCount: Type.Optional(
      Type.String({
        description:
          'Output only. Number of inserted Rows. Populated by DML INSERT and MERGE statements',
        readOnly: true,
      }),
    ),
    updatedRowCount: Type.Optional(
      Type.String({
        description:
          'Output only. Number of updated Rows. Populated by DML UPDATE and MERGE statements.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DmlStatistics', description: 'Detailed statistics for DML statements' },
)

export type DmlStatistics = Static<typeof DmlStatisticsSchema>

export const DoubleCandidatesSchema = Type.Object(
  {
    candidates: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Candidates for the double parameter in increasing order.',
      }),
    ),
  },
  { ref: 'DoubleCandidates', description: 'Discrete candidates of a double hyperparameter.' },
)

export type DoubleCandidates = Static<typeof DoubleCandidatesSchema>

export const DoubleRangeSchema = Type.Object(
  {
    max: Type.Optional(Type.Number({ description: 'Max value of the double parameter.' })),
    min: Type.Optional(Type.Number({ description: 'Min value of the double parameter.' })),
  },
  { ref: 'DoubleRange', description: 'Range of a double hyperparameter.' },
)

export type DoubleRange = Static<typeof DoubleRangeSchema>

export const DoubleHparamSearchSpaceSchema = Type.Object(
  { candidates: Type.Optional(DoubleCandidatesSchema), range: Type.Optional(DoubleRangeSchema) },
  { ref: 'DoubleHparamSearchSpace', description: 'Search space for a double hyperparameter.' },
)

export type DoubleHparamSearchSpace = Static<typeof DoubleHparamSearchSpaceSchema>

export const ErrorProtoSchema = Type.Object(
  {
    debugInfo: Type.Optional(
      Type.String({
        description:
          'Debugging information. This property is internal to Google and should not be used.',
      }),
    ),
    location: Type.Optional(
      Type.String({ description: 'Specifies where the error occurred, if present.' }),
    ),
    message: Type.Optional(
      Type.String({ description: 'A human-readable description of the error.' }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'A short error code that summarizes the error.' }),
    ),
  },
  { ref: 'ErrorProto', description: 'Error details.' },
)

export type ErrorProto = Static<typeof ErrorProtoSchema>

export const MultiClassClassificationMetricsSchema = Type.Object(
  {
    aggregateClassificationMetrics: Type.Optional(AggregateClassificationMetricsSchema),
    confusionMatrixList: Type.Optional(
      Type.Array(ConfusionMatrixSchema, {
        description: 'Confusion matrix at different thresholds.',
      }),
    ),
  },
  {
    ref: 'MultiClassClassificationMetrics',
    description: 'Evaluation metrics for multi-class classification/classifier models.',
  },
)

export type MultiClassClassificationMetrics = Static<typeof MultiClassClassificationMetricsSchema>

export const RankingMetricsSchema = Type.Object(
  {
    averageRank: Type.Optional(
      Type.Number({
        description:
          'Determines the goodness of a ranking by computing the percentile rank from the predicted confidence and dividing it by the original rank.',
      }),
    ),
    meanAveragePrecision: Type.Optional(
      Type.Number({
        description:
          'Calculates a precision per user for all the items by ranking them and then averages all the precisions across all the users.',
      }),
    ),
    meanSquaredError: Type.Optional(
      Type.Number({
        description:
          'Similar to the mean squared error computed in regression and explicit recommendation models except instead of computing the rating directly, the output from evaluate is computed against a preference which is 1 or 0 depending on if the rating exists or not.',
      }),
    ),
    normalizedDiscountedCumulativeGain: Type.Optional(
      Type.Number({
        description:
          'A metric to determine the goodness of a ranking calculated from the predicted confidence by comparing it to an ideal rank measured by the original ratings.',
      }),
    ),
  },
  {
    ref: 'RankingMetrics',
    description:
      'Evaluation metrics used by weighted-ALS models specified by feedback_type=implicit.',
  },
)

export type RankingMetrics = Static<typeof RankingMetricsSchema>

export const RegressionMetricsSchema = Type.Object(
  {
    meanAbsoluteError: Type.Optional(Type.Number({ description: 'Mean absolute error.' })),
    meanSquaredError: Type.Optional(Type.Number({ description: 'Mean squared error.' })),
    meanSquaredLogError: Type.Optional(Type.Number({ description: 'Mean squared log error.' })),
    medianAbsoluteError: Type.Optional(Type.Number({ description: 'Median absolute error.' })),
    rSquared: Type.Optional(
      Type.Number({ description: 'R^2 score. This corresponds to r2_score in ML.EVALUATE.' }),
    ),
  },
  {
    ref: 'RegressionMetrics',
    description:
      'Evaluation metrics for regression and explicit feedback type matrix factorization models.',
  },
)

export type RegressionMetrics = Static<typeof RegressionMetricsSchema>

export const EvaluationMetricsSchema = Type.Object(
  {
    arimaForecastingMetrics: Type.Optional(ArimaForecastingMetricsSchema),
    binaryClassificationMetrics: Type.Optional(BinaryClassificationMetricsSchema),
    clusteringMetrics: Type.Optional(ClusteringMetricsSchema),
    dimensionalityReductionMetrics: Type.Optional(DimensionalityReductionMetricsSchema),
    multiClassClassificationMetrics: Type.Optional(MultiClassClassificationMetricsSchema),
    rankingMetrics: Type.Optional(RankingMetricsSchema),
    regressionMetrics: Type.Optional(RegressionMetricsSchema),
  },
  {
    ref: 'EvaluationMetrics',
    description:
      'Evaluation metrics of a model. These are either computed on all training data or just the eval data based on whether eval data was used during training. These are not present for imported models.',
  },
)

export type EvaluationMetrics = Static<typeof EvaluationMetricsSchema>

export const ExplainQueryStepSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ description: 'Machine-readable operation type.' })),
    substeps: Type.Optional(
      Type.Array(Type.String(), { description: 'Human-readable description of the step(s).' }),
    ),
  },
  { ref: 'ExplainQueryStep', description: 'An operation within a stage.' },
)

export type ExplainQueryStep = Static<typeof ExplainQueryStepSchema>

export const ExplainQueryStageSchema = Type.Object(
  {
    completedParallelInputs: Type.Optional(
      Type.String({ description: 'Number of parallel input segments completed.' }),
    ),
    computeMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPUTE_MODE_UNSPECIFIED'),
          Type.Literal('BIGQUERY'),
          Type.Literal('BI_ENGINE'),
        ],
        { description: 'Output only. Compute mode for this stage.', readOnly: true },
      ),
    ),
    computeMsAvg: Type.Optional(
      Type.String({ description: 'Milliseconds the average shard spent on CPU-bound tasks.' }),
    ),
    computeMsMax: Type.Optional(
      Type.String({ description: 'Milliseconds the slowest shard spent on CPU-bound tasks.' }),
    ),
    computeRatioAvg: Type.Optional(
      Type.Number({
        description: 'Relative amount of time the average shard spent on CPU-bound tasks.',
      }),
    ),
    computeRatioMax: Type.Optional(
      Type.Number({
        description: 'Relative amount of time the slowest shard spent on CPU-bound tasks.',
      }),
    ),
    endMs: Type.Optional(
      Type.String({ description: 'Stage end time represented as milliseconds since the epoch.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique ID for the stage within the plan.' })),
    inputStages: Type.Optional(
      Type.Array(Type.String(), { description: 'IDs for stages that are inputs to this stage.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Human-readable name for the stage.' })),
    parallelInputs: Type.Optional(
      Type.String({ description: 'Number of parallel input segments to be processed' }),
    ),
    readMsAvg: Type.Optional(
      Type.String({ description: 'Milliseconds the average shard spent reading input.' }),
    ),
    readMsMax: Type.Optional(
      Type.String({ description: 'Milliseconds the slowest shard spent reading input.' }),
    ),
    readRatioAvg: Type.Optional(
      Type.Number({
        description: 'Relative amount of time the average shard spent reading input.',
      }),
    ),
    readRatioMax: Type.Optional(
      Type.Number({
        description: 'Relative amount of time the slowest shard spent reading input.',
      }),
    ),
    recordsRead: Type.Optional(
      Type.String({ description: 'Number of records read into the stage.' }),
    ),
    recordsWritten: Type.Optional(
      Type.String({ description: 'Number of records written by the stage.' }),
    ),
    shuffleOutputBytes: Type.Optional(
      Type.String({ description: 'Total number of bytes written to shuffle.' }),
    ),
    shuffleOutputBytesSpilled: Type.Optional(
      Type.String({ description: 'Total number of bytes written to shuffle and spilled to disk.' }),
    ),
    slotMs: Type.Optional(Type.String({ description: 'Slot-milliseconds used by the stage.' })),
    startMs: Type.Optional(
      Type.String({ description: 'Stage start time represented as milliseconds since the epoch.' }),
    ),
    status: Type.Optional(Type.String({ description: 'Current status for this stage.' })),
    steps: Type.Optional(
      Type.Array(ExplainQueryStepSchema, {
        description:
          'List of operations within the stage in dependency order (approximately chronological).',
      }),
    ),
    waitMsAvg: Type.Optional(
      Type.String({ description: 'Milliseconds the average shard spent waiting to be scheduled.' }),
    ),
    waitMsMax: Type.Optional(
      Type.String({ description: 'Milliseconds the slowest shard spent waiting to be scheduled.' }),
    ),
    waitRatioAvg: Type.Optional(
      Type.Number({
        description: 'Relative amount of time the average shard spent waiting to be scheduled.',
      }),
    ),
    waitRatioMax: Type.Optional(
      Type.Number({
        description: 'Relative amount of time the slowest shard spent waiting to be scheduled.',
      }),
    ),
    writeMsAvg: Type.Optional(
      Type.String({ description: 'Milliseconds the average shard spent on writing output.' }),
    ),
    writeMsMax: Type.Optional(
      Type.String({ description: 'Milliseconds the slowest shard spent on writing output.' }),
    ),
    writeRatioAvg: Type.Optional(
      Type.Number({
        description: 'Relative amount of time the average shard spent on writing output.',
      }),
    ),
    writeRatioMax: Type.Optional(
      Type.Number({
        description: 'Relative amount of time the slowest shard spent on writing output.',
      }),
    ),
  },
  { ref: 'ExplainQueryStage', description: 'A single stage of query execution.' },
)

export type ExplainQueryStage = Static<typeof ExplainQueryStageSchema>

export const ExplanationSchema = Type.Object(
  {
    attribution: Type.Optional(Type.Number({ description: 'Attribution of feature.' })),
    featureName: Type.Optional(
      Type.String({
        description:
          'The full feature name. For non-numerical features, will be formatted like `.`. Overall size of feature name will always be truncated to first 120 characters.',
      }),
    ),
  },
  { ref: 'Explanation', description: 'Explanation for a single feature.' },
)

export type Explanation = Static<typeof ExplanationSchema>

export const ExportDataStatisticsSchema = Type.Object(
  {
    fileCount: Type.Optional(
      Type.String({
        description: 'Number of destination files generated in case of EXPORT DATA statement only.',
      }),
    ),
    rowCount: Type.Optional(
      Type.String({
        description:
          '[Alpha] Number of destination rows generated in case of EXPORT DATA statement only.',
      }),
    ),
  },
  {
    ref: 'ExportDataStatistics',
    description:
      'Statistics for the EXPORT DATA statement as part of Query Job. EXTRACT JOB statistics are populated in JobStatistics4.',
  },
)

export type ExportDataStatistics = Static<typeof ExportDataStatisticsSchema>

export const GoogleSheetsOptionsSchema = Type.Object(
  {
    range: Type.Optional(
      Type.String({
        description:
          'Optional. Range of a sheet to query from. Only used when non-empty. Typical format: sheet_name!top_left_cell_id:bottom_right_cell_id For example: sheet1!A1:B20',
      }),
    ),
    skipLeadingRows: Type.Optional(
      Type.String({
        description:
          'Optional. The number of rows at the top of a sheet that BigQuery will skip when reading the data. The default value is 0. This property is useful if you have header rows that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
      }),
    ),
  },
  { ref: 'GoogleSheetsOptions', description: 'Options specific to Google Sheets data sources.' },
)

export type GoogleSheetsOptions = Static<typeof GoogleSheetsOptionsSchema>

export const HivePartitioningOptionsSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. For permanent external tables, this field is populated with the hive partition keys in the order they were inferred. The types of the partition keys can be deduced by checking the table schema (which will include the partition keys). Not every API will populate this field in the output. For example, Tables.Get will populate it, but Tables.List will not contain this field.',
        readOnly: true,
      }),
    ),
    mode: Type.Optional(
      Type.String({
        description:
          'Optional. When set, what mode of hive partitioning to use when reading data. The following modes are supported: * AUTO: automatically infer partition key name(s) and type(s). * STRINGS: automatically infer partition key name(s). All types are strings. * CUSTOM: partition key schema is encoded in the source URI prefix. Not all storage formats support hive partitioning. Requesting hive partitioning on an unsupported format will lead to an error. Currently supported formats are: JSON, CSV, ORC, Avro and Parquet.',
      }),
    ),
    requirePartitionFilter: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified. Note that this field should only be true when creating a permanent external table or querying a temporary external table. Hive-partitioned loads with require_partition_filter explicitly set to true will fail.',
        default: false,
      }),
    ),
    sourceUriPrefix: Type.Optional(
      Type.String({
        description:
          'Optional. When hive partition detection is requested, a common prefix for all source uris must be required. The prefix must end immediately before the partition key encoding begins. For example, consider files following this data layout: gs://bucket/path_to_table/dt=2019-06-01/country=USA/id=7/file.avro gs://bucket/path_to_table/dt=2019-05-31/country=CA/id=3/file.avro When hive partitioning is requested with either AUTO or STRINGS detection, the common prefix can be either of gs://bucket/path_to_table or gs://bucket/path_to_table/. CUSTOM detection requires encoding the partitioning schema immediately after the common prefix. For CUSTOM, any of * gs://bucket/path_to_table/{dt:DATE}/{country:STRING}/{id:INTEGER} * gs://bucket/path_to_table/{dt:STRING}/{country:STRING}/{id:INTEGER} * gs://bucket/path_to_table/{dt:DATE}/{country:STRING}/{id:STRING} would all be valid source URI prefixes.',
      }),
    ),
  },
  {
    ref: 'HivePartitioningOptions',
    description: 'Options for configuring hive partitioning detect.',
  },
)

export type HivePartitioningOptions = Static<typeof HivePartitioningOptionsSchema>

export const JsonOptionsSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.String({
        description:
          'Optional. The character encoding of the data. The supported values are UTF-8, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8.',
      }),
    ),
  },
  { ref: 'JsonOptions', description: 'Json Options for load and make external tables.' },
)

export type JsonOptions = Static<typeof JsonOptionsSchema>

export const ParquetOptionsSchema = Type.Object(
  {
    enableListInference: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether to use schema inference specifically for Parquet LIST logical type.',
      }),
    ),
    enumAsString: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether to infer Parquet ENUM logical type as STRING instead of BYTES by default.',
      }),
    ),
  },
  { ref: 'ParquetOptions', description: 'Parquet Options for load and make external tables.' },
)

export type ParquetOptions = Static<typeof ParquetOptionsSchema>

export const TableFieldSchemaSchema = Type.Cyclic(
  {
    TableFieldSchemaSchema: Type.Object(
      {
        categories: Type.Optional(
          Type.Object(
            { names: Type.Optional(Type.Array(Type.String(), { description: 'Deprecated.' })) },
            { description: 'Deprecated.' },
          ),
        ),
        collation: Type.Optional(
          Type.String({
            description:
              "Optional. Field collation can be set only when the type of field is STRING. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
          }),
        ),
        defaultValueExpression: Type.Optional(
          Type.String({
            description:
              'Optional. A SQL expression to specify the [default value] (https://cloud.google.com/bigquery/docs/default-values) for this field.',
          }),
        ),
        description: Type.Optional(
          Type.String({
            description: 'Optional. The field description. The maximum length is 1,024 characters.',
          }),
        ),
        fields: Type.Optional(
          Type.Array(Type.Ref('TableFieldSchemaSchema'), {
            description:
              'Optional. Describes the nested schema fields if the type property is set to RECORD.',
          }),
        ),
        maxLength: Type.Optional(
          Type.String({
            description:
              'Optional. Maximum length of values of this field for STRINGS or BYTES. If max_length is not specified, no maximum length constraint is imposed on this field. If type = "STRING", then max_length represents the maximum UTF-8 length of strings in this field. If type = "BYTES", then max_length represents the maximum number of bytes in this field. It is invalid to set this field if type ≠ "STRING" and ≠ "BYTES".',
          }),
        ),
        mode: Type.Optional(
          Type.String({
            description:
              'Optional. The field mode. Possible values include NULLABLE, REQUIRED and REPEATED. The default value is NULLABLE.',
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'Required. The field name. The name must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_), and must start with a letter or underscore. The maximum length is 300 characters.',
          }),
        ),
        policyTags: Type.Optional(
          Type.Object(
            {
              names: Type.Optional(
                Type.Array(Type.String(), {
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
        precision: Type.Optional(
          Type.String({
            description:
              'Optional. Precision (maximum number of total digits in base 10) and scale (maximum number of digits in the fractional part in base 10) constraints for values of this field for NUMERIC or BIGNUMERIC. It is invalid to set precision or scale if type ≠ "NUMERIC" and ≠ "BIGNUMERIC". If precision and scale are not specified, no value range constraint is imposed on this field insofar as values are permitted by the type. Values of this NUMERIC or BIGNUMERIC field must be in this range when: * Precision (P) and scale (S) are specified: [-10P-S + 10-S, 10P-S - 10-S] * Precision (P) is specified but not scale (and thus scale is interpreted to be equal to zero): [-10P + 1, 10P - 1]. Acceptable values for precision and scale if both are specified: * If type = "NUMERIC": 1 ≤ precision - scale ≤ 29 and 0 ≤ scale ≤ 9. * If type = "BIGNUMERIC": 1 ≤ precision - scale ≤ 38 and 0 ≤ scale ≤ 38. Acceptable values for precision if only precision is specified but not scale (and thus scale is interpreted to be equal to zero): * If type = "NUMERIC": 1 ≤ precision ≤ 29. * If type = "BIGNUMERIC": 1 ≤ precision ≤ 38. If scale is specified but not precision, then it is invalid.',
          }),
        ),
        rangeElementType: Type.Optional(
          Type.Object(
            {
              type: Type.Optional(
                Type.String({
                  description: 'Required. The type of a field element. See TableFieldSchema.type.',
                }),
              ),
            },
            { description: 'Represents the type of a field element.' },
          ),
        ),
        roundingMode: Type.Optional(
          Type.Union(
            [
              Type.Literal('ROUNDING_MODE_UNSPECIFIED'),
              Type.Literal('ROUND_HALF_AWAY_FROM_ZERO'),
              Type.Literal('ROUND_HALF_EVEN'),
            ],
            {
              description:
                'Optional. Specifies the rounding mode to be used when storing values of NUMERIC and BIGNUMERIC type.',
            },
          ),
        ),
        scale: Type.Optional(
          Type.String({ description: 'Optional. See documentation for precision.' }),
        ),
        type: Type.Optional(
          Type.String({
            description:
              'Required. The field data type. Possible values include: * STRING * BYTES * INTEGER (or INT64) * FLOAT (or FLOAT64) * BOOLEAN (or BOOL) * TIMESTAMP * DATE * TIME * DATETIME * GEOGRAPHY * NUMERIC * BIGNUMERIC * JSON * RECORD (or STRUCT) Use of RECORD/STRUCT indicates that the field contains a nested schema.',
          }),
        ),
      },
      { description: 'A field in TableSchema' },
    ),
  },
  'TableFieldSchemaSchema',
  { ref: 'TableFieldSchema' },
)

export type TableFieldSchema = Static<typeof TableFieldSchemaSchema>

export const TableSchemaSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(TableFieldSchemaSchema, { description: 'Describes the fields in a table.' }),
    ),
  },
  { ref: 'TableSchema', description: 'Schema of a table' },
)

export type TableSchema = Static<typeof TableSchemaSchema>

export const ExternalDataConfigurationSchema = Type.Object(
  {
    autodetect: Type.Optional(
      Type.Boolean({
        description:
          'Try to detect schema and format options automatically. Any option specified explicitly will be honored.',
      }),
    ),
    avroOptions: Type.Optional(AvroOptionsSchema),
    bigtableOptions: Type.Optional(BigtableOptionsSchema),
    compression: Type.Optional(
      Type.String({
        description:
          'Optional. The compression type of the data source. Possible values include GZIP and NONE. The default value is NONE. This setting is ignored for Google Cloud Bigtable, Google Cloud Datastore backups, Avro, ORC and Parquet formats. An empty string is an invalid value.',
      }),
    ),
    connectionId: Type.Optional(
      Type.String({
        description:
          'Optional. The connection specifying the credentials to be used to read external storage, such as Azure Blob, Cloud Storage, or S3. The connection_id can have the form "<project\\_id>.<location\\_id>.<connection\\_id>" or "projects/<project\\_id>/locations/<location\\_id>/connections/<connection\\_id>".',
      }),
    ),
    csvOptions: Type.Optional(CsvOptionsSchema),
    decimalTargetTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('DECIMAL_TARGET_TYPE_UNSPECIFIED'),
          Type.Literal('NUMERIC'),
          Type.Literal('BIGNUMERIC'),
          Type.Literal('STRING'),
        ]),
        {
          description:
            'Defines the list of possible SQL data types to which the source decimal values are converted. This list and the precision and the scale parameters of the decimal field determine the target type. In the order of NUMERIC, BIGNUMERIC, and STRING, a type is picked if it is in the specified list and if it supports the precision and the scale. STRING supports all precision and scale values. If none of the listed types supports the precision and the scale, the type supporting the widest range in the specified list is picked, and if a value exceeds the supported range when reading the data, an error will be thrown. Example: Suppose the value of this field is ["NUMERIC", "BIGNUMERIC"]. If (precision,scale) is: * (38,9) -> NUMERIC; * (39,9) -> BIGNUMERIC (NUMERIC cannot hold 30 integer digits); * (38,10) -> BIGNUMERIC (NUMERIC cannot hold 10 fractional digits); * (76,38) -> BIGNUMERIC; * (77,38) -> BIGNUMERIC (error if value exeeds supported range). This field cannot contain duplicate types. The order of the types in this field is ignored. For example, ["BIGNUMERIC", "NUMERIC"] is the same as ["NUMERIC", "BIGNUMERIC"] and NUMERIC always takes precedence over BIGNUMERIC. Defaults to ["NUMERIC", "STRING"] for ORC and ["NUMERIC"] for the other file formats.',
        },
      ),
    ),
    fileSetSpecType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH'),
          Type.Literal('FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST'),
        ],
        {
          description:
            'Optional. Specifies how source URIs are interpreted for constructing the file set to load. By default source URIs are expanded against the underlying storage. Other options include specifying manifest files. Only applicable to object storage systems.',
        },
      ),
    ),
    googleSheetsOptions: Type.Optional(GoogleSheetsOptionsSchema),
    hivePartitioningOptions: Type.Optional(HivePartitioningOptionsSchema),
    ignoreUnknownValues: Type.Optional(
      Type.Boolean({
        description:
          "Optional. Indicates if BigQuery should allow extra values that are not represented in the table schema. If true, the extra values are ignored. If false, records with extra columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. The sourceFormat property determines what BigQuery treats as an extra value: CSV: Trailing columns JSON: Named values that don't match any column names Google Cloud Bigtable: This setting is ignored. Google Cloud Datastore backups: This setting is ignored. Avro: This setting is ignored. ORC: This setting is ignored. Parquet: This setting is ignored.",
      }),
    ),
    jsonExtension: Type.Optional(
      Type.Union([Type.Literal('JSON_EXTENSION_UNSPECIFIED'), Type.Literal('GEOJSON')], {
        description:
          'Optional. Load option to be used together with source_format newline-delimited JSON to indicate that a variant of JSON is being loaded. To load newline-delimited GeoJSON, specify GEOJSON (and source_format must be set to NEWLINE_DELIMITED_JSON).',
      }),
    ),
    jsonOptions: Type.Optional(JsonOptionsSchema),
    maxBadRecords: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum number of bad records that BigQuery can ignore when reading data. If the number of bad records exceeds this value, an invalid error is returned in the job result. The default value is 0, which requires that all records are valid. This setting is ignored for Google Cloud Bigtable, Google Cloud Datastore backups, Avro, ORC and Parquet formats.',
      }),
    ),
    metadataCacheMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('METADATA_CACHE_MODE_UNSPECIFIED'),
          Type.Literal('AUTOMATIC'),
          Type.Literal('MANUAL'),
        ],
        {
          description:
            'Optional. Metadata Cache Mode for the table. Set this to enable caching of metadata from external data source.',
        },
      ),
    ),
    objectMetadata: Type.Optional(
      Type.Union(
        [
          Type.Literal('OBJECT_METADATA_UNSPECIFIED'),
          Type.Literal('DIRECTORY'),
          Type.Literal('SIMPLE'),
        ],
        {
          description:
            'Optional. ObjectMetadata is used to create Object Tables. Object Tables contain a listing of objects (with their metadata) found at the source_uris. If ObjectMetadata is set, source_format should be omitted. Currently SIMPLE is the only supported Object Metadata type.',
        },
      ),
    ),
    parquetOptions: Type.Optional(ParquetOptionsSchema),
    referenceFileSchemaUri: Type.Optional(
      Type.String({
        description:
          'Optional. When creating an external table, the user can provide a reference file with the table schema. This is enabled for the following formats: AVRO, PARQUET, ORC.',
      }),
    ),
    schema: Type.Optional(TableSchemaSchema),
    sourceFormat: Type.Optional(
      Type.String({
        description:
          '[Required] The data format. For CSV files, specify "CSV". For Google sheets, specify "GOOGLE_SHEETS". For newline-delimited JSON, specify "NEWLINE_DELIMITED_JSON". For Avro files, specify "AVRO". For Google Cloud Datastore backups, specify "DATASTORE_BACKUP". For Apache Iceberg tables, specify "ICEBERG". For ORC files, specify "ORC". For Parquet files, specify "PARQUET". [Beta] For Google Cloud Bigtable, specify "BIGTABLE".',
      }),
    ),
    sourceUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "[Required] The fully-qualified URIs that point to your data in Google Cloud. For Google Cloud Storage URIs: Each URI can contain one '*' wildcard character and it must come after the 'bucket' name. Size limits related to load jobs apply to external data sources. For Google Cloud Bigtable URIs: Exactly one URI can be specified and it has be a fully specified and valid HTTPS URL for a Google Cloud Bigtable table. For Google Cloud Datastore backups, exactly one URI can be specified. Also, the '*' wildcard character is not allowed.",
      }),
    ),
  },
  { ref: 'ExternalDataConfiguration' },
)

export type ExternalDataConfiguration = Static<typeof ExternalDataConfigurationSchema>

export const ExternalServiceCostSchema = Type.Object(
  {
    bytesBilled: Type.Optional(
      Type.String({ description: 'External service cost in terms of bigquery bytes billed.' }),
    ),
    bytesProcessed: Type.Optional(
      Type.String({ description: 'External service cost in terms of bigquery bytes processed.' }),
    ),
    externalService: Type.Optional(Type.String({ description: 'External service name.' })),
    reservedSlotCount: Type.Optional(
      Type.String({
        description:
          'Non-preemptable reserved slots used for external job. For example, reserved slots for Cloua AI Platform job are the VM usages converted to BigQuery slot with equivalent mount of price.',
      }),
    ),
    slotMs: Type.Optional(
      Type.String({ description: 'External service cost in terms of bigquery slot milliseconds.' }),
    ),
  },
  {
    ref: 'ExternalServiceCost',
    description:
      'The external service cost is a portion of the total cost, these costs are not additive with total_bytes_billed. Moreover, this field only track external service costs that will show up as BigQuery costs (e.g. training BigQuery ML job with google cloud CAIP or Automl Tables services), not other costs which may be accrued by running the query (e.g. reading from Bigtable or Cloud Storage). The external service costs with different billing sku (e.g. CAIP job is charged based on VM usage) are converted to BigQuery billed_bytes and slot_ms with equivalent amount of US dollars. Services may not directly correlate to these metrics, but these are the equivalents for billing purposes. Output only.',
  },
)

export type ExternalServiceCost = Static<typeof ExternalServiceCostSchema>

export const GetPolicyOptionsSchema = Type.Object(
  {
    requestedPolicyVersion: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  { ref: 'GetPolicyOptions', description: 'Encapsulates settings provided to GetIamPolicy.' },
)

export type GetPolicyOptions = Static<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Type.Object(
  { options: Type.Optional(GetPolicyOptionsSchema) },
  { ref: 'GetIamPolicyRequest', description: 'Request message for `GetIamPolicy` method.' },
)

export type GetIamPolicyRequest = Static<typeof GetIamPolicyRequestSchema>

export const JobReferenceSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.String({
        description:
          'Required. The ID of the job. The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-). The maximum length is 1,024 characters.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. The geographic location of the job. The default value is US. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations',
      }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'Required. The ID of the project containing this job.' }),
    ),
  },
  {
    ref: 'JobReference',
    description: 'A job reference is a fully qualified identifier for referring to a job.',
  },
)

export type JobReference = Static<typeof JobReferenceSchema>

export const TableCellSchema = Type.Object({ v: Type.Optional(Type.Any()) }, { ref: 'TableCell' })

export type TableCell = Static<typeof TableCellSchema>

export const TableRowSchema = Type.Object(
  {
    f: Type.Optional(
      Type.Array(TableCellSchema, {
        description: 'Represents a single row in the result set, consisting of one or more fields.',
      }),
    ),
  },
  { ref: 'TableRow' },
)

export type TableRow = Static<typeof TableRowSchema>

export const GetQueryResultsResponseSchema = Type.Object(
  {
    cacheHit: Type.Optional(
      Type.Boolean({ description: 'Whether the query result was fetched from the query cache.' }),
    ),
    errors: Type.Optional(
      Type.Array(ErrorProtoSchema, {
        description:
          'Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).',
        readOnly: true,
      }),
    ),
    etag: Type.Optional(Type.String({ description: 'A hash of this response.' })),
    jobComplete: Type.Optional(
      Type.Boolean({
        description:
          'Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.',
      }),
    ),
    jobReference: Type.Optional(JobReferenceSchema),
    kind: Type.Optional(
      Type.String({
        description: 'The resource type of the response.',
        default: 'bigquery#getQueryResultsResponse',
      }),
    ),
    numDmlAffectedRows: Type.Optional(
      Type.String({
        description:
          'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
        readOnly: true,
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'A token used for paging results. When this token is non-empty, it indicates additional results are available.',
      }),
    ),
    rows: Type.Optional(
      Type.Array(TableRowSchema, {
        description:
          'An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above. Present only when the query completes successfully. The REST-based representation of this data leverages a series of JSON f,v objects for indicating fields and values.',
      }),
    ),
    schema: Type.Optional(TableSchemaSchema),
    totalBytesProcessed: Type.Optional(
      Type.String({ description: 'The total number of bytes processed for this query.' }),
    ),
    totalRows: Type.Optional(
      Type.String({
        description:
          'The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results. Present only when the query completes successfully.',
      }),
    ),
  },
  { ref: 'GetQueryResultsResponse', description: 'Response object of GetQueryResults.' },
)

export type GetQueryResultsResponse = Static<typeof GetQueryResultsResponseSchema>

export const GetServiceAccountResponseSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'The service account email address.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The resource type of the response.',
        default: 'bigquery#getServiceAccountResponse',
      }),
    ),
  },
  { ref: 'GetServiceAccountResponse', description: 'Response object of GetServiceAccount' },
)

export type GetServiceAccountResponse = Static<typeof GetServiceAccountResponseSchema>

export const GlobalExplanationSchema = Type.Object(
  {
    classLabel: Type.Optional(
      Type.String({
        description:
          'Class label for this set of global explanations. Will be empty/null for binary logistic and linear regression models. Sorted alphabetically in descending order.',
      }),
    ),
    explanations: Type.Optional(
      Type.Array(ExplanationSchema, {
        description:
          'A list of the top global explanations. Sorted by absolute value of attribution in descending order.',
      }),
    ),
  },
  {
    ref: 'GlobalExplanation',
    description: 'Global explanations containing the top most important features after training.',
  },
)

export type GlobalExplanation = Static<typeof GlobalExplanationSchema>

export const HighCardinalityJoinSchema = Type.Object(
  {
    leftRows: Type.Optional(
      Type.String({ description: 'Output only. Count of left input rows.', readOnly: true }),
    ),
    outputRows: Type.Optional(
      Type.String({ description: 'Output only. Count of the output rows.', readOnly: true }),
    ),
    rightRows: Type.Optional(
      Type.String({ description: 'Output only. Count of right input rows.', readOnly: true }),
    ),
    stepIndex: Type.Optional(
      Type.Integer({
        description: 'Output only. The index of the join operator in the ExplainQueryStep lists.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'HighCardinalityJoin', description: 'High cardinality join detailed information.' },
)

export type HighCardinalityJoin = Static<typeof HighCardinalityJoinSchema>

export const StringHparamSearchSpaceSchema = Type.Object(
  {
    candidates: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Canididates for the string or enum parameter in lower case.',
      }),
    ),
  },
  { ref: 'StringHparamSearchSpace', description: 'Search space for string and enum.' },
)

export type StringHparamSearchSpace = Static<typeof StringHparamSearchSpaceSchema>

export const IntCandidatesSchema = Type.Object(
  {
    candidates: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Candidates for the int parameter in increasing order.',
      }),
    ),
  },
  { ref: 'IntCandidates', description: 'Discrete candidates of an int hyperparameter.' },
)

export type IntCandidates = Static<typeof IntCandidatesSchema>

export const IntRangeSchema = Type.Object(
  {
    max: Type.Optional(Type.String({ description: 'Max value of the int parameter.' })),
    min: Type.Optional(Type.String({ description: 'Min value of the int parameter.' })),
  },
  { ref: 'IntRange', description: 'Range of an int hyperparameter.' },
)

export type IntRange = Static<typeof IntRangeSchema>

export const IntHparamSearchSpaceSchema = Type.Object(
  { candidates: Type.Optional(IntCandidatesSchema), range: Type.Optional(IntRangeSchema) },
  { ref: 'IntHparamSearchSpace', description: 'Search space for an int hyperparameter.' },
)

export type IntHparamSearchSpace = Static<typeof IntHparamSearchSpaceSchema>

export const IntArraySchema = Type.Object(
  {
    elements: Type.Optional(
      Type.Array(Type.String(), { description: 'Elements in the int array.' }),
    ),
  },
  { ref: 'IntArray', description: 'An array of int.' },
)

export type IntArray = Static<typeof IntArraySchema>

export const IntArrayHparamSearchSpaceSchema = Type.Object(
  {
    candidates: Type.Optional(
      Type.Array(IntArraySchema, { description: 'Candidates for the int array parameter.' }),
    ),
  },
  { ref: 'IntArrayHparamSearchSpace', description: 'Search space for int array.' },
)

export type IntArrayHparamSearchSpace = Static<typeof IntArrayHparamSearchSpaceSchema>

export const HparamSearchSpacesSchema = Type.Object(
  {
    activationFn: Type.Optional(StringHparamSearchSpaceSchema),
    batchSize: Type.Optional(IntHparamSearchSpaceSchema),
    boosterType: Type.Optional(StringHparamSearchSpaceSchema),
    colsampleBylevel: Type.Optional(DoubleHparamSearchSpaceSchema),
    colsampleBynode: Type.Optional(DoubleHparamSearchSpaceSchema),
    colsampleBytree: Type.Optional(DoubleHparamSearchSpaceSchema),
    dartNormalizeType: Type.Optional(StringHparamSearchSpaceSchema),
    dropout: Type.Optional(DoubleHparamSearchSpaceSchema),
    hiddenUnits: Type.Optional(IntArrayHparamSearchSpaceSchema),
    l1Reg: Type.Optional(DoubleHparamSearchSpaceSchema),
    l2Reg: Type.Optional(DoubleHparamSearchSpaceSchema),
    learnRate: Type.Optional(DoubleHparamSearchSpaceSchema),
    maxTreeDepth: Type.Optional(IntHparamSearchSpaceSchema),
    minSplitLoss: Type.Optional(DoubleHparamSearchSpaceSchema),
    minTreeChildWeight: Type.Optional(IntHparamSearchSpaceSchema),
    numClusters: Type.Optional(IntHparamSearchSpaceSchema),
    numFactors: Type.Optional(IntHparamSearchSpaceSchema),
    numParallelTree: Type.Optional(IntHparamSearchSpaceSchema),
    optimizer: Type.Optional(StringHparamSearchSpaceSchema),
    subsample: Type.Optional(DoubleHparamSearchSpaceSchema),
    treeMethod: Type.Optional(StringHparamSearchSpaceSchema),
    walsAlpha: Type.Optional(DoubleHparamSearchSpaceSchema),
  },
  {
    ref: 'HparamSearchSpaces',
    description: 'Hyperparameter search spaces. These should be a subset of training_options.',
  },
)

export type HparamSearchSpaces = Static<typeof HparamSearchSpacesSchema>

export const TrainingOptionsSchema = Type.Object(
  {
    activationFn: Type.Optional(
      Type.String({ description: 'Activation function of the neural nets.' }),
    ),
    adjustStepChanges: Type.Optional(
      Type.Boolean({
        description:
          'If true, detect step changes and make data adjustment in the input time series.',
      }),
    ),
    approxGlobalFeatureContrib: Type.Optional(
      Type.Boolean({
        description:
          'Whether to use approximate feature contribution method in XGBoost model explanation for global explain.',
      }),
    ),
    autoArima: Type.Optional(Type.Boolean({ description: 'Whether to enable auto ARIMA or not.' })),
    autoArimaMaxOrder: Type.Optional(
      Type.String({ description: 'The max value of the sum of non-seasonal p and q.' }),
    ),
    autoArimaMinOrder: Type.Optional(
      Type.String({ description: 'The min value of the sum of non-seasonal p and q.' }),
    ),
    autoClassWeights: Type.Optional(
      Type.Boolean({
        description:
          'Whether to calculate class weights automatically based on the popularity of each label.',
      }),
    ),
    batchSize: Type.Optional(Type.String({ description: 'Batch size for dnn models.' })),
    boosterType: Type.Optional(
      Type.Union(
        [Type.Literal('BOOSTER_TYPE_UNSPECIFIED'), Type.Literal('GBTREE'), Type.Literal('DART')],
        { description: 'Booster type for boosted tree models.' },
      ),
    ),
    budgetHours: Type.Optional(
      Type.Number({ description: 'Budget in hours for AutoML training.' }),
    ),
    calculatePValues: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not p-value test should be computed for this model. Only available for linear and logistic regression models.',
      }),
    ),
    categoryEncodingMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENCODING_METHOD_UNSPECIFIED'),
          Type.Literal('ONE_HOT_ENCODING'),
          Type.Literal('LABEL_ENCODING'),
          Type.Literal('DUMMY_ENCODING'),
        ],
        { description: 'Categorical feature encoding method.' },
      ),
    ),
    cleanSpikesAndDips: Type.Optional(
      Type.Boolean({ description: 'If true, clean spikes and dips in the input time series.' }),
    ),
    colorSpace: Type.Optional(
      Type.Union(
        [
          Type.Literal('COLOR_SPACE_UNSPECIFIED'),
          Type.Literal('RGB'),
          Type.Literal('HSV'),
          Type.Literal('YIQ'),
          Type.Literal('YUV'),
          Type.Literal('GRAYSCALE'),
        ],
        {
          description:
            'Enums for color space, used for processing images in Object Table. See more details at https://www.tensorflow.org/io/tutorials/colorspace.',
        },
      ),
    ),
    colsampleBylevel: Type.Optional(
      Type.Number({
        description: 'Subsample ratio of columns for each level for boosted tree models.',
      }),
    ),
    colsampleBynode: Type.Optional(
      Type.Number({
        description: 'Subsample ratio of columns for each node(split) for boosted tree models.',
      }),
    ),
    colsampleBytree: Type.Optional(
      Type.Number({
        description:
          'Subsample ratio of columns when constructing each tree for boosted tree models.',
      }),
    ),
    dartNormalizeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DART_NORMALIZE_TYPE_UNSPECIFIED'),
          Type.Literal('TREE'),
          Type.Literal('FOREST'),
        ],
        {
          description:
            'Type of normalization algorithm for boosted tree models using dart booster.',
        },
      ),
    ),
    dataFrequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_FREQUENCY_UNSPECIFIED'),
          Type.Literal('AUTO_FREQUENCY'),
          Type.Literal('YEARLY'),
          Type.Literal('QUARTERLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('WEEKLY'),
          Type.Literal('DAILY'),
          Type.Literal('HOURLY'),
          Type.Literal('PER_MINUTE'),
        ],
        { description: 'The data frequency of a time series.' },
      ),
    ),
    dataSplitColumn: Type.Optional(
      Type.String({
        description:
          "The column to split data with. This column won't be used as a feature. 1. When data_split_method is CUSTOM, the corresponding column should be boolean. The rows with true value tag are eval data, and the false are training data. 2. When data_split_method is SEQ, the first DATA_SPLIT_EVAL_FRACTION rows (from smallest to largest) in the corresponding column are used as training data, and the rest are eval data. It respects the order in Orderable data types: https://cloud.google.com/bigquery/docs/reference/standard-sql/data-types#data-type-properties",
      }),
    ),
    dataSplitEvalFraction: Type.Optional(
      Type.Number({
        description:
          'The fraction of evaluation data over the whole input data. The rest of data will be used as training data. The format should be double. Accurate to two decimal places. Default value is 0.2.',
      }),
    ),
    dataSplitMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_SPLIT_METHOD_UNSPECIFIED'),
          Type.Literal('RANDOM'),
          Type.Literal('CUSTOM'),
          Type.Literal('SEQUENTIAL'),
          Type.Literal('NO_SPLIT'),
          Type.Literal('AUTO_SPLIT'),
        ],
        { description: 'The data split type for training and evaluation, e.g. RANDOM.' },
      ),
    ),
    decomposeTimeSeries: Type.Optional(
      Type.Boolean({ description: 'If true, perform decompose time series and save the results.' }),
    ),
    distanceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISTANCE_TYPE_UNSPECIFIED'),
          Type.Literal('EUCLIDEAN'),
          Type.Literal('COSINE'),
        ],
        { description: 'Distance type for clustering models.' },
      ),
    ),
    dropout: Type.Optional(Type.Number({ description: 'Dropout probability for dnn models.' })),
    earlyStop: Type.Optional(
      Type.Boolean({
        description:
          "Whether to stop early when the loss doesn't improve significantly any more (compared to min_relative_progress). Used only for iterative training algorithms.",
      }),
    ),
    enableGlobalExplain: Type.Optional(
      Type.Boolean({ description: 'If true, enable global explanation during training.' }),
    ),
    feedbackType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEEDBACK_TYPE_UNSPECIFIED'),
          Type.Literal('IMPLICIT'),
          Type.Literal('EXPLICIT'),
        ],
        {
          description:
            'Feedback type that specifies which algorithm to run for matrix factorization.',
        },
      ),
    ),
    fitIntercept: Type.Optional(
      Type.Boolean({
        description: 'Whether the model should include intercept during model training.',
      }),
    ),
    hiddenUnits: Type.Optional(
      Type.Array(Type.String(), { description: 'Hidden units for dnn models.' }),
    ),
    holidayRegion: Type.Optional(
      Type.Union(
        [
          Type.Literal('HOLIDAY_REGION_UNSPECIFIED'),
          Type.Literal('GLOBAL'),
          Type.Literal('NA'),
          Type.Literal('JAPAC'),
          Type.Literal('EMEA'),
          Type.Literal('LAC'),
          Type.Literal('AE'),
          Type.Literal('AR'),
          Type.Literal('AT'),
          Type.Literal('AU'),
          Type.Literal('BE'),
          Type.Literal('BR'),
          Type.Literal('CA'),
          Type.Literal('CH'),
          Type.Literal('CL'),
          Type.Literal('CN'),
          Type.Literal('CO'),
          Type.Literal('CS'),
          Type.Literal('CZ'),
          Type.Literal('DE'),
          Type.Literal('DK'),
          Type.Literal('DZ'),
          Type.Literal('EC'),
          Type.Literal('EE'),
          Type.Literal('EG'),
          Type.Literal('ES'),
          Type.Literal('FI'),
          Type.Literal('FR'),
          Type.Literal('GB'),
          Type.Literal('GR'),
          Type.Literal('HK'),
          Type.Literal('HU'),
          Type.Literal('ID'),
          Type.Literal('IE'),
          Type.Literal('IL'),
          Type.Literal('IN'),
          Type.Literal('IR'),
          Type.Literal('IT'),
          Type.Literal('JP'),
          Type.Literal('KR'),
          Type.Literal('LV'),
          Type.Literal('MA'),
          Type.Literal('MX'),
          Type.Literal('MY'),
          Type.Literal('NG'),
          Type.Literal('NL'),
          Type.Literal('NO'),
          Type.Literal('NZ'),
          Type.Literal('PE'),
          Type.Literal('PH'),
          Type.Literal('PK'),
          Type.Literal('PL'),
          Type.Literal('PT'),
          Type.Literal('RO'),
          Type.Literal('RS'),
          Type.Literal('RU'),
          Type.Literal('SA'),
          Type.Literal('SE'),
          Type.Literal('SG'),
          Type.Literal('SI'),
          Type.Literal('SK'),
          Type.Literal('TH'),
          Type.Literal('TR'),
          Type.Literal('TW'),
          Type.Literal('UA'),
          Type.Literal('US'),
          Type.Literal('VE'),
          Type.Literal('VN'),
          Type.Literal('ZA'),
        ],
        {
          description:
            'The geographical region based on which the holidays are considered in time series modeling. If a valid value is specified, then holiday effects modeling is enabled.',
        },
      ),
    ),
    holidayRegions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('HOLIDAY_REGION_UNSPECIFIED'),
          Type.Literal('GLOBAL'),
          Type.Literal('NA'),
          Type.Literal('JAPAC'),
          Type.Literal('EMEA'),
          Type.Literal('LAC'),
          Type.Literal('AE'),
          Type.Literal('AR'),
          Type.Literal('AT'),
          Type.Literal('AU'),
          Type.Literal('BE'),
          Type.Literal('BR'),
          Type.Literal('CA'),
          Type.Literal('CH'),
          Type.Literal('CL'),
          Type.Literal('CN'),
          Type.Literal('CO'),
          Type.Literal('CS'),
          Type.Literal('CZ'),
          Type.Literal('DE'),
          Type.Literal('DK'),
          Type.Literal('DZ'),
          Type.Literal('EC'),
          Type.Literal('EE'),
          Type.Literal('EG'),
          Type.Literal('ES'),
          Type.Literal('FI'),
          Type.Literal('FR'),
          Type.Literal('GB'),
          Type.Literal('GR'),
          Type.Literal('HK'),
          Type.Literal('HU'),
          Type.Literal('ID'),
          Type.Literal('IE'),
          Type.Literal('IL'),
          Type.Literal('IN'),
          Type.Literal('IR'),
          Type.Literal('IT'),
          Type.Literal('JP'),
          Type.Literal('KR'),
          Type.Literal('LV'),
          Type.Literal('MA'),
          Type.Literal('MX'),
          Type.Literal('MY'),
          Type.Literal('NG'),
          Type.Literal('NL'),
          Type.Literal('NO'),
          Type.Literal('NZ'),
          Type.Literal('PE'),
          Type.Literal('PH'),
          Type.Literal('PK'),
          Type.Literal('PL'),
          Type.Literal('PT'),
          Type.Literal('RO'),
          Type.Literal('RS'),
          Type.Literal('RU'),
          Type.Literal('SA'),
          Type.Literal('SE'),
          Type.Literal('SG'),
          Type.Literal('SI'),
          Type.Literal('SK'),
          Type.Literal('TH'),
          Type.Literal('TR'),
          Type.Literal('TW'),
          Type.Literal('UA'),
          Type.Literal('US'),
          Type.Literal('VE'),
          Type.Literal('VN'),
          Type.Literal('ZA'),
        ]),
        { description: 'A list of geographical regions that are used for time series modeling.' },
      ),
    ),
    horizon: Type.Optional(
      Type.String({ description: 'The number of periods ahead that need to be forecasted.' }),
    ),
    hparamTuningObjectives: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('HPARAM_TUNING_OBJECTIVE_UNSPECIFIED'),
          Type.Literal('MEAN_ABSOLUTE_ERROR'),
          Type.Literal('MEAN_SQUARED_ERROR'),
          Type.Literal('MEAN_SQUARED_LOG_ERROR'),
          Type.Literal('MEDIAN_ABSOLUTE_ERROR'),
          Type.Literal('R_SQUARED'),
          Type.Literal('EXPLAINED_VARIANCE'),
          Type.Literal('PRECISION'),
          Type.Literal('RECALL'),
          Type.Literal('ACCURACY'),
          Type.Literal('F1_SCORE'),
          Type.Literal('LOG_LOSS'),
          Type.Literal('ROC_AUC'),
          Type.Literal('DAVIES_BOULDIN_INDEX'),
          Type.Literal('MEAN_AVERAGE_PRECISION'),
          Type.Literal('NORMALIZED_DISCOUNTED_CUMULATIVE_GAIN'),
          Type.Literal('AVERAGE_RANK'),
        ]),
        { description: 'The target evaluation metrics to optimize the hyperparameters for.' },
      ),
    ),
    includeDrift: Type.Optional(
      Type.Boolean({ description: 'Include drift when fitting an ARIMA model.' }),
    ),
    initialLearnRate: Type.Optional(
      Type.Number({
        description: 'Specifies the initial learning rate for the line search learn rate strategy.',
      }),
    ),
    inputLabelColumns: Type.Optional(
      Type.Array(Type.String(), { description: 'Name of input label columns in training data.' }),
    ),
    instanceWeightColumn: Type.Optional(
      Type.String({
        description:
          "Name of the instance weight column for training data. This column isn't be used as a feature.",
      }),
    ),
    integratedGradientsNumSteps: Type.Optional(
      Type.String({
        description: 'Number of integral steps for the integrated gradients explain method.',
      }),
    ),
    itemColumn: Type.Optional(
      Type.String({ description: 'Item column specified for matrix factorization models.' }),
    ),
    kmeansInitializationColumn: Type.Optional(
      Type.String({
        description:
          'The column used to provide the initial centroids for kmeans algorithm when kmeans_initialization_method is CUSTOM.',
      }),
    ),
    kmeansInitializationMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('KMEANS_INITIALIZATION_METHOD_UNSPECIFIED'),
          Type.Literal('RANDOM'),
          Type.Literal('CUSTOM'),
          Type.Literal('KMEANS_PLUS_PLUS'),
        ],
        { description: 'The method used to initialize the centroids for kmeans algorithm.' },
      ),
    ),
    l1RegActivation: Type.Optional(
      Type.Number({ description: 'L1 regularization coefficient to activations.' }),
    ),
    l1Regularization: Type.Optional(Type.Number({ description: 'L1 regularization coefficient.' })),
    l2Regularization: Type.Optional(Type.Number({ description: 'L2 regularization coefficient.' })),
    labelClassWeights: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description:
          'Weights associated with each label class, for rebalancing the training data. Only applicable for classification models.',
      }),
    ),
    learnRate: Type.Optional(
      Type.Number({
        description: 'Learning rate in training. Used only for iterative training algorithms.',
      }),
    ),
    learnRateStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('LEARN_RATE_STRATEGY_UNSPECIFIED'),
          Type.Literal('LINE_SEARCH'),
          Type.Literal('CONSTANT'),
        ],
        { description: 'The strategy to determine learn rate for the current iteration.' },
      ),
    ),
    lossType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOSS_TYPE_UNSPECIFIED'),
          Type.Literal('MEAN_SQUARED_LOSS'),
          Type.Literal('MEAN_LOG_LOSS'),
        ],
        { description: 'Type of loss function used during training run.' },
      ),
    ),
    maxIterations: Type.Optional(
      Type.String({
        description:
          'The maximum number of iterations in training. Used only for iterative training algorithms.',
      }),
    ),
    maxParallelTrials: Type.Optional(
      Type.String({ description: 'Maximum number of trials to run in parallel.' }),
    ),
    maxTimeSeriesLength: Type.Optional(
      Type.String({
        description:
          "The maximum number of time points in a time series that can be used in modeling the trend component of the time series. Don't use this option with the `timeSeriesLengthFraction` or `minTimeSeriesLength` options.",
      }),
    ),
    maxTreeDepth: Type.Optional(
      Type.String({ description: 'Maximum depth of a tree for boosted tree models.' }),
    ),
    minRelativeProgress: Type.Optional(
      Type.Number({
        description:
          "When early_stop is true, stops training when accuracy improvement is less than 'min_relative_progress'. Used only for iterative training algorithms.",
      }),
    ),
    minSplitLoss: Type.Optional(
      Type.Number({ description: 'Minimum split loss for boosted tree models.' }),
    ),
    minTimeSeriesLength: Type.Optional(
      Type.String({
        description:
          'The minimum number of time points in a time series that are used in modeling the trend component of the time series. If you use this option you must also set the `timeSeriesLengthFraction` option. This training option ensures that enough time points are available when you use `timeSeriesLengthFraction` in trend modeling. This is particularly important when forecasting multiple time series in a single query using `timeSeriesIdColumn`. If the total number of time points is less than the `minTimeSeriesLength` value, then the query uses all available time points.',
      }),
    ),
    minTreeChildWeight: Type.Optional(
      Type.String({
        description: 'Minimum sum of instance weight needed in a child for boosted tree models.',
      }),
    ),
    modelRegistry: Type.Optional(
      Type.Union([Type.Literal('MODEL_REGISTRY_UNSPECIFIED'), Type.Literal('VERTEX_AI')], {
        description: 'The model registry.',
      }),
    ),
    modelUri: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage URI from which the model was imported. Only applicable for imported models.',
      }),
    ),
    nonSeasonalOrder: Type.Optional(ArimaOrderSchema),
    numClusters: Type.Optional(
      Type.String({ description: 'Number of clusters for clustering models.' }),
    ),
    numFactors: Type.Optional(
      Type.String({ description: 'Num factors specified for matrix factorization models.' }),
    ),
    numParallelTree: Type.Optional(
      Type.String({
        description:
          'Number of parallel trees constructed during each iteration for boosted tree models.',
      }),
    ),
    numPrincipalComponents: Type.Optional(
      Type.String({
        description:
          'Number of principal components to keep in the PCA model. Must be <= the number of features.',
      }),
    ),
    numTrials: Type.Optional(
      Type.String({ description: 'Number of trials to run this hyperparameter tuning job.' }),
    ),
    optimizationStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPTIMIZATION_STRATEGY_UNSPECIFIED'),
          Type.Literal('BATCH_GRADIENT_DESCENT'),
          Type.Literal('NORMAL_EQUATION'),
        ],
        { description: 'Optimization strategy for training linear regression models.' },
      ),
    ),
    optimizer: Type.Optional(
      Type.String({ description: 'Optimizer used for training the neural nets.' }),
    ),
    pcaExplainedVarianceRatio: Type.Optional(
      Type.Number({
        description:
          'The minimum ratio of cumulative explained variance that needs to be given by the PCA model.',
      }),
    ),
    pcaSolver: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('FULL'),
          Type.Literal('RANDOMIZED'),
          Type.Literal('AUTO'),
        ],
        { description: 'The solver for PCA.' },
      ),
    ),
    sampledShapleyNumPaths: Type.Optional(
      Type.String({ description: 'Number of paths for the sampled Shapley explain method.' }),
    ),
    scaleFeatures: Type.Optional(
      Type.Boolean({
        description:
          'If true, scale the feature values by dividing the feature standard deviation. Currently only apply to PCA.',
      }),
    ),
    standardizeFeatures: Type.Optional(
      Type.Boolean({ description: 'Whether to standardize numerical features. Default to true.' }),
    ),
    subsample: Type.Optional(
      Type.Number({
        description:
          'Subsample fraction of the training data to grow tree to prevent overfitting for boosted tree models.',
      }),
    ),
    tfVersion: Type.Optional(
      Type.String({
        description:
          'Based on the selected TF version, the corresponding docker image is used to train external models.',
      }),
    ),
    timeSeriesDataColumn: Type.Optional(
      Type.String({ description: 'Column to be designated as time series data for ARIMA model.' }),
    ),
    timeSeriesIdColumn: Type.Optional(
      Type.String({
        description: 'The time series id column that was used during ARIMA model training.',
      }),
    ),
    timeSeriesIdColumns: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The time series id columns that were used during ARIMA model training.',
      }),
    ),
    timeSeriesLengthFraction: Type.Optional(
      Type.Number({
        description:
          "The fraction of the interpolated length of the time series that's used to model the time series trend component. All of the time points of the time series are used to model the non-trend component. This training option accelerates modeling training without sacrificing much forecasting accuracy. You can use this option with `minTimeSeriesLength` but not with `maxTimeSeriesLength`.",
      }),
    ),
    timeSeriesTimestampColumn: Type.Optional(
      Type.String({
        description: 'Column to be designated as time series timestamp for ARIMA model.',
      }),
    ),
    treeMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('TREE_METHOD_UNSPECIFIED'),
          Type.Literal('AUTO'),
          Type.Literal('EXACT'),
          Type.Literal('APPROX'),
          Type.Literal('HIST'),
        ],
        { description: 'Tree construction algorithm for boosted tree models.' },
      ),
    ),
    trendSmoothingWindowSize: Type.Optional(
      Type.String({
        description:
          'Smoothing window size for the trend component. When a positive value is specified, a center moving average smoothing is applied on the history trend. When the smoothing window is out of the boundary at the beginning or the end of the trend, the first element or the last element is padded to fill the smoothing window before the average is applied.',
      }),
    ),
    userColumn: Type.Optional(
      Type.String({ description: 'User column specified for matrix factorization models.' }),
    ),
    vertexAiModelVersionAliases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The version aliases to apply in Vertex AI model registry. Always overwrite if the version aliases exists in a existing model.',
      }),
    ),
    walsAlpha: Type.Optional(
      Type.Number({
        description:
          'Hyperparameter for matrix factoration when implicit feedback type is specified.',
      }),
    ),
    warmStart: Type.Optional(
      Type.Boolean({ description: 'Whether to train a model from the last checkpoint.' }),
    ),
    xgboostVersion: Type.Optional(
      Type.String({
        description: 'User-selected XGBoost versions for training of XGBoost models.',
      }),
    ),
  },
  { ref: 'TrainingOptions', description: 'Options used in model training.' },
)

export type TrainingOptions = Static<typeof TrainingOptionsSchema>

export const HparamTuningTrialSchema = Type.Object(
  {
    endTimeMs: Type.Optional(Type.String({ description: 'Ending time of the trial.' })),
    errorMessage: Type.Optional(
      Type.String({ description: 'Error message for FAILED and INFEASIBLE trial.' }),
    ),
    evalLoss: Type.Optional(
      Type.Number({ description: 'Loss computed on the eval data at the end of trial.' }),
    ),
    evaluationMetrics: Type.Optional(EvaluationMetricsSchema),
    hparamTuningEvaluationMetrics: Type.Optional(EvaluationMetricsSchema),
    hparams: Type.Optional(TrainingOptionsSchema),
    startTimeMs: Type.Optional(Type.String({ description: 'Starting time of the trial.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRIAL_STATUS_UNSPECIFIED'),
          Type.Literal('NOT_STARTED'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('INFEASIBLE'),
          Type.Literal('STOPPED_EARLY'),
        ],
        { description: 'The status of the trial.' },
      ),
    ),
    trainingLoss: Type.Optional(
      Type.Number({ description: 'Loss computed on the training data at the end of trial.' }),
    ),
    trialId: Type.Optional(Type.String({ description: '1-based index of the trial.' })),
  },
  {
    ref: 'HparamTuningTrial',
    description:
      'Training info of a trial in [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models.',
  },
)

export type HparamTuningTrial = Static<typeof HparamTuningTrialSchema>

export const IndexUnusedReasonSchema = Type.Object(
  {
    baseTable: Type.Optional(TableReferenceSchema),
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('INDEX_CONFIG_NOT_AVAILABLE'),
          Type.Literal('PENDING_INDEX_CREATION'),
          Type.Literal('BASE_TABLE_TRUNCATED'),
          Type.Literal('INDEX_CONFIG_MODIFIED'),
          Type.Literal('TIME_TRAVEL_QUERY'),
          Type.Literal('NO_PRUNING_POWER'),
          Type.Literal('UNINDEXED_SEARCH_FIELDS'),
          Type.Literal('UNSUPPORTED_SEARCH_PATTERN'),
          Type.Literal('OPTIMIZED_WITH_MATERIALIZED_VIEW'),
          Type.Literal('SECURED_BY_DATA_MASKING'),
          Type.Literal('MISMATCHED_TEXT_ANALYZER'),
          Type.Literal('BASE_TABLE_TOO_SMALL'),
          Type.Literal('BASE_TABLE_TOO_LARGE'),
          Type.Literal('ESTIMATED_PERFORMANCE_GAIN_TOO_LOW'),
          Type.Literal('NOT_SUPPORTED_IN_STANDARD_EDITION'),
          Type.Literal('INDEX_SUPPRESSED_BY_FUNCTION_OPTION'),
          Type.Literal('QUERY_CACHE_HIT'),
          Type.Literal('INTERNAL_ERROR'),
          Type.Literal('OTHER_REASON'),
        ],
        {
          description:
            'Specifies the high-level reason for the scenario when no search index was used.',
        },
      ),
    ),
    indexName: Type.Optional(
      Type.String({ description: 'Specifies the name of the unused search index, if available.' }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'Free form human-readable reason for the scenario when no search index was used.',
      }),
    ),
  },
  {
    ref: 'IndexUnusedReason',
    description: 'Reason about why no search index was used in the search query (or sub-query).',
  },
)

export type IndexUnusedReason = Static<typeof IndexUnusedReasonSchema>

export const InputDataChangeSchema = Type.Object(
  {
    recordsReadDiffPercentage: Type.Optional(
      Type.Number({
        description: 'Output only. Records read difference percentage compared to a previous run.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'InputDataChange', description: 'Details about the input data change insight.' },
)

export type InputDataChange = Static<typeof InputDataChangeSchema>

export const PrincipalComponentInfoSchema = Type.Object(
  {
    cumulativeExplainedVarianceRatio: Type.Optional(
      Type.Number({
        description:
          'The explained_variance is pre-ordered in the descending order to compute the cumulative explained variance ratio.',
      }),
    ),
    explainedVariance: Type.Optional(
      Type.Number({
        description:
          'Explained variance by this principal component, which is simply the eigenvalue.',
      }),
    ),
    explainedVarianceRatio: Type.Optional(
      Type.Number({ description: 'Explained_variance over the total explained variance.' }),
    ),
    principalComponentId: Type.Optional(
      Type.String({ description: 'Id of the principal component.' }),
    ),
  },
  {
    ref: 'PrincipalComponentInfo',
    description:
      'Principal component infos, used only for eigen decomposition based models, e.g., PCA. Ordered by explained_variance in the descending order.',
  },
)

export type PrincipalComponentInfo = Static<typeof PrincipalComponentInfoSchema>

export const IterationResultSchema = Type.Object(
  {
    arimaResult: Type.Optional(ArimaResultSchema),
    clusterInfos: Type.Optional(
      Type.Array(ClusterInfoSchema, {
        description: 'Information about top clusters for clustering models.',
      }),
    ),
    durationMs: Type.Optional(
      Type.String({ description: 'Time taken to run the iteration in milliseconds.' }),
    ),
    evalLoss: Type.Optional(
      Type.Number({ description: 'Loss computed on the eval data at the end of iteration.' }),
    ),
    index: Type.Optional(Type.Integer({ description: 'Index of the iteration, 0 based.' })),
    learnRate: Type.Optional(Type.Number({ description: 'Learn rate used for this iteration.' })),
    principalComponentInfos: Type.Optional(
      Type.Array(PrincipalComponentInfoSchema, {
        description: 'The information of the principal components.',
      }),
    ),
    trainingLoss: Type.Optional(
      Type.Number({ description: 'Loss computed on the training data at the end of iteration.' }),
    ),
  },
  {
    ref: 'IterationResult',
    description: 'Information about a single iteration of the training run.',
  },
)

export type IterationResult = Static<typeof IterationResultSchema>

export const JobConfigurationTableCopySchema = Type.Object(
  {
    createDisposition: Type.Optional(
      Type.String({
        description:
          "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
      }),
    ),
    destinationEncryptionConfiguration: Type.Optional(EncryptionConfigurationSchema),
    destinationExpirationTime: Type.Optional(
      Type.String({
        description:
          'Optional. The time when the destination table expires. Expired tables will be deleted and their storage reclaimed.',
      }),
    ),
    destinationTable: Type.Optional(TableReferenceSchema),
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_TYPE_UNSPECIFIED'),
          Type.Literal('COPY'),
          Type.Literal('SNAPSHOT'),
          Type.Literal('RESTORE'),
          Type.Literal('CLONE'),
        ],
        { description: 'Optional. Supported operation types in table copy job.' },
      ),
    ),
    sourceTable: Type.Optional(TableReferenceSchema),
    sourceTables: Type.Optional(
      Type.Array(TableReferenceSchema, { description: '[Pick one] Source tables to copy.' }),
    ),
    writeDisposition: Type.Optional(
      Type.String({
        description:
          "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the table data and uses the schema and table constraints from the source table. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_EMPTY. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
      }),
    ),
  },
  {
    ref: 'JobConfigurationTableCopy',
    description:
      'JobConfigurationTableCopy configures a job that copies data from one table to another. For more information on copying tables, see [Copy a table](https://cloud.google.com/bigquery/docs/managing-tables#copy-table).',
  },
)

export type JobConfigurationTableCopy = Static<typeof JobConfigurationTableCopySchema>

export const ModelExtractOptionsSchema = Type.Object(
  {
    trialId: Type.Optional(
      Type.String({
        description:
          'The 1-based ID of the trial to be exported from a hyperparameter tuning model. If not specified, the trial with id = [Model](/bigquery/docs/reference/rest/v2/models#resource:-model).defaultTrialId is exported. This field is ignored for models not trained with hyperparameter tuning.',
      }),
    ),
  },
  { ref: 'ModelExtractOptions', description: 'Options related to model extraction.' },
)

export type ModelExtractOptions = Static<typeof ModelExtractOptionsSchema>

export const ModelReferenceSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.String({ description: 'Required. The ID of the dataset containing this model.' }),
    ),
    modelId: Type.Optional(
      Type.String({
        description:
          'Required. The ID of the model. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 1,024 characters.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'Required. The ID of the project containing this model.' }),
    ),
  },
  { ref: 'ModelReference', description: 'Id path of a model.' },
)

export type ModelReference = Static<typeof ModelReferenceSchema>

export const JobConfigurationExtractSchema = Type.Object(
  {
    compression: Type.Optional(
      Type.String({
        description:
          'Optional. The compression type to use for exported files. Possible values include DEFLATE, GZIP, NONE, SNAPPY, and ZSTD. The default value is NONE. Not all compression formats are support for all file formats. DEFLATE is only supported for Avro. ZSTD is only supported for Parquet. Not applicable when extracting models.',
      }),
    ),
    destinationFormat: Type.Optional(
      Type.String({
        description:
          'Optional. The exported file format. Possible values include CSV, NEWLINE_DELIMITED_JSON, PARQUET, or AVRO for tables and ML_TF_SAVED_MODEL or ML_XGBOOST_BOOSTER for models. The default value for tables is CSV. Tables with nested or repeated fields cannot be exported as CSV. The default value for models is ML_TF_SAVED_MODEL.',
      }),
    ),
    destinationUri: Type.Optional(
      Type.String({
        description:
          '[Pick one] DEPRECATED: Use destinationUris instead, passing only one URI as necessary. The fully-qualified Google Cloud Storage URI where the extracted table should be written.',
      }),
    ),
    destinationUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '[Pick one] A list of fully-qualified Google Cloud Storage URIs where the extracted table should be written.',
      }),
    ),
    fieldDelimiter: Type.Optional(
      Type.String({
        description:
          "Optional. When extracting data in CSV format, this defines the delimiter to use between fields in the exported data. Default is ','. Not applicable when extracting models.",
      }),
    ),
    modelExtractOptions: Type.Optional(ModelExtractOptionsSchema),
    printHeader: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether to print out a header row in the results. Default is true. Not applicable when extracting models.',
        default: true,
      }),
    ),
    sourceModel: Type.Optional(ModelReferenceSchema),
    sourceTable: Type.Optional(TableReferenceSchema),
    useAvroLogicalTypes: Type.Optional(
      Type.Boolean({
        description:
          'Whether to use logical types when extracting to AVRO format. Not applicable when extracting models.',
      }),
    ),
  },
  {
    ref: 'JobConfigurationExtract',
    description:
      'JobConfigurationExtract configures a job that exports data from a BigQuery table into Google Cloud Storage.',
  },
)

export type JobConfigurationExtract = Static<typeof JobConfigurationExtractSchema>

export const RangePartitioningSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          'Required. [Experimental] The table is partitioned by this field. The field must be a top-level NULLABLE/REQUIRED field. The only supported type is INTEGER/INT64.',
      }),
    ),
    range: Type.Optional(
      Type.Object(
        {
          end: Type.Optional(
            Type.String({
              description: '[Experimental] The end of range partitioning, exclusive.',
            }),
          ),
          interval: Type.Optional(
            Type.String({ description: '[Experimental] The width of each interval.' }),
          ),
          start: Type.Optional(
            Type.String({
              description: '[Experimental] The start of range partitioning, inclusive.',
            }),
          ),
        },
        { description: '[Experimental] Defines the ranges for range partitioning.' },
      ),
    ),
  },
  { ref: 'RangePartitioning' },
)

export type RangePartitioning = Static<typeof RangePartitioningSchema>

export const TimePartitioningSchema = Type.Object(
  {
    expirationMs: Type.Optional(
      Type.String({
        description:
          'Optional. Number of milliseconds for which to keep the storage for a partition. A wrapper is used here because 0 is an invalid value.',
      }),
    ),
    field: Type.Optional(
      Type.String({
        description:
          "Optional. If not set, the table is partitioned by pseudo column '_PARTITIONTIME'; if set, the table is partitioned by this field. The field must be a top-level TIMESTAMP or DATE field. Its mode must be NULLABLE or REQUIRED. A wrapper is used here because an empty string is an invalid value.",
      }),
    ),
    requirePartitionFilter: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified. This field is deprecated; please set the field with the same name on the table itself instead. This field needs a wrapper because we want to output the default value, false, if the user explicitly set it.',
        deprecated: true,
        default: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Required. The supported types are DAY, HOUR, MONTH, and YEAR, which will generate one partition per day, hour, month, and year, respectively.',
      }),
    ),
  },
  { ref: 'TimePartitioning' },
)

export type TimePartitioning = Static<typeof TimePartitioningSchema>

export const JobConfigurationLoadSchema = Type.Object(
  {
    allowJaggedRows: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Accept rows that are missing trailing optional columns. The missing values are treated as nulls. If false, records with missing trailing columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. Only applicable to CSV, ignored for other formats.',
      }),
    ),
    allowQuotedNewlines: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if BigQuery should allow quoted data sections that contain newline characters in a CSV file. The default value is false.',
      }),
    ),
    autodetect: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates if we should automatically infer the options and schema for CSV and JSON sources.',
      }),
    ),
    clustering: Type.Optional(ClusteringSchema),
    connectionProperties: Type.Optional(
      Type.Array(ConnectionPropertySchema, {
        description:
          "Optional. Connection properties which can modify the load job behavior. Currently, only the 'session_id' connection property is supported, and is used to resolve _SESSION appearing as the dataset id.",
      }),
    ),
    copyFilesOnly: Type.Optional(
      Type.Boolean({
        description:
          'Optional. [Experimental] Configures the load job to only copy files to the destination BigLake managed table with an external storage_uri, without reading file content and writing them to new files. Copying files only is supported when: * source_uris are in the same external storage system as the destination table but they do not overlap with storage_uri of the destination table. * source_format is the same file format as the destination table. * destination_table is an existing BigLake managed table. Its schema does not have default value expression. It schema does not have type parameters other than precision and scale. * No options other than the above are specified.',
      }),
    ),
    createDisposition: Type.Optional(
      Type.String({
        description:
          "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
      }),
    ),
    createSession: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If this property is true, the job creates a new session using a randomly generated session_id. To continue using a created session with subsequent queries, pass the existing session identifier as a `ConnectionProperty` value. The session identifier is returned as part of the `SessionInfo` message within the query statistics. The new session's location will be set to `Job.JobReference.location` if it is present, otherwise it's set to the default location based on existing routing logic.",
      }),
    ),
    decimalTargetTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('DECIMAL_TARGET_TYPE_UNSPECIFIED'),
          Type.Literal('NUMERIC'),
          Type.Literal('BIGNUMERIC'),
          Type.Literal('STRING'),
        ]),
        {
          description:
            'Defines the list of possible SQL data types to which the source decimal values are converted. This list and the precision and the scale parameters of the decimal field determine the target type. In the order of NUMERIC, BIGNUMERIC, and STRING, a type is picked if it is in the specified list and if it supports the precision and the scale. STRING supports all precision and scale values. If none of the listed types supports the precision and the scale, the type supporting the widest range in the specified list is picked, and if a value exceeds the supported range when reading the data, an error will be thrown. Example: Suppose the value of this field is ["NUMERIC", "BIGNUMERIC"]. If (precision,scale) is: * (38,9) -> NUMERIC; * (39,9) -> BIGNUMERIC (NUMERIC cannot hold 30 integer digits); * (38,10) -> BIGNUMERIC (NUMERIC cannot hold 10 fractional digits); * (76,38) -> BIGNUMERIC; * (77,38) -> BIGNUMERIC (error if value exeeds supported range). This field cannot contain duplicate types. The order of the types in this field is ignored. For example, ["BIGNUMERIC", "NUMERIC"] is the same as ["NUMERIC", "BIGNUMERIC"] and NUMERIC always takes precedence over BIGNUMERIC. Defaults to ["NUMERIC", "STRING"] for ORC and ["NUMERIC"] for the other file formats.',
        },
      ),
    ),
    destinationEncryptionConfiguration: Type.Optional(EncryptionConfigurationSchema),
    destinationTable: Type.Optional(TableReferenceSchema),
    destinationTableProperties: Type.Optional(DestinationTablePropertiesSchema),
    encoding: Type.Optional(
      Type.String({
        description:
          "Optional. The character encoding of the data. The supported values are UTF-8, ISO-8859-1, UTF-16BE, UTF-16LE, UTF-32BE, and UTF-32LE. The default value is UTF-8. BigQuery decodes the data after the raw, binary data has been split using the values of the `quote` and `fieldDelimiter` properties. If you don't specify an encoding, or if you specify a UTF-8 encoding when the CSV file is not UTF-8 encoded, BigQuery attempts to convert the data to UTF-8. Generally, your data loads successfully, but it may not match byte-for-byte what you expect. To avoid this, specify the correct encoding by using the `--encoding` flag. If BigQuery can't convert a character other than the ASCII `0` character, BigQuery converts the character to the standard Unicode replacement character: �.",
      }),
    ),
    fieldDelimiter: Type.Optional(
      Type.String({
        description:
          'Optional. The separator character for fields in a CSV file. The separator is interpreted as a single byte. For files encoded in ISO-8859-1, any single character can be used as a separator. For files encoded in UTF-8, characters represented in decimal range 1-127 (U+0001-U+007F) can be used without any modification. UTF-8 characters encoded with multiple bytes (i.e. U+0080 and above) will have only the first byte used for separating fields. The remaining bytes will be treated as a part of the field. BigQuery also supports the escape sequence "\\t" (U+0009) to specify a tab separator. The default value is comma (",", U+002C).',
      }),
    ),
    fileSetSpecType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH'),
          Type.Literal('FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST'),
        ],
        {
          description:
            'Optional. Specifies how source URIs are interpreted for constructing the file set to load. By default, source URIs are expanded against the underlying storage. You can also specify manifest files to control how the file set is constructed. This option is only applicable to object storage systems.',
        },
      ),
    ),
    hivePartitioningOptions: Type.Optional(HivePartitioningOptionsSchema),
    ignoreUnknownValues: Type.Optional(
      Type.Boolean({
        description:
          "Optional. Indicates if BigQuery should allow extra values that are not represented in the table schema. If true, the extra values are ignored. If false, records with extra columns are treated as bad records, and if there are too many bad records, an invalid error is returned in the job result. The default value is false. The sourceFormat property determines what BigQuery treats as an extra value: CSV: Trailing columns JSON: Named values that don't match any column names in the table schema Avro, Parquet, ORC: Fields in the file schema that don't exist in the table schema.",
      }),
    ),
    jsonExtension: Type.Optional(
      Type.Union([Type.Literal('JSON_EXTENSION_UNSPECIFIED'), Type.Literal('GEOJSON')], {
        description:
          'Optional. Load option to be used together with source_format newline-delimited JSON to indicate that a variant of JSON is being loaded. To load newline-delimited GeoJSON, specify GEOJSON (and source_format must be set to NEWLINE_DELIMITED_JSON).',
      }),
    ),
    maxBadRecords: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum number of bad records that BigQuery can ignore when running the job. If the number of bad records exceeds this value, an invalid error is returned in the job result. The default value is 0, which requires that all records are valid. This is only supported for CSV and NEWLINE_DELIMITED_JSON file formats.',
      }),
    ),
    nullMarker: Type.Optional(
      Type.String({
        description:
          'Optional. Specifies a string that represents a null value in a CSV file. For example, if you specify "\\N", BigQuery interprets "\\N" as a null value when loading a CSV file. The default value is the empty string. If you set this property to a custom value, BigQuery throws an error if an empty string is present for all data types except for STRING and BYTE. For STRING and BYTE columns, BigQuery interprets the empty string as an empty value.',
      }),
    ),
    parquetOptions: Type.Optional(ParquetOptionsSchema),
    preserveAsciiControlCharacters: Type.Optional(
      Type.Boolean({
        description:
          "Optional. When sourceFormat is set to \"CSV\", this indicates whether the embedded ASCII control characters (the first 32 characters in the ASCII-table, from '\\x00' to '\\x1F') are preserved.",
      }),
    ),
    projectionFields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If sourceFormat is set to "DATASTORE_BACKUP", indicates which entity properties to load into BigQuery from a Cloud Datastore backup. Property names are case sensitive and must be top-level properties. If no properties are specified, BigQuery loads all properties. If any named property isn\'t found in the Cloud Datastore backup, an invalid error is returned in the job result.',
      }),
    ),
    quote: Type.Optional(
      Type.String({
        pattern: '.?',
        description:
          "Optional. The value that is used to quote data sections in a CSV file. BigQuery converts the string to ISO-8859-1 encoding, and then uses the first byte of the encoded string to split the data in its raw, binary state. The default value is a double-quote ('\"'). If your data does not contain quoted sections, set the property value to an empty string. If your data contains quoted newline characters, you must also set the allowQuotedNewlines property to true. To include the specific quote character within a quoted value, precede it with an additional matching quote character. For example, if you want to escape the default character ' \" ', use ' \"\" '. @default \"",
        default: '"',
      }),
    ),
    rangePartitioning: Type.Optional(RangePartitioningSchema),
    referenceFileSchemaUri: Type.Optional(
      Type.String({
        description:
          'Optional. The user can provide a reference file with the reader schema. This file is only loaded if it is part of source URIs, but is not loaded otherwise. It is enabled for the following formats: AVRO, PARQUET, ORC.',
      }),
    ),
    schema: Type.Optional(TableSchemaSchema),
    schemaInline: Type.Optional(
      Type.String({
        description:
          '[Deprecated] The inline schema. For CSV schemas, specify as "Field1:Type1[,Field2:Type2]*". For example, "foo:STRING, bar:INTEGER, baz:FLOAT".',
      }),
    ),
    schemaInlineFormat: Type.Optional(
      Type.String({ description: '[Deprecated] The format of the schemaInline property.' }),
    ),
    schemaUpdateOptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Allows the schema of the destination table to be updated as a side effect of the load job if a schema is autodetected or supplied in the job configuration. Schema update options are supported in two cases: when writeDisposition is WRITE_APPEND; when writeDisposition is WRITE_TRUNCATE and the destination table is a partition of a table, specified by partition decorators. For normal tables, WRITE_TRUNCATE will always overwrite the schema. One or more of the following values are specified: * ALLOW_FIELD_ADDITION: allow adding a nullable field to the schema. * ALLOW_FIELD_RELAXATION: allow relaxing a required field in the original schema to nullable.',
      }),
    ),
    skipLeadingRows: Type.Optional(
      Type.Integer({
        description:
          'Optional. The number of rows at the top of a CSV file that BigQuery will skip when loading the data. The default value is 0. This property is useful if you have header rows in the file that should be skipped. When autodetect is on, the behavior is the following: * skipLeadingRows unspecified - Autodetect tries to detect headers in the first row. If they are not detected, the row is read as data. Otherwise data is read starting from the second row. * skipLeadingRows is 0 - Instructs autodetect that there are no headers and data should be read starting from the first row. * skipLeadingRows = N > 0 - Autodetect skips N-1 rows and tries to detect headers in row N. If headers are not detected, row N is just skipped. Otherwise row N is used to extract column names for the detected schema.',
      }),
    ),
    sourceFormat: Type.Optional(
      Type.String({
        description:
          'Optional. The format of the data files. For CSV files, specify "CSV". For datastore backups, specify "DATASTORE_BACKUP". For newline-delimited JSON, specify "NEWLINE_DELIMITED_JSON". For Avro, specify "AVRO". For parquet, specify "PARQUET". For orc, specify "ORC". The default value is CSV.',
      }),
    ),
    sourceUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "[Required] The fully-qualified URIs that point to your data in Google Cloud. For Google Cloud Storage URIs: Each URI can contain one '*' wildcard character and it must come after the 'bucket' name. Size limits related to load jobs apply to external data sources. For Google Cloud Bigtable URIs: Exactly one URI can be specified and it has be a fully specified and valid HTTPS URL for a Google Cloud Bigtable table. For Google Cloud Datastore backups: Exactly one URI can be specified. Also, the '*' wildcard character is not allowed.",
      }),
    ),
    timePartitioning: Type.Optional(TimePartitioningSchema),
    useAvroLogicalTypes: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If sourceFormat is set to "AVRO", indicates whether to interpret logical types as the corresponding BigQuery data type (for example, TIMESTAMP), instead of using the raw type (for example, INTEGER).',
      }),
    ),
    writeDisposition: Type.Optional(
      Type.String({
        description:
          "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the data, removes the constraints and uses the schema from the load job. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_APPEND. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
      }),
    ),
  },
  {
    ref: 'JobConfigurationLoad',
    description:
      'JobConfigurationLoad contains the configuration properties for loading data into a destination table.',
  },
)

export type JobConfigurationLoad = Static<typeof JobConfigurationLoadSchema>

export const QueryParameterTypeSchema = Type.Cyclic(
  {
    QueryParameterTypeSchema: Type.Object(
      {
        arrayType: Type.Optional(
          Type.Ref('QueryParameterTypeSchema', {
            description: "Optional. The type of the array's elements, if this is an array.",
          }),
        ),
        rangeElementType: Type.Optional(
          Type.Ref('QueryParameterTypeSchema', {
            description: 'Optional. The element type of the range, if this is a range.',
          }),
        ),
        structTypes: Type.Optional(
          Type.Array(
            Type.Object(
              {
                description: Type.Optional(
                  Type.String({
                    description: 'Optional. Human-oriented description of the field.',
                  }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'Optional. The name of this field.' }),
                ),
                type: Type.Optional(
                  Type.Ref('QueryParameterTypeSchema', {
                    description: 'Required. The type of this field.',
                  }),
                ),
              },
              { description: 'The type of a struct parameter.' },
            ),
            {
              description:
                'Optional. The types of the fields of this struct, in order, if this is a struct.',
            },
          ),
        ),
        type: Type.Optional(
          Type.String({ description: 'Required. The top level type of this field.' }),
        ),
      },
      { description: 'The type of a query parameter.' },
    ),
  },
  'QueryParameterTypeSchema',
  { ref: 'QueryParameterType' },
)

export type QueryParameterType = Static<typeof QueryParameterTypeSchema>

export const QueryParameterValueSchema = Type.Cyclic(
  {
    RangeValueSchema: Type.Object(
      {
        end: Type.Optional(
          Type.Ref('QueryParameterValueSchema', {
            description:
              'Optional. The end value of the range. A missing value represents an unbounded end.',
          }),
        ),
        start: Type.Optional(
          Type.Ref('QueryParameterValueSchema', {
            description:
              'Optional. The start value of the range. A missing value represents an unbounded start.',
          }),
        ),
      },
      { description: 'Represents the value of a range.' },
    ),
    QueryParameterValueSchema: Type.Object(
      {
        arrayValues: Type.Optional(
          Type.Array(Type.Ref('QueryParameterValueSchema'), {
            description: 'Optional. The array values, if this is an array type.',
          }),
        ),
        rangeValue: Type.Optional(
          Type.Ref('RangeValueSchema', {
            description: 'Optional. The range value, if this is a range type.',
          }),
        ),
        structValues: Type.Optional(
          Type.Record(Type.String(), Type.Ref('QueryParameterValueSchema'), {
            description: 'The struct field values.',
          }),
        ),
        value: Type.Optional(
          Type.String({
            description: 'Optional. The value of this value, if a simple scalar type.',
          }),
        ),
      },
      { description: 'The value of a query parameter.' },
    ),
  },
  'QueryParameterValueSchema',
  { ref: 'QueryParameterValue' },
)

export type QueryParameterValue = Static<typeof QueryParameterValueSchema>

export const RangeValueSchema = Type.Cyclic(
  {
    QueryParameterValueSchema: Type.Object(
      {
        arrayValues: Type.Optional(
          Type.Array(Type.Ref('QueryParameterValueSchema'), {
            description: 'Optional. The array values, if this is an array type.',
          }),
        ),
        rangeValue: Type.Optional(
          Type.Ref('RangeValueSchema', {
            description: 'Optional. The range value, if this is a range type.',
          }),
        ),
        structValues: Type.Optional(
          Type.Record(Type.String(), Type.Ref('QueryParameterValueSchema'), {
            description: 'The struct field values.',
          }),
        ),
        value: Type.Optional(
          Type.String({
            description: 'Optional. The value of this value, if a simple scalar type.',
          }),
        ),
      },
      { description: 'The value of a query parameter.' },
    ),
    RangeValueSchema: Type.Object(
      {
        end: Type.Optional(
          Type.Ref('QueryParameterValueSchema', {
            description:
              'Optional. The end value of the range. A missing value represents an unbounded end.',
          }),
        ),
        start: Type.Optional(
          Type.Ref('QueryParameterValueSchema', {
            description:
              'Optional. The start value of the range. A missing value represents an unbounded start.',
          }),
        ),
      },
      { description: 'Represents the value of a range.' },
    ),
  },
  'RangeValueSchema',
  { ref: 'RangeValue' },
)

export type RangeValue = Static<typeof RangeValueSchema>

export const QueryParameterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Optional. If unset, this is a positional parameter. Otherwise, should be unique within a query.',
      }),
    ),
    parameterType: Type.Optional(QueryParameterTypeSchema),
    parameterValue: Type.Optional(QueryParameterValueSchema),
  },
  { ref: 'QueryParameter', description: 'A parameter given to a query.' },
)

export type QueryParameter = Static<typeof QueryParameterSchema>

export const ScriptOptionsSchema = Type.Object(
  {
    keyResultStatement: Type.Optional(
      Type.Union(
        [
          Type.Literal('KEY_RESULT_STATEMENT_KIND_UNSPECIFIED'),
          Type.Literal('LAST'),
          Type.Literal('FIRST_SELECT'),
        ],
        {
          description:
            'Determines which statement in the script represents the "key result", used to populate the schema and query results of the script job. Default is LAST.',
        },
      ),
    ),
    statementByteBudget: Type.Optional(
      Type.String({
        description:
          'Limit on the number of bytes billed per statement. Exceeding this budget results in an error.',
      }),
    ),
    statementTimeoutMs: Type.Optional(
      Type.String({ description: 'Timeout period for each statement in a script.' }),
    ),
  },
  { ref: 'ScriptOptions', description: 'Options related to script execution.' },
)

export type ScriptOptions = Static<typeof ScriptOptionsSchema>

export const SystemVariablesSchema = Type.Object(
  {
    types: Type.Optional(
      Type.Record(Type.String(), StandardSqlDataTypeSchema, {
        description: 'Output only. Data type for each system variable.',
        readOnly: true,
      }),
    ),
    values: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Output only. Value for each system variable.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SystemVariables', description: 'System variables given to a query.' },
)

export type SystemVariables = Static<typeof SystemVariablesSchema>

export const UserDefinedFunctionResourceSchema = Type.Object(
  {
    inlineCode: Type.Optional(
      Type.String({
        description:
          '[Pick one] An inline resource that contains code for a user-defined function (UDF). Providing a inline code resource is equivalent to providing a URI for a file containing the same code.',
      }),
    ),
    resourceUri: Type.Optional(
      Type.String({
        description:
          '[Pick one] A code resource to load from a Google Cloud Storage URI (gs://bucket/path).',
      }),
    ),
  },
  {
    ref: 'UserDefinedFunctionResource',
    description:
      ' This is used for defining User Defined Function (UDF) resources only when using legacy SQL. Users of GoogleSQL should leverage either DDL (e.g. CREATE [TEMPORARY] FUNCTION ... ) or the Routines API to define UDF resources. For additional information on migrating, see: https://cloud.google.com/bigquery/docs/reference/standard-sql/migrating-from-legacy-sql#differences_in_user-defined_javascript_functions',
  },
)

export type UserDefinedFunctionResource = Static<typeof UserDefinedFunctionResourceSchema>

export const JobConfigurationQuerySchema = Type.Object(
  {
    allowLargeResults: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If true and query uses legacy SQL dialect, allows the query to produce arbitrarily large result tables at a slight cost in performance. Requires destinationTable to be set. For GoogleSQL queries, this flag is ignored and large results are always allowed. However, you must still set destinationTable when result size exceeds the allowed maximum response size.',
        default: false,
      }),
    ),
    clustering: Type.Optional(ClusteringSchema),
    connectionProperties: Type.Optional(
      Type.Array(ConnectionPropertySchema, {
        description: 'Connection properties which can modify the query behavior.',
      }),
    ),
    continuous: Type.Optional(
      Type.Boolean({
        description:
          '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
      }),
    ),
    createDisposition: Type.Optional(
      Type.String({
        description:
          "Optional. Specifies whether the job is allowed to create new tables. The following values are supported: * CREATE_IF_NEEDED: If the table does not exist, BigQuery creates the table. * CREATE_NEVER: The table must already exist. If it does not, a 'notFound' error is returned in the job result. The default value is CREATE_IF_NEEDED. Creation, truncation and append actions occur as one atomic update upon job completion.",
      }),
    ),
    createSession: Type.Optional(
      Type.Boolean({
        description:
          "If this property is true, the job creates a new session using a randomly generated session_id. To continue using a created session with subsequent queries, pass the existing session identifier as a `ConnectionProperty` value. The session identifier is returned as part of the `SessionInfo` message within the query statistics. The new session's location will be set to `Job.JobReference.location` if it is present, otherwise it's set to the default location based on existing routing logic.",
      }),
    ),
    defaultDataset: Type.Optional(DatasetReferenceSchema),
    destinationEncryptionConfiguration: Type.Optional(EncryptionConfigurationSchema),
    destinationTable: Type.Optional(TableReferenceSchema),
    flattenResults: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If true and query uses legacy SQL dialect, flattens all nested and repeated fields in the query results. allowLargeResults must be true if this is set to false. For GoogleSQL queries, this flag is ignored and results are never flattened.',
        default: true,
      }),
    ),
    maximumBillingTier: Type.Optional(
      Type.Integer({
        description:
          'Optional. [Deprecated] Maximum billing tier allowed for this query. The billing tier controls the amount of compute resources allotted to the query, and multiplies the on-demand cost of the query accordingly. A query that runs within its allotted resources will succeed and indicate its billing tier in statistics.query.billingTier, but if the query exceeds its allotted resources, it will fail with billingTierLimitExceeded. WARNING: The billed byte amount can be multiplied by an amount up to this number! Most users should not need to alter this setting, and we recommend that you avoid introducing new uses of it.',
        default: 1,
      }),
    ),
    maximumBytesBilled: Type.Optional(
      Type.String({
        description:
          'Limits the bytes billed for this job. Queries that will have bytes billed beyond this limit will fail (without incurring a charge). If unspecified, this will be set to your project default.',
      }),
    ),
    parameterMode: Type.Optional(
      Type.String({
        description:
          'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
      }),
    ),
    preserveNulls: Type.Optional(
      Type.Boolean({ description: '[Deprecated] This property is deprecated.' }),
    ),
    priority: Type.Optional(
      Type.String({
        description:
          'Optional. Specifies a priority for the query. Possible values include INTERACTIVE and BATCH. The default value is INTERACTIVE.',
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          '[Required] SQL query text to execute. The useLegacySql field can be used to indicate whether the query uses legacy SQL or GoogleSQL.',
      }),
    ),
    queryParameters: Type.Optional(
      Type.Array(QueryParameterSchema, { description: 'Query parameters for GoogleSQL queries.' }),
    ),
    rangePartitioning: Type.Optional(RangePartitioningSchema),
    schemaUpdateOptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Allows the schema of the destination table to be updated as a side effect of the query job. Schema update options are supported in two cases: when writeDisposition is WRITE_APPEND; when writeDisposition is WRITE_TRUNCATE and the destination table is a partition of a table, specified by partition decorators. For normal tables, WRITE_TRUNCATE will always overwrite the schema. One or more of the following values are specified: * ALLOW_FIELD_ADDITION: allow adding a nullable field to the schema. * ALLOW_FIELD_RELAXATION: allow relaxing a required field in the original schema to nullable.',
      }),
    ),
    scriptOptions: Type.Optional(ScriptOptionsSchema),
    systemVariables: Type.Optional(SystemVariablesSchema),
    tableDefinitions: Type.Optional(
      Type.Record(Type.String(), ExternalDataConfigurationSchema, {
        description:
          'Optional. You can specify external table definitions, which operate as ephemeral tables that can be queried. These definitions are configured using a JSON map, where the string key represents the table identifier, and the value is the corresponding external data configuration object.',
      }),
    ),
    timePartitioning: Type.Optional(TimePartitioningSchema),
    useLegacySql: Type.Optional(
      Type.Boolean({
        description:
          "Optional. Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
        default: true,
      }),
    ),
    useQueryCache: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. Moreover, the query cache is only available when a query does not have a destination table specified. The default value is true.',
        default: true,
      }),
    ),
    userDefinedFunctionResources: Type.Optional(
      Type.Array(UserDefinedFunctionResourceSchema, {
        description: 'Describes user-defined function resources used in the query.',
      }),
    ),
    writeDisposition: Type.Optional(
      Type.String({
        description:
          "Optional. Specifies the action that occurs if the destination table already exists. The following values are supported: * WRITE_TRUNCATE: If the table already exists, BigQuery overwrites the data, removes the constraints, and uses the schema from the query result. * WRITE_APPEND: If the table already exists, BigQuery appends the data to the table. * WRITE_EMPTY: If the table already exists and contains data, a 'duplicate' error is returned in the job result. The default value is WRITE_EMPTY. Each action is atomic and only occurs if BigQuery is able to complete the job successfully. Creation, truncation and append actions occur as one atomic update upon job completion.",
      }),
    ),
  },
  {
    ref: 'JobConfigurationQuery',
    description: 'JobConfigurationQuery configures a BigQuery query job.',
  },
)

export type JobConfigurationQuery = Static<typeof JobConfigurationQuerySchema>

export const JobConfigurationSchema = Type.Object(
  {
    copy: Type.Optional(JobConfigurationTableCopySchema),
    dryRun: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If set, don't actually run this job. A valid query will return a mostly empty response with some processing statistics, while an invalid query will return the same error it would if it wasn't a dry run. Behavior of non-query jobs is undefined.",
      }),
    ),
    extract: Type.Optional(JobConfigurationExtractSchema),
    jobTimeoutMs: Type.Optional(
      Type.String({
        description:
          'Optional. Job timeout in milliseconds. If this time limit is exceeded, BigQuery might attempt to stop the job.',
      }),
    ),
    jobType: Type.Optional(
      Type.String({
        description:
          'Output only. The type of the job. Can be QUERY, LOAD, EXTRACT, COPY or UNKNOWN.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The labels associated with this job. You can use these to organize and group your jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
      }),
    ),
    load: Type.Optional(JobConfigurationLoadSchema),
    query: Type.Optional(JobConfigurationQuerySchema),
  },
  { ref: 'JobConfiguration' },
)

export type JobConfiguration = Static<typeof JobConfigurationSchema>

export const JobCreationReasonSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('REQUESTED'),
          Type.Literal('LONG_RUNNING'),
          Type.Literal('LARGE_RESULTS'),
          Type.Literal('OTHER'),
        ],
        {
          description: 'Output only. Specifies the high level reason why a Job was created.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'JobCreationReason',
    description:
      'Reason about why a Job was created from a [`jobs.query`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/query) method when used with `JOB_CREATION_OPTIONAL` Job creation mode. For [`jobs.insert`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/insert) method calls it will always be `REQUESTED`. This feature is not yet available. Jobs will always be created.',
  },
)

export type JobCreationReason = Static<typeof JobCreationReasonSchema>

export const JobStatistics5Schema = Type.Object(
  {
    copiedLogicalBytes: Type.Optional(
      Type.String({
        description: 'Output only. Number of logical bytes copied to the destination table.',
        readOnly: true,
      }),
    ),
    copiedRows: Type.Optional(
      Type.String({
        description: 'Output only. Number of rows copied to the destination table.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'JobStatistics5', description: 'Statistics for a copy job.' },
)

export type JobStatistics5 = Static<typeof JobStatistics5Schema>

export const QueryTimelineSampleSchema = Type.Object(
  {
    activeUnits: Type.Optional(
      Type.String({
        description:
          'Total number of active workers. This does not correspond directly to slot usage. This is the largest value observed since the last sample.',
      }),
    ),
    completedUnits: Type.Optional(
      Type.String({ description: 'Total parallel units of work completed by this query.' }),
    ),
    elapsedMs: Type.Optional(
      Type.String({ description: 'Milliseconds elapsed since the start of query execution.' }),
    ),
    estimatedRunnableUnits: Type.Optional(
      Type.String({
        description:
          'Units of work that can be scheduled immediately. Providing additional slots for these units of work will accelerate the query, if no other query in the reservation needs additional slots.',
      }),
    ),
    pendingUnits: Type.Optional(
      Type.String({
        description:
          'Total units of work remaining for the query. This number can be revised (increased or decreased) while the query is running.',
      }),
    ),
    totalSlotMs: Type.Optional(
      Type.String({ description: 'Cumulative slot-ms consumed by the query.' }),
    ),
  },
  {
    ref: 'QueryTimelineSample',
    description: 'Summary of the state of query execution at a given time.',
  },
)

export type QueryTimelineSample = Static<typeof QueryTimelineSampleSchema>

export const JobStatistics4Schema = Type.Object(
  {
    destinationUriFileCounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Output only. Number of files per destination URI or URI pattern specified in the extract configuration. These values will be in the same order as the URIs specified in the 'destinationUris' field.",
        readOnly: true,
      }),
    ),
    inputBytes: Type.Optional(
      Type.String({
        description:
          "Output only. Number of user bytes extracted into the result. This is the byte count as computed by BigQuery for billing purposes and doesn't have any relationship with the number of actual result bytes extracted in the desired format.",
        readOnly: true,
      }),
    ),
    timeline: Type.Optional(
      Type.Array(QueryTimelineSampleSchema, {
        description: 'Output only. Describes a timeline of job execution.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'JobStatistics4', description: 'Statistics for an extract job.' },
)

export type JobStatistics4 = Static<typeof JobStatistics4Schema>

export const JobStatistics3Schema = Type.Object(
  {
    badRecords: Type.Optional(
      Type.String({
        description:
          'Output only. The number of bad records encountered. Note that if the job has failed because of more bad records encountered than the maximum allowed in the load job configuration, then this number can be less than the total number of bad records present in the input data.',
        readOnly: true,
      }),
    ),
    inputFileBytes: Type.Optional(
      Type.String({
        description: 'Output only. Number of bytes of source data in a load job.',
        readOnly: true,
      }),
    ),
    inputFiles: Type.Optional(
      Type.String({
        description: 'Output only. Number of source files in a load job.',
        readOnly: true,
      }),
    ),
    outputBytes: Type.Optional(
      Type.String({
        description:
          'Output only. Size of the loaded data in bytes. Note that while a load job is in the running state, this value may change.',
        readOnly: true,
      }),
    ),
    outputRows: Type.Optional(
      Type.String({
        description:
          'Output only. Number of rows imported in a load job. Note that while an import job is in the running state, this value may change.',
        readOnly: true,
      }),
    ),
    timeline: Type.Optional(
      Type.Array(QueryTimelineSampleSchema, {
        description: 'Output only. Describes a timeline of job execution.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'JobStatistics3', description: 'Statistics for a load job.' },
)

export type JobStatistics3 = Static<typeof JobStatistics3Schema>

export const RowAccessPolicyReferenceSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.String({
        description: 'Required. The ID of the dataset containing this row access policy.',
      }),
    ),
    policyId: Type.Optional(
      Type.String({
        description:
          'Required. The ID of the row access policy. The ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_). The maximum length is 256 characters.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description: 'Required. The ID of the project containing this row access policy.',
      }),
    ),
    tableId: Type.Optional(
      Type.String({
        description: 'Required. The ID of the table containing this row access policy.',
      }),
    ),
  },
  { ref: 'RowAccessPolicyReference', description: 'Id path of a row access policy.' },
)

export type RowAccessPolicyReference = Static<typeof RowAccessPolicyReferenceSchema>

export const LoadQueryStatisticsSchema = Type.Object(
  {
    badRecords: Type.Optional(
      Type.String({
        description:
          'Output only. The number of bad records encountered while processing a LOAD query. Note that if the job has failed because of more bad records encountered than the maximum allowed in the load job configuration, then this number can be less than the total number of bad records present in the input data.',
        readOnly: true,
      }),
    ),
    bytesTransferred: Type.Optional(
      Type.String({
        description:
          'Output only. This field is deprecated. The number of bytes of source data copied over the network for a `LOAD` query. `transferred_bytes` has the canonical value for physical transferred bytes, which is used for BigQuery Omni billing.',
        deprecated: true,
        readOnly: true,
      }),
    ),
    inputFileBytes: Type.Optional(
      Type.String({
        description: 'Output only. Number of bytes of source data in a LOAD query.',
        readOnly: true,
      }),
    ),
    inputFiles: Type.Optional(
      Type.String({
        description: 'Output only. Number of source files in a LOAD query.',
        readOnly: true,
      }),
    ),
    outputBytes: Type.Optional(
      Type.String({
        description:
          'Output only. Size of the loaded data in bytes. Note that while a LOAD query is in the running state, this value may change.',
        readOnly: true,
      }),
    ),
    outputRows: Type.Optional(
      Type.String({
        description:
          'Output only. Number of rows imported in a LOAD query. Note that while a LOAD query is in the running state, this value may change.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'LoadQueryStatistics', description: 'Statistics for a LOAD query.' },
)

export type LoadQueryStatistics = Static<typeof LoadQueryStatisticsSchema>

export const MaterializedViewSchema = Type.Object(
  {
    chosen: Type.Optional(
      Type.Boolean({
        description:
          'Whether the materialized view is chosen for the query. A materialized view can be chosen to rewrite multiple parts of the same query. If a materialized view is chosen to rewrite any part of the query, then this field is true, even if the materialized view was not chosen to rewrite others parts.',
      }),
    ),
    estimatedBytesSaved: Type.Optional(
      Type.String({
        description:
          'If present, specifies a best-effort estimation of the bytes saved by using the materialized view rather than its base tables.',
      }),
    ),
    rejectedReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('REJECTED_REASON_UNSPECIFIED'),
          Type.Literal('NO_DATA'),
          Type.Literal('COST'),
          Type.Literal('BASE_TABLE_TRUNCATED'),
          Type.Literal('BASE_TABLE_DATA_CHANGE'),
          Type.Literal('BASE_TABLE_PARTITION_EXPIRATION_CHANGE'),
          Type.Literal('BASE_TABLE_EXPIRED_PARTITION'),
          Type.Literal('BASE_TABLE_INCOMPATIBLE_METADATA_CHANGE'),
          Type.Literal('TIME_ZONE'),
          Type.Literal('OUT_OF_TIME_TRAVEL_WINDOW'),
          Type.Literal('BASE_TABLE_FINE_GRAINED_SECURITY_POLICY'),
          Type.Literal('BASE_TABLE_TOO_STALE'),
        ],
        {
          description:
            'If present, specifies the reason why the materialized view was not chosen for the query.',
        },
      ),
    ),
    tableReference: Type.Optional(TableReferenceSchema),
  },
  { ref: 'MaterializedView', description: 'A materialized view considered for a query job.' },
)

export type MaterializedView = Static<typeof MaterializedViewSchema>

export const MaterializedViewStatisticsSchema = Type.Object(
  {
    materializedView: Type.Optional(
      Type.Array(MaterializedViewSchema, {
        description:
          'Materialized views considered for the query job. Only certain materialized views are used. For a detailed list, see the child message. If many materialized views are considered, then the list might be incomplete.',
      }),
    ),
  },
  {
    ref: 'MaterializedViewStatistics',
    description: 'Statistics of materialized views considered in a query job.',
  },
)

export type MaterializedViewStatistics = Static<typeof MaterializedViewStatisticsSchema>

export const TableMetadataCacheUsageSchema = Type.Object(
  {
    explanation: Type.Optional(
      Type.String({
        description: 'Free form human-readable reason metadata caching was unused for the job.',
      }),
    ),
    tableReference: Type.Optional(TableReferenceSchema),
    tableType: Type.Optional(
      Type.String({
        description: '[Table type](/bigquery/docs/reference/rest/v2/tables#Table.FIELDS.type).',
      }),
    ),
    unusedReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNUSED_REASON_UNSPECIFIED'),
          Type.Literal('EXCEEDED_MAX_STALENESS'),
          Type.Literal('METADATA_CACHING_NOT_ENABLED'),
          Type.Literal('OTHER_REASON'),
        ],
        { description: 'Reason for not using metadata caching for the table.' },
      ),
    ),
  },
  {
    ref: 'TableMetadataCacheUsage',
    description:
      'Table level detail on the usage of metadata caching. Only set for Metadata caching eligible tables referenced in the query.',
  },
)

export type TableMetadataCacheUsage = Static<typeof TableMetadataCacheUsageSchema>

export const MetadataCacheStatisticsSchema = Type.Object(
  {
    tableMetadataCacheUsage: Type.Optional(
      Type.Array(TableMetadataCacheUsageSchema, {
        description: 'Set for the Metadata caching eligible tables referenced in the query.',
      }),
    ),
  },
  {
    ref: 'MetadataCacheStatistics',
    description: 'Statistics for metadata caching in BigLake tables.',
  },
)

export type MetadataCacheStatistics = Static<typeof MetadataCacheStatisticsSchema>

export const MlStatisticsSchema = Type.Object(
  {
    hparamTrials: Type.Optional(
      Type.Array(HparamTuningTrialSchema, {
        description:
          'Output only. Trials of a [hyperparameter tuning job](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) sorted by trial_id.',
        readOnly: true,
      }),
    ),
    iterationResults: Type.Optional(
      Type.Array(IterationResultSchema, {
        description:
          'Results for all completed iterations. Empty for [hyperparameter tuning jobs](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview).',
      }),
    ),
    maxIterations: Type.Optional(
      Type.String({
        description:
          "Output only. Maximum number of iterations specified as max_iterations in the 'CREATE MODEL' query. The actual number of iterations may be less than this number due to early stop.",
        readOnly: true,
      }),
    ),
    modelType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODEL_TYPE_UNSPECIFIED'),
          Type.Literal('LINEAR_REGRESSION'),
          Type.Literal('LOGISTIC_REGRESSION'),
          Type.Literal('KMEANS'),
          Type.Literal('MATRIX_FACTORIZATION'),
          Type.Literal('DNN_CLASSIFIER'),
          Type.Literal('TENSORFLOW'),
          Type.Literal('DNN_REGRESSOR'),
          Type.Literal('XGBOOST'),
          Type.Literal('BOOSTED_TREE_REGRESSOR'),
          Type.Literal('BOOSTED_TREE_CLASSIFIER'),
          Type.Literal('ARIMA'),
          Type.Literal('AUTOML_REGRESSOR'),
          Type.Literal('AUTOML_CLASSIFIER'),
          Type.Literal('PCA'),
          Type.Literal('DNN_LINEAR_COMBINED_CLASSIFIER'),
          Type.Literal('DNN_LINEAR_COMBINED_REGRESSOR'),
          Type.Literal('AUTOENCODER'),
          Type.Literal('ARIMA_PLUS'),
          Type.Literal('ARIMA_PLUS_XREG'),
          Type.Literal('RANDOM_FOREST_REGRESSOR'),
          Type.Literal('RANDOM_FOREST_CLASSIFIER'),
          Type.Literal('TENSORFLOW_LITE'),
          Type.Literal('ONNX'),
        ],
        {
          description: 'Output only. The type of the model that is being trained.',
          readOnly: true,
        },
      ),
    ),
    trainingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRAINING_TYPE_UNSPECIFIED'),
          Type.Literal('SINGLE_TRAINING'),
          Type.Literal('HPARAM_TUNING'),
        ],
        { description: 'Output only. Training type of the job.', readOnly: true },
      ),
    ),
  },
  { ref: 'MlStatistics', description: 'Job statistics specific to a BigQuery ML training job.' },
)

export type MlStatistics = Static<typeof MlStatisticsSchema>

export const StagePerformanceChangeInsightSchema = Type.Object(
  {
    inputDataChange: Type.Optional(InputDataChangeSchema),
    stageId: Type.Optional(
      Type.String({
        description: 'Output only. The stage id that the insight mapped to.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'StagePerformanceChangeInsight',
    description: 'Performance insights compared to the previous executions for a specific stage.',
  },
)

export type StagePerformanceChangeInsight = Static<typeof StagePerformanceChangeInsightSchema>

export const StagePerformanceStandaloneInsightSchema = Type.Object(
  {
    biEngineReasons: Type.Optional(
      Type.Array(BiEngineReasonSchema, {
        description:
          'Output only. If present, the stage had the following reasons for being disqualified from BI Engine execution.',
        readOnly: true,
      }),
    ),
    highCardinalityJoins: Type.Optional(
      Type.Array(HighCardinalityJoinSchema, {
        description: 'Output only. High cardinality joins in the stage.',
        readOnly: true,
      }),
    ),
    insufficientShuffleQuota: Type.Optional(
      Type.Boolean({
        description: 'Output only. True if the stage has insufficient shuffle quota.',
        readOnly: true,
      }),
    ),
    slotContention: Type.Optional(
      Type.Boolean({
        description: 'Output only. True if the stage has a slot contention issue.',
        readOnly: true,
      }),
    ),
    stageId: Type.Optional(
      Type.String({
        description: 'Output only. The stage id that the insight mapped to.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'StagePerformanceStandaloneInsight',
    description: 'Standalone performance insights for a specific stage.',
  },
)

export type StagePerformanceStandaloneInsight = Static<
  typeof StagePerformanceStandaloneInsightSchema
>

export const PerformanceInsightsSchema = Type.Object(
  {
    avgPreviousExecutionMs: Type.Optional(
      Type.String({
        description:
          'Output only. Average execution ms of previous runs. Indicates the job ran slow compared to previous executions. To find previous executions, use INFORMATION_SCHEMA tables and filter jobs with same query hash.',
        readOnly: true,
      }),
    ),
    stagePerformanceChangeInsights: Type.Optional(
      Type.Array(StagePerformanceChangeInsightSchema, {
        description:
          'Output only. Query stage performance insights compared to previous runs, for diagnosing performance regression.',
        readOnly: true,
      }),
    ),
    stagePerformanceStandaloneInsights: Type.Optional(
      Type.Array(StagePerformanceStandaloneInsightSchema, {
        description:
          'Output only. Standalone query stage performance insights, for exploring potential improvements.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'PerformanceInsights', description: 'Performance insights for the job.' },
)

export type PerformanceInsights = Static<typeof PerformanceInsightsSchema>

export const QueryInfoSchema = Type.Object(
  {
    optimizationDetails: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Output only. Information about query optimizations.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'QueryInfo', description: 'Query optimization information for a QUERY job.' },
)

export type QueryInfo = Static<typeof QueryInfoSchema>

export const SearchStatisticsSchema = Type.Object(
  {
    indexUnusedReasons: Type.Optional(
      Type.Array(IndexUnusedReasonSchema, {
        description:
          'When `indexUsageMode` is `UNUSED` or `PARTIALLY_USED`, this field explains why indexes were not used in all or part of the search query. If `indexUsageMode` is `FULLY_USED`, this field is not populated.',
      }),
    ),
    indexUsageMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('INDEX_USAGE_MODE_UNSPECIFIED'),
          Type.Literal('UNUSED'),
          Type.Literal('PARTIALLY_USED'),
          Type.Literal('FULLY_USED'),
        ],
        { description: 'Specifies the index usage mode for the query.' },
      ),
    ),
  },
  {
    ref: 'SearchStatistics',
    description: 'Statistics for a search query. Populated as part of JobStatistics2.',
  },
)

export type SearchStatistics = Static<typeof SearchStatisticsSchema>

export const SparkLoggingInfoSchema = Type.Object(
  {
    projectId: Type.Optional(
      Type.String({
        description: 'Output only. Project ID where the Spark logs were written.',
        readOnly: true,
      }),
    ),
    resourceType: Type.Optional(
      Type.String({ description: 'Output only. Resource type used for logging.', readOnly: true }),
    ),
  },
  {
    ref: 'SparkLoggingInfo',
    description: 'Spark job logs can be filtered by these fields in Cloud Logging.',
  },
)

export type SparkLoggingInfo = Static<typeof SparkLoggingInfoSchema>

export const SparkStatisticsSchema = Type.Object(
  {
    endpoints: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Output only. Endpoints returned from Dataproc. Key list: - history_server_endpoint: A link to Spark job UI.',
        readOnly: true,
      }),
    ),
    gcsStagingBucket: Type.Optional(
      Type.String({
        description:
          'Output only. The Google Cloud Storage bucket that is used as the default filesystem by the Spark application. This fields is only filled when the Spark procedure uses the INVOKER security mode. It is inferred from the system variable @@spark_proc_properties.staging_bucket if it is provided. Otherwise, BigQuery creates a default staging bucket for the job and returns the bucket name in this field. Example: * `gs://[bucket_name]`',
        readOnly: true,
      }),
    ),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          "Output only. The Cloud KMS encryption key that is used to protect the resources created by the Spark job. If the Spark procedure uses DEFINER security mode, the Cloud KMS key is inferred from the Spark connection associated with the procedure if it is provided. Otherwise the key is inferred from the default key of the Spark connection's project if the CMEK organization policy is enforced. If the Spark procedure uses INVOKER security mode, the Cloud KMS encryption key is inferred from the system variable @@spark_proc_properties.kms_key_name if it is provided. Otherwise, the key is inferred fromt he default key of the BigQuery job's project if the CMEK organization policy is enforced. Example: * `projects/[kms_project_id]/locations/[region]/keyRings/[key_region]/cryptoKeys/[key]`",
        readOnly: true,
      }),
    ),
    loggingInfo: Type.Optional(SparkLoggingInfoSchema),
    sparkJobId: Type.Optional(
      Type.String({
        description: 'Output only. Spark job ID if a Spark job is created successfully.',
        readOnly: true,
      }),
    ),
    sparkJobLocation: Type.Optional(
      Type.String({
        description:
          'Output only. Location where the Spark job is executed. A location is selected by BigQueury for jobs configured to run in a multi-region.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SparkStatistics',
    description: 'Statistics for a BigSpark query. Populated as part of JobStatistics2',
  },
)

export type SparkStatistics = Static<typeof SparkStatisticsSchema>

export const VectorSearchStatisticsSchema = Type.Object(
  {
    indexUnusedReasons: Type.Optional(
      Type.Array(IndexUnusedReasonSchema, {
        description:
          'When `indexUsageMode` is `UNUSED` or `PARTIALLY_USED`, this field explains why indexes were not used in all or part of the vector search query. If `indexUsageMode` is `FULLY_USED`, this field is not populated.',
      }),
    ),
    indexUsageMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('INDEX_USAGE_MODE_UNSPECIFIED'),
          Type.Literal('UNUSED'),
          Type.Literal('PARTIALLY_USED'),
          Type.Literal('FULLY_USED'),
        ],
        { description: 'Specifies the index usage mode for the query.' },
      ),
    ),
  },
  {
    ref: 'VectorSearchStatistics',
    description: 'Statistics for a vector search query. Populated as part of JobStatistics2.',
  },
)

export type VectorSearchStatistics = Static<typeof VectorSearchStatisticsSchema>

export const JobStatistics2Schema = Type.Object(
  {
    biEngineStatistics: Type.Optional(BiEngineStatisticsSchema),
    billingTier: Type.Optional(
      Type.Integer({
        description:
          'Output only. Billing tier for the job. This is a BigQuery-specific concept which is not related to the Google Cloud notion of "free tier". The value here is a measure of the query\'s resource consumption relative to the amount of data scanned. For on-demand queries, the limit is 100, and all queries within this limit are billed at the standard on-demand rates. On-demand queries that exceed this limit will fail with a billingTierLimitExceeded error.',
        readOnly: true,
      }),
    ),
    cacheHit: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether the query result was fetched from the query cache.',
        readOnly: true,
      }),
    ),
    dclTargetDataset: Type.Optional(DatasetReferenceSchema),
    dclTargetTable: Type.Optional(TableReferenceSchema),
    dclTargetView: Type.Optional(TableReferenceSchema),
    ddlAffectedRowAccessPolicyCount: Type.Optional(
      Type.String({
        description:
          'Output only. The number of row access policies affected by a DDL statement. Present only for DROP ALL ROW ACCESS POLICIES queries.',
        readOnly: true,
      }),
    ),
    ddlDestinationTable: Type.Optional(TableReferenceSchema),
    ddlOperationPerformed: Type.Optional(
      Type.String({
        description:
          'Output only. The DDL operation performed, possibly dependent on the pre-existence of the DDL target.',
        readOnly: true,
      }),
    ),
    ddlTargetDataset: Type.Optional(DatasetReferenceSchema),
    ddlTargetRoutine: Type.Optional(RoutineReferenceSchema),
    ddlTargetRowAccessPolicy: Type.Optional(RowAccessPolicyReferenceSchema),
    ddlTargetTable: Type.Optional(TableReferenceSchema),
    dmlStats: Type.Optional(DmlStatisticsSchema),
    estimatedBytesProcessed: Type.Optional(
      Type.String({
        description: 'Output only. The original estimate of bytes processed for the job.',
        readOnly: true,
      }),
    ),
    exportDataStatistics: Type.Optional(ExportDataStatisticsSchema),
    externalServiceCosts: Type.Optional(
      Type.Array(ExternalServiceCostSchema, {
        description:
          'Output only. Job cost breakdown as bigquery internal cost and external service costs.',
        readOnly: true,
      }),
    ),
    loadQueryStatistics: Type.Optional(LoadQueryStatisticsSchema),
    materializedViewStatistics: Type.Optional(MaterializedViewStatisticsSchema),
    metadataCacheStatistics: Type.Optional(MetadataCacheStatisticsSchema),
    mlStatistics: Type.Optional(MlStatisticsSchema),
    modelTraining: Type.Optional(BigQueryModelTrainingSchema),
    modelTrainingCurrentIteration: Type.Optional(Type.Integer({ description: 'Deprecated.' })),
    modelTrainingExpectedTotalIteration: Type.Optional(Type.String({ description: 'Deprecated.' })),
    numDmlAffectedRows: Type.Optional(
      Type.String({
        description:
          'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
        readOnly: true,
      }),
    ),
    performanceInsights: Type.Optional(PerformanceInsightsSchema),
    queryInfo: Type.Optional(QueryInfoSchema),
    queryPlan: Type.Optional(
      Type.Array(ExplainQueryStageSchema, {
        description: 'Output only. Describes execution plan for the query.',
        readOnly: true,
      }),
    ),
    referencedRoutines: Type.Optional(
      Type.Array(RoutineReferenceSchema, {
        description: 'Output only. Referenced routines for the job.',
        readOnly: true,
      }),
    ),
    referencedTables: Type.Optional(
      Type.Array(TableReferenceSchema, {
        description:
          'Output only. Referenced tables for the job. Queries that reference more than 50 tables will not have a complete list.',
        readOnly: true,
      }),
    ),
    reservationUsage: Type.Optional(
      Type.Array(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({
                description: 'Reservation name or "unreserved" for on-demand resources usage.',
              }),
            ),
            slotMs: Type.Optional(
              Type.String({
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
          deprecated: true,
          readOnly: true,
        },
      ),
    ),
    schema: Type.Optional(TableSchemaSchema),
    searchStatistics: Type.Optional(SearchStatisticsSchema),
    sparkStatistics: Type.Optional(SparkStatisticsSchema),
    statementType: Type.Optional(
      Type.String({
        description:
          'Output only. The type of query statement, if valid. Possible values: * `SELECT`: [`SELECT`](/bigquery/docs/reference/standard-sql/query-syntax#select_list) statement. * `ASSERT`: [`ASSERT`](/bigquery/docs/reference/standard-sql/debugging-statements#assert) statement. * `INSERT`: [`INSERT`](/bigquery/docs/reference/standard-sql/dml-syntax#insert_statement) statement. * `UPDATE`: [`UPDATE`](/bigquery/docs/reference/standard-sql/query-syntax#update_statement) statement. * `DELETE`: [`DELETE`](/bigquery/docs/reference/standard-sql/data-manipulation-language) statement. * `MERGE`: [`MERGE`](/bigquery/docs/reference/standard-sql/data-manipulation-language) statement. * `CREATE_TABLE`: [`CREATE TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_table_statement) statement, without `AS SELECT`. * `CREATE_TABLE_AS_SELECT`: [`CREATE TABLE AS SELECT`](/bigquery/docs/reference/standard-sql/data-definition-language#query_statement) statement. * `CREATE_VIEW`: [`CREATE VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#create_view_statement) statement. * `CREATE_MODEL`: [`CREATE MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-create#create_model_statement) statement. * `CREATE_MATERIALIZED_VIEW`: [`CREATE MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#create_materialized_view_statement) statement. * `CREATE_FUNCTION`: [`CREATE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#create_function_statement) statement. * `CREATE_TABLE_FUNCTION`: [`CREATE TABLE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#create_table_function_statement) statement. * `CREATE_PROCEDURE`: [`CREATE PROCEDURE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_procedure) statement. * `CREATE_ROW_ACCESS_POLICY`: [`CREATE ROW ACCESS POLICY`](/bigquery/docs/reference/standard-sql/data-definition-language#create_row_access_policy_statement) statement. * `CREATE_SCHEMA`: [`CREATE SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#create_schema_statement) statement. * `CREATE_SNAPSHOT_TABLE`: [`CREATE SNAPSHOT TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_snapshot_table_statement) statement. * `CREATE_SEARCH_INDEX`: [`CREATE SEARCH INDEX`](/bigquery/docs/reference/standard-sql/data-definition-language#create_search_index_statement) statement. * `DROP_TABLE`: [`DROP TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_table_statement) statement. * `DROP_EXTERNAL_TABLE`: [`DROP EXTERNAL TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_external_table_statement) statement. * `DROP_VIEW`: [`DROP VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_view_statement) statement. * `DROP_MODEL`: [`DROP MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-drop-model) statement. * `DROP_MATERIALIZED_VIEW`: [`DROP MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_materialized_view_statement) statement. * `DROP_FUNCTION` : [`DROP FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_function_statement) statement. * `DROP_TABLE_FUNCTION` : [`DROP TABLE FUNCTION`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_table_function) statement. * `DROP_PROCEDURE`: [`DROP PROCEDURE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_procedure_statement) statement. * `DROP_SEARCH_INDEX`: [`DROP SEARCH INDEX`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_search_index) statement. * `DROP_SCHEMA`: [`DROP SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_schema_statement) statement. * `DROP_SNAPSHOT_TABLE`: [`DROP SNAPSHOT TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_snapshot_table_statement) statement. * `DROP_ROW_ACCESS_POLICY`: [`DROP [ALL] ROW ACCESS POLICY|POLICIES`](/bigquery/docs/reference/standard-sql/data-definition-language#drop_row_access_policy_statement) statement. * `ALTER_TABLE`: [`ALTER TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_table_set_options_statement) statement. * `ALTER_VIEW`: [`ALTER VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_view_set_options_statement) statement. * `ALTER_MATERIALIZED_VIEW`: [`ALTER MATERIALIZED VIEW`](/bigquery/docs/reference/standard-sql/data-definition-language#alter_materialized_view_set_options_statement) statement. * `ALTER_SCHEMA`: [`ALTER SCHEMA`](/bigquery/docs/reference/standard-sql/data-definition-language#aalter_schema_set_options_statement) statement. * `SCRIPT`: [`SCRIPT`](/bigquery/docs/reference/standard-sql/procedural-language). * `TRUNCATE_TABLE`: [`TRUNCATE TABLE`](/bigquery/docs/reference/standard-sql/dml-syntax#truncate_table_statement) statement. * `CREATE_EXTERNAL_TABLE`: [`CREATE EXTERNAL TABLE`](/bigquery/docs/reference/standard-sql/data-definition-language#create_external_table_statement) statement. * `EXPORT_DATA`: [`EXPORT DATA`](/bigquery/docs/reference/standard-sql/other-statements#export_data_statement) statement. * `EXPORT_MODEL`: [`EXPORT MODEL`](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-export-model) statement. * `LOAD_DATA`: [`LOAD DATA`](/bigquery/docs/reference/standard-sql/other-statements#load_data_statement) statement. * `CALL`: [`CALL`](/bigquery/docs/reference/standard-sql/procedural-language#call) statement.',
        readOnly: true,
      }),
    ),
    timeline: Type.Optional(
      Type.Array(QueryTimelineSampleSchema, {
        description: 'Output only. Describes a timeline of job execution.',
        readOnly: true,
      }),
    ),
    totalBytesBilled: Type.Optional(
      Type.String({
        description:
          'Output only. If the project is configured to use on-demand pricing, then this field contains the total bytes billed for the job. If the project is configured to use flat-rate pricing, then you are not billed for bytes and this field is informational only.',
        readOnly: true,
      }),
    ),
    totalBytesProcessed: Type.Optional(
      Type.String({
        description: 'Output only. Total bytes processed for the job.',
        readOnly: true,
      }),
    ),
    totalBytesProcessedAccuracy: Type.Optional(
      Type.String({
        description:
          'Output only. For dry-run jobs, totalBytesProcessed is an estimate and this field specifies the accuracy of the estimate. Possible values can be: UNKNOWN: accuracy of the estimate is unknown. PRECISE: estimate is precise. LOWER_BOUND: estimate is lower bound of what the query would cost. UPPER_BOUND: estimate is upper bound of what the query would cost.',
        readOnly: true,
      }),
    ),
    totalPartitionsProcessed: Type.Optional(
      Type.String({
        description:
          'Output only. Total number of partitions processed from all partitioned tables referenced in the job.',
        readOnly: true,
      }),
    ),
    totalSlotMs: Type.Optional(
      Type.String({ description: 'Output only. Slot-milliseconds for the job.', readOnly: true }),
    ),
    transferredBytes: Type.Optional(
      Type.String({
        description:
          'Output only. Total bytes transferred for cross-cloud queries such as Cross Cloud Transfer and CREATE TABLE AS SELECT (CTAS).',
        readOnly: true,
      }),
    ),
    undeclaredQueryParameters: Type.Optional(
      Type.Array(QueryParameterSchema, {
        description:
          'Output only. GoogleSQL only: list of undeclared query parameters detected during a dry run validation.',
        readOnly: true,
      }),
    ),
    vectorSearchStatistics: Type.Optional(VectorSearchStatisticsSchema),
  },
  { ref: 'JobStatistics2', description: 'Statistics for a query job.' },
)

export type JobStatistics2 = Static<typeof JobStatistics2Schema>

export const RowLevelSecurityStatisticsSchema = Type.Object(
  {
    rowLevelSecurityApplied: Type.Optional(
      Type.Boolean({
        description: 'Whether any accessed data was protected by row access policies.',
      }),
    ),
  },
  { ref: 'RowLevelSecurityStatistics', description: 'Statistics for row-level security.' },
)

export type RowLevelSecurityStatistics = Static<typeof RowLevelSecurityStatisticsSchema>

export const ScriptStackFrameSchema = Type.Object(
  {
    endColumn: Type.Optional(
      Type.Integer({ description: 'Output only. One-based end column.', readOnly: true }),
    ),
    endLine: Type.Optional(
      Type.Integer({ description: 'Output only. One-based end line.', readOnly: true }),
    ),
    procedureId: Type.Optional(
      Type.String({
        description: 'Output only. Name of the active procedure, empty if in a top-level script.',
        readOnly: true,
      }),
    ),
    startColumn: Type.Optional(
      Type.Integer({ description: 'Output only. One-based start column.', readOnly: true }),
    ),
    startLine: Type.Optional(
      Type.Integer({ description: 'Output only. One-based start line.', readOnly: true }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'Output only. Text of the current statement/expression.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ScriptStackFrame',
    description:
      'Represents the location of the statement/expression being evaluated. Line and column numbers are defined as follows: - Line and column numbers start with one. That is, line 1 column 1 denotes the start of the script. - When inside a stored procedure, all line/column numbers are relative to the procedure body, not the script in which the procedure was defined. - Start/end positions exclude leading/trailing comments and whitespace. The end position always ends with a ";", when present. - Multi-byte Unicode characters are treated as just one column. - If the original script (or procedure definition) contains TAB characters, a tab "snaps" the indentation forward to the nearest multiple of 8 characters, plus 1. For example, a TAB on column 1, 2, 3, 4, 5, 6 , or 8 will advance the next character to column 9. A TAB on column 9, 10, 11, 12, 13, 14, 15, or 16 will advance the next character to column 17.',
  },
)

export type ScriptStackFrame = Static<typeof ScriptStackFrameSchema>

export const ScriptStatisticsSchema = Type.Object(
  {
    evaluationKind: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVALUATION_KIND_UNSPECIFIED'),
          Type.Literal('STATEMENT'),
          Type.Literal('EXPRESSION'),
        ],
        { description: 'Whether this child job was a statement or expression.' },
      ),
    ),
    stackFrames: Type.Optional(
      Type.Array(ScriptStackFrameSchema, {
        description:
          'Stack trace showing the line/column/procedure name of each frame on the stack at the point where the current evaluation happened. The leaf frame is first, the primary script is last. Never empty.',
      }),
    ),
  },
  { ref: 'ScriptStatistics', description: 'Job statistics specific to the child job of a script.' },
)

export type ScriptStatistics = Static<typeof ScriptStatisticsSchema>

export const SessionInfoSchema = Type.Object(
  {
    sessionId: Type.Optional(
      Type.String({ description: 'Output only. The id of the session.', readOnly: true }),
    ),
  },
  { ref: 'SessionInfo', description: '[Preview] Information related to sessions.' },
)

export type SessionInfo = Static<typeof SessionInfoSchema>

export const TransactionInfoSchema = Type.Object(
  {
    transactionId: Type.Optional(
      Type.String({ description: 'Output only. [Alpha] Id of the transaction.', readOnly: true }),
    ),
  },
  { ref: 'TransactionInfo', description: '[Alpha] Information of a multi-statement transaction.' },
)

export type TransactionInfo = Static<typeof TransactionInfoSchema>

export const JobStatisticsSchema = Type.Object(
  {
    completionRatio: Type.Optional(
      Type.Number({
        description:
          'Output only. [TrustedTester] Job progress (0.0 -> 1.0) for LOAD and EXTRACT jobs.',
        readOnly: true,
      }),
    ),
    copy: Type.Optional(JobStatistics5Schema),
    creationTime: Type.Optional(
      Type.String({
        description:
          'Output only. Creation time of this job, in milliseconds since the epoch. This field will be present on all jobs.',
        readOnly: true,
      }),
    ),
    dataMaskingStatistics: Type.Optional(DataMaskingStatisticsSchema),
    endTime: Type.Optional(
      Type.String({
        description:
          'Output only. End time of this job, in milliseconds since the epoch. This field will be present whenever a job is in the DONE state.',
        readOnly: true,
      }),
    ),
    extract: Type.Optional(JobStatistics4Schema),
    finalExecutionDurationMs: Type.Optional(
      Type.String({
        description:
          'Output only. The duration in milliseconds of the execution of the final attempt of this job, as BigQuery may internally re-attempt to execute the job.',
        readOnly: true,
      }),
    ),
    load: Type.Optional(JobStatistics3Schema),
    numChildJobs: Type.Optional(
      Type.String({ description: 'Output only. Number of child jobs executed.', readOnly: true }),
    ),
    parentJobId: Type.Optional(
      Type.String({
        description: 'Output only. If this is a child job, specifies the job ID of the parent.',
        readOnly: true,
      }),
    ),
    query: Type.Optional(JobStatistics2Schema),
    quotaDeferments: Type.Optional(
      Type.Array(Type.String(), {
        description: "Output only. Quotas which delayed this job's start time.",
        readOnly: true,
      }),
    ),
    reservationUsage: Type.Optional(
      Type.Array(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({
                description: 'Reservation name or "unreserved" for on-demand resources usage.',
              }),
            ),
            slotMs: Type.Optional(
              Type.String({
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
          deprecated: true,
          readOnly: true,
        },
      ),
    ),
    reservation_id: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the primary reservation assigned to this job. Note that this could be different than reservations reported in the reservation usage field if parent reservations were used to execute this job.',
        readOnly: true,
      }),
    ),
    rowLevelSecurityStatistics: Type.Optional(RowLevelSecurityStatisticsSchema),
    scriptStatistics: Type.Optional(ScriptStatisticsSchema),
    sessionInfo: Type.Optional(SessionInfoSchema),
    startTime: Type.Optional(
      Type.String({
        description:
          'Output only. Start time of this job, in milliseconds since the epoch. This field will be present when the job transitions from the PENDING state to either RUNNING or DONE.',
        readOnly: true,
      }),
    ),
    totalBytesProcessed: Type.Optional(
      Type.String({
        description: 'Output only. Total bytes processed for the job.',
        readOnly: true,
      }),
    ),
    totalSlotMs: Type.Optional(
      Type.String({ description: 'Output only. Slot-milliseconds for the job.', readOnly: true }),
    ),
    transactionInfo: Type.Optional(TransactionInfoSchema),
  },
  { ref: 'JobStatistics', description: 'Statistics for a single job execution.' },
)

export type JobStatistics = Static<typeof JobStatisticsSchema>

export const JobStatusSchema = Type.Object(
  {
    errorResult: Type.Optional(ErrorProtoSchema),
    errors: Type.Optional(
      Type.Array(ErrorProtoSchema, {
        description:
          'Output only. The first errors encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has not completed or was unsuccessful.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          "Output only. Running state of the job. Valid states include 'PENDING', 'RUNNING', and 'DONE'.",
        readOnly: true,
      }),
    ),
  },
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const JobSchema = Type.Object(
  {
    configuration: Type.Optional(JobConfigurationSchema),
    etag: Type.Optional(
      Type.String({ description: 'Output only. A hash of this resource.', readOnly: true }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Output only. Opaque ID field of the job.', readOnly: true }),
    ),
    jobCreationReason: Type.Optional(JobCreationReasonSchema),
    jobReference: Type.Optional(JobReferenceSchema),
    kind: Type.Optional(
      Type.String({
        description: 'Output only. The type of the resource.',
        readOnly: true,
        default: 'bigquery#job',
      }),
    ),
    principal_subject: Type.Optional(
      Type.String({
        description:
          'Output only. [Full-projection-only] String representation of identity of requesting party. Populated for both first- and third-party identities. Only present for APIs that support third-party identities.',
        readOnly: true,
      }),
    ),
    selfLink: Type.Optional(
      Type.String({
        description: 'Output only. A URL that can be used to access the resource again.',
        readOnly: true,
      }),
    ),
    statistics: Type.Optional(JobStatisticsSchema),
    status: Type.Optional(JobStatusSchema),
    user_email: Type.Optional(
      Type.String({
        description: 'Output only. Email address of the user who ran the job.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Job' },
)

export type Job = Static<typeof JobSchema>

export const JobCancelResponseSchema = Type.Object(
  {
    job: Type.Optional(JobSchema),
    kind: Type.Optional(
      Type.String({
        description: 'The resource type of the response.',
        default: 'bigquery#jobCancelResponse',
      }),
    ),
  },
  { ref: 'JobCancelResponse', description: 'Describes format of a jobs cancellation response.' },
)

export type JobCancelResponse = Static<typeof JobCancelResponseSchema>

export const JobListSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'A hash of this page of results.' })),
    jobs: Type.Optional(
      Type.Array(
        Type.Object(
          {
            configuration: Type.Optional(JobConfigurationSchema),
            errorResult: Type.Optional(ErrorProtoSchema),
            id: Type.Optional(Type.String({ description: 'Unique opaque ID of the job.' })),
            jobReference: Type.Optional(JobReferenceSchema),
            kind: Type.Optional(Type.String({ description: 'The resource type.' })),
            principal_subject: Type.Optional(
              Type.String({
                description:
                  '[Full-projection-only] String representation of identity of requesting party. Populated for both first- and third-party identities. Only present for APIs that support third-party identities.',
              }),
            ),
            state: Type.Optional(
              Type.String({
                description:
                  'Running state of the job. When the state is DONE, errorResult can be checked to determine whether the job succeeded or failed.',
              }),
            ),
            statistics: Type.Optional(JobStatisticsSchema),
            status: Type.Optional(JobStatusSchema),
            user_email: Type.Optional(
              Type.String({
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
    kind: Type.Optional(
      Type.String({
        description: 'The resource type of the response.',
        default: 'bigquery#jobList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to request the next page of results.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of skipped locations that were unreachable. For more information about BigQuery locations, see: https://cloud.google.com/bigquery/docs/locations. Example: "europe-west5"',
      }),
    ),
  },
  { ref: 'JobList', description: 'JobList is the response format for a jobs.list call.' },
)

export type JobList = Static<typeof JobListSchema>

export const JsonValueSchema = Type.Any({ ref: 'JsonValue' })

export type JsonValue = Static<typeof JsonValueSchema>

export const JsonObjectSchema = Type.Record(Type.String(), JsonValueSchema, {
  ref: 'JsonObject',
  description: 'Represents a single JSON object.',
})

export type JsonObject = Static<typeof JsonObjectSchema>

export const RemoteModelInfoSchema = Type.Object(
  {
    connection: Type.Optional(
      Type.String({
        description:
          'Output only. Fully qualified name of the user-provided connection object of the remote model. Format: ```"projects/{project_id}/locations/{location_id}/connections/{connection_id}"```',
        readOnly: true,
      }),
    ),
    endpoint: Type.Optional(
      Type.String({ description: 'Output only. The endpoint for remote model.', readOnly: true }),
    ),
    maxBatchingRows: Type.Optional(
      Type.String({
        description:
          'Output only. Max number of rows in each batch sent to the remote service. If unset, the number of rows in each batch is set dynamically.',
        readOnly: true,
      }),
    ),
    remoteModelVersion: Type.Optional(
      Type.String({ description: 'Output only. The model version for LLM.', readOnly: true }),
    ),
    remoteServiceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('REMOTE_SERVICE_TYPE_UNSPECIFIED'),
          Type.Literal('CLOUD_AI_TRANSLATE_V3'),
          Type.Literal('CLOUD_AI_VISION_V1'),
          Type.Literal('CLOUD_AI_NATURAL_LANGUAGE_V1'),
          Type.Literal('CLOUD_AI_SPEECH_TO_TEXT_V2'),
        ],
        { description: 'Output only. The remote service type for remote model.', readOnly: true },
      ),
    ),
    speechRecognizer: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the speech recognizer to use for speech recognition. The expected format is `projects/{project}/locations/{location}/recognizers/{recognizer}`. Customers can specify this field at model creation. If not specified, a default recognizer `projects/{model project}/locations/global/recognizers/_` will be used. See more details at [recognizers](https://cloud.google.com/speech-to-text/v2/docs/reference/rest/v2/projects.locations.recognizers)',
        readOnly: true,
      }),
    ),
  },
  { ref: 'RemoteModelInfo', description: 'Remote Model Info' },
)

export type RemoteModelInfo = Static<typeof RemoteModelInfoSchema>

export const TrainingRunSchema = Type.Object(
  {
    classLevelGlobalExplanations: Type.Optional(
      Type.Array(GlobalExplanationSchema, {
        description:
          'Output only. Global explanation contains the explanation of top features on the class level. Applies to classification models only.',
        readOnly: true,
      }),
    ),
    dataSplitResult: Type.Optional(DataSplitResultSchema),
    evaluationMetrics: Type.Optional(EvaluationMetricsSchema),
    modelLevelGlobalExplanation: Type.Optional(GlobalExplanationSchema),
    results: Type.Optional(
      Type.Array(IterationResultSchema, {
        description: 'Output only. Output of each iteration run, results.size() <= max_iterations.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Output only. The start time of this training run.',
        readOnly: true,
      }),
    ),
    trainingOptions: Type.Optional(TrainingOptionsSchema),
    trainingStartTime: Type.Optional(
      Type.String({
        description:
          'Output only. The start time of this training run, in milliseconds since epoch.',
        deprecated: true,
        readOnly: true,
      }),
    ),
    vertexAiModelId: Type.Optional(
      Type.String({
        description:
          'The model id in the [Vertex AI Model Registry](https://cloud.google.com/vertex-ai/docs/model-registry/introduction) for this training run.',
      }),
    ),
    vertexAiModelVersion: Type.Optional(
      Type.String({
        description:
          'Output only. The model version in the [Vertex AI Model Registry](https://cloud.google.com/vertex-ai/docs/model-registry/introduction) for this training run.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'TrainingRun',
    description: 'Information about a single training query run for the model.',
  },
)

export type TrainingRun = Static<typeof TrainingRunSchema>

export const TransformColumnSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Output only. Name of the column.', readOnly: true }),
    ),
    transformSql: Type.Optional(
      Type.String({
        description: 'Output only. The SQL expression used in the column transform.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(StandardSqlDataTypeSchema),
  },
  { ref: 'TransformColumn', description: 'Information about a single transform column.' },
)

export type TransformColumn = Static<typeof TransformColumnSchema>

export const ModelSchema = Type.Object(
  {
    bestTrialId: Type.Optional(
      Type.String({ description: 'The best trial_id across all training runs.', deprecated: true }),
    ),
    creationTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when this model was created, in millisecs since the epoch.',
        readOnly: true,
      }),
    ),
    defaultTrialId: Type.Optional(
      Type.String({
        description:
          'Output only. The default trial_id to use in TVFs when the trial_id is not passed in. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the best trial ID. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the smallest trial ID among all Pareto optimal trials.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. A user-friendly description of this model.' }),
    ),
    encryptionConfiguration: Type.Optional(EncryptionConfigurationSchema),
    etag: Type.Optional(
      Type.String({ description: 'Output only. A hash of this resource.', readOnly: true }),
    ),
    expirationTime: Type.Optional(
      Type.String({
        description:
          'Optional. The time when this model expires, in milliseconds since the epoch. If not present, the model will persist indefinitely. Expired models will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created models.',
      }),
    ),
    featureColumns: Type.Optional(
      Type.Array(StandardSqlFieldSchema, {
        description:
          'Output only. Input feature columns for the model inference. If the model is trained with TRANSFORM clause, these are the input of the TRANSFORM clause.',
        readOnly: true,
      }),
    ),
    friendlyName: Type.Optional(
      Type.String({ description: 'Optional. A descriptive name for this model.' }),
    ),
    hparamSearchSpaces: Type.Optional(HparamSearchSpacesSchema),
    hparamTrials: Type.Optional(
      Type.Array(HparamTuningTrialSchema, {
        description:
          'Output only. Trials of a [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) model sorted by trial_id.',
        readOnly: true,
      }),
    ),
    labelColumns: Type.Optional(
      Type.Array(StandardSqlFieldSchema, {
        description:
          'Output only. Label columns that were used to train this model. The output of the model will have a "predicted_" prefix to these columns.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The labels associated with this model. You can use these to organize and group your models. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when this model was last modified, in millisecs since the epoch.',
        readOnly: true,
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Output only. The geographic location where the model resides. This value is inherited from the dataset.',
        readOnly: true,
      }),
    ),
    modelReference: Type.Optional(ModelReferenceSchema),
    modelType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODEL_TYPE_UNSPECIFIED'),
          Type.Literal('LINEAR_REGRESSION'),
          Type.Literal('LOGISTIC_REGRESSION'),
          Type.Literal('KMEANS'),
          Type.Literal('MATRIX_FACTORIZATION'),
          Type.Literal('DNN_CLASSIFIER'),
          Type.Literal('TENSORFLOW'),
          Type.Literal('DNN_REGRESSOR'),
          Type.Literal('XGBOOST'),
          Type.Literal('BOOSTED_TREE_REGRESSOR'),
          Type.Literal('BOOSTED_TREE_CLASSIFIER'),
          Type.Literal('ARIMA'),
          Type.Literal('AUTOML_REGRESSOR'),
          Type.Literal('AUTOML_CLASSIFIER'),
          Type.Literal('PCA'),
          Type.Literal('DNN_LINEAR_COMBINED_CLASSIFIER'),
          Type.Literal('DNN_LINEAR_COMBINED_REGRESSOR'),
          Type.Literal('AUTOENCODER'),
          Type.Literal('ARIMA_PLUS'),
          Type.Literal('ARIMA_PLUS_XREG'),
          Type.Literal('RANDOM_FOREST_REGRESSOR'),
          Type.Literal('RANDOM_FOREST_CLASSIFIER'),
          Type.Literal('TENSORFLOW_LITE'),
          Type.Literal('ONNX'),
        ],
        { description: 'Output only. Type of the model resource.', readOnly: true },
      ),
    ),
    optimalTrialIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it only contains the best trial. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it contains all Pareto optimal trials sorted by trial_id.',
        readOnly: true,
      }),
    ),
    remoteModelInfo: Type.Optional(RemoteModelInfoSchema),
    trainingRuns: Type.Optional(
      Type.Array(TrainingRunSchema, {
        description: 'Information for all training runs in increasing order of start_time.',
      }),
    ),
    transformColumns: Type.Optional(
      Type.Array(TransformColumnSchema, {
        description:
          'Output only. This field will be populated if a TRANSFORM clause was used to train a model. TRANSFORM clause (if used) takes feature_columns as input and outputs transform_columns. transform_columns then are used to train the model.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Model' },
)

export type Model = Static<typeof ModelSchema>

export const ListModelsResponseSchema = Type.Object(
  {
    models: Type.Optional(
      Type.Array(ModelSchema, {
        description:
          'Models in the requested dataset. Only the following fields are populated: model_reference, model_type, creation_time, last_modified_time and labels.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to request the next page of results.' }),
    ),
  },
  {
    ref: 'ListModelsResponse',
    description: 'Response format for a single page when listing BigQuery ML models.',
  },
)

export type ListModelsResponse = Static<typeof ListModelsResponseSchema>

export const RemoteFunctionOptionsSchema = Type.Object(
  {
    connection: Type.Optional(
      Type.String({
        description:
          'Fully qualified name of the user-provided connection object which holds the authentication information to send requests to the remote service. Format: ```"projects/{projectId}/locations/{locationId}/connections/{connectionId}"```',
      }),
    ),
    endpoint: Type.Optional(
      Type.String({
        description:
          'Endpoint of the user-provided remote service, e.g. ```https://us-east1-my_gcf_project.cloudfunctions.net/remote_add```',
      }),
    ),
    maxBatchingRows: Type.Optional(
      Type.String({
        description:
          'Max number of rows in each batch sent to the remote service. If absent or if 0, BigQuery dynamically decides the number of rows in a batch.',
      }),
    ),
    userDefinedContext: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'User-defined context as a set of key/value pairs, which will be sent as function invocation context together with batched arguments in the requests to the remote service. The total number of bytes of keys and values must be less than 8KB.',
      }),
    ),
  },
  { ref: 'RemoteFunctionOptions', description: 'Options for a remote user-defined function.' },
)

export type RemoteFunctionOptions = Static<typeof RemoteFunctionOptionsSchema>

export const StandardSqlTableTypeSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(StandardSqlFieldSchema, { description: 'The columns in this table type' }),
    ),
  },
  { ref: 'StandardSqlTableType', description: 'A table type' },
)

export type StandardSqlTableType = Static<typeof StandardSqlTableTypeSchema>

export const SparkOptionsSchema = Type.Object(
  {
    archiveUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Archive files to be extracted into the working directory of each executor. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
      }),
    ),
    connection: Type.Optional(
      Type.String({
        description:
          'Fully qualified name of the user-provided Spark connection object. Format: ```"projects/{project_id}/locations/{location_id}/connections/{connection_id}"```',
      }),
    ),
    containerImage: Type.Optional(
      Type.String({ description: 'Custom container image for the runtime environment.' }),
    ),
    fileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Files to be placed in the working directory of each executor. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
      }),
    ),
    jarUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'JARs to include on the driver and executor CLASSPATH. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
      }),
    ),
    mainClass: Type.Optional(
      Type.String({
        description:
          'The fully qualified name of a class in jar_uris, for example, com.example.wordcount. Exactly one of main_class and main_jar_uri field should be set for Java/Scala language type.',
      }),
    ),
    mainFileUri: Type.Optional(
      Type.String({
        description:
          'The main file/jar URI of the Spark application. Exactly one of the definition_body field and the main_file_uri field must be set for Python. Exactly one of main_class and main_file_uri field should be set for Java/Scala language type.',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Configuration properties as a set of key/value pairs, which will be passed on to the Spark application. For more information, see [Apache Spark](https://spark.apache.org/docs/latest/index.html) and the [procedure option list](https://cloud.google.com/bigquery/docs/reference/standard-sql/data-definition-language#procedure_option_list).',
      }),
    ),
    pyFileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Python files to be placed on the PYTHONPATH for PySpark application. Supported file types: `.py`, `.egg`, and `.zip`. For more information about Apache Spark, see [Apache Spark](https://spark.apache.org/docs/latest/index.html).',
      }),
    ),
    runtimeVersion: Type.Optional(
      Type.String({
        description: 'Runtime version. If not specified, the default runtime version is used.',
      }),
    ),
  },
  { ref: 'SparkOptions', description: 'Options for a user-defined Spark routine.' },
)

export type SparkOptions = Static<typeof SparkOptionsSchema>

export const RoutineSchema = Type.Object(
  {
    arguments: Type.Optional(Type.Array(ArgumentSchema, { description: 'Optional.' })),
    creationTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when this routine was created, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    dataGovernanceType: Type.Optional(
      Type.Union([Type.Literal('DATA_GOVERNANCE_TYPE_UNSPECIFIED'), Type.Literal('DATA_MASKING')], {
        description:
          'Optional. If set to `DATA_MASKING`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask).',
      }),
    ),
    definitionBody: Type.Optional(
      Type.String({
        description:
          'Required. The body of the routine. For functions, this is the expression in the AS clause. If language=SQL, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: `CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "\\n", y))` The definition_body is `concat(x, "\\n", y)` (\\n is not replaced with linebreak). If language=JAVASCRIPT, it is the evaluated string in the AS clause. For example, for the function created with the following statement: `CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS \'return "\\n";\\n\'` The definition_body is `return "\\n";\\n` Note that both \\n are replaced with linebreaks.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. The description of the routine, if defined.' }),
    ),
    determinismLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('DETERMINISM_LEVEL_UNSPECIFIED'),
          Type.Literal('DETERMINISTIC'),
          Type.Literal('NOT_DETERMINISTIC'),
        ],
        { description: 'Optional. The determinism level of the JavaScript UDF, if defined.' },
      ),
    ),
    etag: Type.Optional(
      Type.String({ description: 'Output only. A hash of this resource.', readOnly: true }),
    ),
    importedLibraries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.',
      }),
    ),
    language: Type.Optional(
      Type.Union(
        [
          Type.Literal('LANGUAGE_UNSPECIFIED'),
          Type.Literal('SQL'),
          Type.Literal('JAVASCRIPT'),
          Type.Literal('PYTHON'),
          Type.Literal('JAVA'),
          Type.Literal('SCALA'),
        ],
        {
          description:
            'Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise.',
        },
      ),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when this routine was last modified, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    remoteFunctionOptions: Type.Optional(RemoteFunctionOptionsSchema),
    returnTableType: Type.Optional(StandardSqlTableTypeSchema),
    returnType: Type.Optional(StandardSqlDataTypeSchema),
    routineReference: Type.Optional(RoutineReferenceSchema),
    routineType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROUTINE_TYPE_UNSPECIFIED'),
          Type.Literal('SCALAR_FUNCTION'),
          Type.Literal('PROCEDURE'),
          Type.Literal('TABLE_VALUED_FUNCTION'),
          Type.Literal('AGGREGATE_FUNCTION'),
        ],
        { description: 'Required. The type of routine.' },
      ),
    ),
    securityMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECURITY_MODE_UNSPECIFIED'),
          Type.Literal('DEFINER'),
          Type.Literal('INVOKER'),
        ],
        {
          description:
            "Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration.",
        },
      ),
    ),
    sparkOptions: Type.Optional(SparkOptionsSchema),
    strictMode: Type.Optional(
      Type.Boolean({
        description:
          "Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If `strictMode` is set to `TRUE`, the procedure body is further checked for errors such as non-existent tables or columns. The `CREATE PROCEDURE` statement fails if the body fails any of these checks. If `strictMode` is set to `FALSE`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify `strictMode=FALSE` to avoid non-existent procedure errors during validation. Default value is `TRUE`.",
      }),
    ),
  },
  { ref: 'Routine', description: 'A user-defined function or a stored procedure.' },
)

export type Routine = Static<typeof RoutineSchema>

export const ListRoutinesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to request the next page of results.' }),
    ),
    routines: Type.Optional(
      Type.Array(RoutineSchema, {
        description:
          'Routines in the requested dataset. Unless read_mask is set in the request, only the following fields are populated: etag, project_id, dataset_id, routine_id, routine_type, creation_time, last_modified_time, language, and remote_function_options.',
      }),
    ),
  },
  {
    ref: 'ListRoutinesResponse',
    description: 'Describes the format of a single result page when listing routines.',
  },
)

export type ListRoutinesResponse = Static<typeof ListRoutinesResponseSchema>

export const RowAccessPolicySchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when this row access policy was created, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    etag: Type.Optional(
      Type.String({ description: 'Output only. A hash of this resource.', readOnly: true }),
    ),
    filterPredicate: Type.Optional(
      Type.String({
        description:
          'Required. A SQL boolean expression that represents the rows defined by this row access policy, similar to the boolean expression in a WHERE clause of a SELECT query on a table. References to other tables, routines, and temporary functions are not supported. Examples: region="EU" date_field = CAST(\'2019-9-27\' as DATE) nullable_field is not NULL numeric_field BETWEEN 1.0 AND 5.0',
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when this row access policy was last modified, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    rowAccessPolicyReference: Type.Optional(RowAccessPolicyReferenceSchema),
  },
  {
    ref: 'RowAccessPolicy',
    description:
      'Represents access on a subset of rows on the specified table, defined by its filter predicate. Access to the subset of rows is controlled by its IAM policy.',
  },
)

export type RowAccessPolicy = Static<typeof RowAccessPolicySchema>

export const ListRowAccessPoliciesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to request the next page of results.' }),
    ),
    rowAccessPolicies: Type.Optional(
      Type.Array(RowAccessPolicySchema, {
        description: 'Row access policies on the requested table.',
      }),
    ),
  },
  {
    ref: 'ListRowAccessPoliciesResponse',
    description: 'Response message for the ListRowAccessPolicies method.',
  },
)

export type ListRowAccessPoliciesResponse = Static<typeof ListRowAccessPoliciesResponseSchema>

export const LocationMetadataSchema = Type.Object(
  {
    legacyLocationId: Type.Optional(
      Type.String({
        description:
          'The legacy BigQuery location ID, e.g. “EU” for the “europe” location. This is for any API consumers that need the legacy “US” and “EU” locations.',
      }),
    ),
  },
  {
    ref: 'LocationMetadata',
    description:
      'BigQuery-specific metadata about a location. This will be set on google.cloud.location.Location.metadata in Cloud Location API responses.',
  },
)

export type LocationMetadata = Static<typeof LocationMetadataSchema>

export const MaterializedViewDefinitionSchema = Type.Object(
  {
    allowNonIncrementalDefinition: Type.Optional(
      Type.Boolean({
        description:
          'Optional. This option declares authors intention to construct a materialized view that will not be refreshed incrementally.',
      }),
    ),
    enableRefresh: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Enable automatic refresh of the materialized view when the base table is updated. The default value is "true".',
      }),
    ),
    lastRefreshTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when this materialized view was last refreshed, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    maxStaleness: Type.Optional(
      Type.String({
        description:
          '[Optional] Max staleness of data that could be returned when materizlized view is queried (formatted as Google SQL Interval type).',
      }),
    ),
    query: Type.Optional(
      Type.String({ description: 'Required. A query whose results are persisted.' }),
    ),
    refreshIntervalMs: Type.Optional(
      Type.String({
        description:
          'Optional. The maximum frequency at which this materialized view will be refreshed. The default value is "1800000" (30 minutes).',
      }),
    ),
  },
  {
    ref: 'MaterializedViewDefinition',
    description: 'Definition and configuration of a materialized view.',
  },
)

export type MaterializedViewDefinition = Static<typeof MaterializedViewDefinitionSchema>

export const MaterializedViewStatusSchema = Type.Object(
  {
    lastRefreshStatus: Type.Optional(ErrorProtoSchema),
    refreshWatermark: Type.Optional(
      Type.String({
        description:
          "Output only. Refresh watermark of materialized view. The base tables' data were collected into the materialized view cache until this time.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'MaterializedViewStatus',
    description:
      'Status of a materialized view. The last refresh timestamp status is omitted here, but is present in the MaterializedViewDefinition message.',
  },
)

export type MaterializedViewStatus = Static<typeof MaterializedViewStatusSchema>

export const ModelDefinitionSchema = Type.Object(
  {
    modelOptions: Type.Optional(
      Type.Object(
        {
          labels: Type.Optional(Type.Array(Type.String())),
          lossType: Type.Optional(Type.String()),
          modelType: Type.Optional(Type.String()),
        },
        { description: 'Deprecated.' },
      ),
    ),
    trainingRuns: Type.Optional(Type.Array(BqmlTrainingRunSchema, { description: 'Deprecated.' })),
  },
  { ref: 'ModelDefinition' },
)

export type ModelDefinition = Static<typeof ModelDefinitionSchema>

export const PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const PrivacyPolicySchema = Type.Object(
  { aggregationThresholdPolicy: Type.Optional(AggregationThresholdPolicySchema) },
  {
    ref: 'PrivacyPolicy',
    description:
      'Represents privacy policy that contains the privacy requirements specified by the data owner. Currently, this is only supported on views.',
  },
)

export type PrivacyPolicy = Static<typeof PrivacyPolicySchema>

export const ProjectReferenceSchema = Type.Object(
  {
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. ID of the project. Can be either the numeric ID or the assigned ID of the project.',
      }),
    ),
  },
  { ref: 'ProjectReference', description: 'A unique reference to a project.' },
)

export type ProjectReference = Static<typeof ProjectReferenceSchema>

export const ProjectListSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'A hash of the page of results.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The resource type of the response.',
        default: 'bigquery#projectList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Use this token to request the next page of results.' }),
    ),
    projects: Type.Optional(
      Type.Array(
        Type.Object(
          {
            friendlyName: Type.Optional(
              Type.String({
                description:
                  'A descriptive name for this project. A wrapper is used here because friendlyName can be set to the empty string.',
              }),
            ),
            id: Type.Optional(Type.String({ description: 'An opaque ID of this project.' })),
            kind: Type.Optional(Type.String({ description: 'The resource type.' })),
            numericId: Type.Optional(
              Type.String({ description: 'The numeric ID of this project.' }),
            ),
            projectReference: Type.Optional(ProjectReferenceSchema),
          },
          { description: 'Information about a single project.' },
        ),
        { description: 'Projects to which the user has at least READ access.' },
      ),
    ),
    totalItems: Type.Optional(
      Type.Integer({
        description:
          'The total number of projects in the page. A wrapper is used here because the field should still be in the response when the value is 0.',
      }),
    ),
  },
  { ref: 'ProjectList', description: 'Response object of ListProjects' },
)

export type ProjectList = Static<typeof ProjectListSchema>

export const QueryRequestSchema = Type.Object(
  {
    connectionProperties: Type.Optional(
      Type.Array(ConnectionPropertySchema, {
        description: 'Optional. Connection properties which can modify the query behavior.',
      }),
    ),
    continuous: Type.Optional(
      Type.Boolean({
        description:
          '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
      }),
    ),
    createSession: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If true, creates a new session using a randomly generated session_id. If false, runs query with an existing session_id passed in ConnectionProperty, otherwise runs query in non-session mode. The session location will be set to QueryRequest.location if it is present, otherwise it's set to the default location based on existing routing logic.",
      }),
    ),
    defaultDataset: Type.Optional(DatasetReferenceSchema),
    dryRun: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If set to true, BigQuery doesn't run the job. Instead, if the query is valid, BigQuery returns statistics about the job such as how many bytes would be processed. If the query is invalid, an error returns. The default value is false.",
      }),
    ),
    formatOptions: Type.Optional(DataFormatOptionsSchema),
    jobCreationMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('JOB_CREATION_MODE_UNSPECIFIED'),
          Type.Literal('JOB_CREATION_REQUIRED'),
          Type.Literal('JOB_CREATION_OPTIONAL'),
        ],
        {
          description:
            'Optional. If not set, jobs are always required. If set, the query request will follow the behavior described JobCreationMode. This feature is not yet available. Jobs will always be created.',
        },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The resource type of the request.',
        default: 'bigquery#queryRequest',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels associated with this query. Labels can be used to organize and group query jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label keys must start with a letter and each label in the list must have a different key.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'The geographic location where the job should run. See details at https://cloud.google.com/bigquery/docs/locations#specifying_your_location.',
      }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum number of rows of data to return per page of results. Setting this flag to a small value such as 1000 and then paging through results might improve reliability when the query result set is large. In addition to this limit, responses are also limited to 10 MB. By default, there is no maximum row count, and only the byte limit applies.',
      }),
    ),
    maximumBytesBilled: Type.Optional(
      Type.String({
        description:
          'Optional. Limits the bytes billed for this query. Queries with bytes billed above this limit will fail (without incurring a charge). If unspecified, the project default is used.',
      }),
    ),
    parameterMode: Type.Optional(
      Type.String({
        description:
          'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
      }),
    ),
    preserveNulls: Type.Optional(
      Type.Boolean({ description: 'This property is deprecated.', deprecated: true }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'Required. A query string to execute, using Google Standard SQL or legacy SQL syntax. Example: "SELECT COUNT(f1) FROM myProjectId.myDatasetId.myTableId".',
      }),
    ),
    queryParameters: Type.Optional(
      Type.Array(QueryParameterSchema, { description: 'Query parameters for GoogleSQL queries.' }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          "Optional. A unique user provided identifier to ensure idempotent behavior for queries. Note that this is different from the job_id. It has the following properties: 1. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended. 2. Read only queries can ignore this token since they are nullipotent by definition. 3. For the purposes of idempotency ensured by the request_id, a request is considered duplicate of another only if they have the same request_id and are actually duplicates. When determining whether a request is a duplicate of another request, all parameters in the request that may affect the result are considered. For example, query, connection_properties, query_parameters, use_legacy_sql are parameters that affect the result and are considered when determining whether a request is a duplicate, but properties like timeout_ms don't affect the result and are thus not considered. Dry run query requests are never considered duplicate of another request. 4. When a duplicate mutating query request is detected, it returns: a. the results of the mutation if it completes successfully within the timeout. b. the running operation if it is still in progress at the end of the timeout. 5. Its lifetime is limited to 15 minutes. In other words, if two requests are sent with the same request_id, but more than 15 minutes apart, idempotency is not guaranteed.",
      }),
    ),
    timeoutMs: Type.Optional(
      Type.Integer({
        description:
          'Optional. Optional: Specifies the maximum amount of time, in milliseconds, that the client is willing to wait for the query to complete. By default, this limit is 10 seconds (10,000 milliseconds). If the query is complete, the jobComplete field in the response is true. If the query has not yet completed, jobComplete is false. You can request a longer timeout period in the timeoutMs field. However, the call is not guaranteed to wait for the specified timeout; it typically returns after around 200 seconds (200,000 milliseconds), even if the query is not complete. If jobComplete is false, you can continue to wait for the query to complete by calling the getQueryResults method until the jobComplete field in the getQueryResults response is true.',
      }),
    ),
    useLegacySql: Type.Optional(
      Type.Boolean({
        description:
          "Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
        default: true,
      }),
    ),
    useQueryCache: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. The default value is true.',
        default: true,
      }),
    ),
  },
  { ref: 'QueryRequest', description: 'Describes the format of the jobs.query request.' },
)

export type QueryRequest = Static<typeof QueryRequestSchema>

export const QueryResponseSchema = Type.Object(
  {
    cacheHit: Type.Optional(
      Type.Boolean({ description: 'Whether the query result was fetched from the query cache.' }),
    ),
    dmlStats: Type.Optional(DmlStatisticsSchema),
    errors: Type.Optional(
      Type.Array(ErrorProtoSchema, {
        description:
          'Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).',
        readOnly: true,
      }),
    ),
    jobComplete: Type.Optional(
      Type.Boolean({
        description:
          'Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.',
      }),
    ),
    jobCreationReason: Type.Optional(JobCreationReasonSchema),
    jobReference: Type.Optional(JobReferenceSchema),
    kind: Type.Optional(
      Type.String({ description: 'The resource type.', default: 'bigquery#queryResponse' }),
    ),
    numDmlAffectedRows: Type.Optional(
      Type.String({
        description:
          'Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.',
        readOnly: true,
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'A token used for paging results. A non-empty token indicates that additional results are available. To see additional results, query the [`jobs.getQueryResults`](https://cloud.google.com/bigquery/docs/reference/rest/v2/jobs/getQueryResults) method. For more information, see [Paging through table data](https://cloud.google.com/bigquery/docs/paging-results).',
      }),
    ),
    queryId: Type.Optional(
      Type.String({
        description:
          'Query ID for the completed query. This ID will be auto-generated. This field is not yet available and it is currently not guaranteed to be populated.',
      }),
    ),
    rows: Type.Optional(
      Type.Array(TableRowSchema, {
        description:
          'An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above.',
      }),
    ),
    schema: Type.Optional(TableSchemaSchema),
    sessionInfo: Type.Optional(SessionInfoSchema),
    totalBytesProcessed: Type.Optional(
      Type.String({
        description:
          'The total number of bytes processed for this query. If this query was a dry run, this is the number of bytes that would be processed if the query were run.',
      }),
    ),
    totalRows: Type.Optional(
      Type.String({
        description:
          'The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results.',
      }),
    ),
  },
  { ref: 'QueryResponse' },
)

export type QueryResponse = Static<typeof QueryResponseSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const SnapshotDefinitionSchema = Type.Object(
  {
    baseTableReference: Type.Optional(TableReferenceSchema),
    snapshotTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Required. The time at which the base table was snapshot. This value is reported in the JSON response using RFC3339 format.',
      }),
    ),
  },
  {
    ref: 'SnapshotDefinition',
    description: 'Information about base table and snapshot time of the snapshot.',
  },
)

export type SnapshotDefinition = Static<typeof SnapshotDefinitionSchema>

export const StreamingbufferSchema = Type.Object(
  {
    estimatedBytes: Type.Optional(
      Type.String({
        description:
          'Output only. A lower-bound estimate of the number of bytes currently in the streaming buffer.',
        readOnly: true,
      }),
    ),
    estimatedRows: Type.Optional(
      Type.String({
        description:
          'Output only. A lower-bound estimate of the number of rows currently in the streaming buffer.',
        readOnly: true,
      }),
    ),
    oldestEntryTime: Type.Optional(
      Type.String({
        description:
          'Output only. Contains the timestamp of the oldest entry in the streaming buffer, in milliseconds since the epoch, if the streaming buffer is available.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Streamingbuffer' },
)

export type Streamingbuffer = Static<typeof StreamingbufferSchema>

export const TableConstraintsSchema = Type.Object(
  {
    foreignKeys: Type.Optional(
      Type.Array(
        Type.Object(
          {
            columnReferences: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    referencedColumn: Type.Optional(
                      Type.String({
                        description:
                          'Required. The column in the primary key that are referenced by the referencing_column.',
                      }),
                    ),
                    referencingColumn: Type.Optional(
                      Type.String({
                        description: 'Required. The column that composes the foreign key.',
                      }),
                    ),
                  },
                  { description: 'The pair of the foreign key column and primary key column.' },
                ),
                { description: 'Required. The columns that compose the foreign key.' },
              ),
            ),
            name: Type.Optional(
              Type.String({
                description: 'Optional. Set only if the foreign key constraint is named.',
              }),
            ),
            referencedTable: Type.Optional(
              Type.Object({
                datasetId: Type.Optional(Type.String()),
                projectId: Type.Optional(Type.String()),
                tableId: Type.Optional(Type.String()),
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
    primaryKey: Type.Optional(
      Type.Object(
        {
          columns: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Required. The columns that are composed of the primary key constraint.',
            }),
          ),
        },
        { description: "Represents the primary key constraint on a table's columns." },
      ),
    ),
  },
  {
    ref: 'TableConstraints',
    description: 'The TableConstraints defines the primary key and foreign key.',
  },
)

export type TableConstraints = Static<typeof TableConstraintsSchema>

export const TableReplicationInfoSchema = Type.Object(
  {
    replicatedSourceLastRefreshTime: Type.Optional(
      Type.String({
        description:
          'Optional. Output only. If source is a materialized view, this field signifies the last refresh time of the source.',
        readOnly: true,
      }),
    ),
    replicationError: Type.Optional(ErrorProtoSchema),
    replicationIntervalMs: Type.Optional(
      Type.String({
        description:
          'Required. Specifies the interval at which the source table is polled for updates.',
      }),
    ),
    replicationStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('REPLICATION_STATUS_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('SOURCE_DELETED'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('UNSUPPORTED_CONFIGURATION'),
        ],
        {
          description: 'Optional. Output only. Replication status of configured replication.',
          readOnly: true,
        },
      ),
    ),
    sourceTable: Type.Optional(TableReferenceSchema),
  },
  {
    ref: 'TableReplicationInfo',
    description:
      'Replication info of a table created using `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
  },
)

export type TableReplicationInfo = Static<typeof TableReplicationInfoSchema>

export const ViewDefinitionSchema = Type.Object(
  {
    privacyPolicy: Type.Optional(PrivacyPolicySchema),
    query: Type.Optional(
      Type.String({
        description: 'Required. A query that BigQuery executes when the view is referenced.',
      }),
    ),
    useExplicitColumnNames: Type.Optional(
      Type.Boolean({
        description:
          "True if the column names are explicitly specified. For example by using the 'CREATE VIEW v(c1, c2) AS ...' syntax. Can only be set for GoogleSQL views.",
      }),
    ),
    useLegacySql: Type.Optional(
      Type.Boolean({
        description:
          "Specifies whether to use BigQuery's legacy SQL for this view. The default value is true. If set to false, the view will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ Queries and views that reference this view must use the same flag value. A wrapper is used here because the default value is True.",
      }),
    ),
    userDefinedFunctionResources: Type.Optional(
      Type.Array(UserDefinedFunctionResourceSchema, {
        description: 'Describes user-defined function resources used in the query.',
      }),
    ),
  },
  { ref: 'ViewDefinition', description: 'Describes the definition of a logical view.' },
)

export type ViewDefinition = Static<typeof ViewDefinitionSchema>

export const TableSchema = Type.Object(
  {
    biglakeConfiguration: Type.Optional(BigLakeConfigurationSchema),
    cloneDefinition: Type.Optional(CloneDefinitionSchema),
    clustering: Type.Optional(ClusteringSchema),
    creationTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when this table was created, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    defaultCollation: Type.Optional(
      Type.String({
        description:
          "Optional. Defines the default collation specification of new STRING fields in the table. During table creation or update, if a STRING field is added to this table without explicit collation specified, then the table inherits the table default collation. A change to this field affects only fields added afterwards, and does not alter the existing fields. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
      }),
    ),
    defaultRoundingMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROUNDING_MODE_UNSPECIFIED'),
          Type.Literal('ROUND_HALF_AWAY_FROM_ZERO'),
          Type.Literal('ROUND_HALF_EVEN'),
        ],
        {
          description:
            "Optional. Defines the default rounding mode specification of new decimal fields (NUMERIC OR BIGNUMERIC) in the table. During table creation or update, if a decimal field is added to this table without an explicit rounding mode specified, then the field inherits the table default rounding mode. Changing this field doesn't affect existing fields.",
        },
      ),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. A user-friendly description of this table.' }),
    ),
    encryptionConfiguration: Type.Optional(EncryptionConfigurationSchema),
    etag: Type.Optional(
      Type.String({ description: 'Output only. A hash of this resource.', readOnly: true }),
    ),
    expirationTime: Type.Optional(
      Type.String({
        description:
          'Optional. The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created tables.',
      }),
    ),
    externalDataConfiguration: Type.Optional(ExternalDataConfigurationSchema),
    friendlyName: Type.Optional(
      Type.String({ description: 'Optional. A descriptive name for this table.' }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Output only. An opaque ID uniquely identifying the table.',
        readOnly: true,
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The type of resource ID.', default: 'bigquery#table' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The labels associated with this table. You can use these to organize and group your tables. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when this table was last modified, in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Output only. The geographic location where the table resides. This value is inherited from the dataset.',
        readOnly: true,
      }),
    ),
    materializedView: Type.Optional(MaterializedViewDefinitionSchema),
    materializedViewStatus: Type.Optional(MaterializedViewStatusSchema),
    maxStaleness: Type.Optional(
      Type.String({
        description:
          'Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.',
      }),
    ),
    model: Type.Optional(ModelDefinitionSchema),
    numActiveLogicalBytes: Type.Optional(
      Type.String({
        description: 'Output only. Number of logical bytes that are less than 90 days old.',
        readOnly: true,
      }),
    ),
    numActivePhysicalBytes: Type.Optional(
      Type.String({
        description:
          'Output only. Number of physical bytes less than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        readOnly: true,
      }),
    ),
    numBytes: Type.Optional(
      Type.String({
        description:
          'Output only. The size of this table in logical bytes, excluding any data in the streaming buffer.',
        readOnly: true,
      }),
    ),
    numLongTermBytes: Type.Optional(
      Type.String({
        description:
          'Output only. The number of logical bytes in the table that are considered "long-term storage".',
        readOnly: true,
      }),
    ),
    numLongTermLogicalBytes: Type.Optional(
      Type.String({
        description: 'Output only. Number of logical bytes that are more than 90 days old.',
        readOnly: true,
      }),
    ),
    numLongTermPhysicalBytes: Type.Optional(
      Type.String({
        description:
          'Output only. Number of physical bytes more than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        readOnly: true,
      }),
    ),
    numPartitions: Type.Optional(
      Type.String({
        description:
          'Output only. The number of partitions present in the table or materialized view. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        readOnly: true,
      }),
    ),
    numPhysicalBytes: Type.Optional(
      Type.String({
        description:
          'Output only. The physical size of this table in bytes. This includes storage used for time travel.',
        readOnly: true,
      }),
    ),
    numRows: Type.Optional(
      Type.String({
        description:
          'Output only. The number of rows of data in this table, excluding any data in the streaming buffer.',
        readOnly: true,
      }),
    ),
    numTimeTravelPhysicalBytes: Type.Optional(
      Type.String({
        description:
          'Output only. Number of physical bytes used by time travel storage (deleted or changed data). This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        readOnly: true,
      }),
    ),
    numTotalLogicalBytes: Type.Optional(
      Type.String({
        description:
          'Output only. Total number of logical bytes in the table or materialized view.',
        readOnly: true,
      }),
    ),
    numTotalPhysicalBytes: Type.Optional(
      Type.String({
        description:
          'Output only. The physical size of this table in bytes. This also includes storage used for time travel. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        readOnly: true,
      }),
    ),
    rangePartitioning: Type.Optional(RangePartitioningSchema),
    replicas: Type.Optional(
      Type.Array(TableReferenceSchema, {
        description:
          'Optional. Output only. Table references of all replicas currently active on the table.',
        readOnly: true,
      }),
    ),
    requirePartitionFilter: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified.',
        default: false,
      }),
    ),
    resourceTags: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          '[Optional] The tags associated with this table. Tag keys are globally unique. See additional information on [tags](https://cloud.google.com/iam/docs/tags-access-control#definitions). An object containing a list of "key": value pairs. The key is the namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is parent id. The value is the friendly short name of the tag value, e.g. "production".',
      }),
    ),
    schema: Type.Optional(TableSchemaSchema),
    selfLink: Type.Optional(
      Type.String({
        description: 'Output only. A URL that can be used to access this resource again.',
        readOnly: true,
      }),
    ),
    snapshotDefinition: Type.Optional(SnapshotDefinitionSchema),
    streamingBuffer: Type.Optional(StreamingbufferSchema),
    tableConstraints: Type.Optional(TableConstraintsSchema),
    tableReference: Type.Optional(TableReferenceSchema),
    tableReplicationInfo: Type.Optional(TableReplicationInfoSchema),
    timePartitioning: Type.Optional(TimePartitioningSchema),
    type: Type.Optional(
      Type.String({
        description:
          'Output only. Describes the table type. The following values are supported: * `TABLE`: A normal BigQuery table. * `VIEW`: A virtual table defined by a SQL query. * `EXTERNAL`: A table that references data stored in an external storage system, such as Google Cloud Storage. * `MATERIALIZED_VIEW`: A precomputed view defined by a SQL query. * `SNAPSHOT`: An immutable BigQuery table that preserves the contents of a base table at a particular time. See additional information on [table snapshots](/bigquery/docs/table-snapshots-intro). The default value is `TABLE`.',
        readOnly: true,
      }),
    ),
    view: Type.Optional(ViewDefinitionSchema),
  },
  { ref: 'Table' },
)

export type Table = Static<typeof TableSchema>

export const TableDataInsertAllRequestSchema = Type.Object(
  {
    ignoreUnknownValues: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Accept rows that contain values that do not match the schema. The unknown values are ignored. Default is false, which treats unknown values as errors.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Optional. The resource type of the response. The value is not checked at the backend. Historically, it has been set to "bigquery#tableDataInsertAllRequest" but you are not required to set it.',
        default: 'bigquery#tableDataInsertAllRequest',
      }),
    ),
    rows: Type.Optional(
      Type.Array(
        Type.Object(
          {
            insertId: Type.Optional(
              Type.String({
                description:
                  'Insertion ID for best-effort deduplication. This feature is not recommended, and users seeking stronger insertion semantics are encouraged to use other mechanisms such as the BigQuery Write API.',
              }),
            ),
            json: Type.Optional(JsonObjectSchema),
          },
          { description: 'Data for a single insertion row.' },
        ),
      ),
    ),
    skipInvalidRows: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Insert all valid rows of a request, even if invalid rows exist. The default value is false, which causes the entire request to fail if any invalid rows exist.',
      }),
    ),
    templateSuffix: Type.Optional(
      Type.String({
        description:
          'Optional. If specified, treats the destination table as a base template, and inserts the rows into an instance table named "{destination}{templateSuffix}". BigQuery will manage creation of the instance table, using the schema of the base template table. See https://cloud.google.com/bigquery/streaming-data-into-bigquery#template-tables for considerations when working with templates tables.',
      }),
    ),
    traceId: Type.Optional(
      Type.String({
        description:
          'Optional. Unique request trace id. Used for debugging purposes only. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended.',
      }),
    ),
  },
  {
    ref: 'TableDataInsertAllRequest',
    description: 'Request for sending a single streaming insert.',
  },
)

export type TableDataInsertAllRequest = Static<typeof TableDataInsertAllRequestSchema>

export const TableDataInsertAllResponseSchema = Type.Object(
  {
    insertErrors: Type.Optional(
      Type.Array(
        Type.Object(
          {
            errors: Type.Optional(
              Type.Array(ErrorProtoSchema, {
                description: 'Error information for the row indicated by the index property.',
              }),
            ),
            index: Type.Optional(
              Type.Integer({ description: 'The index of the row that error applies to.' }),
            ),
          },
          { description: "Error details about a single row's insertion." },
        ),
        { description: 'Describes specific errors encountered while processing the request.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Returns "bigquery#tableDataInsertAllResponse".',
        default: 'bigquery#tableDataInsertAllResponse',
      }),
    ),
  },
  {
    ref: 'TableDataInsertAllResponse',
    description: 'Describes the format of a streaming insert response.',
  },
)

export type TableDataInsertAllResponse = Static<typeof TableDataInsertAllResponseSchema>

export const TableDataListSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'A hash of this page of results.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The resource type of the response.',
        default: 'bigquery#tableDataList',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'A token used for paging results. Providing this token instead of the startIndex parameter can help you retrieve stable results when an underlying table is changing.',
      }),
    ),
    rows: Type.Optional(Type.Array(TableRowSchema, { description: 'Rows of results.' })),
    totalRows: Type.Optional(
      Type.String({
        description:
          'Total rows of the entire table. In order to show default value 0 we have to present it as string.',
      }),
    ),
  },
  { ref: 'TableDataList' },
)

export type TableDataList = Static<typeof TableDataListSchema>

export const TableListSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'A hash of this page of results.' })),
    kind: Type.Optional(
      Type.String({ description: 'The type of list.', default: 'bigquery#tableList' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to request the next page of results.' }),
    ),
    tables: Type.Optional(
      Type.Array(
        Type.Object({
          clustering: Type.Optional(ClusteringSchema),
          creationTime: Type.Optional(
            Type.String({
              description:
                'Output only. The time when this table was created, in milliseconds since the epoch.',
              readOnly: true,
            }),
          ),
          expirationTime: Type.Optional(
            Type.String({
              description:
                'The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed.',
            }),
          ),
          friendlyName: Type.Optional(
            Type.String({ description: 'The user-friendly name for this table.' }),
          ),
          id: Type.Optional(Type.String({ description: 'An opaque ID of the table.' })),
          kind: Type.Optional(Type.String({ description: 'The resource type.' })),
          labels: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'The labels associated with this table. You can use these to organize and group your tables.',
            }),
          ),
          rangePartitioning: Type.Optional(RangePartitioningSchema),
          requirePartitionFilter: Type.Optional(
            Type.Boolean({
              description:
                'Optional. If set to true, queries including this table must specify a partition filter. This filter is used for partition elimination.',
              default: false,
            }),
          ),
          tableReference: Type.Optional(TableReferenceSchema),
          timePartitioning: Type.Optional(TimePartitioningSchema),
          type: Type.Optional(Type.String({ description: 'The type of table.' })),
          view: Type.Optional(
            Type.Object(
              {
                privacyPolicy: Type.Optional(PrivacyPolicySchema),
                useLegacySql: Type.Optional(
                  Type.Boolean({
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
    totalItems: Type.Optional(
      Type.Integer({ description: 'The total number of tables in the dataset.' }),
    ),
  },
  {
    ref: 'TableList',
    description: 'Partial projection of the metadata for a given table in a list response.',
  },
)

export type TableList = Static<typeof TableListSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const UndeleteDatasetRequestSchema = Type.Object(
  {
    deletionTime: Type.Optional(
      Type.String({
        description:
          'Optional. The exact time when the dataset was deleted. If not specified, it will undelete the most recently deleted version.',
      }),
    ),
  },
  { ref: 'UndeleteDatasetRequest', description: 'Request format for undeleting a dataset.' },
)

export type UndeleteDatasetRequest = Static<typeof UndeleteDatasetRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
