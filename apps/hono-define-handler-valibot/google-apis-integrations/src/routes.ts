import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CrmlogErrorCodeSchema = v.pipe(
  v.partial(
    v.object({
      commonErrorCode: v.picklist([
        'COMMON_ERROR_CODE_UNSPECIFIED',
        'INVALID_CREDENTIALS',
        'REQUIRED_FIELDS_MISSING',
        'INVALID_FIELDS',
        'BACKEND',
        'GENERAL',
        'INTERNAL',
        'IO_ERROR',
        'NOT_FOUND',
        'EVENT_BUS',
        'ALREADY_EXISTS',
        'CONCORD',
        'CONVERSION',
        'FLUME',
        'PERMISSION',
        'SALES_FORCE',
        'SPANNER',
        'UNIMPLEMENTED',
        'RELTIO',
        'WORKFLOW_NOT_FOUND',
        'QUOTA_THROTTLED',
        'QUOTA_ENQUEUED',
        'INVALID_QUOTA_CONFIGURATION',
        'TASK_NOT_FOUND',
        'EXECUTION_TIMEOUT',
        'INVALID_EVENT_EXECUTION_STATE',
        'INVALID_ATTRIBUTE',
        'MISSING_ATTRIBUTE',
        'CLIENT_UNAUTHORIZED_FOR_WORKFLOW',
        'INVALID_PARAMETER',
        'MISSING_PARAMETER',
        'UNAUTHROIZED_WORKFLOW_EDITOR_ACTION',
        'FAILED_PRECONDITION',
        'INVALID_CLIENT',
        'MISSING_CLIENT',
        'INVALID_WORKFLOW',
        'MISSING_QUOTA_CONFIGURATION',
        'UNHANDLED_TASK_ERROR',
        'SCRIPT_TASK_RUNTIME_ERROR',
        'RPC',
        'INVALID_PROTO',
        'UNHANDLED_EVENTBUS_ERROR',
        'INVALID_TASK_STATE',
        'TYPED_TASK_INVALID_INPUT_OPERATION',
        'TYPED_TASK_INVALID_OUTPUT_OPERATION',
        'VALIDATION_ERROR',
        'RESUME_ERROR',
        'APPS_SCRIPT_EXECUTION_ERROR',
        'INVALID_VECTOR_USER',
        'INFORMATICA',
        'RETRYABLE_TASK_ERROR',
        'INVALID_TENANT',
        'WRONG_TENANT',
        'INFORMATICA_BACKEND_UNAVAILABLE',
        'RPC_PERMISSION_DENIED',
        'SYNC_EVENTBUS_EXECUTION_TIMEOUT',
        'ASYNC_EVENTBUS_EXECUTION_TIMEOUT',
        'NOT_SUPPORTED_DATA_TYPE',
        'UNSANITIZED_USER_INPUT',
        'TRANSFORM_EXPRESSION_EVALUATION_ERROR',
        'HTTP_EXCEPTION',
        'EXECUTION_CANCELLED',
      ]),
    }),
  ),
  v.description(
    'Registered ids for errors, as "oneof" enums. Each task or logical grouping of tasks may share the same enum.',
  ),
)

export type CrmlogErrorCode = v.InferOutput<typeof CrmlogErrorCodeSchema>

export const EnterpriseCrmEventbusAuthconfigAuthConfigTaskParamSchema = v.partial(
  v.object({
    allowedCredentialTypes: v.pipe(
      v.array(
        v.picklist([
          'CREDENTIAL_TYPE_UNSPECIFIED',
          'USERNAME_AND_PASSWORD',
          'API_KEY',
          'OAUTH2_AUTHORIZATION_CODE',
          'OAUTH2_IMPLICIT',
          'OAUTH2_CLIENT_CREDENTIALS',
          'OAUTH2_RESOURCE_OWNER_CREDENTIALS',
          'JWT',
          'AUTH_TOKEN',
          'SERVICE_ACCOUNT',
          'CLIENT_CERTIFICATE_ONLY',
          'OIDC_TOKEN',
        ]),
      ),
      v.description(
        'Defines the credential types to be supported as Task may restrict specific types to use, e.g. Cloud SQL Task will use username/password type only.',
      ),
    ),
    allowedServiceAccountInContext: v.boolean(),
    authConfigId: v.pipe(v.string(), v.description('UUID of the AuthConfig.')),
    scope: v.pipe(
      v.string(),
      v.description('A space-delimited list of requested scope permissions.'),
    ),
    useServiceAccountInContext: v.boolean(),
  }),
)

export type EnterpriseCrmEventbusAuthconfigAuthConfigTaskParam = v.InferOutput<
  typeof EnterpriseCrmEventbusAuthconfigAuthConfigTaskParamSchema
>

export const EnterpriseCrmEventbusProtoTokenSchema = v.partial(
  v.object({ name: v.string(), value: v.string() }),
)

export type EnterpriseCrmEventbusProtoToken = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoTokenSchema
>

export const EnterpriseCrmEventbusProtoAddressSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('Required.')),
      name: v.string(),
      tokens: v.array(EnterpriseCrmEventbusProtoTokenSchema),
    }),
  ),
  v.description(
    'Email address along with optional name and tokens. These tokens will be substituted for the variables in the form of [{var_name}], where var_name could be any string of no more than 32 bytes.',
  ),
)

export type EnterpriseCrmEventbusProtoAddress = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoAddressSchema
>

export const EnterpriseCrmEventbusProtoDoubleArraySchema = v.partial(
  v.object({ values: v.array(v.number()) }),
)

export type EnterpriseCrmEventbusProtoDoubleArray = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoDoubleArraySchema
>

export const EnterpriseCrmEventbusProtoIntArraySchema = v.partial(
  v.object({ values: v.array(v.string()) }),
)

export type EnterpriseCrmEventbusProtoIntArray = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoIntArraySchema
>

export const EnterpriseCrmEventbusProtoStringArraySchema = v.partial(
  v.object({ values: v.array(v.string()) }),
)

export type EnterpriseCrmEventbusProtoStringArray = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoStringArraySchema
>

export const EnterpriseCrmEventbusProtoValueTypeSchema = v.pipe(
  v.partial(
    v.object({
      booleanValue: v.boolean(),
      doubleArray: EnterpriseCrmEventbusProtoDoubleArraySchema,
      doubleValue: v.number(),
      intArray: EnterpriseCrmEventbusProtoIntArraySchema,
      intValue: v.string(),
      protoValue: v.record(
        v.string(),
        v.pipe(
          v.any(),
          v.description('Properties of the object. Contains field @type with type URL.'),
        ),
      ),
      stringArray: EnterpriseCrmEventbusProtoStringArraySchema,
      stringValue: v.string(),
    }),
  ),
  v.description(
    'Used for define type for values. Currently supported value types include int, string, double, array, and any proto message.',
  ),
)

export type EnterpriseCrmEventbusProtoValueType = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoValueTypeSchema
>

export const EnterpriseCrmLoggingGwsSanitizeOptionsSchema = v.pipe(
  v.partial(
    v.object({
      isAlreadySanitized: v.pipe(
        v.boolean(),
        v.description(
          'If true, the value has already been sanitized and needs no further sanitization. For instance, a D3 customer id is already an obfuscated entity and *might not* need further sanitization.',
        ),
      ),
      logType: v.pipe(
        v.array(v.picklist(['LOG_TYPE_UNSPECIFIED', 'GWS', 'GTS', 'ALL'])),
        v.description('To which type(s) of logs the sanitize options apply.'),
      ),
      privacy: v.picklist(['PRIVACY_TYPE_UNSPECIFIED', 'NOT_PII', 'PII', 'SPII', 'UNSURE']),
      sanitizeType: v.picklist([
        'SANITIZE_TYPE_UNSPECIFIED',
        'SCRUB',
        'ANONYMIZE',
        'ANONYMIZE_LIMITED_REPEATABLE',
        'OBFUSCATE',
        'ENCRYPT',
        'DO_NOT_SANITIZE',
      ]),
    }),
  ),
  v.description(
    "Identifies whether a field contains, or may contain, PII or sensitive data, and how to sanitize the field if it does. If a field's privacy type cannot be determined then it is sanitized (e.g., scrubbed). The specific sanitizer implementation is determined by run-time configuration and environment options (e.g., prod vs. qa). next_id: 5",
  ),
)

export type EnterpriseCrmLoggingGwsSanitizeOptions = v.InferOutput<
  typeof EnterpriseCrmLoggingGwsSanitizeOptionsSchema
>

export const EnterpriseCrmLoggingGwsFieldLimitsSchema = v.pipe(
  v.partial(
    v.object({
      logAction: v.picklist(['LOG_ACTION_UNSPECIFIED', 'DONT_LOG', 'LOG']),
      logType: v.pipe(
        v.array(v.picklist(['LOG_TYPE_UNSPECIFIED', 'GWS', 'GTS', 'ALL'])),
        v.description('To which type(s) of logs the limits apply.'),
      ),
      maxArraySize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'maximum array size. If the array exceds this size, the field (list) is truncated.',
        ),
      ),
      maxStringLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'maximum string length. If the field exceeds this amount the field is shortened.',
        ),
      ),
      shortenerType: v.picklist([
        'SHORTENER_TYPE_UNSPECIFIED',
        'SHORTEN',
        'HASH',
        'SHORTEN_WITH_HASH',
        'SHORTEN_EMAIL',
        'SHORTEN_EMAIL_WITH_HASH',
        'SHORTEN_DOMAIN',
      ]),
    }),
  ),
  v.description(
    'Describes string and array limits when writing to logs. When a limit is exceeded the *shortener_type* describes how to shorten the field. next_id: 6',
  ),
)

export type EnterpriseCrmLoggingGwsFieldLimits = v.InferOutput<
  typeof EnterpriseCrmLoggingGwsFieldLimitsSchema
>

export const EnterpriseCrmEventbusProtoLogSettingsSchema = v.pipe(
  v.partial(
    v.object({
      logFieldName: v.pipe(
        v.string(),
        v.description(
          'The name of corresponding logging field of the event property. If omitted, assumes the same name as the event property key.',
        ),
      ),
      sanitizeOptions: v.pipe(
        EnterpriseCrmLoggingGwsSanitizeOptionsSchema,
        v.description('Contains the scrubbing options, such as whether to scrub, obfuscate, etc.'),
      ),
      seedPeriod: v.picklist(['SEED_PERIOD_UNSPECIFIED', 'DAY', 'WEEK', 'MONTH']),
      seedScope: v.picklist(['SEED_SCOPE_UNSPECIFIED', 'EVENT_NAME', 'TIME_PERIOD', 'PARAM_NAME']),
      shorteningLimits: v.pipe(
        EnterpriseCrmLoggingGwsFieldLimitsSchema,
        v.description(
          'Contains the field limits for shortening, such as max string length and max array length.',
        ),
      ),
    }),
  ),
  v.description(
    'The LogSettings define the logging attributes for an event property. These attributes are used to map the property to the parameter in the log proto. Also used to define scrubbing/truncation behavior and PII information.',
  ),
)

export type EnterpriseCrmEventbusProtoLogSettings = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoLogSettingsSchema
>

export const EnterpriseCrmEventbusProtoAttributesSchema = v.pipe(
  v.partial(
    v.object({
      dataType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'EMAIL',
          'URL',
          'CURRENCY',
          'TIMESTAMP',
          'DOMAIN_NAME',
        ]),
        v.description('Things like URL, Email, Currency, Timestamp (rather than string, int64...)'),
      ),
      defaultValue: v.pipe(
        EnterpriseCrmEventbusProtoValueTypeSchema,
        v.description('Used to define defaults.'),
      ),
      isRequired: v.pipe(
        v.boolean(),
        v.description(
          'Required for event execution. The validation will be done by the event bus when the event is triggered.',
        ),
      ),
      isSearchable: v.pipe(
        v.boolean(),
        v.description(
          'Used to indicate if a ParameterEntry should be converted to ParamIndexes for ST-Spanner full-text search. DEPRECATED: use searchable.',
        ),
      ),
      logSettings: v.pipe(EnterpriseCrmEventbusProtoLogSettingsSchema, v.description('See')),
      searchable: v.picklist(['UNSPECIFIED', 'YES', 'NO']),
      taskVisibility: v.pipe(
        v.array(v.string()),
        v.description('List of tasks that can view this property, if empty then all.'),
      ),
    }),
  ),
  v.description(
    'Attributes are additional options that can be associated with each event property. For more information, see',
  ),
)

export type EnterpriseCrmEventbusProtoAttributes = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoAttributesSchema
>

export const EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema = v.pipe(
  v.partial(
    v.object({
      enumStrings: v.array(v.string()),
      filterType: v.picklist(['DEFAULT_INCLUSIVE', 'EXCLUSIVE']),
    }),
  ),
  v.description('List of error enums for alerts.'),
)

export type EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumList = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema
>

