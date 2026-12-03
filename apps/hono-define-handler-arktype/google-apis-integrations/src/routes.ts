import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const CrmlogErrorCodeSchema = type({
  'commonErrorCode?': type.enumerated(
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
  ),
}).describe(
  'Registered ids for errors, as "oneof" enums. Each task or logical grouping of tasks may share the same enum.',
)

export type CrmlogErrorCode = typeof CrmlogErrorCodeSchema.infer

export const EnterpriseCrmEventbusAuthconfigAuthConfigTaskParamSchema = type({
  'allowedCredentialTypes?': type(
    "'CREDENTIAL_TYPE_UNSPECIFIED' | 'USERNAME_AND_PASSWORD' | 'API_KEY' | 'OAUTH2_AUTHORIZATION_CODE' | 'OAUTH2_IMPLICIT' | 'OAUTH2_CLIENT_CREDENTIALS' | 'OAUTH2_RESOURCE_OWNER_CREDENTIALS' | 'JWT' | 'AUTH_TOKEN' | 'SERVICE_ACCOUNT' | 'CLIENT_CERTIFICATE_ONLY' | 'OIDC_TOKEN'",
  )
    .array()
    .describe(
      'Defines the credential types to be supported as Task may restrict specific types to use, e.g. Cloud SQL Task will use username/password type only.',
    ),
  'allowedServiceAccountInContext?': 'boolean',
  'authConfigId?': type('string').describe('UUID of the AuthConfig.'),
  'scope?': type('string').describe('A space-delimited list of requested scope permissions.'),
  'useServiceAccountInContext?': 'boolean',
})

export type EnterpriseCrmEventbusAuthconfigAuthConfigTaskParam =
  typeof EnterpriseCrmEventbusAuthconfigAuthConfigTaskParamSchema.infer

export const EnterpriseCrmEventbusProtoTokenSchema = type({ 'name?': 'string', 'value?': 'string' })

export type EnterpriseCrmEventbusProtoToken = typeof EnterpriseCrmEventbusProtoTokenSchema.infer

export const EnterpriseCrmEventbusProtoAddressSchema = type({
  'email?': type('string').describe('Required.'),
  'name?': 'string',
  'tokens?': type(EnterpriseCrmEventbusProtoTokenSchema).array(),
}).describe(
  'Email address along with optional name and tokens. These tokens will be substituted for the variables in the form of [{var_name}], where var_name could be any string of no more than 32 bytes.',
)

export type EnterpriseCrmEventbusProtoAddress = typeof EnterpriseCrmEventbusProtoAddressSchema.infer

export const EnterpriseCrmEventbusProtoDoubleArraySchema = type({ 'values?': 'number[]' })

export type EnterpriseCrmEventbusProtoDoubleArray =
  typeof EnterpriseCrmEventbusProtoDoubleArraySchema.infer

export const EnterpriseCrmEventbusProtoIntArraySchema = type({ 'values?': 'string[]' })

export type EnterpriseCrmEventbusProtoIntArray =
  typeof EnterpriseCrmEventbusProtoIntArraySchema.infer

export const EnterpriseCrmEventbusProtoStringArraySchema = type({ 'values?': 'string[]' })

export type EnterpriseCrmEventbusProtoStringArray =
  typeof EnterpriseCrmEventbusProtoStringArraySchema.infer

export const EnterpriseCrmEventbusProtoValueTypeSchema = type({
  'booleanValue?': 'boolean',
  'doubleArray?': EnterpriseCrmEventbusProtoDoubleArraySchema,
  'doubleValue?': 'number',
  'intArray?': EnterpriseCrmEventbusProtoIntArraySchema,
  'intValue?': 'string',
  'protoValue?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }),
  'stringArray?': EnterpriseCrmEventbusProtoStringArraySchema,
  'stringValue?': 'string',
}).describe(
  'Used for define type for values. Currently supported value types include int, string, double, array, and any proto message.',
)

export type EnterpriseCrmEventbusProtoValueType =
  typeof EnterpriseCrmEventbusProtoValueTypeSchema.infer

export const EnterpriseCrmLoggingGwsSanitizeOptionsSchema = type({
  'isAlreadySanitized?': type('boolean').describe(
    'If true, the value has already been sanitized and needs no further sanitization. For instance, a D3 customer id is already an obfuscated entity and *might not* need further sanitization.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'GWS' | 'GTS' | 'ALL'")
    .array()
    .describe('To which type(s) of logs the sanitize options apply.'),
  'privacy?': "'PRIVACY_TYPE_UNSPECIFIED' | 'NOT_PII' | 'PII' | 'SPII' | 'UNSURE'",
  'sanitizeType?':
    "'SANITIZE_TYPE_UNSPECIFIED' | 'SCRUB' | 'ANONYMIZE' | 'ANONYMIZE_LIMITED_REPEATABLE' | 'OBFUSCATE' | 'ENCRYPT' | 'DO_NOT_SANITIZE'",
}).describe(
  "Identifies whether a field contains, or may contain, PII or sensitive data, and how to sanitize the field if it does. If a field's privacy type cannot be determined then it is sanitized (e.g., scrubbed). The specific sanitizer implementation is determined by run-time configuration and environment options (e.g., prod vs. qa). next_id: 5",
)

export type EnterpriseCrmLoggingGwsSanitizeOptions =
  typeof EnterpriseCrmLoggingGwsSanitizeOptionsSchema.infer

export const EnterpriseCrmLoggingGwsFieldLimitsSchema = type({
  'logAction?': "'LOG_ACTION_UNSPECIFIED' | 'DONT_LOG' | 'LOG'",
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'GWS' | 'GTS' | 'ALL'")
    .array()
    .describe('To which type(s) of logs the limits apply.'),
  'maxArraySize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'maximum array size. If the array exceds this size, the field (list) is truncated.',
  ),
  'maxStringLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'maximum string length. If the field exceeds this amount the field is shortened.',
  ),
  'shortenerType?':
    "'SHORTENER_TYPE_UNSPECIFIED' | 'SHORTEN' | 'HASH' | 'SHORTEN_WITH_HASH' | 'SHORTEN_EMAIL' | 'SHORTEN_EMAIL_WITH_HASH' | 'SHORTEN_DOMAIN'",
}).describe(
  'Describes string and array limits when writing to logs. When a limit is exceeded the *shortener_type* describes how to shorten the field. next_id: 6',
)

export type EnterpriseCrmLoggingGwsFieldLimits =
  typeof EnterpriseCrmLoggingGwsFieldLimitsSchema.infer

export const EnterpriseCrmEventbusProtoLogSettingsSchema = type({
  'logFieldName?': type('string').describe(
    'The name of corresponding logging field of the event property. If omitted, assumes the same name as the event property key.',
  ),
  'sanitizeOptions?': EnterpriseCrmLoggingGwsSanitizeOptionsSchema.describe(
    'Contains the scrubbing options, such as whether to scrub, obfuscate, etc.',
  ),
  'seedPeriod?': "'SEED_PERIOD_UNSPECIFIED' | 'DAY' | 'WEEK' | 'MONTH'",
  'seedScope?': "'SEED_SCOPE_UNSPECIFIED' | 'EVENT_NAME' | 'TIME_PERIOD' | 'PARAM_NAME'",
  'shorteningLimits?': EnterpriseCrmLoggingGwsFieldLimitsSchema.describe(
    'Contains the field limits for shortening, such as max string length and max array length.',
  ),
}).describe(
  'The LogSettings define the logging attributes for an event property. These attributes are used to map the property to the parameter in the log proto. Also used to define scrubbing/truncation behavior and PII information.',
)

export type EnterpriseCrmEventbusProtoLogSettings =
  typeof EnterpriseCrmEventbusProtoLogSettingsSchema.infer

export const EnterpriseCrmEventbusProtoAttributesSchema = type({
  'dataType?': type(
    "'DATA_TYPE_UNSPECIFIED' | 'EMAIL' | 'URL' | 'CURRENCY' | 'TIMESTAMP' | 'DOMAIN_NAME'",
  ).describe('Things like URL, Email, Currency, Timestamp (rather than string, int64...)'),
  'defaultValue?': EnterpriseCrmEventbusProtoValueTypeSchema.describe('Used to define defaults.'),
  'isRequired?': type('boolean').describe(
    'Required for event execution. The validation will be done by the event bus when the event is triggered.',
  ),
  'isSearchable?': type('boolean').describe(
    'Used to indicate if a ParameterEntry should be converted to ParamIndexes for ST-Spanner full-text search. DEPRECATED: use searchable.',
  ),
  'logSettings?': EnterpriseCrmEventbusProtoLogSettingsSchema.describe('See'),
  'searchable?': "'UNSPECIFIED' | 'YES' | 'NO'",
  'taskVisibility?': type('string[]').describe(
    'List of tasks that can view this property, if empty then all.',
  ),
}).describe(
  'Attributes are additional options that can be associated with each event property. For more information, see',
)

export type EnterpriseCrmEventbusProtoAttributes =
  typeof EnterpriseCrmEventbusProtoAttributesSchema.infer

export const EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema = type({
  'enumStrings?': 'string[]',
  'filterType?': "'DEFAULT_INCLUSIVE' | 'EXCLUSIVE'",
}).describe('List of error enums for alerts.')

export type EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumList =
  typeof EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema.infer

