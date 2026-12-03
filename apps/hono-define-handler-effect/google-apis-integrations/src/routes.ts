import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const CrmlogErrorCodeSchema = Schema.Struct({
  commonErrorCode: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({
  description:
    'Registered ids for errors, as "oneof" enums. Each task or logical grouping of tasks may share the same enum.',
})

export type CrmlogErrorCode = Schema.Schema.Type<typeof CrmlogErrorCodeSchema>

export const EnterpriseCrmEventbusAuthconfigAuthConfigTaskParamSchema = Schema.Struct({
  allowedCredentialTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'Defines the credential types to be supported as Task may restrict specific types to use, e.g. Cloud SQL Task will use username/password type only.',
    }),
  ),
  allowedServiceAccountInContext: Schema.optionalKey(Schema.Boolean),
  authConfigId: Schema.optionalKey(
    Schema.String.annotate({ description: 'UUID of the AuthConfig.' }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A space-delimited list of requested scope permissions.',
    }),
  ),
  useServiceAccountInContext: Schema.optionalKey(Schema.Boolean),
})

export type EnterpriseCrmEventbusAuthconfigAuthConfigTaskParam = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusAuthconfigAuthConfigTaskParamSchema
>

export const EnterpriseCrmEventbusProtoTokenSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type EnterpriseCrmEventbusProtoToken = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoTokenSchema
>

export const EnterpriseCrmEventbusProtoAddressSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Required.' })),
  name: Schema.optionalKey(Schema.String),
  tokens: Schema.optionalKey(Schema.Array(EnterpriseCrmEventbusProtoTokenSchema)),
}).annotate({
  description:
    'Email address along with optional name and tokens. These tokens will be substituted for the variables in the form of [{var_name}], where var_name could be any string of no more than 32 bytes.',
})

export type EnterpriseCrmEventbusProtoAddress = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoAddressSchema
>

export const EnterpriseCrmEventbusProtoDoubleArraySchema = Schema.Struct({
  values: Schema.optionalKey(Schema.Array(Schema.Number)),
})

export type EnterpriseCrmEventbusProtoDoubleArray = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoDoubleArraySchema
>

export const EnterpriseCrmEventbusProtoIntArraySchema = Schema.Struct({
  values: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type EnterpriseCrmEventbusProtoIntArray = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoIntArraySchema
>

export const EnterpriseCrmEventbusProtoStringArraySchema = Schema.Struct({
  values: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type EnterpriseCrmEventbusProtoStringArray = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoStringArraySchema
>

export const EnterpriseCrmEventbusProtoValueTypeSchema = Schema.Struct({
  booleanValue: Schema.optionalKey(Schema.Boolean),
  doubleArray: Schema.optionalKey(EnterpriseCrmEventbusProtoDoubleArraySchema),
  doubleValue: Schema.optionalKey(Schema.Number),
  intArray: Schema.optionalKey(EnterpriseCrmEventbusProtoIntArraySchema),
  intValue: Schema.optionalKey(Schema.String),
  protoValue: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ),
  ),
  stringArray: Schema.optionalKey(EnterpriseCrmEventbusProtoStringArraySchema),
  stringValue: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Used for define type for values. Currently supported value types include int, string, double, array, and any proto message.',
})

export type EnterpriseCrmEventbusProtoValueType = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoValueTypeSchema
>

export const EnterpriseCrmLoggingGwsSanitizeOptionsSchema = Schema.Struct({
  isAlreadySanitized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the value has already been sanitized and needs no further sanitization. For instance, a D3 customer id is already an obfuscated entity and *might not* need further sanitization.',
    }),
  ),
  logType: Schema.optionalKey(
    Schema.Array(Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'GWS', 'GTS', 'ALL'])).annotate({
      description: 'To which type(s) of logs the sanitize options apply.',
    }),
  ),
  privacy: Schema.optionalKey(
    Schema.Literals(['PRIVACY_TYPE_UNSPECIFIED', 'NOT_PII', 'PII', 'SPII', 'UNSURE']),
  ),
  sanitizeType: Schema.optionalKey(
    Schema.Literals([
      'SANITIZE_TYPE_UNSPECIFIED',
      'SCRUB',
      'ANONYMIZE',
      'ANONYMIZE_LIMITED_REPEATABLE',
      'OBFUSCATE',
      'ENCRYPT',
      'DO_NOT_SANITIZE',
    ]),
  ),
}).annotate({
  description:
    "Identifies whether a field contains, or may contain, PII or sensitive data, and how to sanitize the field if it does. If a field's privacy type cannot be determined then it is sanitized (e.g., scrubbed). The specific sanitizer implementation is determined by run-time configuration and environment options (e.g., prod vs. qa). next_id: 5",
})

export type EnterpriseCrmLoggingGwsSanitizeOptions = Schema.Schema.Type<
  typeof EnterpriseCrmLoggingGwsSanitizeOptionsSchema
>

export const EnterpriseCrmLoggingGwsFieldLimitsSchema = Schema.Struct({
  logAction: Schema.optionalKey(Schema.Literals(['LOG_ACTION_UNSPECIFIED', 'DONT_LOG', 'LOG'])),
  logType: Schema.optionalKey(
    Schema.Array(Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'GWS', 'GTS', 'ALL'])).annotate({
      description: 'To which type(s) of logs the limits apply.',
    }),
  ),
  maxArraySize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'maximum array size. If the array exceds this size, the field (list) is truncated.',
    }),
  ),
  maxStringLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'maximum string length. If the field exceeds this amount the field is shortened.',
    }),
  ),
  shortenerType: Schema.optionalKey(
    Schema.Literals([
      'SHORTENER_TYPE_UNSPECIFIED',
      'SHORTEN',
      'HASH',
      'SHORTEN_WITH_HASH',
      'SHORTEN_EMAIL',
      'SHORTEN_EMAIL_WITH_HASH',
      'SHORTEN_DOMAIN',
    ]),
  ),
}).annotate({
  description:
    'Describes string and array limits when writing to logs. When a limit is exceeded the *shortener_type* describes how to shorten the field. next_id: 6',
})

export type EnterpriseCrmLoggingGwsFieldLimits = Schema.Schema.Type<
  typeof EnterpriseCrmLoggingGwsFieldLimitsSchema
>

export const EnterpriseCrmEventbusProtoLogSettingsSchema = Schema.Struct({
  logFieldName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of corresponding logging field of the event property. If omitted, assumes the same name as the event property key.',
    }),
  ),
  sanitizeOptions: Schema.optionalKey(
    EnterpriseCrmLoggingGwsSanitizeOptionsSchema.annotate({
      description: 'Contains the scrubbing options, such as whether to scrub, obfuscate, etc.',
    }),
  ),
  seedPeriod: Schema.optionalKey(
    Schema.Literals(['SEED_PERIOD_UNSPECIFIED', 'DAY', 'WEEK', 'MONTH']),
  ),
  seedScope: Schema.optionalKey(
    Schema.Literals(['SEED_SCOPE_UNSPECIFIED', 'EVENT_NAME', 'TIME_PERIOD', 'PARAM_NAME']),
  ),
  shorteningLimits: Schema.optionalKey(
    EnterpriseCrmLoggingGwsFieldLimitsSchema.annotate({
      description:
        'Contains the field limits for shortening, such as max string length and max array length.',
    }),
  ),
}).annotate({
  description:
    'The LogSettings define the logging attributes for an event property. These attributes are used to map the property to the parameter in the log proto. Also used to define scrubbing/truncation behavior and PII information.',
})

export type EnterpriseCrmEventbusProtoLogSettings = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoLogSettingsSchema
>

export const EnterpriseCrmEventbusProtoAttributesSchema = Schema.Struct({
  dataType: Schema.optionalKey(
    Schema.Literals([
      'DATA_TYPE_UNSPECIFIED',
      'EMAIL',
      'URL',
      'CURRENCY',
      'TIMESTAMP',
      'DOMAIN_NAME',
    ]).annotate({
      description: 'Things like URL, Email, Currency, Timestamp (rather than string, int64...)',
    }),
  ),
  defaultValue: Schema.optionalKey(
    EnterpriseCrmEventbusProtoValueTypeSchema.annotate({ description: 'Used to define defaults.' }),
  ),
  isRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Required for event execution. The validation will be done by the event bus when the event is triggered.',
    }),
  ),
  isSearchable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Used to indicate if a ParameterEntry should be converted to ParamIndexes for ST-Spanner full-text search. DEPRECATED: use searchable.',
    }),
  ),
  logSettings: Schema.optionalKey(
    EnterpriseCrmEventbusProtoLogSettingsSchema.annotate({ description: 'See' }),
  ),
  searchable: Schema.optionalKey(Schema.Literals(['UNSPECIFIED', 'YES', 'NO'])),
  taskVisibility: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of tasks that can view this property, if empty then all.',
    }),
  ),
}).annotate({
  description:
    'Attributes are additional options that can be associated with each event property. For more information, see',
})

export type EnterpriseCrmEventbusProtoAttributes = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoAttributesSchema
>

export const EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema = Schema.Struct({
  enumStrings: Schema.optionalKey(Schema.Array(Schema.String)),
  filterType: Schema.optionalKey(Schema.Literals(['DEFAULT_INCLUSIVE', 'EXCLUSIVE'])),
}).annotate({ description: 'List of error enums for alerts.' })

export type EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumList = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema
>

export const EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema = Schema.Struct({
  absolute: Schema.optionalKey(Schema.String),
  percentage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({
  description:
    'The threshold value of the metric, above or below which the alert should be triggered. See EventAlertConfig or TaskAlertConfig for the different alert metric types in each case. For the *RATE metrics, one or both of these fields may be set. Zero is the default value and can be left at that. For *PERCENTILE_DURATION metrics, one or both of these fields may be set, and also, the duration threshold value should be specified in the threshold_duration_ms member below. For *AVERAGE_DURATION metrics, these fields should not be set at all. A different member, threshold_duration_ms, must be set in the EventAlertConfig or the TaskAlertConfig.',
})

export type EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValue = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema
>

export const EnterpriseCrmEventbusProtoBaseFunctionSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type EnterpriseCrmEventbusProtoBaseFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoBaseFunctionSchema
>

export const EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type EnterpriseCrmEventbusProtoBooleanArrayFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoBooleanFunctionSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type EnterpriseCrmEventbusProtoBooleanFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoBooleanFunctionSchema
>

export const EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type EnterpriseCrmEventbusProtoDoubleArrayFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoDoubleFunctionSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type EnterpriseCrmEventbusProtoDoubleFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoDoubleFunctionSchema
>

export const EnterpriseCrmEventbusProtoIntArrayFunctionSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type EnterpriseCrmEventbusProtoIntArrayFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoIntArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoIntFunctionSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type EnterpriseCrmEventbusProtoIntFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoIntFunctionSchema
>

export const EnterpriseCrmEventbusProtoJsonFunctionSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type EnterpriseCrmEventbusProtoJsonFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoJsonFunctionSchema
>

export const EnterpriseCrmEventbusProtoProtoArrayFunctionSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type EnterpriseCrmEventbusProtoProtoArrayFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoProtoArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoProtoFunctionSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type EnterpriseCrmEventbusProtoProtoFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoProtoFunctionSchema
>

export const EnterpriseCrmEventbusProtoStringArrayFunctionSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type EnterpriseCrmEventbusProtoStringArrayFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoStringArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoStringFunctionSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type EnterpriseCrmEventbusProtoStringFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoStringFunctionSchema
>

export const EnterpriseCrmEventbusProtoFunctionTypeSchema = Schema.Struct({
  baseFunction: Schema.optionalKey(
    EnterpriseCrmEventbusProtoBaseFunctionSchema.annotate({ description: 'LINT.IfChange' }),
  ),
  booleanArrayFunction: Schema.optionalKey(EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema),
  booleanFunction: Schema.optionalKey(EnterpriseCrmEventbusProtoBooleanFunctionSchema),
  doubleArrayFunction: Schema.optionalKey(EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema),
  doubleFunction: Schema.optionalKey(EnterpriseCrmEventbusProtoDoubleFunctionSchema),
  intArrayFunction: Schema.optionalKey(EnterpriseCrmEventbusProtoIntArrayFunctionSchema),
  intFunction: Schema.optionalKey(EnterpriseCrmEventbusProtoIntFunctionSchema),
  jsonFunction: Schema.optionalKey(
    EnterpriseCrmEventbusProtoJsonFunctionSchema.annotate({
      description:
        'LINT.ThenChange(//depot/google3/alkali/apps/integrationplatform/client/workflow_editor/utils/transform_function.ts)',
    }),
  ),
  protoArrayFunction: Schema.optionalKey(EnterpriseCrmEventbusProtoProtoArrayFunctionSchema),
  protoFunction: Schema.optionalKey(EnterpriseCrmEventbusProtoProtoFunctionSchema),
  stringArrayFunction: Schema.optionalKey(EnterpriseCrmEventbusProtoStringArrayFunctionSchema),
  stringFunction: Schema.optionalKey(EnterpriseCrmEventbusProtoStringFunctionSchema),
})

export type EnterpriseCrmEventbusProtoFunctionType = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoFunctionTypeSchema
>

export const EnterpriseCrmEventbusProtoBooleanParameterArraySchema = Schema.Struct({
  booleanValues: Schema.optionalKey(Schema.Array(Schema.Boolean)),
})

export type EnterpriseCrmEventbusProtoBooleanParameterArray = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoBooleanParameterArraySchema
>

export const EnterpriseCrmEventbusProtoDoubleParameterArraySchema = Schema.Struct({
  doubleValues: Schema.optionalKey(Schema.Array(Schema.Number)),
})

export type EnterpriseCrmEventbusProtoDoubleParameterArray = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoDoubleParameterArraySchema
>

export const EnterpriseCrmEventbusProtoIntParameterArraySchema = Schema.Struct({
  intValues: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type EnterpriseCrmEventbusProtoIntParameterArray = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoIntParameterArraySchema
>

export const EnterpriseCrmEventbusProtoProtoParameterArraySchema = Schema.Struct({
  protoValues: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ),
  ),
})

export type EnterpriseCrmEventbusProtoProtoParameterArray = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoProtoParameterArraySchema
>

export const EnterpriseCrmEventbusProtoSerializedObjectParameterSchema = Schema.Struct({
  objectValue: Schema.optionalKey(Schema.String),
})

export type EnterpriseCrmEventbusProtoSerializedObjectParameter = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoSerializedObjectParameterSchema
>

export const EnterpriseCrmEventbusProtoStringParameterArraySchema = Schema.Struct({
  stringValues: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type EnterpriseCrmEventbusProtoStringParameterArray = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoStringParameterArraySchema
>

export const EnterpriseCrmEventbusProtoParameterValueTypeSchema = Schema.Struct({
  booleanArray: Schema.optionalKey(EnterpriseCrmEventbusProtoBooleanParameterArraySchema),
  booleanValue: Schema.optionalKey(Schema.Boolean),
  doubleArray: Schema.optionalKey(EnterpriseCrmEventbusProtoDoubleParameterArraySchema),
  doubleValue: Schema.optionalKey(Schema.Number),
  intArray: Schema.optionalKey(EnterpriseCrmEventbusProtoIntParameterArraySchema),
  intValue: Schema.optionalKey(Schema.String),
  protoArray: Schema.optionalKey(EnterpriseCrmEventbusProtoProtoParameterArraySchema),
  protoValue: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ),
  ),
  serializedObjectValue: Schema.optionalKey(
    EnterpriseCrmEventbusProtoSerializedObjectParameterSchema,
  ),
  stringArray: Schema.optionalKey(EnterpriseCrmEventbusProtoStringParameterArraySchema),
  stringValue: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'LINT.IfChange To support various types of parameter values. Next available id: 14',
})

export type EnterpriseCrmEventbusProtoParameterValueType = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoParameterValueTypeSchema
>

type EnterpriseCrmEventbusProtoBaseValueType = {
  baseFunction?: Schema.Schema.Type<typeof EnterpriseCrmEventbusProtoFunctionSchema>
  literalValue?: Schema.Schema.Type<typeof EnterpriseCrmEventbusProtoParameterValueTypeSchema>
  referenceValue?: string
}

export const EnterpriseCrmEventbusProtoBaseValueSchema: Schema.Codec<
  EnterpriseCrmEventbusProtoBaseValueType,
  unknown
> = Schema.Struct({
  baseFunction: Schema.optionalKey(
    Schema.suspend(() => EnterpriseCrmEventbusProtoFunctionSchema).annotate({
      description:
        'Start with a function that does not build on existing values. Eg. CurrentTime, Min, Max, Exists, etc.',
    }),
  ),
  literalValue: Schema.optionalKey(
    EnterpriseCrmEventbusProtoParameterValueTypeSchema.annotate({
      description: 'Start with a literal value.',
    }),
  ),
  referenceValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start with a reference value to dereference.' }),
  ),
})

export type EnterpriseCrmEventbusProtoBaseValue = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoBaseValueSchema
>

type EnterpriseCrmEventbusProtoFunctionType2 = {
  functionType?: Schema.Schema.Type<typeof EnterpriseCrmEventbusProtoFunctionTypeSchema>
  parameters?: readonly Schema.Schema.Type<
    typeof EnterpriseCrmEventbusProtoTransformExpressionSchema
  >[]
}

export const EnterpriseCrmEventbusProtoFunctionSchema: Schema.Codec<
  EnterpriseCrmEventbusProtoFunctionType2,
  unknown
> = Schema.Struct({
  functionType: Schema.optionalKey(
    EnterpriseCrmEventbusProtoFunctionTypeSchema.annotate({
      description: 'The name of the function to perform.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(() => EnterpriseCrmEventbusProtoTransformExpressionSchema),
    ).annotate({ description: 'List of parameters required for the transformation.' }),
  ),
})

export type EnterpriseCrmEventbusProtoFunction = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoFunctionSchema
>

type EnterpriseCrmEventbusProtoTransformExpressionType = {
  initialValue?: Schema.Schema.Type<typeof EnterpriseCrmEventbusProtoBaseValueSchema>
  transformationFunctions?: readonly Schema.Schema.Type<
    typeof EnterpriseCrmEventbusProtoFunctionSchema
  >[]
}

export const EnterpriseCrmEventbusProtoTransformExpressionSchema: Schema.Codec<
  EnterpriseCrmEventbusProtoTransformExpressionType,
  unknown
> = Schema.Struct({
  initialValue: Schema.optionalKey(
    Schema.suspend(() => EnterpriseCrmEventbusProtoBaseValueSchema).annotate({
      description: 'Initial value upon which to perform transformations.',
    }),
  ),
  transformationFunctions: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => EnterpriseCrmEventbusProtoFunctionSchema)).annotate({
      description: 'Transformations to be applied sequentially.',
    }),
  ),
})

export type EnterpriseCrmEventbusProtoTransformExpression = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoTransformExpressionSchema
>

export const EnterpriseCrmEventbusProtoBuganizerNotificationSchema = Schema.Struct({
  assigneeEmailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Whom to assign the new bug. Optional.' }),
  ),
  componentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the buganizer component within which to create a new issue. Required.',
    }),
  ),
  templateId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the buganizer template to use. Optional.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the issue to be created. Required.' }),
  ),
})

export type EnterpriseCrmEventbusProtoBuganizerNotification = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoBuganizerNotificationSchema
>

export const EnterpriseCrmEventbusProtoCloudKmsConfigSchema = Schema.Struct({
  gcpProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The id of GCP project where the KMS key is stored. If not provided, assume the key is stored in the same GCP project defined in Client (tag 14).',
    }),
  ),
  keyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A Cloud KMS key is a named object containing one or more key versions, along with metadata for the key. A key exists on exactly one key ring tied to a specific location.',
    }),
  ),
  keyRingName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A key ring organizes keys in a specific Google Cloud location and allows you to manage access control on groups of keys. A key ring's name does not need to be unique across a Google Cloud project, but must be unique within a given location.",
    }),
  ),
  keyVersionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Each version of a key contains key material used for encryption or signing. A key's version is represented by an integer, starting at 1. To decrypt data or verify a signature, you must use the same key version that was used to encrypt or sign the data.",
    }),
  ),
  locationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Location name of the key ring, e.g. "us-west1".' }),
  ),
})

export type EnterpriseCrmEventbusProtoCloudKmsConfig = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoCloudKmsConfigSchema
>

export const EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema = Schema.Struct({
  cronTab: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The cron tab of cloud scheduler trigger.' }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. When the job was deleted from Pantheon UI, error_message will be populated when Get/List integrations',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The location where associated cloud scheduler job will be created',
    }),
  ),
  serviceAccountEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Service account used by Cloud Scheduler to trigger the integration at scheduled time',
    }),
  ),
}).annotate({ description: 'Cloud Scheduler Trigger configuration' })

export type EnterpriseCrmEventbusProtoCloudSchedulerConfig = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema
>