export const EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema = v.pipe(
  v.partial(
    v.object({
      absolute: v.string(),
      percentage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.description(
    'The threshold value of the metric, above or below which the alert should be triggered. See EventAlertConfig or TaskAlertConfig for the different alert metric types in each case. For the *RATE metrics, one or both of these fields may be set. Zero is the default value and can be left at that. For *PERCENTILE_DURATION metrics, one or both of these fields may be set, and also, the duration threshold value should be specified in the threshold_duration_ms member below. For *AVERAGE_DURATION metrics, these fields should not be set at all. A different member, threshold_duration_ms, must be set in the EventAlertConfig or the TaskAlertConfig.',
  ),
)

export type EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValue = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema
>

export const EnterpriseCrmEventbusProtoBaseFunctionSchema = v.partial(
  v.object({
    functionName: v.picklist([
      'UNSPECIFIED',
      'NOW_IN_MILLIS',
      'INT_LIST',
      'ENVIRONMENT',
      'GET_EXECUTION_ID',
      'GET_INTEGRATION_NAME',
      'GET_REGION',
      'GET_UUID',
      'GET_PROJECT_ID',
    ]),
  }),
)

export type EnterpriseCrmEventbusProtoBaseFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoBaseFunctionSchema
>

export const EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema = v.partial(
  v.object({
    functionName: v.picklist([
      'UNSPECIFIED',
      'GET',
      'APPEND',
      'SIZE',
      'TO_SET',
      'APPEND_ALL',
      'TO_JSON',
      'SET',
      'REMOVE',
      'REMOVE_AT',
      'CONTAINS',
      'FOR_EACH',
      'FILTER',
    ]),
  }),
)

export type EnterpriseCrmEventbusProtoBooleanArrayFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoBooleanFunctionSchema = v.partial(
  v.object({
    functionName: v.picklist([
      'UNSPECIFIED',
      'TO_JSON',
      'NOT',
      'AND',
      'NAND',
      'OR',
      'XOR',
      'NOR',
      'XNOR',
      'TO_STRING',
      'EQUALS',
    ]),
  }),
)

export type EnterpriseCrmEventbusProtoBooleanFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoBooleanFunctionSchema
>

export const EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema = v.partial(
  v.object({
    functionName: v.picklist([
      'UNSPECIFIED',
      'GET',
      'APPEND',
      'SIZE',
      'SUM',
      'AVG',
      'MAX',
      'MIN',
      'TO_SET',
      'APPEND_ALL',
      'TO_JSON',
      'SET',
      'REMOVE',
      'REMOVE_AT',
      'CONTAINS',
      'FOR_EACH',
      'FILTER',
    ]),
  }),
)

export type EnterpriseCrmEventbusProtoDoubleArrayFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoDoubleFunctionSchema = v.partial(
  v.object({
    functionName: v.picklist([
      'UNSPECIFIED',
      'TO_JSON',
      'TO_STRING',
      'ADD',
      'SUBTRACT',
      'MULTIPLY',
      'DIVIDE',
      'EXPONENT',
      'ROUND',
      'FLOOR',
      'CEIL',
      'GREATER_THAN',
      'LESS_THAN',
      'EQUALS',
      'GREATER_THAN_EQUALS',
      'LESS_THAN_EQUALS',
      'MOD',
    ]),
  }),
)

export type EnterpriseCrmEventbusProtoDoubleFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoDoubleFunctionSchema
>

export const EnterpriseCrmEventbusProtoIntArrayFunctionSchema = v.partial(
  v.object({
    functionName: v.picklist([
      'UNSPECIFIED',
      'GET',
      'APPEND',
      'SIZE',
      'SUM',
      'AVG',
      'MAX',
      'MIN',
      'TO_SET',
      'APPEND_ALL',
      'TO_JSON',
      'SET',
      'REMOVE',
      'REMOVE_AT',
      'CONTAINS',
      'FOR_EACH',
      'FILTER',
    ]),
  }),
)

export type EnterpriseCrmEventbusProtoIntArrayFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoIntArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoIntFunctionSchema = v.partial(
  v.object({
    functionName: v.picklist([
      'UNSPECIFIED',
      'ADD',
      'SUBTRACT',
      'MULTIPLY',
      'DIVIDE',
      'EXPONENT',
      'GREATER_THAN_EQUAL_TO',
      'GREATER_THAN',
      'LESS_THAN_EQUAL_TO',
      'LESS_THAN',
      'TO_DOUBLE',
      'TO_STRING',
      'EQUALS',
      'TO_JSON',
      'MOD',
      'EPOCH_TO_HUMAN_READABLE_TIME',
    ]),
  }),
)

export type EnterpriseCrmEventbusProtoIntFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoIntFunctionSchema
>

export const EnterpriseCrmEventbusProtoJsonFunctionSchema = v.partial(
  v.object({
    functionName: v.picklist([
      'UNSPECIFIED',
      'GET_PROPERTY',
      'GET_ELEMENT',
      'APPEND_ELEMENT',
      'SIZE',
      'SET_PROPERTY',
      'FLATTEN',
      'FLATTEN_ONCE',
      'MERGE',
      'TO_STRING',
      'TO_INT',
      'TO_DOUBLE',
      'TO_BOOLEAN',
      'TO_PROTO',
      'TO_STRING_ARRAY',
      'TO_INT_ARRAY',
      'TO_DOUBLE_ARRAY',
      'TO_PROTO_ARRAY',
      'TO_BOOLEAN_ARRAY',
      'REMOVE_PROPERTY',
      'RESOLVE_TEMPLATE',
      'EQUALS',
      'FOR_EACH',
      'FILTER_ELEMENTS',
    ]),
  }),
)

export type EnterpriseCrmEventbusProtoJsonFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoJsonFunctionSchema
>

export const EnterpriseCrmEventbusProtoProtoArrayFunctionSchema = v.partial(
  v.object({
    functionName: v.picklist([
      'UNSPECIFIED',
      'GET',
      'APPEND',
      'SIZE',
      'TO_SET',
      'APPEND_ALL',
      'TO_JSON',
      'SET',
      'REMOVE',
      'REMOVE_AT',
      'CONTAINS',
      'FOR_EACH',
      'FILTER',
    ]),
  }),
)

export type EnterpriseCrmEventbusProtoProtoArrayFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoProtoArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoProtoFunctionSchema = v.partial(
  v.object({
    functionName: v.picklist([
      'UNSPECIFIED',
      'GET_STRING_SUBFIELD',
      'GET_INT_SUBFIELD',
      'GET_DOUBLE_SUBFIELD',
      'GET_BOOLEAN_SUBFIELD',
      'GET_STRING_ARRAY_SUBFIELD',
      'GET_INT_ARRAY_SUBFIELD',
      'GET_DOUBLE_ARRAY_SUBFIELD',
      'GET_BOOLEAN_ARRAY_SUBFIELD',
      'GET_PROTO_ARRAY_SUBFIELD',
      'GET_PROTO_SUBFIELD',
      'TO_JSON',
      'GET_BYTES_SUBFIELD_AS_UTF_8_STRING',
      'GET_BYTES_SUBFIELD_AS_PROTO',
      'EQUALS',
    ]),
  }),
)

export type EnterpriseCrmEventbusProtoProtoFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoProtoFunctionSchema
>

export const EnterpriseCrmEventbusProtoStringArrayFunctionSchema = v.partial(
  v.object({
    functionName: v.picklist([
      'UNSPECIFIED',
      'GET',
      'APPEND',
      'SIZE',
      'TO_SET',
      'APPEND_ALL',
      'TO_JSON',
      'SET',
      'REMOVE',
      'REMOVE_AT',
      'CONTAINS',
      'FOR_EACH',
      'FILTER',
    ]),
  }),
)

export type EnterpriseCrmEventbusProtoStringArrayFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoStringArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoStringFunctionSchema = v.partial(
  v.object({
    functionName: v.picklist([
      'UNSPECIFIED',
      'CONCAT',
      'TO_UPPERCASE',
      'TO_LOWERCASE',
      'CONTAINS',
      'SPLIT',
      'LENGTH',
      'EQUALS',
      'TO_INT',
      'TO_DOUBLE',
      'TO_BOOLEAN',
      'TO_BASE_64',
      'TO_JSON',
      'EQUALS_IGNORE_CASE',
      'REPLACE_ALL',
      'SUBSTRING',
      'RESOLVE_TEMPLATE',
      'DECODE_BASE64_STRING',
    ]),
  }),
)

export type EnterpriseCrmEventbusProtoStringFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoStringFunctionSchema
>

export const EnterpriseCrmEventbusProtoFunctionTypeSchema = v.partial(
  v.object({
    baseFunction: v.pipe(
      EnterpriseCrmEventbusProtoBaseFunctionSchema,
      v.description('LINT.IfChange'),
    ),
    booleanArrayFunction: EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema,
    booleanFunction: EnterpriseCrmEventbusProtoBooleanFunctionSchema,
    doubleArrayFunction: EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema,
    doubleFunction: EnterpriseCrmEventbusProtoDoubleFunctionSchema,
    intArrayFunction: EnterpriseCrmEventbusProtoIntArrayFunctionSchema,
    intFunction: EnterpriseCrmEventbusProtoIntFunctionSchema,
    jsonFunction: v.pipe(
      EnterpriseCrmEventbusProtoJsonFunctionSchema,
      v.description(
        'LINT.ThenChange(//depot/google3/alkali/apps/integrationplatform/client/workflow_editor/utils/transform_function.ts)',
      ),
    ),
    protoArrayFunction: EnterpriseCrmEventbusProtoProtoArrayFunctionSchema,
    protoFunction: EnterpriseCrmEventbusProtoProtoFunctionSchema,
    stringArrayFunction: EnterpriseCrmEventbusProtoStringArrayFunctionSchema,
    stringFunction: EnterpriseCrmEventbusProtoStringFunctionSchema,
  }),
)

export type EnterpriseCrmEventbusProtoFunctionType = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoFunctionTypeSchema
>

export const EnterpriseCrmEventbusProtoBooleanParameterArraySchema = v.partial(
  v.object({ booleanValues: v.array(v.boolean()) }),
)

export type EnterpriseCrmEventbusProtoBooleanParameterArray = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoBooleanParameterArraySchema
>

export const EnterpriseCrmEventbusProtoDoubleParameterArraySchema = v.partial(
  v.object({ doubleValues: v.array(v.number()) }),
)

export type EnterpriseCrmEventbusProtoDoubleParameterArray = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoDoubleParameterArraySchema
>

export const EnterpriseCrmEventbusProtoIntParameterArraySchema = v.partial(
  v.object({ intValues: v.array(v.string()) }),
)

export type EnterpriseCrmEventbusProtoIntParameterArray = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoIntParameterArraySchema
>

export const EnterpriseCrmEventbusProtoProtoParameterArraySchema = v.partial(
  v.object({
    protoValues: v.array(
      v.record(
        v.string(),
        v.pipe(
          v.any(),
          v.description('Properties of the object. Contains field @type with type URL.'),
        ),
      ),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoProtoParameterArray = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoProtoParameterArraySchema
>

export const EnterpriseCrmEventbusProtoSerializedObjectParameterSchema = v.partial(
  v.object({ objectValue: v.string() }),
)

export type EnterpriseCrmEventbusProtoSerializedObjectParameter = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoSerializedObjectParameterSchema
>

export const EnterpriseCrmEventbusProtoStringParameterArraySchema = v.partial(
  v.object({ stringValues: v.array(v.string()) }),
)

export type EnterpriseCrmEventbusProtoStringParameterArray = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoStringParameterArraySchema
>

export const EnterpriseCrmEventbusProtoParameterValueTypeSchema = v.pipe(
  v.partial(
    v.object({
      booleanArray: EnterpriseCrmEventbusProtoBooleanParameterArraySchema,
      booleanValue: v.boolean(),
      doubleArray: EnterpriseCrmEventbusProtoDoubleParameterArraySchema,
      doubleValue: v.number(),
      intArray: EnterpriseCrmEventbusProtoIntParameterArraySchema,
      intValue: v.string(),
      protoArray: EnterpriseCrmEventbusProtoProtoParameterArraySchema,
      protoValue: v.record(
        v.string(),
        v.pipe(
          v.any(),
          v.description('Properties of the object. Contains field @type with type URL.'),
        ),
      ),
      serializedObjectValue: EnterpriseCrmEventbusProtoSerializedObjectParameterSchema,
      stringArray: EnterpriseCrmEventbusProtoStringParameterArraySchema,
      stringValue: v.string(),
    }),
  ),
  v.description(
    'LINT.IfChange To support various types of parameter values. Next available id: 14',
  ),
)

export type EnterpriseCrmEventbusProtoParameterValueType = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoParameterValueTypeSchema
>

type EnterpriseCrmEventbusProtoBaseValueType = {
  baseFunction?: v.InferOutput<typeof EnterpriseCrmEventbusProtoFunctionSchema> | undefined
  literalValue?:
    | v.InferOutput<typeof EnterpriseCrmEventbusProtoParameterValueTypeSchema>
    | undefined
  referenceValue?: string | undefined
}

export const EnterpriseCrmEventbusProtoBaseValueSchema: v.GenericSchema<EnterpriseCrmEventbusProtoBaseValueType> =
  v.partial(
    v.object({
      baseFunction: v.pipe(
        v.lazy(() => EnterpriseCrmEventbusProtoFunctionSchema),
        v.description(
          'Start with a function that does not build on existing values. Eg. CurrentTime, Min, Max, Exists, etc.',
        ),
      ),
      literalValue: v.pipe(
        EnterpriseCrmEventbusProtoParameterValueTypeSchema,
        v.description('Start with a literal value.'),
      ),
      referenceValue: v.pipe(
        v.string(),
        v.description('Start with a reference value to dereference.'),
      ),
    }),
  )

export type EnterpriseCrmEventbusProtoBaseValue = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoBaseValueSchema
>

type EnterpriseCrmEventbusProtoFunctionType2 = {
  functionType?: v.InferOutput<typeof EnterpriseCrmEventbusProtoFunctionTypeSchema> | undefined
  parameters?:
    | v.InferOutput<typeof EnterpriseCrmEventbusProtoTransformExpressionSchema>[]
    | undefined
}

export const EnterpriseCrmEventbusProtoFunctionSchema: v.GenericSchema<EnterpriseCrmEventbusProtoFunctionType2> =
  v.partial(
    v.object({
      functionType: v.pipe(
        EnterpriseCrmEventbusProtoFunctionTypeSchema,
        v.description('The name of the function to perform.'),
      ),
      parameters: v.pipe(
        v.array(v.lazy(() => EnterpriseCrmEventbusProtoTransformExpressionSchema)),
        v.description('List of parameters required for the transformation.'),
      ),
    }),
  )

export type EnterpriseCrmEventbusProtoFunction = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoFunctionSchema
>

type EnterpriseCrmEventbusProtoTransformExpressionType = {
  initialValue?: v.InferOutput<typeof EnterpriseCrmEventbusProtoBaseValueSchema> | undefined
  transformationFunctions?:
    | v.InferOutput<typeof EnterpriseCrmEventbusProtoFunctionSchema>[]
    | undefined
}

export const EnterpriseCrmEventbusProtoTransformExpressionSchema: v.GenericSchema<EnterpriseCrmEventbusProtoTransformExpressionType> =
  v.partial(
    v.object({
      initialValue: v.pipe(
        v.lazy(() => EnterpriseCrmEventbusProtoBaseValueSchema),
        v.description('Initial value upon which to perform transformations.'),
      ),
      transformationFunctions: v.pipe(
        v.array(v.lazy(() => EnterpriseCrmEventbusProtoFunctionSchema)),
        v.description('Transformations to be applied sequentially.'),
      ),
    }),
  )

export type EnterpriseCrmEventbusProtoTransformExpression = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoTransformExpressionSchema
>

export const EnterpriseCrmEventbusProtoBuganizerNotificationSchema = v.partial(
  v.object({
    assigneeEmailAddress: v.pipe(
      v.string(),
      v.description('Whom to assign the new bug. Optional.'),
    ),
    componentId: v.pipe(
      v.string(),
      v.description('ID of the buganizer component within which to create a new issue. Required.'),
    ),
    templateId: v.pipe(v.string(), v.description('ID of the buganizer template to use. Optional.')),
    title: v.pipe(v.string(), v.description('Title of the issue to be created. Required.')),
  }),
)

export type EnterpriseCrmEventbusProtoBuganizerNotification = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoBuganizerNotificationSchema
>

export const EnterpriseCrmEventbusProtoCloudKmsConfigSchema = v.partial(
  v.object({
    gcpProjectId: v.pipe(
      v.string(),
      v.description(
        'Optional. The id of GCP project where the KMS key is stored. If not provided, assume the key is stored in the same GCP project defined in Client (tag 14).',
      ),
    ),
    keyName: v.pipe(
      v.string(),
      v.description(
        'A Cloud KMS key is a named object containing one or more key versions, along with metadata for the key. A key exists on exactly one key ring tied to a specific location.',
      ),
    ),
    keyRingName: v.pipe(
      v.string(),
      v.description(
        "A key ring organizes keys in a specific Google Cloud location and allows you to manage access control on groups of keys. A key ring's name does not need to be unique across a Google Cloud project, but must be unique within a given location.",
      ),
    ),
    keyVersionName: v.pipe(
      v.string(),
      v.description(
        "Optional. Each version of a key contains key material used for encryption or signing. A key's version is represented by an integer, starting at 1. To decrypt data or verify a signature, you must use the same key version that was used to encrypt or sign the data.",
      ),
    ),
    locationName: v.pipe(
      v.string(),
      v.description('Location name of the key ring, e.g. "us-west1".'),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoCloudKmsConfig = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoCloudKmsConfigSchema
>

export const EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema = v.pipe(
  v.partial(
    v.object({
      cronTab: v.pipe(
        v.string(),
        v.description('Required. The cron tab of cloud scheduler trigger.'),
      ),
      errorMessage: v.pipe(
        v.string(),
        v.description(
          'Optional. When the job was deleted from Pantheon UI, error_message will be populated when Get/List integrations',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Required. The location where associated cloud scheduler job will be created',
        ),
      ),
      serviceAccountEmail: v.pipe(
        v.string(),
        v.description(
          'Required. Service account used by Cloud Scheduler to trigger the integration at scheduled time',
        ),
      ),
    }),
  ),
  v.description('Cloud Scheduler Trigger configuration'),
)

export type EnterpriseCrmEventbusProtoCloudSchedulerConfig = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema
>

export const EnterpriseCrmEventbusProtoConditionSchema = v.pipe(
  v.partial(
    v.object({
      eventPropertyKey: v.pipe(
        v.string(),
        v.description(
          "Key that's evaluated against the `value`. Please note the data type of the runtime value associated with the key should match the data type of `value`, else an IllegalArgumentException is thrown.",
        ),
      ),
      operator: v.pipe(
        v.picklist([
          'UNSET',
          'EQUALS',
          'CONTAINS',
          'LESS_THAN',
          'GREATER_THAN',
          'EXISTS',
          'DOES_NOT_EXIST',
          'IS_EMPTY',
          'IS_NOT_EMPTY',
        ]),
        v.description(
          'Operator used to evaluate the condition. Please note that an operator with an inappropriate key/value operand will result in IllegalArgumentException, e.g. CONTAINS with boolean key/value pair.',
        ),
      ),
      value: v.pipe(
        EnterpriseCrmEventbusProtoValueTypeSchema,
        v.description("Value that's checked for the key."),
      ),
    }),
  ),
  v.description('Condition that uses `operator` to evaluate the key against the value.'),
)

export type EnterpriseCrmEventbusProtoCondition = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoConditionSchema
>

export const EnterpriseCrmEventbusProtoCombinedConditionSchema = v.pipe(
  v.partial(
    v.object({
      conditions: v.pipe(
        v.array(EnterpriseCrmEventbusProtoConditionSchema),
        v.description('A set of individual constituent conditions.'),
      ),
    }),
  ),
  v.description('This message recursively combines constituent conditions using logical AND.'),
)

export type EnterpriseCrmEventbusProtoCombinedCondition = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoCombinedConditionSchema
>

export const EnterpriseCrmEventbusProtoConditionResultSchema = v.pipe(
  v.partial(
    v.object({
      currentTaskNumber: v.pipe(v.string(), v.description('the current task number.')),
      nextTaskNumber: v.pipe(v.string(), v.description('the next task number.')),
      result: v.pipe(
        v.boolean(),
        v.description(
          "the result comes out after evaluate the combined condition. True if there's no combined condition specified.",
        ),
      ),
    }),
  ),
  v.description('Contains the combined condition calculation results.'),
)

export type EnterpriseCrmEventbusProtoConditionResult = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoConditionResultSchema
>

export const EnterpriseCrmEventbusProtoConnectorsConnectionSchema = v.partial(
  v.object({
    connectionName: v.pipe(
      v.string(),
      v.description(
        'Connection name Format: projects/{project}/locations/{location}/connections/{connection}',
      ),
    ),
    connectorVersion: v.pipe(
      v.string(),
      v.description(
        'Connector version Format: projects/{project}/locations/{location}/providers/{provider}/connectors/{connector}/versions/{version}',
      ),
    ),
    serviceName: v.pipe(
      v.string(),
      v.description(
        'Service name Format: projects/{project}/locations/{location}/namespaces/{namespace}/services/{service}',
      ),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoConnectorsConnection = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoConnectorsConnectionSchema
>

export const EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfigSchema = v.partial(
  v.object({
    connection: v.pipe(
      EnterpriseCrmEventbusProtoConnectorsConnectionSchema,
      v.description('User-selected connection.'),
    ),
    operation: v.pipe(
      v.picklist([
        'OPERATION_UNSPECIFIED',
        'EXECUTE_ACTION',
        'LIST_ENTITIES',
        'GET_ENTITY',
        'CREATE_ENTITY',
        'UPDATE_ENTITY',
        'DELETE_ENTITY',
      ]),
      v.description('Operation to perform using the configured connection.'),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfig = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfigSchema
>

export const EnterpriseCrmEventbusProtoCoordinateSchema = v.pipe(
  v.partial(
    v.object({
      x: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      y: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.description('Represents two-dimensional positions.'),
)

export type EnterpriseCrmEventbusProtoCoordinate = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoCoordinateSchema
>

export const EnterpriseCrmEventbusProtoParameterEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description(
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
        ),
      ),
      value: v.pipe(
        EnterpriseCrmEventbusProtoParameterValueTypeSchema,
        v.description(
          'Values for the defined keys. Each value can either be string, int, double or any proto message.',
        ),
      ),
    }),
  ),
  v.description('Key-value pair of EventBus parameters.'),
)

export type EnterpriseCrmEventbusProtoParameterEntry = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoParameterEntrySchema
>

export const EnterpriseCrmEventbusProtoEventParametersSchema = v.pipe(
  v.partial(
    v.object({
      parameters: v.pipe(
        v.array(EnterpriseCrmEventbusProtoParameterEntrySchema),
        v.description(
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
        ),
      ),
    }),
  ),
  v.description(
    'LINT.IfChange This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus. Please see',
  ),
)

export type EnterpriseCrmEventbusProtoEventParameters = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoEventParametersSchema
>

export const GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.pipe(
        v.string(),
        v.description(
          'Optional. If the client id is provided, then the combination of trigger id and client id is matched across all the workflows. If the client id is not provided, then workflows with matching trigger id are executed for each client id in the {@link TriggerConfig}. For Api Trigger, the client id is required and will be validated against the allowed clients.',
        ),
      ),
      ignoreErrorIfNoActiveWorkflow: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Flag to determine whether clients would suppress a warning when no ACTIVE workflows are not found. If this flag is set to be true, an error will not be thrown if the requested trigger_id or client_id is not found in any ACTIVE workflow. Otherwise, the error is always thrown. The flag is set to be false by default.',
        ),
      ),
      parameters: v.pipe(
        EnterpriseCrmEventbusProtoEventParametersSchema,
        v.description('Passed in as parameters to each workflow execution. Optional.'),
      ),
      priority: v.pipe(
        v.picklist(['UNSPCIFIED', 'SHEDDABLE', 'SHEDDABLE_PLUS', 'CRITICAL', 'CRITICAL_PLUS']),
        v.description(
          'The request priority this request should be processed at. For internal users:',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned. Must have no more than 36 characters and contain only alphanumeric characters and hyphens.',
        ),
      ),
      scheduledTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Time in milliseconds since epoch when the given event would be scheduled.',
        ),
      ),
      testMode: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Sets test mode in {@link enterprise/crm/eventbus/event_message.proto}.',
        ),
      ),
      triggerId: v.pipe(
        v.string(),
        v.description(
          'Matched against all {@link TriggerConfig}s across all workflows. i.e. TriggerConfig.trigger_id.equals(trigger_id) Required.',
        ),
      ),
      workflowName: v.pipe(
        v.string(),
        v.description(
          'Optional. If provided, the workflow_name is used to filter all the matched workflows having same trigger_id+client_id. A combination of trigger_id, client_id and workflow_name identifies a unique workflow.',
        ),
      ),
    }),
  ),
  v.description(
    'Use this request to post all workflows associated with a given trigger id. Next available id: 10',
  ),
)

export type GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequest = v.InferOutput<
  typeof GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema
>

export const EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema = v.partial(
  v.object({
    postToQueueWithTriggerIdRequest: v.pipe(
      GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema,
      v.description('Request to fire an event containing the SuspensionInfo message.'),
    ),
    suspensionInfoEventParameterKey: v.pipe(
      v.string(),
      v.description(
        'In the fired event, set the SuspensionInfo message as the value for this key.',
      ),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoCustomSuspensionRequest = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema
>

export const EnterpriseCrmEventbusProtoErrorDetailSchema = v.pipe(
  v.partial(
    v.object({
      errorCode: v.pipe(
        CrmlogErrorCodeSchema,
        v.description('The associated error-code, which can be a common or internal code.'),
      ),
      errorMessage: v.pipe(
        v.string(),
        v.description(
          'The full text of the error message, including any parameters that were thrown along with the exception.',
        ),
      ),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARN', 'INFO']),
        v.description('The severity of the error: ERROR|WARN|INFO.'),
      ),
      taskNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The task try-number, in which, the error occurred. If zero, the error happened at the event level.',
        ),
      ),
    }),
  ),
  v.description('An error, warning, or information message associated with a workflow.'),
)

export type EnterpriseCrmEventbusProtoErrorDetail = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoErrorDetailSchema
>

export const EnterpriseCrmEventbusProtoPropertyEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description(
          'Key is used to retrieve the corresponding property value. This should be unique for a given fired event. The Tasks should be aware of the keys used while firing the events for them to be able to retrieve the values.',
        ),
      ),
      value: v.pipe(
        EnterpriseCrmEventbusProtoValueTypeSchema,
        v.description(
          'Values for the defined keys. Each value can either be string, int, double or any proto message.',
        ),
      ),
    }),
  ),
  v.description('Key-value pair of EventBus property.'),
)

export type EnterpriseCrmEventbusProtoPropertyEntry = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoPropertyEntrySchema
>

export const EnterpriseCrmEventbusProtoEventBusPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      properties: v.pipe(
        v.array(EnterpriseCrmEventbusProtoPropertyEntrySchema),
        v.description('An unordered list of property entries.'),
      ),
    }),
  ),
  v.description(
    'LINT.IfChange This message is used for storing key value pair properties for each Event / Task in the EventBus.',
  ),
)

export type EnterpriseCrmEventbusProtoEventBusProperties = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoEventBusPropertiesSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema = v.partial(
  v.object({
    endTime: v.pipe(
      v.string(),
      v.description('The end time of the event execution for current attempt.'),
    ),
    startTime: v.pipe(
      v.string(),
      v.description(
        "The start time of the event execution for current attempt. This could be in the future if it's been scheduled.",
      ),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStats = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema =
  v.partial(
    v.object({
      eventAttemptNum: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('the event attempt number this snapshot belongs to.'),
      ),
      taskAttemptNum: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('the task attempt number this snapshot belongs to. Could be empty.'),
      ),
      taskLabel: v.pipe(
        v.string(),
        v.description('the task label associated with this snapshot. Could be empty.'),
      ),
      taskName: v.pipe(
        v.string(),
        v.description('the task name associated with this snapshot. Could be empty.'),
      ),
      taskNumber: v.pipe(
        v.string(),
        v.description('The task number associated with this snapshot. Could be empty.'),
      ),
    }),
  )

export type EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadata =
  v.InferOutput<
    typeof EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema
  >

export const EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema = v.partial(
  v.object({
    endTime: v.pipe(
      v.string(),
      v.description('The end time of the task execution for current attempt.'),
    ),
    startTime: v.pipe(
      v.string(),
      v.description(
        "The start time of the task execution for current attempt. This could be in the future if it's been scheduled.",
      ),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStats = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema
>

export const EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      taskAttemptStats: v.array(
        EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema,
      ),
      taskExecutionState: v.picklist([
        'UNSPECIFIED',
        'PENDING_EXECUTION',
        'IN_PROCESS',
        'SUCCEED',
        'FAILED',
        'FATAL',
        'RETRY_ON_HOLD',
        'SKIPPED',
        'CANCELED',
        'PENDING_ROLLBACK',
        'ROLLBACK_IN_PROCESS',
        'ROLLEDBACK',
        'SUSPENDED',
      ]),
      taskNumber: v.pipe(
        v.string(),
        v.description('Pointer to the task config it used for execution.'),
      ),
    }),
  ),
  v.description('Contains the details of the execution of this task. Next available id: 11'),
)

export type EnterpriseCrmEventbusProtoTaskExecutionDetails = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      checkpointTaskNumber: v.pipe(
        v.string(),
        v.description(
          'Indicates "right after which checkpoint task\'s execution" this snapshot is taken.',
        ),
      ),
      conditionResults: v.pipe(
        v.array(EnterpriseCrmEventbusProtoConditionResultSchema),
        v.description('All of the computed conditions that been calculated.'),
      ),
      diffParams: v.pipe(
        EnterpriseCrmEventbusProtoEventParametersSchema,
        v.description('The parameters in Event object that differs from last snapshot.'),
      ),
      eventExecutionInfoId: v.pipe(
        v.string(),
        v.description('Points to the event execution info this snapshot belongs to.'),
      ),
      eventExecutionSnapshotId: v.pipe(
        v.string(),
        v.description('Auto-generated. Used as primary key for EventExecutionSnapshots table.'),
      ),
      eventExecutionSnapshotMetadata:
        EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema,
      eventParams: v.pipe(
        EnterpriseCrmEventbusProtoEventParametersSchema,
        v.description('The parameters in Event object.'),
      ),
      exceedMaxSize: v.pipe(
        v.boolean(),
        v.description('indicate whether snapshot exceeded maximum size before clean up'),
      ),
      snapshotTime: v.pipe(v.string(), v.description('Indicates when this snapshot is taken.')),
      taskExecutionDetails: v.pipe(
        v.array(EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema),
        v.description('All of the task execution details at the given point of time.'),
      ),
      taskName: v.pipe(
        v.string(),
        v.description('The task name associated with this snapshot. Could be empty.'),
      ),
    }),
  ),
  v.description(
    'Contains the snapshot of the event execution for a given checkpoint. Next available id: 13',
  ),
)

export type EnterpriseCrmEventbusProtoEventExecutionSnapshot = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      eventAttemptStats: v.array(
        EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema,
      ),
      eventExecutionSnapshot: v.array(EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema),
      eventExecutionState: v.picklist([
        'UNSPECIFIED',
        'ON_HOLD',
        'IN_PROCESS',
        'SUCCEEDED',
        'FAILED',
        'CANCELED',
        'RETRY_ON_HOLD',
        'SUSPENDED',
      ]),
      eventRetriesFromBeginningCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Indicates the number of times the execution has restarted from the beginning.',
        ),
      ),
      logFilePath: v.pipe(
        v.string(),
        v.description('The log file path (aka. cns address) for this event.'),
      ),
      networkAddress: v.pipe(
        v.string(),
        v.description(
          'The network address (aka. bns address) that indicates where the event executor is running.',
        ),
      ),
      nextExecutionTime: v.pipe(
        v.string(),
        v.description(
          'Next scheduled execution time in case the execution status was RETRY_ON_HOLD.',
        ),
      ),
      ryeLockUnheldCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Used internally and shouldn't be exposed to users. A counter for the cron job to record how many times this event is in in_process state but don't have a lock consecutively/",
        ),
      ),
    }),
  ),
  v.description(
    'Contains the details of the execution info of this event: this includes the tasks execution details plus the event execution statistics. Next available id: 10',
  ),
)

export type EnterpriseCrmEventbusProtoEventExecutionDetails = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoEventExecutionDetailsSchema
>

export const EnterpriseCrmEventbusProtoExecutionTraceInfoSchema = v.pipe(
  v.partial(
    v.object({
      parentEventExecutionInfoId: v.pipe(
        v.string(),
        v.description(
          'Parent event execution info id that triggers the current execution through SubWorkflowExecutorTask.',
        ),
      ),
      traceId: v.pipe(v.string(), v.description('Used to aggregate ExecutionTraceInfo.')),
    }),
  ),
  v.description(
    'Message that helps aggregate all sub-executions triggered by one execution and keeps track of child-parent relationships.',
  ),
)

export type EnterpriseCrmEventbusProtoExecutionTraceInfo = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoExecutionTraceInfoSchema
>

export const EnterpriseCrmEventbusProtoExternalTrafficSchema = v.pipe(
  v.partial(
    v.object({
      gcpProjectId: v.pipe(
        v.string(),
        v.description('User’s GCP project id the traffic is referring to.'),
      ),
      gcpProjectNumber: v.pipe(
        v.string(),
        v.description('User’s GCP project number the traffic is referring to.'),
      ),
      location: v.pipe(v.string(), v.description("Location for the user's request.")),
      source: v.pipe(
        v.picklist(['SOURCE_UNSPECIFIED', 'APIGEE', 'SECURITY']),
        v.description(
          'LINT.ThenChange(//depot/google3/enterprise/crm/eventbus/proto/product.proto:product, //depot/google3/java/com/google/enterprise/crm/integrationplatform/api/utils/ConverterUtils.java:source_to_product)',
        ),
      ),
    }),
  ),
  v.description('Represents external traffic type and id.'),
)

export type EnterpriseCrmEventbusProtoExternalTraffic = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoExternalTrafficSchema
>

export const EnterpriseCrmEventbusProtoFailurePolicySchema = v.pipe(
  v.partial(
    v.object({
      intervalInSeconds: v.pipe(
        v.string(),
        v.description(
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_WORKFLOW_WITH_BACKOFF. Defines the initial interval for backoff.',
        ),
      ),
      maxNumRetries: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_WORKFLOW_WITH_BACKOFF. Defines the number of times the task will be retried if failed.',
        ),
      ),
      retryStrategy: v.pipe(
        v.picklist([
          'UNSPECIFIED',
          'IGNORE',
          'NONE',
          'FATAL',
          'FIXED_INTERVAL',
          'LINEAR_BACKOFF',
          'EXPONENTIAL_BACKOFF',
          'RESTART_WORKFLOW_WITH_BACKOFF',
        ]),
        v.description('Defines what happens to the task upon failure.'),
      ),
    }),
  ),
  v.description(
    'Policy that defines the task retry logic and failure type. If no FailurePolicy is defined for a task, all its dependent tasks will not be executed (i.e, a `retry_strategy` of NONE will be applied).',
  ),
)

export type EnterpriseCrmEventbusProtoFailurePolicy = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoFailurePolicySchema
>

export const EnterpriseCrmEventbusProtoFieldSchema = v.pipe(
  v.partial(
    v.object({
      cardinality: v.pipe(
        v.picklist(['UNSPECIFIED', 'OPTIONAL']),
        v.description(
          'By default, if the cardinality is unspecified the field is considered required while mapping.',
        ),
      ),
      defaultValue: v.pipe(
        EnterpriseCrmEventbusProtoParameterValueTypeSchema,
        v.description(
          'This holds the default values for the fields. This value is supplied by user so may or may not contain PII or SPII data.',
        ),
      ),
      fieldType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'STRING_VALUE',
          'INT_VALUE',
          'DOUBLE_VALUE',
          'BOOLEAN_VALUE',
          'PROTO_VALUE',
          'SERIALIZED_OBJECT_VALUE',
          'STRING_ARRAY',
          'INT_ARRAY',
          'DOUBLE_ARRAY',
          'PROTO_ARRAY',
          'PROTO_ENUM',
          'BOOLEAN_ARRAY',
          'PROTO_ENUM_ARRAY',
          'BYTES',
          'BYTES_ARRAY',
          'NON_SERIALIZABLE_OBJECT',
          'JSON_VALUE',
        ]),
        v.description('Specifies the data type of the field.'),
      ),
      protoDefPath: v.pipe(
        v.string(),
        v.description(
          'Optional. The fully qualified proto name (e.g. enterprise.crm.storage.Account). Required for output field of type PROTO_VALUE or PROTO_ARRAY. For e.g., if input field_type is BYTES and output field_type is PROTO_VALUE, then fully qualified proto type url should be provided to parse the input bytes. If field_type is *_ARRAY, then all the converted protos are of the same type.',
        ),
      ),
      referenceKey: v.pipe(
        v.string(),
        v.description(
          'This holds the reference key of the workflow or task parameter. 1. Any workflow parameter, for e.g. $workflowParam1$. 2. Any task input or output parameter, for e.g. $task1_param1$. 3. Any workflow or task parameters with subfield references, for e.g., $task1_param1.employee.id$',
        ),
      ),
      transformExpression: v.pipe(
        EnterpriseCrmEventbusProtoTransformExpressionSchema,
        v.description(
          "This is the transform expression to fetch the input field value. for e.g. $param1$.CONCAT('test'). Keep points - 1. Only input field can have a transform expression. 2. If a transform expression is provided, reference_key will be ignored. 3. If no value is returned after evaluation of transform expression, default_value can be mapped if provided. 4. The field_type should be the type of the final object returned after the transform expression is evaluated. Scrubs the transform expression before logging as value provided by user so may or may not contain PII or SPII data.",
        ),
      ),
    }),
  ),
  v.description('Information about the value and type of the field.'),
)

export type EnterpriseCrmEventbusProtoField = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoFieldSchema
>

export const EnterpriseCrmEventbusProtoMappedFieldSchema = v.pipe(
  v.partial(
    v.object({
      inputField: v.pipe(
        EnterpriseCrmEventbusProtoFieldSchema,
        v.description('The input field being mapped from.'),
      ),
      outputField: v.pipe(
        EnterpriseCrmEventbusProtoFieldSchema,
        v.description('The output field being mapped to.'),
      ),
    }),
  ),
  v.description('Mapped field is a pair of input field and output field.'),
)

export type EnterpriseCrmEventbusProtoMappedField = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoMappedFieldSchema
>

export const EnterpriseCrmEventbusProtoFieldMappingConfigSchema = v.pipe(
  v.partial(v.object({ mappedFields: v.array(EnterpriseCrmEventbusProtoMappedFieldSchema) })),
  v.description(
    'Field Mapping Config to map multiple output fields values from input fields values.',
  ),
)

export type EnterpriseCrmEventbusProtoFieldMappingConfig = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoFieldMappingConfigSchema
>