export const EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema = type({
  'absolute?': 'string',
  'percentage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe(
  'The threshold value of the metric, above or below which the alert should be triggered. See EventAlertConfig or TaskAlertConfig for the different alert metric types in each case. For the *RATE metrics, one or both of these fields may be set. Zero is the default value and can be left at that. For *PERCENTILE_DURATION metrics, one or both of these fields may be set, and also, the duration threshold value should be specified in the threshold_duration_ms member below. For *AVERAGE_DURATION metrics, these fields should not be set at all. A different member, threshold_duration_ms, must be set in the EventAlertConfig or the TaskAlertConfig.',
)

export type EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValue =
  typeof EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema.infer

export const EnterpriseCrmEventbusProtoBaseFunctionSchema = type({
  'functionName?':
    "'UNSPECIFIED' | 'NOW_IN_MILLIS' | 'INT_LIST' | 'ENVIRONMENT' | 'GET_EXECUTION_ID' | 'GET_INTEGRATION_NAME' | 'GET_REGION' | 'GET_UUID' | 'GET_PROJECT_ID'",
})

export type EnterpriseCrmEventbusProtoBaseFunction =
  typeof EnterpriseCrmEventbusProtoBaseFunctionSchema.infer

export const EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema = type({
  'functionName?':
    "'UNSPECIFIED' | 'GET' | 'APPEND' | 'SIZE' | 'TO_SET' | 'APPEND_ALL' | 'TO_JSON' | 'SET' | 'REMOVE' | 'REMOVE_AT' | 'CONTAINS' | 'FOR_EACH' | 'FILTER'",
})

export type EnterpriseCrmEventbusProtoBooleanArrayFunction =
  typeof EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema.infer

export const EnterpriseCrmEventbusProtoBooleanFunctionSchema = type({
  'functionName?':
    "'UNSPECIFIED' | 'TO_JSON' | 'NOT' | 'AND' | 'NAND' | 'OR' | 'XOR' | 'NOR' | 'XNOR' | 'TO_STRING' | 'EQUALS'",
})

export type EnterpriseCrmEventbusProtoBooleanFunction =
  typeof EnterpriseCrmEventbusProtoBooleanFunctionSchema.infer

export const EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema = type({
  'functionName?': type.enumerated(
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
  ),
})

export type EnterpriseCrmEventbusProtoDoubleArrayFunction =
  typeof EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema.infer

export const EnterpriseCrmEventbusProtoDoubleFunctionSchema = type({
  'functionName?': type.enumerated(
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
  ),
})

export type EnterpriseCrmEventbusProtoDoubleFunction =
  typeof EnterpriseCrmEventbusProtoDoubleFunctionSchema.infer

export const EnterpriseCrmEventbusProtoIntArrayFunctionSchema = type({
  'functionName?': type.enumerated(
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
  ),
})

export type EnterpriseCrmEventbusProtoIntArrayFunction =
  typeof EnterpriseCrmEventbusProtoIntArrayFunctionSchema.infer

export const EnterpriseCrmEventbusProtoIntFunctionSchema = type({
  'functionName?':
    "'UNSPECIFIED' | 'ADD' | 'SUBTRACT' | 'MULTIPLY' | 'DIVIDE' | 'EXPONENT' | 'GREATER_THAN_EQUAL_TO' | 'GREATER_THAN' | 'LESS_THAN_EQUAL_TO' | 'LESS_THAN' | 'TO_DOUBLE' | 'TO_STRING' | 'EQUALS' | 'TO_JSON' | 'MOD' | 'EPOCH_TO_HUMAN_READABLE_TIME'",
})

export type EnterpriseCrmEventbusProtoIntFunction =
  typeof EnterpriseCrmEventbusProtoIntFunctionSchema.infer

export const EnterpriseCrmEventbusProtoJsonFunctionSchema = type({
  'functionName?': type.enumerated(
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
  ),
})

export type EnterpriseCrmEventbusProtoJsonFunction =
  typeof EnterpriseCrmEventbusProtoJsonFunctionSchema.infer

export const EnterpriseCrmEventbusProtoProtoArrayFunctionSchema = type({
  'functionName?':
    "'UNSPECIFIED' | 'GET' | 'APPEND' | 'SIZE' | 'TO_SET' | 'APPEND_ALL' | 'TO_JSON' | 'SET' | 'REMOVE' | 'REMOVE_AT' | 'CONTAINS' | 'FOR_EACH' | 'FILTER'",
})

export type EnterpriseCrmEventbusProtoProtoArrayFunction =
  typeof EnterpriseCrmEventbusProtoProtoArrayFunctionSchema.infer

export const EnterpriseCrmEventbusProtoProtoFunctionSchema = type({
  'functionName?':
    "'UNSPECIFIED' | 'GET_STRING_SUBFIELD' | 'GET_INT_SUBFIELD' | 'GET_DOUBLE_SUBFIELD' | 'GET_BOOLEAN_SUBFIELD' | 'GET_STRING_ARRAY_SUBFIELD' | 'GET_INT_ARRAY_SUBFIELD' | 'GET_DOUBLE_ARRAY_SUBFIELD' | 'GET_BOOLEAN_ARRAY_SUBFIELD' | 'GET_PROTO_ARRAY_SUBFIELD' | 'GET_PROTO_SUBFIELD' | 'TO_JSON' | 'GET_BYTES_SUBFIELD_AS_UTF_8_STRING' | 'GET_BYTES_SUBFIELD_AS_PROTO' | 'EQUALS'",
})

export type EnterpriseCrmEventbusProtoProtoFunction =
  typeof EnterpriseCrmEventbusProtoProtoFunctionSchema.infer

export const EnterpriseCrmEventbusProtoStringArrayFunctionSchema = type({
  'functionName?':
    "'UNSPECIFIED' | 'GET' | 'APPEND' | 'SIZE' | 'TO_SET' | 'APPEND_ALL' | 'TO_JSON' | 'SET' | 'REMOVE' | 'REMOVE_AT' | 'CONTAINS' | 'FOR_EACH' | 'FILTER'",
})

export type EnterpriseCrmEventbusProtoStringArrayFunction =
  typeof EnterpriseCrmEventbusProtoStringArrayFunctionSchema.infer

export const EnterpriseCrmEventbusProtoStringFunctionSchema = type({
  'functionName?': type.enumerated(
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
  ),
})

export type EnterpriseCrmEventbusProtoStringFunction =
  typeof EnterpriseCrmEventbusProtoStringFunctionSchema.infer

export const EnterpriseCrmEventbusProtoFunctionTypeSchema = type({
  'baseFunction?': EnterpriseCrmEventbusProtoBaseFunctionSchema.describe('LINT.IfChange'),
  'booleanArrayFunction?': EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema,
  'booleanFunction?': EnterpriseCrmEventbusProtoBooleanFunctionSchema,
  'doubleArrayFunction?': EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema,
  'doubleFunction?': EnterpriseCrmEventbusProtoDoubleFunctionSchema,
  'intArrayFunction?': EnterpriseCrmEventbusProtoIntArrayFunctionSchema,
  'intFunction?': EnterpriseCrmEventbusProtoIntFunctionSchema,
  'jsonFunction?': EnterpriseCrmEventbusProtoJsonFunctionSchema.describe(
    'LINT.ThenChange(//depot/google3/alkali/apps/integrationplatform/client/workflow_editor/utils/transform_function.ts)',
  ),
  'protoArrayFunction?': EnterpriseCrmEventbusProtoProtoArrayFunctionSchema,
  'protoFunction?': EnterpriseCrmEventbusProtoProtoFunctionSchema,
  'stringArrayFunction?': EnterpriseCrmEventbusProtoStringArrayFunctionSchema,
  'stringFunction?': EnterpriseCrmEventbusProtoStringFunctionSchema,
})

export type EnterpriseCrmEventbusProtoFunctionType =
  typeof EnterpriseCrmEventbusProtoFunctionTypeSchema.infer

export const EnterpriseCrmEventbusProtoBooleanParameterArraySchema = type({
  'booleanValues?': 'boolean[]',
})

export type EnterpriseCrmEventbusProtoBooleanParameterArray =
  typeof EnterpriseCrmEventbusProtoBooleanParameterArraySchema.infer

export const EnterpriseCrmEventbusProtoDoubleParameterArraySchema = type({
  'doubleValues?': 'number[]',
})

export type EnterpriseCrmEventbusProtoDoubleParameterArray =
  typeof EnterpriseCrmEventbusProtoDoubleParameterArraySchema.infer

export const EnterpriseCrmEventbusProtoIntParameterArraySchema = type({ 'intValues?': 'string[]' })

export type EnterpriseCrmEventbusProtoIntParameterArray =
  typeof EnterpriseCrmEventbusProtoIntParameterArraySchema.infer

export const EnterpriseCrmEventbusProtoProtoParameterArraySchema = type({
  'protoValues?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  ).array(),
})

export type EnterpriseCrmEventbusProtoProtoParameterArray =
  typeof EnterpriseCrmEventbusProtoProtoParameterArraySchema.infer

export const EnterpriseCrmEventbusProtoSerializedObjectParameterSchema = type({
  'objectValue?': 'string',
})

export type EnterpriseCrmEventbusProtoSerializedObjectParameter =
  typeof EnterpriseCrmEventbusProtoSerializedObjectParameterSchema.infer

export const EnterpriseCrmEventbusProtoStringParameterArraySchema = type({
  'stringValues?': 'string[]',
})

export type EnterpriseCrmEventbusProtoStringParameterArray =
  typeof EnterpriseCrmEventbusProtoStringParameterArraySchema.infer

export const EnterpriseCrmEventbusProtoParameterValueTypeSchema = type({
  'booleanArray?': EnterpriseCrmEventbusProtoBooleanParameterArraySchema,
  'booleanValue?': 'boolean',
  'doubleArray?': EnterpriseCrmEventbusProtoDoubleParameterArraySchema,
  'doubleValue?': 'number',
  'intArray?': EnterpriseCrmEventbusProtoIntParameterArraySchema,
  'intValue?': 'string',
  'protoArray?': EnterpriseCrmEventbusProtoProtoParameterArraySchema,
  'protoValue?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }),
  'serializedObjectValue?': EnterpriseCrmEventbusProtoSerializedObjectParameterSchema,
  'stringArray?': EnterpriseCrmEventbusProtoStringParameterArraySchema,
  'stringValue?': 'string',
}).describe('LINT.IfChange To support various types of parameter values. Next available id: 14')

export type EnterpriseCrmEventbusProtoParameterValueType =
  typeof EnterpriseCrmEventbusProtoParameterValueTypeSchema.infer

export const EnterpriseCrmEventbusProtoBaseValueSchema = scope({
  EnterpriseCrmEventbusProtoParameterValueTypeSchema:
    EnterpriseCrmEventbusProtoParameterValueTypeSchema,
  EnterpriseCrmEventbusProtoFunctionTypeSchema: EnterpriseCrmEventbusProtoFunctionTypeSchema,
  EnterpriseCrmEventbusProtoTransformExpressionSchema: {
    'initialValue?': [
      'EnterpriseCrmEventbusProtoBaseValueSchema',
      '@',
      'Initial value upon which to perform transformations.',
    ],
    'transformationFunctions?': [
      'EnterpriseCrmEventbusProtoFunctionSchema[]',
      '@',
      'Transformations to be applied sequentially.',
    ],
  },
  EnterpriseCrmEventbusProtoFunctionSchema: {
    'functionType?': [
      'EnterpriseCrmEventbusProtoFunctionTypeSchema',
      '@',
      'The name of the function to perform.',
    ],
    'parameters?': [
      'EnterpriseCrmEventbusProtoTransformExpressionSchema[]',
      '@',
      'List of parameters required for the transformation.',
    ],
  },
  EnterpriseCrmEventbusProtoBaseValueSchema: {
    'baseFunction?': [
      'EnterpriseCrmEventbusProtoFunctionSchema',
      '@',
      'Start with a function that does not build on existing values. Eg. CurrentTime, Min, Max, Exists, etc.',
    ],
    'literalValue?': [
      'EnterpriseCrmEventbusProtoParameterValueTypeSchema',
      '@',
      'Start with a literal value.',
    ],
    'referenceValue?': ['string', '@', 'Start with a reference value to dereference.'],
  },
}).export().EnterpriseCrmEventbusProtoBaseValueSchema

export type EnterpriseCrmEventbusProtoBaseValue =
  typeof EnterpriseCrmEventbusProtoBaseValueSchema.infer

export const EnterpriseCrmEventbusProtoFunctionSchema = scope({
  EnterpriseCrmEventbusProtoParameterValueTypeSchema:
    EnterpriseCrmEventbusProtoParameterValueTypeSchema,
  EnterpriseCrmEventbusProtoFunctionTypeSchema: EnterpriseCrmEventbusProtoFunctionTypeSchema,
  EnterpriseCrmEventbusProtoTransformExpressionSchema: {
    'initialValue?': [
      'EnterpriseCrmEventbusProtoBaseValueSchema',
      '@',
      'Initial value upon which to perform transformations.',
    ],
    'transformationFunctions?': [
      'EnterpriseCrmEventbusProtoFunctionSchema[]',
      '@',
      'Transformations to be applied sequentially.',
    ],
  },
  EnterpriseCrmEventbusProtoFunctionSchema: {
    'functionType?': [
      'EnterpriseCrmEventbusProtoFunctionTypeSchema',
      '@',
      'The name of the function to perform.',
    ],
    'parameters?': [
      'EnterpriseCrmEventbusProtoTransformExpressionSchema[]',
      '@',
      'List of parameters required for the transformation.',
    ],
  },
  EnterpriseCrmEventbusProtoBaseValueSchema: {
    'baseFunction?': [
      'EnterpriseCrmEventbusProtoFunctionSchema',
      '@',
      'Start with a function that does not build on existing values. Eg. CurrentTime, Min, Max, Exists, etc.',
    ],
    'literalValue?': [
      'EnterpriseCrmEventbusProtoParameterValueTypeSchema',
      '@',
      'Start with a literal value.',
    ],
    'referenceValue?': ['string', '@', 'Start with a reference value to dereference.'],
  },
}).export().EnterpriseCrmEventbusProtoFunctionSchema

export type EnterpriseCrmEventbusProtoFunction =
  typeof EnterpriseCrmEventbusProtoFunctionSchema.infer

export const EnterpriseCrmEventbusProtoTransformExpressionSchema = scope({
  EnterpriseCrmEventbusProtoParameterValueTypeSchema:
    EnterpriseCrmEventbusProtoParameterValueTypeSchema,
  EnterpriseCrmEventbusProtoFunctionTypeSchema: EnterpriseCrmEventbusProtoFunctionTypeSchema,
  EnterpriseCrmEventbusProtoTransformExpressionSchema: {
    'initialValue?': [
      'EnterpriseCrmEventbusProtoBaseValueSchema',
      '@',
      'Initial value upon which to perform transformations.',
    ],
    'transformationFunctions?': [
      'EnterpriseCrmEventbusProtoFunctionSchema[]',
      '@',
      'Transformations to be applied sequentially.',
    ],
  },
  EnterpriseCrmEventbusProtoFunctionSchema: {
    'functionType?': [
      'EnterpriseCrmEventbusProtoFunctionTypeSchema',
      '@',
      'The name of the function to perform.',
    ],
    'parameters?': [
      'EnterpriseCrmEventbusProtoTransformExpressionSchema[]',
      '@',
      'List of parameters required for the transformation.',
    ],
  },
  EnterpriseCrmEventbusProtoBaseValueSchema: {
    'baseFunction?': [
      'EnterpriseCrmEventbusProtoFunctionSchema',
      '@',
      'Start with a function that does not build on existing values. Eg. CurrentTime, Min, Max, Exists, etc.',
    ],
    'literalValue?': [
      'EnterpriseCrmEventbusProtoParameterValueTypeSchema',
      '@',
      'Start with a literal value.',
    ],
    'referenceValue?': ['string', '@', 'Start with a reference value to dereference.'],
  },
}).export().EnterpriseCrmEventbusProtoTransformExpressionSchema

export type EnterpriseCrmEventbusProtoTransformExpression =
  typeof EnterpriseCrmEventbusProtoTransformExpressionSchema.infer

export const EnterpriseCrmEventbusProtoBuganizerNotificationSchema = type({
  'assigneeEmailAddress?': type('string').describe('Whom to assign the new bug. Optional.'),
  'componentId?': type('string').describe(
    'ID of the buganizer component within which to create a new issue. Required.',
  ),
  'templateId?': type('string').describe('ID of the buganizer template to use. Optional.'),
  'title?': type('string').describe('Title of the issue to be created. Required.'),
})

export type EnterpriseCrmEventbusProtoBuganizerNotification =
  typeof EnterpriseCrmEventbusProtoBuganizerNotificationSchema.infer

export const EnterpriseCrmEventbusProtoCloudKmsConfigSchema = type({
  'gcpProjectId?': type('string').describe(
    'Optional. The id of GCP project where the KMS key is stored. If not provided, assume the key is stored in the same GCP project defined in Client (tag 14).',
  ),
  'keyName?': type('string').describe(
    'A Cloud KMS key is a named object containing one or more key versions, along with metadata for the key. A key exists on exactly one key ring tied to a specific location.',
  ),
  'keyRingName?': type('string').describe(
    "A key ring organizes keys in a specific Google Cloud location and allows you to manage access control on groups of keys. A key ring's name does not need to be unique across a Google Cloud project, but must be unique within a given location.",
  ),
  'keyVersionName?': type('string').describe(
    "Optional. Each version of a key contains key material used for encryption or signing. A key's version is represented by an integer, starting at 1. To decrypt data or verify a signature, you must use the same key version that was used to encrypt or sign the data.",
  ),
  'locationName?': type('string').describe('Location name of the key ring, e.g. "us-west1".'),
})

export type EnterpriseCrmEventbusProtoCloudKmsConfig =
  typeof EnterpriseCrmEventbusProtoCloudKmsConfigSchema.infer

export const EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema = type({
  'cronTab?': type('string').describe('Required. The cron tab of cloud scheduler trigger.'),
  'errorMessage?': type('string').describe(
    'Optional. When the job was deleted from Pantheon UI, error_message will be populated when Get/List integrations',
  ),
  'location?': type('string').describe(
    'Required. The location where associated cloud scheduler job will be created',
  ),
  'serviceAccountEmail?': type('string').describe(
    'Required. Service account used by Cloud Scheduler to trigger the integration at scheduled time',
  ),
}).describe('Cloud Scheduler Trigger configuration')

export type EnterpriseCrmEventbusProtoCloudSchedulerConfig =
  typeof EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema.infer

export const EnterpriseCrmEventbusProtoConditionSchema = type({
  'eventPropertyKey?': type('string').describe(
    "Key that's evaluated against the `value`. Please note the data type of the runtime value associated with the key should match the data type of `value`, else an IllegalArgumentException is thrown.",
  ),
  'operator?': type(
    "'UNSET' | 'EQUALS' | 'CONTAINS' | 'LESS_THAN' | 'GREATER_THAN' | 'EXISTS' | 'DOES_NOT_EXIST' | 'IS_EMPTY' | 'IS_NOT_EMPTY'",
  ).describe(
    'Operator used to evaluate the condition. Please note that an operator with an inappropriate key/value operand will result in IllegalArgumentException, e.g. CONTAINS with boolean key/value pair.',
  ),
  'value?': EnterpriseCrmEventbusProtoValueTypeSchema.describe("Value that's checked for the key."),
}).describe('Condition that uses `operator` to evaluate the key against the value.')

export type EnterpriseCrmEventbusProtoCondition =
  typeof EnterpriseCrmEventbusProtoConditionSchema.infer

export const EnterpriseCrmEventbusProtoCombinedConditionSchema = type({
  'conditions?': type(EnterpriseCrmEventbusProtoConditionSchema)
    .array()
    .describe('A set of individual constituent conditions.'),
}).describe('This message recursively combines constituent conditions using logical AND.')

export type EnterpriseCrmEventbusProtoCombinedCondition =
  typeof EnterpriseCrmEventbusProtoCombinedConditionSchema.infer

export const EnterpriseCrmEventbusProtoConditionResultSchema = type({
  'currentTaskNumber?': type('string').describe('the current task number.'),
  'nextTaskNumber?': type('string').describe('the next task number.'),
  'result?': type('boolean').describe(
    "the result comes out after evaluate the combined condition. True if there's no combined condition specified.",
  ),
}).describe('Contains the combined condition calculation results.')

export type EnterpriseCrmEventbusProtoConditionResult =
  typeof EnterpriseCrmEventbusProtoConditionResultSchema.infer

export const EnterpriseCrmEventbusProtoConnectorsConnectionSchema = type({
  'connectionName?': type('string').describe(
    'Connection name Format: projects/{project}/locations/{location}/connections/{connection}',
  ),
  'connectorVersion?': type('string').describe(
    'Connector version Format: projects/{project}/locations/{location}/providers/{provider}/connectors/{connector}/versions/{version}',
  ),
  'serviceName?': type('string').describe(
    'Service name Format: projects/{project}/locations/{location}/namespaces/{namespace}/services/{service}',
  ),
})

export type EnterpriseCrmEventbusProtoConnectorsConnection =
  typeof EnterpriseCrmEventbusProtoConnectorsConnectionSchema.infer

export const EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfigSchema = type({
  'connection?': EnterpriseCrmEventbusProtoConnectorsConnectionSchema.describe(
    'User-selected connection.',
  ),
  'operation?': type(
    "'OPERATION_UNSPECIFIED' | 'EXECUTE_ACTION' | 'LIST_ENTITIES' | 'GET_ENTITY' | 'CREATE_ENTITY' | 'UPDATE_ENTITY' | 'DELETE_ENTITY'",
  ).describe('Operation to perform using the configured connection.'),
})

export type EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfig =
  typeof EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfigSchema.infer

export const EnterpriseCrmEventbusProtoCoordinateSchema = type({
  'x?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'y?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe('Represents two-dimensional positions.')

export type EnterpriseCrmEventbusProtoCoordinate =
  typeof EnterpriseCrmEventbusProtoCoordinateSchema.infer

export const EnterpriseCrmEventbusProtoParameterEntrySchema = type({
  'key?': type('string').describe(
    'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
  ),
  'value?': EnterpriseCrmEventbusProtoParameterValueTypeSchema.describe(
    'Values for the defined keys. Each value can either be string, int, double or any proto message.',
  ),
}).describe('Key-value pair of EventBus parameters.')

export type EnterpriseCrmEventbusProtoParameterEntry =
  typeof EnterpriseCrmEventbusProtoParameterEntrySchema.infer

export const EnterpriseCrmEventbusProtoEventParametersSchema = type({
  'parameters?': type(EnterpriseCrmEventbusProtoParameterEntrySchema)
    .array()
    .describe(
      'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
    ),
}).describe(
  'LINT.IfChange This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus. Please see',
)

export type EnterpriseCrmEventbusProtoEventParameters =
  typeof EnterpriseCrmEventbusProtoEventParametersSchema.infer

export const GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema = type({
  'clientId?': type('string').describe(
    'Optional. If the client id is provided, then the combination of trigger id and client id is matched across all the workflows. If the client id is not provided, then workflows with matching trigger id are executed for each client id in the {@link TriggerConfig}. For Api Trigger, the client id is required and will be validated against the allowed clients.',
  ),
  'ignoreErrorIfNoActiveWorkflow?': type('boolean').describe(
    'Optional. Flag to determine whether clients would suppress a warning when no ACTIVE workflows are not found. If this flag is set to be true, an error will not be thrown if the requested trigger_id or client_id is not found in any ACTIVE workflow. Otherwise, the error is always thrown. The flag is set to be false by default.',
  ),
  'parameters?': EnterpriseCrmEventbusProtoEventParametersSchema.describe(
    'Passed in as parameters to each workflow execution. Optional.',
  ),
  'priority?': type(
    "'UNSPCIFIED' | 'SHEDDABLE' | 'SHEDDABLE_PLUS' | 'CRITICAL' | 'CRITICAL_PLUS'",
  ).describe('The request priority this request should be processed at. For internal users:'),
  'requestId?': type('string').describe(
    'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned. Must have no more than 36 characters and contain only alphanumeric characters and hyphens.',
  ),
  'scheduledTime?': type('string').describe(
    'Optional. Time in milliseconds since epoch when the given event would be scheduled.',
  ),
  'testMode?': type('boolean').describe(
    'Optional. Sets test mode in {@link enterprise/crm/eventbus/event_message.proto}.',
  ),
  'triggerId?': type('string').describe(
    'Matched against all {@link TriggerConfig}s across all workflows. i.e. TriggerConfig.trigger_id.equals(trigger_id) Required.',
  ),
  'workflowName?': type('string').describe(
    'Optional. If provided, the workflow_name is used to filter all the matched workflows having same trigger_id+client_id. A combination of trigger_id, client_id and workflow_name identifies a unique workflow.',
  ),
}).describe(
  'Use this request to post all workflows associated with a given trigger id. Next available id: 10',
)

export type GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequest =
  typeof GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema.infer

export const EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema = type({
  'postToQueueWithTriggerIdRequest?':
    GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema.describe(
      'Request to fire an event containing the SuspensionInfo message.',
    ),
  'suspensionInfoEventParameterKey?': type('string').describe(
    'In the fired event, set the SuspensionInfo message as the value for this key.',
  ),
})

export type EnterpriseCrmEventbusProtoCustomSuspensionRequest =
  typeof EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema.infer

export const EnterpriseCrmEventbusProtoErrorDetailSchema = type({
  'errorCode?': CrmlogErrorCodeSchema.describe(
    'The associated error-code, which can be a common or internal code.',
  ),
  'errorMessage?': type('string').describe(
    'The full text of the error message, including any parameters that were thrown along with the exception.',
  ),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'ERROR' | 'WARN' | 'INFO'").describe(
    'The severity of the error: ERROR|WARN|INFO.',
  ),
  'taskNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The task try-number, in which, the error occurred. If zero, the error happened at the event level.',
  ),
}).describe('An error, warning, or information message associated with a workflow.')

export type EnterpriseCrmEventbusProtoErrorDetail =
  typeof EnterpriseCrmEventbusProtoErrorDetailSchema.infer

export const EnterpriseCrmEventbusProtoPropertyEntrySchema = type({
  'key?': type('string').describe(
    'Key is used to retrieve the corresponding property value. This should be unique for a given fired event. The Tasks should be aware of the keys used while firing the events for them to be able to retrieve the values.',
  ),
  'value?': EnterpriseCrmEventbusProtoValueTypeSchema.describe(
    'Values for the defined keys. Each value can either be string, int, double or any proto message.',
  ),
}).describe('Key-value pair of EventBus property.')

export type EnterpriseCrmEventbusProtoPropertyEntry =
  typeof EnterpriseCrmEventbusProtoPropertyEntrySchema.infer

export const EnterpriseCrmEventbusProtoEventBusPropertiesSchema = type({
  'properties?': type(EnterpriseCrmEventbusProtoPropertyEntrySchema)
    .array()
    .describe('An unordered list of property entries.'),
}).describe(
  'LINT.IfChange This message is used for storing key value pair properties for each Event / Task in the EventBus.',
)

export type EnterpriseCrmEventbusProtoEventBusProperties =
  typeof EnterpriseCrmEventbusProtoEventBusPropertiesSchema.infer

export const EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema = type({
  'endTime?': type('string').describe('The end time of the event execution for current attempt.'),
  'startTime?': type('string').describe(
    "The start time of the event execution for current attempt. This could be in the future if it's been scheduled.",
  ),
})

export type EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStats =
  typeof EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema.infer

export const EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema =
  type({
    'eventAttemptNum?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('the event attempt number this snapshot belongs to.'),
    'taskAttemptNum?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('the task attempt number this snapshot belongs to. Could be empty.'),
    'taskLabel?': type('string').describe(
      'the task label associated with this snapshot. Could be empty.',
    ),
    'taskName?': type('string').describe(
      'the task name associated with this snapshot. Could be empty.',
    ),
    'taskNumber?': type('string').describe(
      'The task number associated with this snapshot. Could be empty.',
    ),
  })

export type EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadata =
  typeof EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema.infer

export const EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema = type({
  'endTime?': type('string').describe('The end time of the task execution for current attempt.'),
  'startTime?': type('string').describe(
    "The start time of the task execution for current attempt. This could be in the future if it's been scheduled.",
  ),
})

export type EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStats =
  typeof EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema.infer

export const EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema = type({
  'taskAttemptStats?': type(
    EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema,
  ).array(),
  'taskExecutionState?':
    "'UNSPECIFIED' | 'PENDING_EXECUTION' | 'IN_PROCESS' | 'SUCCEED' | 'FAILED' | 'FATAL' | 'RETRY_ON_HOLD' | 'SKIPPED' | 'CANCELED' | 'PENDING_ROLLBACK' | 'ROLLBACK_IN_PROCESS' | 'ROLLEDBACK' | 'SUSPENDED'",
  'taskNumber?': type('string').describe('Pointer to the task config it used for execution.'),
}).describe('Contains the details of the execution of this task. Next available id: 11')

export type EnterpriseCrmEventbusProtoTaskExecutionDetails =
  typeof EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema.infer

export const EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema = type({
  'checkpointTaskNumber?': type('string').describe(
    'Indicates "right after which checkpoint task\'s execution" this snapshot is taken.',
  ),
  'conditionResults?': type(EnterpriseCrmEventbusProtoConditionResultSchema)
    .array()
    .describe('All of the computed conditions that been calculated.'),
  'diffParams?': EnterpriseCrmEventbusProtoEventParametersSchema.describe(
    'The parameters in Event object that differs from last snapshot.',
  ),
  'eventExecutionInfoId?': type('string').describe(
    'Points to the event execution info this snapshot belongs to.',
  ),
  'eventExecutionSnapshotId?': type('string').describe(
    'Auto-generated. Used as primary key for EventExecutionSnapshots table.',
  ),
  'eventExecutionSnapshotMetadata?':
    EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema,
  'eventParams?': EnterpriseCrmEventbusProtoEventParametersSchema.describe(
    'The parameters in Event object.',
  ),
  'exceedMaxSize?': type('boolean').describe(
    'indicate whether snapshot exceeded maximum size before clean up',
  ),
  'snapshotTime?': type('string').describe('Indicates when this snapshot is taken.'),
  'taskExecutionDetails?': type(EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema)
    .array()
    .describe('All of the task execution details at the given point of time.'),
  'taskName?': type('string').describe(
    'The task name associated with this snapshot. Could be empty.',
  ),
}).describe(
  'Contains the snapshot of the event execution for a given checkpoint. Next available id: 13',
)

export type EnterpriseCrmEventbusProtoEventExecutionSnapshot =
  typeof EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema.infer

export const EnterpriseCrmEventbusProtoEventExecutionDetailsSchema = type({
  'eventAttemptStats?': type(
    EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema,
  ).array(),
  'eventExecutionSnapshot?': type(EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema).array(),
  'eventExecutionState?':
    "'UNSPECIFIED' | 'ON_HOLD' | 'IN_PROCESS' | 'SUCCEEDED' | 'FAILED' | 'CANCELED' | 'RETRY_ON_HOLD' | 'SUSPENDED'",
  'eventRetriesFromBeginningCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Indicates the number of times the execution has restarted from the beginning.'),
  'logFilePath?': type('string').describe('The log file path (aka. cns address) for this event.'),
  'networkAddress?': type('string').describe(
    'The network address (aka. bns address) that indicates where the event executor is running.',
  ),
  'nextExecutionTime?': type('string').describe(
    'Next scheduled execution time in case the execution status was RETRY_ON_HOLD.',
  ),
  'ryeLockUnheldCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Used internally and shouldn't be exposed to users. A counter for the cron job to record how many times this event is in in_process state but don't have a lock consecutively/",
  ),
}).describe(
  'Contains the details of the execution info of this event: this includes the tasks execution details plus the event execution statistics. Next available id: 10',
)

export type EnterpriseCrmEventbusProtoEventExecutionDetails =
  typeof EnterpriseCrmEventbusProtoEventExecutionDetailsSchema.infer

export const EnterpriseCrmEventbusProtoExecutionTraceInfoSchema = type({
  'parentEventExecutionInfoId?': type('string').describe(
    'Parent event execution info id that triggers the current execution through SubWorkflowExecutorTask.',
  ),
  'traceId?': type('string').describe('Used to aggregate ExecutionTraceInfo.'),
}).describe(
  'Message that helps aggregate all sub-executions triggered by one execution and keeps track of child-parent relationships.',
)

export type EnterpriseCrmEventbusProtoExecutionTraceInfo =
  typeof EnterpriseCrmEventbusProtoExecutionTraceInfoSchema.infer

export const EnterpriseCrmEventbusProtoExternalTrafficSchema = type({
  'gcpProjectId?': type('string').describe('User’s GCP project id the traffic is referring to.'),
  'gcpProjectNumber?': type('string').describe(
    'User’s GCP project number the traffic is referring to.',
  ),
  'location?': type('string').describe("Location for the user's request."),
  'source?': type("'SOURCE_UNSPECIFIED' | 'APIGEE' | 'SECURITY'").describe(
    'LINT.ThenChange(//depot/google3/enterprise/crm/eventbus/proto/product.proto:product, //depot/google3/java/com/google/enterprise/crm/integrationplatform/api/utils/ConverterUtils.java:source_to_product)',
  ),
}).describe('Represents external traffic type and id.')

export type EnterpriseCrmEventbusProtoExternalTraffic =
  typeof EnterpriseCrmEventbusProtoExternalTrafficSchema.infer

export const EnterpriseCrmEventbusProtoFailurePolicySchema = type({
  'intervalInSeconds?': type('string').describe(
    'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_WORKFLOW_WITH_BACKOFF. Defines the initial interval for backoff.',
  ),
  'maxNumRetries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_WORKFLOW_WITH_BACKOFF. Defines the number of times the task will be retried if failed.',
  ),
  'retryStrategy?': type(
    "'UNSPECIFIED' | 'IGNORE' | 'NONE' | 'FATAL' | 'FIXED_INTERVAL' | 'LINEAR_BACKOFF' | 'EXPONENTIAL_BACKOFF' | 'RESTART_WORKFLOW_WITH_BACKOFF'",
  ).describe('Defines what happens to the task upon failure.'),
}).describe(
  'Policy that defines the task retry logic and failure type. If no FailurePolicy is defined for a task, all its dependent tasks will not be executed (i.e, a `retry_strategy` of NONE will be applied).',
)

export type EnterpriseCrmEventbusProtoFailurePolicy =
  typeof EnterpriseCrmEventbusProtoFailurePolicySchema.infer

export const EnterpriseCrmEventbusProtoFieldSchema = type({
  'cardinality?': type("'UNSPECIFIED' | 'OPTIONAL'").describe(
    'By default, if the cardinality is unspecified the field is considered required while mapping.',
  ),
  'defaultValue?': EnterpriseCrmEventbusProtoParameterValueTypeSchema.describe(
    'This holds the default values for the fields. This value is supplied by user so may or may not contain PII or SPII data.',
  ),
  'fieldType?': type
    .enumerated(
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
    )
    .describe('Specifies the data type of the field.'),
  'protoDefPath?': type('string').describe(
    'Optional. The fully qualified proto name (e.g. enterprise.crm.storage.Account). Required for output field of type PROTO_VALUE or PROTO_ARRAY. For e.g., if input field_type is BYTES and output field_type is PROTO_VALUE, then fully qualified proto type url should be provided to parse the input bytes. If field_type is *_ARRAY, then all the converted protos are of the same type.',
  ),
  'referenceKey?': type('string').describe(
    'This holds the reference key of the workflow or task parameter. 1. Any workflow parameter, for e.g. $workflowParam1$. 2. Any task input or output parameter, for e.g. $task1_param1$. 3. Any workflow or task parameters with subfield references, for e.g., $task1_param1.employee.id$',
  ),
  'transformExpression?': EnterpriseCrmEventbusProtoTransformExpressionSchema.describe(
    "This is the transform expression to fetch the input field value. for e.g. $param1$.CONCAT('test'). Keep points - 1. Only input field can have a transform expression. 2. If a transform expression is provided, reference_key will be ignored. 3. If no value is returned after evaluation of transform expression, default_value can be mapped if provided. 4. The field_type should be the type of the final object returned after the transform expression is evaluated. Scrubs the transform expression before logging as value provided by user so may or may not contain PII or SPII data.",
  ),
}).describe('Information about the value and type of the field.')

export type EnterpriseCrmEventbusProtoField = typeof EnterpriseCrmEventbusProtoFieldSchema.infer

export const EnterpriseCrmEventbusProtoMappedFieldSchema = type({
  'inputField?': EnterpriseCrmEventbusProtoFieldSchema.describe(
    'The input field being mapped from.',
  ),
  'outputField?': EnterpriseCrmEventbusProtoFieldSchema.describe(
    'The output field being mapped to.',
  ),
}).describe('Mapped field is a pair of input field and output field.')

export type EnterpriseCrmEventbusProtoMappedField =
  typeof EnterpriseCrmEventbusProtoMappedFieldSchema.infer

export const EnterpriseCrmEventbusProtoFieldMappingConfigSchema = type({
  'mappedFields?': type(EnterpriseCrmEventbusProtoMappedFieldSchema).array(),
}).describe('Field Mapping Config to map multiple output fields values from input fields values.')

export type EnterpriseCrmEventbusProtoFieldMappingConfig =
  typeof EnterpriseCrmEventbusProtoFieldMappingConfigSchema.infer