export const EnterpriseCrmEventbusProtoConditionSchema = Schema.Struct({
  eventPropertyKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Key that's evaluated against the `value`. Please note the data type of the runtime value associated with the key should match the data type of `value`, else an IllegalArgumentException is thrown.",
    }),
  ),
  operator: Schema.optionalKey(
    Schema.Literals([
      'UNSET',
      'EQUALS',
      'CONTAINS',
      'LESS_THAN',
      'GREATER_THAN',
      'EXISTS',
      'DOES_NOT_EXIST',
      'IS_EMPTY',
      'IS_NOT_EMPTY',
    ]).annotate({
      description:
        'Operator used to evaluate the condition. Please note that an operator with an inappropriate key/value operand will result in IllegalArgumentException, e.g. CONTAINS with boolean key/value pair.',
    }),
  ),
  value: Schema.optionalKey(
    EnterpriseCrmEventbusProtoValueTypeSchema.annotate({
      description: "Value that's checked for the key.",
    }),
  ),
}).annotate({
  description: 'Condition that uses `operator` to evaluate the key against the value.',
})

export type EnterpriseCrmEventbusProtoCondition = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoConditionSchema
>

export const EnterpriseCrmEventbusProtoCombinedConditionSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoConditionSchema).annotate({
      description: 'A set of individual constituent conditions.',
    }),
  ),
}).annotate({
  description: 'This message recursively combines constituent conditions using logical AND.',
})

export type EnterpriseCrmEventbusProtoCombinedCondition = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoCombinedConditionSchema
>

export const EnterpriseCrmEventbusProtoConditionResultSchema = Schema.Struct({
  currentTaskNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'the current task number.' }),
  ),
  nextTaskNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'the next task number.' }),
  ),
  result: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "the result comes out after evaluate the combined condition. True if there's no combined condition specified.",
    }),
  ),
}).annotate({ description: 'Contains the combined condition calculation results.' })

export type EnterpriseCrmEventbusProtoConditionResult = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoConditionResultSchema
>

export const EnterpriseCrmEventbusProtoConnectorsConnectionSchema = Schema.Struct({
  connectionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Connection name Format: projects/{project}/locations/{location}/connections/{connection}',
    }),
  ),
  connectorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Connector version Format: projects/{project}/locations/{location}/providers/{provider}/connectors/{connector}/versions/{version}',
    }),
  ),
  serviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Service name Format: projects/{project}/locations/{location}/namespaces/{namespace}/services/{service}',
    }),
  ),
})

export type EnterpriseCrmEventbusProtoConnectorsConnection = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoConnectorsConnectionSchema
>

export const EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfigSchema = Schema.Struct({
  connection: Schema.optionalKey(
    EnterpriseCrmEventbusProtoConnectorsConnectionSchema.annotate({
      description: 'User-selected connection.',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_UNSPECIFIED',
      'EXECUTE_ACTION',
      'LIST_ENTITIES',
      'GET_ENTITY',
      'CREATE_ENTITY',
      'UPDATE_ENTITY',
      'DELETE_ENTITY',
    ]).annotate({ description: 'Operation to perform using the configured connection.' }),
  ),
})

export type EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfig = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfigSchema
>

export const EnterpriseCrmEventbusProtoCoordinateSchema = Schema.Struct({
  x: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  y: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ description: 'Represents two-dimensional positions.' })

export type EnterpriseCrmEventbusProtoCoordinate = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoCoordinateSchema
>

export const EnterpriseCrmEventbusProtoParameterEntrySchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
    }),
  ),
  value: Schema.optionalKey(
    EnterpriseCrmEventbusProtoParameterValueTypeSchema.annotate({
      description:
        'Values for the defined keys. Each value can either be string, int, double or any proto message.',
    }),
  ),
}).annotate({ description: 'Key-value pair of EventBus parameters.' })

export type EnterpriseCrmEventbusProtoParameterEntry = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoParameterEntrySchema
>

export const EnterpriseCrmEventbusProtoEventParametersSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoParameterEntrySchema).annotate({
      description:
        'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
    }),
  ),
}).annotate({
  description:
    'LINT.IfChange This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus. Please see',
})

export type EnterpriseCrmEventbusProtoEventParameters = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoEventParametersSchema
>

export const GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. If the client id is provided, then the combination of trigger id and client id is matched across all the workflows. If the client id is not provided, then workflows with matching trigger id are executed for each client id in the {@link TriggerConfig}. For Api Trigger, the client id is required and will be validated against the allowed clients.',
    }),
  ),
  ignoreErrorIfNoActiveWorkflow: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Flag to determine whether clients would suppress a warning when no ACTIVE workflows are not found. If this flag is set to be true, an error will not be thrown if the requested trigger_id or client_id is not found in any ACTIVE workflow. Otherwise, the error is always thrown. The flag is set to be false by default.',
    }),
  ),
  parameters: Schema.optionalKey(
    EnterpriseCrmEventbusProtoEventParametersSchema.annotate({
      description: 'Passed in as parameters to each workflow execution. Optional.',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals([
      'UNSPCIFIED',
      'SHEDDABLE',
      'SHEDDABLE_PLUS',
      'CRITICAL',
      'CRITICAL_PLUS',
    ]).annotate({
      description: 'The request priority this request should be processed at. For internal users:',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned. Must have no more than 36 characters and contain only alphanumeric characters and hyphens.',
    }),
  ),
  scheduledTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Time in milliseconds since epoch when the given event would be scheduled.',
    }),
  ),
  testMode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Sets test mode in {@link enterprise/crm/eventbus/event_message.proto}.',
    }),
  ),
  triggerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Matched against all {@link TriggerConfig}s across all workflows. i.e. TriggerConfig.trigger_id.equals(trigger_id) Required.',
    }),
  ),
  workflowName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. If provided, the workflow_name is used to filter all the matched workflows having same trigger_id+client_id. A combination of trigger_id, client_id and workflow_name identifies a unique workflow.',
    }),
  ),
}).annotate({
  description:
    'Use this request to post all workflows associated with a given trigger id. Next available id: 10',
})

export type GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequest = Schema.Schema.Type<
  typeof GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema
>

export const EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema = Schema.Struct({
  postToQueueWithTriggerIdRequest: Schema.optionalKey(
    GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema.annotate({
      description: 'Request to fire an event containing the SuspensionInfo message.',
    }),
  ),
  suspensionInfoEventParameterKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'In the fired event, set the SuspensionInfo message as the value for this key.',
    }),
  ),
})

export type EnterpriseCrmEventbusProtoCustomSuspensionRequest = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema
>

export const EnterpriseCrmEventbusProtoErrorDetailSchema = Schema.Struct({
  errorCode: Schema.optionalKey(
    CrmlogErrorCodeSchema.annotate({
      description: 'The associated error-code, which can be a common or internal code.',
    }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full text of the error message, including any parameters that were thrown along with the exception.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARN', 'INFO']).annotate({
      description: 'The severity of the error: ERROR|WARN|INFO.',
    }),
  ),
  taskNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The task try-number, in which, the error occurred. If zero, the error happened at the event level.',
    }),
  ),
}).annotate({
  description: 'An error, warning, or information message associated with a workflow.',
})

export type EnterpriseCrmEventbusProtoErrorDetail = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoErrorDetailSchema
>

export const EnterpriseCrmEventbusProtoPropertyEntrySchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Key is used to retrieve the corresponding property value. This should be unique for a given fired event. The Tasks should be aware of the keys used while firing the events for them to be able to retrieve the values.',
    }),
  ),
  value: Schema.optionalKey(
    EnterpriseCrmEventbusProtoValueTypeSchema.annotate({
      description:
        'Values for the defined keys. Each value can either be string, int, double or any proto message.',
    }),
  ),
}).annotate({ description: 'Key-value pair of EventBus property.' })

export type EnterpriseCrmEventbusProtoPropertyEntry = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoPropertyEntrySchema
>

export const EnterpriseCrmEventbusProtoEventBusPropertiesSchema = Schema.Struct({
  properties: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoPropertyEntrySchema).annotate({
      description: 'An unordered list of property entries.',
    }),
  ),
}).annotate({
  description:
    'LINT.IfChange This message is used for storing key value pair properties for each Event / Task in the EventBus.',
})

export type EnterpriseCrmEventbusProtoEventBusProperties = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoEventBusPropertiesSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema = Schema.Struct(
  {
    endTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The end time of the event execution for current attempt.',
      }),
    ),
    startTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The start time of the event execution for current attempt. This could be in the future if it's been scheduled.",
      }),
    ),
  },
)

export type EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStats = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema =
  Schema.Struct({
    eventAttemptNum: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'the event attempt number this snapshot belongs to.',
      }),
    ),
    taskAttemptNum: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'the task attempt number this snapshot belongs to. Could be empty.',
      }),
    ),
    taskLabel: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the task label associated with this snapshot. Could be empty.',
      }),
    ),
    taskName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the task name associated with this snapshot. Could be empty.',
      }),
    ),
    taskNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The task number associated with this snapshot. Could be empty.',
      }),
    ),
  })

export type EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadata =
  Schema.Schema.Type<
    typeof EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema
  >

export const EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end time of the task execution for current attempt.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The start time of the task execution for current attempt. This could be in the future if it's been scheduled.",
    }),
  ),
})

export type EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStats = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema
>

export const EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema = Schema.Struct({
  taskAttemptStats: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema),
  ),
  taskExecutionState: Schema.optionalKey(
    Schema.Literals([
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
  ),
  taskNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Pointer to the task config it used for execution.' }),
  ),
}).annotate({
  description: 'Contains the details of the execution of this task. Next available id: 11',
})

export type EnterpriseCrmEventbusProtoTaskExecutionDetails = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema = Schema.Struct({
  checkpointTaskNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates "right after which checkpoint task\'s execution" this snapshot is taken.',
    }),
  ),
  conditionResults: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoConditionResultSchema).annotate({
      description: 'All of the computed conditions that been calculated.',
    }),
  ),
  diffParams: Schema.optionalKey(
    EnterpriseCrmEventbusProtoEventParametersSchema.annotate({
      description: 'The parameters in Event object that differs from last snapshot.',
    }),
  ),
  eventExecutionInfoId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Points to the event execution info this snapshot belongs to.',
    }),
  ),
  eventExecutionSnapshotId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Auto-generated. Used as primary key for EventExecutionSnapshots table.',
    }),
  ),
  eventExecutionSnapshotMetadata: Schema.optionalKey(
    EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema,
  ),
  eventParams: Schema.optionalKey(
    EnterpriseCrmEventbusProtoEventParametersSchema.annotate({
      description: 'The parameters in Event object.',
    }),
  ),
  exceedMaxSize: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'indicate whether snapshot exceeded maximum size before clean up',
    }),
  ),
  snapshotTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates when this snapshot is taken.' }),
  ),
  taskExecutionDetails: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema).annotate({
      description: 'All of the task execution details at the given point of time.',
    }),
  ),
  taskName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The task name associated with this snapshot. Could be empty.',
    }),
  ),
}).annotate({
  description:
    'Contains the snapshot of the event execution for a given checkpoint. Next available id: 13',
})

export type EnterpriseCrmEventbusProtoEventExecutionSnapshot = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionDetailsSchema = Schema.Struct({
  eventAttemptStats: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema),
  ),
  eventExecutionSnapshot: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema),
  ),
  eventExecutionState: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'ON_HOLD',
      'IN_PROCESS',
      'SUCCEEDED',
      'FAILED',
      'CANCELED',
      'RETRY_ON_HOLD',
      'SUSPENDED',
    ]),
  ),
  eventRetriesFromBeginningCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicates the number of times the execution has restarted from the beginning.',
    }),
  ),
  logFilePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'The log file path (aka. cns address) for this event.' }),
  ),
  networkAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The network address (aka. bns address) that indicates where the event executor is running.',
    }),
  ),
  nextExecutionTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Next scheduled execution time in case the execution status was RETRY_ON_HOLD.',
    }),
  ),
  ryeLockUnheldCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Used internally and shouldn't be exposed to users. A counter for the cron job to record how many times this event is in in_process state but don't have a lock consecutively/",
    }),
  ),
}).annotate({
  description:
    'Contains the details of the execution info of this event: this includes the tasks execution details plus the event execution statistics. Next available id: 10',
})

export type EnterpriseCrmEventbusProtoEventExecutionDetails = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoEventExecutionDetailsSchema
>

export const EnterpriseCrmEventbusProtoExecutionTraceInfoSchema = Schema.Struct({
  parentEventExecutionInfoId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Parent event execution info id that triggers the current execution through SubWorkflowExecutorTask.',
    }),
  ),
  traceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to aggregate ExecutionTraceInfo.' }),
  ),
}).annotate({
  description:
    'Message that helps aggregate all sub-executions triggered by one execution and keeps track of child-parent relationships.',
})

export type EnterpriseCrmEventbusProtoExecutionTraceInfo = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoExecutionTraceInfoSchema
>

export const EnterpriseCrmEventbusProtoExternalTrafficSchema = Schema.Struct({
  gcpProjectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'User’s GCP project id the traffic is referring to.' }),
  ),
  gcpProjectNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User’s GCP project number the traffic is referring to.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: "Location for the user's request." }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['SOURCE_UNSPECIFIED', 'APIGEE', 'SECURITY']).annotate({
      description:
        'LINT.ThenChange(//depot/google3/enterprise/crm/eventbus/proto/product.proto:product, //depot/google3/java/com/google/enterprise/crm/integrationplatform/api/utils/ConverterUtils.java:source_to_product)',
    }),
  ),
}).annotate({ description: 'Represents external traffic type and id.' })

export type EnterpriseCrmEventbusProtoExternalTraffic = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoExternalTrafficSchema
>

export const EnterpriseCrmEventbusProtoFailurePolicySchema = Schema.Struct({
  intervalInSeconds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_WORKFLOW_WITH_BACKOFF. Defines the initial interval for backoff.',
    }),
  ),
  maxNumRetries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_WORKFLOW_WITH_BACKOFF. Defines the number of times the task will be retried if failed.',
    }),
  ),
  retryStrategy: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'IGNORE',
      'NONE',
      'FATAL',
      'FIXED_INTERVAL',
      'LINEAR_BACKOFF',
      'EXPONENTIAL_BACKOFF',
      'RESTART_WORKFLOW_WITH_BACKOFF',
    ]).annotate({ description: 'Defines what happens to the task upon failure.' }),
  ),
}).annotate({
  description:
    'Policy that defines the task retry logic and failure type. If no FailurePolicy is defined for a task, all its dependent tasks will not be executed (i.e, a `retry_strategy` of NONE will be applied).',
})

export type EnterpriseCrmEventbusProtoFailurePolicy = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoFailurePolicySchema
>

export const EnterpriseCrmEventbusProtoFieldSchema = Schema.Struct({
  cardinality: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'OPTIONAL']).annotate({
      description:
        'By default, if the cardinality is unspecified the field is considered required while mapping.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    EnterpriseCrmEventbusProtoParameterValueTypeSchema.annotate({
      description:
        'This holds the default values for the fields. This value is supplied by user so may or may not contain PII or SPII data.',
    }),
  ),
  fieldType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Specifies the data type of the field.' }),
  ),
  protoDefPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The fully qualified proto name (e.g. enterprise.crm.storage.Account). Required for output field of type PROTO_VALUE or PROTO_ARRAY. For e.g., if input field_type is BYTES and output field_type is PROTO_VALUE, then fully qualified proto type url should be provided to parse the input bytes. If field_type is *_ARRAY, then all the converted protos are of the same type.',
    }),
  ),
  referenceKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This holds the reference key of the workflow or task parameter. 1. Any workflow parameter, for e.g. $workflowParam1$. 2. Any task input or output parameter, for e.g. $task1_param1$. 3. Any workflow or task parameters with subfield references, for e.g., $task1_param1.employee.id$',
    }),
  ),
  transformExpression: Schema.optionalKey(
    EnterpriseCrmEventbusProtoTransformExpressionSchema.annotate({
      description:
        "This is the transform expression to fetch the input field value. for e.g. $param1$.CONCAT('test'). Keep points - 1. Only input field can have a transform expression. 2. If a transform expression is provided, reference_key will be ignored. 3. If no value is returned after evaluation of transform expression, default_value can be mapped if provided. 4. The field_type should be the type of the final object returned after the transform expression is evaluated. Scrubs the transform expression before logging as value provided by user so may or may not contain PII or SPII data.",
    }),
  ),
}).annotate({ description: 'Information about the value and type of the field.' })

export type EnterpriseCrmEventbusProtoField = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoFieldSchema
>

export const EnterpriseCrmEventbusProtoMappedFieldSchema = Schema.Struct({
  inputField: Schema.optionalKey(
    EnterpriseCrmEventbusProtoFieldSchema.annotate({
      description: 'The input field being mapped from.',
    }),
  ),
  outputField: Schema.optionalKey(
    EnterpriseCrmEventbusProtoFieldSchema.annotate({
      description: 'The output field being mapped to.',
    }),
  ),
}).annotate({ description: 'Mapped field is a pair of input field and output field.' })

export type EnterpriseCrmEventbusProtoMappedField = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoMappedFieldSchema
>

export const EnterpriseCrmEventbusProtoFieldMappingConfigSchema = Schema.Struct({
  mappedFields: Schema.optionalKey(Schema.Array(EnterpriseCrmEventbusProtoMappedFieldSchema)),
}).annotate({
  description:
    'Field Mapping Config to map multiple output fields values from input fields values.',
})

export type EnterpriseCrmEventbusProtoFieldMappingConfig = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoFieldMappingConfigSchema
>

export const EnterpriseCrmEventbusProtoLoopMetadataSchema = Schema.Struct({
  currentIterationCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Starting from 1, not 0.' }),
  ),
  currentIterationDetail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Needs to be set by the loop impl class before each iteration. The abstract loop class will append the request and response to it. Eg. The foreach Loop will clean up and set it as the current iteration element at the start of each loop. The post request and response will be appended to the value once they are available.',
    }),
  ),
  errorMsg: Schema.optionalKey(
    Schema.String.annotate({ description: 'Add the error message when loops fail.' }),
  ),
  failureLocation: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'SUBWORKFLOW',
      'PARAM_OVERRIDING',
      'PARAM_AGGREGATING',
      'SETTING_ITERATION_ELEMENT',
      'GETTING_LIST_TO_ITERATE',
      'CONDITION_EVALUATION',
      'BUILDING_REQUEST',
    ]).annotate({ description: 'Indicates where in the loop logic did it error out.' }),
  ),
})

export type EnterpriseCrmEventbusProtoLoopMetadata = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoLoopMetadataSchema
>

export const EnterpriseCrmEventbusProtoNextTaskSchema = Schema.Struct({
  combinedConditions: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoCombinedConditionSchema).annotate({
      description:
        'Combined condition for this task to become an eligible next task. Each of these combined_conditions are joined with logical OR. DEPRECATED: use `condition`',
    }),
  ),
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Standard filter expression for this task to become an eligible next task.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-provided description intended to give more business context about the next task edge or condition.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User-provided label that is attached to this edge in the UI.',
    }),
  ),
  taskConfigId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the next task.' })),
  taskNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Task number of the next task.' }),
  ),
}).annotate({
  description:
    'The task that is next in line to be executed, if the condition specified evaluated to true.',
})

export type EnterpriseCrmEventbusProtoNextTask = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoNextTaskSchema
>

export const EnterpriseCrmEventbusProtoNextTeardownTaskSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the next teardown task.' }),
  ),
}).annotate({
  description:
    'The teardown task that is next in line to be executed. We support only sequential execution of teardown tasks (i.e. no branching).',
})

export type EnterpriseCrmEventbusProtoNextTeardownTask = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoNextTeardownTaskSchema
>

export const EnterpriseCrmEventbusProtoNodeIdentifierSchema = Schema.Struct({
  elementIdentifier: Schema.optionalKey(
    Schema.String.annotate({ description: 'Configuration of the edge.' }),
  ),
  elementType: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_TYPE', 'TASK_CONFIG', 'TRIGGER_CONFIG']).annotate({
      description: 'Destination node where the edge ends. It can only be a task config.',
    }),
  ),
}).annotate({ description: 'Represents a node identifier (type + id). Next highest id: 3' })

export type EnterpriseCrmEventbusProtoNodeIdentifier = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoNodeIdentifierSchema
>

export const EnterpriseCrmEventbusProtoNotificationSchema = Schema.Struct({
  buganizerNotification: Schema.optionalKey(EnterpriseCrmEventbusProtoBuganizerNotificationSchema),
  emailAddress: Schema.optionalKey(EnterpriseCrmEventbusProtoAddressSchema),
  escalatorQueue: Schema.optionalKey(Schema.String),
  pubsubTopic: Schema.optionalKey(Schema.String),
  request: Schema.optionalKey(
    EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema.annotate({
      description:
        'If the out-of-the-box email/pubsub notifications are not suitable and custom logic is required, fire a workflow containing all info needed to notify users to resume execution.',
    }),
  ),
})