export const EnterpriseCrmEventbusProtoLoopMetadataSchema = v.partial(
  v.object({
    currentIterationCount: v.pipe(v.string(), v.description('Starting from 1, not 0.')),
    currentIterationDetail: v.pipe(
      v.string(),
      v.description(
        'Needs to be set by the loop impl class before each iteration. The abstract loop class will append the request and response to it. Eg. The foreach Loop will clean up and set it as the current iteration element at the start of each loop. The post request and response will be appended to the value once they are available.',
      ),
    ),
    errorMsg: v.pipe(v.string(), v.description('Add the error message when loops fail.')),
    failureLocation: v.pipe(
      v.picklist([
        'UNKNOWN',
        'SUBWORKFLOW',
        'PARAM_OVERRIDING',
        'PARAM_AGGREGATING',
        'SETTING_ITERATION_ELEMENT',
        'GETTING_LIST_TO_ITERATE',
        'CONDITION_EVALUATION',
        'BUILDING_REQUEST',
      ]),
      v.description('Indicates where in the loop logic did it error out.'),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoLoopMetadata = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoLoopMetadataSchema
>

export const EnterpriseCrmEventbusProtoNextTaskSchema = v.pipe(
  v.partial(
    v.object({
      combinedConditions: v.pipe(
        v.array(EnterpriseCrmEventbusProtoCombinedConditionSchema),
        v.description(
          'Combined condition for this task to become an eligible next task. Each of these combined_conditions are joined with logical OR. DEPRECATED: use `condition`',
        ),
      ),
      condition: v.pipe(
        v.string(),
        v.description('Standard filter expression for this task to become an eligible next task.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'User-provided description intended to give more business context about the next task edge or condition.',
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description('User-provided label that is attached to this edge in the UI.'),
      ),
      taskConfigId: v.pipe(v.string(), v.description('ID of the next task.')),
      taskNumber: v.pipe(v.string(), v.description('Task number of the next task.')),
    }),
  ),
  v.description(
    'The task that is next in line to be executed, if the condition specified evaluated to true.',
  ),
)

export type EnterpriseCrmEventbusProtoNextTask = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoNextTaskSchema
>

export const EnterpriseCrmEventbusProtoNextTeardownTaskSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Required. Name of the next teardown task.')),
    }),
  ),
  v.description(
    'The teardown task that is next in line to be executed. We support only sequential execution of teardown tasks (i.e. no branching).',
  ),
)

export type EnterpriseCrmEventbusProtoNextTeardownTask = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoNextTeardownTaskSchema
>

export const EnterpriseCrmEventbusProtoNodeIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      elementIdentifier: v.pipe(v.string(), v.description('Configuration of the edge.')),
      elementType: v.pipe(
        v.picklist(['UNKNOWN_TYPE', 'TASK_CONFIG', 'TRIGGER_CONFIG']),
        v.description('Destination node where the edge ends. It can only be a task config.'),
      ),
    }),
  ),
  v.description('Represents a node identifier (type + id). Next highest id: 3'),
)

export type EnterpriseCrmEventbusProtoNodeIdentifier = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoNodeIdentifierSchema
>

export const EnterpriseCrmEventbusProtoNotificationSchema = v.partial(
  v.object({
    buganizerNotification: EnterpriseCrmEventbusProtoBuganizerNotificationSchema,
    emailAddress: EnterpriseCrmEventbusProtoAddressSchema,
    escalatorQueue: v.string(),
    pubsubTopic: v.string(),
    request: v.pipe(
      EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema,
      v.description(
        'If the out-of-the-box email/pubsub notifications are not suitable and custom logic is required, fire a workflow containing all info needed to notify users to resume execution.',
      ),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoNotification = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoNotificationSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema = v.partial(
  v.object({
    descriptivePhrase: v.pipe(
      v.string(),
      v.description('A short phrase to describe what this parameter contains.'),
    ),
    helpText: v.pipe(
      v.string(),
      v.description(
        'Detailed help text for this parameter containing information not provided elsewhere. For example, instructions on how to migrate from a deprecated parameter.',
      ),
    ),
    hideDefaultValue: v.pipe(
      v.boolean(),
      v.description('Whether the default value is hidden in the UI.'),
    ),
    inputDisplayOption: v.picklist([
      'DEFAULT',
      'STRING_MULTI_LINE',
      'NUMBER_SLIDER',
      'BOOLEAN_TOGGLE',
    ]),
    isHidden: v.pipe(v.boolean(), v.description('Whether this field is hidden in the UI.')),
    label: v.pipe(v.string(), v.description('A user-friendly label for the parameter.')),
    parameterNameOption: v.picklist([
      'DEFAULT_NOT_PARAMETER_NAME',
      'IS_PARAMETER_NAME',
      'KEY_IS_PARAMETER_NAME',
      'VALUE_IS_PARAMETER_NAME',
    ]),
    subSectionLabel: v.pipe(
      v.string(),
      v.description(
        'A user-friendly label for subSection under which the parameter will be displayed.',
      ),
    ),
    uiPlaceholderText: v.pipe(
      v.string(),
      v.description('Placeholder text which will appear in the UI input form for this parameter.'),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoParamSpecEntryConfig = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema = v.partial(
  v.object({
    fullName: v.pipe(
      v.string(),
      v.description(
        'The fully-qualified proto name. This message, for example, would be "enterprise.crm.eventbus.proto.ParamSpecEntry.ProtoDefinition".',
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description("Path to the proto file that contains the message type's definition."),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinition = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema = v.pipe(
  v.partial(
    v.object({
      max: v.pipe(v.number(), v.description('The inclusive maximum of the acceptable range.')),
      min: v.pipe(v.number(), v.description('The inclusive minimum of the acceptable range.')),
    }),
  ),
  v.description('Range used to validate doubles and floats.'),
)

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRange = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema = v.pipe(
  v.partial(
    v.object({
      max: v.pipe(v.string(), v.description('The inclusive maximum of the acceptable range.')),
      min: v.pipe(v.string(), v.description('The inclusive minimum of the acceptable range.')),
    }),
  ),
  v.description('Range used to validate longs and ints.'),
)

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRange = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema = v.pipe(
  v.partial(
    v.object({
      exclusive: v.pipe(
        v.boolean(),
        v.description(
          'Whether the regex matcher is applied exclusively (if true, matching values will be rejected).',
        ),
      ),
      regex: v.pipe(v.string(), v.description('The regex applied to the input value(s).')),
    }),
  ),
  v.description('Rule used to validate strings.'),
)

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegex = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema = v.partial(
  v.object({
    doubleRange: EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema,
    intRange: EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema,
    stringRegex: EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema,
  }),
)

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRule = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema
>

export const EnterpriseCrmEventbusProtoParameterMapFieldSchema = v.pipe(
  v.partial(
    v.object({
      literalValue: v.pipe(
        EnterpriseCrmEventbusProtoParameterValueTypeSchema,
        v.description('Passing a literal value.'),
      ),
      referenceKey: v.pipe(v.string(), v.description('Referencing one of the WF variables.')),
    }),
  ),
  v.description('Field represents either the key or value in an entry.'),
)

export type EnterpriseCrmEventbusProtoParameterMapField = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoParameterMapFieldSchema
>

export const EnterpriseCrmEventbusProtoParameterMapEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: EnterpriseCrmEventbusProtoParameterMapFieldSchema,
      value: EnterpriseCrmEventbusProtoParameterMapFieldSchema,
    }),
  ),
  v.description('Entry is a pair of key and value.'),
)

export type EnterpriseCrmEventbusProtoParameterMapEntry = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoParameterMapEntrySchema
>

export const EnterpriseCrmEventbusProtoParameterMapSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.array(EnterpriseCrmEventbusProtoParameterMapEntrySchema),
      keyType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'STRING_VALUE',
          'INT_VALUE',
          'DOUBLE_VALUE',
          'BOOLEAN_VALUE',
          'PROTO_VALUE',
          'SERIALIZED_OBJECT_VALUE',
          'STRING_ARRAY',
          'INT_ARRAY',
          'DOUBLE_ARRAY',
          'PROTO_ARRAY',
          'PROTO_ENUM',
          'BOOLEAN_ARRAY',
          'PROTO_ENUM_ARRAY',
          'BYTES',
          'BYTES_ARRAY',
          'NON_SERIALIZABLE_OBJECT',
          'JSON_VALUE',
        ]),
        v.description(
          'Option to specify key value type for all entries of the map. If provided then field types for all entries must conform to this.',
        ),
      ),
      valueType: v.picklist([
        'DATA_TYPE_UNSPECIFIED',
        'STRING_VALUE',
        'INT_VALUE',
        'DOUBLE_VALUE',
        'BOOLEAN_VALUE',
        'PROTO_VALUE',
        'SERIALIZED_OBJECT_VALUE',
        'STRING_ARRAY',
        'INT_ARRAY',
        'DOUBLE_ARRAY',
        'PROTO_ARRAY',
        'PROTO_ENUM',
        'BOOLEAN_ARRAY',
        'PROTO_ENUM_ARRAY',
        'BYTES',
        'BYTES_ARRAY',
        'NON_SERIALIZABLE_OBJECT',
        'JSON_VALUE',
      ]),
    }),
  ),
  v.description(
    'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
  ),
)

export type EnterpriseCrmEventbusProtoParameterMap = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoParameterMapSchema
>

export const EnterpriseCrmEventbusProtoScatterResponseSchema = v.partial(
  v.object({
    errorMsg: v.pipe(v.string(), v.description('The error message of the failure if applicable.')),
    executionIds: v.pipe(
      v.array(v.string()),
      v.description('The execution ids of each Subworkflow fired by this scatter.'),
    ),
    isSuccessful: v.pipe(
      v.boolean(),
      v.description(
        'If execution is sync, this is true if the execution passed and false if it failed. If the execution is async, this is true if the WF was fired off successfully, and false if it failed to execute. The success or failure of the subworkflows executed are not captured.',
      ),
    ),
    responseParams: v.pipe(
      v.array(EnterpriseCrmEventbusProtoParameterEntrySchema),
      v.description(
        'A list of all the response parameters in the aggregtorMap stored with the remapped key.',
      ),
    ),
    scatterElement: v.pipe(
      EnterpriseCrmEventbusProtoParameterValueTypeSchema,
      v.description('The element that was scattered for this execution.'),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoScatterResponse = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoScatterResponseSchema
>

export const EnterpriseCrmEventbusProtoSuccessPolicySchema = v.pipe(
  v.partial(
    v.object({
      finalState: v.pipe(
        v.picklist(['UNSPECIFIED', 'SUCCEEDED', 'SUSPENDED']),
        v.description(
          'State to which the execution snapshot status will be set if the task succeeds.',
        ),
      ),
    }),
  ),
  v.description('Policy that dictates the behavior for the task after it completes successfully.'),
)

export type EnterpriseCrmEventbusProtoSuccessPolicy = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoSuccessPolicySchema
>

export const EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema = v.partial(
  v.object({ emailAddress: v.string(), gaiaId: v.string() }),
)

export type EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentity = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema
>

export const EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema = v.pipe(
  v.partial(
    v.object({
      gaiaIdentity: v.pipe(
        EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema,
        v.description('Represents a Gaia identity for a person or service account.'),
      ),
      googleGroup: EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema,
      loasRole: v.string(),
      mdbGroup: v.string(),
    }),
  ),
  v.description('LINT.IfChange'),
)

export type EnterpriseCrmEventbusProtoSuspensionAuthPermissions = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema
>

export const EnterpriseCrmEventbusProtoSuspensionExpirationSchema = v.partial(
  v.object({
    expireAfterMs: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Milliseconds after which the suspension expires, if no action taken.'),
    ),
    liftWhenExpired: v.pipe(
      v.boolean(),
      v.description(
        'Whether the suspension will be REJECTED or LIFTED upon expiration. REJECTED is the default behavior.',
      ),
    ),
    remindAfterMs: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Milliseconds after which the previous suspension action reminder, if any, is sent using the selected notification option, for a suspension which is still PENDING_UNSPECIFIED.',
      ),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoSuspensionExpiration = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoSuspensionExpirationSchema
>

export const EnterpriseCrmEventbusProtoSuspensionConfigSchema = v.partial(
  v.object({
    customMessage: v.pipe(
      v.string(),
      v.description(
        'Optional information to provide recipients of the suspension in addition to the resolution URL, typically containing relevant parameter values from the originating workflow.',
      ),
    ),
    notifications: v.array(EnterpriseCrmEventbusProtoNotificationSchema),
    suspensionExpiration: v.pipe(
      EnterpriseCrmEventbusProtoSuspensionExpirationSchema,
      v.description('Indicates the next steps when no external actions happen on the suspension.'),
    ),
    whoMayResolve: v.pipe(
      v.array(EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema),
      v.description('Identities able to resolve this suspension.'),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoSuspensionConfig = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoSuspensionConfigSchema
>

export const EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema = v.partial(
  v.object({ resolvedBy: v.string(), resolvedByCpi: v.string(), timestamp: v.string() }),
)

export type EnterpriseCrmEventbusProtoSuspensionResolutionInfoAudit = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema
>

export const EnterpriseCrmEventbusProtoSuspensionResolutionInfoSchema = v.partial(
  v.object({
    audit: EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema,
    clientId: v.pipe(v.string(), v.description('The event data user sends as request.')),
    cloudKmsConfig: v.pipe(
      EnterpriseCrmEventbusProtoCloudKmsConfigSchema,
      v.description('KMS info, used by cmek/gmek integration'),
    ),
    createdTimestamp: v.pipe(v.string(), v.description('Auto-generated.')),
    encryptedSuspensionResolutionInfo: v.pipe(
      v.string(),
      v.description('Encrypted SuspensionResolutionInfo'),
    ),
    eventExecutionInfoId: v.pipe(
      v.string(),
      v.description('Required. ID of the associated execution.'),
    ),
    externalTraffic: v.pipe(
      EnterpriseCrmEventbusProtoExternalTrafficSchema,
      v.description('The origin of the suspension for periodic notifications.'),
    ),
    lastModifiedTimestamp: v.pipe(v.string(), v.description('Auto-generated.')),
    product: v.pipe(
      v.picklist(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY']),
      v.description(
        'Which Google product the suspension belongs to. If not set, the suspension belongs to Integration Platform by default.',
      ),
    ),
    status: v.picklist(['PENDING_UNSPECIFIED', 'REJECTED', 'LIFTED', 'CANCELED']),
    suspensionConfig: EnterpriseCrmEventbusProtoSuspensionConfigSchema,
    suspensionId: v.pipe(
      v.string(),
      v.description('Primary key for the SuspensionResolutionInfoTable.'),
    ),
    taskNumber: v.pipe(
      v.string(),
      v.description('Required. Task number of the associated SuspensionTask.'),
    ),
    workflowName: v.pipe(
      v.string(),
      v.description('Required. The name of the originating workflow.'),
    ),
    wrappedDek: v.pipe(v.string(), v.description('Wrapped dek')),
  }),
)

export type EnterpriseCrmEventbusProtoSuspensionResolutionInfo = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoSuspensionResolutionInfoSchema
>

export const EnterpriseCrmEventbusProtoTaskAlertConfigSchema = v.pipe(
  v.partial(
    v.object({
      aggregationPeriod: v.pipe(
        v.string(),
        v.description(
          'The period over which the metric value should be aggregated and evaluated. Format is , where integer should be a positive integer and unit should be one of (s,m,h,d,w) meaning (second, minute, hour, day, week).',
        ),
      ),
      alertDisabled: v.pipe(
        v.boolean(),
        v.description(
          'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this workflow alert.',
        ),
      ),
      alertName: v.pipe(
        v.string(),
        v.description(
          'A name to identify this alert. This will be displayed in the alert subject. If set, this name should be unique in within the scope of the containing workflow.',
        ),
      ),
      clientId: v.pipe(
        v.string(),
        v.description(
          "Client associated with this alert configuration. Must be a client enabled in one of the containing workflow's triggers.",
        ),
      ),
      durationThresholdMs: v.pipe(
        v.string(),
        v.description(
          'Should be specified only for TASK_AVERAGE_DURATION and TASK_PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
        ),
      ),
      errorEnumList: EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema,
      metricType: v.picklist([
        'METRIC_TYPE_UNSPECIFIED',
        'TASK_ERROR_RATE',
        'TASK_WARNING_RATE',
        'TASK_RATE',
        'TASK_AVERAGE_DURATION',
        'TASK_PERCENTILE_DURATION',
      ]),
      numAggregationPeriods: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
        ),
      ),
      onlyFinalAttempt: v.pipe(
        v.boolean(),
        v.description('Only count final task attempts, not retries.'),
      ),
      playbookUrl: v.pipe(
        v.string(),
        v.description('Link to a playbook for resolving the issue that triggered this alert.'),
      ),
      thresholdType: v.pipe(
        v.picklist(['UNSPECIFIED_THRESHOLD_TYPE', 'EXPECTED_MIN', 'EXPECTED_MAX']),
        v.description(
          'The threshold type for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
        ),
      ),
      thresholdValue: v.pipe(
        EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema,
        v.description('The metric value, above or below which the alert should be triggered.'),
      ),
      warningEnumList: EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema,
    }),
  ),
  v.description(
    'Message to be used to configure alerting in the {@code TaskConfig} protos for tasks in an event.',
  ),
)

export type EnterpriseCrmEventbusProtoTaskAlertConfig = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoTaskAlertConfigSchema
>

export const EnterpriseCrmEventbusProtoTaskMetadataAdminSchema = v.pipe(
  v.partial(v.object({ googleGroupEmail: v.string(), userEmail: v.string() })),
  v.description(
    'Admins are owners of a Task, and have all permissions on a particular task identified by the task name. By default, Eventbus periodically scans all task metadata and syncs (adds) any new admins defined here to Zanzibar.',
  ),
)

export type EnterpriseCrmEventbusProtoTaskMetadataAdmin = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoTaskMetadataAdminSchema
>

export const EnterpriseCrmEventbusProtoTaskMetadataSchema = v.pipe(
  v.partial(
    v.object({
      activeTaskName: v.pipe(
        v.string(),
        v.description(
          'The new task name to replace the current task if it is deprecated. Otherwise, it is the same as the current task name.',
        ),
      ),
      admins: v.array(EnterpriseCrmEventbusProtoTaskMetadataAdminSchema),
      category: v.picklist([
        'UNSPECIFIED_CATEGORY',
        'CUSTOM',
        'FLOW_CONTROL',
        'DATA_MANIPULATION',
        'SCRIPTING',
        'CONNECTOR',
        'HIDDEN',
        'CLOUD_SYSTEMS',
        'CUSTOM_TASK_TEMPLATE',
        'TASK_RECOMMENDATIONS',
      ]),
      codeSearchLink: v.pipe(
        v.string(),
        v.description('The Code Search link to the Task Java file.'),
      ),
      defaultJsonValidationOption: v.pipe(
        v.picklist([
          'UNSPECIFIED_JSON_VALIDATION_OPTION',
          'SKIP',
          'PRE_EXECUTION',
          'POST_EXECUTION',
          'PRE_POST_EXECUTION',
        ]),
        v.description(
          "Controls whether JSON workflow parameters are validated against provided schemas before and/or after this task's execution.",
        ),
      ),
      defaultSpec: v.pipe(
        v.string(),
        v.description(
          'Contains the initial configuration of the task with default values set. For now, The string should be compatible to an ASCII-proto format.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('In a few sentences, describe the purpose and usage of the task.'),
      ),
      descriptiveName: v.pipe(
        v.string(),
        v.description(
          'The string name to show on the task list on the Workflow editor screen. This should be a very short, one to two words name for the task. (e.g. "Send Mail")',
        ),
      ),
      docMarkdown: v.pipe(
        v.string(),
        v.description('Snippet of markdown documentation to embed in the RHP for this task.'),
      ),
      externalCategory: v.picklist(['UNSPECIFIED_EXTERNAL_CATEGORY', 'CORE', 'CONNECTORS']),
      externalCategorySequence: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Sequence with which the task in specific category to be displayed in task discovery panel for external users.',
        ),
      ),
      externalDocHtml: v.pipe(
        v.string(),
        v.description('External-facing documention embedded in the RHP for this task.'),
      ),
      externalDocLink: v.pipe(
        v.string(),
        v.description('Doc link for external-facing documentation (separate from g3doc).'),
      ),
      externalDocMarkdown: v.pipe(v.string(), v.description('DEPRECATED: Use external_doc_html.')),
      g3DocLink: v.pipe(
        v.string(),
        v.description('URL to the associated G3 Doc for the task if available'),
      ),
      iconLink: v.pipe(
        v.string(),
        v.description(
          'URL to gstatic image icon for this task. This icon shows up on the task list panel along with the task name in the Workflow Editor screen. Use the 24p, 2x, gray color icon image format.',
        ),
      ),
      isDeprecated: v.pipe(
        v.boolean(),
        v.description('The deprecation status of the current task. Default value is false;'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The actual class name or the annotated name of the task. Task Author should initialize this field with value from the getName() method of the Task class.',
        ),
      ),
      standaloneExternalDocHtml: v.pipe(
        v.string(),
        v.description(
          'External-facing documention for standalone IP in pantheon embedded in the RHP for this task. Non null only if different from external_doc_html',
        ),
      ),
      status: v.pipe(
        v.picklist(['UNSPECIFIED_STATUS', 'DEFAULT_INACTIVE', 'ACTIVE']),
        v.description(
          'Allows author to indicate if the task is ready to use or not. If not set, then it will default to INACTIVE.',
        ),
      ),
      system: v.picklist([
        'UNSPECIFIED_SYSTEM',
        'GENERIC',
        'BUGANIZER',
        'SALESFORCE',
        'CLOUD_SQL',
        'PLX',
        'SHEETS',
        'GOOGLE_GROUPS',
        'EMAIL',
        'SPANNER',
        'DATA_BRIDGE',
      ]),
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'A set of tags that pertain to a particular task. This can be used to improve the searchability of tasks with several names ("REST Caller" vs. "Call REST Endpoint") or to help users find tasks based on related words.',
        ),
      ),
    }),
  ),
  v.description('TaskMetadata are attributes that are associated to every common Task we have.'),
)

export type EnterpriseCrmEventbusProtoTaskMetadata = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoTaskMetadataSchema
>

export const EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema = v.pipe(
  v.partial(
    v.object({
      moduleId: v.pipe(
        v.picklist([
          'UNSPECIFIED_TASK_MODULE',
          'LABEL',
          'ERROR_HANDLING',
          'TASK_PARAM_TABLE',
          'TASK_PARAM_FORM',
          'PRECONDITION',
          'SCRIPT_EDITOR',
          'RPC',
          'TASK_SUMMARY',
          'SUSPENSION',
          'RPC_TYPED',
          'SUB_WORKFLOW',
          'APPS_SCRIPT_NAVIGATOR',
          'SUB_WORKFLOW_FOR_EACH_LOOP',
          'FIELD_MAPPING',
          'README',
          'REST_CALLER',
          'SUB_WORKFLOW_SCATTER_GATHER',
          'CLOUD_SQL',
          'GENERIC_CONNECTOR_TASK',
        ]),
        v.description('ID of the config module.'),
      ),
    }),
  ),
  v.description('Task author would use this type to configure a config module.'),
)

export type EnterpriseCrmEventbusProtoTaskUiModuleConfig = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema
>

export const EnterpriseCrmEventbusProtoTaskUiConfigSchema = v.pipe(
  v.partial(
    v.object({
      taskUiModuleConfigs: v.pipe(
        v.array(EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema),
        v.description('Configurations of included config modules.'),
      ),
    }),
  ),
  v.description(
    'Task authors would use this type to configure the UI for a particular task by specifying what UI config modules should be included to compose the UI. Learn more about config module framework:',
  ),
)

export type EnterpriseCrmEventbusProtoTaskUiConfig = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoTaskUiConfigSchema
>

export const EnterpriseCrmEventbusProtoTeardownTaskConfigSchema = v.partial(
  v.object({
    creatorEmail: v.pipe(v.string(), v.description("The creator's email address.")),
    name: v.pipe(
      v.string(),
      v.description(
        'Required. Unique identifier of the teardown task within this Config. We use this field as the identifier to find next teardown tasks.',
      ),
    ),
    nextTeardownTask: EnterpriseCrmEventbusProtoNextTeardownTaskSchema,
    parameters: v.pipe(
      EnterpriseCrmEventbusProtoEventParametersSchema,
      v.description('The parameters the user can pass to this task.'),
    ),
    properties: EnterpriseCrmEventbusProtoEventBusPropertiesSchema,
    teardownTaskImplementationClassName: v.pipe(
      v.string(),
      v.description('Required. Implementation class name.'),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoTeardownTaskConfig = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoTeardownTaskConfigSchema
>

export const EnterpriseCrmEventbusProtoTeardownSchema = v.partial(
  v.object({
    teardownTaskConfigs: v.pipe(
      v.array(EnterpriseCrmEventbusProtoTeardownTaskConfigSchema),
      v.description('Required.'),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoTeardown = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoTeardownSchema
>

export const EnterpriseCrmEventbusProtoTriggerCriteriaSchema = v.partial(
  v.object({
    condition: v.pipe(
      v.string(),
      v.description(
        "Required. Standard filter expression, when true the workflow will be executed. If there's no trigger_criteria_task_implementation_class_name specified, the condition will be validated directly.",
      ),
    ),
    parameters: v.pipe(
      EnterpriseCrmEventbusProtoEventParametersSchema,
      v.description('Optional. To be used in TaskConfig for the implementation class.'),
    ),
    triggerCriteriaTaskImplementationClassName: v.pipe(
      v.string(),
      v.description(
        'Optional. Implementation class name. The class should implement the “TypedTask” interface.',
      ),
    ),
  }),
)

export type EnterpriseCrmEventbusProtoTriggerCriteria = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoTriggerCriteriaSchema
>

export const EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema = v.pipe(
  v.partial(
    v.object({
      aggregationPeriod: v.pipe(
        v.string(),
        v.description(
          'For an EXPECTED_MIN threshold, this aggregation_period must be lesser than 24 hours.',
        ),
      ),
      alertDisabled: v.pipe(
        v.boolean(),
        v.description(
          'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this workflow alert.',
        ),
      ),
      alertName: v.pipe(
        v.string(),
        v.description(
          'A name to identify this alert. This will be displayed in the alert subject. If set, this name should be unique within the scope of the workflow.',
        ),
      ),
      clientId: v.pipe(
        v.string(),
        v.description('Client associated with this alert configuration.'),
      ),
      durationThresholdMs: v.pipe(
        v.string(),
        v.description(
          'Should be specified only for *AVERAGE_DURATION and *PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
        ),
      ),
      errorEnumList: EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema,
      metricType: v.picklist([
        'METRIC_TYPE_UNSPECIFIED',
        'EVENT_ERROR_RATE',
        'EVENT_WARNING_RATE',
        'TASK_ERROR_RATE',
        'TASK_WARNING_RATE',
        'TASK_RATE',
        'EVENT_RATE',
        'EVENT_AVERAGE_DURATION',
        'EVENT_PERCENTILE_DURATION',
        'TASK_AVERAGE_DURATION',
        'TASK_PERCENTILE_DURATION',
      ]),
      numAggregationPeriods: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
        ),
      ),
      onlyFinalAttempt: v.pipe(
        v.boolean(),
        v.description(
          'For either events or tasks, depending on the type of alert, count only final attempts, not retries.',
        ),
      ),
      playbookUrl: v.pipe(
        v.string(),
        v.description('Link to a playbook for resolving the issue that triggered this alert.'),
      ),
      thresholdType: v.pipe(
        v.picklist(['UNSPECIFIED_THRESHOLD_TYPE', 'EXPECTED_MIN', 'EXPECTED_MAX']),
        v.description(
          'The threshold type, whether lower(expected_min) or upper(expected_max), for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
        ),
      ),
      thresholdValue: v.pipe(
        EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema,
        v.description('The metric value, above or below which the alert should be triggered.'),
      ),
      warningEnumList: EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema,
    }),
  ),
  v.description(
    'Message to be used to configure custom alerting in the {@code EventConfig} protos for an event.',
  ),
)

export type EnterpriseCrmEventbusProtoWorkflowAlertConfig = v.InferOutput<
  typeof EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema
>

export const EnterpriseCrmEventbusStatsDimensionsSchema = v.partial(
  v.object({
    clientId: v.string(),
    enumFilterType: v.pipe(
      v.picklist(['DEFAULT_INCLUSIVE', 'EXCLUSIVE']),
      v.description('Whether to include or exclude the enums matching the regex.'),
    ),
    errorEnumString: v.string(),
    retryAttempt: v.picklist(['UNSPECIFIED', 'FINAL', 'RETRYABLE', 'CANCELED']),
    taskName: v.string(),
    taskNumber: v.string(),
    triggerId: v.pipe(
      v.string(),
      v.description(
        'Stats have been or will be aggregated on set fields for any semantically-meaningful combination.',
      ),
    ),
    warningEnumString: v.string(),
    workflowId: v.string(),
    workflowName: v.string(),
  }),
)

export type EnterpriseCrmEventbusStatsDimensions = v.InferOutput<
  typeof EnterpriseCrmEventbusStatsDimensionsSchema
>

export const EnterpriseCrmEventbusStatsSchema = v.pipe(
  v.partial(
    v.object({
      dimensions: v.pipe(
        EnterpriseCrmEventbusStatsDimensionsSchema,
        v.description('Dimensions that these stats have been aggregated on.'),
      ),
      durationInSeconds: v.pipe(v.number(), v.description('Average duration in seconds.')),
      errorRate: v.pipe(v.number(), v.description('Average error rate.')),
      qps: v.pipe(v.number(), v.description('Queries per second.')),
      warningRate: v.pipe(v.number(), v.description('Average warning rate.')),
    }),
  ),
  v.description('Stats for the requested dimensions: QPS, duration, and error/warning rate'),
)

export type EnterpriseCrmEventbusStats = v.InferOutput<typeof EnterpriseCrmEventbusStatsSchema>

export const EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema = v.partial(
  v.object({ booleanValues: v.array(v.boolean()) }),
)

export type EnterpriseCrmFrontendsEventbusProtoBooleanParameterArray = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema = v.partial(
  v.object({ doubleValues: v.array(v.number()) }),
)

export type EnterpriseCrmFrontendsEventbusProtoDoubleParameterArray = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema = v.partial(
  v.object({ intValues: v.array(v.string()) }),
)

export type EnterpriseCrmFrontendsEventbusProtoIntParameterArray = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema = v.partial(
  v.object({
    protoValues: v.array(
      v.record(
        v.string(),
        v.pipe(
          v.any(),
          v.description('Properties of the object. Contains field @type with type URL.'),
        ),
      ),
    ),
  }),
)

export type EnterpriseCrmFrontendsEventbusProtoProtoParameterArray = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema = v.partial(
  v.object({ objectValue: v.string() }),
)

export type EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameter = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema
>

export const EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema = v.partial(
  v.object({ stringValues: v.array(v.string()) }),
)

export type EnterpriseCrmFrontendsEventbusProtoStringParameterArray = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema = v.pipe(
  v.partial(
    v.object({
      booleanArray: EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema,
      booleanValue: v.boolean(),
      doubleArray: EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema,
      doubleValue: v.number(),
      intArray: EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema,
      intValue: v.string(),
      jsonValue: v.string(),
      protoArray: EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema,
      protoValue: v.record(
        v.string(),
        v.pipe(
          v.any(),
          v.description('Properties of the object. Contains field @type with type URL.'),
        ),
      ),
      serializedObjectValue: EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema,
      stringArray: EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema,
      stringValue: v.string(),
    }),
  ),
  v.description('To support various types of parameter values. Next available id: 14'),
)

export type EnterpriseCrmFrontendsEventbusProtoParameterValueType = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema = v.pipe(
  v.partial(
    v.object({
      dataType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'STRING_VALUE',
          'INT_VALUE',
          'DOUBLE_VALUE',
          'BOOLEAN_VALUE',
          'PROTO_VALUE',
          'SERIALIZED_OBJECT_VALUE',
          'STRING_ARRAY',
          'INT_ARRAY',
          'DOUBLE_ARRAY',
          'PROTO_ARRAY',
          'PROTO_ENUM',
          'BOOLEAN_ARRAY',
          'PROTO_ENUM_ARRAY',
          'BYTES',
          'BYTES_ARRAY',
          'NON_SERIALIZABLE_OBJECT',
          'JSON_VALUE',
        ]),
        v.description('Explicitly getting the type of the parameter.'),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the workflow definition.',
        ),
      ),
      value: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema,
        v.description(
          'Values for the defined keys. Each value can either be string, int, double or any proto message.',
        ),
      ),
    }),
  ),
  v.description('Key-value pair of EventBus parameters.'),
)

export type EnterpriseCrmFrontendsEventbusProtoParameterEntry = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventParametersSchema = v.pipe(
  v.partial(
    v.object({
      parameters: v.pipe(
        v.array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema),
        v.description(
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same workflow execution.',
        ),
      ),
    }),
  ),
  v.description(
    'LINT.IfChange This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus. Please see',
  ),
)

export type EnterpriseCrmFrontendsEventbusProtoEventParameters = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoEventParametersSchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema = v.partial(
  v.object({
    checkpointTaskNumber: v.pipe(
      v.string(),
      v.description(
        'Indicates "right after which checkpoint task\'s execution" this snapshot is taken.',
      ),
    ),
    conditionResults: v.pipe(
      v.array(EnterpriseCrmEventbusProtoConditionResultSchema),
      v.description('All of the computed conditions that been calculated.'),
    ),
    diffParams: v.pipe(
      EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
      v.description('The parameters in Event object that differs from last snapshot.'),
    ),
    eventExecutionInfoId: v.pipe(
      v.string(),
      v.description('Points to the event execution info this snapshot belongs to.'),
    ),
    eventExecutionSnapshotId: v.pipe(
      v.string(),
      v.description('Auto-generated. Used as primary key for EventExecutionSnapshots table.'),
    ),
    eventExecutionSnapshotMetadata:
      EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema,
    eventParams: v.pipe(
      EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
      v.description('The parameters in Event object.'),
    ),
    snapshotTime: v.pipe(v.string(), v.description('Indicates when this snapshot is taken.')),
    taskExecutionDetails: v.pipe(
      v.array(EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema),
      v.description('All of the task execution details at the given point of time.'),
    ),
    taskName: v.pipe(
      v.string(),
      v.description('The task name associated with this snapshot. Could be empty.'),
    ),
  }),
)

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshot = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      eventAttemptStats: v.array(
        EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema,
      ),
      eventExecutionSnapshot: v.pipe(
        v.array(EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema),
        v.description(
          'After snapshot migration, this field will no longer be populated, but old execution snapshots will still be accessible.',
        ),
      ),
      eventExecutionState: v.pipe(
        v.picklist([
          'UNSPECIFIED',
          'ON_HOLD',
          'IN_PROCESS',
          'SUCCEEDED',
          'FAILED',
          'CANCELED',
          'RETRY_ON_HOLD',
          'SUSPENDED',
        ]),
        v.description('The execution state of this event.'),
      ),
      eventRetriesFromBeginningCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Indicates the number of times the execution has restarted from the beginning.',
        ),
      ),
      logFilePath: v.pipe(
        v.string(),
        v.description('The log file path (aka. cns address) for this event.'),
      ),
      networkAddress: v.pipe(
        v.string(),
        v.description(
          'The network address (aka. bns address) that indicates where the event executor is running.',
        ),
      ),
      nextExecutionTime: v.pipe(
        v.string(),
        v.description(
          'Next scheduled execution time in case the execution status was RETRY_ON_HOLD.',
        ),
      ),
      ryeLockUnheldCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Used internally and shouldn't be exposed to users. A counter for the cron job to record how many times this event is in in_process state but don't have a lock consecutively/",
        ),
      ),
    }),
  ),
  v.description(
    'Contains the details of the execution info of this event: this includes the tasks execution details plus the event execution statistics. Next available id: 10',
  ),
)

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionDetails = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.pipe(v.string(), v.description('The event data user sends as request.')),
      createTime: v.pipe(v.string(), v.description('Auto-generated.')),
      errorCode: v.pipe(CrmlogErrorCodeSchema, v.description('Final error-code if event failed.')),
      errors: v.pipe(
        v.array(EnterpriseCrmEventbusProtoErrorDetailSchema),
        v.description(
          'Errors, warnings, and informationals associated with the workflow/task. The order in which the errors were added by the workflow/task is maintained.',
        ),
      ),
      eventExecutionDetails: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema,
        v.description('The execution info about this event.'),
      ),
      eventExecutionInfoId: v.pipe(v.string(), v.description('Auto-generated primary key.')),
      executionTraceInfo: v.pipe(
        EnterpriseCrmEventbusProtoExecutionTraceInfoSchema,
        v.description('Execution trace info to aggregate parent-child executions.'),
      ),
      lastModifiedTime: v.pipe(v.string(), v.description('Auto-generated.')),
      postMethod: v.pipe(
        v.picklist([
          'UNSPECIFIED',
          'POST',
          'POST_TO_QUEUE',
          'SCHEDULE',
          'POST_BY_EVENT_CONFIG_ID',
          'POST_WITH_EVENT_DETAILS',
        ]),
        v.description('The ways user posts this event.'),
      ),
      product: v.pipe(
        v.picklist(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY']),
        v.description(
          'Which Google product the execution_info belongs to. If not set, the execution_info belongs to Integration Platform by default.',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description('Optional. This is used to de-dup incoming request.'),
      ),
      requestParams: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
        v.description('Event parameters come in as part of the request.'),
      ),
      responseParams: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
        v.description('Event parameters come out as part of the response.'),
      ),
      snapshotNumber: v.pipe(v.string(), v.description('Workflow snapshot number.')),
      tenant: v.pipe(
        v.string(),
        v.description(
          'Tenant this event is created. Used to reschedule the event to correct tenant.',
        ),
      ),
      triggerId: v.pipe(
        v.string(),
        v.description(
          'The trigger id of the workflow trigger config. If both trigger_id and client_id is present, the workflow is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
        ),
      ),
      workflowId: v.pipe(
        v.string(),
        v.description('Required. Pointer to the workflow it is executing.'),
      ),
      workflowName: v.pipe(v.string(), v.description('Name of the workflow.')),
      workflowRetryBackoffIntervalSeconds: v.pipe(
        v.string(),
        v.description(
          'Time interval in seconds to schedule retry of workflow in manifold when workflow is already running',
        ),
      ),
    }),
  ),
  v.description(
    'Contains all the execution details for a workflow instance. Next available id: 24',
  ),
)

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionInfo = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema = v.pipe(
  v.partial(
    v.object({
      className: v.pipe(
        v.string(),
        v.description(
          'The FQCN of the Java object this represents. A string, for example, would be "java.lang.String". If this is "java.lang.Object", the parameter can be of any type.',
        ),
      ),
      collectionElementClassName: v.pipe(
        v.string(),
        v.description(
          'If it is a collection of objects, this would be the FCQN of every individual element in the collection. If this is "java.lang.Object", the parameter is a collection of any type.',
        ),
      ),
      config: v.pipe(
        EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema,
        v.description('Optional fields, such as help text and other useful info.'),
      ),
      dataType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'STRING_VALUE',
          'INT_VALUE',
          'DOUBLE_VALUE',
          'BOOLEAN_VALUE',
          'PROTO_VALUE',
          'SERIALIZED_OBJECT_VALUE',
          'STRING_ARRAY',
          'INT_ARRAY',
          'DOUBLE_ARRAY',
          'PROTO_ARRAY',
          'PROTO_ENUM',
          'BOOLEAN_ARRAY',
          'PROTO_ENUM_ARRAY',
          'BYTES',
          'BYTES_ARRAY',
          'NON_SERIALIZABLE_OBJECT',
          'JSON_VALUE',
        ]),
        v.description('The data type of the parameter.'),
      ),
      defaultValue: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema,
        v.description(
          'Default values for the defined keys. Each value can either be string, int, double or any proto message or a serialized object.',
        ),
      ),
      isDeprecated: v.pipe(
        v.boolean(),
        v.description(
          'If set, this entry is deprecated, so further use of this parameter should be prohibited.',
        ),
      ),
      isOutput: v.boolean(),
      jsonSchema: v.pipe(
        v.string(),
        v.description('If the data_type is JSON_VALUE, then this will define its schema.'),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given task. These parameters must be predefined in the workflow definition.',
        ),
      ),
      protoDef: v.pipe(
        EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema,
        v.description('Populated if this represents a proto or proto array.'),
      ),
      required: v.pipe(
        v.boolean(),
        v.description('If set, the user must provide an input value for this parameter.'),
      ),
      validationRule: v.pipe(
        EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema,
        v.description(
          'Rule used to validate inputs (individual values and collection elements) for this parameter.',
        ),
      ),
    }),
  ),
  v.description('Key-value pair of EventBus task parameters. Next id: 13'),
)