export const EnterpriseCrmEventbusProtoLoopMetadataSchema = type({
  'currentIterationCount?': type('string').describe('Starting from 1, not 0.'),
  'currentIterationDetail?': type('string').describe(
    'Needs to be set by the loop impl class before each iteration. The abstract loop class will append the request and response to it. Eg. The foreach Loop will clean up and set it as the current iteration element at the start of each loop. The post request and response will be appended to the value once they are available.',
  ),
  'errorMsg?': type('string').describe('Add the error message when loops fail.'),
  'failureLocation?': type(
    "'UNKNOWN' | 'SUBWORKFLOW' | 'PARAM_OVERRIDING' | 'PARAM_AGGREGATING' | 'SETTING_ITERATION_ELEMENT' | 'GETTING_LIST_TO_ITERATE' | 'CONDITION_EVALUATION' | 'BUILDING_REQUEST'",
  ).describe('Indicates where in the loop logic did it error out.'),
})

export type EnterpriseCrmEventbusProtoLoopMetadata =
  typeof EnterpriseCrmEventbusProtoLoopMetadataSchema.infer

export const EnterpriseCrmEventbusProtoNextTaskSchema = type({
  'combinedConditions?': type(EnterpriseCrmEventbusProtoCombinedConditionSchema)
    .array()
    .describe(
      'Combined condition for this task to become an eligible next task. Each of these combined_conditions are joined with logical OR. DEPRECATED: use `condition`',
    ),
  'condition?': type('string').describe(
    'Standard filter expression for this task to become an eligible next task.',
  ),
  'description?': type('string').describe(
    'User-provided description intended to give more business context about the next task edge or condition.',
  ),
  'label?': type('string').describe('User-provided label that is attached to this edge in the UI.'),
  'taskConfigId?': type('string').describe('ID of the next task.'),
  'taskNumber?': type('string').describe('Task number of the next task.'),
}).describe(
  'The task that is next in line to be executed, if the condition specified evaluated to true.',
)

export type EnterpriseCrmEventbusProtoNextTask =
  typeof EnterpriseCrmEventbusProtoNextTaskSchema.infer

export const EnterpriseCrmEventbusProtoNextTeardownTaskSchema = type({
  'name?': type('string').describe('Required. Name of the next teardown task.'),
}).describe(
  'The teardown task that is next in line to be executed. We support only sequential execution of teardown tasks (i.e. no branching).',
)

export type EnterpriseCrmEventbusProtoNextTeardownTask =
  typeof EnterpriseCrmEventbusProtoNextTeardownTaskSchema.infer

export const EnterpriseCrmEventbusProtoNodeIdentifierSchema = type({
  'elementIdentifier?': type('string').describe('Configuration of the edge.'),
  'elementType?': type("'UNKNOWN_TYPE' | 'TASK_CONFIG' | 'TRIGGER_CONFIG'").describe(
    'Destination node where the edge ends. It can only be a task config.',
  ),
}).describe('Represents a node identifier (type + id). Next highest id: 3')

export type EnterpriseCrmEventbusProtoNodeIdentifier =
  typeof EnterpriseCrmEventbusProtoNodeIdentifierSchema.infer

export const EnterpriseCrmEventbusProtoNotificationSchema = type({
  'buganizerNotification?': EnterpriseCrmEventbusProtoBuganizerNotificationSchema,
  'emailAddress?': EnterpriseCrmEventbusProtoAddressSchema,
  'escalatorQueue?': 'string',
  'pubsubTopic?': 'string',
  'request?': EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema.describe(
    'If the out-of-the-box email/pubsub notifications are not suitable and custom logic is required, fire a workflow containing all info needed to notify users to resume execution.',
  ),
})

export type EnterpriseCrmEventbusProtoNotification =
  typeof EnterpriseCrmEventbusProtoNotificationSchema.infer

export const EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema = type({
  'descriptivePhrase?': type('string').describe(
    'A short phrase to describe what this parameter contains.',
  ),
  'helpText?': type('string').describe(
    'Detailed help text for this parameter containing information not provided elsewhere. For example, instructions on how to migrate from a deprecated parameter.',
  ),
  'hideDefaultValue?': type('boolean').describe('Whether the default value is hidden in the UI.'),
  'inputDisplayOption?': "'DEFAULT' | 'STRING_MULTI_LINE' | 'NUMBER_SLIDER' | 'BOOLEAN_TOGGLE'",
  'isHidden?': type('boolean').describe('Whether this field is hidden in the UI.'),
  'label?': type('string').describe('A user-friendly label for the parameter.'),
  'parameterNameOption?':
    "'DEFAULT_NOT_PARAMETER_NAME' | 'IS_PARAMETER_NAME' | 'KEY_IS_PARAMETER_NAME' | 'VALUE_IS_PARAMETER_NAME'",
  'subSectionLabel?': type('string').describe(
    'A user-friendly label for subSection under which the parameter will be displayed.',
  ),
  'uiPlaceholderText?': type('string').describe(
    'Placeholder text which will appear in the UI input form for this parameter.',
  ),
})

export type EnterpriseCrmEventbusProtoParamSpecEntryConfig =
  typeof EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema.infer

export const EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema = type({
  'fullName?': type('string').describe(
    'The fully-qualified proto name. This message, for example, would be "enterprise.crm.eventbus.proto.ParamSpecEntry.ProtoDefinition".',
  ),
  'path?': type('string').describe(
    "Path to the proto file that contains the message type's definition.",
  ),
})

export type EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinition =
  typeof EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema.infer

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema = type({
  'max?': type('number').describe('The inclusive maximum of the acceptable range.'),
  'min?': type('number').describe('The inclusive minimum of the acceptable range.'),
}).describe('Range used to validate doubles and floats.')

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRange =
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema.infer

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema = type({
  'max?': type('string').describe('The inclusive maximum of the acceptable range.'),
  'min?': type('string').describe('The inclusive minimum of the acceptable range.'),
}).describe('Range used to validate longs and ints.')

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRange =
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema.infer

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema = type({
  'exclusive?': type('boolean').describe(
    'Whether the regex matcher is applied exclusively (if true, matching values will be rejected).',
  ),
  'regex?': type('string').describe('The regex applied to the input value(s).'),
}).describe('Rule used to validate strings.')

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegex =
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema.infer

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema = type({
  'doubleRange?': EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema,
  'intRange?': EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema,
  'stringRegex?': EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema,
})

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRule =
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema.infer

export const EnterpriseCrmEventbusProtoParameterMapFieldSchema = type({
  'literalValue?': EnterpriseCrmEventbusProtoParameterValueTypeSchema.describe(
    'Passing a literal value.',
  ),
  'referenceKey?': type('string').describe('Referencing one of the WF variables.'),
}).describe('Field represents either the key or value in an entry.')

export type EnterpriseCrmEventbusProtoParameterMapField =
  typeof EnterpriseCrmEventbusProtoParameterMapFieldSchema.infer

export const EnterpriseCrmEventbusProtoParameterMapEntrySchema = type({
  'key?': EnterpriseCrmEventbusProtoParameterMapFieldSchema,
  'value?': EnterpriseCrmEventbusProtoParameterMapFieldSchema,
}).describe('Entry is a pair of key and value.')

export type EnterpriseCrmEventbusProtoParameterMapEntry =
  typeof EnterpriseCrmEventbusProtoParameterMapEntrySchema.infer

export const EnterpriseCrmEventbusProtoParameterMapSchema = type({
  'entries?': type(EnterpriseCrmEventbusProtoParameterMapEntrySchema).array(),
  'keyType?': type
    .enumerated(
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
    )
    .describe(
      'Option to specify key value type for all entries of the map. If provided then field types for all entries must conform to this.',
    ),
  'valueType?': type.enumerated(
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
  ),
}).describe(
  'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
)

export type EnterpriseCrmEventbusProtoParameterMap =
  typeof EnterpriseCrmEventbusProtoParameterMapSchema.infer

export const EnterpriseCrmEventbusProtoScatterResponseSchema = type({
  'errorMsg?': type('string').describe('The error message of the failure if applicable.'),
  'executionIds?': type('string[]').describe(
    'The execution ids of each Subworkflow fired by this scatter.',
  ),
  'isSuccessful?': type('boolean').describe(
    'If execution is sync, this is true if the execution passed and false if it failed. If the execution is async, this is true if the WF was fired off successfully, and false if it failed to execute. The success or failure of the subworkflows executed are not captured.',
  ),
  'responseParams?': type(EnterpriseCrmEventbusProtoParameterEntrySchema)
    .array()
    .describe(
      'A list of all the response parameters in the aggregtorMap stored with the remapped key.',
    ),
  'scatterElement?': EnterpriseCrmEventbusProtoParameterValueTypeSchema.describe(
    'The element that was scattered for this execution.',
  ),
})

export type EnterpriseCrmEventbusProtoScatterResponse =
  typeof EnterpriseCrmEventbusProtoScatterResponseSchema.infer

export const EnterpriseCrmEventbusProtoSuccessPolicySchema = type({
  'finalState?': type("'UNSPECIFIED' | 'SUCCEEDED' | 'SUSPENDED'").describe(
    'State to which the execution snapshot status will be set if the task succeeds.',
  ),
}).describe('Policy that dictates the behavior for the task after it completes successfully.')

export type EnterpriseCrmEventbusProtoSuccessPolicy =
  typeof EnterpriseCrmEventbusProtoSuccessPolicySchema.infer

export const EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema = type({
  'emailAddress?': 'string',
  'gaiaId?': 'string',
})

export type EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentity =
  typeof EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema.infer

export const EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema = type({
  'gaiaIdentity?': EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema.describe(
    'Represents a Gaia identity for a person or service account.',
  ),
  'googleGroup?': EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema,
  'loasRole?': 'string',
  'mdbGroup?': 'string',
}).describe('LINT.IfChange')

export type EnterpriseCrmEventbusProtoSuspensionAuthPermissions =
  typeof EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema.infer

export const EnterpriseCrmEventbusProtoSuspensionExpirationSchema = type({
  'expireAfterMs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Milliseconds after which the suspension expires, if no action taken.',
  ),
  'liftWhenExpired?': type('boolean').describe(
    'Whether the suspension will be REJECTED or LIFTED upon expiration. REJECTED is the default behavior.',
  ),
  'remindAfterMs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Milliseconds after which the previous suspension action reminder, if any, is sent using the selected notification option, for a suspension which is still PENDING_UNSPECIFIED.',
  ),
})

export type EnterpriseCrmEventbusProtoSuspensionExpiration =
  typeof EnterpriseCrmEventbusProtoSuspensionExpirationSchema.infer

export const EnterpriseCrmEventbusProtoSuspensionConfigSchema = type({
  'customMessage?': type('string').describe(
    'Optional information to provide recipients of the suspension in addition to the resolution URL, typically containing relevant parameter values from the originating workflow.',
  ),
  'notifications?': type(EnterpriseCrmEventbusProtoNotificationSchema).array(),
  'suspensionExpiration?': EnterpriseCrmEventbusProtoSuspensionExpirationSchema.describe(
    'Indicates the next steps when no external actions happen on the suspension.',
  ),
  'whoMayResolve?': type(EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema)
    .array()
    .describe('Identities able to resolve this suspension.'),
})

export type EnterpriseCrmEventbusProtoSuspensionConfig =
  typeof EnterpriseCrmEventbusProtoSuspensionConfigSchema.infer

export const EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema = type({
  'resolvedBy?': 'string',
  'resolvedByCpi?': 'string',
  'timestamp?': 'string',
})

export type EnterpriseCrmEventbusProtoSuspensionResolutionInfoAudit =
  typeof EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema.infer

export const EnterpriseCrmEventbusProtoSuspensionResolutionInfoSchema = type({
  'audit?': EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema,
  'clientId?': type('string').describe('The event data user sends as request.'),
  'cloudKmsConfig?': EnterpriseCrmEventbusProtoCloudKmsConfigSchema.describe(
    'KMS info, used by cmek/gmek integration',
  ),
  'createdTimestamp?': type('string').describe('Auto-generated.'),
  'encryptedSuspensionResolutionInfo?': type('string').describe(
    'Encrypted SuspensionResolutionInfo',
  ),
  'eventExecutionInfoId?': type('string').describe('Required. ID of the associated execution.'),
  'externalTraffic?': EnterpriseCrmEventbusProtoExternalTrafficSchema.describe(
    'The origin of the suspension for periodic notifications.',
  ),
  'lastModifiedTimestamp?': type('string').describe('Auto-generated.'),
  'product?': type("'UNSPECIFIED_PRODUCT' | 'IP' | 'APIGEE' | 'SECURITY'").describe(
    'Which Google product the suspension belongs to. If not set, the suspension belongs to Integration Platform by default.',
  ),
  'status?': "'PENDING_UNSPECIFIED' | 'REJECTED' | 'LIFTED' | 'CANCELED'",
  'suspensionConfig?': EnterpriseCrmEventbusProtoSuspensionConfigSchema,
  'suspensionId?': type('string').describe('Primary key for the SuspensionResolutionInfoTable.'),
  'taskNumber?': type('string').describe('Required. Task number of the associated SuspensionTask.'),
  'workflowName?': type('string').describe('Required. The name of the originating workflow.'),
  'wrappedDek?': type('string').describe('Wrapped dek'),
})

export type EnterpriseCrmEventbusProtoSuspensionResolutionInfo =
  typeof EnterpriseCrmEventbusProtoSuspensionResolutionInfoSchema.infer

export const EnterpriseCrmEventbusProtoTaskAlertConfigSchema = type({
  'aggregationPeriod?': type('string').describe(
    'The period over which the metric value should be aggregated and evaluated. Format is , where integer should be a positive integer and unit should be one of (s,m,h,d,w) meaning (second, minute, hour, day, week).',
  ),
  'alertDisabled?': type('boolean').describe(
    'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this workflow alert.',
  ),
  'alertName?': type('string').describe(
    'A name to identify this alert. This will be displayed in the alert subject. If set, this name should be unique in within the scope of the containing workflow.',
  ),
  'clientId?': type('string').describe(
    "Client associated with this alert configuration. Must be a client enabled in one of the containing workflow's triggers.",
  ),
  'durationThresholdMs?': type('string').describe(
    'Should be specified only for TASK_AVERAGE_DURATION and TASK_PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
  ),
  'errorEnumList?': EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema,
  'metricType?':
    "'METRIC_TYPE_UNSPECIFIED' | 'TASK_ERROR_RATE' | 'TASK_WARNING_RATE' | 'TASK_RATE' | 'TASK_AVERAGE_DURATION' | 'TASK_PERCENTILE_DURATION'",
  'numAggregationPeriods?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
  ),
  'onlyFinalAttempt?': type('boolean').describe('Only count final task attempts, not retries.'),
  'playbookUrl?': type('string').describe(
    'Link to a playbook for resolving the issue that triggered this alert.',
  ),
  'thresholdType?': type("'UNSPECIFIED_THRESHOLD_TYPE' | 'EXPECTED_MIN' | 'EXPECTED_MAX'").describe(
    'The threshold type for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
  ),
  'thresholdValue?': EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema.describe(
    'The metric value, above or below which the alert should be triggered.',
  ),
  'warningEnumList?': EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema,
}).describe(
  'Message to be used to configure alerting in the {@code TaskConfig} protos for tasks in an event.',
)

export type EnterpriseCrmEventbusProtoTaskAlertConfig =
  typeof EnterpriseCrmEventbusProtoTaskAlertConfigSchema.infer

export const EnterpriseCrmEventbusProtoTaskMetadataAdminSchema = type({
  'googleGroupEmail?': 'string',
  'userEmail?': 'string',
}).describe(
  'Admins are owners of a Task, and have all permissions on a particular task identified by the task name. By default, Eventbus periodically scans all task metadata and syncs (adds) any new admins defined here to Zanzibar.',
)

export type EnterpriseCrmEventbusProtoTaskMetadataAdmin =
  typeof EnterpriseCrmEventbusProtoTaskMetadataAdminSchema.infer

export const EnterpriseCrmEventbusProtoTaskMetadataSchema = type({
  'activeTaskName?': type('string').describe(
    'The new task name to replace the current task if it is deprecated. Otherwise, it is the same as the current task name.',
  ),
  'admins?': type(EnterpriseCrmEventbusProtoTaskMetadataAdminSchema).array(),
  'category?':
    "'UNSPECIFIED_CATEGORY' | 'CUSTOM' | 'FLOW_CONTROL' | 'DATA_MANIPULATION' | 'SCRIPTING' | 'CONNECTOR' | 'HIDDEN' | 'CLOUD_SYSTEMS' | 'CUSTOM_TASK_TEMPLATE' | 'TASK_RECOMMENDATIONS'",
  'codeSearchLink?': type('string').describe('The Code Search link to the Task Java file.'),
  'defaultJsonValidationOption?': type(
    "'UNSPECIFIED_JSON_VALIDATION_OPTION' | 'SKIP' | 'PRE_EXECUTION' | 'POST_EXECUTION' | 'PRE_POST_EXECUTION'",
  ).describe(
    "Controls whether JSON workflow parameters are validated against provided schemas before and/or after this task's execution.",
  ),
  'defaultSpec?': type('string').describe(
    'Contains the initial configuration of the task with default values set. For now, The string should be compatible to an ASCII-proto format.',
  ),
  'description?': type('string').describe(
    'In a few sentences, describe the purpose and usage of the task.',
  ),
  'descriptiveName?': type('string').describe(
    'The string name to show on the task list on the Workflow editor screen. This should be a very short, one to two words name for the task. (e.g. "Send Mail")',
  ),
  'docMarkdown?': type('string').describe(
    'Snippet of markdown documentation to embed in the RHP for this task.',
  ),
  'externalCategory?': "'UNSPECIFIED_EXTERNAL_CATEGORY' | 'CORE' | 'CONNECTORS'",
  'externalCategorySequence?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Sequence with which the task in specific category to be displayed in task discovery panel for external users.',
  ),
  'externalDocHtml?': type('string').describe(
    'External-facing documention embedded in the RHP for this task.',
  ),
  'externalDocLink?': type('string').describe(
    'Doc link for external-facing documentation (separate from g3doc).',
  ),
  'externalDocMarkdown?': type('string').describe('DEPRECATED: Use external_doc_html.'),
  'g3DocLink?': type('string').describe('URL to the associated G3 Doc for the task if available'),
  'iconLink?': type('string').describe(
    'URL to gstatic image icon for this task. This icon shows up on the task list panel along with the task name in the Workflow Editor screen. Use the 24p, 2x, gray color icon image format.',
  ),
  'isDeprecated?': type('boolean').describe(
    'The deprecation status of the current task. Default value is false;',
  ),
  'name?': type('string').describe(
    'The actual class name or the annotated name of the task. Task Author should initialize this field with value from the getName() method of the Task class.',
  ),
  'standaloneExternalDocHtml?': type('string').describe(
    'External-facing documention for standalone IP in pantheon embedded in the RHP for this task. Non null only if different from external_doc_html',
  ),
  'status?': type("'UNSPECIFIED_STATUS' | 'DEFAULT_INACTIVE' | 'ACTIVE'").describe(
    'Allows author to indicate if the task is ready to use or not. If not set, then it will default to INACTIVE.',
  ),
  'system?':
    "'UNSPECIFIED_SYSTEM' | 'GENERIC' | 'BUGANIZER' | 'SALESFORCE' | 'CLOUD_SQL' | 'PLX' | 'SHEETS' | 'GOOGLE_GROUPS' | 'EMAIL' | 'SPANNER' | 'DATA_BRIDGE'",
  'tags?': type('string[]').describe(
    'A set of tags that pertain to a particular task. This can be used to improve the searchability of tasks with several names ("REST Caller" vs. "Call REST Endpoint") or to help users find tasks based on related words.',
  ),
}).describe('TaskMetadata are attributes that are associated to every common Task we have.')

export type EnterpriseCrmEventbusProtoTaskMetadata =
  typeof EnterpriseCrmEventbusProtoTaskMetadataSchema.infer

export const EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema = type({
  'moduleId?': type
    .enumerated(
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
    )
    .describe('ID of the config module.'),
}).describe('Task author would use this type to configure a config module.')

export type EnterpriseCrmEventbusProtoTaskUiModuleConfig =
  typeof EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema.infer

export const EnterpriseCrmEventbusProtoTaskUiConfigSchema = type({
  'taskUiModuleConfigs?': type(EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema)
    .array()
    .describe('Configurations of included config modules.'),
}).describe(
  'Task authors would use this type to configure the UI for a particular task by specifying what UI config modules should be included to compose the UI. Learn more about config module framework:',
)

export type EnterpriseCrmEventbusProtoTaskUiConfig =
  typeof EnterpriseCrmEventbusProtoTaskUiConfigSchema.infer

export const EnterpriseCrmEventbusProtoTeardownTaskConfigSchema = type({
  'creatorEmail?': type('string').describe("The creator's email address."),
  'name?': type('string').describe(
    'Required. Unique identifier of the teardown task within this Config. We use this field as the identifier to find next teardown tasks.',
  ),
  'nextTeardownTask?': EnterpriseCrmEventbusProtoNextTeardownTaskSchema,
  'parameters?': EnterpriseCrmEventbusProtoEventParametersSchema.describe(
    'The parameters the user can pass to this task.',
  ),
  'properties?': EnterpriseCrmEventbusProtoEventBusPropertiesSchema,
  'teardownTaskImplementationClassName?': type('string').describe(
    'Required. Implementation class name.',
  ),
})

export type EnterpriseCrmEventbusProtoTeardownTaskConfig =
  typeof EnterpriseCrmEventbusProtoTeardownTaskConfigSchema.infer

export const EnterpriseCrmEventbusProtoTeardownSchema = type({
  'teardownTaskConfigs?': type(EnterpriseCrmEventbusProtoTeardownTaskConfigSchema)
    .array()
    .describe('Required.'),
})

export type EnterpriseCrmEventbusProtoTeardown =
  typeof EnterpriseCrmEventbusProtoTeardownSchema.infer

export const EnterpriseCrmEventbusProtoTriggerCriteriaSchema = type({
  'condition?': type('string').describe(
    "Required. Standard filter expression, when true the workflow will be executed. If there's no trigger_criteria_task_implementation_class_name specified, the condition will be validated directly.",
  ),
  'parameters?': EnterpriseCrmEventbusProtoEventParametersSchema.describe(
    'Optional. To be used in TaskConfig for the implementation class.',
  ),
  'triggerCriteriaTaskImplementationClassName?': type('string').describe(
    'Optional. Implementation class name. The class should implement the “TypedTask” interface.',
  ),
})

export type EnterpriseCrmEventbusProtoTriggerCriteria =
  typeof EnterpriseCrmEventbusProtoTriggerCriteriaSchema.infer

export const EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema = type({
  'aggregationPeriod?': type('string').describe(
    'For an EXPECTED_MIN threshold, this aggregation_period must be lesser than 24 hours.',
  ),
  'alertDisabled?': type('boolean').describe(
    'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this workflow alert.',
  ),
  'alertName?': type('string').describe(
    'A name to identify this alert. This will be displayed in the alert subject. If set, this name should be unique within the scope of the workflow.',
  ),
  'clientId?': type('string').describe('Client associated with this alert configuration.'),
  'durationThresholdMs?': type('string').describe(
    'Should be specified only for *AVERAGE_DURATION and *PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
  ),
  'errorEnumList?': EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema,
  'metricType?':
    "'METRIC_TYPE_UNSPECIFIED' | 'EVENT_ERROR_RATE' | 'EVENT_WARNING_RATE' | 'TASK_ERROR_RATE' | 'TASK_WARNING_RATE' | 'TASK_RATE' | 'EVENT_RATE' | 'EVENT_AVERAGE_DURATION' | 'EVENT_PERCENTILE_DURATION' | 'TASK_AVERAGE_DURATION' | 'TASK_PERCENTILE_DURATION'",
  'numAggregationPeriods?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
  ),
  'onlyFinalAttempt?': type('boolean').describe(
    'For either events or tasks, depending on the type of alert, count only final attempts, not retries.',
  ),
  'playbookUrl?': type('string').describe(
    'Link to a playbook for resolving the issue that triggered this alert.',
  ),
  'thresholdType?': type("'UNSPECIFIED_THRESHOLD_TYPE' | 'EXPECTED_MIN' | 'EXPECTED_MAX'").describe(
    'The threshold type, whether lower(expected_min) or upper(expected_max), for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
  ),
  'thresholdValue?': EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema.describe(
    'The metric value, above or below which the alert should be triggered.',
  ),
  'warningEnumList?': EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema,
}).describe(
  'Message to be used to configure custom alerting in the {@code EventConfig} protos for an event.',
)