export type EnterpriseCrmEventbusProtoNotification = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoNotificationSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema = Schema.Struct({
  descriptivePhrase: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short phrase to describe what this parameter contains.',
    }),
  ),
  helpText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Detailed help text for this parameter containing information not provided elsewhere. For example, instructions on how to migrate from a deprecated parameter.',
    }),
  ),
  hideDefaultValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the default value is hidden in the UI.' }),
  ),
  inputDisplayOption: Schema.optionalKey(
    Schema.Literals(['DEFAULT', 'STRING_MULTI_LINE', 'NUMBER_SLIDER', 'BOOLEAN_TOGGLE']),
  ),
  isHidden: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this field is hidden in the UI.' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'A user-friendly label for the parameter.' }),
  ),
  parameterNameOption: Schema.optionalKey(
    Schema.Literals([
      'DEFAULT_NOT_PARAMETER_NAME',
      'IS_PARAMETER_NAME',
      'KEY_IS_PARAMETER_NAME',
      'VALUE_IS_PARAMETER_NAME',
    ]),
  ),
  subSectionLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-friendly label for subSection under which the parameter will be displayed.',
    }),
  ),
  uiPlaceholderText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Placeholder text which will appear in the UI input form for this parameter.',
    }),
  ),
})

export type EnterpriseCrmEventbusProtoParamSpecEntryConfig = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema = Schema.Struct({
  fullName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully-qualified proto name. This message, for example, would be "enterprise.crm.eventbus.proto.ParamSpecEntry.ProtoDefinition".',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: "Path to the proto file that contains the message type's definition.",
    }),
  ),
})

export type EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinition = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema =
  Schema.Struct({
    max: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The inclusive maximum of the acceptable range.' }),
    ),
    min: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The inclusive minimum of the acceptable range.' }),
    ),
  }).annotate({ description: 'Range used to validate doubles and floats.' })

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRange = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema = Schema.Struct({
  max: Schema.optionalKey(
    Schema.String.annotate({ description: 'The inclusive maximum of the acceptable range.' }),
  ),
  min: Schema.optionalKey(
    Schema.String.annotate({ description: 'The inclusive minimum of the acceptable range.' }),
  ),
}).annotate({ description: 'Range used to validate longs and ints.' })

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRange = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema =
  Schema.Struct({
    exclusive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the regex matcher is applied exclusively (if true, matching values will be rejected).',
      }),
    ),
    regex: Schema.optionalKey(
      Schema.String.annotate({ description: 'The regex applied to the input value(s).' }),
    ),
  }).annotate({ description: 'Rule used to validate strings.' })

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegex = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema = Schema.Struct({
  doubleRange: Schema.optionalKey(
    EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema,
  ),
  intRange: Schema.optionalKey(
    EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema,
  ),
  stringRegex: Schema.optionalKey(
    EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema,
  ),
})

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRule = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema
>

export const EnterpriseCrmEventbusProtoParameterMapFieldSchema = Schema.Struct({
  literalValue: Schema.optionalKey(
    EnterpriseCrmEventbusProtoParameterValueTypeSchema.annotate({
      description: 'Passing a literal value.',
    }),
  ),
  referenceKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Referencing one of the WF variables.' }),
  ),
}).annotate({ description: 'Field represents either the key or value in an entry.' })

export type EnterpriseCrmEventbusProtoParameterMapField = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoParameterMapFieldSchema
>

export const EnterpriseCrmEventbusProtoParameterMapEntrySchema = Schema.Struct({
  key: Schema.optionalKey(EnterpriseCrmEventbusProtoParameterMapFieldSchema),
  value: Schema.optionalKey(EnterpriseCrmEventbusProtoParameterMapFieldSchema),
}).annotate({ description: 'Entry is a pair of key and value.' })

export type EnterpriseCrmEventbusProtoParameterMapEntry = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoParameterMapEntrySchema
>

export const EnterpriseCrmEventbusProtoParameterMapSchema = Schema.Struct({
  entries: Schema.optionalKey(Schema.Array(EnterpriseCrmEventbusProtoParameterMapEntrySchema)),
  keyType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Option to specify key value type for all entries of the map. If provided then field types for all entries must conform to this.',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({
  description:
    'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
})

export type EnterpriseCrmEventbusProtoParameterMap = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoParameterMapSchema
>

export const EnterpriseCrmEventbusProtoScatterResponseSchema = Schema.Struct({
  errorMsg: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error message of the failure if applicable.' }),
  ),
  executionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The execution ids of each Subworkflow fired by this scatter.',
    }),
  ),
  isSuccessful: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If execution is sync, this is true if the execution passed and false if it failed. If the execution is async, this is true if the WF was fired off successfully, and false if it failed to execute. The success or failure of the subworkflows executed are not captured.',
    }),
  ),
  responseParams: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoParameterEntrySchema).annotate({
      description:
        'A list of all the response parameters in the aggregtorMap stored with the remapped key.',
    }),
  ),
  scatterElement: Schema.optionalKey(
    EnterpriseCrmEventbusProtoParameterValueTypeSchema.annotate({
      description: 'The element that was scattered for this execution.',
    }),
  ),
})

export type EnterpriseCrmEventbusProtoScatterResponse = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoScatterResponseSchema
>

export const EnterpriseCrmEventbusProtoSuccessPolicySchema = Schema.Struct({
  finalState: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'SUCCEEDED', 'SUSPENDED']).annotate({
      description: 'State to which the execution snapshot status will be set if the task succeeds.',
    }),
  ),
}).annotate({
  description: 'Policy that dictates the behavior for the task after it completes successfully.',
})

export type EnterpriseCrmEventbusProtoSuccessPolicy = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoSuccessPolicySchema
>

export const EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema = Schema.Struct({
  emailAddress: Schema.optionalKey(Schema.String),
  gaiaId: Schema.optionalKey(Schema.String),
})

export type EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentity = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema
>

export const EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema = Schema.Struct({
  gaiaIdentity: Schema.optionalKey(
    EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema.annotate({
      description: 'Represents a Gaia identity for a person or service account.',
    }),
  ),
  googleGroup: Schema.optionalKey(
    EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema,
  ),
  loasRole: Schema.optionalKey(Schema.String),
  mdbGroup: Schema.optionalKey(Schema.String),
}).annotate({ description: 'LINT.IfChange' })

export type EnterpriseCrmEventbusProtoSuspensionAuthPermissions = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema
>

export const EnterpriseCrmEventbusProtoSuspensionExpirationSchema = Schema.Struct({
  expireAfterMs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Milliseconds after which the suspension expires, if no action taken.',
    }),
  ),
  liftWhenExpired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the suspension will be REJECTED or LIFTED upon expiration. REJECTED is the default behavior.',
    }),
  ),
  remindAfterMs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Milliseconds after which the previous suspension action reminder, if any, is sent using the selected notification option, for a suspension which is still PENDING_UNSPECIFIED.',
    }),
  ),
})

export type EnterpriseCrmEventbusProtoSuspensionExpiration = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoSuspensionExpirationSchema
>

export const EnterpriseCrmEventbusProtoSuspensionConfigSchema = Schema.Struct({
  customMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional information to provide recipients of the suspension in addition to the resolution URL, typically containing relevant parameter values from the originating workflow.',
    }),
  ),
  notifications: Schema.optionalKey(Schema.Array(EnterpriseCrmEventbusProtoNotificationSchema)),
  suspensionExpiration: Schema.optionalKey(
    EnterpriseCrmEventbusProtoSuspensionExpirationSchema.annotate({
      description: 'Indicates the next steps when no external actions happen on the suspension.',
    }),
  ),
  whoMayResolve: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema).annotate({
      description: 'Identities able to resolve this suspension.',
    }),
  ),
})

export type EnterpriseCrmEventbusProtoSuspensionConfig = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoSuspensionConfigSchema
>

export const EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema = Schema.Struct({
  resolvedBy: Schema.optionalKey(Schema.String),
  resolvedByCpi: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
})

export type EnterpriseCrmEventbusProtoSuspensionResolutionInfoAudit = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema
>

export const EnterpriseCrmEventbusProtoSuspensionResolutionInfoSchema = Schema.Struct({
  audit: Schema.optionalKey(EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema),
  clientId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The event data user sends as request.' }),
  ),
  cloudKmsConfig: Schema.optionalKey(
    EnterpriseCrmEventbusProtoCloudKmsConfigSchema.annotate({
      description: 'KMS info, used by cmek/gmek integration',
    }),
  ),
  createdTimestamp: Schema.optionalKey(Schema.String.annotate({ description: 'Auto-generated.' })),
  encryptedSuspensionResolutionInfo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Encrypted SuspensionResolutionInfo' }),
  ),
  eventExecutionInfoId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. ID of the associated execution.' }),
  ),
  externalTraffic: Schema.optionalKey(
    EnterpriseCrmEventbusProtoExternalTrafficSchema.annotate({
      description: 'The origin of the suspension for periodic notifications.',
    }),
  ),
  lastModifiedTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto-generated.' }),
  ),
  product: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY']).annotate({
      description:
        'Which Google product the suspension belongs to. If not set, the suspension belongs to Integration Platform by default.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['PENDING_UNSPECIFIED', 'REJECTED', 'LIFTED', 'CANCELED']),
  ),
  suspensionConfig: Schema.optionalKey(EnterpriseCrmEventbusProtoSuspensionConfigSchema),
  suspensionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Primary key for the SuspensionResolutionInfoTable.' }),
  ),
  taskNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Task number of the associated SuspensionTask.',
    }),
  ),
  workflowName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the originating workflow.' }),
  ),
  wrappedDek: Schema.optionalKey(Schema.String.annotate({ description: 'Wrapped dek' })),
})

export type EnterpriseCrmEventbusProtoSuspensionResolutionInfo = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoSuspensionResolutionInfoSchema
>

export const EnterpriseCrmEventbusProtoTaskAlertConfigSchema = Schema.Struct({
  aggregationPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The period over which the metric value should be aggregated and evaluated. Format is , where integer should be a positive integer and unit should be one of (s,m,h,d,w) meaning (second, minute, hour, day, week).',
    }),
  ),
  alertDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this workflow alert.',
    }),
  ),
  alertName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A name to identify this alert. This will be displayed in the alert subject. If set, this name should be unique in within the scope of the containing workflow.',
    }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Client associated with this alert configuration. Must be a client enabled in one of the containing workflow's triggers.",
    }),
  ),
  durationThresholdMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Should be specified only for TASK_AVERAGE_DURATION and TASK_PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
    }),
  ),
  errorEnumList: Schema.optionalKey(EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema),
  metricType: Schema.optionalKey(
    Schema.Literals([
      'METRIC_TYPE_UNSPECIFIED',
      'TASK_ERROR_RATE',
      'TASK_WARNING_RATE',
      'TASK_RATE',
      'TASK_AVERAGE_DURATION',
      'TASK_PERCENTILE_DURATION',
    ]),
  ),
  numAggregationPeriods: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
    }),
  ),
  onlyFinalAttempt: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only count final task attempts, not retries.' }),
  ),
  playbookUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to a playbook for resolving the issue that triggered this alert.',
    }),
  ),
  thresholdType: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED_THRESHOLD_TYPE', 'EXPECTED_MIN', 'EXPECTED_MAX']).annotate({
      description:
        'The threshold type for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
    }),
  ),
  thresholdValue: Schema.optionalKey(
    EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema.annotate({
      description: 'The metric value, above or below which the alert should be triggered.',
    }),
  ),
  warningEnumList: Schema.optionalKey(EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema),
}).annotate({
  description:
    'Message to be used to configure alerting in the {@code TaskConfig} protos for tasks in an event.',
})

export type EnterpriseCrmEventbusProtoTaskAlertConfig = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoTaskAlertConfigSchema
>

export const EnterpriseCrmEventbusProtoTaskMetadataAdminSchema = Schema.Struct({
  googleGroupEmail: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Admins are owners of a Task, and have all permissions on a particular task identified by the task name. By default, Eventbus periodically scans all task metadata and syncs (adds) any new admins defined here to Zanzibar.',
})

export type EnterpriseCrmEventbusProtoTaskMetadataAdmin = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoTaskMetadataAdminSchema
>

export const EnterpriseCrmEventbusProtoTaskMetadataSchema = Schema.Struct({
  activeTaskName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The new task name to replace the current task if it is deprecated. Otherwise, it is the same as the current task name.',
    }),
  ),
  admins: Schema.optionalKey(Schema.Array(EnterpriseCrmEventbusProtoTaskMetadataAdminSchema)),
  category: Schema.optionalKey(
    Schema.Literals([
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
  ),
  codeSearchLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Code Search link to the Task Java file.' }),
  ),
  defaultJsonValidationOption: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED_JSON_VALIDATION_OPTION',
      'SKIP',
      'PRE_EXECUTION',
      'POST_EXECUTION',
      'PRE_POST_EXECUTION',
    ]).annotate({
      description:
        "Controls whether JSON workflow parameters are validated against provided schemas before and/or after this task's execution.",
    }),
  ),
  defaultSpec: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains the initial configuration of the task with default values set. For now, The string should be compatible to an ASCII-proto format.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'In a few sentences, describe the purpose and usage of the task.',
    }),
  ),
  descriptiveName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The string name to show on the task list on the Workflow editor screen. This should be a very short, one to two words name for the task. (e.g. "Send Mail")',
    }),
  ),
  docMarkdown: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Snippet of markdown documentation to embed in the RHP for this task.',
    }),
  ),
  externalCategory: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED_EXTERNAL_CATEGORY', 'CORE', 'CONNECTORS']),
  ),
  externalCategorySequence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Sequence with which the task in specific category to be displayed in task discovery panel for external users.',
    }),
  ),
  externalDocHtml: Schema.optionalKey(
    Schema.String.annotate({
      description: 'External-facing documention embedded in the RHP for this task.',
    }),
  ),
  externalDocLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Doc link for external-facing documentation (separate from g3doc).',
    }),
  ),
  externalDocMarkdown: Schema.optionalKey(
    Schema.String.annotate({ description: 'DEPRECATED: Use external_doc_html.' }),
  ),
  g3DocLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to the associated G3 Doc for the task if available',
    }),
  ),
  iconLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to gstatic image icon for this task. This icon shows up on the task list panel along with the task name in the Workflow Editor screen. Use the 24p, 2x, gray color icon image format.',
    }),
  ),
  isDeprecated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The deprecation status of the current task. Default value is false;',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The actual class name or the annotated name of the task. Task Author should initialize this field with value from the getName() method of the Task class.',
    }),
  ),
  standaloneExternalDocHtml: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'External-facing documention for standalone IP in pantheon embedded in the RHP for this task. Non null only if different from external_doc_html',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED_STATUS', 'DEFAULT_INACTIVE', 'ACTIVE']).annotate({
      description:
        'Allows author to indicate if the task is ready to use or not. If not set, then it will default to INACTIVE.',
    }),
  ),
  system: Schema.optionalKey(
    Schema.Literals([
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
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of tags that pertain to a particular task. This can be used to improve the searchability of tasks with several names ("REST Caller" vs. "Call REST Endpoint") or to help users find tasks based on related words.',
    }),
  ),
}).annotate({
  description: 'TaskMetadata are attributes that are associated to every common Task we have.',
})

export type EnterpriseCrmEventbusProtoTaskMetadata = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoTaskMetadataSchema
>

export const EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema = Schema.Struct({
  moduleId: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'ID of the config module.' }),
  ),
}).annotate({ description: 'Task author would use this type to configure a config module.' })

export type EnterpriseCrmEventbusProtoTaskUiModuleConfig = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema
>

export const EnterpriseCrmEventbusProtoTaskUiConfigSchema = Schema.Struct({
  taskUiModuleConfigs: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema).annotate({
      description: 'Configurations of included config modules.',
    }),
  ),
}).annotate({
  description:
    'Task authors would use this type to configure the UI for a particular task by specifying what UI config modules should be included to compose the UI. Learn more about config module framework:',
})

export type EnterpriseCrmEventbusProtoTaskUiConfig = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoTaskUiConfigSchema
>

export const EnterpriseCrmEventbusProtoTeardownTaskConfigSchema = Schema.Struct({
  creatorEmail: Schema.optionalKey(
    Schema.String.annotate({ description: "The creator's email address." }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Unique identifier of the teardown task within this Config. We use this field as the identifier to find next teardown tasks.',
    }),
  ),
  nextTeardownTask: Schema.optionalKey(EnterpriseCrmEventbusProtoNextTeardownTaskSchema),
  parameters: Schema.optionalKey(
    EnterpriseCrmEventbusProtoEventParametersSchema.annotate({
      description: 'The parameters the user can pass to this task.',
    }),
  ),
  properties: Schema.optionalKey(EnterpriseCrmEventbusProtoEventBusPropertiesSchema),
  teardownTaskImplementationClassName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Implementation class name.' }),
  ),
})

export type EnterpriseCrmEventbusProtoTeardownTaskConfig = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoTeardownTaskConfigSchema
>

export const EnterpriseCrmEventbusProtoTeardownSchema = Schema.Struct({
  teardownTaskConfigs: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoTeardownTaskConfigSchema).annotate({
      description: 'Required.',
    }),
  ),
})

export type EnterpriseCrmEventbusProtoTeardown = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoTeardownSchema
>

export const EnterpriseCrmEventbusProtoTriggerCriteriaSchema = Schema.Struct({
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. Standard filter expression, when true the workflow will be executed. If there's no trigger_criteria_task_implementation_class_name specified, the condition will be validated directly.",
    }),
  ),
  parameters: Schema.optionalKey(
    EnterpriseCrmEventbusProtoEventParametersSchema.annotate({
      description: 'Optional. To be used in TaskConfig for the implementation class.',
    }),
  ),
  triggerCriteriaTaskImplementationClassName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Implementation class name. The class should implement the “TypedTask” interface.',
    }),
  ),
})

export type EnterpriseCrmEventbusProtoTriggerCriteria = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoTriggerCriteriaSchema
>

export const EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema = Schema.Struct({
  aggregationPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For an EXPECTED_MIN threshold, this aggregation_period must be lesser than 24 hours.',
    }),
  ),
  alertDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this workflow alert.',
    }),
  ),
  alertName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A name to identify this alert. This will be displayed in the alert subject. If set, this name should be unique within the scope of the workflow.',
    }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client associated with this alert configuration.' }),
  ),
  durationThresholdMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Should be specified only for *AVERAGE_DURATION and *PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
    }),
  ),
  errorEnumList: Schema.optionalKey(EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema),
  metricType: Schema.optionalKey(
    Schema.Literals([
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
  ),
  numAggregationPeriods: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
    }),
  ),
  onlyFinalAttempt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For either events or tasks, depending on the type of alert, count only final attempts, not retries.',
    }),
  ),
  playbookUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to a playbook for resolving the issue that triggered this alert.',
    }),
  ),
  thresholdType: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED_THRESHOLD_TYPE', 'EXPECTED_MIN', 'EXPECTED_MAX']).annotate({
      description:
        'The threshold type, whether lower(expected_min) or upper(expected_max), for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
    }),
  ),
  thresholdValue: Schema.optionalKey(
    EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema.annotate({
      description: 'The metric value, above or below which the alert should be triggered.',
    }),
  ),
  warningEnumList: Schema.optionalKey(EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema),
}).annotate({
  description:
    'Message to be used to configure custom alerting in the {@code EventConfig} protos for an event.',
})

export type EnterpriseCrmEventbusProtoWorkflowAlertConfig = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema
>

export const EnterpriseCrmEventbusStatsDimensionsSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String),
  enumFilterType: Schema.optionalKey(
    Schema.Literals(['DEFAULT_INCLUSIVE', 'EXCLUSIVE']).annotate({
      description: 'Whether to include or exclude the enums matching the regex.',
    }),
  ),
  errorEnumString: Schema.optionalKey(Schema.String),
  retryAttempt: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'FINAL', 'RETRYABLE', 'CANCELED']),
  ),
  taskName: Schema.optionalKey(Schema.String),
  taskNumber: Schema.optionalKey(Schema.String),
  triggerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Stats have been or will be aggregated on set fields for any semantically-meaningful combination.',
    }),
  ),
  warningEnumString: Schema.optionalKey(Schema.String),
  workflowId: Schema.optionalKey(Schema.String),
  workflowName: Schema.optionalKey(Schema.String),
})

export type EnterpriseCrmEventbusStatsDimensions = Schema.Schema.Type<
  typeof EnterpriseCrmEventbusStatsDimensionsSchema
>

export const EnterpriseCrmEventbusStatsSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    EnterpriseCrmEventbusStatsDimensionsSchema.annotate({
      description: 'Dimensions that these stats have been aggregated on.',
    }),
  ),
  durationInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Average duration in seconds.' }),
  ),
  errorRate: Schema.optionalKey(Schema.Number.annotate({ description: 'Average error rate.' })),
  qps: Schema.optionalKey(Schema.Number.annotate({ description: 'Queries per second.' })),
  warningRate: Schema.optionalKey(Schema.Number.annotate({ description: 'Average warning rate.' })),
}).annotate({
  description: 'Stats for the requested dimensions: QPS, duration, and error/warning rate',
})

export type EnterpriseCrmEventbusStats = Schema.Schema.Type<typeof EnterpriseCrmEventbusStatsSchema>

export const EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema = Schema.Struct({
  booleanValues: Schema.optionalKey(Schema.Array(Schema.Boolean)),
})

export type EnterpriseCrmFrontendsEventbusProtoBooleanParameterArray = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema = Schema.Struct({
  doubleValues: Schema.optionalKey(Schema.Array(Schema.Number)),
})

export type EnterpriseCrmFrontendsEventbusProtoDoubleParameterArray = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema = Schema.Struct({
  intValues: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type EnterpriseCrmFrontendsEventbusProtoIntParameterArray = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema = Schema.Struct({
  protoValues: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ),
  ),
})

export type EnterpriseCrmFrontendsEventbusProtoProtoParameterArray = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema = Schema.Struct({
  objectValue: Schema.optionalKey(Schema.String),
})

export type EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameter = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema
>

export const EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema = Schema.Struct({
  stringValues: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type EnterpriseCrmFrontendsEventbusProtoStringParameterArray = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema = Schema.Struct({
  booleanArray: Schema.optionalKey(EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema),
  booleanValue: Schema.optionalKey(Schema.Boolean),
  doubleArray: Schema.optionalKey(EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema),
  doubleValue: Schema.optionalKey(Schema.Number),
  intArray: Schema.optionalKey(EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema),
  intValue: Schema.optionalKey(Schema.String),
  jsonValue: Schema.optionalKey(Schema.String),
  protoArray: Schema.optionalKey(EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema),
  protoValue: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ),
  ),
  serializedObjectValue: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema,
  ),
  stringArray: Schema.optionalKey(EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema),
  stringValue: Schema.optionalKey(Schema.String),
}).annotate({ description: 'To support various types of parameter values. Next available id: 14' })

export type EnterpriseCrmFrontendsEventbusProtoParameterValueType = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema = Schema.Struct({
  dataType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Explicitly getting the type of the parameter.' }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the workflow definition.',
    }),
  ),
  value: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema.annotate({
      description:
        'Values for the defined keys. Each value can either be string, int, double or any proto message.',
    }),
  ),
}).annotate({ description: 'Key-value pair of EventBus parameters.' })

export type EnterpriseCrmFrontendsEventbusProtoParameterEntry = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventParametersSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema).annotate({
      description:
        'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same workflow execution.',
    }),
  ),
}).annotate({
  description:
    'LINT.IfChange This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus. Please see',
})

export type EnterpriseCrmFrontendsEventbusProtoEventParameters = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoEventParametersSchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema = Schema.Struct({
  checkpointTaskNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates "right after which checkpoint task\'s execution" this snapshot is taken.',
    }),
  ),
  conditionResults: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoConditionResultSchema).annotate({
      description: 'All of the computed conditions that been calculated.',
    }),
  ),
  diffParams: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.annotate({
      description: 'The parameters in Event object that differs from last snapshot.',
    }),
  ),
  eventExecutionInfoId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Points to the event execution info this snapshot belongs to.',
    }),
  ),
  eventExecutionSnapshotId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Auto-generated. Used as primary key for EventExecutionSnapshots table.',
    }),
  ),
  eventExecutionSnapshotMetadata: Schema.optionalKey(
    EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema,
  ),
  eventParams: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.annotate({
      description: 'The parameters in Event object.',
    }),
  ),
  snapshotTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates when this snapshot is taken.' }),
  ),
  taskExecutionDetails: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema).annotate({
      description: 'All of the task execution details at the given point of time.',
    }),
  ),
  taskName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The task name associated with this snapshot. Could be empty.',
    }),
  ),
})

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshot = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema = Schema.Struct({
  eventAttemptStats: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema),
  ),
  eventExecutionSnapshot: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema).annotate({
      description:
        'After snapshot migration, this field will no longer be populated, but old execution snapshots will still be accessible.',
    }),
  ),
  eventExecutionState: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'ON_HOLD',
      'IN_PROCESS',
      'SUCCEEDED',
      'FAILED',
      'CANCELED',
      'RETRY_ON_HOLD',
      'SUSPENDED',
    ]).annotate({ description: 'The execution state of this event.' }),
  ),
  eventRetriesFromBeginningCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicates the number of times the execution has restarted from the beginning.',
    }),
  ),
  logFilePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'The log file path (aka. cns address) for this event.' }),
  ),
  networkAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The network address (aka. bns address) that indicates where the event executor is running.',
    }),
  ),
  nextExecutionTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Next scheduled execution time in case the execution status was RETRY_ON_HOLD.',
    }),
  ),
  ryeLockUnheldCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Used internally and shouldn't be exposed to users. A counter for the cron job to record how many times this event is in in_process state but don't have a lock consecutively/",
    }),
  ),
}).annotate({
  description:
    'Contains the details of the execution info of this event: this includes the tasks execution details plus the event execution statistics. Next available id: 10',
})

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionDetails = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The event data user sends as request.' }),
  ),
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'Auto-generated.' })),
  errorCode: Schema.optionalKey(
    CrmlogErrorCodeSchema.annotate({ description: 'Final error-code if event failed.' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoErrorDetailSchema).annotate({
      description:
        'Errors, warnings, and informationals associated with the workflow/task. The order in which the errors were added by the workflow/task is maintained.',
    }),
  ),
  eventExecutionDetails: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema.annotate({
      description: 'The execution info about this event.',
    }),
  ),
  eventExecutionInfoId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto-generated primary key.' }),
  ),
  executionTraceInfo: Schema.optionalKey(
    EnterpriseCrmEventbusProtoExecutionTraceInfoSchema.annotate({
      description: 'Execution trace info to aggregate parent-child executions.',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(Schema.String.annotate({ description: 'Auto-generated.' })),
  postMethod: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'POST',
      'POST_TO_QUEUE',
      'SCHEDULE',
      'POST_BY_EVENT_CONFIG_ID',
      'POST_WITH_EVENT_DETAILS',
    ]).annotate({ description: 'The ways user posts this event.' }),
  ),
  product: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY']).annotate({
      description:
        'Which Google product the execution_info belongs to. If not set, the execution_info belongs to Integration Platform by default.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. This is used to de-dup incoming request.' }),
  ),
  requestParams: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.annotate({
      description: 'Event parameters come in as part of the request.',
    }),
  ),
  responseParams: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.annotate({
      description: 'Event parameters come out as part of the response.',
    }),
  ),
  snapshotNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Workflow snapshot number.' }),
  ),
  tenant: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Tenant this event is created. Used to reschedule the event to correct tenant.',
    }),
  ),
  triggerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The trigger id of the workflow trigger config. If both trigger_id and client_id is present, the workflow is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
    }),
  ),
  workflowId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Pointer to the workflow it is executing.' }),
  ),
  workflowName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the workflow.' }),
  ),
  workflowRetryBackoffIntervalSeconds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time interval in seconds to schedule retry of workflow in manifold when workflow is already running',
    }),
  ),
}).annotate({
  description: 'Contains all the execution details for a workflow instance. Next available id: 24',
})

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionInfo = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema = Schema.Struct({
  className: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The FQCN of the Java object this represents. A string, for example, would be "java.lang.String". If this is "java.lang.Object", the parameter can be of any type.',
    }),
  ),
  collectionElementClassName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If it is a collection of objects, this would be the FCQN of every individual element in the collection. If this is "java.lang.Object", the parameter is a collection of any type.',
    }),
  ),
  config: Schema.optionalKey(
    EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema.annotate({
      description: 'Optional fields, such as help text and other useful info.',
    }),
  ),
  dataType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The data type of the parameter.' }),
  ),
  defaultValue: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema.annotate({
      description:
        'Default values for the defined keys. Each value can either be string, int, double or any proto message or a serialized object.',
    }),
  ),
  isDeprecated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, this entry is deprecated, so further use of this parameter should be prohibited.',
    }),
  ),
  isOutput: Schema.optionalKey(Schema.Boolean),
  jsonSchema: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the data_type is JSON_VALUE, then this will define its schema.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Key is used to retrieve the corresponding parameter value. This should be unique for a given task. These parameters must be predefined in the workflow definition.',
    }),
  ),
  protoDef: Schema.optionalKey(
    EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema.annotate({
      description: 'Populated if this represents a proto or proto array.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set, the user must provide an input value for this parameter.',
    }),
  ),
  validationRule: Schema.optionalKey(
    EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema.annotate({
      description:
        'Rule used to validate inputs (individual values and collection elements) for this parameter.',
    }),
  ),
}).annotate({ description: 'Key-value pair of EventBus task parameters. Next id: 13' })

export type EnterpriseCrmFrontendsEventbusProtoParamSpecEntry = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema),
  ),
})

export type EnterpriseCrmFrontendsEventbusProtoParamSpecsMessage = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema = Schema.Struct({
  literalValue: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema.annotate({
      description: 'Passing a literal value.',
    }),
  ),
  referenceKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Referencing one of the WF variables.' }),
  ),
}).annotate({ description: 'Field represents either the key or value in an entry.' })

export type EnterpriseCrmFrontendsEventbusProtoParameterMapField = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema = Schema.Struct({
  key: Schema.optionalKey(EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema),
  value: Schema.optionalKey(EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema),
}).annotate({ description: 'Entry is a pair of key and value.' })

export type EnterpriseCrmFrontendsEventbusProtoParameterMapEntry = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterMapSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema),
  ),
  keyType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Option to specify key value type for all entries of the map. If provided then field types for all entries must conform to this.',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({
  description:
    'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
})

export type EnterpriseCrmFrontendsEventbusProtoParameterMap = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapSchema
>

export const EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema = Schema.Struct({
  parameters: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.annotate({
      description: 'Optional. The customized parameters the user can pass to this task.',
    }),
  ),
  rollbackTaskImplementationClassName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. This is the name of the task that needs to be executed upon rollback of this task.',
    }),
  ),
  taskNumbersToRollback: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. These are the tasks numbers of the tasks whose `rollback_strategy.rollback_task_implementation_class_name` needs to be executed upon failure of this task.',
    }),
  ),
}).annotate({ description: 'Next available id: 4' })

export type EnterpriseCrmFrontendsEventbusProtoRollbackStrategy = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema
>

export const EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema = Schema.Struct({
  disabledForVpcSc: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the task has conflict with vpcsc' }),
  ),
  metadata: Schema.optionalKey(
    EnterpriseCrmEventbusProtoTaskMetadataSchema.annotate({
      description: 'Metadata inclueds the task name, author and so on.',
    }),
  ),
  paramSpecs: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema.annotate({
      description:
        'Declarations for inputs/outputs for a TypedTask. This is also associated with the METADATA mask.',
    }),
  ),
  stats: Schema.optionalKey(
    EnterpriseCrmEventbusStatsSchema.annotate({
      description: 'Deprecated - statistics from the Monarch query.',
    }),
  ),
  taskType: Schema.optionalKey(
    Schema.Literals(['TASK', 'ASIS_TEMPLATE', 'IO_TEMPLATE']).annotate({
      description: 'Defines the type of the task',
    }),
  ),
  uiConfig: Schema.optionalKey(
    EnterpriseCrmEventbusProtoTaskUiConfigSchema.annotate({
      description: 'UI configuration for this task Also associated with the METADATA mask.',
    }),
  ),
}).annotate({
  description: "Contains a task's metadata and associated information. Next available id: 7",
})

export type EnterpriseCrmFrontendsEventbusProtoTaskEntity = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema
>

export const EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema = Schema.Struct({
  alertConfigs: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoTaskAlertConfigSchema).annotate({
      description:
        'Alert configurations on error rate, warning rate, number of runs, durations, etc.',
    }),
  ),
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'Auto-generated.' })),
  creatorEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: "The creator's email address. Auto-generated from the user's email.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-provided description intended to give more business context about the task.',
    }),
  ),
  disableStrictTypeValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If this config contains a TypedTask, allow validation to succeed if an input is read from the output of another TypedTask whose output type is declared as a superclass of the requested input type. For instance, if the previous task declares an output of type Message, any task with this flag enabled will pass validation when attempting to read any proto Message type from the resultant Event parameter.',
    }),
  ),
  errorCatcherId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
    }),
  ),
  externalTaskType: Schema.optionalKey(
    Schema.Literals(['EXTERNAL_TASK_TYPE_UNSPECIFIED', 'NORMAL_TASK', 'ERROR_TASK']),
  ),
  failurePolicy: Schema.optionalKey(
    EnterpriseCrmEventbusProtoFailurePolicySchema.annotate({
      description:
        'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for asynchronous calls to Eventbus alone (Post To Queue, Schedule etc.).',
    }),
  ),
  incomingEdgeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of edges leading into this TaskConfig.',
    }),
  ),
  jsonValidationOption: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED_JSON_VALIDATION_OPTION',
      'SKIP',
      'PRE_EXECUTION',
      'POST_EXECUTION',
      'PRE_POST_EXECUTION',
    ]).annotate({
      description: 'If set, overrides the option configured in the Task implementation class.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User-provided label that is attached to this TaskConfig in the UI.',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(Schema.String.annotate({ description: 'Auto-generated.' })),
  nextTasks: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoNextTaskSchema).annotate({
      description:
        'The set of tasks that are next in line to be executed as per the execution graph defined for the parent event, specified by `event_config_id`. Each of these next tasks are executed only if the condition associated with them evaluates to true.',
    }),
  ),
  nextTasksExecutionPolicy: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH']).annotate({
      description:
        'The policy dictating the execution of the next set of tasks for the current task.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema).annotate({
      description: 'The customized parameters the user can pass to this task.',
    }),
  ),
  position: Schema.optionalKey(
    EnterpriseCrmEventbusProtoCoordinateSchema.annotate({
      description:
        'Optional. Informs the front-end application where to draw this task config on the UI.',
    }),
  ),
  precondition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Standard filter expression evaluated before execution. Independent of other conditions and tasks. Can be used to enable rollout. e.g. "rollout(5)" will only allow 5% of incoming traffic to task.',
    }),
  ),
  preconditionLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. User-provided label that is attached to precondition in the UI.',
    }),
  ),
  rollbackStrategy: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema.annotate({
      description:
        'Optional. Contains information about what needs to be done upon failure (either a permanent error or after it has been retried too many times).',
    }),
  ),
  successPolicy: Schema.optionalKey(
    EnterpriseCrmEventbusProtoSuccessPolicySchema.annotate({
      description: 'Determines what action to take upon successful task completion.',
    }),
  ),
  synchronousCallFailurePolicy: Schema.optionalKey(
    EnterpriseCrmEventbusProtoFailurePolicySchema.annotate({
      description:
        'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for synchronous calls to Eventbus alone (Post).',
    }),
  ),
  taskEntity: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema.annotate({
      description: 'Copy of the task entity that this task config is an instance of.',
    }),
  ),
  taskExecutionStrategy: Schema.optionalKey(
    Schema.Literals([
      'WHEN_ALL_SUCCEED',
      'WHEN_ANY_SUCCEED',
      'WHEN_ALL_TASKS_AND_CONDITIONS_SUCCEED',
    ]).annotate({ description: 'The policy dictating the execution strategy of this task.' }),
  ),
  taskName: Schema.optionalKey(Schema.String.annotate({ description: 'The name for the task.' })),
  taskNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'REQUIRED: the identifier of this task within its parent event config, specified by the client. This should be unique among all the tasks belong to the same event config. We use this field as the identifier to find next tasks (via field `next_tasks.task_number`).',
    }),
  ),
  taskSpec: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string template that allows user to configure task parameters (with either literal default values or tokens which will be resolved at execution time) for the task. It will eventually replace the old "parameters" field.',
    }),
  ),
  taskTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Used to define task-template name if task is of type task-template',
    }),
  ),
  taskType: Schema.optionalKey(
    Schema.Literals(['TASK', 'ASIS_TEMPLATE', 'IO_TEMPLATE']).annotate({
      description: 'Defines the type of the task',
    }),
  ),
}).annotate({
  description:
    'The task configuration details. This is not the implementation of Task. There might be multiple TaskConfigs for the same Task.',
})

export type EnterpriseCrmFrontendsEventbusProtoTaskConfig = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema
>

export const EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema = Schema.Struct({
  alertConfig: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema).annotate({
      description:
        'An alert threshold configuration for the [trigger + client + workflow] tuple. If these values are not specified in the trigger config, default values will be populated by the system. Note that there must be exactly one alert threshold configured per [client + trigger + workflow] when published.',
    }),
  ),
  cloudSchedulerConfig: Schema.optionalKey(EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-provided description intended to give more business context about the task.',
    }),
  ),
  enabledClients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The list of client ids which are enabled to execute the workflow using this trigger. In other words, these clients have the workflow execution privledges for this trigger. For API trigger, the client id in the incoming request is validated against the list of enabled clients. For non-API triggers, one workflow execution is triggered on behalf of each enabled client.',
    }),
  ),
  errorCatcherId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user created label for a particular trigger.' }),
  ),
  nextTasksExecutionPolicy: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH']).annotate({
      description: 'Dictates how next tasks will be executed.',
    }),
  ),
  pauseWorkflowExecutions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If set to true, any upcoming requests for this trigger config will be paused and the executions will be resumed later when the flag is reset. The workflow to which this trigger config belongs has to be in ACTIVE status for the executions to be paused or resumed.',
    }),
  ),
  position: Schema.optionalKey(
    EnterpriseCrmEventbusProtoCoordinateSchema.annotate({
      description:
        'Optional. Informs the front-end application where to draw this trigger config on the UI.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Configurable properties of the trigger, not to be confused with workflow parameters. E.g. "name" is a property for API triggers and "subscription" is a property for Cloud Pubsub triggers.',
    }),
  ),
  startTasks: Schema.optionalKey(
    Schema.Array(EnterpriseCrmEventbusProtoNextTaskSchema).annotate({
      description:
        'Set of tasks numbers from where the workflow execution is started by this trigger. If this is empty, then workflow is executed with default start tasks. In the list of start tasks, none of two tasks can have direct ancestor-descendant relationships (i.e. in a same workflow execution graph).',
    }),
  ),
  triggerCriteria: Schema.optionalKey(
    EnterpriseCrmEventbusProtoTriggerCriteriaSchema.annotate({
      description:
        'Optional. When set, Eventbus will run the task specified in the trigger_criteria and validate the result using the trigger_criteria.condition, and only execute the workflow when result is true.',
    }),
  ),
  triggerId: Schema.optionalKey(Schema.String.annotate({ description: 'The backend trigger ID.' })),
  triggerNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A number to uniquely identify each trigger config within the workflow on UI.',
    }),
  ),
  triggerType: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({ description: 'Configuration detail of a trigger. Next available id: 19' })

export type EnterpriseCrmFrontendsEventbusProtoTriggerConfig = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema
>

type EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntryType = {
  attributes?: Schema.Schema.Type<typeof EnterpriseCrmEventbusProtoAttributesSchema>
  children?: readonly EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntryType[]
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
  defaultValue?: Schema.Schema.Type<
    typeof EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema
  >
  inOutType?: 'IN_OUT_TYPE_UNSPECIFIED' | 'IN' | 'OUT' | 'IN_OUT'
  isTransient?: boolean
  jsonSchema?: string
  key?: string
  name?: string
  producedBy?: Schema.Schema.Type<typeof EnterpriseCrmEventbusProtoNodeIdentifierSchema>
  producer?: string
  protoDefName?: string
  protoDefPath?: string
}

export const EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema: Schema.Codec<
  EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntryType,
  unknown
> = Schema.Struct({
  attributes: Schema.optionalKey(
    EnterpriseCrmEventbusProtoAttributesSchema.annotate({
      description: 'Metadata information about the parameters.',
    }),
  ),
  children: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(() => EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema),
    ).annotate({
      description:
        'Child parameters nested within this parameter. This field only applies to protobuf parameters',
    }),
  ),
  dataType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The data type of the parameter.' }),
  ),
  defaultValue: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema.annotate({
      description:
        'Default values for the defined keys. Each value can either be string, int, double or any proto message or a serialized object.',
    }),
  ),
  inOutType: Schema.optionalKey(
    Schema.Literals(['IN_OUT_TYPE_UNSPECIFIED', 'IN', 'OUT', 'IN_OUT']).annotate({
      description: 'Specifies the input/output type for the parameter.',
    }),
  ),
  isTransient: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this parameter is a transient parameter.' }),
  ),
  jsonSchema: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This schema will be used to validate runtime JSON-typed values of this parameter.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the workflow definition.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (without prefix) to be displayed in the UI for this parameter. E.g. if the key is "foo.bar.myName", then the name would be "myName".',
    }),
  ),
  producedBy: Schema.optionalKey(
    EnterpriseCrmEventbusProtoNodeIdentifierSchema.annotate({
      description:
        'The identifier of the node (TaskConfig/TriggerConfig) this parameter was produced by, if it is a transient param or a copy of an input param.',
    }),
  ),
  producer: Schema.optionalKey(Schema.String),
  protoDefName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the protobuf type if the parameter has a protobuf data type.',
    }),
  ),
  protoDefPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the data type is of type proto or proto array, this field needs to be populated with the fully qualified proto name. This message, for example, would be "enterprise.crm.frontends.eventbus.proto.WorkflowParameterEntry".',
    }),
  ),
})