export type EnterpriseCrmFrontendsEventbusProtoParamSpecEntry = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema = v.partial(
  v.object({ parameters: v.array(EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema) }),
)

export type EnterpriseCrmFrontendsEventbusProtoParamSpecsMessage = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema = v.pipe(
  v.partial(
    v.object({
      literalValue: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema,
        v.description('Passing a literal value.'),
      ),
      referenceKey: v.pipe(v.string(), v.description('Referencing one of the WF variables.')),
    }),
  ),
  v.description('Field represents either the key or value in an entry.'),
)

export type EnterpriseCrmFrontendsEventbusProtoParameterMapField = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema,
      value: EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema,
    }),
  ),
  v.description('Entry is a pair of key and value.'),
)

export type EnterpriseCrmFrontendsEventbusProtoParameterMapEntry = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterMapSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.array(EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema),
      keyType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'STRING_VALUE',
          'INT_VALUE',
          'DOUBLE_VALUE',
          'BOOLEAN_VALUE',
          'PROTO_VALUE',
          'SERIALIZED_OBJECT_VALUE',
          'STRING_ARRAY',
          'INT_ARRAY',
          'DOUBLE_ARRAY',
          'PROTO_ARRAY',
          'PROTO_ENUM',
          'BOOLEAN_ARRAY',
          'PROTO_ENUM_ARRAY',
          'BYTES',
          'BYTES_ARRAY',
          'NON_SERIALIZABLE_OBJECT',
          'JSON_VALUE',
        ]),
        v.description(
          'Option to specify key value type for all entries of the map. If provided then field types for all entries must conform to this.',
        ),
      ),
      valueType: v.picklist([
        'DATA_TYPE_UNSPECIFIED',
        'STRING_VALUE',
        'INT_VALUE',
        'DOUBLE_VALUE',
        'BOOLEAN_VALUE',
        'PROTO_VALUE',
        'SERIALIZED_OBJECT_VALUE',
        'STRING_ARRAY',
        'INT_ARRAY',
        'DOUBLE_ARRAY',
        'PROTO_ARRAY',
        'PROTO_ENUM',
        'BOOLEAN_ARRAY',
        'PROTO_ENUM_ARRAY',
        'BYTES',
        'BYTES_ARRAY',
        'NON_SERIALIZABLE_OBJECT',
        'JSON_VALUE',
      ]),
    }),
  ),
  v.description(
    'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
  ),
)

export type EnterpriseCrmFrontendsEventbusProtoParameterMap = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapSchema
>

export const EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema = v.pipe(
  v.partial(
    v.object({
      parameters: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
        v.description('Optional. The customized parameters the user can pass to this task.'),
      ),
      rollbackTaskImplementationClassName: v.pipe(
        v.string(),
        v.description(
          'Required. This is the name of the task that needs to be executed upon rollback of this task.',
        ),
      ),
      taskNumbersToRollback: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. These are the tasks numbers of the tasks whose `rollback_strategy.rollback_task_implementation_class_name` needs to be executed upon failure of this task.',
        ),
      ),
    }),
  ),
  v.description('Next available id: 4'),
)

export type EnterpriseCrmFrontendsEventbusProtoRollbackStrategy = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema
>

export const EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema = v.pipe(
  v.partial(
    v.object({
      disabledForVpcSc: v.pipe(
        v.boolean(),
        v.description('True if the task has conflict with vpcsc'),
      ),
      metadata: v.pipe(
        EnterpriseCrmEventbusProtoTaskMetadataSchema,
        v.description('Metadata inclueds the task name, author and so on.'),
      ),
      paramSpecs: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema,
        v.description(
          'Declarations for inputs/outputs for a TypedTask. This is also associated with the METADATA mask.',
        ),
      ),
      stats: v.pipe(
        EnterpriseCrmEventbusStatsSchema,
        v.description('Deprecated - statistics from the Monarch query.'),
      ),
      taskType: v.pipe(
        v.picklist(['TASK', 'ASIS_TEMPLATE', 'IO_TEMPLATE']),
        v.description('Defines the type of the task'),
      ),
      uiConfig: v.pipe(
        EnterpriseCrmEventbusProtoTaskUiConfigSchema,
        v.description('UI configuration for this task Also associated with the METADATA mask.'),
      ),
    }),
  ),
  v.description("Contains a task's metadata and associated information. Next available id: 7"),
)

export type EnterpriseCrmFrontendsEventbusProtoTaskEntity = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema
>

export const EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema = v.pipe(
  v.partial(
    v.object({
      alertConfigs: v.pipe(
        v.array(EnterpriseCrmEventbusProtoTaskAlertConfigSchema),
        v.description(
          'Alert configurations on error rate, warning rate, number of runs, durations, etc.',
        ),
      ),
      createTime: v.pipe(v.string(), v.description('Auto-generated.')),
      creatorEmail: v.pipe(
        v.string(),
        v.description("The creator's email address. Auto-generated from the user's email."),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'User-provided description intended to give more business context about the task.',
        ),
      ),
      disableStrictTypeValidation: v.pipe(
        v.boolean(),
        v.description(
          'If this config contains a TypedTask, allow validation to succeed if an input is read from the output of another TypedTask whose output type is declared as a superclass of the requested input type. For instance, if the previous task declares an output of type Message, any task with this flag enabled will pass validation when attempting to read any proto Message type from the resultant Event parameter.',
        ),
      ),
      errorCatcherId: v.pipe(
        v.string(),
        v.description(
          'Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
        ),
      ),
      externalTaskType: v.picklist(['EXTERNAL_TASK_TYPE_UNSPECIFIED', 'NORMAL_TASK', 'ERROR_TASK']),
      failurePolicy: v.pipe(
        EnterpriseCrmEventbusProtoFailurePolicySchema,
        v.description(
          'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for asynchronous calls to Eventbus alone (Post To Queue, Schedule etc.).',
        ),
      ),
      incomingEdgeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of edges leading into this TaskConfig.'),
      ),
      jsonValidationOption: v.pipe(
        v.picklist([
          'UNSPECIFIED_JSON_VALIDATION_OPTION',
          'SKIP',
          'PRE_EXECUTION',
          'POST_EXECUTION',
          'PRE_POST_EXECUTION',
        ]),
        v.description('If set, overrides the option configured in the Task implementation class.'),
      ),
      label: v.pipe(
        v.string(),
        v.description('User-provided label that is attached to this TaskConfig in the UI.'),
      ),
      lastModifiedTime: v.pipe(v.string(), v.description('Auto-generated.')),
      nextTasks: v.pipe(
        v.array(EnterpriseCrmEventbusProtoNextTaskSchema),
        v.description(
          'The set of tasks that are next in line to be executed as per the execution graph defined for the parent event, specified by `event_config_id`. Each of these next tasks are executed only if the condition associated with them evaluates to true.',
        ),
      ),
      nextTasksExecutionPolicy: v.pipe(
        v.picklist(['UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH']),
        v.description(
          'The policy dictating the execution of the next set of tasks for the current task.',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema),
        v.description('The customized parameters the user can pass to this task.'),
      ),
      position: v.pipe(
        EnterpriseCrmEventbusProtoCoordinateSchema,
        v.description(
          'Optional. Informs the front-end application where to draw this task config on the UI.',
        ),
      ),
      precondition: v.pipe(
        v.string(),
        v.description(
          'Optional. Standard filter expression evaluated before execution. Independent of other conditions and tasks. Can be used to enable rollout. e.g. "rollout(5)" will only allow 5% of incoming traffic to task.',
        ),
      ),
      preconditionLabel: v.pipe(
        v.string(),
        v.description('Optional. User-provided label that is attached to precondition in the UI.'),
      ),
      rollbackStrategy: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema,
        v.description(
          'Optional. Contains information about what needs to be done upon failure (either a permanent error or after it has been retried too many times).',
        ),
      ),
      successPolicy: v.pipe(
        EnterpriseCrmEventbusProtoSuccessPolicySchema,
        v.description('Determines what action to take upon successful task completion.'),
      ),
      synchronousCallFailurePolicy: v.pipe(
        EnterpriseCrmEventbusProtoFailurePolicySchema,
        v.description(
          'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for synchronous calls to Eventbus alone (Post).',
        ),
      ),
      taskEntity: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema,
        v.description('Copy of the task entity that this task config is an instance of.'),
      ),
      taskExecutionStrategy: v.pipe(
        v.picklist([
          'WHEN_ALL_SUCCEED',
          'WHEN_ANY_SUCCEED',
          'WHEN_ALL_TASKS_AND_CONDITIONS_SUCCEED',
        ]),
        v.description('The policy dictating the execution strategy of this task.'),
      ),
      taskName: v.pipe(v.string(), v.description('The name for the task.')),
      taskNumber: v.pipe(
        v.string(),
        v.description(
          'REQUIRED: the identifier of this task within its parent event config, specified by the client. This should be unique among all the tasks belong to the same event config. We use this field as the identifier to find next tasks (via field `next_tasks.task_number`).',
        ),
      ),
      taskSpec: v.pipe(
        v.string(),
        v.description(
          'A string template that allows user to configure task parameters (with either literal default values or tokens which will be resolved at execution time) for the task. It will eventually replace the old "parameters" field.',
        ),
      ),
      taskTemplateName: v.pipe(
        v.string(),
        v.description('Used to define task-template name if task is of type task-template'),
      ),
      taskType: v.pipe(
        v.picklist(['TASK', 'ASIS_TEMPLATE', 'IO_TEMPLATE']),
        v.description('Defines the type of the task'),
      ),
    }),
  ),
  v.description(
    'The task configuration details. This is not the implementation of Task. There might be multiple TaskConfigs for the same Task.',
  ),
)

export type EnterpriseCrmFrontendsEventbusProtoTaskConfig = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema
>