export type EnterpriseCrmEventbusProtoWorkflowAlertConfig =
  typeof EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema.infer

export const EnterpriseCrmEventbusStatsDimensionsSchema = type({
  'clientId?': 'string',
  'enumFilterType?': type("'DEFAULT_INCLUSIVE' | 'EXCLUSIVE'").describe(
    'Whether to include or exclude the enums matching the regex.',
  ),
  'errorEnumString?': 'string',
  'retryAttempt?': "'UNSPECIFIED' | 'FINAL' | 'RETRYABLE' | 'CANCELED'",
  'taskName?': 'string',
  'taskNumber?': 'string',
  'triggerId?': type('string').describe(
    'Stats have been or will be aggregated on set fields for any semantically-meaningful combination.',
  ),
  'warningEnumString?': 'string',
  'workflowId?': 'string',
  'workflowName?': 'string',
})

export type EnterpriseCrmEventbusStatsDimensions =
  typeof EnterpriseCrmEventbusStatsDimensionsSchema.infer

export const EnterpriseCrmEventbusStatsSchema = type({
  'dimensions?': EnterpriseCrmEventbusStatsDimensionsSchema.describe(
    'Dimensions that these stats have been aggregated on.',
  ),
  'durationInSeconds?': type('number').describe('Average duration in seconds.'),
  'errorRate?': type('number').describe('Average error rate.'),
  'qps?': type('number').describe('Queries per second.'),
  'warningRate?': type('number').describe('Average warning rate.'),
}).describe('Stats for the requested dimensions: QPS, duration, and error/warning rate')

export type EnterpriseCrmEventbusStats = typeof EnterpriseCrmEventbusStatsSchema.infer

export const EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema = type({
  'booleanValues?': 'boolean[]',
})

export type EnterpriseCrmFrontendsEventbusProtoBooleanParameterArray =
  typeof EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema.infer

export const EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema = type({
  'doubleValues?': 'number[]',
})

export type EnterpriseCrmFrontendsEventbusProtoDoubleParameterArray =
  typeof EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema.infer

export const EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema = type({
  'intValues?': 'string[]',
})

export type EnterpriseCrmFrontendsEventbusProtoIntParameterArray =
  typeof EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema.infer

export const EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema = type({
  'protoValues?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  ).array(),
})

export type EnterpriseCrmFrontendsEventbusProtoProtoParameterArray =
  typeof EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema.infer

export const EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema = type({
  'objectValue?': 'string',
})

export type EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameter =
  typeof EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema.infer

export const EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema = type({
  'stringValues?': 'string[]',
})

export type EnterpriseCrmFrontendsEventbusProtoStringParameterArray =
  typeof EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema.infer

export const EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema = type({
  'booleanArray?': EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema,
  'booleanValue?': 'boolean',
  'doubleArray?': EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema,
  'doubleValue?': 'number',
  'intArray?': EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema,
  'intValue?': 'string',
  'jsonValue?': 'string',
  'protoArray?': EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema,
  'protoValue?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }),
  'serializedObjectValue?': EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema,
  'stringArray?': EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema,
  'stringValue?': 'string',
}).describe('To support various types of parameter values. Next available id: 14')

export type EnterpriseCrmFrontendsEventbusProtoParameterValueType =
  typeof EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema.infer

export const EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema = type({
  'dataType?': type
    .enumerated(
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
    )
    .describe('Explicitly getting the type of the parameter.'),
  'key?': type('string').describe(
    'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the workflow definition.',
  ),
  'value?': EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema.describe(
    'Values for the defined keys. Each value can either be string, int, double or any proto message.',
  ),
}).describe('Key-value pair of EventBus parameters.')

export type EnterpriseCrmFrontendsEventbusProtoParameterEntry =
  typeof EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema.infer

export const EnterpriseCrmFrontendsEventbusProtoEventParametersSchema = type({
  'parameters?': type(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
    .array()
    .describe(
      'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same workflow execution.',
    ),
}).describe(
  'LINT.IfChange This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus. Please see',
)

export type EnterpriseCrmFrontendsEventbusProtoEventParameters =
  typeof EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.infer

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema = type({
  'checkpointTaskNumber?': type('string').describe(
    'Indicates "right after which checkpoint task\'s execution" this snapshot is taken.',
  ),
  'conditionResults?': type(EnterpriseCrmEventbusProtoConditionResultSchema)
    .array()
    .describe('All of the computed conditions that been calculated.'),
  'diffParams?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.describe(
    'The parameters in Event object that differs from last snapshot.',
  ),
  'eventExecutionInfoId?': type('string').describe(
    'Points to the event execution info this snapshot belongs to.',
  ),
  'eventExecutionSnapshotId?': type('string').describe(
    'Auto-generated. Used as primary key for EventExecutionSnapshots table.',
  ),
  'eventExecutionSnapshotMetadata?':
    EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema,
  'eventParams?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.describe(
    'The parameters in Event object.',
  ),
  'snapshotTime?': type('string').describe('Indicates when this snapshot is taken.'),
  'taskExecutionDetails?': type(EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema)
    .array()
    .describe('All of the task execution details at the given point of time.'),
  'taskName?': type('string').describe(
    'The task name associated with this snapshot. Could be empty.',
  ),
})

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshot =
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema.infer

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema = type({
  'eventAttemptStats?': type(
    EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema,
  ).array(),
  'eventExecutionSnapshot?': type(EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema)
    .array()
    .describe(
      'After snapshot migration, this field will no longer be populated, but old execution snapshots will still be accessible.',
    ),
  'eventExecutionState?': type(
    "'UNSPECIFIED' | 'ON_HOLD' | 'IN_PROCESS' | 'SUCCEEDED' | 'FAILED' | 'CANCELED' | 'RETRY_ON_HOLD' | 'SUSPENDED'",
  ).describe('The execution state of this event.'),
  'eventRetriesFromBeginningCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Indicates the number of times the execution has restarted from the beginning.'),
  'logFilePath?': type('string').describe('The log file path (aka. cns address) for this event.'),
  'networkAddress?': type('string').describe(
    'The network address (aka. bns address) that indicates where the event executor is running.',
  ),
  'nextExecutionTime?': type('string').describe(
    'Next scheduled execution time in case the execution status was RETRY_ON_HOLD.',
  ),
  'ryeLockUnheldCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Used internally and shouldn't be exposed to users. A counter for the cron job to record how many times this event is in in_process state but don't have a lock consecutively/",
  ),
}).describe(
  'Contains the details of the execution info of this event: this includes the tasks execution details plus the event execution statistics. Next available id: 10',
)

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionDetails =
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema.infer

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema = type({
  'clientId?': type('string').describe('The event data user sends as request.'),
  'createTime?': type('string').describe('Auto-generated.'),
  'errorCode?': CrmlogErrorCodeSchema.describe('Final error-code if event failed.'),
  'errors?': type(EnterpriseCrmEventbusProtoErrorDetailSchema)
    .array()
    .describe(
      'Errors, warnings, and informationals associated with the workflow/task. The order in which the errors were added by the workflow/task is maintained.',
    ),
  'eventExecutionDetails?': EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema.describe(
    'The execution info about this event.',
  ),
  'eventExecutionInfoId?': type('string').describe('Auto-generated primary key.'),
  'executionTraceInfo?': EnterpriseCrmEventbusProtoExecutionTraceInfoSchema.describe(
    'Execution trace info to aggregate parent-child executions.',
  ),
  'lastModifiedTime?': type('string').describe('Auto-generated.'),
  'postMethod?': type(
    "'UNSPECIFIED' | 'POST' | 'POST_TO_QUEUE' | 'SCHEDULE' | 'POST_BY_EVENT_CONFIG_ID' | 'POST_WITH_EVENT_DETAILS'",
  ).describe('The ways user posts this event.'),
  'product?': type("'UNSPECIFIED_PRODUCT' | 'IP' | 'APIGEE' | 'SECURITY'").describe(
    'Which Google product the execution_info belongs to. If not set, the execution_info belongs to Integration Platform by default.',
  ),
  'requestId?': type('string').describe('Optional. This is used to de-dup incoming request.'),
  'requestParams?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.describe(
    'Event parameters come in as part of the request.',
  ),
  'responseParams?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.describe(
    'Event parameters come out as part of the response.',
  ),
  'snapshotNumber?': type('string').describe('Workflow snapshot number.'),
  'tenant?': type('string').describe(
    'Tenant this event is created. Used to reschedule the event to correct tenant.',
  ),
  'triggerId?': type('string').describe(
    'The trigger id of the workflow trigger config. If both trigger_id and client_id is present, the workflow is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
  ),
  'workflowId?': type('string').describe('Required. Pointer to the workflow it is executing.'),
  'workflowName?': type('string').describe('Name of the workflow.'),
  'workflowRetryBackoffIntervalSeconds?': type('string').describe(
    'Time interval in seconds to schedule retry of workflow in manifold when workflow is already running',
  ),
}).describe('Contains all the execution details for a workflow instance. Next available id: 24')

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionInfo =
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema.infer

export const EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema = type({
  'className?': type('string').describe(
    'The FQCN of the Java object this represents. A string, for example, would be "java.lang.String". If this is "java.lang.Object", the parameter can be of any type.',
  ),
  'collectionElementClassName?': type('string').describe(
    'If it is a collection of objects, this would be the FCQN of every individual element in the collection. If this is "java.lang.Object", the parameter is a collection of any type.',
  ),
  'config?': EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema.describe(
    'Optional fields, such as help text and other useful info.',
  ),
  'dataType?': type
    .enumerated(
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
    )
    .describe('The data type of the parameter.'),
  'defaultValue?': EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema.describe(
    'Default values for the defined keys. Each value can either be string, int, double or any proto message or a serialized object.',
  ),
  'isDeprecated?': type('boolean').describe(
    'If set, this entry is deprecated, so further use of this parameter should be prohibited.',
  ),
  'isOutput?': 'boolean',
  'jsonSchema?': type('string').describe(
    'If the data_type is JSON_VALUE, then this will define its schema.',
  ),
  'key?': type('string').describe(
    'Key is used to retrieve the corresponding parameter value. This should be unique for a given task. These parameters must be predefined in the workflow definition.',
  ),
  'protoDef?': EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema.describe(
    'Populated if this represents a proto or proto array.',
  ),
  'required?': type('boolean').describe(
    'If set, the user must provide an input value for this parameter.',
  ),
  'validationRule?': EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema.describe(
    'Rule used to validate inputs (individual values and collection elements) for this parameter.',
  ),
}).describe('Key-value pair of EventBus task parameters. Next id: 13')

export type EnterpriseCrmFrontendsEventbusProtoParamSpecEntry =
  typeof EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema.infer

export const EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema = type({
  'parameters?': type(EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema).array(),
})

export type EnterpriseCrmFrontendsEventbusProtoParamSpecsMessage =
  typeof EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema.infer

export const EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema = type({
  'literalValue?': EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema.describe(
    'Passing a literal value.',
  ),
  'referenceKey?': type('string').describe('Referencing one of the WF variables.'),
}).describe('Field represents either the key or value in an entry.')

export type EnterpriseCrmFrontendsEventbusProtoParameterMapField =
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema.infer

export const EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema = type({
  'key?': EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema,
  'value?': EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema,
}).describe('Entry is a pair of key and value.')

export type EnterpriseCrmFrontendsEventbusProtoParameterMapEntry =
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema.infer

export const EnterpriseCrmFrontendsEventbusProtoParameterMapSchema = type({
  'entries?': type(EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema).array(),
  'keyType?': type
    .enumerated(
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
    )
    .describe(
      'Option to specify key value type for all entries of the map. If provided then field types for all entries must conform to this.',
    ),
  'valueType?': type.enumerated(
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
  ),
}).describe(
  'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
)

export type EnterpriseCrmFrontendsEventbusProtoParameterMap =
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapSchema.infer

export const EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema = type({
  'parameters?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.describe(
    'Optional. The customized parameters the user can pass to this task.',
  ),
  'rollbackTaskImplementationClassName?': type('string').describe(
    'Required. This is the name of the task that needs to be executed upon rollback of this task.',
  ),
  'taskNumbersToRollback?': type('string[]').describe(
    'Required. These are the tasks numbers of the tasks whose `rollback_strategy.rollback_task_implementation_class_name` needs to be executed upon failure of this task.',
  ),
}).describe('Next available id: 4')

export type EnterpriseCrmFrontendsEventbusProtoRollbackStrategy =
  typeof EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema.infer

export const EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema = type({
  'disabledForVpcSc?': type('boolean').describe('True if the task has conflict with vpcsc'),
  'metadata?': EnterpriseCrmEventbusProtoTaskMetadataSchema.describe(
    'Metadata inclueds the task name, author and so on.',
  ),
  'paramSpecs?': EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema.describe(
    'Declarations for inputs/outputs for a TypedTask. This is also associated with the METADATA mask.',
  ),
  'stats?': EnterpriseCrmEventbusStatsSchema.describe(
    'Deprecated - statistics from the Monarch query.',
  ),
  'taskType?': type("'TASK' | 'ASIS_TEMPLATE' | 'IO_TEMPLATE'").describe(
    'Defines the type of the task',
  ),
  'uiConfig?': EnterpriseCrmEventbusProtoTaskUiConfigSchema.describe(
    'UI configuration for this task Also associated with the METADATA mask.',
  ),
}).describe("Contains a task's metadata and associated information. Next available id: 7")

export type EnterpriseCrmFrontendsEventbusProtoTaskEntity =
  typeof EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema.infer

export const EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema = type({
  'alertConfigs?': type(EnterpriseCrmEventbusProtoTaskAlertConfigSchema)
    .array()
    .describe('Alert configurations on error rate, warning rate, number of runs, durations, etc.'),
  'createTime?': type('string').describe('Auto-generated.'),
  'creatorEmail?': type('string').describe(
    "The creator's email address. Auto-generated from the user's email.",
  ),
  'description?': type('string').describe(
    'User-provided description intended to give more business context about the task.',
  ),
  'disableStrictTypeValidation?': type('boolean').describe(
    'If this config contains a TypedTask, allow validation to succeed if an input is read from the output of another TypedTask whose output type is declared as a superclass of the requested input type. For instance, if the previous task declares an output of type Message, any task with this flag enabled will pass validation when attempting to read any proto Message type from the resultant Event parameter.',
  ),
  'errorCatcherId?': type('string').describe(
    'Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
  ),
  'externalTaskType?': "'EXTERNAL_TASK_TYPE_UNSPECIFIED' | 'NORMAL_TASK' | 'ERROR_TASK'",
  'failurePolicy?': EnterpriseCrmEventbusProtoFailurePolicySchema.describe(
    'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for asynchronous calls to Eventbus alone (Post To Queue, Schedule etc.).',
  ),
  'incomingEdgeCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of edges leading into this TaskConfig.'),
  'jsonValidationOption?': type(
    "'UNSPECIFIED_JSON_VALIDATION_OPTION' | 'SKIP' | 'PRE_EXECUTION' | 'POST_EXECUTION' | 'PRE_POST_EXECUTION'",
  ).describe('If set, overrides the option configured in the Task implementation class.'),
  'label?': type('string').describe(
    'User-provided label that is attached to this TaskConfig in the UI.',
  ),
  'lastModifiedTime?': type('string').describe('Auto-generated.'),
  'nextTasks?': type(EnterpriseCrmEventbusProtoNextTaskSchema)
    .array()
    .describe(
      'The set of tasks that are next in line to be executed as per the execution graph defined for the parent event, specified by `event_config_id`. Each of these next tasks are executed only if the condition associated with them evaluates to true.',
    ),
  'nextTasksExecutionPolicy?': type("'UNSPECIFIED' | 'RUN_ALL_MATCH' | 'RUN_FIRST_MATCH'").describe(
    'The policy dictating the execution of the next set of tasks for the current task.',
  ),
  'parameters?': type({
    '[string]': EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema,
  }).describe('The customized parameters the user can pass to this task.'),
  'position?': EnterpriseCrmEventbusProtoCoordinateSchema.describe(
    'Optional. Informs the front-end application where to draw this task config on the UI.',
  ),
  'precondition?': type('string').describe(
    'Optional. Standard filter expression evaluated before execution. Independent of other conditions and tasks. Can be used to enable rollout. e.g. "rollout(5)" will only allow 5% of incoming traffic to task.',
  ),
  'preconditionLabel?': type('string').describe(
    'Optional. User-provided label that is attached to precondition in the UI.',
  ),
  'rollbackStrategy?': EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema.describe(
    'Optional. Contains information about what needs to be done upon failure (either a permanent error or after it has been retried too many times).',
  ),
  'successPolicy?': EnterpriseCrmEventbusProtoSuccessPolicySchema.describe(
    'Determines what action to take upon successful task completion.',
  ),
  'synchronousCallFailurePolicy?': EnterpriseCrmEventbusProtoFailurePolicySchema.describe(
    'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for synchronous calls to Eventbus alone (Post).',
  ),
  'taskEntity?': EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema.describe(
    'Copy of the task entity that this task config is an instance of.',
  ),
  'taskExecutionStrategy?': type(
    "'WHEN_ALL_SUCCEED' | 'WHEN_ANY_SUCCEED' | 'WHEN_ALL_TASKS_AND_CONDITIONS_SUCCEED'",
  ).describe('The policy dictating the execution strategy of this task.'),
  'taskName?': type('string').describe('The name for the task.'),
  'taskNumber?': type('string').describe(
    'REQUIRED: the identifier of this task within its parent event config, specified by the client. This should be unique among all the tasks belong to the same event config. We use this field as the identifier to find next tasks (via field `next_tasks.task_number`).',
  ),
  'taskSpec?': type('string').describe(
    'A string template that allows user to configure task parameters (with either literal default values or tokens which will be resolved at execution time) for the task. It will eventually replace the old "parameters" field.',
  ),
  'taskTemplateName?': type('string').describe(
    'Used to define task-template name if task is of type task-template',
  ),
  'taskType?': type("'TASK' | 'ASIS_TEMPLATE' | 'IO_TEMPLATE'").describe(
    'Defines the type of the task',
  ),
}).describe(
  'The task configuration details. This is not the implementation of Task. There might be multiple TaskConfigs for the same Task.',
)

export type EnterpriseCrmFrontendsEventbusProtoTaskConfig =
  typeof EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema.infer

export const EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema = type({
  'alertConfig?': type(EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema)
    .array()
    .describe(
      'An alert threshold configuration for the [trigger + client + workflow] tuple. If these values are not specified in the trigger config, default values will be populated by the system. Note that there must be exactly one alert threshold configured per [client + trigger + workflow] when published.',
    ),
  'cloudSchedulerConfig?': EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema,
  'description?': type('string').describe(
    'User-provided description intended to give more business context about the task.',
  ),
  'enabledClients?': type('string[]').describe(
    'Required. The list of client ids which are enabled to execute the workflow using this trigger. In other words, these clients have the workflow execution privledges for this trigger. For API trigger, the client id in the incoming request is validated against the list of enabled clients. For non-API triggers, one workflow execution is triggered on behalf of each enabled client.',
  ),
  'errorCatcherId?': type('string').describe(
    'Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
  ),
  'label?': type('string').describe('The user created label for a particular trigger.'),
  'nextTasksExecutionPolicy?': type("'UNSPECIFIED' | 'RUN_ALL_MATCH' | 'RUN_FIRST_MATCH'").describe(
    'Dictates how next tasks will be executed.',
  ),
  'pauseWorkflowExecutions?': type('boolean').describe(
    'Optional. If set to true, any upcoming requests for this trigger config will be paused and the executions will be resumed later when the flag is reset. The workflow to which this trigger config belongs has to be in ACTIVE status for the executions to be paused or resumed.',
  ),
  'position?': EnterpriseCrmEventbusProtoCoordinateSchema.describe(
    'Optional. Informs the front-end application where to draw this trigger config on the UI.',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Configurable properties of the trigger, not to be confused with workflow parameters. E.g. "name" is a property for API triggers and "subscription" is a property for Cloud Pubsub triggers.',
  ),
  'startTasks?': type(EnterpriseCrmEventbusProtoNextTaskSchema)
    .array()
    .describe(
      'Set of tasks numbers from where the workflow execution is started by this trigger. If this is empty, then workflow is executed with default start tasks. In the list of start tasks, none of two tasks can have direct ancestor-descendant relationships (i.e. in a same workflow execution graph).',
    ),
  'triggerCriteria?': EnterpriseCrmEventbusProtoTriggerCriteriaSchema.describe(
    'Optional. When set, Eventbus will run the task specified in the trigger_criteria and validate the result using the trigger_criteria.condition, and only execute the workflow when result is true.',
  ),
  'triggerId?': type('string').describe('The backend trigger ID.'),
  'triggerNumber?': type('string').describe(
    'Required. A number to uniquely identify each trigger config within the workflow on UI.',
  ),
  'triggerType?':
    "'UNKNOWN' | 'CLOUD_PUBSUB' | 'GOOPS' | 'SFDC_SYNC' | 'CRON' | 'API' | 'MANIFOLD_TRIGGER' | 'DATALAYER_DATA_CHANGE' | 'SFDC_CHANNEL' | 'CLOUD_PUBSUB_EXTERNAL' | 'SFDC_CDC_CHANNEL' | 'SFDC_PLATFORM_EVENTS_CHANNEL' | 'CLOUD_SCHEDULER'",
}).describe('Configuration detail of a trigger. Next available id: 19')

export type EnterpriseCrmFrontendsEventbusProtoTriggerConfig =
  typeof EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema.infer

export const EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema = scope({
  EnterpriseCrmEventbusProtoAttributesSchema: EnterpriseCrmEventbusProtoAttributesSchema,
  EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema:
    EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema,
  EnterpriseCrmEventbusProtoNodeIdentifierSchema: EnterpriseCrmEventbusProtoNodeIdentifierSchema,
  EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema: {
    'attributes?': [
      'EnterpriseCrmEventbusProtoAttributesSchema',
      '@',
      'Metadata information about the parameters.',
    ],
    'children?': [
      'EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema[]',
      '@',
      'Child parameters nested within this parameter. This field only applies to protobuf parameters',
    ],
    'dataType?': type
      .enumerated(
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
      )
      .describe('The data type of the parameter.'),
    'defaultValue?': [
      'EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema',
      '@',
      'Default values for the defined keys. Each value can either be string, int, double or any proto message or a serialized object.',
    ],
    'inOutType?': [
      "'IN_OUT_TYPE_UNSPECIFIED' | 'IN' | 'OUT' | 'IN_OUT'",
      '@',
      'Specifies the input/output type for the parameter.',
    ],
    'isTransient?': ['boolean', '@', 'Whether this parameter is a transient parameter.'],
    'jsonSchema?': [
      'string',
      '@',
      'This schema will be used to validate runtime JSON-typed values of this parameter.',
    ],
    'key?': [
      'string',
      '@',
      'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the workflow definition.',
    ],
    'name?': [
      'string',
      '@',
      'The name (without prefix) to be displayed in the UI for this parameter. E.g. if the key is "foo.bar.myName", then the name would be "myName".',
    ],
    'producedBy?': [
      'EnterpriseCrmEventbusProtoNodeIdentifierSchema',
      '@',
      'The identifier of the node (TaskConfig/TriggerConfig) this parameter was produced by, if it is a transient param or a copy of an input param.',
    ],
    'producer?': 'string',
    'protoDefName?': [
      'string',
      '@',
      'The name of the protobuf type if the parameter has a protobuf data type.',
    ],
    'protoDefPath?': [
      'string',
      '@',
      'If the data type is of type proto or proto array, this field needs to be populated with the fully qualified proto name. This message, for example, would be "enterprise.crm.frontends.eventbus.proto.WorkflowParameterEntry".',
    ],
  },
}).export().EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema

export type EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntry =
  typeof EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema.infer

export const EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema = type({
  'parameters?': type(EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema)
    .array()
    .describe(
      'Parameters are a part of Event and can be used to communiticate between different tasks that are part of the same workflow execution.',
    ),
}).describe(
  "LINT.IfChange This is the frontend version of WorkflowParameters. It's exactly like the backend version except that instead of flattening protobuf parameters and treating every field and subfield of a protobuf parameter as a separate parameter, the fields/subfields of a protobuf parameter will be nested as \"children\" (see 'children' field below) parameters of the parent parameter. Please refer to enterprise/crm/eventbus/proto/workflow_parameters.proto for more information about WorkflowParameters.",
)

export type EnterpriseCrmFrontendsEventbusProtoWorkflowParameters =
  typeof EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema.infer

export const GoogleCloudConnectorsV1SecretSchema = type({
  'secretVersion?': type('string').describe(
    'The resource name of the secret version in the format, format as: `projects/*/secrets/*/versions/*`.',
  ),
}).describe('Secret provides a reference to entries in Secret Manager.')

export type GoogleCloudConnectorsV1Secret = typeof GoogleCloudConnectorsV1SecretSchema.infer

export const GoogleCloudConnectorsV1ConfigVariableSchema = type({
  'boolValue?': type('boolean').describe('Value is a bool.'),
  'intValue?': type('string').describe('Value is an integer'),
  'key?': type('string').describe('Key of the config variable.'),
  'secretValue?': GoogleCloudConnectorsV1SecretSchema.describe('Value is a secret.'),
  'stringValue?': type('string').describe('Value is a string.'),
}).describe(
  'ConfigVariable represents a configuration variable present in a Connection. or AuthConfig.',
)

export type GoogleCloudConnectorsV1ConfigVariable =
  typeof GoogleCloudConnectorsV1ConfigVariableSchema.infer

export const GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema = type({
  'authCode?': type('string').describe(
    'Authorization code to be exchanged for access and refresh tokens.',
  ),
  'clientId?': type('string').describe('Client ID for user-provided OAuth app.'),
  'clientSecret?': GoogleCloudConnectorsV1SecretSchema.describe(
    'Client secret for user-provided OAuth app.',
  ),
  'enablePkce?': type('boolean').describe(
    'Whether to enable PKCE when the user performs the auth code flow.',
  ),
  'pkceVerifier?': type('string').describe(
    'PKCE verifier to be used during the auth code exchange.',
  ),
  'redirectUri?': type('string').describe(
    'Redirect URI to be provided during the auth code exchange.',
  ),
  'scopes?': type('string[]').describe(
    'Scopes the connection will request when the user performs the auth code flow.',
  ),
}).describe(
  'Parameters to support Oauth 2.0 Auth Code Grant Authentication. See https://www.rfc-editor.org/rfc/rfc6749#section-1.3.1 for more details.',
)

export type GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlow =
  typeof GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema.infer

export const GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema = type({
  'clientId?': type('string').describe('The client identifier.'),
  'clientSecret?': GoogleCloudConnectorsV1SecretSchema.describe(
    'Secret version reference containing the client secret.',
  ),
}).describe(
  'Parameters to support Oauth 2.0 Client Credentials Grant Authentication. See https://tools.ietf.org/html/rfc6749#section-1.3.4 for more details.',
)

export type GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentials =
  typeof GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema.infer

export const GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema = type({
  'audience?': type('string').describe('Value for the "aud" claim.'),
  'issuer?': type('string').describe('Value for the "iss" claim.'),
  'subject?': type('string').describe('Value for the "sub" claim.'),
}).describe('JWT claims used for the jwt-bearer authorization grant.')

export type GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaims =
  typeof GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema.infer

export const GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema = type({
  'clientKey?': GoogleCloudConnectorsV1SecretSchema.describe(
    'Secret version reference containing a PKCS#8 PEM-encoded private key associated with the Client Certificate. This private key will be used to sign JWTs used for the jwt-bearer authorization grant. Specified in the form as: `projects/*/secrets/*/versions/*`.',
  ),
  'jwtClaims?': GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema.describe(
    'JwtClaims providers fields to generate the token.',
  ),
}).describe(
  'Parameters to support JSON Web Token (JWT) Profile for Oauth 2.0 Authorization Grant based authentication. See https://tools.ietf.org/html/rfc7523 for more details.',
)

export type GoogleCloudConnectorsV1AuthConfigOauth2JwtBearer =
  typeof GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema.infer

export const GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema = type({
  'certType?': type('string').describe('Format of SSH Client cert.'),
  'sshClientCert?': GoogleCloudConnectorsV1SecretSchema.describe(
    'SSH Client Cert. It should contain both public and private key.',
  ),
  'sshClientCertPass?': GoogleCloudConnectorsV1SecretSchema.describe(
    'Password (passphrase) for ssh client certificate if it has one.',
  ),
  'username?': type('string').describe('The user account used to authenticate.'),
}).describe('Parameters to support Ssh public key Authentication.')

export type GoogleCloudConnectorsV1AuthConfigSshPublicKey =
  typeof GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema.infer

export const GoogleCloudConnectorsV1AuthConfigUserPasswordSchema = type({
  'password?': GoogleCloudConnectorsV1SecretSchema.describe(
    'Secret version reference containing the password.',
  ),
  'username?': type('string').describe('Username.'),
}).describe('Parameters to support Username and Password Authentication.')

export type GoogleCloudConnectorsV1AuthConfigUserPassword =
  typeof GoogleCloudConnectorsV1AuthConfigUserPasswordSchema.infer

export const GoogleCloudConnectorsV1AuthConfigSchema = type({
  'additionalVariables?': type(GoogleCloudConnectorsV1ConfigVariableSchema)
    .array()
    .describe('List containing additional auth configs.'),
  'authType?': type(
    "'AUTH_TYPE_UNSPECIFIED' | 'USER_PASSWORD' | 'OAUTH2_JWT_BEARER' | 'OAUTH2_CLIENT_CREDENTIALS' | 'SSH_PUBLIC_KEY' | 'OAUTH2_AUTH_CODE_FLOW'",
  ).describe('The type of authentication configured.'),
  'oauth2AuthCodeFlow?':
    GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema.describe('Oauth2AuthCodeFlow.'),
  'oauth2ClientCredentials?':
    GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema.describe(
      'Oauth2ClientCredentials.',
    ),
  'oauth2JwtBearer?':
    GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema.describe('Oauth2JwtBearer.'),
  'sshPublicKey?': GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema.describe('SSH Public Key.'),
  'userPassword?': GoogleCloudConnectorsV1AuthConfigUserPasswordSchema.describe('UserPassword.'),
}).describe('AuthConfig defines details of a authentication type.')

export type GoogleCloudConnectorsV1AuthConfig = typeof GoogleCloudConnectorsV1AuthConfigSchema.infer

export const GoogleCloudConnectorsV1DestinationSchema = type({
  'host?': type('string').describe('For publicly routable host.'),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port is the target port number that is accepted by the destination.',
  ),
  'serviceAttachment?': type('string').describe(
    'PSC service attachments. Format: projects/*/regions/*/serviceAttachments/*',
  ),
})

export type GoogleCloudConnectorsV1Destination =
  typeof GoogleCloudConnectorsV1DestinationSchema.infer

export const GoogleCloudConnectorsV1DestinationConfigSchema = type({
  'destinations?': type(GoogleCloudConnectorsV1DestinationSchema)
    .array()
    .describe('The destinations for the key.'),
  'key?': type('string').describe(
    'The key is the destination identifier that is supported by the Connector.',
  ),
}).describe('Define the Connectors target endpoint.')

export type GoogleCloudConnectorsV1DestinationConfig =
  typeof GoogleCloudConnectorsV1DestinationConfigSchema.infer

export const GoogleCloudConnectorsV1LockConfigSchema = type({
  'locked?': type('boolean').describe('Indicates whether or not the connection is locked.'),
  'reason?': type('string').describe('Describes why a connection is locked.'),
}).describe(
  'Determines whether or no a connection is locked. If locked, a reason must be specified.',
)

export type GoogleCloudConnectorsV1LockConfig = typeof GoogleCloudConnectorsV1LockConfigSchema.infer

export const GoogleCloudConnectorsV1LogConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Enabled represents whether logging is enabled or not for a connection.',
  ),
}).describe('Log configuration for the connection.')

export type GoogleCloudConnectorsV1LogConfig = typeof GoogleCloudConnectorsV1LogConfigSchema.infer

export const GoogleCloudConnectorsV1NodeConfigSchema = type({
  'maxNodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of nodes in the runtime nodes.',
  ),
  'minNodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minimum number of nodes in the runtime nodes.',
  ),
}).describe('Node configuration for the connection.')

export type GoogleCloudConnectorsV1NodeConfig = typeof GoogleCloudConnectorsV1NodeConfigSchema.infer

export const GoogleCloudConnectorsV1SslConfigSchema = type({
  'additionalVariables?': type(GoogleCloudConnectorsV1ConfigVariableSchema)
    .array()
    .describe('Additional SSL related field values'),
  'clientCertType?': type("'CERT_TYPE_UNSPECIFIED' | 'PEM'").describe(
    'Type of Client Cert (PEM/JKS/.. etc.)',
  ),
  'clientCertificate?': GoogleCloudConnectorsV1SecretSchema.describe('Client Certificate'),
  'clientPrivateKey?': GoogleCloudConnectorsV1SecretSchema.describe('Client Private Key'),
  'clientPrivateKeyPass?': GoogleCloudConnectorsV1SecretSchema.describe(
    'Secret containing the passphrase protecting the Client Private Key',
  ),
  'privateServerCertificate?': GoogleCloudConnectorsV1SecretSchema.describe(
    'Private Server Certificate. Needs to be specified if trust model is `PRIVATE`.',
  ),
  'serverCertType?': type("'CERT_TYPE_UNSPECIFIED' | 'PEM'").describe(
    'Type of Server Cert (PEM/JKS/.. etc.)',
  ),
  'trustModel?': type("'PUBLIC' | 'PRIVATE' | 'INSECURE'").describe(
    'Trust Model of the SSL connection',
  ),
  'type?': type("'SSL_TYPE_UNSPECIFIED' | 'TLS' | 'MTLS'").describe(
    'Controls the ssl type for the given connector version.',
  ),
  'useSsl?': type('boolean').describe('Bool for enabling SSL'),
}).describe('SSL Configuration of a connection')

export type GoogleCloudConnectorsV1SslConfig = typeof GoogleCloudConnectorsV1SslConfigSchema.infer

export const GoogleCloudConnectorsV1ConnectionStatusSchema = type({
  'description?': type('string').describe('Description.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'INACTIVE' | 'DELETING' | 'UPDATING' | 'ERROR' | 'AUTHORIZATION_REQUIRED'",
  ).describe('State.'),
  'status?': type('string').describe('Status provides detailed information for the state.'),
}).describe('ConnectionStatus indicates the state of the connection.')

export type GoogleCloudConnectorsV1ConnectionStatus =
  typeof GoogleCloudConnectorsV1ConnectionStatusSchema.infer

export const GoogleCloudConnectorsV1ConnectionSchema = type({
  'authConfig?': GoogleCloudConnectorsV1AuthConfigSchema.describe(
    "Optional. Configuration for establishing the connection's authentication with an external system.",
  ),
  'configVariables?': type(GoogleCloudConnectorsV1ConfigVariableSchema)
    .array()
    .describe('Optional. Configuration for configuring the connection with an external system.'),
  'connectorVersion?': type('string').describe(
    'Required. Connector version on which the connection is created. The format is: projects/*/locations/*/providers/*/connectors/*/versions/* Only global location is supported for ConnectorVersion resource.',
  ),
  'createTime?': type('string').describe('Output only. Created time.'),
  'description?': type('string').describe('Optional. Description of the resource.'),
  'destinationConfigs?': type(GoogleCloudConnectorsV1DestinationConfigSchema)
    .array()
    .describe(
      "Optional. Configuration of the Connector's destination. Only accepted for Connectors that accepts user defined destination(s).",
    ),
  'envoyImageLocation?': type('string').describe(
    'Output only. GCR location where the envoy image is stored. formatted like: gcr.io/{bucketName}/{imageName}',
  ),
  'imageLocation?': type('string').describe(
    'Output only. GCR location where the runtime image is stored. formatted like: gcr.io/{bucketName}/{imageName}',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
  ),
  'lockConfig?': GoogleCloudConnectorsV1LockConfigSchema.describe(
    'Optional. Configuration that indicates whether or not the Connection can be edited.',
  ),
  'logConfig?': GoogleCloudConnectorsV1LogConfigSchema.describe(
    'Optional. Log configuration for the connection.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of the Connection. Format: projects/{project}/locations/{location}/connections/{connection}',
  ),
  'nodeConfig?': GoogleCloudConnectorsV1NodeConfigSchema.describe(
    'Optional. Node configuration for the connection.',
  ),
  'serviceAccount?': type('string').describe(
    'Optional. Service account needed for runtime plane to access GCP resources.',
  ),
  'serviceDirectory?': type('string').describe(
    'Output only. The name of the Service Directory service name. Used for Private Harpoon to resolve the ILB address. e.g. "projects/cloud-connectors-e2e-testing/locations/us-central1/namespaces/istio-system/services/istio-ingressgateway-connectors"',
  ),
  'sslConfig?': GoogleCloudConnectorsV1SslConfigSchema.describe(
    'Optional. Ssl config of a connection',
  ),
  'status?': GoogleCloudConnectorsV1ConnectionStatusSchema.describe(
    'Output only. Current status of the connection.',
  ),
  'suspended?': type('boolean').describe(
    'Optional. Suspended indicates if a user has suspended a connection or not.',
  ),
  'updateTime?': type('string').describe('Output only. Updated time.'),
}).describe('Connection represents an instance of connector.')

export type GoogleCloudConnectorsV1Connection = typeof GoogleCloudConnectorsV1ConnectionSchema.infer

export const GoogleCloudIntegrationsV1alphaAccessTokenSchema = type({
  'accessToken?': type('string').describe(
    'The access token encapsulating the security identity of a process or thread.',
  ),
  'accessTokenExpireTime?': type('string').describe(
    'Required. The approximate time until the access token retrieved is valid.',
  ),
  'refreshToken?': type('string').describe(
    'If the access token will expire, use the refresh token to obtain another access token.',
  ),
  'refreshTokenExpireTime?': type('string').describe(
    'The approximate time until the refresh token retrieved is valid.',
  ),
  'tokenType?': type('string').describe(
    'Only support "bearer" token in v1 as bearer token is the predominant type used with OAuth 2.0.',
  ),
}).describe(
  'The access token represents the authorization of a specific application to access specific parts of a user’s data.',
)

export type GoogleCloudIntegrationsV1alphaAccessToken =
  typeof GoogleCloudIntegrationsV1alphaAccessTokenSchema.infer

export const GoogleCloudIntegrationsV1alphaAttemptStatsSchema = type({
  'endTime?': type('string').describe('The end time of the event execution for current attempt.'),
  'startTime?': type('string').describe(
    "The start time of the event execution for current attempt. This could be in the future if it's been scheduled.",
  ),
}).describe('Status for the execution attempt.')

export type GoogleCloudIntegrationsV1alphaAttemptStats =
  typeof GoogleCloudIntegrationsV1alphaAttemptStatsSchema.infer

export const GoogleCloudIntegrationsV1alphaAuthTokenSchema = type({
  'token?': type('string').describe('The token for the auth type.'),
  'type?': type('string').describe('Authentication type, e.g. "Basic", "Bearer", etc.'),
}).describe(
  'The credentials to authenticate a user agent with a server that is put in HTTP Authorization request header.',
)

export type GoogleCloudIntegrationsV1alphaAuthToken =
  typeof GoogleCloudIntegrationsV1alphaAuthTokenSchema.infer

export const GoogleCloudIntegrationsV1alphaJwtSchema = type({
  'jwt?': type('string').describe('The token calculated by the header, payload and signature.'),
  'jwtHeader?': type('string').describe(
    'Identifies which algorithm is used to generate the signature.',
  ),
  'jwtPayload?': type('string').describe(
    'Contains a set of claims. The JWT specification defines seven Registered Claim Names which are the standard fields commonly included in tokens. Custom claims are usually also included, depending on the purpose of the token.',
  ),
  'secret?': type('string').describe("User's pre-shared secret to sign the token."),
}).describe(
  'Represents JSON web token(JWT), which is a compact, URL-safe means of representing claims to be transferred between two parties, enabling the claims to be digitally signed or integrity protected.',
)

export type GoogleCloudIntegrationsV1alphaJwt = typeof GoogleCloudIntegrationsV1alphaJwtSchema.infer

export const GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema = type({
  'booleanValues?': type('boolean[]').describe('Boolean array.'),
}).describe('This message only contains a field of boolean array.')

export type GoogleCloudIntegrationsV1alphaBooleanParameterArray =
  typeof GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema.infer

export const GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema = type({
  'doubleValues?': type('number[]').describe('Double number array.'),
}).describe('This message only contains a field of double number array.')

export type GoogleCloudIntegrationsV1alphaDoubleParameterArray =
  typeof GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema.infer

export const GoogleCloudIntegrationsV1alphaIntParameterArraySchema = type({
  'intValues?': type('string[]').describe('Integer array.'),
}).describe('This message only contains a field of integer array.')

export type GoogleCloudIntegrationsV1alphaIntParameterArray =
  typeof GoogleCloudIntegrationsV1alphaIntParameterArraySchema.infer

export const GoogleCloudIntegrationsV1alphaStringParameterArraySchema = type({
  'stringValues?': type('string[]').describe('String array.'),
}).describe('This message only contains a field of string array.')

export type GoogleCloudIntegrationsV1alphaStringParameterArray =
  typeof GoogleCloudIntegrationsV1alphaStringParameterArraySchema.infer

export const GoogleCloudIntegrationsV1alphaValueTypeSchema = type({
  'booleanArray?':
    GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema.describe('Boolean Array.'),
  'booleanValue?': type('boolean').describe('Boolean.'),
  'doubleArray?':
    GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema.describe('Double Number Array.'),
  'doubleValue?': type('number').describe('Double Number.'),
  'intArray?': GoogleCloudIntegrationsV1alphaIntParameterArraySchema.describe('Integer Array.'),
  'intValue?': type('string').describe('Integer.'),
  'jsonValue?': type('string').describe('Json.'),
  'stringArray?':
    GoogleCloudIntegrationsV1alphaStringParameterArraySchema.describe('String Array.'),
  'stringValue?': type('string').describe('String.'),
}).describe('The type of the parameter.')

export type GoogleCloudIntegrationsV1alphaValueType =
  typeof GoogleCloudIntegrationsV1alphaValueTypeSchema.infer

export const GoogleCloudIntegrationsV1alphaParameterMapFieldSchema = type({
  'literalValue?': GoogleCloudIntegrationsV1alphaValueTypeSchema.describe(
    'Passing a literal value.',
  ),
  'referenceKey?': type('string').describe('Referencing one of the Integration variables.'),
}).describe('Field represents either the key or value in an entry.')

export type GoogleCloudIntegrationsV1alphaParameterMapField =
  typeof GoogleCloudIntegrationsV1alphaParameterMapFieldSchema.infer

export const GoogleCloudIntegrationsV1alphaParameterMapEntrySchema = type({
  'key?': GoogleCloudIntegrationsV1alphaParameterMapFieldSchema.describe('Key of the map entry.'),
  'value?':
    GoogleCloudIntegrationsV1alphaParameterMapFieldSchema.describe('Value of the map entry.'),
}).describe('Entry is a pair of key and value.')

export type GoogleCloudIntegrationsV1alphaParameterMapEntry =
  typeof GoogleCloudIntegrationsV1alphaParameterMapEntrySchema.infer

export const GoogleCloudIntegrationsV1alphaParameterMapSchema = type({
  'entries?': type(GoogleCloudIntegrationsV1alphaParameterMapEntrySchema)
    .array()
    .describe('A list of parameter map entries.'),
  'keyType?': type(
    "'INTEGRATION_PARAMETER_DATA_TYPE_UNSPECIFIED' | 'STRING_VALUE' | 'INT_VALUE' | 'DOUBLE_VALUE' | 'BOOLEAN_VALUE' | 'STRING_ARRAY' | 'INT_ARRAY' | 'DOUBLE_ARRAY' | 'BOOLEAN_ARRAY' | 'JSON_VALUE' | 'PROTO_VALUE' | 'PROTO_ARRAY'",
  ).describe(
    'Option to specify key type for all entries of the map. If provided then field types for all entries must conform to this.',
  ),
  'valueType?': type(
    "'INTEGRATION_PARAMETER_DATA_TYPE_UNSPECIFIED' | 'STRING_VALUE' | 'INT_VALUE' | 'DOUBLE_VALUE' | 'BOOLEAN_VALUE' | 'STRING_ARRAY' | 'INT_ARRAY' | 'DOUBLE_ARRAY' | 'BOOLEAN_ARRAY' | 'JSON_VALUE' | 'PROTO_VALUE' | 'PROTO_ARRAY'",
  ).describe(
    'Option to specify value type for all entries of the map. If provided then field types for all entries must conform to this.',
  ),
}).describe(
  'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
)

export type GoogleCloudIntegrationsV1alphaParameterMap =
  typeof GoogleCloudIntegrationsV1alphaParameterMapSchema.infer

export const GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema = type({
  'accessToken?': GoogleCloudIntegrationsV1alphaAccessTokenSchema.describe(
    'The access token received from the token endpoint.',
  ),
  'applyReauthPolicy?': type('boolean').describe(
    'Indicates if the user has opted in Google Reauth Policy. If opted in, the refresh token will be valid for 20 hours, after which time users must re-authenticate in order to obtain a new one.',
  ),
  'authCode?': type('string').describe(
    'The Auth Code that is used to initially retrieve the access token.',
  ),
  'authEndpoint?': type('string').describe(
    'The auth url endpoint to send the auth code request to.',
  ),
  'authParams?': GoogleCloudIntegrationsV1alphaParameterMapSchema.describe(
    'The auth parameters sent along with the auth code request.',
  ),
  'clientId?': type('string').describe("The client's id."),
  'clientSecret?': type('string').describe("The client's secret."),
  'requestType?': type(
    "'REQUEST_TYPE_UNSPECIFIED' | 'REQUEST_BODY' | 'QUERY_PARAMETERS' | 'ENCODED_HEADER'",
  ).describe('Represent how to pass parameters to fetch access token'),
  'scope?': type('string').describe('A space-delimited list of requested scope permissions.'),
  'tokenEndpoint?': type('string').describe('The token url endpoint to send the token request to.'),
  'tokenParams?': GoogleCloudIntegrationsV1alphaParameterMapSchema.describe(
    'The token parameters sent along with the token request.',
  ),
}).describe(
  'The OAuth Type where the client sends request with the client id and requested scopes to auth endpoint. User sees a consent screen and auth code is received at specified redirect url afterwards. The auth code is then combined with the client id and secret and sent to the token endpoint in exchange for the access and refresh token. The refresh token can be used to fetch new access tokens.',
)