export type EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntry = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema).annotate({
      description:
        'Parameters are a part of Event and can be used to communiticate between different tasks that are part of the same workflow execution.',
    }),
  ),
}).annotate({
  description:
    "LINT.IfChange This is the frontend version of WorkflowParameters. It's exactly like the backend version except that instead of flattening protobuf parameters and treating every field and subfield of a protobuf parameter as a separate parameter, the fields/subfields of a protobuf parameter will be nested as \"children\" (see 'children' field below) parameters of the parent parameter. Please refer to enterprise/crm/eventbus/proto/workflow_parameters.proto for more information about WorkflowParameters.",
})

export type EnterpriseCrmFrontendsEventbusProtoWorkflowParameters = Schema.Schema.Type<
  typeof EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema
>

export const GoogleCloudConnectorsV1SecretSchema = Schema.Struct({
  secretVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the secret version in the format, format as: `projects/*/secrets/*/versions/*`.',
    }),
  ),
}).annotate({ description: 'Secret provides a reference to entries in Secret Manager.' })

export type GoogleCloudConnectorsV1Secret = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1SecretSchema
>

export const GoogleCloudConnectorsV1ConfigVariableSchema = Schema.Struct({
  boolValue: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Value is a bool.' })),
  intValue: Schema.optionalKey(Schema.String.annotate({ description: 'Value is an integer' })),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Key of the config variable.' })),
  secretValue: Schema.optionalKey(
    GoogleCloudConnectorsV1SecretSchema.annotate({ description: 'Value is a secret.' }),
  ),
  stringValue: Schema.optionalKey(Schema.String.annotate({ description: 'Value is a string.' })),
}).annotate({
  description:
    'ConfigVariable represents a configuration variable present in a Connection. or AuthConfig.',
})

export type GoogleCloudConnectorsV1ConfigVariable = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1ConfigVariableSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema = Schema.Struct({
  authCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Authorization code to be exchanged for access and refresh tokens.',
    }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client ID for user-provided OAuth app.' }),
  ),
  clientSecret: Schema.optionalKey(
    GoogleCloudConnectorsV1SecretSchema.annotate({
      description: 'Client secret for user-provided OAuth app.',
    }),
  ),
  enablePkce: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to enable PKCE when the user performs the auth code flow.',
    }),
  ),
  pkceVerifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PKCE verifier to be used during the auth code exchange.',
    }),
  ),
  redirectUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Redirect URI to be provided during the auth code exchange.',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Scopes the connection will request when the user performs the auth code flow.',
    }),
  ),
}).annotate({
  description:
    'Parameters to support Oauth 2.0 Auth Code Grant Authentication. See https://www.rfc-editor.org/rfc/rfc6749#section-1.3.1 for more details.',
})

export type GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlow = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String.annotate({ description: 'The client identifier.' })),
  clientSecret: Schema.optionalKey(
    GoogleCloudConnectorsV1SecretSchema.annotate({
      description: 'Secret version reference containing the client secret.',
    }),
  ),
}).annotate({
  description:
    'Parameters to support Oauth 2.0 Client Credentials Grant Authentication. See https://tools.ietf.org/html/rfc6749#section-1.3.4 for more details.',
})

export type GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentials = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema = Schema.Struct({
  audience: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value for the "aud" claim.' }),
  ),
  issuer: Schema.optionalKey(Schema.String.annotate({ description: 'Value for the "iss" claim.' })),
  subject: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value for the "sub" claim.' }),
  ),
}).annotate({ description: 'JWT claims used for the jwt-bearer authorization grant.' })

export type GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaims = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema = Schema.Struct({
  clientKey: Schema.optionalKey(
    GoogleCloudConnectorsV1SecretSchema.annotate({
      description:
        'Secret version reference containing a PKCS#8 PEM-encoded private key associated with the Client Certificate. This private key will be used to sign JWTs used for the jwt-bearer authorization grant. Specified in the form as: `projects/*/secrets/*/versions/*`.',
    }),
  ),
  jwtClaims: Schema.optionalKey(
    GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema.annotate({
      description: 'JwtClaims providers fields to generate the token.',
    }),
  ),
}).annotate({
  description:
    'Parameters to support JSON Web Token (JWT) Profile for Oauth 2.0 Authorization Grant based authentication. See https://tools.ietf.org/html/rfc7523 for more details.',
})

export type GoogleCloudConnectorsV1AuthConfigOauth2JwtBearer = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema
>

export const GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema = Schema.Struct({
  certType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Format of SSH Client cert.' }),
  ),
  sshClientCert: Schema.optionalKey(
    GoogleCloudConnectorsV1SecretSchema.annotate({
      description: 'SSH Client Cert. It should contain both public and private key.',
    }),
  ),
  sshClientCertPass: Schema.optionalKey(
    GoogleCloudConnectorsV1SecretSchema.annotate({
      description: 'Password (passphrase) for ssh client certificate if it has one.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user account used to authenticate.' }),
  ),
}).annotate({ description: 'Parameters to support Ssh public key Authentication.' })

export type GoogleCloudConnectorsV1AuthConfigSshPublicKey = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema
>

export const GoogleCloudConnectorsV1AuthConfigUserPasswordSchema = Schema.Struct({
  password: Schema.optionalKey(
    GoogleCloudConnectorsV1SecretSchema.annotate({
      description: 'Secret version reference containing the password.',
    }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'Username.' })),
}).annotate({ description: 'Parameters to support Username and Password Authentication.' })

export type GoogleCloudConnectorsV1AuthConfigUserPassword = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1AuthConfigUserPasswordSchema
>

export const GoogleCloudConnectorsV1AuthConfigSchema = Schema.Struct({
  additionalVariables: Schema.optionalKey(
    Schema.Array(GoogleCloudConnectorsV1ConfigVariableSchema).annotate({
      description: 'List containing additional auth configs.',
    }),
  ),
  authType: Schema.optionalKey(
    Schema.Literals([
      'AUTH_TYPE_UNSPECIFIED',
      'USER_PASSWORD',
      'OAUTH2_JWT_BEARER',
      'OAUTH2_CLIENT_CREDENTIALS',
      'SSH_PUBLIC_KEY',
      'OAUTH2_AUTH_CODE_FLOW',
    ]).annotate({ description: 'The type of authentication configured.' }),
  ),
  oauth2AuthCodeFlow: Schema.optionalKey(
    GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema.annotate({
      description: 'Oauth2AuthCodeFlow.',
    }),
  ),
  oauth2ClientCredentials: Schema.optionalKey(
    GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema.annotate({
      description: 'Oauth2ClientCredentials.',
    }),
  ),
  oauth2JwtBearer: Schema.optionalKey(
    GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema.annotate({
      description: 'Oauth2JwtBearer.',
    }),
  ),
  sshPublicKey: Schema.optionalKey(
    GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema.annotate({
      description: 'SSH Public Key.',
    }),
  ),
  userPassword: Schema.optionalKey(
    GoogleCloudConnectorsV1AuthConfigUserPasswordSchema.annotate({ description: 'UserPassword.' }),
  ),
}).annotate({ description: 'AuthConfig defines details of a authentication type.' })

export type GoogleCloudConnectorsV1AuthConfig = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1AuthConfigSchema
>