export const EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema = v.pipe(
  v.partial(
    v.object({
      alertConfig: v.pipe(
        v.array(EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema),
        v.description(
          'An alert threshold configuration for the [trigger + client + workflow] tuple. If these values are not specified in the trigger config, default values will be populated by the system. Note that there must be exactly one alert threshold configured per [client + trigger + workflow] when published.',
        ),
      ),
      cloudSchedulerConfig: EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema,
      description: v.pipe(
        v.string(),
        v.description(
          'User-provided description intended to give more business context about the task.',
        ),
      ),
      enabledClients: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The list of client ids which are enabled to execute the workflow using this trigger. In other words, these clients have the workflow execution privledges for this trigger. For API trigger, the client id in the incoming request is validated against the list of enabled clients. For non-API triggers, one workflow execution is triggered on behalf of each enabled client.',
        ),
      ),
      errorCatcherId: v.pipe(
        v.string(),
        v.description(
          'Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
        ),
      ),
      label: v.pipe(v.string(), v.description('The user created label for a particular trigger.')),
      nextTasksExecutionPolicy: v.pipe(
        v.picklist(['UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH']),
        v.description('Dictates how next tasks will be executed.'),
      ),
      pauseWorkflowExecutions: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If set to true, any upcoming requests for this trigger config will be paused and the executions will be resumed later when the flag is reset. The workflow to which this trigger config belongs has to be in ACTIVE status for the executions to be paused or resumed.',
        ),
      ),
      position: v.pipe(
        EnterpriseCrmEventbusProtoCoordinateSchema,
        v.description(
          'Optional. Informs the front-end application where to draw this trigger config on the UI.',
        ),
      ),
      properties: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Configurable properties of the trigger, not to be confused with workflow parameters. E.g. "name" is a property for API triggers and "subscription" is a property for Cloud Pubsub triggers.',
        ),
      ),
      startTasks: v.pipe(
        v.array(EnterpriseCrmEventbusProtoNextTaskSchema),
        v.description(
          'Set of tasks numbers from where the workflow execution is started by this trigger. If this is empty, then workflow is executed with default start tasks. In the list of start tasks, none of two tasks can have direct ancestor-descendant relationships (i.e. in a same workflow execution graph).',
        ),
      ),
      triggerCriteria: v.pipe(
        EnterpriseCrmEventbusProtoTriggerCriteriaSchema,
        v.description(
          'Optional. When set, Eventbus will run the task specified in the trigger_criteria and validate the result using the trigger_criteria.condition, and only execute the workflow when result is true.',
        ),
      ),
      triggerId: v.pipe(v.string(), v.description('The backend trigger ID.')),
      triggerNumber: v.pipe(
        v.string(),
        v.description(
          'Required. A number to uniquely identify each trigger config within the workflow on UI.',
        ),
      ),
      triggerType: v.picklist([
        'UNKNOWN',
        'CLOUD_PUBSUB',
        'GOOPS',
        'SFDC_SYNC',
        'CRON',
        'API',
        'MANIFOLD_TRIGGER',
        'DATALAYER_DATA_CHANGE',
        'SFDC_CHANNEL',
        'CLOUD_PUBSUB_EXTERNAL',
        'SFDC_CDC_CHANNEL',
        'SFDC_PLATFORM_EVENTS_CHANNEL',
        'CLOUD_SCHEDULER',
      ]),
    }),
  ),
  v.description('Configuration detail of a trigger. Next available id: 19'),
)

export type EnterpriseCrmFrontendsEventbusProtoTriggerConfig = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema
>

type EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntryType = {
  attributes?: v.InferOutput<typeof EnterpriseCrmEventbusProtoAttributesSchema> | undefined
  children?: EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntryType[] | undefined
  dataType?:
    | 'DATA_TYPE_UNSPECIFIED'
    | 'STRING_VALUE'
    | 'INT_VALUE'
    | 'DOUBLE_VALUE'
    | 'BOOLEAN_VALUE'
    | 'PROTO_VALUE'
    | 'SERIALIZED_OBJECT_VALUE'
    | 'STRING_ARRAY'
    | 'INT_ARRAY'
    | 'DOUBLE_ARRAY'
    | 'PROTO_ARRAY'
    | 'PROTO_ENUM'
    | 'BOOLEAN_ARRAY'
    | 'PROTO_ENUM_ARRAY'
    | 'BYTES'
    | 'BYTES_ARRAY'
    | 'NON_SERIALIZABLE_OBJECT'
    | 'JSON_VALUE'
    | undefined
  defaultValue?:
    | v.InferOutput<typeof EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema>
    | undefined
  inOutType?: 'IN_OUT_TYPE_UNSPECIFIED' | 'IN' | 'OUT' | 'IN_OUT' | undefined
  isTransient?: boolean | undefined
  jsonSchema?: string | undefined
  key?: string | undefined
  name?: string | undefined
  producedBy?: v.InferOutput<typeof EnterpriseCrmEventbusProtoNodeIdentifierSchema> | undefined
  producer?: string | undefined
  protoDefName?: string | undefined
  protoDefPath?: string | undefined
}

export const EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema: v.GenericSchema<EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntryType> =
  v.partial(
    v.object({
      attributes: v.pipe(
        EnterpriseCrmEventbusProtoAttributesSchema,
        v.description('Metadata information about the parameters.'),
      ),
      children: v.pipe(
        v.array(v.lazy(() => EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema)),
        v.description(
          'Child parameters nested within this parameter. This field only applies to protobuf parameters',
        ),
      ),
      dataType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'STRING_VALUE',
          'INT_VALUE',
          'DOUBLE_VALUE',
          'BOOLEAN_VALUE',
          'PROTO_VALUE',
          'SERIALIZED_OBJECT_VALUE',
          'STRING_ARRAY',
          'INT_ARRAY',
          'DOUBLE_ARRAY',
          'PROTO_ARRAY',
          'PROTO_ENUM',
          'BOOLEAN_ARRAY',
          'PROTO_ENUM_ARRAY',
          'BYTES',
          'BYTES_ARRAY',
          'NON_SERIALIZABLE_OBJECT',
          'JSON_VALUE',
        ]),
        v.description('The data type of the parameter.'),
      ),
      defaultValue: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema,
        v.description(
          'Default values for the defined keys. Each value can either be string, int, double or any proto message or a serialized object.',
        ),
      ),
      inOutType: v.pipe(
        v.picklist(['IN_OUT_TYPE_UNSPECIFIED', 'IN', 'OUT', 'IN_OUT']),
        v.description('Specifies the input/output type for the parameter.'),
      ),
      isTransient: v.pipe(
        v.boolean(),
        v.description('Whether this parameter is a transient parameter.'),
      ),
      jsonSchema: v.pipe(
        v.string(),
        v.description(
          'This schema will be used to validate runtime JSON-typed values of this parameter.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the workflow definition.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (without prefix) to be displayed in the UI for this parameter. E.g. if the key is "foo.bar.myName", then the name would be "myName".',
        ),
      ),
      producedBy: v.pipe(
        EnterpriseCrmEventbusProtoNodeIdentifierSchema,
        v.description(
          'The identifier of the node (TaskConfig/TriggerConfig) this parameter was produced by, if it is a transient param or a copy of an input param.',
        ),
      ),
      producer: v.string(),
      protoDefName: v.pipe(
        v.string(),
        v.description('The name of the protobuf type if the parameter has a protobuf data type.'),
      ),
      protoDefPath: v.pipe(
        v.string(),
        v.description(
          'If the data type is of type proto or proto array, this field needs to be populated with the fully qualified proto name. This message, for example, would be "enterprise.crm.frontends.eventbus.proto.WorkflowParameterEntry".',
        ),
      ),
    }),
  )

export type EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntry = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema = v.pipe(
  v.partial(
    v.object({
      parameters: v.pipe(
        v.array(EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema),
        v.description(
          'Parameters are a part of Event and can be used to communiticate between different tasks that are part of the same workflow execution.',
        ),
      ),
    }),
  ),
  v.description(
    "LINT.IfChange This is the frontend version of WorkflowParameters. It's exactly like the backend version except that instead of flattening protobuf parameters and treating every field and subfield of a protobuf parameter as a separate parameter, the fields/subfields of a protobuf parameter will be nested as \"children\" (see 'children' field below) parameters of the parent parameter. Please refer to enterprise/crm/eventbus/proto/workflow_parameters.proto for more information about WorkflowParameters.",
  ),
)

export type EnterpriseCrmFrontendsEventbusProtoWorkflowParameters = v.InferOutput<
  typeof EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema
>

export const GoogleCloudConnectorsV1SecretSchema = v.pipe(
  v.partial(
    v.object({
      secretVersion: v.pipe(
        v.string(),
        v.description(
          'The resource name of the secret version in the format, format as: `projects/*/secrets/*/versions/*`.',
        ),
      ),
    }),
  ),
  v.description('Secret provides a reference to entries in Secret Manager.'),
)

export type GoogleCloudConnectorsV1Secret = v.InferOutput<
  typeof GoogleCloudConnectorsV1SecretSchema
>

export const GoogleCloudConnectorsV1ConfigVariableSchema = v.pipe(
  v.partial(
    v.object({
      boolValue: v.pipe(v.boolean(), v.description('Value is a bool.')),
      intValue: v.pipe(v.string(), v.description('Value is an integer')),
      key: v.pipe(v.string(), v.description('Key of the config variable.')),
      secretValue: v.pipe(GoogleCloudConnectorsV1SecretSchema, v.description('Value is a secret.')),
      stringValue: v.pipe(v.string(), v.description('Value is a string.')),
    }),
  ),
  v.description(
    'ConfigVariable represents a configuration variable present in a Connection. or AuthConfig.',
  ),
)

export type GoogleCloudConnectorsV1ConfigVariable = v.InferOutput<
  typeof GoogleCloudConnectorsV1ConfigVariableSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema = v.pipe(
  v.partial(
    v.object({
      authCode: v.pipe(
        v.string(),
        v.description('Authorization code to be exchanged for access and refresh tokens.'),
      ),
      clientId: v.pipe(v.string(), v.description('Client ID for user-provided OAuth app.')),
      clientSecret: v.pipe(
        GoogleCloudConnectorsV1SecretSchema,
        v.description('Client secret for user-provided OAuth app.'),
      ),
      enablePkce: v.pipe(
        v.boolean(),
        v.description('Whether to enable PKCE when the user performs the auth code flow.'),
      ),
      pkceVerifier: v.pipe(
        v.string(),
        v.description('PKCE verifier to be used during the auth code exchange.'),
      ),
      redirectUri: v.pipe(
        v.string(),
        v.description('Redirect URI to be provided during the auth code exchange.'),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description(
          'Scopes the connection will request when the user performs the auth code flow.',
        ),
      ),
    }),
  ),
  v.description(
    'Parameters to support Oauth 2.0 Auth Code Grant Authentication. See https://www.rfc-editor.org/rfc/rfc6749#section-1.3.1 for more details.',
  ),
)

export type GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlow = v.InferOutput<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.pipe(v.string(), v.description('The client identifier.')),
      clientSecret: v.pipe(
        GoogleCloudConnectorsV1SecretSchema,
        v.description('Secret version reference containing the client secret.'),
      ),
    }),
  ),
  v.description(
    'Parameters to support Oauth 2.0 Client Credentials Grant Authentication. See https://tools.ietf.org/html/rfc6749#section-1.3.4 for more details.',
  ),
)

export type GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentials = v.InferOutput<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema = v.pipe(
  v.partial(
    v.object({
      audience: v.pipe(v.string(), v.description('Value for the "aud" claim.')),
      issuer: v.pipe(v.string(), v.description('Value for the "iss" claim.')),
      subject: v.pipe(v.string(), v.description('Value for the "sub" claim.')),
    }),
  ),
  v.description('JWT claims used for the jwt-bearer authorization grant.'),
)

export type GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaims = v.InferOutput<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema = v.pipe(
  v.partial(
    v.object({
      clientKey: v.pipe(
        GoogleCloudConnectorsV1SecretSchema,
        v.description(
          'Secret version reference containing a PKCS#8 PEM-encoded private key associated with the Client Certificate. This private key will be used to sign JWTs used for the jwt-bearer authorization grant. Specified in the form as: `projects/*/secrets/*/versions/*`.',
        ),
      ),
      jwtClaims: v.pipe(
        GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema,
        v.description('JwtClaims providers fields to generate the token.'),
      ),
    }),
  ),
  v.description(
    'Parameters to support JSON Web Token (JWT) Profile for Oauth 2.0 Authorization Grant based authentication. See https://tools.ietf.org/html/rfc7523 for more details.',
  ),
)

export type GoogleCloudConnectorsV1AuthConfigOauth2JwtBearer = v.InferOutput<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema
>

export const GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema = v.pipe(
  v.partial(
    v.object({
      certType: v.pipe(v.string(), v.description('Format of SSH Client cert.')),
      sshClientCert: v.pipe(
        GoogleCloudConnectorsV1SecretSchema,
        v.description('SSH Client Cert. It should contain both public and private key.'),
      ),
      sshClientCertPass: v.pipe(
        GoogleCloudConnectorsV1SecretSchema,
        v.description('Password (passphrase) for ssh client certificate if it has one.'),
      ),
      username: v.pipe(v.string(), v.description('The user account used to authenticate.')),
    }),
  ),
  v.description('Parameters to support Ssh public key Authentication.'),
)

export type GoogleCloudConnectorsV1AuthConfigSshPublicKey = v.InferOutput<
  typeof GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema
>

export const GoogleCloudConnectorsV1AuthConfigUserPasswordSchema = v.pipe(
  v.partial(
    v.object({
      password: v.pipe(
        GoogleCloudConnectorsV1SecretSchema,
        v.description('Secret version reference containing the password.'),
      ),
      username: v.pipe(v.string(), v.description('Username.')),
    }),
  ),
  v.description('Parameters to support Username and Password Authentication.'),
)

export type GoogleCloudConnectorsV1AuthConfigUserPassword = v.InferOutput<
  typeof GoogleCloudConnectorsV1AuthConfigUserPasswordSchema
>

export const GoogleCloudConnectorsV1AuthConfigSchema = v.pipe(
  v.partial(
    v.object({
      additionalVariables: v.pipe(
        v.array(GoogleCloudConnectorsV1ConfigVariableSchema),
        v.description('List containing additional auth configs.'),
      ),
      authType: v.pipe(
        v.picklist([
          'AUTH_TYPE_UNSPECIFIED',
          'USER_PASSWORD',
          'OAUTH2_JWT_BEARER',
          'OAUTH2_CLIENT_CREDENTIALS',
          'SSH_PUBLIC_KEY',
          'OAUTH2_AUTH_CODE_FLOW',
        ]),
        v.description('The type of authentication configured.'),
      ),
      oauth2AuthCodeFlow: v.pipe(
        GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema,
        v.description('Oauth2AuthCodeFlow.'),
      ),
      oauth2ClientCredentials: v.pipe(
        GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema,
        v.description('Oauth2ClientCredentials.'),
      ),
      oauth2JwtBearer: v.pipe(
        GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema,
        v.description('Oauth2JwtBearer.'),
      ),
      sshPublicKey: v.pipe(
        GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema,
        v.description('SSH Public Key.'),
      ),
      userPassword: v.pipe(
        GoogleCloudConnectorsV1AuthConfigUserPasswordSchema,
        v.description('UserPassword.'),
      ),
    }),
  ),
  v.description('AuthConfig defines details of a authentication type.'),
)

export type GoogleCloudConnectorsV1AuthConfig = v.InferOutput<
  typeof GoogleCloudConnectorsV1AuthConfigSchema
>

export const GoogleCloudConnectorsV1DestinationSchema = v.partial(
  v.object({
    host: v.pipe(v.string(), v.description('For publicly routable host.')),
    port: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The port is the target port number that is accepted by the destination.'),
    ),
    serviceAttachment: v.pipe(
      v.string(),
      v.description('PSC service attachments. Format: projects/*/regions/*/serviceAttachments/*'),
    ),
  }),
)

export type GoogleCloudConnectorsV1Destination = v.InferOutput<
  typeof GoogleCloudConnectorsV1DestinationSchema
>

export const GoogleCloudConnectorsV1DestinationConfigSchema = v.pipe(
  v.partial(
    v.object({
      destinations: v.pipe(
        v.array(GoogleCloudConnectorsV1DestinationSchema),
        v.description('The destinations for the key.'),
      ),
      key: v.pipe(
        v.string(),
        v.description('The key is the destination identifier that is supported by the Connector.'),
      ),
    }),
  ),
  v.description('Define the Connectors target endpoint.'),
)

export type GoogleCloudConnectorsV1DestinationConfig = v.InferOutput<
  typeof GoogleCloudConnectorsV1DestinationConfigSchema
>

export const GoogleCloudConnectorsV1LockConfigSchema = v.pipe(
  v.partial(
    v.object({
      locked: v.pipe(
        v.boolean(),
        v.description('Indicates whether or not the connection is locked.'),
      ),
      reason: v.pipe(v.string(), v.description('Describes why a connection is locked.')),
    }),
  ),
  v.description(
    'Determines whether or no a connection is locked. If locked, a reason must be specified.',
  ),
)

export type GoogleCloudConnectorsV1LockConfig = v.InferOutput<
  typeof GoogleCloudConnectorsV1LockConfigSchema
>

export const GoogleCloudConnectorsV1LogConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Enabled represents whether logging is enabled or not for a connection.'),
      ),
    }),
  ),
  v.description('Log configuration for the connection.'),
)

export type GoogleCloudConnectorsV1LogConfig = v.InferOutput<
  typeof GoogleCloudConnectorsV1LogConfigSchema
>

export const GoogleCloudConnectorsV1NodeConfigSchema = v.pipe(
  v.partial(
    v.object({
      maxNodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum number of nodes in the runtime nodes.'),
      ),
      minNodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minimum number of nodes in the runtime nodes.'),
      ),
    }),
  ),
  v.description('Node configuration for the connection.'),
)

export type GoogleCloudConnectorsV1NodeConfig = v.InferOutput<
  typeof GoogleCloudConnectorsV1NodeConfigSchema
>

export const GoogleCloudConnectorsV1SslConfigSchema = v.pipe(
  v.partial(
    v.object({
      additionalVariables: v.pipe(
        v.array(GoogleCloudConnectorsV1ConfigVariableSchema),
        v.description('Additional SSL related field values'),
      ),
      clientCertType: v.pipe(
        v.picklist(['CERT_TYPE_UNSPECIFIED', 'PEM']),
        v.description('Type of Client Cert (PEM/JKS/.. etc.)'),
      ),
      clientCertificate: v.pipe(
        GoogleCloudConnectorsV1SecretSchema,
        v.description('Client Certificate'),
      ),
      clientPrivateKey: v.pipe(
        GoogleCloudConnectorsV1SecretSchema,
        v.description('Client Private Key'),
      ),
      clientPrivateKeyPass: v.pipe(
        GoogleCloudConnectorsV1SecretSchema,
        v.description('Secret containing the passphrase protecting the Client Private Key'),
      ),
      privateServerCertificate: v.pipe(
        GoogleCloudConnectorsV1SecretSchema,
        v.description(
          'Private Server Certificate. Needs to be specified if trust model is `PRIVATE`.',
        ),
      ),
      serverCertType: v.pipe(
        v.picklist(['CERT_TYPE_UNSPECIFIED', 'PEM']),
        v.description('Type of Server Cert (PEM/JKS/.. etc.)'),
      ),
      trustModel: v.pipe(
        v.picklist(['PUBLIC', 'PRIVATE', 'INSECURE']),
        v.description('Trust Model of the SSL connection'),
      ),
      type: v.pipe(
        v.picklist(['SSL_TYPE_UNSPECIFIED', 'TLS', 'MTLS']),
        v.description('Controls the ssl type for the given connector version.'),
      ),
      useSsl: v.pipe(v.boolean(), v.description('Bool for enabling SSL')),
    }),
  ),
  v.description('SSL Configuration of a connection'),
)

export type GoogleCloudConnectorsV1SslConfig = v.InferOutput<
  typeof GoogleCloudConnectorsV1SslConfigSchema
>

export const GoogleCloudConnectorsV1ConnectionStatusSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description.')),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'CREATING',
          'ACTIVE',
          'INACTIVE',
          'DELETING',
          'UPDATING',
          'ERROR',
          'AUTHORIZATION_REQUIRED',
        ]),
        v.description('State.'),
      ),
      status: v.pipe(
        v.string(),
        v.description('Status provides detailed information for the state.'),
      ),
    }),
  ),
  v.description('ConnectionStatus indicates the state of the connection.'),
)

export type GoogleCloudConnectorsV1ConnectionStatus = v.InferOutput<
  typeof GoogleCloudConnectorsV1ConnectionStatusSchema
>

export const GoogleCloudConnectorsV1ConnectionSchema = v.pipe(
  v.partial(
    v.object({
      authConfig: v.pipe(
        GoogleCloudConnectorsV1AuthConfigSchema,
        v.description(
          "Optional. Configuration for establishing the connection's authentication with an external system.",
        ),
      ),
      configVariables: v.pipe(
        v.array(GoogleCloudConnectorsV1ConfigVariableSchema),
        v.description(
          'Optional. Configuration for configuring the connection with an external system.',
        ),
      ),
      connectorVersion: v.pipe(
        v.string(),
        v.description(
          'Required. Connector version on which the connection is created. The format is: projects/*/locations/*/providers/*/connectors/*/versions/* Only global location is supported for ConnectorVersion resource.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Created time.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Optional. Description of the resource.')),
      destinationConfigs: v.pipe(
        v.array(GoogleCloudConnectorsV1DestinationConfigSchema),
        v.description(
          "Optional. Configuration of the Connector's destination. Only accepted for Connectors that accepts user defined destination(s).",
        ),
      ),
      envoyImageLocation: v.pipe(
        v.string(),
        v.description(
          'Output only. GCR location where the envoy image is stored. formatted like: gcr.io/{bucketName}/{imageName}',
        ),
        v.metadata({ readOnly: true }),
      ),
      imageLocation: v.pipe(
        v.string(),
        v.description(
          'Output only. GCR location where the runtime image is stored. formatted like: gcr.io/{bucketName}/{imageName}',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
        ),
      ),
      lockConfig: v.pipe(
        GoogleCloudConnectorsV1LockConfigSchema,
        v.description(
          'Optional. Configuration that indicates whether or not the Connection can be edited.',
        ),
      ),
      logConfig: v.pipe(
        GoogleCloudConnectorsV1LogConfigSchema,
        v.description('Optional. Log configuration for the connection.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of the Connection. Format: projects/{project}/locations/{location}/connections/{connection}',
        ),
        v.metadata({ readOnly: true }),
      ),
      nodeConfig: v.pipe(
        GoogleCloudConnectorsV1NodeConfigSchema,
        v.description('Optional. Node configuration for the connection.'),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'Optional. Service account needed for runtime plane to access GCP resources.',
        ),
      ),
      serviceDirectory: v.pipe(
        v.string(),
        v.description(
          'Output only. The name of the Service Directory service name. Used for Private Harpoon to resolve the ILB address. e.g. "projects/cloud-connectors-e2e-testing/locations/us-central1/namespaces/istio-system/services/istio-ingressgateway-connectors"',
        ),
        v.metadata({ readOnly: true }),
      ),
      sslConfig: v.pipe(
        GoogleCloudConnectorsV1SslConfigSchema,
        v.description('Optional. Ssl config of a connection'),
      ),
      status: v.pipe(
        GoogleCloudConnectorsV1ConnectionStatusSchema,
        v.description('Output only. Current status of the connection.'),
        v.metadata({ readOnly: true }),
      ),
      suspended: v.pipe(
        v.boolean(),
        v.description('Optional. Suspended indicates if a user has suspended a connection or not.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Updated time.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Connection represents an instance of connector.'),
)

export type GoogleCloudConnectorsV1Connection = v.InferOutput<
  typeof GoogleCloudConnectorsV1ConnectionSchema
>

export const GoogleCloudIntegrationsV1alphaAccessTokenSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(
        v.string(),
        v.description(
          'The access token encapsulating the security identity of a process or thread.',
        ),
      ),
      accessTokenExpireTime: v.pipe(
        v.string(),
        v.description('Required. The approximate time until the access token retrieved is valid.'),
      ),
      refreshToken: v.pipe(
        v.string(),
        v.description(
          'If the access token will expire, use the refresh token to obtain another access token.',
        ),
      ),
      refreshTokenExpireTime: v.pipe(
        v.string(),
        v.description('The approximate time until the refresh token retrieved is valid.'),
      ),
      tokenType: v.pipe(
        v.string(),
        v.description(
          'Only support "bearer" token in v1 as bearer token is the predominant type used with OAuth 2.0.',
        ),
      ),
    }),
  ),
  v.description(
    'The access token represents the authorization of a specific application to access specific parts of a user’s data.',
  ),
)

export type GoogleCloudIntegrationsV1alphaAccessToken = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaAccessTokenSchema
>

export const GoogleCloudIntegrationsV1alphaAttemptStatsSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('The end time of the event execution for current attempt.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          "The start time of the event execution for current attempt. This could be in the future if it's been scheduled.",
        ),
      ),
    }),
  ),
  v.description('Status for the execution attempt.'),
)

export type GoogleCloudIntegrationsV1alphaAttemptStats = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaAttemptStatsSchema
>

export const GoogleCloudIntegrationsV1alphaAuthTokenSchema = v.pipe(
  v.partial(
    v.object({
      token: v.pipe(v.string(), v.description('The token for the auth type.')),
      type: v.pipe(v.string(), v.description('Authentication type, e.g. "Basic", "Bearer", etc.')),
    }),
  ),
  v.description(
    'The credentials to authenticate a user agent with a server that is put in HTTP Authorization request header.',
  ),
)

export type GoogleCloudIntegrationsV1alphaAuthToken = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaAuthTokenSchema
>

export const GoogleCloudIntegrationsV1alphaJwtSchema = v.pipe(
  v.partial(
    v.object({
      jwt: v.pipe(
        v.string(),
        v.description('The token calculated by the header, payload and signature.'),
      ),
      jwtHeader: v.pipe(
        v.string(),
        v.description('Identifies which algorithm is used to generate the signature.'),
      ),
      jwtPayload: v.pipe(
        v.string(),
        v.description(
          'Contains a set of claims. The JWT specification defines seven Registered Claim Names which are the standard fields commonly included in tokens. Custom claims are usually also included, depending on the purpose of the token.',
        ),
      ),
      secret: v.pipe(v.string(), v.description("User's pre-shared secret to sign the token.")),
    }),
  ),
  v.description(
    'Represents JSON web token(JWT), which is a compact, URL-safe means of representing claims to be transferred between two parties, enabling the claims to be digitally signed or integrity protected.',
  ),
)

export type GoogleCloudIntegrationsV1alphaJwt = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaJwtSchema
>

export const GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema = v.pipe(
  v.partial(
    v.object({ booleanValues: v.pipe(v.array(v.boolean()), v.description('Boolean array.')) }),
  ),
  v.description('This message only contains a field of boolean array.'),
)

export type GoogleCloudIntegrationsV1alphaBooleanParameterArray = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema = v.pipe(
  v.partial(
    v.object({ doubleValues: v.pipe(v.array(v.number()), v.description('Double number array.')) }),
  ),
  v.description('This message only contains a field of double number array.'),
)