export type GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCode =
  typeof GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema.infer

export const GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema = type({
  'accessToken?': GoogleCloudIntegrationsV1alphaAccessTokenSchema.describe(
    'Access token fetched from the authorization server.',
  ),
  'clientId?': type('string').describe("The client's ID."),
  'clientSecret?': type('string').describe("The client's secret."),
  'requestType?': type(
    "'REQUEST_TYPE_UNSPECIFIED' | 'REQUEST_BODY' | 'QUERY_PARAMETERS' | 'ENCODED_HEADER'",
  ).describe('Represent how to pass parameters to fetch access token'),
  'scope?': type('string').describe('A space-delimited list of requested scope permissions.'),
  'tokenEndpoint?': type('string').describe(
    'The token endpoint is used by the client to obtain an access token by presenting its authorization grant or refresh token.',
  ),
  'tokenParams?': GoogleCloudIntegrationsV1alphaParameterMapSchema.describe(
    'Token parameters for the auth request.',
  ),
}).describe(
  "For client credentials grant, the client sends a POST request with grant_type as 'client_credentials' to the authorization server. The authorization server will respond with a JSON object containing the access token.",
)

export type GoogleCloudIntegrationsV1alphaOAuth2ClientCredentials =
  typeof GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema.infer

export const GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema = type({
  'accessToken?': GoogleCloudIntegrationsV1alphaAccessTokenSchema.describe(
    'Access token fetched from the authorization server.',
  ),
  'clientId?': type('string').describe("The client's ID."),
  'clientSecret?': type('string').describe("The client's secret."),
  'password?': type('string').describe("The user's password."),
  'requestType?': type(
    "'REQUEST_TYPE_UNSPECIFIED' | 'REQUEST_BODY' | 'QUERY_PARAMETERS' | 'ENCODED_HEADER'",
  ).describe('Represent how to pass parameters to fetch access token'),
  'scope?': type('string').describe('A space-delimited list of requested scope permissions.'),
  'tokenEndpoint?': type('string').describe(
    'The token endpoint is used by the client to obtain an access token by presenting its authorization grant or refresh token.',
  ),
  'tokenParams?': GoogleCloudIntegrationsV1alphaParameterMapSchema.describe(
    'Token parameters for the auth request.',
  ),
  'username?': type('string').describe("The user's username."),
}).describe(
  'For resource owner credentials grant, the client will ask the user for their authorization credentials (ususally a username and password) and send a POST request to the authorization server. The authorization server will respond with a JSON object containing the access token.',
)

export type GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentials =
  typeof GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema.infer

export const GoogleCloudIntegrationsV1alphaOidcTokenSchema = type({
  'audience?': type('string').describe(
    'Audience to be used when generating OIDC token. The audience claim identifies the recipients that the JWT is intended for.',
  ),
  'serviceAccountEmail?': type('string').describe(
    'The service account email to be used as the identity for the token.',
  ),
  'token?': type('string').describe('ID token obtained for the service account'),
  'tokenExpireTime?': type('string').describe(
    'The approximate time until the token retrieved is valid.',
  ),
}).describe('OIDC Token')

export type GoogleCloudIntegrationsV1alphaOidcToken =
  typeof GoogleCloudIntegrationsV1alphaOidcTokenSchema.infer

export const GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema = type({
  'scope?': type('string').describe('A space-delimited list of requested scope permissions.'),
  'serviceAccount?': type('string').describe(
    'Name of the service account that has the permission to make the request.',
  ),
}).describe(
  'Represents the service account which can be used to generate access token for authenticating the service call.',
)

export type GoogleCloudIntegrationsV1alphaServiceAccountCredentials =
  typeof GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema.infer

export const GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema = type({
  'password?': type('string').describe('Password to be used'),
  'username?': type('string').describe('Username to be used'),
}).describe('Username and password pair.')

export type GoogleCloudIntegrationsV1alphaUsernameAndPassword =
  typeof GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema.infer

export const GoogleCloudIntegrationsV1alphaCredentialSchema = type({
  'authToken?': GoogleCloudIntegrationsV1alphaAuthTokenSchema.describe('Auth token credential'),
  'credentialType?': type(
    "'CREDENTIAL_TYPE_UNSPECIFIED' | 'USERNAME_AND_PASSWORD' | 'API_KEY' | 'OAUTH2_AUTHORIZATION_CODE' | 'OAUTH2_IMPLICIT' | 'OAUTH2_CLIENT_CREDENTIALS' | 'OAUTH2_RESOURCE_OWNER_CREDENTIALS' | 'JWT' | 'AUTH_TOKEN' | 'SERVICE_ACCOUNT' | 'CLIENT_CERTIFICATE_ONLY' | 'OIDC_TOKEN'",
  ).describe('Credential type associated with auth config.'),
  'jwt?': GoogleCloudIntegrationsV1alphaJwtSchema.describe('JWT credential'),
  'oauth2AuthorizationCode?': GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema.describe(
    'The api_key and oauth2_implicit are not covered in v1 and will be picked up once v1 is implemented. ApiKey api_key = 3; OAuth2 authorization code credential',
  ),
  'oauth2ClientCredentials?': GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema.describe(
    'OAuth2Implicit oauth2_implicit = 5; OAuth2 client credentials',
  ),
  'oauth2ResourceOwnerCredentials?':
    GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema.describe(
      'OAuth2 resource owner credentials',
    ),
  'oidcToken?': GoogleCloudIntegrationsV1alphaOidcTokenSchema.describe('Google OIDC ID Token'),
  'serviceAccountCredentials?':
    GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema.describe(
      'Service account credential',
    ),
  'usernameAndPassword?': GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema.describe(
    'Username and password credential',
  ),
}).describe('Defines parameters for a single, canonical credential.')

export type GoogleCloudIntegrationsV1alphaCredential =
  typeof GoogleCloudIntegrationsV1alphaCredentialSchema.infer

export const GoogleCloudIntegrationsV1alphaAuthConfigSchema = type({
  'certificateId?': type('string').describe('Certificate id for client certificate'),
  'createTime?': type('string').describe(
    'Output only. The timestamp when the auth config is created.',
  ),
  'creatorEmail?': type('string').describe(
    "The creator's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
  ),
  'credentialType?': type(
    "'CREDENTIAL_TYPE_UNSPECIFIED' | 'USERNAME_AND_PASSWORD' | 'API_KEY' | 'OAUTH2_AUTHORIZATION_CODE' | 'OAUTH2_IMPLICIT' | 'OAUTH2_CLIENT_CREDENTIALS' | 'OAUTH2_RESOURCE_OWNER_CREDENTIALS' | 'JWT' | 'AUTH_TOKEN' | 'SERVICE_ACCOUNT' | 'CLIENT_CERTIFICATE_ONLY' | 'OIDC_TOKEN'",
  ).describe('Credential type of the encrypted credential.'),
  'decryptedCredential?':
    GoogleCloudIntegrationsV1alphaCredentialSchema.describe('Raw auth credentials.'),
  'description?': type('string').describe('A description of the auth config.'),
  'displayName?': type('string').describe('The name of the auth config.'),
  'encryptedCredential?': type('string').describe(
    'Auth credential encrypted by Cloud KMS. Can be decrypted as Credential with proper KMS key.',
  ),
  'expiryNotificationDuration?': type('string[]').describe(
    'User can define the time to receive notification after which the auth config becomes invalid. Support up to 30 days. Support granularity in hours.',
  ),
  'lastModifierEmail?': type('string').describe(
    "The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
  ),
  'name?': type('string').describe(
    'Resource name of the SFDC instance projects/{project}/locations/{location}/authConfigs/{authConfig}.',
  ),
  'overrideValidTime?': type('string').describe(
    'User provided expiry time to override. For the example of Salesforce, username/password credentials can be valid for 6 months depending on the instance settings.',
  ),
  'reason?': type('string').describe('The reason / details of the current status.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'VALID' | 'INVALID' | 'SOFT_DELETED' | 'EXPIRED' | 'UNAUTHORIZED' | 'UNSUPPORTED'",
  ).describe('The status of the auth config.'),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when the auth config is modified.',
  ),
  'validTime?': type('string').describe(
    "The time until the auth config is valid. Empty or max value is considered the auth config won't expire.",
  ),
  'visibility?': type(
    "'AUTH_CONFIG_VISIBILITY_UNSPECIFIED' | 'PRIVATE' | 'CLIENT_VISIBLE'",
  ).describe('The visibility of the auth config.'),
}).describe('The AuthConfig resource use to hold channels and connection config data.')

export type GoogleCloudIntegrationsV1alphaAuthConfig =
  typeof GoogleCloudIntegrationsV1alphaAuthConfigSchema.infer

export const GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema = type({}).describe(
  'Request for cancelling an execution.',
)

export type GoogleCloudIntegrationsV1alphaCancelExecutionRequest =
  typeof GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema = type({
  'isCanceled?': type('boolean').describe('True if cancellation performed successfully'),
}).describe('Response for cancelling an execution.')

export type GoogleCloudIntegrationsV1alphaCancelExecutionResponse =
  typeof GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaClientCertificateSchema = type({
  'encryptedPrivateKey?': type('string').describe(
    'The ssl certificate encoded in PEM format. This string must include the begin header and end footer lines. For example, -----BEGIN CERTIFICATE----- MIICTTCCAbagAwIBAgIJAPT0tSKNxan/MA0GCSqGSIb3DQEBCwUAMCoxFzAVBgNV BAoTDkdvb2dsZSBURVNUSU5HMQ8wDQYDVQQDEwZ0ZXN0Q0EwHhcNMTUwMTAxMDAw MDAwWhcNMjUwMTAxMDAwMDAwWjAuMRcwFQYDVQQKEw5Hb29nbGUgVEVTVElORzET MBEGA1UEAwwKam9lQGJhbmFuYTCBnzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEA vDYFgMgxi5W488d9J7UpCInl0NXmZQpJDEHE4hvkaRlH7pnC71H0DLt0/3zATRP1 JzY2+eqBmbGl4/sgZKYv8UrLnNyQNUTsNx1iZAfPUflf5FwgVsai8BM0pUciq1NB xD429VFcrGZNucvFLh72RuRFIKH8WUpiK/iZNFkWhZ0CAwEAAaN3MHUwDgYDVR0P AQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMB Af8EAjAAMBkGA1UdDgQSBBCVgnFBCWgL/iwCqnGrhTPQMBsGA1UdIwQUMBKAEKey Um2o4k2WiEVA0ldQvNYwDQYJKoZIhvcNAQELBQADgYEAYK986R4E3L1v+Q6esBtW JrUwA9UmJRSQr0N5w3o9XzarU37/bkjOP0Fw0k/A6Vv1n3vlciYfBFaBIam1qRHr 5dMsYf4CZS6w50r7hyzqyrwDoyNxkLnd2PdcHT/sym1QmflsjEs7pejtnohO6N2H wQW6M0H7Zt8claGRla4fKkg= -----END CERTIFICATE-----',
  ),
  'passphrase?': type('string').describe(
    "'passphrase' should be left unset if private key is not encrypted. Note that 'passphrase' is not the password for web server, but an extra layer of security to protected private key.",
  ),
  'sslCertificate?': type('string').describe(
    'The ssl certificate encoded in PEM format. This string must include the begin header and end footer lines. For example, -----BEGIN CERTIFICATE----- MIICTTCCAbagAwIBAgIJAPT0tSKNxan/MA0GCSqGSIb3DQEBCwUAMCoxFzAVBgNV BAoTDkdvb2dsZSBURVNUSU5HMQ8wDQYDVQQDEwZ0ZXN0Q0EwHhcNMTUwMTAxMDAw MDAwWhcNMjUwMTAxMDAwMDAwWjAuMRcwFQYDVQQKEw5Hb29nbGUgVEVTVElORzET MBEGA1UEAwwKam9lQGJhbmFuYTCBnzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEA vDYFgMgxi5W488d9J7UpCInl0NXmZQpJDEHE4hvkaRlH7pnC71H0DLt0/3zATRP1 JzY2+eqBmbGl4/sgZKYv8UrLnNyQNUTsNx1iZAfPUflf5FwgVsai8BM0pUciq1NB xD429VFcrGZNucvFLh72RuRFIKH8WUpiK/iZNFkWhZ0CAwEAAaN3MHUwDgYDVR0P AQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMB Af8EAjAAMBkGA1UdDgQSBBCVgnFBCWgL/iwCqnGrhTPQMBsGA1UdIwQUMBKAEKey Um2o4k2WiEVA0ldQvNYwDQYJKoZIhvcNAQELBQADgYEAYK986R4E3L1v+Q6esBtW JrUwA9UmJRSQr0N5w3o9XzarU37/bkjOP0Fw0k/A6Vv1n3vlciYfBFaBIam1qRHr 5dMsYf4CZS6w50r7hyzqyrwDoyNxkLnd2PdcHT/sym1QmflsjEs7pejtnohO6N2H wQW6M0H7Zt8claGRla4fKkg= -----END CERTIFICATE-----',
  ),
}).describe('Contains client certificate information')

export type GoogleCloudIntegrationsV1alphaClientCertificate =
  typeof GoogleCloudIntegrationsV1alphaClientCertificateSchema.infer

export const GoogleCloudIntegrationsV1alphaCertificateSchema = type({
  'certificateStatus?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'EXPIRED'").describe(
    'Status of the certificate',
  ),
  'credentialId?': type('string').describe(
    'Immutable. Credential id that will be used to register with trawler INTERNAL_ONLY',
  ),
  'description?': type('string').describe('Description of the certificate'),
  'displayName?': type('string').describe('Name of the certificate'),
  'name?': type('string').describe('Output only. Auto generated primary key'),
  'rawCertificate?': GoogleCloudIntegrationsV1alphaClientCertificateSchema.describe(
    'Input only. Raw client certificate which would be registered with trawler',
  ),
  'requestorId?': type('string').describe(
    'Immutable. Requestor ID to be used to register certificate with trawler',
  ),
  'validEndTime?': type('string').describe(
    'Output only. The timestamp after which certificate will expire',
  ),
  'validStartTime?': type('string').describe(
    'Output only. The timestamp after which certificate will be valid',
  ),
}).describe('The certificate definition')

export type GoogleCloudIntegrationsV1alphaCertificate =
  typeof GoogleCloudIntegrationsV1alphaCertificateSchema.infer

export const GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema = type({
  'key?': type('string').describe(
    'Required. A Cloud KMS key is a named object containing one or more key versions, along with metadata for the key. A key exists on exactly one key ring tied to a specific location.',
  ),
  'keyVersion?': type('string').describe(
    "Optional. Each version of a key contains key material used for encryption or signing. A key's version is represented by an integer, starting at 1. To decrypt data or verify a signature, you must use the same key version that was used to encrypt or sign the data.",
  ),
  'kmsLocation?': type('string').describe(
    'Required. Location name of the key ring, e.g. "us-west1".',
  ),
  'kmsProjectId?': type('string').describe(
    "Optional. The gcp project id of the project where the kms key stored. If empty, the kms key is stored at the same project as customer's project and ecrypted with CMEK, otherwise, the kms key is stored in the tenant project and encrypted with GMEK",
  ),
  'kmsRing?': type('string').describe(
    "Required. A key ring organizes keys in a specific Google Cloud location and allows you to manage access control on groups of keys. A key ring's name does not need to be unique across a Google Cloud project, but must be unique within a given location.",
  ),
}).describe("Configuration information for Client's Cloud KMS information")

export type GoogleCloudIntegrationsV1alphaCloudKmsConfig =
  typeof GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.infer

export const GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema = type({
  'bucket?': type('string').describe('Cloud bucket name for the project.'),
  'enableCloudLogging?': type('boolean').describe(
    'This field determines whether the logs should be sent to cloud logging api',
  ),
}).describe('Config info for Cloud Logging')

export type GoogleCloudIntegrationsV1alphaCloudLoggingConfig =
  typeof GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema.infer

export const GoogleCloudIntegrationsV1alphaClientConfigSchema = type({
  'billingType?': type(
    "'BILLING_TYPE_UNSPECIFIED' | 'BILLING_TYPE_APIGEE_TRIALS' | 'BILLING_TYPE_APIGEE_SUBSCRIPTION' | 'BILLING_TYPE_PAYG'",
  ).describe('Indicates the billing type of the client'),
  'clientState?': type(
    "'CLIENT_STATE_UNSPECIFIED' | 'CLIENT_STATE_ACTIVE' | 'CLIENT_STATE_DISABLED'",
  ).describe('Indicates the activity state the client'),
  'cloudKmsConfig?': GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.describe(
    'Cloud KMS config for Auth Module to encrypt/decrypt credentials.',
  ),
  'cloudLoggingConfig?': GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema.describe(
    'Determines the cloud logging configuration for the project',
  ),
  'createTime?': type('string').describe('The timestamp when the client was first created.'),
  'description?': type('string').describe('Description of what the client is used for'),
  'id?': type('string').describe('Globally unique ID (project_id + region)'),
  'p4ServiceAccount?': type('string').describe('The P4SA account associated with this client'),
  'projectId?': type('string').describe('The GCP project id of the client associated with'),
  'region?': type('string').describe('The region the client is linked to.'),
}).describe('The configuration information for the Client')

export type GoogleCloudIntegrationsV1alphaClientConfig =
  typeof GoogleCloudIntegrationsV1alphaClientConfigSchema.infer

export const GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema = type({
  'cronTab?': type('string').describe('Required. The cron tab of cloud scheduler trigger.'),
  'errorMessage?': type('string').describe(
    'Optional. When the job was deleted from Pantheon UI, error_message will be populated when Get/List integrations',
  ),
  'location?': type('string').describe(
    'Required. The location where associated cloud scheduler job will be created',
  ),
  'serviceAccountEmail?': type('string').describe(
    'Required. Service account used by Cloud Scheduler to trigger the integration at scheduled time',
  ),
}).describe('Cloud Scheduler Trigger configuration')

export type GoogleCloudIntegrationsV1alphaCloudSchedulerConfig =
  typeof GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema.infer

export const GoogleCloudIntegrationsV1alphaConnectionSchemaMetadataSchema = type({
  'actions?': type('string[]').describe('List of actions.'),
  'entities?': type('string[]').describe('List of entity names.'),
}).describe('Metadata of runtime connection schema.')

export type GoogleCloudIntegrationsV1alphaConnectionSchemaMetadata =
  typeof GoogleCloudIntegrationsV1alphaConnectionSchemaMetadataSchema.infer

export const GoogleCloudIntegrationsV1alphaCoordinateSchema = type({
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. X axis of the coordinate',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Y axis of the coordinate',
  ),
}).describe('Configuration detail of coordinate, it used for UI')

export type GoogleCloudIntegrationsV1alphaCoordinate =
  typeof GoogleCloudIntegrationsV1alphaCoordinateSchema.infer

export const GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema = type({
  'appsScriptProject?': type('string').describe(
    'The name of the Apps Script project to be created.',
  ),
  'authConfigId?': type('string').describe(
    'The auth config id necessary to fetch the necessary credentials to create the project for external clients',
  ),
}).describe('Request for CreateAppsScriptProject rpc call.')

export type GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequest =
  typeof GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema = type({
  'projectId?': type('string').describe('The created AppsScriptProject ID.'),
}).describe('Response for CreateAppsScriptProject rpc call.')

export type GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponse =
  typeof GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema = type({
  'functionName?': type('string').describe('The function name of CF to be created'),
  'functionRegion?': type('string').describe('The function region of CF to be created'),
  'projectId?': type('string').describe(
    'Indicates the id of the GCP project that the function will be created in.',
  ),
}).describe('Request for Creating Cloud Function rpc call.')

export type GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequest =
  typeof GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema = type({
  'triggerUrl?': type('string').describe('The trigger url that will be returned'),
}).describe('Response for Creating Cloud Function rpc call.')

export type GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponse =
  typeof GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema = type({}).describe(
  'Request for the Deprovision rpc',
)

export type GoogleCloudIntegrationsV1alphaDeprovisionClientRequest =
  typeof GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaDownloadExecutionResponseSchema = type({
  'content?': type('string').describe('The content of downloaded execution.'),
}).describe('Response for downloading an execution.')

export type GoogleCloudIntegrationsV1alphaDownloadExecutionResponse =
  typeof GoogleCloudIntegrationsV1alphaDownloadExecutionResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema = type({
  'content?': type('string').describe('String representation of the integration version.'),
}).describe('Response for DownloadIntegrationVersion.')

export type GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponse =
  typeof GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema = type({
  'regions?': type('string[]').describe('All regions where Connector Platform is provisioned.'),
}).describe('Response containing all provisioned regions for Connector Platform.')

export type GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponse =
  typeof GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaNextTaskSchema = type({
  'condition?': type('string').describe(
    'Standard filter expression for this task to become an eligible next task.',
  ),
  'description?': type('string').describe(
    'User-provided description intended to give additional business context about the task.',
  ),
  'displayName?': type('string').describe(
    'User-provided label that is attached to this edge in the UI.',
  ),
  'taskConfigId?': type('string').describe('ID of the next task.'),
  'taskId?': type('string').describe('Task number of the next task.'),
}).describe(
  'The task that is next in line to be executed, if the condition specified evaluated to true.',
)

export type GoogleCloudIntegrationsV1alphaNextTask =
  typeof GoogleCloudIntegrationsV1alphaNextTaskSchema.infer

export const GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema = type({
  'description?': type('string').describe(
    'Optional. User-provided description intended to give more business context about the error catcher config.',
  ),
  'errorCatcherId?': type('string').describe(
    'Required. An error catcher id is string representation for the error catcher config. Within a workflow, error_catcher_id uniquely identifies an error catcher config among all error catcher configs for the workflow',
  ),
  'errorCatcherNumber?': type('string').describe(
    'Required. A number to uniquely identify each error catcher config within the workflow on UI.',
  ),
  'label?': type('string').describe(
    'Optional. The user created label for a particular error catcher. Optional.',
  ),
  'position?': GoogleCloudIntegrationsV1alphaCoordinateSchema.describe(
    'Optional. Informs the front-end application where to draw this error catcher config on the UI.',
  ),
  'startErrorTasks?': type(GoogleCloudIntegrationsV1alphaNextTaskSchema)
    .array()
    .describe('Required. The set of start tasks that are to be executed for the error catch flow'),
}).describe('Configuration detail of a error catch task')

export type GoogleCloudIntegrationsV1alphaErrorCatcherConfig =
  typeof GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema.infer

export const GoogleCloudIntegrationsV1alphaEventParameterSchema = type({
  'key?': type('string').describe(
    'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
  ),
  'value?': GoogleCloudIntegrationsV1alphaValueTypeSchema.describe(
    'Values for the defined keys. Each value can either be string, int, double or any proto message.',
  ),
}).describe(
  'This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus.',
)

export type GoogleCloudIntegrationsV1alphaEventParameter =
  typeof GoogleCloudIntegrationsV1alphaEventParameterSchema.infer