export const GoogleCloudConnectorsV1DestinationSchema = Schema.Struct({
  host: Schema.optionalKey(Schema.String.annotate({ description: 'For publicly routable host.' })),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The port is the target port number that is accepted by the destination.',
    }),
  ),
  serviceAttachment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PSC service attachments. Format: projects/*/regions/*/serviceAttachments/*',
    }),
  ),
})

export type GoogleCloudConnectorsV1Destination = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1DestinationSchema
>

export const GoogleCloudConnectorsV1DestinationConfigSchema = Schema.Struct({
  destinations: Schema.optionalKey(
    Schema.Array(GoogleCloudConnectorsV1DestinationSchema).annotate({
      description: 'The destinations for the key.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The key is the destination identifier that is supported by the Connector.',
    }),
  ),
}).annotate({ description: 'Define the Connectors target endpoint.' })

export type GoogleCloudConnectorsV1DestinationConfig = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1DestinationConfigSchema
>

export const GoogleCloudConnectorsV1LockConfigSchema = Schema.Struct({
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether or not the connection is locked.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Describes why a connection is locked.' }),
  ),
}).annotate({
  description:
    'Determines whether or no a connection is locked. If locked, a reason must be specified.',
})

export type GoogleCloudConnectorsV1LockConfig = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1LockConfigSchema
>

export const GoogleCloudConnectorsV1LogConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enabled represents whether logging is enabled or not for a connection.',
    }),
  ),
}).annotate({ description: 'Log configuration for the connection.' })

export type GoogleCloudConnectorsV1LogConfig = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1LogConfigSchema
>

export const GoogleCloudConnectorsV1NodeConfigSchema = Schema.Struct({
  maxNodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of nodes in the runtime nodes.',
    }),
  ),
  minNodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minimum number of nodes in the runtime nodes.',
    }),
  ),
}).annotate({ description: 'Node configuration for the connection.' })

export type GoogleCloudConnectorsV1NodeConfig = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1NodeConfigSchema
>

export const GoogleCloudConnectorsV1SslConfigSchema = Schema.Struct({
  additionalVariables: Schema.optionalKey(
    Schema.Array(GoogleCloudConnectorsV1ConfigVariableSchema).annotate({
      description: 'Additional SSL related field values',
    }),
  ),
  clientCertType: Schema.optionalKey(
    Schema.Literals(['CERT_TYPE_UNSPECIFIED', 'PEM']).annotate({
      description: 'Type of Client Cert (PEM/JKS/.. etc.)',
    }),
  ),
  clientCertificate: Schema.optionalKey(
    GoogleCloudConnectorsV1SecretSchema.annotate({ description: 'Client Certificate' }),
  ),
  clientPrivateKey: Schema.optionalKey(
    GoogleCloudConnectorsV1SecretSchema.annotate({ description: 'Client Private Key' }),
  ),
  clientPrivateKeyPass: Schema.optionalKey(
    GoogleCloudConnectorsV1SecretSchema.annotate({
      description: 'Secret containing the passphrase protecting the Client Private Key',
    }),
  ),
  privateServerCertificate: Schema.optionalKey(
    GoogleCloudConnectorsV1SecretSchema.annotate({
      description: 'Private Server Certificate. Needs to be specified if trust model is `PRIVATE`.',
    }),
  ),
  serverCertType: Schema.optionalKey(
    Schema.Literals(['CERT_TYPE_UNSPECIFIED', 'PEM']).annotate({
      description: 'Type of Server Cert (PEM/JKS/.. etc.)',
    }),
  ),
  trustModel: Schema.optionalKey(
    Schema.Literals(['PUBLIC', 'PRIVATE', 'INSECURE']).annotate({
      description: 'Trust Model of the SSL connection',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['SSL_TYPE_UNSPECIFIED', 'TLS', 'MTLS']).annotate({
      description: 'Controls the ssl type for the given connector version.',
    }),
  ),
  useSsl: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Bool for enabling SSL' })),
}).annotate({ description: 'SSL Configuration of a connection' })

export type GoogleCloudConnectorsV1SslConfig = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1SslConfigSchema
>

export const GoogleCloudConnectorsV1ConnectionStatusSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Description.' })),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'CREATING',
      'ACTIVE',
      'INACTIVE',
      'DELETING',
      'UPDATING',
      'ERROR',
      'AUTHORIZATION_REQUIRED',
    ]).annotate({ description: 'State.' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status provides detailed information for the state.' }),
  ),
}).annotate({ description: 'ConnectionStatus indicates the state of the connection.' })

export type GoogleCloudConnectorsV1ConnectionStatus = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1ConnectionStatusSchema
>

export const GoogleCloudConnectorsV1ConnectionSchema = Schema.Struct({
  authConfig: Schema.optionalKey(
    GoogleCloudConnectorsV1AuthConfigSchema.annotate({
      description:
        "Optional. Configuration for establishing the connection's authentication with an external system.",
    }),
  ),
  configVariables: Schema.optionalKey(
    Schema.Array(GoogleCloudConnectorsV1ConfigVariableSchema).annotate({
      description:
        'Optional. Configuration for configuring the connection with an external system.',
    }),
  ),
  connectorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Connector version on which the connection is created. The format is: projects/*/locations/*/providers/*/connectors/*/versions/* Only global location is supported for ConnectorVersion resource.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Created time.', readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the resource.' }),
  ),
  destinationConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudConnectorsV1DestinationConfigSchema).annotate({
      description:
        "Optional. Configuration of the Connector's destination. Only accepted for Connectors that accepts user defined destination(s).",
    }),
  ),
  envoyImageLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. GCR location where the envoy image is stored. formatted like: gcr.io/{bucketName}/{imageName}',
      readOnly: true,
    }),
  ),
  imageLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. GCR location where the runtime image is stored. formatted like: gcr.io/{bucketName}/{imageName}',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
    }),
  ),
  lockConfig: Schema.optionalKey(
    GoogleCloudConnectorsV1LockConfigSchema.annotate({
      description:
        'Optional. Configuration that indicates whether or not the Connection can be edited.',
    }),
  ),
  logConfig: Schema.optionalKey(
    GoogleCloudConnectorsV1LogConfigSchema.annotate({
      description: 'Optional. Log configuration for the connection.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the Connection. Format: projects/{project}/locations/{location}/connections/{connection}',
      readOnly: true,
    }),
  ),
  nodeConfig: Schema.optionalKey(
    GoogleCloudConnectorsV1NodeConfigSchema.annotate({
      description: 'Optional. Node configuration for the connection.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Service account needed for runtime plane to access GCP resources.',
    }),
  ),
  serviceDirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the Service Directory service name. Used for Private Harpoon to resolve the ILB address. e.g. "projects/cloud-connectors-e2e-testing/locations/us-central1/namespaces/istio-system/services/istio-ingressgateway-connectors"',
      readOnly: true,
    }),
  ),
  sslConfig: Schema.optionalKey(
    GoogleCloudConnectorsV1SslConfigSchema.annotate({
      description: 'Optional. Ssl config of a connection',
    }),
  ),
  status: Schema.optionalKey(
    GoogleCloudConnectorsV1ConnectionStatusSchema.annotate({
      description: 'Output only. Current status of the connection.',
      readOnly: true,
    }),
  ),
  suspended: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Suspended indicates if a user has suspended a connection or not.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Updated time.', readOnly: true }),
  ),
}).annotate({ description: 'Connection represents an instance of connector.' })

export type GoogleCloudConnectorsV1Connection = Schema.Schema.Type<
  typeof GoogleCloudConnectorsV1ConnectionSchema
>

export const GoogleCloudIntegrationsV1alphaAccessTokenSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The access token encapsulating the security identity of a process or thread.',
    }),
  ),
  accessTokenExpireTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The approximate time until the access token retrieved is valid.',
    }),
  ),
  refreshToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the access token will expire, use the refresh token to obtain another access token.',
    }),
  ),
  refreshTokenExpireTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The approximate time until the refresh token retrieved is valid.',
    }),
  ),
  tokenType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only support "bearer" token in v1 as bearer token is the predominant type used with OAuth 2.0.',
    }),
  ),
}).annotate({
  description:
    'The access token represents the authorization of a specific application to access specific parts of a user’s data.',
})

export type GoogleCloudIntegrationsV1alphaAccessToken = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaAccessTokenSchema
>

export const GoogleCloudIntegrationsV1alphaAttemptStatsSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end time of the event execution for current attempt.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The start time of the event execution for current attempt. This could be in the future if it's been scheduled.",
    }),
  ),
}).annotate({ description: 'Status for the execution attempt.' })

export type GoogleCloudIntegrationsV1alphaAttemptStats = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaAttemptStatsSchema
>

export const GoogleCloudIntegrationsV1alphaAuthTokenSchema = Schema.Struct({
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token for the auth type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authentication type, e.g. "Basic", "Bearer", etc.' }),
  ),
}).annotate({
  description:
    'The credentials to authenticate a user agent with a server that is put in HTTP Authorization request header.',
})

export type GoogleCloudIntegrationsV1alphaAuthToken = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaAuthTokenSchema
>

export const GoogleCloudIntegrationsV1alphaJwtSchema = Schema.Struct({
  jwt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token calculated by the header, payload and signature.',
    }),
  ),
  jwtHeader: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies which algorithm is used to generate the signature.',
    }),
  ),
  jwtPayload: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains a set of claims. The JWT specification defines seven Registered Claim Names which are the standard fields commonly included in tokens. Custom claims are usually also included, depending on the purpose of the token.',
    }),
  ),
  secret: Schema.optionalKey(
    Schema.String.annotate({ description: "User's pre-shared secret to sign the token." }),
  ),
}).annotate({
  description:
    'Represents JSON web token(JWT), which is a compact, URL-safe means of representing claims to be transferred between two parties, enabling the claims to be digitally signed or integrity protected.',
})

export type GoogleCloudIntegrationsV1alphaJwt = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaJwtSchema
>

export const GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema = Schema.Struct({
  booleanValues: Schema.optionalKey(
    Schema.Array(Schema.Boolean).annotate({ description: 'Boolean array.' }),
  ),
}).annotate({ description: 'This message only contains a field of boolean array.' })

export type GoogleCloudIntegrationsV1alphaBooleanParameterArray = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema = Schema.Struct({
  doubleValues: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({ description: 'Double number array.' }),
  ),
}).annotate({ description: 'This message only contains a field of double number array.' })

export type GoogleCloudIntegrationsV1alphaDoubleParameterArray = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaIntParameterArraySchema = Schema.Struct({
  intValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Integer array.' }),
  ),
}).annotate({ description: 'This message only contains a field of integer array.' })

export type GoogleCloudIntegrationsV1alphaIntParameterArray = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaIntParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaStringParameterArraySchema = Schema.Struct({
  stringValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'String array.' }),
  ),
}).annotate({ description: 'This message only contains a field of string array.' })

export type GoogleCloudIntegrationsV1alphaStringParameterArray = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaStringParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaValueTypeSchema = Schema.Struct({
  booleanArray: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema.annotate({
      description: 'Boolean Array.',
    }),
  ),
  booleanValue: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Boolean.' })),
  doubleArray: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema.annotate({
      description: 'Double Number Array.',
    }),
  ),
  doubleValue: Schema.optionalKey(Schema.Number.annotate({ description: 'Double Number.' })),
  intArray: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaIntParameterArraySchema.annotate({
      description: 'Integer Array.',
    }),
  ),
  intValue: Schema.optionalKey(Schema.String.annotate({ description: 'Integer.' })),
  jsonValue: Schema.optionalKey(Schema.String.annotate({ description: 'Json.' })),
  stringArray: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaStringParameterArraySchema.annotate({
      description: 'String Array.',
    }),
  ),
  stringValue: Schema.optionalKey(Schema.String.annotate({ description: 'String.' })),
}).annotate({ description: 'The type of the parameter.' })

export type GoogleCloudIntegrationsV1alphaValueType = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaValueTypeSchema
>

export const GoogleCloudIntegrationsV1alphaParameterMapFieldSchema = Schema.Struct({
  literalValue: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaValueTypeSchema.annotate({
      description: 'Passing a literal value.',
    }),
  ),
  referenceKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Referencing one of the Integration variables.' }),
  ),
}).annotate({ description: 'Field represents either the key or value in an entry.' })

export type GoogleCloudIntegrationsV1alphaParameterMapField = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaParameterMapFieldSchema
>

export const GoogleCloudIntegrationsV1alphaParameterMapEntrySchema = Schema.Struct({
  key: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaParameterMapFieldSchema.annotate({
      description: 'Key of the map entry.',
    }),
  ),
  value: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaParameterMapFieldSchema.annotate({
      description: 'Value of the map entry.',
    }),
  ),
}).annotate({ description: 'Entry is a pair of key and value.' })

export type GoogleCloudIntegrationsV1alphaParameterMapEntry = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaParameterMapEntrySchema
>

export const GoogleCloudIntegrationsV1alphaParameterMapSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaParameterMapEntrySchema).annotate({
      description: 'A list of parameter map entries.',
    }),
  ),
  keyType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Option to specify key type for all entries of the map. If provided then field types for all entries must conform to this.',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Option to specify value type for all entries of the map. If provided then field types for all entries must conform to this.',
    }),
  ),
}).annotate({
  description:
    'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
})

export type GoogleCloudIntegrationsV1alphaParameterMap = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaParameterMapSchema
>

export const GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaAccessTokenSchema.annotate({
      description: 'The access token received from the token endpoint.',
    }),
  ),
  applyReauthPolicy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the user has opted in Google Reauth Policy. If opted in, the refresh token will be valid for 20 hours, after which time users must re-authenticate in order to obtain a new one.',
    }),
  ),
  authCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Auth Code that is used to initially retrieve the access token.',
    }),
  ),
  authEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The auth url endpoint to send the auth code request to.',
    }),
  ),
  authParams: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaParameterMapSchema.annotate({
      description: 'The auth parameters sent along with the auth code request.',
    }),
  ),
  clientId: Schema.optionalKey(Schema.String.annotate({ description: "The client's id." })),
  clientSecret: Schema.optionalKey(Schema.String.annotate({ description: "The client's secret." })),
  requestType: Schema.optionalKey(
    Schema.Literals([
      'REQUEST_TYPE_UNSPECIFIED',
      'REQUEST_BODY',
      'QUERY_PARAMETERS',
      'ENCODED_HEADER',
    ]).annotate({ description: 'Represent how to pass parameters to fetch access token' }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A space-delimited list of requested scope permissions.',
    }),
  ),
  tokenEndpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token url endpoint to send the token request to.' }),
  ),
  tokenParams: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaParameterMapSchema.annotate({
      description: 'The token parameters sent along with the token request.',
    }),
  ),
}).annotate({
  description:
    'The OAuth Type where the client sends request with the client id and requested scopes to auth endpoint. User sees a consent screen and auth code is received at specified redirect url afterwards. The auth code is then combined with the client id and secret and sent to the token endpoint in exchange for the access and refresh token. The refresh token can be used to fetch new access tokens.',
})

export type GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCode = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema
>

export const GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaAccessTokenSchema.annotate({
      description: 'Access token fetched from the authorization server.',
    }),
  ),
  clientId: Schema.optionalKey(Schema.String.annotate({ description: "The client's ID." })),
  clientSecret: Schema.optionalKey(Schema.String.annotate({ description: "The client's secret." })),
  requestType: Schema.optionalKey(
    Schema.Literals([
      'REQUEST_TYPE_UNSPECIFIED',
      'REQUEST_BODY',
      'QUERY_PARAMETERS',
      'ENCODED_HEADER',
    ]).annotate({ description: 'Represent how to pass parameters to fetch access token' }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A space-delimited list of requested scope permissions.',
    }),
  ),
  tokenEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token endpoint is used by the client to obtain an access token by presenting its authorization grant or refresh token.',
    }),
  ),
  tokenParams: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaParameterMapSchema.annotate({
      description: 'Token parameters for the auth request.',
    }),
  ),
}).annotate({
  description:
    "For client credentials grant, the client sends a POST request with grant_type as 'client_credentials' to the authorization server. The authorization server will respond with a JSON object containing the access token.",
})

export type GoogleCloudIntegrationsV1alphaOAuth2ClientCredentials = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema
>

export const GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaAccessTokenSchema.annotate({
      description: 'Access token fetched from the authorization server.',
    }),
  ),
  clientId: Schema.optionalKey(Schema.String.annotate({ description: "The client's ID." })),
  clientSecret: Schema.optionalKey(Schema.String.annotate({ description: "The client's secret." })),
  password: Schema.optionalKey(Schema.String.annotate({ description: "The user's password." })),
  requestType: Schema.optionalKey(
    Schema.Literals([
      'REQUEST_TYPE_UNSPECIFIED',
      'REQUEST_BODY',
      'QUERY_PARAMETERS',
      'ENCODED_HEADER',
    ]).annotate({ description: 'Represent how to pass parameters to fetch access token' }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A space-delimited list of requested scope permissions.',
    }),
  ),
  tokenEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token endpoint is used by the client to obtain an access token by presenting its authorization grant or refresh token.',
    }),
  ),
  tokenParams: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaParameterMapSchema.annotate({
      description: 'Token parameters for the auth request.',
    }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ description: "The user's username." })),
}).annotate({
  description:
    'For resource owner credentials grant, the client will ask the user for their authorization credentials (ususally a username and password) and send a POST request to the authorization server. The authorization server will respond with a JSON object containing the access token.',
})

export type GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentials = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema
>

export const GoogleCloudIntegrationsV1alphaOidcTokenSchema = Schema.Struct({
  audience: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Audience to be used when generating OIDC token. The audience claim identifies the recipients that the JWT is intended for.',
    }),
  ),
  serviceAccountEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The service account email to be used as the identity for the token.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID token obtained for the service account' }),
  ),
  tokenExpireTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The approximate time until the token retrieved is valid.',
    }),
  ),
}).annotate({ description: 'OIDC Token' })

export type GoogleCloudIntegrationsV1alphaOidcToken = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaOidcTokenSchema
>

export const GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema = Schema.Struct({
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A space-delimited list of requested scope permissions.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the service account that has the permission to make the request.',
    }),
  ),
}).annotate({
  description:
    'Represents the service account which can be used to generate access token for authenticating the service call.',
})

export type GoogleCloudIntegrationsV1alphaServiceAccountCredentials = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema
>

export const GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema = Schema.Struct({
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Password to be used' })),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'Username to be used' })),
}).annotate({ description: 'Username and password pair.' })

export type GoogleCloudIntegrationsV1alphaUsernameAndPassword = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema
>

export const GoogleCloudIntegrationsV1alphaCredentialSchema = Schema.Struct({
  authToken: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaAuthTokenSchema.annotate({
      description: 'Auth token credential',
    }),
  ),
  credentialType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Credential type associated with auth config.' }),
  ),
  jwt: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaJwtSchema.annotate({ description: 'JWT credential' }),
  ),
  oauth2AuthorizationCode: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema.annotate({
      description:
        'The api_key and oauth2_implicit are not covered in v1 and will be picked up once v1 is implemented. ApiKey api_key = 3; OAuth2 authorization code credential',
    }),
  ),
  oauth2ClientCredentials: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema.annotate({
      description: 'OAuth2Implicit oauth2_implicit = 5; OAuth2 client credentials',
    }),
  ),
  oauth2ResourceOwnerCredentials: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema.annotate({
      description: 'OAuth2 resource owner credentials',
    }),
  ),
  oidcToken: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaOidcTokenSchema.annotate({ description: 'Google OIDC ID Token' }),
  ),
  serviceAccountCredentials: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema.annotate({
      description: 'Service account credential',
    }),
  ),
  usernameAndPassword: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema.annotate({
      description: 'Username and password credential',
    }),
  ),
}).annotate({ description: 'Defines parameters for a single, canonical credential.' })

export type GoogleCloudIntegrationsV1alphaCredential = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaCredentialSchema
>

export const GoogleCloudIntegrationsV1alphaAuthConfigSchema = Schema.Struct({
  certificateId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Certificate id for client certificate' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the auth config is created.',
      readOnly: true,
    }),
  ),
  creatorEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The creator's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
    }),
  ),
  credentialType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Credential type of the encrypted credential.' }),
  ),
  decryptedCredential: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaCredentialSchema.annotate({
      description: 'Raw auth credentials.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the auth config.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the auth config.' }),
  ),
  encryptedCredential: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Auth credential encrypted by Cloud KMS. Can be decrypted as Credential with proper KMS key.',
    }),
  ),
  expiryNotificationDuration: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'User can define the time to receive notification after which the auth config becomes invalid. Support up to 30 days. Support granularity in hours.',
    }),
  ),
  lastModifierEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the SFDC instance projects/{project}/locations/{location}/authConfigs/{authConfig}.',
    }),
  ),
  overrideValidTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User provided expiry time to override. For the example of Salesforce, username/password credentials can be valid for 6 months depending on the instance settings.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason / details of the current status.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'VALID',
      'INVALID',
      'SOFT_DELETED',
      'EXPIRED',
      'UNAUTHORIZED',
      'UNSUPPORTED',
    ]).annotate({ description: 'The status of the auth config.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the auth config is modified.',
      readOnly: true,
    }),
  ),
  validTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time until the auth config is valid. Empty or max value is considered the auth config won't expire.",
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['AUTH_CONFIG_VISIBILITY_UNSPECIFIED', 'PRIVATE', 'CLIENT_VISIBLE']).annotate({
      description: 'The visibility of the auth config.',
    }),
  ),
}).annotate({
  description: 'The AuthConfig resource use to hold channels and connection config data.',
})

export type GoogleCloudIntegrationsV1alphaAuthConfig = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaAuthConfigSchema
>

export const GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request for cancelling an execution.' })

export type GoogleCloudIntegrationsV1alphaCancelExecutionRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema = Schema.Struct({
  isCanceled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if cancellation performed successfully' }),
  ),
}).annotate({ description: 'Response for cancelling an execution.' })

export type GoogleCloudIntegrationsV1alphaCancelExecutionResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaClientCertificateSchema = Schema.Struct({
  encryptedPrivateKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ssl certificate encoded in PEM format. This string must include the begin header and end footer lines. For example, -----BEGIN CERTIFICATE----- MIICTTCCAbagAwIBAgIJAPT0tSKNxan/MA0GCSqGSIb3DQEBCwUAMCoxFzAVBgNV BAoTDkdvb2dsZSBURVNUSU5HMQ8wDQYDVQQDEwZ0ZXN0Q0EwHhcNMTUwMTAxMDAw MDAwWhcNMjUwMTAxMDAwMDAwWjAuMRcwFQYDVQQKEw5Hb29nbGUgVEVTVElORzET MBEGA1UEAwwKam9lQGJhbmFuYTCBnzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEA vDYFgMgxi5W488d9J7UpCInl0NXmZQpJDEHE4hvkaRlH7pnC71H0DLt0/3zATRP1 JzY2+eqBmbGl4/sgZKYv8UrLnNyQNUTsNx1iZAfPUflf5FwgVsai8BM0pUciq1NB xD429VFcrGZNucvFLh72RuRFIKH8WUpiK/iZNFkWhZ0CAwEAAaN3MHUwDgYDVR0P AQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMB Af8EAjAAMBkGA1UdDgQSBBCVgnFBCWgL/iwCqnGrhTPQMBsGA1UdIwQUMBKAEKey Um2o4k2WiEVA0ldQvNYwDQYJKoZIhvcNAQELBQADgYEAYK986R4E3L1v+Q6esBtW JrUwA9UmJRSQr0N5w3o9XzarU37/bkjOP0Fw0k/A6Vv1n3vlciYfBFaBIam1qRHr 5dMsYf4CZS6w50r7hyzqyrwDoyNxkLnd2PdcHT/sym1QmflsjEs7pejtnohO6N2H wQW6M0H7Zt8claGRla4fKkg= -----END CERTIFICATE-----',
    }),
  ),
  passphrase: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "'passphrase' should be left unset if private key is not encrypted. Note that 'passphrase' is not the password for web server, but an extra layer of security to protected private key.",
    }),
  ),
  sslCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ssl certificate encoded in PEM format. This string must include the begin header and end footer lines. For example, -----BEGIN CERTIFICATE----- MIICTTCCAbagAwIBAgIJAPT0tSKNxan/MA0GCSqGSIb3DQEBCwUAMCoxFzAVBgNV BAoTDkdvb2dsZSBURVNUSU5HMQ8wDQYDVQQDEwZ0ZXN0Q0EwHhcNMTUwMTAxMDAw MDAwWhcNMjUwMTAxMDAwMDAwWjAuMRcwFQYDVQQKEw5Hb29nbGUgVEVTVElORzET MBEGA1UEAwwKam9lQGJhbmFuYTCBnzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEA vDYFgMgxi5W488d9J7UpCInl0NXmZQpJDEHE4hvkaRlH7pnC71H0DLt0/3zATRP1 JzY2+eqBmbGl4/sgZKYv8UrLnNyQNUTsNx1iZAfPUflf5FwgVsai8BM0pUciq1NB xD429VFcrGZNucvFLh72RuRFIKH8WUpiK/iZNFkWhZ0CAwEAAaN3MHUwDgYDVR0P AQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMB Af8EAjAAMBkGA1UdDgQSBBCVgnFBCWgL/iwCqnGrhTPQMBsGA1UdIwQUMBKAEKey Um2o4k2WiEVA0ldQvNYwDQYJKoZIhvcNAQELBQADgYEAYK986R4E3L1v+Q6esBtW JrUwA9UmJRSQr0N5w3o9XzarU37/bkjOP0Fw0k/A6Vv1n3vlciYfBFaBIam1qRHr 5dMsYf4CZS6w50r7hyzqyrwDoyNxkLnd2PdcHT/sym1QmflsjEs7pejtnohO6N2H wQW6M0H7Zt8claGRla4fKkg= -----END CERTIFICATE-----',
    }),
  ),
}).annotate({ description: 'Contains client certificate information' })

export type GoogleCloudIntegrationsV1alphaClientCertificate = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaClientCertificateSchema
>

export const GoogleCloudIntegrationsV1alphaCertificateSchema = Schema.Struct({
  certificateStatus: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'EXPIRED']).annotate({
      description: 'Status of the certificate',
    }),
  ),
  credentialId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Credential id that will be used to register with trawler INTERNAL_ONLY',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the certificate' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the certificate' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Auto generated primary key',
      readOnly: true,
    }),
  ),
  rawCertificate: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaClientCertificateSchema.annotate({
      description: 'Input only. Raw client certificate which would be registered with trawler',
    }),
  ),
  requestorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. Requestor ID to be used to register certificate with trawler',
    }),
  ),
  validEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp after which certificate will expire',
      readOnly: true,
    }),
  ),
  validStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp after which certificate will be valid',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The certificate definition' })

export type GoogleCloudIntegrationsV1alphaCertificate = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaCertificateSchema
>

export const GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A Cloud KMS key is a named object containing one or more key versions, along with metadata for the key. A key exists on exactly one key ring tied to a specific location.',
    }),
  ),
  keyVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Each version of a key contains key material used for encryption or signing. A key's version is represented by an integer, starting at 1. To decrypt data or verify a signature, you must use the same key version that was used to encrypt or sign the data.",
    }),
  ),
  kmsLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Location name of the key ring, e.g. "us-west1".',
    }),
  ),
  kmsProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The gcp project id of the project where the kms key stored. If empty, the kms key is stored at the same project as customer's project and ecrypted with CMEK, otherwise, the kms key is stored in the tenant project and encrypted with GMEK",
    }),
  ),
  kmsRing: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. A key ring organizes keys in a specific Google Cloud location and allows you to manage access control on groups of keys. A key ring's name does not need to be unique across a Google Cloud project, but must be unique within a given location.",
    }),
  ),
}).annotate({ description: "Configuration information for Client's Cloud KMS information" })

export type GoogleCloudIntegrationsV1alphaCloudKmsConfig = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema
>

export const GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cloud bucket name for the project.' }),
  ),
  enableCloudLogging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This field determines whether the logs should be sent to cloud logging api',
    }),
  ),
}).annotate({ description: 'Config info for Cloud Logging' })

export type GoogleCloudIntegrationsV1alphaCloudLoggingConfig = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema
>

export const GoogleCloudIntegrationsV1alphaClientConfigSchema = Schema.Struct({
  billingType: Schema.optionalKey(
    Schema.Literals([
      'BILLING_TYPE_UNSPECIFIED',
      'BILLING_TYPE_APIGEE_TRIALS',
      'BILLING_TYPE_APIGEE_SUBSCRIPTION',
      'BILLING_TYPE_PAYG',
    ]).annotate({ description: 'Indicates the billing type of the client' }),
  ),
  clientState: Schema.optionalKey(
    Schema.Literals([
      'CLIENT_STATE_UNSPECIFIED',
      'CLIENT_STATE_ACTIVE',
      'CLIENT_STATE_DISABLED',
    ]).annotate({ description: 'Indicates the activity state the client' }),
  ),
  cloudKmsConfig: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.annotate({
      description: 'Cloud KMS config for Auth Module to encrypt/decrypt credentials.',
    }),
  ),
  cloudLoggingConfig: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema.annotate({
      description: 'Determines the cloud logging configuration for the project',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when the client was first created.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of what the client is used for' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Globally unique ID (project_id + region)' }),
  ),
  p4ServiceAccount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The P4SA account associated with this client' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The GCP project id of the client associated with' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'The region the client is linked to.' }),
  ),
}).annotate({ description: 'The configuration information for the Client' })

export type GoogleCloudIntegrationsV1alphaClientConfig = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaClientConfigSchema
>

export const GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema = Schema.Struct({
  cronTab: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The cron tab of cloud scheduler trigger.' }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. When the job was deleted from Pantheon UI, error_message will be populated when Get/List integrations',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The location where associated cloud scheduler job will be created',
    }),
  ),
  serviceAccountEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Service account used by Cloud Scheduler to trigger the integration at scheduled time',
    }),
  ),
}).annotate({ description: 'Cloud Scheduler Trigger configuration' })

export type GoogleCloudIntegrationsV1alphaCloudSchedulerConfig = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema
>

export const GoogleCloudIntegrationsV1alphaConnectionSchemaMetadataSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of actions.' }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of entity names.' }),
  ),
}).annotate({ description: 'Metadata of runtime connection schema.' })

export type GoogleCloudIntegrationsV1alphaConnectionSchemaMetadata = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaConnectionSchemaMetadataSchema
>

export const GoogleCloudIntegrationsV1alphaCoordinateSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. X axis of the coordinate',
    }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. Y axis of the coordinate',
    }),
  ),
}).annotate({ description: 'Configuration detail of coordinate, it used for UI' })

export type GoogleCloudIntegrationsV1alphaCoordinate = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaCoordinateSchema
>

export const GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema = Schema.Struct({
  appsScriptProject: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Apps Script project to be created.' }),
  ),
  authConfigId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The auth config id necessary to fetch the necessary credentials to create the project for external clients',
    }),
  ),
}).annotate({ description: 'Request for CreateAppsScriptProject rpc call.' })

export type GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema
>

export const GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema = Schema.Struct({
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The created AppsScriptProject ID.' }),
  ),
}).annotate({ description: 'Response for CreateAppsScriptProject rpc call.' })

export type GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema
>

export const GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The function name of CF to be created' }),
  ),
  functionRegion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The function region of CF to be created' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the id of the GCP project that the function will be created in.',
    }),
  ),
}).annotate({ description: 'Request for Creating Cloud Function rpc call.' })

export type GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema = Schema.Struct({
  triggerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The trigger url that will be returned' }),
  ),
}).annotate({ description: 'Response for Creating Cloud Function rpc call.' })

export type GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request for the Deprovision rpc' })

export type GoogleCloudIntegrationsV1alphaDeprovisionClientRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema
>

export const GoogleCloudIntegrationsV1alphaDownloadExecutionResponseSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content of downloaded execution.' }),
  ),
}).annotate({ description: 'Response for downloading an execution.' })

export type GoogleCloudIntegrationsV1alphaDownloadExecutionResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaDownloadExecutionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema = Schema.Struct(
  {
    content: Schema.optionalKey(
      Schema.String.annotate({ description: 'String representation of the integration version.' }),
    ),
  },
).annotate({ description: 'Response for DownloadIntegrationVersion.' })

export type GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema =
  Schema.Struct({
    regions: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'All regions where Connector Platform is provisioned.',
      }),
    ),
  }).annotate({
    description: 'Response containing all provisioned regions for Connector Platform.',
  })

export type GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponse =
  Schema.Schema.Type<
    typeof GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema
  >

export const GoogleCloudIntegrationsV1alphaNextTaskSchema = Schema.Struct({
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Standard filter expression for this task to become an eligible next task.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-provided description intended to give additional business context about the task.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User-provided label that is attached to this edge in the UI.',
    }),
  ),
  taskConfigId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the next task.' })),
  taskId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Task number of the next task.' }),
  ),
}).annotate({
  description:
    'The task that is next in line to be executed, if the condition specified evaluated to true.',
})

export type GoogleCloudIntegrationsV1alphaNextTask = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaNextTaskSchema
>

export const GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. User-provided description intended to give more business context about the error catcher config.',
    }),
  ),
  errorCatcherId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. An error catcher id is string representation for the error catcher config. Within a workflow, error_catcher_id uniquely identifies an error catcher config among all error catcher configs for the workflow',
    }),
  ),
  errorCatcherNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A number to uniquely identify each error catcher config within the workflow on UI.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The user created label for a particular error catcher. Optional.',
    }),
  ),
  position: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaCoordinateSchema.annotate({
      description:
        'Optional. Informs the front-end application where to draw this error catcher config on the UI.',
    }),
  ),
  startErrorTasks: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaNextTaskSchema).annotate({
      description:
        'Required. The set of start tasks that are to be executed for the error catch flow',
    }),
  ),
}).annotate({ description: 'Configuration detail of a error catch task' })

export type GoogleCloudIntegrationsV1alphaErrorCatcherConfig = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema
>

export const GoogleCloudIntegrationsV1alphaEventParameterSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
    }),
  ),
  value: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaValueTypeSchema.annotate({
      description:
        'Values for the defined keys. Each value can either be string, int, double or any proto message.',
    }),
  ),
}).annotate({
  description:
    'This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus.',
})

export type GoogleCloudIntegrationsV1alphaEventParameter = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaEventParameterSchema
>

export const GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema = Schema.Struct({
  doNotPropagateError: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Flag to determine how to should propagate errors. If this flag is set to be true, it will not throw an exception. Instead, it will return a {@link ExecuteIntegrationsResponse} with an execution id and error messages as PostWithTriggerIdExecutionException in {@link EventParameters}. The flag is set to be false by default.',
    }),
  ),
  executionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The id of the ON_HOLD execution to be resumed.',
    }),
  ),
  inputParameters: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudIntegrationsV1alphaValueTypeSchema).annotate({
      description: 'Optional. Input parameters used by integration execution.',
    }),
  ),
  parameterEntries: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema).annotate({
      description:
        'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
    }),
  ),
  parameters: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.annotate({
      description: 'Optional. Passed in as parameters to each integration execution. Redacted',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
    }),
  ),
  triggerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id). The trigger_id is in the format of `api_trigger/TRIGGER_NAME`.',
    }),
  ),
}).annotate({ description: 'The request for executing an integration.' })

export type GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema
>

export const GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema = Schema.Struct({
  eventParameters: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.annotate({
      description: 'Details for the integration that were executed.',
    }),
  ),
  executionFailed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is true if any execution in the integration failed. False otherwise.',
    }),
  ),
  executionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the execution corresponding to this run of integration.',
    }),
  ),
  outputParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'OUTPUT parameters in format of Map. Where Key is the name of the parameter. Note: Name of the system generated parameters are wrapped by backtick(`) to distinguish them from the user defined parameters.',
    }),
  ),
  parameterEntries: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema).annotate({
      description:
        'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
    }),
  ),
}).annotate({ description: 'The response for executing an integration.' })

export type GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema =
  Schema.Struct({
    executionAttempt: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'the execution attempt number this snapshot belongs to.',
      }),
    ),
    task: Schema.optionalKey(
      Schema.String.annotate({ description: 'the task name associated with this snapshot.' }),
    ),
    taskAttempt: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'the task attempt number this snapshot belongs to.',
      }),
    ),
    taskLabel: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the task label associated with this snapshot. Could be empty.',
      }),
    ),
    taskNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The task number associated with this snapshot.' }),
    ),
  }).annotate({ description: 'Metadata of the execution snapshot.' })

export type GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema
  >

export const GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema = Schema.Struct({
  taskAttemptStats: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaAttemptStatsSchema).annotate({
      description: 'Status for the current task execution attempt.',
    }),
  ),
  taskExecutionState: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The execution state of this task.' }),
  ),
  taskNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Pointer to the task config it used for execution.' }),
  ),
}).annotate({ description: 'Contains the details of the execution of this task.' })

export type GoogleCloudIntegrationsV1alphaTaskExecutionDetails = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema = Schema.Struct({
  checkpointTaskNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates "after which checkpoint task\'s execution" this snapshot is taken.',
    }),
  ),
  executionSnapshotMetadata: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema.annotate({
      description: 'Metadata of the execution snapshot.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudIntegrationsV1alphaValueTypeSchema).annotate({
      description: 'Parameters used during the execution.',
    }),
  ),
  taskExecutionDetails: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema).annotate({
      description: 'All of the task execution details at the given point of time.',
    }),
  ),
}).annotate({ description: 'Contains the snapshot of the execution for a given checkpoint.' })

export type GoogleCloudIntegrationsV1alphaExecutionSnapshot = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionDetailsSchema = Schema.Struct({
  attemptStats: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaAttemptStatsSchema).annotate({
      description: 'List of Start and end time of the execution attempts.',
    }),
  ),
  executionSnapshots: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema).annotate({
      description: 'List of snapshots taken during the execution.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'PROCESSING',
      'SUCCEEDED',
      'FAILED',
      'CANCELLED',
      'RETRY_ON_HOLD',
      'SUSPENDED',
    ]).annotate({ description: 'Status of the execution.' }),
  ),
}).annotate({
  description:
    'Contains the details of the execution info: this includes the tasks execution details plus the event execution statistics.',
})

export type GoogleCloudIntegrationsV1alphaExecutionDetails = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaExecutionDetailsSchema
>

type GoogleCloudIntegrationsV1alphaExecutionType = {
  createTime?: string
  directSubExecutions?: readonly GoogleCloudIntegrationsV1alphaExecutionType[]
  eventExecutionDetails?: Schema.Schema.Type<
    typeof EnterpriseCrmEventbusProtoEventExecutionDetailsSchema
  >
  executionDetails?: Schema.Schema.Type<typeof GoogleCloudIntegrationsV1alphaExecutionDetailsSchema>
  executionMethod?: 'EXECUTION_METHOD_UNSPECIFIED' | 'POST' | 'POST_TO_QUEUE' | 'SCHEDULE'
  name?: string
  requestParameters?: {
    [key: string]: Schema.Schema.Type<typeof GoogleCloudIntegrationsV1alphaValueTypeSchema>
  }
  requestParams?: readonly Schema.Schema.Type<
    typeof EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema
  >[]
  responseParameters?: {
    [key: string]: Schema.Schema.Type<typeof GoogleCloudIntegrationsV1alphaValueTypeSchema>
  }
  responseParams?: readonly Schema.Schema.Type<
    typeof EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema
  >[]
  triggerId?: string
  updateTime?: string
}

export const GoogleCloudIntegrationsV1alphaExecutionSchema: Schema.Codec<
  GoogleCloudIntegrationsV1alphaExecutionType,
  unknown
> = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Created time of the execution.',
      readOnly: true,
    }),
  ),
  directSubExecutions: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => GoogleCloudIntegrationsV1alphaExecutionSchema)).annotate({
      description: 'Direct sub executions of the following Execution.',
    }),
  ),
  eventExecutionDetails: Schema.optionalKey(
    EnterpriseCrmEventbusProtoEventExecutionDetailsSchema.annotate({
      description: 'The execution info about this event.',
    }),
  ),
  executionDetails: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaExecutionDetailsSchema.annotate({
      description: 'Detailed info of this execution.',
    }),
  ),
  executionMethod: Schema.optionalKey(
    Schema.Literals(['EXECUTION_METHOD_UNSPECIFIED', 'POST', 'POST_TO_QUEUE', 'SCHEDULE']).annotate(
      { description: 'The ways user posts this event.' },
    ),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Auto-generated primary key.' })),
  requestParameters: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudIntegrationsV1alphaValueTypeSchema).annotate({
      description: 'Event parameters come in as part of the request.',
    }),
  ),
  requestParams: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema).annotate({
      description: 'Event parameters come in as part of the request.',
    }),
  ),
  responseParameters: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudIntegrationsV1alphaValueTypeSchema).annotate({
      description: 'Event parameters returned as part of the response.',
    }),
  ),
  responseParams: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema).annotate({
      description: 'Event parameters come out as part of the response.',
    }),
  ),
  triggerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Last modified time of the execution.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'The Execution resource contains detailed information of an individual integration execution.',
})

export type GoogleCloudIntegrationsV1alphaExecution = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaExecutionSchema
>

export const GoogleCloudIntegrationsV1alphaFailurePolicySchema = Schema.Struct({
  intervalTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_INTEGRATION_WITH_BACKOFF. Defines the initial interval in seconds for backoff.',
    }),
  ),
  maxRetries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_INTEGRATION_WITH_BACKOFF. Defines the number of times the task will be retried if failed.',
    }),
  ),
  retryStrategy: Schema.optionalKey(
    Schema.Literals([
      'RETRY_STRATEGY_UNSPECIFIED',
      'IGNORE',
      'NONE',
      'FATAL',
      'FIXED_INTERVAL',
      'LINEAR_BACKOFF',
      'EXPONENTIAL_BACKOFF',
      'RESTART_INTEGRATION_WITH_BACKOFF',
    ]).annotate({ description: 'Defines what happens to the task upon failure.' }),
  ),
}).annotate({
  description:
    'Policy that defines the task retry logic and failure type. If no FailurePolicy is defined for a task, all its dependent tasks will not be executed (i.e, a `retry_strategy` of NONE will be applied).',
})

export type GoogleCloudIntegrationsV1alphaFailurePolicy = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaFailurePolicySchema
>

export const GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The message that notifies the user if the request succeeded or not.',
    }),
  ),
}).annotate({ description: 'Returns success or error message' })

export type GoogleCloudIntegrationsV1alphaGenerateTokenResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema
>

export const GoogleCloudIntegrationsV1alphaProjectPropertiesSchema = Schema.Struct({
  ipEnablementState: Schema.optionalKey(
    Schema.Literals([
      'IP_ENABLEMENT_STATE_UNSPECIFIED',
      'IP_ENABLEMENT_STATE_STANDALONE',
      'IP_ENABLEMENT_STATE_APIGEE',
      'IP_ENABLEMENT_STATE_APIGEE_ENTITLED',
    ]).annotate({
      description: 'An enum value of what the enablement state is for the given project',
    }),
  ),
  provisionedRegions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of provisioned regions on the current project',
    }),
  ),
}).annotate({ description: 'Metadata information for the given project' })

export type GoogleCloudIntegrationsV1alphaProjectProperties = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaProjectPropertiesSchema
>

export const GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema = Schema.Struct({
  properties: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaProjectPropertiesSchema.annotate({
      description: 'Required. Required: The client configuration that was requested',
    }),
  ),
}).annotate({ description: 'Response for the GetClientMetadata rpc' })

export type GoogleCloudIntegrationsV1alphaGetClientMetadataResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema
>

export const GoogleCloudIntegrationsV1alphaGetClientResponseSchema = Schema.Struct({
  client: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaClientConfigSchema.annotate({
      description: 'Required. Required: The client configuration that was requested',
    }),
  ),
}).annotate({ description: 'Response for the GetClient rpc' })

export type GoogleCloudIntegrationsV1alphaGetClientResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaGetClientResponseSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Required. If any integration version is published.' }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Optional.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The resource name of the integration.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Auto-generated.', readOnly: true }),
  ),
}).annotate({ description: 'The integration definition.' })

export type GoogleCloudIntegrationsV1alphaIntegration = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaIntegrationSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema =
  Schema.Struct({
    absolute: Schema.optionalKey(
      Schema.String.annotate({ description: 'Absolute value threshold.' }),
    ),
    percentage: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Percentage threshold.' }),
    ),
  }).annotate({
    description:
      'The threshold value of the metric, above or below which the alert should be triggered. See EventAlertConfig or TaskAlertConfig for the different alert metric types in each case. For the *RATE metrics, one or both of these fields may be set. Zero is the default value and can be left at that. For *PERCENTILE_DURATION metrics, one or both of these fields may be set, and also, the duration threshold value should be specified in the threshold_duration_ms member below. For *AVERAGE_DURATION metrics, these fields should not be set at all. A different member, threshold_duration_ms, must be set in the EventAlertConfig or the TaskAlertConfig.',
  })

export type GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValue = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema = Schema.Struct({
  aggregationPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The period over which the metric value should be aggregated and evaluated. Format is , where integer should be a positive integer and unit should be one of (s,m,h,d,w) meaning (second, minute, hour, day, week). For an EXPECTED_MIN threshold, this aggregation_period must be lesser than 24 hours.',
    }),
  ),
  alertThreshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
    }),
  ),
  disableAlert: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this integration alert.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the alert. This will be displayed in the alert subject. If set, this name should be unique within the scope of the integration.',
    }),
  ),
  durationThreshold: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Should be specified only for *AVERAGE_DURATION and *PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
    }),
  ),
  metricType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of metric.' }),
  ),
  onlyFinalAttempt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For either events or tasks, depending on the type of alert, count only final attempts, not retries.',
    }),
  ),
  thresholdType: Schema.optionalKey(
    Schema.Literals(['THRESHOLD_TYPE_UNSPECIFIED', 'EXPECTED_MIN', 'EXPECTED_MAX']).annotate({
      description:
        'The threshold type, whether lower(expected_min) or upper(expected_max), for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
    }),
  ),
  thresholdValue: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema.annotate({
      description: 'The metric value, above or below which the alert should be triggered.',
    }),
  ),
}).annotate({
  description:
    'Message to be used to configure custom alerting in the {@code EventConfig} protos for an event.',
})

export type GoogleCloudIntegrationsV1alphaIntegrationAlertConfig = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationParameterSchema = Schema.Struct({
  dataType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Type of the parameter.' }),
  ),
  defaultValue: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaValueTypeSchema.annotate({
      description:
        'Default values for the defined keys. Each value can either be string, int, double or any proto message or a serialized object.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (without prefix) to be displayed in the UI for this parameter. E.g. if the key is "foo.bar.myName", then the name would be "myName".',
    }),
  ),
  inputOutputType: Schema.optionalKey(
    Schema.Literals(['IN_OUT_TYPE_UNSPECIFIED', 'IN', 'OUT', 'IN_OUT']).annotate({
      description: 'Specifies the input/output type for the parameter.',
    }),
  ),
  isTransient: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this parameter is a transient parameter.' }),
  ),
  jsonSchema: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This schema will be used to validate runtime JSON-typed values of this parameter.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
    }),
  ),
  producer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the node (TaskConfig/TriggerConfig) this parameter was produced by, if it is a transient param or a copy of an input param.',
    }),
  ),
  searchable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Searchable in the execution log or not.' }),
  ),
}).annotate({
  description:
    'Integration Parameter is defined in the integration config and are used to provide information about data types of the expected parameters and provide any default values if needed. They can also be used to add custom attributes. These are static in nature and should not be used for dynamic event definition.',
})

export type GoogleCloudIntegrationsV1alphaIntegrationParameter = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaIntegrationParameterSchema
>

export const GoogleCloudIntegrationsV1alphaSuccessPolicySchema = Schema.Struct({
  finalState: Schema.optionalKey(
    Schema.Literals(['FINAL_STATE_UNSPECIFIED', 'SUCCEEDED', 'SUSPENDED']).annotate({
      description: 'State to which the execution snapshot status will be set if the task succeeds.',
    }),
  ),
}).annotate({
  description: 'Policy that dictates the behavior for the task after it completes successfully.',
})

export type GoogleCloudIntegrationsV1alphaSuccessPolicy = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaSuccessPolicySchema
>

export const GoogleCloudIntegrationsV1alphaTaskConfigSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. User-provided description intended to give additional business context about the task.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. User-provided label that is attached to this TaskConfig in the UI.',
    }),
  ),
  errorCatcherId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
    }),
  ),
  externalTaskType: Schema.optionalKey(
    Schema.Literals(['EXTERNAL_TASK_TYPE_UNSPECIFIED', 'NORMAL_TASK', 'ERROR_TASK']).annotate({
      description: 'Optional. External task type of the task',
    }),
  ),
  failurePolicy: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaFailurePolicySchema.annotate({
      description:
        'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for asynchronous calls to Eventbus alone (Post To Queue, Schedule etc.).',
    }),
  ),
  jsonValidationOption: Schema.optionalKey(
    Schema.Literals([
      'JSON_VALIDATION_OPTION_UNSPECIFIED',
      'SKIP',
      'PRE_EXECUTION',
      'POST_EXECUTION',
      'PRE_POST_EXECUTION',
    ]).annotate({
      description:
        'Optional. If set, overrides the option configured in the Task implementation class.',
    }),
  ),
  nextTasks: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaNextTaskSchema).annotate({
      description:
        'Optional. The set of tasks that are next in line to be executed as per the execution graph defined for the parent event, specified by `event_config_id`. Each of these next tasks are executed only if the condition associated with them evaluates to true.',
    }),
  ),
  nextTasksExecutionPolicy: Schema.optionalKey(
    Schema.Literals([
      'NEXT_TASKS_EXECUTION_POLICY_UNSPECIFIED',
      'RUN_ALL_MATCH',
      'RUN_FIRST_MATCH',
    ]).annotate({
      description:
        'Optional. The policy dictating the execution of the next set of tasks for the current task.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudIntegrationsV1alphaEventParameterSchema).annotate({
      description: 'Optional. The customized parameters the user can pass to this task.',
    }),
  ),
  position: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaCoordinateSchema.annotate({
      description:
        'Optional. Informs the front-end application where to draw this error catcher config on the UI.',
    }),
  ),
  successPolicy: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaSuccessPolicySchema.annotate({
      description: 'Optional. Determines what action to take upon successful task completion.',
    }),
  ),
  synchronousCallFailurePolicy: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaFailurePolicySchema.annotate({
      description:
        'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for synchronous calls to Eventbus alone (Post).',
    }),
  ),
  task: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The name for the task.' }),
  ),
  taskExecutionStrategy: Schema.optionalKey(
    Schema.Literals([
      'TASK_EXECUTION_STRATEGY_UNSPECIFIED',
      'WHEN_ALL_SUCCEED',
      'WHEN_ANY_SUCCEED',
      'WHEN_ALL_TASKS_AND_CONDITIONS_SUCCEED',
    ]).annotate({
      description: 'Optional. The policy dictating the execution strategy of this task.',
    }),
  ),
  taskId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The identifier of this task within its parent event config, specified by the client. This should be unique among all the tasks belong to the same event config. We use this field as the identifier to find next tasks (via field `next_tasks.task_id`).',
    }),
  ),
  taskTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Used to define task-template name if task is of type task-template',
    }),
  ),
}).annotate({
  description:
    'The task configuration details. This is not the implementation of Task. There might be multiple TaskConfigs for the same Task.',
})

export type GoogleCloudIntegrationsV1alphaTaskConfig = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaTaskConfigSchema
>

export const GoogleCloudIntegrationsV1alphaTriggerConfigSchema = Schema.Struct({
  alertConfig: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema).annotate({
      description:
        'Optional. An alert threshold configuration for the [trigger + client + integration] tuple. If these values are not specified in the trigger config, default values will be populated by the system. Note that there must be exactly one alert threshold configured per [client + trigger + integration] when published.',
    }),
  ),
  cloudSchedulerConfig: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema.annotate({
      description: 'Optional. Cloud Scheduler Trigger related metadata',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. User-provided description intended to give additional business context about the task.',
    }),
  ),
  errorCatcherId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The user created label for a particular trigger.',
    }),
  ),
  nextTasksExecutionPolicy: Schema.optionalKey(
    Schema.Literals([
      'NEXT_TASKS_EXECUTION_POLICY_UNSPECIFIED',
      'RUN_ALL_MATCH',
      'RUN_FIRST_MATCH',
    ]).annotate({ description: 'Optional. Dictates how next tasks will be executed.' }),
  ),
  position: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaCoordinateSchema.annotate({
      description:
        'Optional. Informs the front-end application where to draw this error catcher config on the UI.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Configurable properties of the trigger, not to be confused with integration parameters. E.g. "name" is a property for API triggers and "subscription" is a property for Pub/sub triggers.',
    }),
  ),
  startTasks: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaNextTaskSchema).annotate({
      description:
        'Optional. Set of tasks numbers from where the integration execution is started by this trigger. If this is empty, then integration is executed with default start tasks. In the list of start tasks, none of two tasks can have direct ancestor-descendant relationships (i.e. in a same integration execution graph).',
    }),
  ),
  triggerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The backend trigger ID.' }),
  ),
  triggerNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A number to uniquely identify each trigger config within the integration on UI.',
    }),
  ),
  triggerType: Schema.optionalKey(
    Schema.Literals([
      'TRIGGER_TYPE_UNSPECIFIED',
      'CRON',
      'API',
      'SFDC_CHANNEL',
      'CLOUD_PUBSUB_EXTERNAL',
      'SFDC_CDC_CHANNEL',
      'CLOUD_SCHEDULER',
    ]).annotate({ description: 'Optional. Type of trigger' }),
  ),
}).annotate({ description: 'Configuration detail of a trigger.' })

export type GoogleCloudIntegrationsV1alphaTriggerConfig = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaTriggerConfigSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationVersionSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Auto-generated.', readOnly: true }),
  ),
  databasePersistencePolicy: Schema.optionalKey(
    Schema.Literals([
      'DATABASE_PERSISTENCE_POLICY_UNSPECIFIED',
      'DATABASE_PERSISTENCE_DISABLED',
    ]).annotate({
      description:
        'Optional. Flag to disable database persistence for execution data, including event execution info, execution export info, execution metadata index and execution param index.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The integration description.' }),
  ),
  errorCatcherConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema).annotate({
      description: "Optional. Error Catch Task configuration for the integration. It's optional.",
    }),
  ),
  integrationParameters: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaIntegrationParameterSchema).annotate({
      description:
        'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
    }),
  ),
  integrationParametersInternal: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema.annotate({
      description:
        'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
    }),
  ),
  lastModifierEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
    }),
  ),
  lockHolder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The edit lock holder's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Auto-generated primary key.',
      readOnly: true,
    }),
  ),
  origin: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UI',
      'PIPER_V2',
      'PIPER_V3',
      'APPLICATION_IP_PROVISIONING',
    ]).annotate({
      description: 'Optional. The origin that indicates where this integration is coming from.',
    }),
  ),
  parentTemplateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The id of the template which was used to create this integration_version.',
    }),
  ),
  runAsServiceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The run-as service account email, if set and auth config is not configured, that will be used to generate auth token to be used in Connector task, Rest caller task and Cloud function task.',
    }),
  ),
  snapshotNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An increasing sequence that is set when a new snapshot is created. The last created snapshot can be identified by [workflow_name, org_id latest(snapshot_number)]. However, last created snapshot need not be same as the HEAD. So users should always use "HEAD" tag to identify the head.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'INTEGRATION_STATE_UNSPECIFIED',
      'DRAFT',
      'ACTIVE',
      'ARCHIVED',
      'SNAPSHOT',
    ]).annotate({
      description: 'Output only. User should not set it as an input.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'DRAFT', 'ACTIVE', 'ARCHIVED', 'SNAPSHOT']).annotate({
      description: 'Output only. Generated by eventbus. User should not set it as an input.',
      readOnly: true,
    }),
  ),
  taskConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaTaskConfigSchema).annotate({
      description:
        "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
    }),
  ),
  taskConfigsInternal: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema).annotate({
      description:
        "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
    }),
  ),
  teardown: Schema.optionalKey(
    EnterpriseCrmEventbusProtoTeardownSchema.annotate({
      description:
        'Optional. Contains a graph of tasks that will be executed before putting the event in a terminal state (SUCCEEDED/FAILED/FATAL), regardless of success or failure, similar to "finally" in code.',
    }),
  ),
  triggerConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaTriggerConfigSchema).annotate({
      description: 'Optional. Trigger configurations.',
    }),
  ),
  triggerConfigsInternal: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema).annotate({
      description: 'Optional. Trigger configurations.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Auto-generated.', readOnly: true }),
  ),
  userLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A user-defined label that annotates an integration version. Typically, this is only set when the integration version is created.',
    }),
  ),
}).annotate({ description: 'The integration version definition.' })

export type GoogleCloudIntegrationsV1alphaIntegrationVersion = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaIntegrationVersionSchema
>

export const GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema = Schema.Struct({
  suspensionResult: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User passed in suspension result and will be used to control workflow execution branching behavior by setting up corresponnding edge condition with suspension result. For example, if you want to lift the suspension, you can pass "Approved", or if you want to reject the suspension and terminate workfloe execution, you can pass "Rejected" and terminate the workflow execution with configuring the edge condition.',
    }),
  ),
}).annotate({ description: 'Request for lift Suspension' })

export type GoogleCloudIntegrationsV1alphaLiftSuspensionRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema = Schema.Struct({
  eventExecutionInfoId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Execution Id that will be returned' }),
  ),
}).annotate({ description: 'Response of lift Suspense' })

export type GoogleCloudIntegrationsV1alphaLiftSuspensionResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema = Schema.Struct({
  scriptId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the Apps Script project to be linked.' }),
  ),
}).annotate({ description: 'Request for LinkAppsScriptProject rpc call.' })

export type GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema
>

export const GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema = Schema.Struct({
  scriptId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the linked Apps Script project.' }),
  ),
}).annotate({ description: 'Response for LinkAppsScriptProject rpc call.' })

export type GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema = Schema.Struct({
  authConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaAuthConfigSchema).annotate({
      description: 'The list of AuthConfigs retrieved.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token used to retrieve the next page of results.' }),
  ),
}).annotate({ description: 'Response to list AuthConfigs.' })

export type GoogleCloudIntegrationsV1alphaListAuthConfigsResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema = Schema.Struct({
  certificates: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaCertificateSchema).annotate({
      description: 'The list of Certificates retrieved.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token used to retrieve the next page of results.' }),
  ),
}).annotate({ description: 'Response to list Certificates.' })

export type GoogleCloudIntegrationsV1alphaListCertificatesResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema = Schema.Struct({
  connections: Schema.optionalKey(
    Schema.Array(GoogleCloudConnectorsV1ConnectionSchema).annotate({ description: 'Connections.' }),
  ),
  nextPageToken: Schema.optionalKey(Schema.String.annotate({ description: 'Next page token.' })),
}).annotate({ description: 'Response containing Connections listed by region.' })

export type GoogleCloudIntegrationsV1alphaListConnectionsResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema = Schema.Struct({
  executionInfos: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema).annotate({
      description: 'Required. The detailed information of requested executions.',
    }),
  ),
  executions: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaExecutionSchema).annotate({
      description: 'The detailed information of requested executions',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token used to retrieve the next page results.' }),
  ),
}).annotate({ description: 'Response for listing the integration execution data.' })

export type GoogleCloudIntegrationsV1alphaListExecutionsResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema = Schema.Struct({
  integrationVersions: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema).annotate({
      description: 'The integrations which match the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  noPermission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user has no permission on the version or not.',
    }),
  ),
}).annotate({ description: 'Response for ListIntegrationVersions.' })

export type GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema = Schema.Struct({
  integrations: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaIntegrationSchema).annotate({
      description: 'The integrations which match the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The next page token for the response.' }),
  ),
}).annotate({ description: 'Response for ListIntegrations.' })

export type GoogleCloudIntegrationsV1alphaListIntegrationsResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the action.' })),
  inputSchema: Schema.optionalKey(
    Schema.String.annotate({ description: 'Input parameter schema for the action.' }),
  ),
  outputSchema: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output parameter schema for the action.' }),
  ),
}).annotate({ description: 'Metadata of an action, including schemas for its inputs and outputs.' })

export type GoogleCloudIntegrationsV1alphaRuntimeActionSchema = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema
>

export const GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(Schema.String.annotate({ description: 'Next page token.' })),
  runtimeActionSchemas: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema).annotate({
      description: 'Runtime action schemas.',
    }),
  ),
}).annotate({ description: 'Response for listing RuntimeActionSchemas for a specific Connection.' })

export type GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema
>

export const GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema = Schema.Struct({
  arrayFieldSchema: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The above schema, but for an array of the associated entity.',
    }),
  ),
  entity: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the entity.' })),
  fieldSchema: Schema.optionalKey(
    Schema.String.annotate({ description: 'List of fields in the entity.' }),
  ),
}).annotate({ description: 'Metadata of an entity, including a schema for its properties.' })

export type GoogleCloudIntegrationsV1alphaRuntimeEntitySchema = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema
>

export const GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(Schema.String.annotate({ description: 'Next page token.' })),
  runtimeEntitySchemas: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema).annotate({
      description: 'Runtime entity schemas.',
    }),
  ),
}).annotate({ description: 'Response for listing RuntimeEntitySchemas for a specific Connection.' })

export type GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSfdcChannelSchema = Schema.Struct({
  channelTopic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Channel topic defined by salesforce once an channel is opened',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the channel is created',
      readOnly: true,
    }),
  ),
  deleteTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the channel was deleted. Empty if not deleted.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description for this channel' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Client level unique name/alias to easily reference a channel.',
    }),
  ),
  isActive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
    }),
  ),
  lastReplayId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last sfdc messsage replay id for channel' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the SFDC channel projects/{project}/locations/{location}/sfdcInstances/{sfdc_instance}/sfdcChannels/{sfdc_channel}.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the channel was last updated',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The SfdcChannel that points to a CDC or Platform Event Channel.' })

export type GoogleCloudIntegrationsV1alphaSfdcChannel = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaSfdcChannelSchema
>

export const GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token used to retrieve the next page of results.' }),
  ),
  sfdcChannels: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaSfdcChannelSchema).annotate({
      description: 'The list of SfdcChannels retrieved.',
    }),
  ),
}).annotate({ description: 'Response to list SfdcChannels.' })

export type GoogleCloudIntegrationsV1alphaListSfdcChannelsResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSfdcInstanceSchema = Schema.Struct({
  authConfigId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of AuthConfigs that can be tried to open the channel to SFDC',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the instance is created',
      readOnly: true,
    }),
  ),
  deleteTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the instance was deleted. Empty if not deleted.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the sfdc instance.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User selected unique name/alias to easily reference an instance.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the SFDC instance projects/{project}/locations/{location}/sfdcInstances/{sfdcInstance}.',
    }),
  ),
  serviceAuthority: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL used for API calls after authentication (the login authority is configured within the referenced AuthConfig).',
    }),
  ),
  sfdcOrgId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SFDC Org Id. This is defined in salesforce.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the instance was last updated',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'The SfdcInstance resource use to hold channels and connection config data.',
})

export type GoogleCloudIntegrationsV1alphaSfdcInstance = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaSfdcInstanceSchema
>

export const GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token used to retrieve the next page of results.' }),
  ),
  sfdcInstances: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema).annotate({
      description: 'The list of SfdcInstances retrieved.',
    }),
  ),
}).annotate({ description: 'Response to list SfdcInstances.' })

export type GoogleCloudIntegrationsV1alphaListSfdcInstancesResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema = Schema.Struct({
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time after which the suspension expires, if no action taken.',
      readOnly: true,
    }),
  ),
  liftWhenExpired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the suspension will be REJECTED or LIFTED upon expiration. REJECTED is the default behavior.',
    }),
  ),
  remindTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time after the previous suspension action reminder, if any, is sent using the selected notification option, for a suspension which is still PENDING_UNSPECIFIED.',
    }),
  ),
}).annotate({ description: 'Expiration configs for the approval request.' })

export type GoogleCloudIntegrationsV1alphaSuspensionApprovalExpiration = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema = Schema.Struct({
  customMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Information to provide for recipients.' }),
  ),
  emailAddresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Email addresses to send approval request to.',
    }),
  ),
  expiration: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema.annotate({
      description: 'Indicates the next steps when no external actions happen on the suspension.',
    }),
  ),
}).annotate({ description: 'Configurations for approving the Suspension.' })

export type GoogleCloudIntegrationsV1alphaSuspensionApprovalConfig = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionAuditSchema = Schema.Struct({
  resolveTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time at which this suspension was resolved.' }),
  ),
  resolver: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address of the person who resolved this suspension.',
    }),
  ),
}).annotate({ description: 'Contains when and by whom the suspension was resolved.' })

export type GoogleCloudIntegrationsV1alphaSuspensionAudit = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaSuspensionAuditSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionSchema = Schema.Struct({
  approvalConfig: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema.annotate({
      description: 'Controls the notifications and approval permissions for this suspension.',
    }),
  ),
  audit: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaSuspensionAuditSchema.annotate({
      description: 'Metadata pertaining to the resolution of this suspension.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Auto-generated.', readOnly: true }),
  ),
  eventExecutionInfoId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. ID of the associated execution.' }),
  ),
  integration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the originating integration.' }),
  ),
  lastModifyTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Auto-generated.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource name for suspensions suspension/{suspension_id}',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['RESOLUTION_STATE_UNSPECIFIED', 'PENDING', 'REJECTED', 'LIFTED']).annotate({
      description:
        'Required. State of this suspension, indicating what action a resolver has taken.',
    }),
  ),
  suspensionConfig: Schema.optionalKey(
    EnterpriseCrmEventbusProtoSuspensionConfigSchema.annotate({
      description: 'Controls the notifications and resolver permissions for this suspension.',
    }),
  ),
  taskId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Task id of the associated SuspensionTask.' }),
  ),
}).annotate({ description: 'A record representing a suspension.' })

export type GoogleCloudIntegrationsV1alphaSuspension = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaSuspensionSchema
>

export const GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to retrieve the next page of results.' }),
  ),
  suspensions: Schema.optionalKey(
    Schema.Array(GoogleCloudIntegrationsV1alphaSuspensionSchema).annotate({
      description:
        'The suspensions for the relevant execution which the caller has permissions to view and resolve.',
    }),
  ),
}).annotate({ description: 'Response for Suspensions.ListSuspensions.' })

export type GoogleCloudIntegrationsV1alphaListSuspensionsResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema = Schema.Struct({
  cloudKmsConfig: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.annotate({
      description:
        'Optional. OPTIONAL: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
    }),
  ),
  createSampleWorkflows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates if sample workflow should be created along with provisioning',
    }),
  ),
  provisionGmek: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Optional. Indicates provision with GMEK or CMEK' }),
  ),
}).annotate({ description: 'Request for the Provision rpc' })

export type GoogleCloudIntegrationsV1alphaProvisionClientRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema
>

export const GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request for PublishIntegrationVersion.' })

export type GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response for PublishIntegrationVersion.' })

export type GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema = Schema.Struct({
  suspension: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaSuspensionSchema.annotate({
      description:
        'Suspension, containing the event_execution_info_id, task_id, and state to set on the corresponding suspension record.',
    }),
  ),
}).annotate({ description: 'Request for [Suspensions.ResolveSuspensions].' })

export type GoogleCloudIntegrationsV1alphaResolveSuspensionRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response for Suspensions.ResolveSuspensions.' })

export type GoogleCloudIntegrationsV1alphaResolveSuspensionResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema = Schema.Struct({
  inputParameters: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudIntegrationsV1alphaValueTypeSchema).annotate({
      description: 'Optional. Input parameters used by integration execution.',
    }),
  ),
  parameterEntries: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema).annotate({
      description:
        'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
    }),
  ),
  parameters: Schema.optionalKey(
    EnterpriseCrmEventbusProtoEventParametersSchema.annotate({
      description: 'Passed in as parameters to each integration execution.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
    }),
  ),
  scheduleTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time that the integration should be executed. If the time is less or equal to the current time, the integration is executed immediately.',
    }),
  ),
  triggerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id)',
    }),
  ),
}).annotate({ description: 'The request for scheduling an integration.' })

export type GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema
>

export const GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema = Schema.Struct({
  executionInfoIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The execution info id for the executed integrations.',
    }),
  ),
}).annotate({ description: 'The response for executing an integration.' })

export type GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema = Schema.Struct({
  cloudKmsConfig: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.annotate({
      description:
        'Required. REQUIRED: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
    }),
  ),
}).annotate({ description: 'Request for the SwitchEncryption rpc' })

export type GoogleCloudIntegrationsV1alphaSwitchEncryptionRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request for TakeoverEditLock.' })

export type GoogleCloudIntegrationsV1alphaTakeoverEditLockRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema
>

export const GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema = Schema.Struct({
  integrationVersion: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.annotate({
      description: 'Version after the lock is acquired by the new user.',
    }),
  ),
}).annotate({ description: 'Response for TakeoverEditLock.' })

export type GoogleCloudIntegrationsV1alphaTakeoverEditLockResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema
>

export const GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. This is used to identify the client on whose behalf the event will be executed.',
    }),
  ),
  deadlineSecondsTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. custom deadline of the rpc' }),
  ),
  inputParameters: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudIntegrationsV1alphaValueTypeSchema).annotate({
      description: 'Optional. Input parameters used during integration execution.',
    }),
  ),
  integrationVersion: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.annotate({
      description: 'Required. integration config to execute the workflow',
    }),
  ),
  parameters: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.annotate({
      description: 'Optional. Passed in as parameters to each integration execution.',
    }),
  ),
  testMode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Can be specified in the event request, otherwise false (default). If true, enables tasks with condition "test_mode = true". If false, disables tasks with condition "test_mode = true" if global test mode (set by platform) is also false {@link EventBusConfig}.',
    }),
  ),
  triggerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
    }),
  ),
}).annotate({ description: 'The request for testing an integration.' })

export type GoogleCloudIntegrationsV1alphaTestIntegrationsRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema
>

export const GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema = Schema.Struct({
  eventParameters: Schema.optionalKey(
    EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.annotate({
      description: 'Details for the integration that were executed.',
    }),
  ),
  executionFailed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is true if any execution in the integration failed. False otherwise.',
    }),
  ),
  executionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the execution corresponding to this run of integration.',
    }),
  ),
  parameterEntries: Schema.optionalKey(
    Schema.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema).annotate({
      description:
        'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudIntegrationsV1alphaValueTypeSchema).annotate({
      description:
        'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
    }),
  ),
}).annotate({ description: 'The response for testing an integration.' })

export type GoogleCloudIntegrationsV1alphaTestIntegrationsResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request for UnpublishIntegrationVersion.' })

export type GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The textproto of the integration_version.' }),
  ),
  fileFormat: Schema.optionalKey(
    Schema.Literals(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML']).annotate({
      description: 'File format for upload request.',
    }),
  ),
}).annotate({ description: 'Request for UploadIntegrationVersion.' })

export type GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequest = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema = Schema.Struct({
  integrationVersion: Schema.optionalKey(
    GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.annotate({
      description: 'The uploaded integration.',
    }),
  ),
}).annotate({ description: 'Response for UploadIntegrationVersion.' })

export type GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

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
      code: Schema.optionalKey(Schema.String),
      gcpProjectId: Schema.optionalKey(Schema.String),
      product: Schema.optionalKey(
        Schema.Literals(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY']),
      ),
      redirectUri: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema),
})

export const getV1ConnectorPlatformRegionsEnumerateHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema,
  ),
})

export const postV1IntegrationVersionTakeoverEditLockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ integrationVersion: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaSfdcChannelSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      updateMask: Schema.optionalKey(Schema.String),
      'clientCertificate.passphrase': Schema.optionalKey(Schema.String),
      'clientCertificate.sslCertificate': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaSfdcChannelSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaSfdcChannelSchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema),
})

export const getV1NameDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      fileFormat: Schema.optionalKey(Schema.Literals(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema,
  ),
})

export const postV1NameExecuteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema,
  ),
})

export const postV1NameLiftHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema),
})

export const postV1NamePublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema,
  ),
})

export const postV1NameResolveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema,
  ),
})

export const postV1NameScheduleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema,
  ),
})

export const postV1NameTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema),
})

export const postV1NameUnpublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1ParentAppsScriptProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema,
  ),
})

export const postV1ParentAppsScriptProjectsLinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema,
  ),
})

export const getV1ParentAuthConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema),
})

export const postV1ParentAuthConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      'clientCertificate.encryptedPrivateKey': Schema.optionalKey(Schema.String),
      'clientCertificate.passphrase': Schema.optionalKey(Schema.String),
      'clientCertificate.sslCertificate': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaAuthConfigSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaAuthConfigSchema),
})

export const getV1ParentCertificatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema),
})

export const postV1ParentCertificatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaCertificateSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaCertificateSchema),
})

export const getV1ParentClientmetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema,
  ),
})

export const getV1ParentClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaGetClientResponseSchema),
})

export const postV1ParentClientsDeprovisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1ParentClientsProvisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1ParentClientsSwitchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1ParentCloudFunctionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema,
  ),
})

export const getV1ParentConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema),
})

export const getV1ParentExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      'filterParams.customFilter': Schema.optionalKey(Schema.String),
      'filterParams.endTime': Schema.optionalKey(Schema.String),
      'filterParams.eventStatuses': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filterParams.executionId': Schema.optionalKey(Schema.String),
      'filterParams.parameterKey': Schema.optionalKey(Schema.String),
      'filterParams.parameterPairKey': Schema.optionalKey(Schema.String),
      'filterParams.parameterPairValue': Schema.optionalKey(Schema.String),
      'filterParams.parameterType': Schema.optionalKey(Schema.String),
      'filterParams.parameterValue': Schema.optionalKey(Schema.String),
      'filterParams.startTime': Schema.optionalKey(Schema.String),
      'filterParams.taskStatuses': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filterParams.workflowName': Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
      readMask: Schema.optionalKey(Schema.String),
      refreshAcl: Schema.optionalKey(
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
      truncateParams: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema),
})

export const getV1ParentIntegrationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema),
})

export const getV1ParentRuntimeActionSchemasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema,
  ),
})

export const getV1ParentRuntimeEntitySchemasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema,
  ),
})

export const getV1ParentSfdcChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema),
})

export const postV1ParentSfdcChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaSfdcChannelSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaSfdcChannelSchema),
})

export const getV1ParentSfdcInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema,
  ),
})

export const postV1ParentSfdcInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema),
})

export const getV1ParentSuspensionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema),
})

export const getV1ParentVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      fieldMask: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema,
  ),
})

export const postV1ParentVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      newIntegration: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema),
})

export const postV1ParentVersionsUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema,
  ),
})