export type GoogleCloudIntegrationsV1alphaDoubleParameterArray = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaIntParameterArraySchema = v.pipe(
  v.partial(v.object({ intValues: v.pipe(v.array(v.string()), v.description('Integer array.')) })),
  v.description('This message only contains a field of integer array.'),
)

export type GoogleCloudIntegrationsV1alphaIntParameterArray = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaIntParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaStringParameterArraySchema = v.pipe(
  v.partial(
    v.object({ stringValues: v.pipe(v.array(v.string()), v.description('String array.')) }),
  ),
  v.description('This message only contains a field of string array.'),
)

export type GoogleCloudIntegrationsV1alphaStringParameterArray = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaStringParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaValueTypeSchema = v.pipe(
  v.partial(
    v.object({
      booleanArray: v.pipe(
        GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema,
        v.description('Boolean Array.'),
      ),
      booleanValue: v.pipe(v.boolean(), v.description('Boolean.')),
      doubleArray: v.pipe(
        GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema,
        v.description('Double Number Array.'),
      ),
      doubleValue: v.pipe(v.number(), v.description('Double Number.')),
      intArray: v.pipe(
        GoogleCloudIntegrationsV1alphaIntParameterArraySchema,
        v.description('Integer Array.'),
      ),
      intValue: v.pipe(v.string(), v.description('Integer.')),
      jsonValue: v.pipe(v.string(), v.description('Json.')),
      stringArray: v.pipe(
        GoogleCloudIntegrationsV1alphaStringParameterArraySchema,
        v.description('String Array.'),
      ),
      stringValue: v.pipe(v.string(), v.description('String.')),
    }),
  ),
  v.description('The type of the parameter.'),
)

export type GoogleCloudIntegrationsV1alphaValueType = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaValueTypeSchema
>

export const GoogleCloudIntegrationsV1alphaParameterMapFieldSchema = v.pipe(
  v.partial(
    v.object({
      literalValue: v.pipe(
        GoogleCloudIntegrationsV1alphaValueTypeSchema,
        v.description('Passing a literal value.'),
      ),
      referenceKey: v.pipe(
        v.string(),
        v.description('Referencing one of the Integration variables.'),
      ),
    }),
  ),
  v.description('Field represents either the key or value in an entry.'),
)

export type GoogleCloudIntegrationsV1alphaParameterMapField = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaParameterMapFieldSchema
>

export const GoogleCloudIntegrationsV1alphaParameterMapEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        GoogleCloudIntegrationsV1alphaParameterMapFieldSchema,
        v.description('Key of the map entry.'),
      ),
      value: v.pipe(
        GoogleCloudIntegrationsV1alphaParameterMapFieldSchema,
        v.description('Value of the map entry.'),
      ),
    }),
  ),
  v.description('Entry is a pair of key and value.'),
)

export type GoogleCloudIntegrationsV1alphaParameterMapEntry = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaParameterMapEntrySchema
>

export const GoogleCloudIntegrationsV1alphaParameterMapSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaParameterMapEntrySchema),
        v.description('A list of parameter map entries.'),
      ),
      keyType: v.pipe(
        v.picklist([
          'INTEGRATION_PARAMETER_DATA_TYPE_UNSPECIFIED',
          'STRING_VALUE',
          'INT_VALUE',
          'DOUBLE_VALUE',
          'BOOLEAN_VALUE',
          'STRING_ARRAY',
          'INT_ARRAY',
          'DOUBLE_ARRAY',
          'BOOLEAN_ARRAY',
          'JSON_VALUE',
          'PROTO_VALUE',
          'PROTO_ARRAY',
        ]),
        v.description(
          'Option to specify key type for all entries of the map. If provided then field types for all entries must conform to this.',
        ),
      ),
      valueType: v.pipe(
        v.picklist([
          'INTEGRATION_PARAMETER_DATA_TYPE_UNSPECIFIED',
          'STRING_VALUE',
          'INT_VALUE',
          'DOUBLE_VALUE',
          'BOOLEAN_VALUE',
          'STRING_ARRAY',
          'INT_ARRAY',
          'DOUBLE_ARRAY',
          'BOOLEAN_ARRAY',
          'JSON_VALUE',
          'PROTO_VALUE',
          'PROTO_ARRAY',
        ]),
        v.description(
          'Option to specify value type for all entries of the map. If provided then field types for all entries must conform to this.',
        ),
      ),
    }),
  ),
  v.description(
    'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
  ),
)

export type GoogleCloudIntegrationsV1alphaParameterMap = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaParameterMapSchema
>

export const GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(
        GoogleCloudIntegrationsV1alphaAccessTokenSchema,
        v.description('The access token received from the token endpoint.'),
      ),
      applyReauthPolicy: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the user has opted in Google Reauth Policy. If opted in, the refresh token will be valid for 20 hours, after which time users must re-authenticate in order to obtain a new one.',
        ),
      ),
      authCode: v.pipe(
        v.string(),
        v.description('The Auth Code that is used to initially retrieve the access token.'),
      ),
      authEndpoint: v.pipe(
        v.string(),
        v.description('The auth url endpoint to send the auth code request to.'),
      ),
      authParams: v.pipe(
        GoogleCloudIntegrationsV1alphaParameterMapSchema,
        v.description('The auth parameters sent along with the auth code request.'),
      ),
      clientId: v.pipe(v.string(), v.description("The client's id.")),
      clientSecret: v.pipe(v.string(), v.description("The client's secret.")),
      requestType: v.pipe(
        v.picklist([
          'REQUEST_TYPE_UNSPECIFIED',
          'REQUEST_BODY',
          'QUERY_PARAMETERS',
          'ENCODED_HEADER',
        ]),
        v.description('Represent how to pass parameters to fetch access token'),
      ),
      scope: v.pipe(
        v.string(),
        v.description('A space-delimited list of requested scope permissions.'),
      ),
      tokenEndpoint: v.pipe(
        v.string(),
        v.description('The token url endpoint to send the token request to.'),
      ),
      tokenParams: v.pipe(
        GoogleCloudIntegrationsV1alphaParameterMapSchema,
        v.description('The token parameters sent along with the token request.'),
      ),
    }),
  ),
  v.description(
    'The OAuth Type where the client sends request with the client id and requested scopes to auth endpoint. User sees a consent screen and auth code is received at specified redirect url afterwards. The auth code is then combined with the client id and secret and sent to the token endpoint in exchange for the access and refresh token. The refresh token can be used to fetch new access tokens.',
  ),
)

export type GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCode = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema
>

export const GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(
        GoogleCloudIntegrationsV1alphaAccessTokenSchema,
        v.description('Access token fetched from the authorization server.'),
      ),
      clientId: v.pipe(v.string(), v.description("The client's ID.")),
      clientSecret: v.pipe(v.string(), v.description("The client's secret.")),
      requestType: v.pipe(
        v.picklist([
          'REQUEST_TYPE_UNSPECIFIED',
          'REQUEST_BODY',
          'QUERY_PARAMETERS',
          'ENCODED_HEADER',
        ]),
        v.description('Represent how to pass parameters to fetch access token'),
      ),
      scope: v.pipe(
        v.string(),
        v.description('A space-delimited list of requested scope permissions.'),
      ),
      tokenEndpoint: v.pipe(
        v.string(),
        v.description(
          'The token endpoint is used by the client to obtain an access token by presenting its authorization grant or refresh token.',
        ),
      ),
      tokenParams: v.pipe(
        GoogleCloudIntegrationsV1alphaParameterMapSchema,
        v.description('Token parameters for the auth request.'),
      ),
    }),
  ),
  v.description(
    "For client credentials grant, the client sends a POST request with grant_type as 'client_credentials' to the authorization server. The authorization server will respond with a JSON object containing the access token.",
  ),
)

export type GoogleCloudIntegrationsV1alphaOAuth2ClientCredentials = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema
>

export const GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(
        GoogleCloudIntegrationsV1alphaAccessTokenSchema,
        v.description('Access token fetched from the authorization server.'),
      ),
      clientId: v.pipe(v.string(), v.description("The client's ID.")),
      clientSecret: v.pipe(v.string(), v.description("The client's secret.")),
      password: v.pipe(v.string(), v.description("The user's password.")),
      requestType: v.pipe(
        v.picklist([
          'REQUEST_TYPE_UNSPECIFIED',
          'REQUEST_BODY',
          'QUERY_PARAMETERS',
          'ENCODED_HEADER',
        ]),
        v.description('Represent how to pass parameters to fetch access token'),
      ),
      scope: v.pipe(
        v.string(),
        v.description('A space-delimited list of requested scope permissions.'),
      ),
      tokenEndpoint: v.pipe(
        v.string(),
        v.description(
          'The token endpoint is used by the client to obtain an access token by presenting its authorization grant or refresh token.',
        ),
      ),
      tokenParams: v.pipe(
        GoogleCloudIntegrationsV1alphaParameterMapSchema,
        v.description('Token parameters for the auth request.'),
      ),
      username: v.pipe(v.string(), v.description("The user's username.")),
    }),
  ),
  v.description(
    'For resource owner credentials grant, the client will ask the user for their authorization credentials (ususally a username and password) and send a POST request to the authorization server. The authorization server will respond with a JSON object containing the access token.',
  ),
)

export type GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentials = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema
>

export const GoogleCloudIntegrationsV1alphaOidcTokenSchema = v.pipe(
  v.partial(
    v.object({
      audience: v.pipe(
        v.string(),
        v.description(
          'Audience to be used when generating OIDC token. The audience claim identifies the recipients that the JWT is intended for.',
        ),
      ),
      serviceAccountEmail: v.pipe(
        v.string(),
        v.description('The service account email to be used as the identity for the token.'),
      ),
      token: v.pipe(v.string(), v.description('ID token obtained for the service account')),
      tokenExpireTime: v.pipe(
        v.string(),
        v.description('The approximate time until the token retrieved is valid.'),
      ),
    }),
  ),
  v.description('OIDC Token'),
)

export type GoogleCloudIntegrationsV1alphaOidcToken = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaOidcTokenSchema
>

export const GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      scope: v.pipe(
        v.string(),
        v.description('A space-delimited list of requested scope permissions.'),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description('Name of the service account that has the permission to make the request.'),
      ),
    }),
  ),
  v.description(
    'Represents the service account which can be used to generate access token for authenticating the service call.',
  ),
)

export type GoogleCloudIntegrationsV1alphaServiceAccountCredentials = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema
>

export const GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema = v.pipe(
  v.partial(
    v.object({
      password: v.pipe(v.string(), v.description('Password to be used')),
      username: v.pipe(v.string(), v.description('Username to be used')),
    }),
  ),
  v.description('Username and password pair.'),
)

export type GoogleCloudIntegrationsV1alphaUsernameAndPassword = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema
>

export const GoogleCloudIntegrationsV1alphaCredentialSchema = v.pipe(
  v.partial(
    v.object({
      authToken: v.pipe(
        GoogleCloudIntegrationsV1alphaAuthTokenSchema,
        v.description('Auth token credential'),
      ),
      credentialType: v.pipe(
        v.picklist([
          'CREDENTIAL_TYPE_UNSPECIFIED',
          'USERNAME_AND_PASSWORD',
          'API_KEY',
          'OAUTH2_AUTHORIZATION_CODE',
          'OAUTH2_IMPLICIT',
          'OAUTH2_CLIENT_CREDENTIALS',
          'OAUTH2_RESOURCE_OWNER_CREDENTIALS',
          'JWT',
          'AUTH_TOKEN',
          'SERVICE_ACCOUNT',
          'CLIENT_CERTIFICATE_ONLY',
          'OIDC_TOKEN',
        ]),
        v.description('Credential type associated with auth config.'),
      ),
      jwt: v.pipe(GoogleCloudIntegrationsV1alphaJwtSchema, v.description('JWT credential')),
      oauth2AuthorizationCode: v.pipe(
        GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema,
        v.description(
          'The api_key and oauth2_implicit are not covered in v1 and will be picked up once v1 is implemented. ApiKey api_key = 3; OAuth2 authorization code credential',
        ),
      ),
      oauth2ClientCredentials: v.pipe(
        GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema,
        v.description('OAuth2Implicit oauth2_implicit = 5; OAuth2 client credentials'),
      ),
      oauth2ResourceOwnerCredentials: v.pipe(
        GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema,
        v.description('OAuth2 resource owner credentials'),
      ),
      oidcToken: v.pipe(
        GoogleCloudIntegrationsV1alphaOidcTokenSchema,
        v.description('Google OIDC ID Token'),
      ),
      serviceAccountCredentials: v.pipe(
        GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema,
        v.description('Service account credential'),
      ),
      usernameAndPassword: v.pipe(
        GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema,
        v.description('Username and password credential'),
      ),
    }),
  ),
  v.description('Defines parameters for a single, canonical credential.'),
)

export type GoogleCloudIntegrationsV1alphaCredential = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaCredentialSchema
>

export const GoogleCloudIntegrationsV1alphaAuthConfigSchema = v.pipe(
  v.partial(
    v.object({
      certificateId: v.pipe(v.string(), v.description('Certificate id for client certificate')),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the auth config is created.'),
        v.metadata({ readOnly: true }),
      ),
      creatorEmail: v.pipe(
        v.string(),
        v.description(
          "The creator's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
        ),
      ),
      credentialType: v.pipe(
        v.picklist([
          'CREDENTIAL_TYPE_UNSPECIFIED',
          'USERNAME_AND_PASSWORD',
          'API_KEY',
          'OAUTH2_AUTHORIZATION_CODE',
          'OAUTH2_IMPLICIT',
          'OAUTH2_CLIENT_CREDENTIALS',
          'OAUTH2_RESOURCE_OWNER_CREDENTIALS',
          'JWT',
          'AUTH_TOKEN',
          'SERVICE_ACCOUNT',
          'CLIENT_CERTIFICATE_ONLY',
          'OIDC_TOKEN',
        ]),
        v.description('Credential type of the encrypted credential.'),
      ),
      decryptedCredential: v.pipe(
        GoogleCloudIntegrationsV1alphaCredentialSchema,
        v.description('Raw auth credentials.'),
      ),
      description: v.pipe(v.string(), v.description('A description of the auth config.')),
      displayName: v.pipe(v.string(), v.description('The name of the auth config.')),
      encryptedCredential: v.pipe(
        v.string(),
        v.description(
          'Auth credential encrypted by Cloud KMS. Can be decrypted as Credential with proper KMS key.',
        ),
      ),
      expiryNotificationDuration: v.pipe(
        v.array(v.string()),
        v.description(
          'User can define the time to receive notification after which the auth config becomes invalid. Support up to 30 days. Support granularity in hours.',
        ),
      ),
      lastModifierEmail: v.pipe(
        v.string(),
        v.description(
          "The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the SFDC instance projects/{project}/locations/{location}/authConfigs/{authConfig}.',
        ),
      ),
      overrideValidTime: v.pipe(
        v.string(),
        v.description(
          'User provided expiry time to override. For the example of Salesforce, username/password credentials can be valid for 6 months depending on the instance settings.',
        ),
      ),
      reason: v.pipe(v.string(), v.description('The reason / details of the current status.')),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'VALID',
          'INVALID',
          'SOFT_DELETED',
          'EXPIRED',
          'UNAUTHORIZED',
          'UNSUPPORTED',
        ]),
        v.description('The status of the auth config.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the auth config is modified.'),
        v.metadata({ readOnly: true }),
      ),
      validTime: v.pipe(
        v.string(),
        v.description(
          "The time until the auth config is valid. Empty or max value is considered the auth config won't expire.",
        ),
      ),
      visibility: v.pipe(
        v.picklist(['AUTH_CONFIG_VISIBILITY_UNSPECIFIED', 'PRIVATE', 'CLIENT_VISIBLE']),
        v.description('The visibility of the auth config.'),
      ),
    }),
  ),
  v.description('The AuthConfig resource use to hold channels and connection config data.'),
)

export type GoogleCloudIntegrationsV1alphaAuthConfig = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaAuthConfigSchema
>

export const GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for cancelling an execution.'),
)

export type GoogleCloudIntegrationsV1alphaCancelExecutionRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema = v.pipe(
  v.partial(
    v.object({
      isCanceled: v.pipe(v.boolean(), v.description('True if cancellation performed successfully')),
    }),
  ),
  v.description('Response for cancelling an execution.'),
)

export type GoogleCloudIntegrationsV1alphaCancelExecutionResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaClientCertificateSchema = v.pipe(
  v.partial(
    v.object({
      encryptedPrivateKey: v.pipe(
        v.string(),
        v.description(
          'The ssl certificate encoded in PEM format. This string must include the begin header and end footer lines. For example, -----BEGIN CERTIFICATE----- MIICTTCCAbagAwIBAgIJAPT0tSKNxan/MA0GCSqGSIb3DQEBCwUAMCoxFzAVBgNV BAoTDkdvb2dsZSBURVNUSU5HMQ8wDQYDVQQDEwZ0ZXN0Q0EwHhcNMTUwMTAxMDAw MDAwWhcNMjUwMTAxMDAwMDAwWjAuMRcwFQYDVQQKEw5Hb29nbGUgVEVTVElORzET MBEGA1UEAwwKam9lQGJhbmFuYTCBnzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEA vDYFgMgxi5W488d9J7UpCInl0NXmZQpJDEHE4hvkaRlH7pnC71H0DLt0/3zATRP1 JzY2+eqBmbGl4/sgZKYv8UrLnNyQNUTsNx1iZAfPUflf5FwgVsai8BM0pUciq1NB xD429VFcrGZNucvFLh72RuRFIKH8WUpiK/iZNFkWhZ0CAwEAAaN3MHUwDgYDVR0P AQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMB Af8EAjAAMBkGA1UdDgQSBBCVgnFBCWgL/iwCqnGrhTPQMBsGA1UdIwQUMBKAEKey Um2o4k2WiEVA0ldQvNYwDQYJKoZIhvcNAQELBQADgYEAYK986R4E3L1v+Q6esBtW JrUwA9UmJRSQr0N5w3o9XzarU37/bkjOP0Fw0k/A6Vv1n3vlciYfBFaBIam1qRHr 5dMsYf4CZS6w50r7hyzqyrwDoyNxkLnd2PdcHT/sym1QmflsjEs7pejtnohO6N2H wQW6M0H7Zt8claGRla4fKkg= -----END CERTIFICATE-----',
        ),
      ),
      passphrase: v.pipe(
        v.string(),
        v.description(
          "'passphrase' should be left unset if private key is not encrypted. Note that 'passphrase' is not the password for web server, but an extra layer of security to protected private key.",
        ),
      ),
      sslCertificate: v.pipe(
        v.string(),
        v.description(
          'The ssl certificate encoded in PEM format. This string must include the begin header and end footer lines. For example, -----BEGIN CERTIFICATE----- MIICTTCCAbagAwIBAgIJAPT0tSKNxan/MA0GCSqGSIb3DQEBCwUAMCoxFzAVBgNV BAoTDkdvb2dsZSBURVNUSU5HMQ8wDQYDVQQDEwZ0ZXN0Q0EwHhcNMTUwMTAxMDAw MDAwWhcNMjUwMTAxMDAwMDAwWjAuMRcwFQYDVQQKEw5Hb29nbGUgVEVTVElORzET MBEGA1UEAwwKam9lQGJhbmFuYTCBnzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEA vDYFgMgxi5W488d9J7UpCInl0NXmZQpJDEHE4hvkaRlH7pnC71H0DLt0/3zATRP1 JzY2+eqBmbGl4/sgZKYv8UrLnNyQNUTsNx1iZAfPUflf5FwgVsai8BM0pUciq1NB xD429VFcrGZNucvFLh72RuRFIKH8WUpiK/iZNFkWhZ0CAwEAAaN3MHUwDgYDVR0P AQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMB Af8EAjAAMBkGA1UdDgQSBBCVgnFBCWgL/iwCqnGrhTPQMBsGA1UdIwQUMBKAEKey Um2o4k2WiEVA0ldQvNYwDQYJKoZIhvcNAQELBQADgYEAYK986R4E3L1v+Q6esBtW JrUwA9UmJRSQr0N5w3o9XzarU37/bkjOP0Fw0k/A6Vv1n3vlciYfBFaBIam1qRHr 5dMsYf4CZS6w50r7hyzqyrwDoyNxkLnd2PdcHT/sym1QmflsjEs7pejtnohO6N2H wQW6M0H7Zt8claGRla4fKkg= -----END CERTIFICATE-----',
        ),
      ),
    }),
  ),
  v.description('Contains client certificate information'),
)

export type GoogleCloudIntegrationsV1alphaClientCertificate = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaClientCertificateSchema
>

export const GoogleCloudIntegrationsV1alphaCertificateSchema = v.pipe(
  v.partial(
    v.object({
      certificateStatus: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'EXPIRED']),
        v.description('Status of the certificate'),
      ),
      credentialId: v.pipe(
        v.string(),
        v.description(
          'Immutable. Credential id that will be used to register with trawler INTERNAL_ONLY',
        ),
      ),
      description: v.pipe(v.string(), v.description('Description of the certificate')),
      displayName: v.pipe(v.string(), v.description('Name of the certificate')),
      name: v.pipe(
        v.string(),
        v.description('Output only. Auto generated primary key'),
        v.metadata({ readOnly: true }),
      ),
      rawCertificate: v.pipe(
        GoogleCloudIntegrationsV1alphaClientCertificateSchema,
        v.description('Input only. Raw client certificate which would be registered with trawler'),
      ),
      requestorId: v.pipe(
        v.string(),
        v.description('Immutable. Requestor ID to be used to register certificate with trawler'),
      ),
      validEndTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp after which certificate will expire'),
        v.metadata({ readOnly: true }),
      ),
      validStartTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp after which certificate will be valid'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The certificate definition'),
)

export type GoogleCloudIntegrationsV1alphaCertificate = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaCertificateSchema
>

export const GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description(
          'Required. A Cloud KMS key is a named object containing one or more key versions, along with metadata for the key. A key exists on exactly one key ring tied to a specific location.',
        ),
      ),
      keyVersion: v.pipe(
        v.string(),
        v.description(
          "Optional. Each version of a key contains key material used for encryption or signing. A key's version is represented by an integer, starting at 1. To decrypt data or verify a signature, you must use the same key version that was used to encrypt or sign the data.",
        ),
      ),
      kmsLocation: v.pipe(
        v.string(),
        v.description('Required. Location name of the key ring, e.g. "us-west1".'),
      ),
      kmsProjectId: v.pipe(
        v.string(),
        v.description(
          "Optional. The gcp project id of the project where the kms key stored. If empty, the kms key is stored at the same project as customer's project and ecrypted with CMEK, otherwise, the kms key is stored in the tenant project and encrypted with GMEK",
        ),
      ),
      kmsRing: v.pipe(
        v.string(),
        v.description(
          "Required. A key ring organizes keys in a specific Google Cloud location and allows you to manage access control on groups of keys. A key ring's name does not need to be unique across a Google Cloud project, but must be unique within a given location.",
        ),
      ),
    }),
  ),
  v.description("Configuration information for Client's Cloud KMS information"),
)

export type GoogleCloudIntegrationsV1alphaCloudKmsConfig = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema
>

export const GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.pipe(v.string(), v.description('Cloud bucket name for the project.')),
      enableCloudLogging: v.pipe(
        v.boolean(),
        v.description('This field determines whether the logs should be sent to cloud logging api'),
      ),
    }),
  ),
  v.description('Config info for Cloud Logging'),
)

export type GoogleCloudIntegrationsV1alphaCloudLoggingConfig = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema
>

export const GoogleCloudIntegrationsV1alphaClientConfigSchema = v.pipe(
  v.partial(
    v.object({
      billingType: v.pipe(
        v.picklist([
          'BILLING_TYPE_UNSPECIFIED',
          'BILLING_TYPE_APIGEE_TRIALS',
          'BILLING_TYPE_APIGEE_SUBSCRIPTION',
          'BILLING_TYPE_PAYG',
        ]),
        v.description('Indicates the billing type of the client'),
      ),
      clientState: v.pipe(
        v.picklist(['CLIENT_STATE_UNSPECIFIED', 'CLIENT_STATE_ACTIVE', 'CLIENT_STATE_DISABLED']),
        v.description('Indicates the activity state the client'),
      ),
      cloudKmsConfig: v.pipe(
        GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema,
        v.description('Cloud KMS config for Auth Module to encrypt/decrypt credentials.'),
      ),
      cloudLoggingConfig: v.pipe(
        GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema,
        v.description('Determines the cloud logging configuration for the project'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('The timestamp when the client was first created.'),
      ),
      description: v.pipe(v.string(), v.description('Description of what the client is used for')),
      id: v.pipe(v.string(), v.description('Globally unique ID (project_id + region)')),
      p4ServiceAccount: v.pipe(
        v.string(),
        v.description('The P4SA account associated with this client'),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('The GCP project id of the client associated with'),
      ),
      region: v.pipe(v.string(), v.description('The region the client is linked to.')),
    }),
  ),
  v.description('The configuration information for the Client'),
)

export type GoogleCloudIntegrationsV1alphaClientConfig = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaClientConfigSchema
>

export const GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema = v.pipe(
  v.partial(
    v.object({
      cronTab: v.pipe(
        v.string(),
        v.description('Required. The cron tab of cloud scheduler trigger.'),
      ),
      errorMessage: v.pipe(
        v.string(),
        v.description(
          'Optional. When the job was deleted from Pantheon UI, error_message will be populated when Get/List integrations',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Required. The location where associated cloud scheduler job will be created',
        ),
      ),
      serviceAccountEmail: v.pipe(
        v.string(),
        v.description(
          'Required. Service account used by Cloud Scheduler to trigger the integration at scheduled time',
        ),
      ),
    }),
  ),
  v.description('Cloud Scheduler Trigger configuration'),
)

export type GoogleCloudIntegrationsV1alphaCloudSchedulerConfig = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema
>

export const GoogleCloudIntegrationsV1alphaConnectionSchemaMetadataSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.pipe(v.array(v.string()), v.description('List of actions.')),
      entities: v.pipe(v.array(v.string()), v.description('List of entity names.')),
    }),
  ),
  v.description('Metadata of runtime connection schema.'),
)