export const GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema = type({
  'doNotPropagateError?': type('boolean').describe(
    'Optional. Flag to determine how to should propagate errors. If this flag is set to be true, it will not throw an exception. Instead, it will return a {@link ExecuteIntegrationsResponse} with an execution id and error messages as PostWithTriggerIdExecutionException in {@link EventParameters}. The flag is set to be false by default.',
  ),
  'executionId?': type('string').describe(
    'Optional. The id of the ON_HOLD execution to be resumed.',
  ),
  'inputParameters?': type({ '[string]': GoogleCloudIntegrationsV1alphaValueTypeSchema }).describe(
    'Optional. Input parameters used by integration execution.',
  ),
  'parameterEntries?': type(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
    .array()
    .describe(
      'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
    ),
  'parameters?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.describe(
    'Optional. Passed in as parameters to each integration execution. Redacted',
  ),
  'requestId?': type('string').describe(
    'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
  ),
  'triggerId?': type('string').describe(
    'Required. Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id). The trigger_id is in the format of `api_trigger/TRIGGER_NAME`.',
  ),
}).describe('The request for executing an integration.')

export type GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequest =
  typeof GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema = type({
  'eventParameters?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.describe(
    'Details for the integration that were executed.',
  ),
  'executionFailed?': type('boolean').describe(
    'Is true if any execution in the integration failed. False otherwise.',
  ),
  'executionId?': type('string').describe(
    'The id of the execution corresponding to this run of integration.',
  ),
  'outputParameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'OUTPUT parameters in format of Map. Where Key is the name of the parameter. Note: Name of the system generated parameters are wrapped by backtick(`) to distinguish them from the user defined parameters.',
  ),
  'parameterEntries?': type(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
    .array()
    .describe(
      'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
    ),
}).describe('The response for executing an integration.')

export type GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponse =
  typeof GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema = type({
  'executionAttempt?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('the execution attempt number this snapshot belongs to.'),
  'task?': type('string').describe('the task name associated with this snapshot.'),
  'taskAttempt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'the task attempt number this snapshot belongs to.',
  ),
  'taskLabel?': type('string').describe(
    'the task label associated with this snapshot. Could be empty.',
  ),
  'taskNumber?': type('string').describe('The task number associated with this snapshot.'),
}).describe('Metadata of the execution snapshot.')

export type GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadata =
  typeof GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema.infer

export const GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema = type({
  'taskAttemptStats?': type(GoogleCloudIntegrationsV1alphaAttemptStatsSchema)
    .array()
    .describe('Status for the current task execution attempt.'),
  'taskExecutionState?': type(
    "'TASK_EXECUTION_STATE_UNSPECIFIED' | 'PENDING_EXECUTION' | 'IN_PROCESS' | 'SUCCEED' | 'FAILED' | 'FATAL' | 'RETRY_ON_HOLD' | 'SKIPPED' | 'CANCELLED' | 'PENDING_ROLLBACK' | 'ROLLBACK_IN_PROCESS' | 'ROLLEDBACK' | 'SUSPENDED'",
  ).describe('The execution state of this task.'),
  'taskNumber?': type('string').describe('Pointer to the task config it used for execution.'),
}).describe('Contains the details of the execution of this task.')

export type GoogleCloudIntegrationsV1alphaTaskExecutionDetails =
  typeof GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema.infer

export const GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema = type({
  'checkpointTaskNumber?': type('string').describe(
    'Indicates "after which checkpoint task\'s execution" this snapshot is taken.',
  ),
  'executionSnapshotMetadata?':
    GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema.describe(
      'Metadata of the execution snapshot.',
    ),
  'params?': type({ '[string]': GoogleCloudIntegrationsV1alphaValueTypeSchema }).describe(
    'Parameters used during the execution.',
  ),
  'taskExecutionDetails?': type(GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema)
    .array()
    .describe('All of the task execution details at the given point of time.'),
}).describe('Contains the snapshot of the execution for a given checkpoint.')

export type GoogleCloudIntegrationsV1alphaExecutionSnapshot =
  typeof GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema.infer

export const GoogleCloudIntegrationsV1alphaExecutionDetailsSchema = type({
  'attemptStats?': type(GoogleCloudIntegrationsV1alphaAttemptStatsSchema)
    .array()
    .describe('List of Start and end time of the execution attempts.'),
  'executionSnapshots?': type(GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema)
    .array()
    .describe('List of snapshots taken during the execution.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'PROCESSING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED' | 'RETRY_ON_HOLD' | 'SUSPENDED'",
  ).describe('Status of the execution.'),
}).describe(
  'Contains the details of the execution info: this includes the tasks execution details plus the event execution statistics.',
)

export type GoogleCloudIntegrationsV1alphaExecutionDetails =
  typeof GoogleCloudIntegrationsV1alphaExecutionDetailsSchema.infer

export const GoogleCloudIntegrationsV1alphaExecutionSchema = scope({
  EnterpriseCrmEventbusProtoEventExecutionDetailsSchema:
    EnterpriseCrmEventbusProtoEventExecutionDetailsSchema,
  GoogleCloudIntegrationsV1alphaExecutionDetailsSchema:
    GoogleCloudIntegrationsV1alphaExecutionDetailsSchema,
  GoogleCloudIntegrationsV1alphaValueTypeSchema: GoogleCloudIntegrationsV1alphaValueTypeSchema,
  EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema:
    EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema,
  GoogleCloudIntegrationsV1alphaExecutionSchema: [
    {
      'createTime?': ['string', '@', 'Output only. Created time of the execution.'],
      'directSubExecutions?': [
        'GoogleCloudIntegrationsV1alphaExecutionSchema[]',
        '@',
        'Direct sub executions of the following Execution.',
      ],
      'eventExecutionDetails?': [
        'EnterpriseCrmEventbusProtoEventExecutionDetailsSchema',
        '@',
        'The execution info about this event.',
      ],
      'executionDetails?': [
        'GoogleCloudIntegrationsV1alphaExecutionDetailsSchema',
        '@',
        'Detailed info of this execution.',
      ],
      'executionMethod?': [
        "'EXECUTION_METHOD_UNSPECIFIED' | 'POST' | 'POST_TO_QUEUE' | 'SCHEDULE'",
        '@',
        'The ways user posts this event.',
      ],
      'name?': ['string', '@', 'Auto-generated primary key.'],
      'requestParameters?': [
        { '[string]': 'GoogleCloudIntegrationsV1alphaValueTypeSchema' },
        '@',
        'Event parameters come in as part of the request.',
      ],
      'requestParams?': [
        'EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema[]',
        '@',
        'Event parameters come in as part of the request.',
      ],
      'responseParameters?': [
        { '[string]': 'GoogleCloudIntegrationsV1alphaValueTypeSchema' },
        '@',
        'Event parameters returned as part of the response.',
      ],
      'responseParams?': [
        'EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema[]',
        '@',
        'Event parameters come out as part of the response.',
      ],
      'triggerId?': [
        'string',
        '@',
        'The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
      ],
      'updateTime?': ['string', '@', 'Output only. Last modified time of the execution.'],
    },
    '@',
    'The Execution resource contains detailed information of an individual integration execution.',
  ],
}).export().GoogleCloudIntegrationsV1alphaExecutionSchema

export type GoogleCloudIntegrationsV1alphaExecution =
  typeof GoogleCloudIntegrationsV1alphaExecutionSchema.infer

export const GoogleCloudIntegrationsV1alphaFailurePolicySchema = type({
  'intervalTime?': type('string').describe(
    'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_INTEGRATION_WITH_BACKOFF. Defines the initial interval in seconds for backoff.',
  ),
  'maxRetries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_INTEGRATION_WITH_BACKOFF. Defines the number of times the task will be retried if failed.',
  ),
  'retryStrategy?': type(
    "'RETRY_STRATEGY_UNSPECIFIED' | 'IGNORE' | 'NONE' | 'FATAL' | 'FIXED_INTERVAL' | 'LINEAR_BACKOFF' | 'EXPONENTIAL_BACKOFF' | 'RESTART_INTEGRATION_WITH_BACKOFF'",
  ).describe('Defines what happens to the task upon failure.'),
}).describe(
  'Policy that defines the task retry logic and failure type. If no FailurePolicy is defined for a task, all its dependent tasks will not be executed (i.e, a `retry_strategy` of NONE will be applied).',
)

export type GoogleCloudIntegrationsV1alphaFailurePolicy =
  typeof GoogleCloudIntegrationsV1alphaFailurePolicySchema.infer

export const GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema = type({
  'message?': type('string').describe(
    'The message that notifies the user if the request succeeded or not.',
  ),
}).describe('Returns success or error message')

export type GoogleCloudIntegrationsV1alphaGenerateTokenResponse =
  typeof GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaProjectPropertiesSchema = type({
  'ipEnablementState?': type(
    "'IP_ENABLEMENT_STATE_UNSPECIFIED' | 'IP_ENABLEMENT_STATE_STANDALONE' | 'IP_ENABLEMENT_STATE_APIGEE' | 'IP_ENABLEMENT_STATE_APIGEE_ENTITLED'",
  ).describe('An enum value of what the enablement state is for the given project'),
  'provisionedRegions?': type('string[]').describe(
    'A list of provisioned regions on the current project',
  ),
}).describe('Metadata information for the given project')

export type GoogleCloudIntegrationsV1alphaProjectProperties =
  typeof GoogleCloudIntegrationsV1alphaProjectPropertiesSchema.infer

export const GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema = type({
  'properties?': GoogleCloudIntegrationsV1alphaProjectPropertiesSchema.describe(
    'Required. Required: The client configuration that was requested',
  ),
}).describe('Response for the GetClientMetadata rpc')

export type GoogleCloudIntegrationsV1alphaGetClientMetadataResponse =
  typeof GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaGetClientResponseSchema = type({
  'client?': GoogleCloudIntegrationsV1alphaClientConfigSchema.describe(
    'Required. Required: The client configuration that was requested',
  ),
}).describe('Response for the GetClient rpc')

export type GoogleCloudIntegrationsV1alphaGetClientResponse =
  typeof GoogleCloudIntegrationsV1alphaGetClientResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaIntegrationSchema = type({
  'active?': type('boolean').describe('Required. If any integration version is published.'),
  'description?': type('string').describe('Optional.'),
  'name?': type('string').describe('Required. The resource name of the integration.'),
  'updateTime?': type('string').describe('Output only. Auto-generated.'),
}).describe('The integration definition.')

export type GoogleCloudIntegrationsV1alphaIntegration =
  typeof GoogleCloudIntegrationsV1alphaIntegrationSchema.infer

export const GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema = type({
  'absolute?': type('string').describe('Absolute value threshold.'),
  'percentage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Percentage threshold.',
  ),
}).describe(
  'The threshold value of the metric, above or below which the alert should be triggered. See EventAlertConfig or TaskAlertConfig for the different alert metric types in each case. For the *RATE metrics, one or both of these fields may be set. Zero is the default value and can be left at that. For *PERCENTILE_DURATION metrics, one or both of these fields may be set, and also, the duration threshold value should be specified in the threshold_duration_ms member below. For *AVERAGE_DURATION metrics, these fields should not be set at all. A different member, threshold_duration_ms, must be set in the EventAlertConfig or the TaskAlertConfig.',
)

export type GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValue =
  typeof GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema.infer

export const GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema = type({
  'aggregationPeriod?': type('string').describe(
    'The period over which the metric value should be aggregated and evaluated. Format is , where integer should be a positive integer and unit should be one of (s,m,h,d,w) meaning (second, minute, hour, day, week). For an EXPECTED_MIN threshold, this aggregation_period must be lesser than 24 hours.',
  ),
  'alertThreshold?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
  ),
  'disableAlert?': type('boolean').describe(
    'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this integration alert.',
  ),
  'displayName?': type('string').describe(
    'Name of the alert. This will be displayed in the alert subject. If set, this name should be unique within the scope of the integration.',
  ),
  'durationThreshold?': type('string').describe(
    'Should be specified only for *AVERAGE_DURATION and *PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
  ),
  'metricType?': type(
    "'METRIC_TYPE_UNSPECIFIED' | 'EVENT_ERROR_RATE' | 'EVENT_WARNING_RATE' | 'TASK_ERROR_RATE' | 'TASK_WARNING_RATE' | 'TASK_RATE' | 'EVENT_RATE' | 'EVENT_AVERAGE_DURATION' | 'EVENT_PERCENTILE_DURATION' | 'TASK_AVERAGE_DURATION' | 'TASK_PERCENTILE_DURATION'",
  ).describe('The type of metric.'),
  'onlyFinalAttempt?': type('boolean').describe(
    'For either events or tasks, depending on the type of alert, count only final attempts, not retries.',
  ),
  'thresholdType?': type("'THRESHOLD_TYPE_UNSPECIFIED' | 'EXPECTED_MIN' | 'EXPECTED_MAX'").describe(
    'The threshold type, whether lower(expected_min) or upper(expected_max), for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
  ),
  'thresholdValue?':
    GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema.describe(
      'The metric value, above or below which the alert should be triggered.',
    ),
}).describe(
  'Message to be used to configure custom alerting in the {@code EventConfig} protos for an event.',
)

export type GoogleCloudIntegrationsV1alphaIntegrationAlertConfig =
  typeof GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema.infer

export const GoogleCloudIntegrationsV1alphaIntegrationParameterSchema = type({
  'dataType?': type(
    "'INTEGRATION_PARAMETER_DATA_TYPE_UNSPECIFIED' | 'STRING_VALUE' | 'INT_VALUE' | 'DOUBLE_VALUE' | 'BOOLEAN_VALUE' | 'STRING_ARRAY' | 'INT_ARRAY' | 'DOUBLE_ARRAY' | 'BOOLEAN_ARRAY' | 'JSON_VALUE' | 'PROTO_VALUE' | 'PROTO_ARRAY'",
  ).describe('Type of the parameter.'),
  'defaultValue?': GoogleCloudIntegrationsV1alphaValueTypeSchema.describe(
    'Default values for the defined keys. Each value can either be string, int, double or any proto message or a serialized object.',
  ),
  'displayName?': type('string').describe(
    'The name (without prefix) to be displayed in the UI for this parameter. E.g. if the key is "foo.bar.myName", then the name would be "myName".',
  ),
  'inputOutputType?': type("'IN_OUT_TYPE_UNSPECIFIED' | 'IN' | 'OUT' | 'IN_OUT'").describe(
    'Specifies the input/output type for the parameter.',
  ),
  'isTransient?': type('boolean').describe('Whether this parameter is a transient parameter.'),
  'jsonSchema?': type('string').describe(
    'This schema will be used to validate runtime JSON-typed values of this parameter.',
  ),
  'key?': type('string').describe(
    'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
  ),
  'producer?': type('string').describe(
    'The identifier of the node (TaskConfig/TriggerConfig) this parameter was produced by, if it is a transient param or a copy of an input param.',
  ),
  'searchable?': type('boolean').describe('Searchable in the execution log or not.'),
}).describe(
  'Integration Parameter is defined in the integration config and are used to provide information about data types of the expected parameters and provide any default values if needed. They can also be used to add custom attributes. These are static in nature and should not be used for dynamic event definition.',
)

export type GoogleCloudIntegrationsV1alphaIntegrationParameter =
  typeof GoogleCloudIntegrationsV1alphaIntegrationParameterSchema.infer

export const GoogleCloudIntegrationsV1alphaSuccessPolicySchema = type({
  'finalState?': type("'FINAL_STATE_UNSPECIFIED' | 'SUCCEEDED' | 'SUSPENDED'").describe(
    'State to which the execution snapshot status will be set if the task succeeds.',
  ),
}).describe('Policy that dictates the behavior for the task after it completes successfully.')

export type GoogleCloudIntegrationsV1alphaSuccessPolicy =
  typeof GoogleCloudIntegrationsV1alphaSuccessPolicySchema.infer

export const GoogleCloudIntegrationsV1alphaTaskConfigSchema = type({
  'description?': type('string').describe(
    'Optional. User-provided description intended to give additional business context about the task.',
  ),
  'displayName?': type('string').describe(
    'Optional. User-provided label that is attached to this TaskConfig in the UI.',
  ),
  'errorCatcherId?': type('string').describe(
    'Optional. Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
  ),
  'externalTaskType?': type(
    "'EXTERNAL_TASK_TYPE_UNSPECIFIED' | 'NORMAL_TASK' | 'ERROR_TASK'",
  ).describe('Optional. External task type of the task'),
  'failurePolicy?': GoogleCloudIntegrationsV1alphaFailurePolicySchema.describe(
    'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for asynchronous calls to Eventbus alone (Post To Queue, Schedule etc.).',
  ),
  'jsonValidationOption?': type(
    "'JSON_VALIDATION_OPTION_UNSPECIFIED' | 'SKIP' | 'PRE_EXECUTION' | 'POST_EXECUTION' | 'PRE_POST_EXECUTION'",
  ).describe('Optional. If set, overrides the option configured in the Task implementation class.'),
  'nextTasks?': type(GoogleCloudIntegrationsV1alphaNextTaskSchema)
    .array()
    .describe(
      'Optional. The set of tasks that are next in line to be executed as per the execution graph defined for the parent event, specified by `event_config_id`. Each of these next tasks are executed only if the condition associated with them evaluates to true.',
    ),
  'nextTasksExecutionPolicy?': type(
    "'NEXT_TASKS_EXECUTION_POLICY_UNSPECIFIED' | 'RUN_ALL_MATCH' | 'RUN_FIRST_MATCH'",
  ).describe(
    'Optional. The policy dictating the execution of the next set of tasks for the current task.',
  ),
  'parameters?': type({ '[string]': GoogleCloudIntegrationsV1alphaEventParameterSchema }).describe(
    'Optional. The customized parameters the user can pass to this task.',
  ),
  'position?': GoogleCloudIntegrationsV1alphaCoordinateSchema.describe(
    'Optional. Informs the front-end application where to draw this error catcher config on the UI.',
  ),
  'successPolicy?': GoogleCloudIntegrationsV1alphaSuccessPolicySchema.describe(
    'Optional. Determines what action to take upon successful task completion.',
  ),
  'synchronousCallFailurePolicy?': GoogleCloudIntegrationsV1alphaFailurePolicySchema.describe(
    'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for synchronous calls to Eventbus alone (Post).',
  ),
  'task?': type('string').describe('Optional. The name for the task.'),
  'taskExecutionStrategy?': type(
    "'TASK_EXECUTION_STRATEGY_UNSPECIFIED' | 'WHEN_ALL_SUCCEED' | 'WHEN_ANY_SUCCEED' | 'WHEN_ALL_TASKS_AND_CONDITIONS_SUCCEED'",
  ).describe('Optional. The policy dictating the execution strategy of this task.'),
  'taskId?': type('string').describe(
    'Required. The identifier of this task within its parent event config, specified by the client. This should be unique among all the tasks belong to the same event config. We use this field as the identifier to find next tasks (via field `next_tasks.task_id`).',
  ),
  'taskTemplate?': type('string').describe(
    'Optional. Used to define task-template name if task is of type task-template',
  ),
}).describe(
  'The task configuration details. This is not the implementation of Task. There might be multiple TaskConfigs for the same Task.',
)

export type GoogleCloudIntegrationsV1alphaTaskConfig =
  typeof GoogleCloudIntegrationsV1alphaTaskConfigSchema.infer

export const GoogleCloudIntegrationsV1alphaTriggerConfigSchema = type({
  'alertConfig?': type(GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema)
    .array()
    .describe(
      'Optional. An alert threshold configuration for the [trigger + client + integration] tuple. If these values are not specified in the trigger config, default values will be populated by the system. Note that there must be exactly one alert threshold configured per [client + trigger + integration] when published.',
    ),
  'cloudSchedulerConfig?': GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema.describe(
    'Optional. Cloud Scheduler Trigger related metadata',
  ),
  'description?': type('string').describe(
    'Optional. User-provided description intended to give additional business context about the task.',
  ),
  'errorCatcherId?': type('string').describe(
    'Optional. Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
  ),
  'label?': type('string').describe('Optional. The user created label for a particular trigger.'),
  'nextTasksExecutionPolicy?': type(
    "'NEXT_TASKS_EXECUTION_POLICY_UNSPECIFIED' | 'RUN_ALL_MATCH' | 'RUN_FIRST_MATCH'",
  ).describe('Optional. Dictates how next tasks will be executed.'),
  'position?': GoogleCloudIntegrationsV1alphaCoordinateSchema.describe(
    'Optional. Informs the front-end application where to draw this error catcher config on the UI.',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. Configurable properties of the trigger, not to be confused with integration parameters. E.g. "name" is a property for API triggers and "subscription" is a property for Pub/sub triggers.',
  ),
  'startTasks?': type(GoogleCloudIntegrationsV1alphaNextTaskSchema)
    .array()
    .describe(
      'Optional. Set of tasks numbers from where the integration execution is started by this trigger. If this is empty, then integration is executed with default start tasks. In the list of start tasks, none of two tasks can have direct ancestor-descendant relationships (i.e. in a same integration execution graph).',
    ),
  'triggerId?': type('string').describe('Optional. The backend trigger ID.'),
  'triggerNumber?': type('string').describe(
    'Required. A number to uniquely identify each trigger config within the integration on UI.',
  ),
  'triggerType?': type(
    "'TRIGGER_TYPE_UNSPECIFIED' | 'CRON' | 'API' | 'SFDC_CHANNEL' | 'CLOUD_PUBSUB_EXTERNAL' | 'SFDC_CDC_CHANNEL' | 'CLOUD_SCHEDULER'",
  ).describe('Optional. Type of trigger'),
}).describe('Configuration detail of a trigger.')

export type GoogleCloudIntegrationsV1alphaTriggerConfig =
  typeof GoogleCloudIntegrationsV1alphaTriggerConfigSchema.infer

export const GoogleCloudIntegrationsV1alphaIntegrationVersionSchema = type({
  'createTime?': type('string').describe('Output only. Auto-generated.'),
  'databasePersistencePolicy?': type(
    "'DATABASE_PERSISTENCE_POLICY_UNSPECIFIED' | 'DATABASE_PERSISTENCE_DISABLED'",
  ).describe(
    'Optional. Flag to disable database persistence for execution data, including event execution info, execution export info, execution metadata index and execution param index.',
  ),
  'description?': type('string').describe('Optional. The integration description.'),
  'errorCatcherConfigs?': type(GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema)
    .array()
    .describe("Optional. Error Catch Task configuration for the integration. It's optional."),
  'integrationParameters?': type(GoogleCloudIntegrationsV1alphaIntegrationParameterSchema)
    .array()
    .describe(
      'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
    ),
  'integrationParametersInternal?':
    EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema.describe(
      'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
    ),
  'lastModifierEmail?': type('string').describe(
    "Optional. The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
  ),
  'lockHolder?': type('string').describe(
    "Optional. The edit lock holder's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
  ),
  'name?': type('string').describe('Output only. Auto-generated primary key.'),
  'origin?': type(
    "'UNSPECIFIED' | 'UI' | 'PIPER_V2' | 'PIPER_V3' | 'APPLICATION_IP_PROVISIONING'",
  ).describe('Optional. The origin that indicates where this integration is coming from.'),
  'parentTemplateId?': type('string').describe(
    'Optional. The id of the template which was used to create this integration_version.',
  ),
  'runAsServiceAccount?': type('string').describe(
    'Optional. The run-as service account email, if set and auth config is not configured, that will be used to generate auth token to be used in Connector task, Rest caller task and Cloud function task.',
  ),
  'snapshotNumber?': type('string').describe(
    'Optional. An increasing sequence that is set when a new snapshot is created. The last created snapshot can be identified by [workflow_name, org_id latest(snapshot_number)]. However, last created snapshot need not be same as the HEAD. So users should always use "HEAD" tag to identify the head.',
  ),
  'state?': type(
    "'INTEGRATION_STATE_UNSPECIFIED' | 'DRAFT' | 'ACTIVE' | 'ARCHIVED' | 'SNAPSHOT'",
  ).describe('Output only. User should not set it as an input.'),
  'status?': type("'UNKNOWN' | 'DRAFT' | 'ACTIVE' | 'ARCHIVED' | 'SNAPSHOT'").describe(
    'Output only. Generated by eventbus. User should not set it as an input.',
  ),
  'taskConfigs?': type(GoogleCloudIntegrationsV1alphaTaskConfigSchema)
    .array()
    .describe(
      "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
    ),
  'taskConfigsInternal?': type(EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema)
    .array()
    .describe(
      "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
    ),
  'teardown?': EnterpriseCrmEventbusProtoTeardownSchema.describe(
    'Optional. Contains a graph of tasks that will be executed before putting the event in a terminal state (SUCCEEDED/FAILED/FATAL), regardless of success or failure, similar to "finally" in code.',
  ),
  'triggerConfigs?': type(GoogleCloudIntegrationsV1alphaTriggerConfigSchema)
    .array()
    .describe('Optional. Trigger configurations.'),
  'triggerConfigsInternal?': type(EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema)
    .array()
    .describe('Optional. Trigger configurations.'),
  'updateTime?': type('string').describe('Output only. Auto-generated.'),
  'userLabel?': type('string').describe(
    'Optional. A user-defined label that annotates an integration version. Typically, this is only set when the integration version is created.',
  ),
}).describe('The integration version definition.')

export type GoogleCloudIntegrationsV1alphaIntegrationVersion =
  typeof GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.infer

export const GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema = type({
  'suspensionResult?': type('string').describe(
    'User passed in suspension result and will be used to control workflow execution branching behavior by setting up corresponnding edge condition with suspension result. For example, if you want to lift the suspension, you can pass "Approved", or if you want to reject the suspension and terminate workfloe execution, you can pass "Rejected" and terminate the workflow execution with configuring the edge condition.',
  ),
}).describe('Request for lift Suspension')

export type GoogleCloudIntegrationsV1alphaLiftSuspensionRequest =
  typeof GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema = type({
  'eventExecutionInfoId?': type('string').describe('Execution Id that will be returned'),
}).describe('Response of lift Suspense')

export type GoogleCloudIntegrationsV1alphaLiftSuspensionResponse =
  typeof GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema = type({
  'scriptId?': type('string').describe('The id of the Apps Script project to be linked.'),
}).describe('Request for LinkAppsScriptProject rpc call.')

export type GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequest =
  typeof GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema = type({
  'scriptId?': type('string').describe('The id of the linked Apps Script project.'),
}).describe('Response for LinkAppsScriptProject rpc call.')

export type GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponse =
  typeof GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema = type({
  'authConfigs?': type(GoogleCloudIntegrationsV1alphaAuthConfigSchema)
    .array()
    .describe('The list of AuthConfigs retrieved.'),
  'nextPageToken?': type('string').describe('The token used to retrieve the next page of results.'),
}).describe('Response to list AuthConfigs.')

export type GoogleCloudIntegrationsV1alphaListAuthConfigsResponse =
  typeof GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema = type({
  'certificates?': type(GoogleCloudIntegrationsV1alphaCertificateSchema)
    .array()
    .describe('The list of Certificates retrieved.'),
  'nextPageToken?': type('string').describe('The token used to retrieve the next page of results.'),
}).describe('Response to list Certificates.')

export type GoogleCloudIntegrationsV1alphaListCertificatesResponse =
  typeof GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema = type({
  'connections?': type(GoogleCloudConnectorsV1ConnectionSchema).array().describe('Connections.'),
  'nextPageToken?': type('string').describe('Next page token.'),
}).describe('Response containing Connections listed by region.')

export type GoogleCloudIntegrationsV1alphaListConnectionsResponse =
  typeof GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema = type({
  'executionInfos?': type(EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema)
    .array()
    .describe('Required. The detailed information of requested executions.'),
  'executions?': type(GoogleCloudIntegrationsV1alphaExecutionSchema)
    .array()
    .describe('The detailed information of requested executions'),
  'nextPageToken?': type('string').describe('The token used to retrieve the next page results.'),
}).describe('Response for listing the integration execution data.')

export type GoogleCloudIntegrationsV1alphaListExecutionsResponse =
  typeof GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema = type({
  'integrationVersions?': type(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema)
    .array()
    .describe('The integrations which match the request.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'noPermission?': type('boolean').describe(
    'Whether the user has no permission on the version or not.',
  ),
}).describe('Response for ListIntegrationVersions.')

export type GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponse =
  typeof GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema = type({
  'integrations?': type(GoogleCloudIntegrationsV1alphaIntegrationSchema)
    .array()
    .describe('The integrations which match the request.'),
  'nextPageToken?': type('string').describe('The next page token for the response.'),
}).describe('Response for ListIntegrations.')

export type GoogleCloudIntegrationsV1alphaListIntegrationsResponse =
  typeof GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema = type({
  'action?': type('string').describe('Name of the action.'),
  'inputSchema?': type('string').describe('Input parameter schema for the action.'),
  'outputSchema?': type('string').describe('Output parameter schema for the action.'),
}).describe('Metadata of an action, including schemas for its inputs and outputs.')

export type GoogleCloudIntegrationsV1alphaRuntimeActionSchema =
  typeof GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema.infer

export const GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema = type({
  'nextPageToken?': type('string').describe('Next page token.'),
  'runtimeActionSchemas?': type(GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema)
    .array()
    .describe('Runtime action schemas.'),
}).describe('Response for listing RuntimeActionSchemas for a specific Connection.')

export type GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponse =
  typeof GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema = type({
  'arrayFieldSchema?': type('string').describe(
    'The above schema, but for an array of the associated entity.',
  ),
  'entity?': type('string').describe('Name of the entity.'),
  'fieldSchema?': type('string').describe('List of fields in the entity.'),
}).describe('Metadata of an entity, including a schema for its properties.')

export type GoogleCloudIntegrationsV1alphaRuntimeEntitySchema =
  typeof GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema.infer

export const GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema = type({
  'nextPageToken?': type('string').describe('Next page token.'),
  'runtimeEntitySchemas?': type(GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema)
    .array()
    .describe('Runtime entity schemas.'),
}).describe('Response for listing RuntimeEntitySchemas for a specific Connection.')

export type GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponse =
  typeof GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaSfdcChannelSchema = type({
  'channelTopic?': type('string').describe(
    'The Channel topic defined by salesforce once an channel is opened',
  ),
  'createTime?': type('string').describe('Output only. Time when the channel is created'),
  'deleteTime?': type('string').describe(
    'Output only. Time when the channel was deleted. Empty if not deleted.',
  ),
  'description?': type('string').describe('The description for this channel'),
  'displayName?': type('string').describe(
    'Client level unique name/alias to easily reference a channel.',
  ),
  'isActive?': type('boolean').describe(
    'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
  ),
  'lastReplayId?': type('string').describe('Last sfdc messsage replay id for channel'),
  'name?': type('string').describe(
    'Resource name of the SFDC channel projects/{project}/locations/{location}/sfdcInstances/{sfdc_instance}/sfdcChannels/{sfdc_channel}.',
  ),
  'updateTime?': type('string').describe('Output only. Time when the channel was last updated'),
}).describe('The SfdcChannel that points to a CDC or Platform Event Channel.')

export type GoogleCloudIntegrationsV1alphaSfdcChannel =
  typeof GoogleCloudIntegrationsV1alphaSfdcChannelSchema.infer

export const GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema = type({
  'nextPageToken?': type('string').describe('The token used to retrieve the next page of results.'),
  'sfdcChannels?': type(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
    .array()
    .describe('The list of SfdcChannels retrieved.'),
}).describe('Response to list SfdcChannels.')

export type GoogleCloudIntegrationsV1alphaListSfdcChannelsResponse =
  typeof GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaSfdcInstanceSchema = type({
  'authConfigId?': type('string[]').describe(
    'A list of AuthConfigs that can be tried to open the channel to SFDC',
  ),
  'createTime?': type('string').describe('Output only. Time when the instance is created'),
  'deleteTime?': type('string').describe(
    'Output only. Time when the instance was deleted. Empty if not deleted.',
  ),
  'description?': type('string').describe('A description of the sfdc instance.'),
  'displayName?': type('string').describe(
    'User selected unique name/alias to easily reference an instance.',
  ),
  'name?': type('string').describe(
    'Resource name of the SFDC instance projects/{project}/locations/{location}/sfdcInstances/{sfdcInstance}.',
  ),
  'serviceAuthority?': type('string').describe(
    'URL used for API calls after authentication (the login authority is configured within the referenced AuthConfig).',
  ),
  'sfdcOrgId?': type('string').describe('The SFDC Org Id. This is defined in salesforce.'),
  'updateTime?': type('string').describe('Output only. Time when the instance was last updated'),
}).describe('The SfdcInstance resource use to hold channels and connection config data.')

export type GoogleCloudIntegrationsV1alphaSfdcInstance =
  typeof GoogleCloudIntegrationsV1alphaSfdcInstanceSchema.infer

export const GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema = type({
  'nextPageToken?': type('string').describe('The token used to retrieve the next page of results.'),
  'sfdcInstances?': type(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema)
    .array()
    .describe('The list of SfdcInstances retrieved.'),
}).describe('Response to list SfdcInstances.')

export type GoogleCloudIntegrationsV1alphaListSfdcInstancesResponse =
  typeof GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema = type({
  'expireTime?': type('string').describe(
    'Output only. Time after which the suspension expires, if no action taken.',
  ),
  'liftWhenExpired?': type('boolean').describe(
    'Whether the suspension will be REJECTED or LIFTED upon expiration. REJECTED is the default behavior.',
  ),
  'remindTime?': type('string').describe(
    'Time after the previous suspension action reminder, if any, is sent using the selected notification option, for a suspension which is still PENDING_UNSPECIFIED.',
  ),
}).describe('Expiration configs for the approval request.')

export type GoogleCloudIntegrationsV1alphaSuspensionApprovalExpiration =
  typeof GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema.infer

export const GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema = type({
  'customMessage?': type('string').describe('Information to provide for recipients.'),
  'emailAddresses?': type('string[]').describe('Email addresses to send approval request to.'),
  'expiration?': GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema.describe(
    'Indicates the next steps when no external actions happen on the suspension.',
  ),
}).describe('Configurations for approving the Suspension.')

export type GoogleCloudIntegrationsV1alphaSuspensionApprovalConfig =
  typeof GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema.infer

export const GoogleCloudIntegrationsV1alphaSuspensionAuditSchema = type({
  'resolveTime?': type('string').describe('Time at which this suspension was resolved.'),
  'resolver?': type('string').describe('Email address of the person who resolved this suspension.'),
}).describe('Contains when and by whom the suspension was resolved.')

export type GoogleCloudIntegrationsV1alphaSuspensionAudit =
  typeof GoogleCloudIntegrationsV1alphaSuspensionAuditSchema.infer

export const GoogleCloudIntegrationsV1alphaSuspensionSchema = type({
  'approvalConfig?': GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema.describe(
    'Controls the notifications and approval permissions for this suspension.',
  ),
  'audit?': GoogleCloudIntegrationsV1alphaSuspensionAuditSchema.describe(
    'Metadata pertaining to the resolution of this suspension.',
  ),
  'createTime?': type('string').describe('Output only. Auto-generated.'),
  'eventExecutionInfoId?': type('string').describe('Required. ID of the associated execution.'),
  'integration?': type('string').describe('Required. The name of the originating integration.'),
  'lastModifyTime?': type('string').describe('Output only. Auto-generated.'),
  'name?': type('string').describe('Resource name for suspensions suspension/{suspension_id}'),
  'state?': type("'RESOLUTION_STATE_UNSPECIFIED' | 'PENDING' | 'REJECTED' | 'LIFTED'").describe(
    'Required. State of this suspension, indicating what action a resolver has taken.',
  ),
  'suspensionConfig?': EnterpriseCrmEventbusProtoSuspensionConfigSchema.describe(
    'Controls the notifications and resolver permissions for this suspension.',
  ),
  'taskId?': type('string').describe('Required. Task id of the associated SuspensionTask.'),
}).describe('A record representing a suspension.')

export type GoogleCloudIntegrationsV1alphaSuspension =
  typeof GoogleCloudIntegrationsV1alphaSuspensionSchema.infer

export const GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema = type({
  'nextPageToken?': type('string').describe('Token to retrieve the next page of results.'),
  'suspensions?': type(GoogleCloudIntegrationsV1alphaSuspensionSchema)
    .array()
    .describe(
      'The suspensions for the relevant execution which the caller has permissions to view and resolve.',
    ),
}).describe('Response for Suspensions.ListSuspensions.')

export type GoogleCloudIntegrationsV1alphaListSuspensionsResponse =
  typeof GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema = type({
  'cloudKmsConfig?': GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.describe(
    'Optional. OPTIONAL: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
  ),
  'createSampleWorkflows?': type('boolean').describe(
    'Optional. Indicates if sample workflow should be created along with provisioning',
  ),
  'provisionGmek?': type('boolean').describe('Optional. Indicates provision with GMEK or CMEK'),
}).describe('Request for the Provision rpc')

export type GoogleCloudIntegrationsV1alphaProvisionClientRequest =
  typeof GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema = type(
  {},
).describe('Request for PublishIntegrationVersion.')

export type GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequest =
  typeof GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema = type(
  {},
).describe('Response for PublishIntegrationVersion.')

export type GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponse =
  typeof GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema = type({
  'suspension?': GoogleCloudIntegrationsV1alphaSuspensionSchema.describe(
    'Suspension, containing the event_execution_info_id, task_id, and state to set on the corresponding suspension record.',
  ),
}).describe('Request for [Suspensions.ResolveSuspensions].')

export type GoogleCloudIntegrationsV1alphaResolveSuspensionRequest =
  typeof GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema = type({}).describe(
  'Response for Suspensions.ResolveSuspensions.',
)

export type GoogleCloudIntegrationsV1alphaResolveSuspensionResponse =
  typeof GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema = type({
  'inputParameters?': type({ '[string]': GoogleCloudIntegrationsV1alphaValueTypeSchema }).describe(
    'Optional. Input parameters used by integration execution.',
  ),
  'parameterEntries?': type(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
    .array()
    .describe(
      'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
    ),
  'parameters?': EnterpriseCrmEventbusProtoEventParametersSchema.describe(
    'Passed in as parameters to each integration execution.',
  ),
  'requestId?': type('string').describe(
    'This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
  ),
  'scheduleTime?': type('string').describe(
    'The time that the integration should be executed. If the time is less or equal to the current time, the integration is executed immediately.',
  ),
  'triggerId?': type('string').describe(
    'Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id)',
  ),
}).describe('The request for scheduling an integration.')

export type GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequest =
  typeof GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema = type({
  'executionInfoIds?': type('string[]').describe(
    'The execution info id for the executed integrations.',
  ),
}).describe('The response for executing an integration.')

export type GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponse =
  typeof GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema = type({
  'cloudKmsConfig?': GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.describe(
    'Required. REQUIRED: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
  ),
}).describe('Request for the SwitchEncryption rpc')

export type GoogleCloudIntegrationsV1alphaSwitchEncryptionRequest =
  typeof GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema = type({}).describe(
  'Request for TakeoverEditLock.',
)

export type GoogleCloudIntegrationsV1alphaTakeoverEditLockRequest =
  typeof GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema = type({
  'integrationVersion?': GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.describe(
    'Version after the lock is acquired by the new user.',
  ),
}).describe('Response for TakeoverEditLock.')

export type GoogleCloudIntegrationsV1alphaTakeoverEditLockResponse =
  typeof GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema = type({
  'clientId?': type('string').describe(
    'Required. This is used to identify the client on whose behalf the event will be executed.',
  ),
  'deadlineSecondsTime?': type('string').describe('Optional. custom deadline of the rpc'),
  'inputParameters?': type({ '[string]': GoogleCloudIntegrationsV1alphaValueTypeSchema }).describe(
    'Optional. Input parameters used during integration execution.',
  ),
  'integrationVersion?': GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.describe(
    'Required. integration config to execute the workflow',
  ),
  'parameters?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.describe(
    'Optional. Passed in as parameters to each integration execution.',
  ),
  'testMode?': type('boolean').describe(
    'Optional. Can be specified in the event request, otherwise false (default). If true, enables tasks with condition "test_mode = true". If false, disables tasks with condition "test_mode = true" if global test mode (set by platform) is also false {@link EventBusConfig}.',
  ),
  'triggerId?': type('string').describe(
    'Required. The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
  ),
}).describe('The request for testing an integration.')

export type GoogleCloudIntegrationsV1alphaTestIntegrationsRequest =
  typeof GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema = type({
  'eventParameters?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.describe(
    'Details for the integration that were executed.',
  ),
  'executionFailed?': type('boolean').describe(
    'Is true if any execution in the integration failed. False otherwise.',
  ),
  'executionId?': type('string').describe(
    'The id of the execution corresponding to this run of integration.',
  ),
  'parameterEntries?': type(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
    .array()
    .describe(
      'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
    ),
  'parameters?': type({ '[string]': GoogleCloudIntegrationsV1alphaValueTypeSchema }).describe(
    'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
  ),
}).describe('The response for testing an integration.')

export type GoogleCloudIntegrationsV1alphaTestIntegrationsResponse =
  typeof GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema.infer

export const GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema = type(
  {},
).describe('Request for UnpublishIntegrationVersion.')

export type GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequest =
  typeof GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema = type({
  'content?': type('string').describe('The textproto of the integration_version.'),
  'fileFormat?': type("'FILE_FORMAT_UNSPECIFIED' | 'JSON' | 'YAML'").describe(
    'File format for upload request.',
  ),
}).describe('Request for UploadIntegrationVersion.')

export type GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequest =
  typeof GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema.infer

export const GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema = type({
  'integrationVersion?': GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.describe(
    'The uploaded integration.',
  ),
}).describe('Response for UploadIntegrationVersion.')

export type GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponse =
  typeof GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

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
      'code?': 'string',
      'gcpProjectId?': 'string',
      'product?': "'UNSPECIFIED_PRODUCT' | 'IP' | 'APIGEE' | 'SECURITY'",
      'redirectUri?': 'string',
      'state?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema['~standard'] },
})

export const getV1ConnectorPlatformRegionsEnumerateHandler = defineHandler({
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
  response: {
    '~standard':
      GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema['~standard'],
  },
})

export const postV1IntegrationVersionTakeoverEditLockHandler = defineHandler({
  param: { '~standard': type({ integrationVersion: 'string' })['~standard'] },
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
  json: { '~standard': GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema['~standard'] },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema['~standard'],
  },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': GoogleCloudIntegrationsV1alphaSfdcChannelSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'updateMask?': 'string',
      'clientCertificate.passphrase?': 'string',
      'clientCertificate.sslCertificate?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIntegrationsV1alphaSfdcChannelSchema['~standard'] },
  response: { '~standard': GoogleCloudIntegrationsV1alphaSfdcChannelSchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: { '~standard': GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema['~standard'] },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema['~standard'],
  },
})

export const getV1NameDownloadHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'fileFormat?': "'FILE_FORMAT_UNSPECIFIED' | 'JSON' | 'YAML'",
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema['~standard'],
  },
})

export const postV1NameExecuteHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema['~standard'],
  },
})

export const postV1NameLiftHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: { '~standard': GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema['~standard'] },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema['~standard'],
  },
})

export const postV1NamePublishHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema['~standard'],
  },
})

export const postV1NameResolveHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: { '~standard': GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema['~standard'] },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema['~standard'],
  },
})

export const postV1NameScheduleHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema['~standard'],
  },
})

export const postV1NameTestHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: { '~standard': GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema['~standard'] },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema['~standard'],
  },
})

export const postV1NameUnpublishHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: {
    '~standard':
      GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1ParentAppsScriptProjectsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema['~standard'],
  },
})

export const postV1ParentAppsScriptProjectsLinkHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema['~standard'],
  },
})

export const getV1ParentAuthConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema['~standard'],
  },
})

export const postV1ParentAuthConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'clientCertificate.encryptedPrivateKey?': 'string',
      'clientCertificate.passphrase?': 'string',
      'clientCertificate.sslCertificate?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIntegrationsV1alphaAuthConfigSchema['~standard'] },
  response: { '~standard': GoogleCloudIntegrationsV1alphaAuthConfigSchema['~standard'] },
})

export const getV1ParentCertificatesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema['~standard'],
  },
})

export const postV1ParentCertificatesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: { '~standard': GoogleCloudIntegrationsV1alphaCertificateSchema['~standard'] },
  response: { '~standard': GoogleCloudIntegrationsV1alphaCertificateSchema['~standard'] },
})

export const getV1ParentClientmetadataHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema['~standard'],
  },
})

export const getV1ParentClientsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  response: { '~standard': GoogleCloudIntegrationsV1alphaGetClientResponseSchema['~standard'] },
})

export const postV1ParentClientsDeprovisionHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: { '~standard': GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1ParentClientsProvisionHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: { '~standard': GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1ParentClientsSwitchHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: { '~standard': GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1ParentCloudFunctionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema['~standard'],
  },
})

export const getV1ParentConnectionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema['~standard'],
  },
})

export const getV1ParentExecutionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'filterParams.customFilter?': 'string',
      'filterParams.endTime?': 'string',
      'filterParams.eventStatuses?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filterParams.executionId?': 'string',
      'filterParams.parameterKey?': 'string',
      'filterParams.parameterPairKey?': 'string',
      'filterParams.parameterPairValue?': 'string',
      'filterParams.parameterType?': 'string',
      'filterParams.parameterValue?': 'string',
      'filterParams.startTime?': 'string',
      'filterParams.taskStatuses?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filterParams.workflowName?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'readMask?': 'string',
      'refreshAcl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'truncateParams?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema['~standard'],
  },
})

export const getV1ParentIntegrationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema['~standard'],
  },
})

export const getV1ParentRuntimeActionSchemasHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema['~standard'],
  },
})

export const getV1ParentRuntimeEntitySchemasHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema['~standard'],
  },
})

export const getV1ParentSfdcChannelsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema['~standard'],
  },
})

export const postV1ParentSfdcChannelsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: { '~standard': GoogleCloudIntegrationsV1alphaSfdcChannelSchema['~standard'] },
  response: { '~standard': GoogleCloudIntegrationsV1alphaSfdcChannelSchema['~standard'] },
})

export const getV1ParentSfdcInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema['~standard'],
  },
})

export const postV1ParentSfdcInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: { '~standard': GoogleCloudIntegrationsV1alphaSfdcInstanceSchema['~standard'] },
  response: { '~standard': GoogleCloudIntegrationsV1alphaSfdcInstanceSchema['~standard'] },
})

export const getV1ParentSuspensionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema['~standard'],
  },
})

export const getV1ParentVersionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'fieldMask?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema['~standard'],
  },
})

export const postV1ParentVersionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'newIntegration?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIntegrationsV1alphaIntegrationVersionSchema['~standard'] },
  response: { '~standard': GoogleCloudIntegrationsV1alphaIntegrationVersionSchema['~standard'] },
})

export const postV1ParentVersionsUploadHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema['~standard'],
  },
})