export type GoogleCloudIntegrationsV1alphaConnectionSchemaMetadata = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaConnectionSchemaMetadataSchema
>

export const GoogleCloudIntegrationsV1alphaCoordinateSchema = v.pipe(
  v.partial(
    v.object({
      x: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. X axis of the coordinate'),
      ),
      y: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. Y axis of the coordinate'),
      ),
    }),
  ),
  v.description('Configuration detail of coordinate, it used for UI'),
)

export type GoogleCloudIntegrationsV1alphaCoordinate = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaCoordinateSchema
>

export const GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema = v.pipe(
  v.partial(
    v.object({
      appsScriptProject: v.pipe(
        v.string(),
        v.description('The name of the Apps Script project to be created.'),
      ),
      authConfigId: v.pipe(
        v.string(),
        v.description(
          'The auth config id necessary to fetch the necessary credentials to create the project for external clients',
        ),
      ),
    }),
  ),
  v.description('Request for CreateAppsScriptProject rpc call.'),
)

export type GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema
>

export const GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema = v.pipe(
  v.partial(
    v.object({ projectId: v.pipe(v.string(), v.description('The created AppsScriptProject ID.')) }),
  ),
  v.description('Response for CreateAppsScriptProject rpc call.'),
)

export type GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema
>

export const GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema = v.pipe(
  v.partial(
    v.object({
      functionName: v.pipe(v.string(), v.description('The function name of CF to be created')),
      functionRegion: v.pipe(v.string(), v.description('The function region of CF to be created')),
      projectId: v.pipe(
        v.string(),
        v.description('Indicates the id of the GCP project that the function will be created in.'),
      ),
    }),
  ),
  v.description('Request for Creating Cloud Function rpc call.'),
)

export type GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema = v.pipe(
  v.partial(
    v.object({
      triggerUrl: v.pipe(v.string(), v.description('The trigger url that will be returned')),
    }),
  ),
  v.description('Response for Creating Cloud Function rpc call.'),
)

export type GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the Deprovision rpc'),
)

export type GoogleCloudIntegrationsV1alphaDeprovisionClientRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema
>

export const GoogleCloudIntegrationsV1alphaDownloadExecutionResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.string(), v.description('The content of downloaded execution.')),
    }),
  ),
  v.description('Response for downloading an execution.'),
)

export type GoogleCloudIntegrationsV1alphaDownloadExecutionResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaDownloadExecutionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('String representation of the integration version.'),
      ),
    }),
  ),
  v.description('Response for DownloadIntegrationVersion.'),
)

export type GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      regions: v.pipe(
        v.array(v.string()),
        v.description('All regions where Connector Platform is provisioned.'),
      ),
    }),
  ),
  v.description('Response containing all provisioned regions for Connector Platform.'),
)

export type GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaNextTaskSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        v.string(),
        v.description('Standard filter expression for this task to become an eligible next task.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'User-provided description intended to give additional business context about the task.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('User-provided label that is attached to this edge in the UI.'),
      ),
      taskConfigId: v.pipe(v.string(), v.description('ID of the next task.')),
      taskId: v.pipe(v.string(), v.description('Task number of the next task.')),
    }),
  ),
  v.description(
    'The task that is next in line to be executed, if the condition specified evaluated to true.',
  ),
)

export type GoogleCloudIntegrationsV1alphaNextTask = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaNextTaskSchema
>

export const GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. User-provided description intended to give more business context about the error catcher config.',
        ),
      ),
      errorCatcherId: v.pipe(
        v.string(),
        v.description(
          'Required. An error catcher id is string representation for the error catcher config. Within a workflow, error_catcher_id uniquely identifies an error catcher config among all error catcher configs for the workflow',
        ),
      ),
      errorCatcherNumber: v.pipe(
        v.string(),
        v.description(
          'Required. A number to uniquely identify each error catcher config within the workflow on UI.',
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description('Optional. The user created label for a particular error catcher. Optional.'),
      ),
      position: v.pipe(
        GoogleCloudIntegrationsV1alphaCoordinateSchema,
        v.description(
          'Optional. Informs the front-end application where to draw this error catcher config on the UI.',
        ),
      ),
      startErrorTasks: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaNextTaskSchema),
        v.description(
          'Required. The set of start tasks that are to be executed for the error catch flow',
        ),
      ),
    }),
  ),
  v.description('Configuration detail of a error catch task'),
)

export type GoogleCloudIntegrationsV1alphaErrorCatcherConfig = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema
>

export const GoogleCloudIntegrationsV1alphaEventParameterSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description(
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
        ),
      ),
      value: v.pipe(
        GoogleCloudIntegrationsV1alphaValueTypeSchema,
        v.description(
          'Values for the defined keys. Each value can either be string, int, double or any proto message.',
        ),
      ),
    }),
  ),
  v.description(
    'This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus.',
  ),
)

export type GoogleCloudIntegrationsV1alphaEventParameter = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaEventParameterSchema
>

export const GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      doNotPropagateError: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Flag to determine how to should propagate errors. If this flag is set to be true, it will not throw an exception. Instead, it will return a {@link ExecuteIntegrationsResponse} with an execution id and error messages as PostWithTriggerIdExecutionException in {@link EventParameters}. The flag is set to be false by default.',
        ),
      ),
      executionId: v.pipe(
        v.string(),
        v.description('Optional. The id of the ON_HOLD execution to be resumed.'),
      ),
      inputParameters: v.pipe(
        v.record(v.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema),
        v.description('Optional. Input parameters used by integration execution.'),
      ),
      parameterEntries: v.pipe(
        v.array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema),
        v.description(
          'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
        ),
      ),
      parameters: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
        v.description('Optional. Passed in as parameters to each integration execution. Redacted'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
        ),
      ),
      triggerId: v.pipe(
        v.string(),
        v.description(
          'Required. Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id). The trigger_id is in the format of `api_trigger/TRIGGER_NAME`.',
        ),
      ),
    }),
  ),
  v.description('The request for executing an integration.'),
)

export type GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema
>

export const GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      eventParameters: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
        v.description('Details for the integration that were executed.'),
      ),
      executionFailed: v.pipe(
        v.boolean(),
        v.description('Is true if any execution in the integration failed. False otherwise.'),
      ),
      executionId: v.pipe(
        v.string(),
        v.description('The id of the execution corresponding to this run of integration.'),
      ),
      outputParameters: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'OUTPUT parameters in format of Map. Where Key is the name of the parameter. Note: Name of the system generated parameters are wrapped by backtick(`) to distinguish them from the user defined parameters.',
        ),
      ),
      parameterEntries: v.pipe(
        v.array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema),
        v.description(
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
        ),
      ),
    }),
  ),
  v.description('The response for executing an integration.'),
)

export type GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema =
  v.pipe(
    v.partial(
      v.object({
        executionAttempt: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('the execution attempt number this snapshot belongs to.'),
        ),
        task: v.pipe(v.string(), v.description('the task name associated with this snapshot.')),
        taskAttempt: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('the task attempt number this snapshot belongs to.'),
        ),
        taskLabel: v.pipe(
          v.string(),
          v.description('the task label associated with this snapshot. Could be empty.'),
        ),
        taskNumber: v.pipe(
          v.string(),
          v.description('The task number associated with this snapshot.'),
        ),
      }),
    ),
    v.description('Metadata of the execution snapshot.'),
  )

export type GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadata =
  v.InferOutput<
    typeof GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema
  >

export const GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      taskAttemptStats: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaAttemptStatsSchema),
        v.description('Status for the current task execution attempt.'),
      ),
      taskExecutionState: v.pipe(
        v.picklist([
          'TASK_EXECUTION_STATE_UNSPECIFIED',
          'PENDING_EXECUTION',
          'IN_PROCESS',
          'SUCCEED',
          'FAILED',
          'FATAL',
          'RETRY_ON_HOLD',
          'SKIPPED',
          'CANCELLED',
          'PENDING_ROLLBACK',
          'ROLLBACK_IN_PROCESS',
          'ROLLEDBACK',
          'SUSPENDED',
        ]),
        v.description('The execution state of this task.'),
      ),
      taskNumber: v.pipe(
        v.string(),
        v.description('Pointer to the task config it used for execution.'),
      ),
    }),
  ),
  v.description('Contains the details of the execution of this task.'),
)

export type GoogleCloudIntegrationsV1alphaTaskExecutionDetails = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      checkpointTaskNumber: v.pipe(
        v.string(),
        v.description(
          'Indicates "after which checkpoint task\'s execution" this snapshot is taken.',
        ),
      ),
      executionSnapshotMetadata: v.pipe(
        GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema,
        v.description('Metadata of the execution snapshot.'),
      ),
      params: v.pipe(
        v.record(v.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema),
        v.description('Parameters used during the execution.'),
      ),
      taskExecutionDetails: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema),
        v.description('All of the task execution details at the given point of time.'),
      ),
    }),
  ),
  v.description('Contains the snapshot of the execution for a given checkpoint.'),
)

export type GoogleCloudIntegrationsV1alphaExecutionSnapshot = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      attemptStats: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaAttemptStatsSchema),
        v.description('List of Start and end time of the execution attempts.'),
      ),
      executionSnapshots: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema),
        v.description('List of snapshots taken during the execution.'),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'PENDING',
          'PROCESSING',
          'SUCCEEDED',
          'FAILED',
          'CANCELLED',
          'RETRY_ON_HOLD',
          'SUSPENDED',
        ]),
        v.description('Status of the execution.'),
      ),
    }),
  ),
  v.description(
    'Contains the details of the execution info: this includes the tasks execution details plus the event execution statistics.',
  ),
)

export type GoogleCloudIntegrationsV1alphaExecutionDetails = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaExecutionDetailsSchema
>

type GoogleCloudIntegrationsV1alphaExecutionType = {
  createTime?: string | undefined
  directSubExecutions?: GoogleCloudIntegrationsV1alphaExecutionType[] | undefined
  eventExecutionDetails?:
    | v.InferOutput<typeof EnterpriseCrmEventbusProtoEventExecutionDetailsSchema>
    | undefined
  executionDetails?:
    | v.InferOutput<typeof GoogleCloudIntegrationsV1alphaExecutionDetailsSchema>
    | undefined
  executionMethod?:
    | 'EXECUTION_METHOD_UNSPECIFIED'
    | 'POST'
    | 'POST_TO_QUEUE'
    | 'SCHEDULE'
    | undefined
  name?: string | undefined
  requestParameters?:
    | { [key: string]: v.InferOutput<typeof GoogleCloudIntegrationsV1alphaValueTypeSchema> }
    | undefined
  requestParams?:
    | v.InferOutput<typeof EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema>[]
    | undefined
  responseParameters?:
    | { [key: string]: v.InferOutput<typeof GoogleCloudIntegrationsV1alphaValueTypeSchema> }
    | undefined
  responseParams?:
    | v.InferOutput<typeof EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema>[]
    | undefined
  triggerId?: string | undefined
  updateTime?: string | undefined
}

export const GoogleCloudIntegrationsV1alphaExecutionSchema: v.GenericSchema<GoogleCloudIntegrationsV1alphaExecutionType> =
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Created time of the execution.'),
          v.metadata({ readOnly: true }),
        ),
        directSubExecutions: v.pipe(
          v.array(v.lazy(() => GoogleCloudIntegrationsV1alphaExecutionSchema)),
          v.description('Direct sub executions of the following Execution.'),
        ),
        eventExecutionDetails: v.pipe(
          EnterpriseCrmEventbusProtoEventExecutionDetailsSchema,
          v.description('The execution info about this event.'),
        ),
        executionDetails: v.pipe(
          GoogleCloudIntegrationsV1alphaExecutionDetailsSchema,
          v.description('Detailed info of this execution.'),
        ),
        executionMethod: v.pipe(
          v.picklist(['EXECUTION_METHOD_UNSPECIFIED', 'POST', 'POST_TO_QUEUE', 'SCHEDULE']),
          v.description('The ways user posts this event.'),
        ),
        name: v.pipe(v.string(), v.description('Auto-generated primary key.')),
        requestParameters: v.pipe(
          v.record(v.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema),
          v.description('Event parameters come in as part of the request.'),
        ),
        requestParams: v.pipe(
          v.array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema),
          v.description('Event parameters come in as part of the request.'),
        ),
        responseParameters: v.pipe(
          v.record(v.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema),
          v.description('Event parameters returned as part of the response.'),
        ),
        responseParams: v.pipe(
          v.array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema),
          v.description('Event parameters come out as part of the response.'),
        ),
        triggerId: v.pipe(
          v.string(),
          v.description(
            'The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. Last modified time of the execution.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The Execution resource contains detailed information of an individual integration execution.',
    ),
  )

export type GoogleCloudIntegrationsV1alphaExecution = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaExecutionSchema
>

export const GoogleCloudIntegrationsV1alphaFailurePolicySchema = v.pipe(
  v.partial(
    v.object({
      intervalTime: v.pipe(
        v.string(),
        v.description(
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_INTEGRATION_WITH_BACKOFF. Defines the initial interval in seconds for backoff.',
        ),
      ),
      maxRetries: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_INTEGRATION_WITH_BACKOFF. Defines the number of times the task will be retried if failed.',
        ),
      ),
      retryStrategy: v.pipe(
        v.picklist([
          'RETRY_STRATEGY_UNSPECIFIED',
          'IGNORE',
          'NONE',
          'FATAL',
          'FIXED_INTERVAL',
          'LINEAR_BACKOFF',
          'EXPONENTIAL_BACKOFF',
          'RESTART_INTEGRATION_WITH_BACKOFF',
        ]),
        v.description('Defines what happens to the task upon failure.'),
      ),
    }),
  ),
  v.description(
    'Policy that defines the task retry logic and failure type. If no FailurePolicy is defined for a task, all its dependent tasks will not be executed (i.e, a `retry_strategy` of NONE will be applied).',
  ),
)

export type GoogleCloudIntegrationsV1alphaFailurePolicy = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaFailurePolicySchema
>

export const GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('The message that notifies the user if the request succeeded or not.'),
      ),
    }),
  ),
  v.description('Returns success or error message'),
)

export type GoogleCloudIntegrationsV1alphaGenerateTokenResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema
>

export const GoogleCloudIntegrationsV1alphaProjectPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      ipEnablementState: v.pipe(
        v.picklist([
          'IP_ENABLEMENT_STATE_UNSPECIFIED',
          'IP_ENABLEMENT_STATE_STANDALONE',
          'IP_ENABLEMENT_STATE_APIGEE',
          'IP_ENABLEMENT_STATE_APIGEE_ENTITLED',
        ]),
        v.description('An enum value of what the enablement state is for the given project'),
      ),
      provisionedRegions: v.pipe(
        v.array(v.string()),
        v.description('A list of provisioned regions on the current project'),
      ),
    }),
  ),
  v.description('Metadata information for the given project'),
)

export type GoogleCloudIntegrationsV1alphaProjectProperties = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaProjectPropertiesSchema
>

export const GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      properties: v.pipe(
        GoogleCloudIntegrationsV1alphaProjectPropertiesSchema,
        v.description('Required. Required: The client configuration that was requested'),
      ),
    }),
  ),
  v.description('Response for the GetClientMetadata rpc'),
)

export type GoogleCloudIntegrationsV1alphaGetClientMetadataResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema
>

export const GoogleCloudIntegrationsV1alphaGetClientResponseSchema = v.pipe(
  v.partial(
    v.object({
      client: v.pipe(
        GoogleCloudIntegrationsV1alphaClientConfigSchema,
        v.description('Required. Required: The client configuration that was requested'),
      ),
    }),
  ),
  v.description('Response for the GetClient rpc'),
)

export type GoogleCloudIntegrationsV1alphaGetClientResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaGetClientResponseSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('Required. If any integration version is published.'),
      ),
      description: v.pipe(v.string(), v.description('Optional.')),
      name: v.pipe(v.string(), v.description('Required. The resource name of the integration.')),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Auto-generated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The integration definition.'),
)

export type GoogleCloudIntegrationsV1alphaIntegration = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaIntegrationSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema = v.pipe(
  v.partial(
    v.object({
      absolute: v.pipe(v.string(), v.description('Absolute value threshold.')),
      percentage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Percentage threshold.'),
      ),
    }),
  ),
  v.description(
    'The threshold value of the metric, above or below which the alert should be triggered. See EventAlertConfig or TaskAlertConfig for the different alert metric types in each case. For the *RATE metrics, one or both of these fields may be set. Zero is the default value and can be left at that. For *PERCENTILE_DURATION metrics, one or both of these fields may be set, and also, the duration threshold value should be specified in the threshold_duration_ms member below. For *AVERAGE_DURATION metrics, these fields should not be set at all. A different member, threshold_duration_ms, must be set in the EventAlertConfig or the TaskAlertConfig.',
  ),
)

export type GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValue = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema = v.pipe(
  v.partial(
    v.object({
      aggregationPeriod: v.pipe(
        v.string(),
        v.description(
          'The period over which the metric value should be aggregated and evaluated. Format is , where integer should be a positive integer and unit should be one of (s,m,h,d,w) meaning (second, minute, hour, day, week). For an EXPECTED_MIN threshold, this aggregation_period must be lesser than 24 hours.',
        ),
      ),
      alertThreshold: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
        ),
      ),
      disableAlert: v.pipe(
        v.boolean(),
        v.description(
          'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this integration alert.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Name of the alert. This will be displayed in the alert subject. If set, this name should be unique within the scope of the integration.',
        ),
      ),
      durationThreshold: v.pipe(
        v.string(),
        v.description(
          'Should be specified only for *AVERAGE_DURATION and *PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
        ),
      ),
      metricType: v.pipe(
        v.picklist([
          'METRIC_TYPE_UNSPECIFIED',
          'EVENT_ERROR_RATE',
          'EVENT_WARNING_RATE',
          'TASK_ERROR_RATE',
          'TASK_WARNING_RATE',
          'TASK_RATE',
          'EVENT_RATE',
          'EVENT_AVERAGE_DURATION',
          'EVENT_PERCENTILE_DURATION',
          'TASK_AVERAGE_DURATION',
          'TASK_PERCENTILE_DURATION',
        ]),
        v.description('The type of metric.'),
      ),
      onlyFinalAttempt: v.pipe(
        v.boolean(),
        v.description(
          'For either events or tasks, depending on the type of alert, count only final attempts, not retries.',
        ),
      ),
      thresholdType: v.pipe(
        v.picklist(['THRESHOLD_TYPE_UNSPECIFIED', 'EXPECTED_MIN', 'EXPECTED_MAX']),
        v.description(
          'The threshold type, whether lower(expected_min) or upper(expected_max), for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
        ),
      ),
      thresholdValue: v.pipe(
        GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema,
        v.description('The metric value, above or below which the alert should be triggered.'),
      ),
    }),
  ),
  v.description(
    'Message to be used to configure custom alerting in the {@code EventConfig} protos for an event.',
  ),
)

export type GoogleCloudIntegrationsV1alphaIntegrationAlertConfig = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationParameterSchema = v.pipe(
  v.partial(
    v.object({
      dataType: v.pipe(
        v.picklist([
          'INTEGRATION_PARAMETER_DATA_TYPE_UNSPECIFIED',
          'STRING_VALUE',
          'INT_VALUE',
          'DOUBLE_VALUE',
          'BOOLEAN_VALUE',
          'STRING_ARRAY',
          'INT_ARRAY',
          'DOUBLE_ARRAY',
          'BOOLEAN_ARRAY',
          'JSON_VALUE',
          'PROTO_VALUE',
          'PROTO_ARRAY',
        ]),
        v.description('Type of the parameter.'),
      ),
      defaultValue: v.pipe(
        GoogleCloudIntegrationsV1alphaValueTypeSchema,
        v.description(
          'Default values for the defined keys. Each value can either be string, int, double or any proto message or a serialized object.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The name (without prefix) to be displayed in the UI for this parameter. E.g. if the key is "foo.bar.myName", then the name would be "myName".',
        ),
      ),
      inputOutputType: v.pipe(
        v.picklist(['IN_OUT_TYPE_UNSPECIFIED', 'IN', 'OUT', 'IN_OUT']),
        v.description('Specifies the input/output type for the parameter.'),
      ),
      isTransient: v.pipe(
        v.boolean(),
        v.description('Whether this parameter is a transient parameter.'),
      ),
      jsonSchema: v.pipe(
        v.string(),
        v.description(
          'This schema will be used to validate runtime JSON-typed values of this parameter.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
        ),
      ),
      producer: v.pipe(
        v.string(),
        v.description(
          'The identifier of the node (TaskConfig/TriggerConfig) this parameter was produced by, if it is a transient param or a copy of an input param.',
        ),
      ),
      searchable: v.pipe(v.boolean(), v.description('Searchable in the execution log or not.')),
    }),
  ),
  v.description(
    'Integration Parameter is defined in the integration config and are used to provide information about data types of the expected parameters and provide any default values if needed. They can also be used to add custom attributes. These are static in nature and should not be used for dynamic event definition.',
  ),
)

export type GoogleCloudIntegrationsV1alphaIntegrationParameter = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaIntegrationParameterSchema
>

export const GoogleCloudIntegrationsV1alphaSuccessPolicySchema = v.pipe(
  v.partial(
    v.object({
      finalState: v.pipe(
        v.picklist(['FINAL_STATE_UNSPECIFIED', 'SUCCEEDED', 'SUSPENDED']),
        v.description(
          'State to which the execution snapshot status will be set if the task succeeds.',
        ),
      ),
    }),
  ),
  v.description('Policy that dictates the behavior for the task after it completes successfully.'),
)

export type GoogleCloudIntegrationsV1alphaSuccessPolicy = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaSuccessPolicySchema
>

export const GoogleCloudIntegrationsV1alphaTaskConfigSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. User-provided description intended to give additional business context about the task.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Optional. User-provided label that is attached to this TaskConfig in the UI.',
        ),
      ),
      errorCatcherId: v.pipe(
        v.string(),
        v.description(
          'Optional. Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
        ),
      ),
      externalTaskType: v.pipe(
        v.picklist(['EXTERNAL_TASK_TYPE_UNSPECIFIED', 'NORMAL_TASK', 'ERROR_TASK']),
        v.description('Optional. External task type of the task'),
      ),
      failurePolicy: v.pipe(
        GoogleCloudIntegrationsV1alphaFailurePolicySchema,
        v.description(
          'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for asynchronous calls to Eventbus alone (Post To Queue, Schedule etc.).',
        ),
      ),
      jsonValidationOption: v.pipe(
        v.picklist([
          'JSON_VALIDATION_OPTION_UNSPECIFIED',
          'SKIP',
          'PRE_EXECUTION',
          'POST_EXECUTION',
          'PRE_POST_EXECUTION',
        ]),
        v.description(
          'Optional. If set, overrides the option configured in the Task implementation class.',
        ),
      ),
      nextTasks: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaNextTaskSchema),
        v.description(
          'Optional. The set of tasks that are next in line to be executed as per the execution graph defined for the parent event, specified by `event_config_id`. Each of these next tasks are executed only if the condition associated with them evaluates to true.',
        ),
      ),
      nextTasksExecutionPolicy: v.pipe(
        v.picklist(['NEXT_TASKS_EXECUTION_POLICY_UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH']),
        v.description(
          'Optional. The policy dictating the execution of the next set of tasks for the current task.',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), GoogleCloudIntegrationsV1alphaEventParameterSchema),
        v.description('Optional. The customized parameters the user can pass to this task.'),
      ),
      position: v.pipe(
        GoogleCloudIntegrationsV1alphaCoordinateSchema,
        v.description(
          'Optional. Informs the front-end application where to draw this error catcher config on the UI.',
        ),
      ),
      successPolicy: v.pipe(
        GoogleCloudIntegrationsV1alphaSuccessPolicySchema,
        v.description('Optional. Determines what action to take upon successful task completion.'),
      ),
      synchronousCallFailurePolicy: v.pipe(
        GoogleCloudIntegrationsV1alphaFailurePolicySchema,
        v.description(
          'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for synchronous calls to Eventbus alone (Post).',
        ),
      ),
      task: v.pipe(v.string(), v.description('Optional. The name for the task.')),
      taskExecutionStrategy: v.pipe(
        v.picklist([
          'TASK_EXECUTION_STRATEGY_UNSPECIFIED',
          'WHEN_ALL_SUCCEED',
          'WHEN_ANY_SUCCEED',
          'WHEN_ALL_TASKS_AND_CONDITIONS_SUCCEED',
        ]),
        v.description('Optional. The policy dictating the execution strategy of this task.'),
      ),
      taskId: v.pipe(
        v.string(),
        v.description(
          'Required. The identifier of this task within its parent event config, specified by the client. This should be unique among all the tasks belong to the same event config. We use this field as the identifier to find next tasks (via field `next_tasks.task_id`).',
        ),
      ),
      taskTemplate: v.pipe(
        v.string(),
        v.description(
          'Optional. Used to define task-template name if task is of type task-template',
        ),
      ),
    }),
  ),
  v.description(
    'The task configuration details. This is not the implementation of Task. There might be multiple TaskConfigs for the same Task.',
  ),
)

export type GoogleCloudIntegrationsV1alphaTaskConfig = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaTaskConfigSchema
>

export const GoogleCloudIntegrationsV1alphaTriggerConfigSchema = v.pipe(
  v.partial(
    v.object({
      alertConfig: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema),
        v.description(
          'Optional. An alert threshold configuration for the [trigger + client + integration] tuple. If these values are not specified in the trigger config, default values will be populated by the system. Note that there must be exactly one alert threshold configured per [client + trigger + integration] when published.',
        ),
      ),
      cloudSchedulerConfig: v.pipe(
        GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema,
        v.description('Optional. Cloud Scheduler Trigger related metadata'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. User-provided description intended to give additional business context about the task.',
        ),
      ),
      errorCatcherId: v.pipe(
        v.string(),
        v.description(
          'Optional. Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description('Optional. The user created label for a particular trigger.'),
      ),
      nextTasksExecutionPolicy: v.pipe(
        v.picklist(['NEXT_TASKS_EXECUTION_POLICY_UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH']),
        v.description('Optional. Dictates how next tasks will be executed.'),
      ),
      position: v.pipe(
        GoogleCloudIntegrationsV1alphaCoordinateSchema,
        v.description(
          'Optional. Informs the front-end application where to draw this error catcher config on the UI.',
        ),
      ),
      properties: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Configurable properties of the trigger, not to be confused with integration parameters. E.g. "name" is a property for API triggers and "subscription" is a property for Pub/sub triggers.',
        ),
      ),
      startTasks: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaNextTaskSchema),
        v.description(
          'Optional. Set of tasks numbers from where the integration execution is started by this trigger. If this is empty, then integration is executed with default start tasks. In the list of start tasks, none of two tasks can have direct ancestor-descendant relationships (i.e. in a same integration execution graph).',
        ),
      ),
      triggerId: v.pipe(v.string(), v.description('Optional. The backend trigger ID.')),
      triggerNumber: v.pipe(
        v.string(),
        v.description(
          'Required. A number to uniquely identify each trigger config within the integration on UI.',
        ),
      ),
      triggerType: v.pipe(
        v.picklist([
          'TRIGGER_TYPE_UNSPECIFIED',
          'CRON',
          'API',
          'SFDC_CHANNEL',
          'CLOUD_PUBSUB_EXTERNAL',
          'SFDC_CDC_CHANNEL',
          'CLOUD_SCHEDULER',
        ]),
        v.description('Optional. Type of trigger'),
      ),
    }),
  ),
  v.description('Configuration detail of a trigger.'),
)

export type GoogleCloudIntegrationsV1alphaTriggerConfig = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaTriggerConfigSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationVersionSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Auto-generated.'),
        v.metadata({ readOnly: true }),
      ),
      databasePersistencePolicy: v.pipe(
        v.picklist(['DATABASE_PERSISTENCE_POLICY_UNSPECIFIED', 'DATABASE_PERSISTENCE_DISABLED']),
        v.description(
          'Optional. Flag to disable database persistence for execution data, including event execution info, execution export info, execution metadata index and execution param index.',
        ),
      ),
      description: v.pipe(v.string(), v.description('Optional. The integration description.')),
      errorCatcherConfigs: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema),
        v.description(
          "Optional. Error Catch Task configuration for the integration. It's optional.",
        ),
      ),
      integrationParameters: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaIntegrationParameterSchema),
        v.description(
          'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
        ),
      ),
      integrationParametersInternal: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema,
        v.description(
          'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
        ),
      ),
      lastModifierEmail: v.pipe(
        v.string(),
        v.description(
          "Optional. The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
        ),
      ),
      lockHolder: v.pipe(
        v.string(),
        v.description(
          "Optional. The edit lock holder's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Auto-generated primary key.'),
        v.metadata({ readOnly: true }),
      ),
      origin: v.pipe(
        v.picklist(['UNSPECIFIED', 'UI', 'PIPER_V2', 'PIPER_V3', 'APPLICATION_IP_PROVISIONING']),
        v.description('Optional. The origin that indicates where this integration is coming from.'),
      ),
      parentTemplateId: v.pipe(
        v.string(),
        v.description(
          'Optional. The id of the template which was used to create this integration_version.',
        ),
      ),
      runAsServiceAccount: v.pipe(
        v.string(),
        v.description(
          'Optional. The run-as service account email, if set and auth config is not configured, that will be used to generate auth token to be used in Connector task, Rest caller task and Cloud function task.',
        ),
      ),
      snapshotNumber: v.pipe(
        v.string(),
        v.description(
          'Optional. An increasing sequence that is set when a new snapshot is created. The last created snapshot can be identified by [workflow_name, org_id latest(snapshot_number)]. However, last created snapshot need not be same as the HEAD. So users should always use "HEAD" tag to identify the head.',
        ),
      ),
      state: v.pipe(
        v.picklist(['INTEGRATION_STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'ARCHIVED', 'SNAPSHOT']),
        v.description('Output only. User should not set it as an input.'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['UNKNOWN', 'DRAFT', 'ACTIVE', 'ARCHIVED', 'SNAPSHOT']),
        v.description('Output only. Generated by eventbus. User should not set it as an input.'),
        v.metadata({ readOnly: true }),
      ),
      taskConfigs: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaTaskConfigSchema),
        v.description(
          "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
        ),
      ),
      taskConfigsInternal: v.pipe(
        v.array(EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema),
        v.description(
          "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
        ),
      ),
      teardown: v.pipe(
        EnterpriseCrmEventbusProtoTeardownSchema,
        v.description(
          'Optional. Contains a graph of tasks that will be executed before putting the event in a terminal state (SUCCEEDED/FAILED/FATAL), regardless of success or failure, similar to "finally" in code.',
        ),
      ),
      triggerConfigs: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaTriggerConfigSchema),
        v.description('Optional. Trigger configurations.'),
      ),
      triggerConfigsInternal: v.pipe(
        v.array(EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema),
        v.description('Optional. Trigger configurations.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Auto-generated.'),
        v.metadata({ readOnly: true }),
      ),
      userLabel: v.pipe(
        v.string(),
        v.description(
          'Optional. A user-defined label that annotates an integration version. Typically, this is only set when the integration version is created.',
        ),
      ),
    }),
  ),
  v.description('The integration version definition.'),
)

export type GoogleCloudIntegrationsV1alphaIntegrationVersion = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaIntegrationVersionSchema
>

export const GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema = v.pipe(
  v.partial(
    v.object({
      suspensionResult: v.pipe(
        v.string(),
        v.description(
          'User passed in suspension result and will be used to control workflow execution branching behavior by setting up corresponnding edge condition with suspension result. For example, if you want to lift the suspension, you can pass "Approved", or if you want to reject the suspension and terminate workfloe execution, you can pass "Rejected" and terminate the workflow execution with configuring the edge condition.',
        ),
      ),
    }),
  ),
  v.description('Request for lift Suspension'),
)

export type GoogleCloudIntegrationsV1alphaLiftSuspensionRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema = v.pipe(
  v.partial(
    v.object({
      eventExecutionInfoId: v.pipe(v.string(), v.description('Execution Id that will be returned')),
    }),
  ),
  v.description('Response of lift Suspense'),
)

export type GoogleCloudIntegrationsV1alphaLiftSuspensionResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema = v.pipe(
  v.partial(
    v.object({
      scriptId: v.pipe(
        v.string(),
        v.description('The id of the Apps Script project to be linked.'),
      ),
    }),
  ),
  v.description('Request for LinkAppsScriptProject rpc call.'),
)

export type GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema
>

export const GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema = v.pipe(
  v.partial(
    v.object({
      scriptId: v.pipe(v.string(), v.description('The id of the linked Apps Script project.')),
    }),
  ),
  v.description('Response for LinkAppsScriptProject rpc call.'),
)

export type GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      authConfigs: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaAuthConfigSchema),
        v.description('The list of AuthConfigs retrieved.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The token used to retrieve the next page of results.'),
      ),
    }),
  ),
  v.description('Response to list AuthConfigs.'),
)

export type GoogleCloudIntegrationsV1alphaListAuthConfigsResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificates: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaCertificateSchema),
        v.description('The list of Certificates retrieved.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The token used to retrieve the next page of results.'),
      ),
    }),
  ),
  v.description('Response to list Certificates.'),
)

export type GoogleCloudIntegrationsV1alphaListCertificatesResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      connections: v.pipe(
        v.array(GoogleCloudConnectorsV1ConnectionSchema),
        v.description('Connections.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('Next page token.')),
    }),
  ),
  v.description('Response containing Connections listed by region.'),
)

export type GoogleCloudIntegrationsV1alphaListConnectionsResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      executionInfos: v.pipe(
        v.array(EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema),
        v.description('Required. The detailed information of requested executions.'),
      ),
      executions: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaExecutionSchema),
        v.description('The detailed information of requested executions'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The token used to retrieve the next page results.'),
      ),
    }),
  ),
  v.description('Response for listing the integration execution data.'),
)

export type GoogleCloudIntegrationsV1alphaListExecutionsResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      integrationVersions: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema),
        v.description('The integrations which match the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      noPermission: v.pipe(
        v.boolean(),
        v.description('Whether the user has no permission on the version or not.'),
      ),
    }),
  ),
  v.description('Response for ListIntegrationVersions.'),
)

export type GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      integrations: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaIntegrationSchema),
        v.description('The integrations which match the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The next page token for the response.')),
    }),
  ),
  v.description('Response for ListIntegrations.'),
)

export type GoogleCloudIntegrationsV1alphaListIntegrationsResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(v.string(), v.description('Name of the action.')),
      inputSchema: v.pipe(v.string(), v.description('Input parameter schema for the action.')),
      outputSchema: v.pipe(v.string(), v.description('Output parameter schema for the action.')),
    }),
  ),
  v.description('Metadata of an action, including schemas for its inputs and outputs.'),
)

export type GoogleCloudIntegrationsV1alphaRuntimeActionSchema = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema
>

export const GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('Next page token.')),
      runtimeActionSchemas: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema),
        v.description('Runtime action schemas.'),
      ),
    }),
  ),
  v.description('Response for listing RuntimeActionSchemas for a specific Connection.'),
)

export type GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema
>

export const GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema = v.pipe(
  v.partial(
    v.object({
      arrayFieldSchema: v.pipe(
        v.string(),
        v.description('The above schema, but for an array of the associated entity.'),
      ),
      entity: v.pipe(v.string(), v.description('Name of the entity.')),
      fieldSchema: v.pipe(v.string(), v.description('List of fields in the entity.')),
    }),
  ),
  v.description('Metadata of an entity, including a schema for its properties.'),
)

export type GoogleCloudIntegrationsV1alphaRuntimeEntitySchema = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema
>

export const GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('Next page token.')),
      runtimeEntitySchemas: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema),
        v.description('Runtime entity schemas.'),
      ),
    }),
  ),
  v.description('Response for listing RuntimeEntitySchemas for a specific Connection.'),
)

export type GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSfdcChannelSchema = v.pipe(
  v.partial(
    v.object({
      channelTopic: v.pipe(
        v.string(),
        v.description('The Channel topic defined by salesforce once an channel is opened'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the channel is created'),
        v.metadata({ readOnly: true }),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the channel was deleted. Empty if not deleted.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('The description for this channel')),
      displayName: v.pipe(
        v.string(),
        v.description('Client level unique name/alias to easily reference a channel.'),
      ),
      isActive: v.pipe(
        v.boolean(),
        v.description(
          'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
        ),
      ),
      lastReplayId: v.pipe(v.string(), v.description('Last sfdc messsage replay id for channel')),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the SFDC channel projects/{project}/locations/{location}/sfdcInstances/{sfdc_instance}/sfdcChannels/{sfdc_channel}.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the channel was last updated'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The SfdcChannel that points to a CDC or Platform Event Channel.'),
)

export type GoogleCloudIntegrationsV1alphaSfdcChannel = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaSfdcChannelSchema
>

export const GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('The token used to retrieve the next page of results.'),
      ),
      sfdcChannels: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaSfdcChannelSchema),
        v.description('The list of SfdcChannels retrieved.'),
      ),
    }),
  ),
  v.description('Response to list SfdcChannels.'),
)

export type GoogleCloudIntegrationsV1alphaListSfdcChannelsResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSfdcInstanceSchema = v.pipe(
  v.partial(
    v.object({
      authConfigId: v.pipe(
        v.array(v.string()),
        v.description('A list of AuthConfigs that can be tried to open the channel to SFDC'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the instance is created'),
        v.metadata({ readOnly: true }),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the instance was deleted. Empty if not deleted.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('A description of the sfdc instance.')),
      displayName: v.pipe(
        v.string(),
        v.description('User selected unique name/alias to easily reference an instance.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the SFDC instance projects/{project}/locations/{location}/sfdcInstances/{sfdcInstance}.',
        ),
      ),
      serviceAuthority: v.pipe(
        v.string(),
        v.description(
          'URL used for API calls after authentication (the login authority is configured within the referenced AuthConfig).',
        ),
      ),
      sfdcOrgId: v.pipe(
        v.string(),
        v.description('The SFDC Org Id. This is defined in salesforce.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the instance was last updated'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The SfdcInstance resource use to hold channels and connection config data.'),
)

export type GoogleCloudIntegrationsV1alphaSfdcInstance = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaSfdcInstanceSchema
>

export const GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('The token used to retrieve the next page of results.'),
      ),
      sfdcInstances: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema),
        v.description('The list of SfdcInstances retrieved.'),
      ),
    }),
  ),
  v.description('Response to list SfdcInstances.'),
)

export type GoogleCloudIntegrationsV1alphaListSfdcInstancesResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema = v.pipe(
  v.partial(
    v.object({
      expireTime: v.pipe(
        v.string(),
        v.description('Output only. Time after which the suspension expires, if no action taken.'),
        v.metadata({ readOnly: true }),
      ),
      liftWhenExpired: v.pipe(
        v.boolean(),
        v.description(
          'Whether the suspension will be REJECTED or LIFTED upon expiration. REJECTED is the default behavior.',
        ),
      ),
      remindTime: v.pipe(
        v.string(),
        v.description(
          'Time after the previous suspension action reminder, if any, is sent using the selected notification option, for a suspension which is still PENDING_UNSPECIFIED.',
        ),
      ),
    }),
  ),
  v.description('Expiration configs for the approval request.'),
)

export type GoogleCloudIntegrationsV1alphaSuspensionApprovalExpiration = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema = v.pipe(
  v.partial(
    v.object({
      customMessage: v.pipe(v.string(), v.description('Information to provide for recipients.')),
      emailAddresses: v.pipe(
        v.array(v.string()),
        v.description('Email addresses to send approval request to.'),
      ),
      expiration: v.pipe(
        GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema,
        v.description(
          'Indicates the next steps when no external actions happen on the suspension.',
        ),
      ),
    }),
  ),
  v.description('Configurations for approving the Suspension.'),
)

export type GoogleCloudIntegrationsV1alphaSuspensionApprovalConfig = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionAuditSchema = v.pipe(
  v.partial(
    v.object({
      resolveTime: v.pipe(v.string(), v.description('Time at which this suspension was resolved.')),
      resolver: v.pipe(
        v.string(),
        v.description('Email address of the person who resolved this suspension.'),
      ),
    }),
  ),
  v.description('Contains when and by whom the suspension was resolved.'),
)

export type GoogleCloudIntegrationsV1alphaSuspensionAudit = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaSuspensionAuditSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionSchema = v.pipe(
  v.partial(
    v.object({
      approvalConfig: v.pipe(
        GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema,
        v.description('Controls the notifications and approval permissions for this suspension.'),
      ),
      audit: v.pipe(
        GoogleCloudIntegrationsV1alphaSuspensionAuditSchema,
        v.description('Metadata pertaining to the resolution of this suspension.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Auto-generated.'),
        v.metadata({ readOnly: true }),
      ),
      eventExecutionInfoId: v.pipe(
        v.string(),
        v.description('Required. ID of the associated execution.'),
      ),
      integration: v.pipe(
        v.string(),
        v.description('Required. The name of the originating integration.'),
      ),
      lastModifyTime: v.pipe(
        v.string(),
        v.description('Output only. Auto-generated.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Resource name for suspensions suspension/{suspension_id}'),
      ),
      state: v.pipe(
        v.picklist(['RESOLUTION_STATE_UNSPECIFIED', 'PENDING', 'REJECTED', 'LIFTED']),
        v.description(
          'Required. State of this suspension, indicating what action a resolver has taken.',
        ),
      ),
      suspensionConfig: v.pipe(
        EnterpriseCrmEventbusProtoSuspensionConfigSchema,
        v.description('Controls the notifications and resolver permissions for this suspension.'),
      ),
      taskId: v.pipe(
        v.string(),
        v.description('Required. Task id of the associated SuspensionTask.'),
      ),
    }),
  ),
  v.description('A record representing a suspension.'),
)

export type GoogleCloudIntegrationsV1alphaSuspension = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaSuspensionSchema
>

export const GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Token to retrieve the next page of results.'),
      ),
      suspensions: v.pipe(
        v.array(GoogleCloudIntegrationsV1alphaSuspensionSchema),
        v.description(
          'The suspensions for the relevant execution which the caller has permissions to view and resolve.',
        ),
      ),
    }),
  ),
  v.description('Response for Suspensions.ListSuspensions.'),
)

export type GoogleCloudIntegrationsV1alphaListSuspensionsResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema = v.pipe(
  v.partial(
    v.object({
      cloudKmsConfig: v.pipe(
        GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema,
        v.description(
          'Optional. OPTIONAL: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
        ),
      ),
      createSampleWorkflows: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates if sample workflow should be created along with provisioning',
        ),
      ),
      provisionGmek: v.pipe(
        v.boolean(),
        v.description('Optional. Indicates provision with GMEK or CMEK'),
      ),
    }),
  ),
  v.description('Request for the Provision rpc'),
)

export type GoogleCloudIntegrationsV1alphaProvisionClientRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema
>

export const GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for PublishIntegrationVersion.'),
)

export type GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response for PublishIntegrationVersion.'),
)

export type GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema = v.pipe(
  v.partial(
    v.object({
      suspension: v.pipe(
        GoogleCloudIntegrationsV1alphaSuspensionSchema,
        v.description(
          'Suspension, containing the event_execution_info_id, task_id, and state to set on the corresponding suspension record.',
        ),
      ),
    }),
  ),
  v.description('Request for [Suspensions.ResolveSuspensions].'),
)

export type GoogleCloudIntegrationsV1alphaResolveSuspensionRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response for Suspensions.ResolveSuspensions.'),
)

export type GoogleCloudIntegrationsV1alphaResolveSuspensionResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      inputParameters: v.pipe(
        v.record(v.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema),
        v.description('Optional. Input parameters used by integration execution.'),
      ),
      parameterEntries: v.pipe(
        v.array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema),
        v.description(
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
        ),
      ),
      parameters: v.pipe(
        EnterpriseCrmEventbusProtoEventParametersSchema,
        v.description('Passed in as parameters to each integration execution.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
        ),
      ),
      scheduleTime: v.pipe(
        v.string(),
        v.description(
          'The time that the integration should be executed. If the time is less or equal to the current time, the integration is executed immediately.',
        ),
      ),
      triggerId: v.pipe(
        v.string(),
        v.description(
          'Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id)',
        ),
      ),
    }),
  ),
  v.description('The request for scheduling an integration.'),
)

export type GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema
>

export const GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      executionInfoIds: v.pipe(
        v.array(v.string()),
        v.description('The execution info id for the executed integrations.'),
      ),
    }),
  ),
  v.description('The response for executing an integration.'),
)

export type GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema = v.pipe(
  v.partial(
    v.object({
      cloudKmsConfig: v.pipe(
        GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema,
        v.description(
          'Required. REQUIRED: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
        ),
      ),
    }),
  ),
  v.description('Request for the SwitchEncryption rpc'),
)

export type GoogleCloudIntegrationsV1alphaSwitchEncryptionRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for TakeoverEditLock.'),
)

export type GoogleCloudIntegrationsV1alphaTakeoverEditLockRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema
>

export const GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema = v.pipe(
  v.partial(
    v.object({
      integrationVersion: v.pipe(
        GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
        v.description('Version after the lock is acquired by the new user.'),
      ),
    }),
  ),
  v.description('Response for TakeoverEditLock.'),
)

export type GoogleCloudIntegrationsV1alphaTakeoverEditLockResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema
>

export const GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.pipe(
        v.string(),
        v.description(
          'Required. This is used to identify the client on whose behalf the event will be executed.',
        ),
      ),
      deadlineSecondsTime: v.pipe(
        v.string(),
        v.description('Optional. custom deadline of the rpc'),
      ),
      inputParameters: v.pipe(
        v.record(v.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema),
        v.description('Optional. Input parameters used during integration execution.'),
      ),
      integrationVersion: v.pipe(
        GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
        v.description('Required. integration config to execute the workflow'),
      ),
      parameters: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
        v.description('Optional. Passed in as parameters to each integration execution.'),
      ),
      testMode: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Can be specified in the event request, otherwise false (default). If true, enables tasks with condition "test_mode = true". If false, disables tasks with condition "test_mode = true" if global test mode (set by platform) is also false {@link EventBusConfig}.',
        ),
      ),
      triggerId: v.pipe(
        v.string(),
        v.description(
          'Required. The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
        ),
      ),
    }),
  ),
  v.description('The request for testing an integration.'),
)

export type GoogleCloudIntegrationsV1alphaTestIntegrationsRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema
>

export const GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      eventParameters: v.pipe(
        EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
        v.description('Details for the integration that were executed.'),
      ),
      executionFailed: v.pipe(
        v.boolean(),
        v.description('Is true if any execution in the integration failed. False otherwise.'),
      ),
      executionId: v.pipe(
        v.string(),
        v.description('The id of the execution corresponding to this run of integration.'),
      ),
      parameterEntries: v.pipe(
        v.array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema),
        v.description(
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema),
        v.description(
          'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
        ),
      ),
    }),
  ),
  v.description('The response for testing an integration.'),
)

export type GoogleCloudIntegrationsV1alphaTestIntegrationsResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for UnpublishIntegrationVersion.'),
)

export type GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.string(), v.description('The textproto of the integration_version.')),
      fileFormat: v.pipe(
        v.picklist(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML']),
        v.description('File format for upload request.'),
      ),
    }),
  ),
  v.description('Request for UploadIntegrationVersion.'),
)

export type GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequest = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      integrationVersion: v.pipe(
        GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
        v.description('The uploaded integration.'),
      ),
    }),
  ),
  v.description('Response for UploadIntegrationVersion.'),
)

export type GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponse = v.InferOutput<
  typeof GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1CallbackGenerateTokenHandler = defineHandler({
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
      code: v.string(),
      gcpProjectId: v.string(),
      product: v.picklist(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY']),
      redirectUri: v.string(),
      state: v.string(),
    }),
  ),
  response: GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema,
})

export const getV1ConnectorPlatformRegionsEnumerateHandler = defineHandler({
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
  response: GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema,
})

export const postV1IntegrationVersionTakeoverEditLockHandler = defineHandler({
  param: v.object({ integrationVersion: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema,
  response: GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  response: GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
      updateMask: v.string(),
      'clientCertificate.passphrase': v.string(),
      'clientCertificate.sslCertificate': v.string(),
    }),
  ),
  json: GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
  response: GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema,
  response: GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema,
})

export const getV1NameDownloadHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
      fileFormat: v.picklist(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML']),
    }),
  ),
  response: GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema,
})

export const postV1NameExecuteHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema,
  response: GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema,
})

export const postV1NameLiftHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema,
  response: GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema,
})

export const postV1NamePublishHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema,
  response: GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema,
})

export const postV1NameResolveHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema,
  response: GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema,
})

export const postV1NameScheduleHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema,
  response: GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema,
})

export const postV1NameTestHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema,
  response: GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema,
})

export const postV1NameUnpublishHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1ParentAppsScriptProjectsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema,
  response: GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema,
})

export const postV1ParentAppsScriptProjectsLinkHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema,
  response: GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema,
})

export const getV1ParentAuthConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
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
  response: GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema,
})

export const postV1ParentAuthConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      'clientCertificate.encryptedPrivateKey': v.string(),
      'clientCertificate.passphrase': v.string(),
      'clientCertificate.sslCertificate': v.string(),
    }),
  ),
  json: GoogleCloudIntegrationsV1alphaAuthConfigSchema,
  response: GoogleCloudIntegrationsV1alphaAuthConfigSchema,
})

export const getV1ParentCertificatesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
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
  response: GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema,
})

export const postV1ParentCertificatesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaCertificateSchema,
  response: GoogleCloudIntegrationsV1alphaCertificateSchema,
})

export const getV1ParentClientmetadataHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  response: GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema,
})

export const getV1ParentClientsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  response: GoogleCloudIntegrationsV1alphaGetClientResponseSchema,
})

export const postV1ParentClientsDeprovisionHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1ParentClientsProvisionHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1ParentClientsSwitchHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1ParentCloudFunctionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema,
  response: GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema,
})

export const getV1ParentConnectionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      orderBy: v.string(),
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
  response: GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema,
})

export const getV1ParentExecutionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      'filterParams.customFilter': v.string(),
      'filterParams.endTime': v.string(),
      'filterParams.eventStatuses': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filterParams.executionId': v.string(),
      'filterParams.parameterKey': v.string(),
      'filterParams.parameterPairKey': v.string(),
      'filterParams.parameterPairValue': v.string(),
      'filterParams.parameterType': v.string(),
      'filterParams.parameterValue': v.string(),
      'filterParams.startTime': v.string(),
      'filterParams.taskStatuses': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filterParams.workflowName': v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      readMask: v.string(),
      refreshAcl: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      truncateParams: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema,
})

export const getV1ParentIntegrationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      orderBy: v.string(),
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
  response: GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema,
})

export const getV1ParentRuntimeActionSchemasHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  response: GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema,
})

export const getV1ParentRuntimeEntitySchemasHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  response: GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema,
})

export const getV1ParentSfdcChannelsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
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
  response: GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema,
})

export const postV1ParentSfdcChannelsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
  response: GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
})

export const getV1ParentSfdcInstancesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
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
  response: GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema,
})

export const postV1ParentSfdcInstancesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaSfdcInstanceSchema,
  response: GoogleCloudIntegrationsV1alphaSfdcInstanceSchema,
})

export const getV1ParentSuspensionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      orderBy: v.string(),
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
  response: GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema,
})

export const getV1ParentVersionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      fieldMask: v.string(),
      filter: v.string(),
      orderBy: v.string(),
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
  response: GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema,
})

export const postV1ParentVersionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      newIntegration: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
  response: GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
})

export const postV1ParentVersionsUploadHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema,
  response: GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema,
})
