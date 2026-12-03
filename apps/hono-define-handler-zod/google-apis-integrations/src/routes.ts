import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CrmlogErrorCodeSchema = z
  .object({
    commonErrorCode: z
      .enum([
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
      ])
      .exactOptional(),
  })
  .meta({
    description:
      'Registered ids for errors, as "oneof" enums. Each task or logical grouping of tasks may share the same enum.',
  })

export type CrmlogErrorCode = z.infer<typeof CrmlogErrorCodeSchema>

export const EnterpriseCrmEventbusAuthconfigAuthConfigTaskParamSchema = z.object({
  allowedCredentialTypes: z
    .array(
      z.enum([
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
    )
    .meta({
      description:
        'Defines the credential types to be supported as Task may restrict specific types to use, e.g. Cloud SQL Task will use username/password type only.',
    })
    .exactOptional(),
  allowedServiceAccountInContext: z.boolean().exactOptional(),
  authConfigId: z.string().meta({ description: 'UUID of the AuthConfig.' }).exactOptional(),
  scope: z
    .string()
    .meta({ description: 'A space-delimited list of requested scope permissions.' })
    .exactOptional(),
  useServiceAccountInContext: z.boolean().exactOptional(),
})

export type EnterpriseCrmEventbusAuthconfigAuthConfigTaskParam = z.infer<
  typeof EnterpriseCrmEventbusAuthconfigAuthConfigTaskParamSchema
>

export const EnterpriseCrmEventbusProtoTokenSchema = z.object({
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type EnterpriseCrmEventbusProtoToken = z.infer<typeof EnterpriseCrmEventbusProtoTokenSchema>

export const EnterpriseCrmEventbusProtoAddressSchema = z
  .object({
    email: z.string().meta({ description: 'Required.' }).exactOptional(),
    name: z.string().exactOptional(),
    tokens: z.array(EnterpriseCrmEventbusProtoTokenSchema).exactOptional(),
  })
  .meta({
    description:
      'Email address along with optional name and tokens. These tokens will be substituted for the variables in the form of [{var_name}], where var_name could be any string of no more than 32 bytes.',
  })

export type EnterpriseCrmEventbusProtoAddress = z.infer<
  typeof EnterpriseCrmEventbusProtoAddressSchema
>

export const EnterpriseCrmEventbusProtoDoubleArraySchema = z.object({
  values: z.array(z.number()).exactOptional(),
})

export type EnterpriseCrmEventbusProtoDoubleArray = z.infer<
  typeof EnterpriseCrmEventbusProtoDoubleArraySchema
>

export const EnterpriseCrmEventbusProtoIntArraySchema = z.object({
  values: z.array(z.string()).exactOptional(),
})

export type EnterpriseCrmEventbusProtoIntArray = z.infer<
  typeof EnterpriseCrmEventbusProtoIntArraySchema
>

export const EnterpriseCrmEventbusProtoStringArraySchema = z.object({
  values: z.array(z.string()).exactOptional(),
})

export type EnterpriseCrmEventbusProtoStringArray = z.infer<
  typeof EnterpriseCrmEventbusProtoStringArraySchema
>

export const EnterpriseCrmEventbusProtoValueTypeSchema = z
  .object({
    booleanValue: z.boolean().exactOptional(),
    doubleArray: EnterpriseCrmEventbusProtoDoubleArraySchema.exactOptional(),
    doubleValue: z.number().exactOptional(),
    intArray: EnterpriseCrmEventbusProtoIntArraySchema.exactOptional(),
    intValue: z.string().exactOptional(),
    protoValue: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .exactOptional(),
    stringArray: EnterpriseCrmEventbusProtoStringArraySchema.exactOptional(),
    stringValue: z.string().exactOptional(),
  })
  .meta({
    description:
      'Used for define type for values. Currently supported value types include int, string, double, array, and any proto message.',
  })

export type EnterpriseCrmEventbusProtoValueType = z.infer<
  typeof EnterpriseCrmEventbusProtoValueTypeSchema
>

export const EnterpriseCrmLoggingGwsSanitizeOptionsSchema = z
  .object({
    isAlreadySanitized: z
      .boolean()
      .meta({
        description:
          'If true, the value has already been sanitized and needs no further sanitization. For instance, a D3 customer id is already an obfuscated entity and *might not* need further sanitization.',
      })
      .exactOptional(),
    logType: z
      .array(z.enum(['LOG_TYPE_UNSPECIFIED', 'GWS', 'GTS', 'ALL']))
      .meta({ description: 'To which type(s) of logs the sanitize options apply.' })
      .exactOptional(),
    privacy: z
      .enum(['PRIVACY_TYPE_UNSPECIFIED', 'NOT_PII', 'PII', 'SPII', 'UNSURE'])
      .exactOptional(),
    sanitizeType: z
      .enum([
        'SANITIZE_TYPE_UNSPECIFIED',
        'SCRUB',
        'ANONYMIZE',
        'ANONYMIZE_LIMITED_REPEATABLE',
        'OBFUSCATE',
        'ENCRYPT',
        'DO_NOT_SANITIZE',
      ])
      .exactOptional(),
  })
  .meta({
    description:
      "Identifies whether a field contains, or may contain, PII or sensitive data, and how to sanitize the field if it does. If a field's privacy type cannot be determined then it is sanitized (e.g., scrubbed). The specific sanitizer implementation is determined by run-time configuration and environment options (e.g., prod vs. qa). next_id: 5",
  })

export type EnterpriseCrmLoggingGwsSanitizeOptions = z.infer<
  typeof EnterpriseCrmLoggingGwsSanitizeOptionsSchema
>

export const EnterpriseCrmLoggingGwsFieldLimitsSchema = z
  .object({
    logAction: z.enum(['LOG_ACTION_UNSPECIFIED', 'DONT_LOG', 'LOG']).exactOptional(),
    logType: z
      .array(z.enum(['LOG_TYPE_UNSPECIFIED', 'GWS', 'GTS', 'ALL']))
      .meta({ description: 'To which type(s) of logs the limits apply.' })
      .exactOptional(),
    maxArraySize: z
      .int32()
      .meta({
        description:
          'maximum array size. If the array exceds this size, the field (list) is truncated.',
      })
      .exactOptional(),
    maxStringLength: z
      .int32()
      .meta({
        description:
          'maximum string length. If the field exceeds this amount the field is shortened.',
      })
      .exactOptional(),
    shortenerType: z
      .enum([
        'SHORTENER_TYPE_UNSPECIFIED',
        'SHORTEN',
        'HASH',
        'SHORTEN_WITH_HASH',
        'SHORTEN_EMAIL',
        'SHORTEN_EMAIL_WITH_HASH',
        'SHORTEN_DOMAIN',
      ])
      .exactOptional(),
  })
  .meta({
    description:
      'Describes string and array limits when writing to logs. When a limit is exceeded the *shortener_type* describes how to shorten the field. next_id: 6',
  })

export type EnterpriseCrmLoggingGwsFieldLimits = z.infer<
  typeof EnterpriseCrmLoggingGwsFieldLimitsSchema
>

export const EnterpriseCrmEventbusProtoLogSettingsSchema = z
  .object({
    logFieldName: z
      .string()
      .meta({
        description:
          'The name of corresponding logging field of the event property. If omitted, assumes the same name as the event property key.',
      })
      .exactOptional(),
    sanitizeOptions: EnterpriseCrmLoggingGwsSanitizeOptionsSchema.meta({
      description: 'Contains the scrubbing options, such as whether to scrub, obfuscate, etc.',
    }).exactOptional(),
    seedPeriod: z.enum(['SEED_PERIOD_UNSPECIFIED', 'DAY', 'WEEK', 'MONTH']).exactOptional(),
    seedScope: z
      .enum(['SEED_SCOPE_UNSPECIFIED', 'EVENT_NAME', 'TIME_PERIOD', 'PARAM_NAME'])
      .exactOptional(),
    shorteningLimits: EnterpriseCrmLoggingGwsFieldLimitsSchema.meta({
      description:
        'Contains the field limits for shortening, such as max string length and max array length.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The LogSettings define the logging attributes for an event property. These attributes are used to map the property to the parameter in the log proto. Also used to define scrubbing/truncation behavior and PII information.',
  })

export type EnterpriseCrmEventbusProtoLogSettings = z.infer<
  typeof EnterpriseCrmEventbusProtoLogSettingsSchema
>

export const EnterpriseCrmEventbusProtoAttributesSchema = z
  .object({
    dataType: z
      .enum(['DATA_TYPE_UNSPECIFIED', 'EMAIL', 'URL', 'CURRENCY', 'TIMESTAMP', 'DOMAIN_NAME'])
      .meta({
        description: 'Things like URL, Email, Currency, Timestamp (rather than string, int64...)',
      })
      .exactOptional(),
    defaultValue: EnterpriseCrmEventbusProtoValueTypeSchema.meta({
      description: 'Used to define defaults.',
    }).exactOptional(),
    isRequired: z
      .boolean()
      .meta({
        description:
          'Required for event execution. The validation will be done by the event bus when the event is triggered.',
      })
      .exactOptional(),
    isSearchable: z
      .boolean()
      .meta({
        description:
          'Used to indicate if a ParameterEntry should be converted to ParamIndexes for ST-Spanner full-text search. DEPRECATED: use searchable.',
      })
      .exactOptional(),
    logSettings: EnterpriseCrmEventbusProtoLogSettingsSchema.meta({
      description: 'See',
    }).exactOptional(),
    searchable: z.enum(['UNSPECIFIED', 'YES', 'NO']).exactOptional(),
    taskVisibility: z
      .array(z.string())
      .meta({ description: 'List of tasks that can view this property, if empty then all.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Attributes are additional options that can be associated with each event property. For more information, see',
  })

export type EnterpriseCrmEventbusProtoAttributes = z.infer<
  typeof EnterpriseCrmEventbusProtoAttributesSchema
>

export const EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema = z
  .object({
    enumStrings: z.array(z.string()).exactOptional(),
    filterType: z.enum(['DEFAULT_INCLUSIVE', 'EXCLUSIVE']).exactOptional(),
  })
  .meta({ description: 'List of error enums for alerts.' })

export type EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumList = z.infer<
  typeof EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema
>

export const EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema = z
  .object({ absolute: z.string().exactOptional(), percentage: z.int32().exactOptional() })
  .meta({
    description:
      'The threshold value of the metric, above or below which the alert should be triggered. See EventAlertConfig or TaskAlertConfig for the different alert metric types in each case. For the *RATE metrics, one or both of these fields may be set. Zero is the default value and can be left at that. For *PERCENTILE_DURATION metrics, one or both of these fields may be set, and also, the duration threshold value should be specified in the threshold_duration_ms member below. For *AVERAGE_DURATION metrics, these fields should not be set at all. A different member, threshold_duration_ms, must be set in the EventAlertConfig or the TaskAlertConfig.',
  })

export type EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValue = z.infer<
  typeof EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema
>

export const EnterpriseCrmEventbusProtoBaseFunctionSchema = z.object({
  functionName: z
    .enum([
      'UNSPECIFIED',
      'NOW_IN_MILLIS',
      'INT_LIST',
      'ENVIRONMENT',
      'GET_EXECUTION_ID',
      'GET_INTEGRATION_NAME',
      'GET_REGION',
      'GET_UUID',
      'GET_PROJECT_ID',
    ])
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoBaseFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoBaseFunctionSchema
>

export const EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema = z.object({
  functionName: z
    .enum([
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
    ])
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoBooleanArrayFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoBooleanFunctionSchema = z.object({
  functionName: z
    .enum([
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
    ])
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoBooleanFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoBooleanFunctionSchema
>

export const EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema = z.object({
  functionName: z
    .enum([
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
    ])
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoDoubleArrayFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoDoubleFunctionSchema = z.object({
  functionName: z
    .enum([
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
    ])
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoDoubleFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoDoubleFunctionSchema
>

export const EnterpriseCrmEventbusProtoIntArrayFunctionSchema = z.object({
  functionName: z
    .enum([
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
    ])
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoIntArrayFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoIntArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoIntFunctionSchema = z.object({
  functionName: z
    .enum([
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
    ])
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoIntFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoIntFunctionSchema
>

export const EnterpriseCrmEventbusProtoJsonFunctionSchema = z.object({
  functionName: z
    .enum([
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
    ])
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoJsonFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoJsonFunctionSchema
>

export const EnterpriseCrmEventbusProtoProtoArrayFunctionSchema = z.object({
  functionName: z
    .enum([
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
    ])
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoProtoArrayFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoProtoArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoProtoFunctionSchema = z.object({
  functionName: z
    .enum([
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
    ])
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoProtoFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoProtoFunctionSchema
>

export const EnterpriseCrmEventbusProtoStringArrayFunctionSchema = z.object({
  functionName: z
    .enum([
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
    ])
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoStringArrayFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoStringArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoStringFunctionSchema = z.object({
  functionName: z
    .enum([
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
    ])
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoStringFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoStringFunctionSchema
>

export const EnterpriseCrmEventbusProtoFunctionTypeSchema = z.object({
  baseFunction: EnterpriseCrmEventbusProtoBaseFunctionSchema.meta({
    description: 'LINT.IfChange',
  }).exactOptional(),
  booleanArrayFunction: EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema.exactOptional(),
  booleanFunction: EnterpriseCrmEventbusProtoBooleanFunctionSchema.exactOptional(),
  doubleArrayFunction: EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema.exactOptional(),
  doubleFunction: EnterpriseCrmEventbusProtoDoubleFunctionSchema.exactOptional(),
  intArrayFunction: EnterpriseCrmEventbusProtoIntArrayFunctionSchema.exactOptional(),
  intFunction: EnterpriseCrmEventbusProtoIntFunctionSchema.exactOptional(),
  jsonFunction: EnterpriseCrmEventbusProtoJsonFunctionSchema.meta({
    description:
      'LINT.ThenChange(//depot/google3/alkali/apps/integrationplatform/client/workflow_editor/utils/transform_function.ts)',
  }).exactOptional(),
  protoArrayFunction: EnterpriseCrmEventbusProtoProtoArrayFunctionSchema.exactOptional(),
  protoFunction: EnterpriseCrmEventbusProtoProtoFunctionSchema.exactOptional(),
  stringArrayFunction: EnterpriseCrmEventbusProtoStringArrayFunctionSchema.exactOptional(),
  stringFunction: EnterpriseCrmEventbusProtoStringFunctionSchema.exactOptional(),
})

export type EnterpriseCrmEventbusProtoFunctionType = z.infer<
  typeof EnterpriseCrmEventbusProtoFunctionTypeSchema
>

export const EnterpriseCrmEventbusProtoBooleanParameterArraySchema = z.object({
  booleanValues: z.array(z.boolean()).exactOptional(),
})

export type EnterpriseCrmEventbusProtoBooleanParameterArray = z.infer<
  typeof EnterpriseCrmEventbusProtoBooleanParameterArraySchema
>

export const EnterpriseCrmEventbusProtoDoubleParameterArraySchema = z.object({
  doubleValues: z.array(z.number()).exactOptional(),
})

export type EnterpriseCrmEventbusProtoDoubleParameterArray = z.infer<
  typeof EnterpriseCrmEventbusProtoDoubleParameterArraySchema
>

export const EnterpriseCrmEventbusProtoIntParameterArraySchema = z.object({
  intValues: z.array(z.string()).exactOptional(),
})

export type EnterpriseCrmEventbusProtoIntParameterArray = z.infer<
  typeof EnterpriseCrmEventbusProtoIntParameterArraySchema
>

export const EnterpriseCrmEventbusProtoProtoParameterArraySchema = z.object({
  protoValues: z
    .array(
      z.record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      ),
    )
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoProtoParameterArray = z.infer<
  typeof EnterpriseCrmEventbusProtoProtoParameterArraySchema
>

export const EnterpriseCrmEventbusProtoSerializedObjectParameterSchema = z.object({
  objectValue: z.string().exactOptional(),
})

export type EnterpriseCrmEventbusProtoSerializedObjectParameter = z.infer<
  typeof EnterpriseCrmEventbusProtoSerializedObjectParameterSchema
>

export const EnterpriseCrmEventbusProtoStringParameterArraySchema = z.object({
  stringValues: z.array(z.string()).exactOptional(),
})

export type EnterpriseCrmEventbusProtoStringParameterArray = z.infer<
  typeof EnterpriseCrmEventbusProtoStringParameterArraySchema
>

export const EnterpriseCrmEventbusProtoParameterValueTypeSchema = z
  .object({
    booleanArray: EnterpriseCrmEventbusProtoBooleanParameterArraySchema.exactOptional(),
    booleanValue: z.boolean().exactOptional(),
    doubleArray: EnterpriseCrmEventbusProtoDoubleParameterArraySchema.exactOptional(),
    doubleValue: z.number().exactOptional(),
    intArray: EnterpriseCrmEventbusProtoIntParameterArraySchema.exactOptional(),
    intValue: z.string().exactOptional(),
    protoArray: EnterpriseCrmEventbusProtoProtoParameterArraySchema.exactOptional(),
    protoValue: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .exactOptional(),
    serializedObjectValue:
      EnterpriseCrmEventbusProtoSerializedObjectParameterSchema.exactOptional(),
    stringArray: EnterpriseCrmEventbusProtoStringParameterArraySchema.exactOptional(),
    stringValue: z.string().exactOptional(),
  })
  .meta({
    description:
      'LINT.IfChange To support various types of parameter values. Next available id: 14',
  })

export type EnterpriseCrmEventbusProtoParameterValueType = z.infer<
  typeof EnterpriseCrmEventbusProtoParameterValueTypeSchema
>

type EnterpriseCrmEventbusProtoBaseValueType = {
  baseFunction?: z.infer<typeof EnterpriseCrmEventbusProtoFunctionSchema>
  literalValue?: z.infer<typeof EnterpriseCrmEventbusProtoParameterValueTypeSchema>
  referenceValue?: string
}

export const EnterpriseCrmEventbusProtoBaseValueSchema: z.ZodType<EnterpriseCrmEventbusProtoBaseValueType> =
  z.object({
    baseFunction: z
      .lazy(() => EnterpriseCrmEventbusProtoFunctionSchema)
      .meta({
        description:
          'Start with a function that does not build on existing values. Eg. CurrentTime, Min, Max, Exists, etc.',
      })
      .exactOptional(),
    literalValue: EnterpriseCrmEventbusProtoParameterValueTypeSchema.meta({
      description: 'Start with a literal value.',
    }).exactOptional(),
    referenceValue: z
      .string()
      .meta({ description: 'Start with a reference value to dereference.' })
      .exactOptional(),
  })

export type EnterpriseCrmEventbusProtoBaseValue = z.infer<
  typeof EnterpriseCrmEventbusProtoBaseValueSchema
>

type EnterpriseCrmEventbusProtoFunctionType2 = {
  functionType?: z.infer<typeof EnterpriseCrmEventbusProtoFunctionTypeSchema>
  parameters?: z.infer<typeof EnterpriseCrmEventbusProtoTransformExpressionSchema>[]
}

export const EnterpriseCrmEventbusProtoFunctionSchema: z.ZodType<EnterpriseCrmEventbusProtoFunctionType2> =
  z.object({
    functionType: EnterpriseCrmEventbusProtoFunctionTypeSchema.meta({
      description: 'The name of the function to perform.',
    }).exactOptional(),
    parameters: z
      .array(z.lazy(() => EnterpriseCrmEventbusProtoTransformExpressionSchema))
      .meta({ description: 'List of parameters required for the transformation.' })
      .exactOptional(),
  })

export type EnterpriseCrmEventbusProtoFunction = z.infer<
  typeof EnterpriseCrmEventbusProtoFunctionSchema
>

type EnterpriseCrmEventbusProtoTransformExpressionType = {
  initialValue?: z.infer<typeof EnterpriseCrmEventbusProtoBaseValueSchema>
  transformationFunctions?: z.infer<typeof EnterpriseCrmEventbusProtoFunctionSchema>[]
}

export const EnterpriseCrmEventbusProtoTransformExpressionSchema: z.ZodType<EnterpriseCrmEventbusProtoTransformExpressionType> =
  z.object({
    initialValue: z
      .lazy(() => EnterpriseCrmEventbusProtoBaseValueSchema)
      .meta({ description: 'Initial value upon which to perform transformations.' })
      .exactOptional(),
    transformationFunctions: z
      .array(z.lazy(() => EnterpriseCrmEventbusProtoFunctionSchema))
      .meta({ description: 'Transformations to be applied sequentially.' })
      .exactOptional(),
  })

export type EnterpriseCrmEventbusProtoTransformExpression = z.infer<
  typeof EnterpriseCrmEventbusProtoTransformExpressionSchema
>

export const EnterpriseCrmEventbusProtoBuganizerNotificationSchema = z.object({
  assigneeEmailAddress: z
    .string()
    .meta({ description: 'Whom to assign the new bug. Optional.' })
    .exactOptional(),
  componentId: z
    .string()
    .meta({
      description: 'ID of the buganizer component within which to create a new issue. Required.',
    })
    .exactOptional(),
  templateId: z
    .string()
    .meta({ description: 'ID of the buganizer template to use. Optional.' })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'Title of the issue to be created. Required.' })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoBuganizerNotification = z.infer<
  typeof EnterpriseCrmEventbusProtoBuganizerNotificationSchema
>

export const EnterpriseCrmEventbusProtoCloudKmsConfigSchema = z.object({
  gcpProjectId: z
    .string()
    .meta({
      description:
        'Optional. The id of GCP project where the KMS key is stored. If not provided, assume the key is stored in the same GCP project defined in Client (tag 14).',
    })
    .exactOptional(),
  keyName: z
    .string()
    .meta({
      description:
        'A Cloud KMS key is a named object containing one or more key versions, along with metadata for the key. A key exists on exactly one key ring tied to a specific location.',
    })
    .exactOptional(),
  keyRingName: z
    .string()
    .meta({
      description:
        "A key ring organizes keys in a specific Google Cloud location and allows you to manage access control on groups of keys. A key ring's name does not need to be unique across a Google Cloud project, but must be unique within a given location.",
    })
    .exactOptional(),
  keyVersionName: z
    .string()
    .meta({
      description:
        "Optional. Each version of a key contains key material used for encryption or signing. A key's version is represented by an integer, starting at 1. To decrypt data or verify a signature, you must use the same key version that was used to encrypt or sign the data.",
    })
    .exactOptional(),
  locationName: z
    .string()
    .meta({ description: 'Location name of the key ring, e.g. "us-west1".' })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoCloudKmsConfig = z.infer<
  typeof EnterpriseCrmEventbusProtoCloudKmsConfigSchema
>

export const EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema = z
  .object({
    cronTab: z
      .string()
      .meta({ description: 'Required. The cron tab of cloud scheduler trigger.' })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({
        description:
          'Optional. When the job was deleted from Pantheon UI, error_message will be populated when Get/List integrations',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description: 'Required. The location where associated cloud scheduler job will be created',
      })
      .exactOptional(),
    serviceAccountEmail: z
      .string()
      .meta({
        description:
          'Required. Service account used by Cloud Scheduler to trigger the integration at scheduled time',
      })
      .exactOptional(),
  })
  .meta({ description: 'Cloud Scheduler Trigger configuration' })

export type EnterpriseCrmEventbusProtoCloudSchedulerConfig = z.infer<
  typeof EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema
>

export const EnterpriseCrmEventbusProtoConditionSchema = z
  .object({
    eventPropertyKey: z
      .string()
      .meta({
        description:
          "Key that's evaluated against the `value`. Please note the data type of the runtime value associated with the key should match the data type of `value`, else an IllegalArgumentException is thrown.",
      })
      .exactOptional(),
    operator: z
      .enum([
        'UNSET',
        'EQUALS',
        'CONTAINS',
        'LESS_THAN',
        'GREATER_THAN',
        'EXISTS',
        'DOES_NOT_EXIST',
        'IS_EMPTY',
        'IS_NOT_EMPTY',
      ])
      .meta({
        description:
          'Operator used to evaluate the condition. Please note that an operator with an inappropriate key/value operand will result in IllegalArgumentException, e.g. CONTAINS with boolean key/value pair.',
      })
      .exactOptional(),
    value: EnterpriseCrmEventbusProtoValueTypeSchema.meta({
      description: "Value that's checked for the key.",
    }).exactOptional(),
  })
  .meta({ description: 'Condition that uses `operator` to evaluate the key against the value.' })

export type EnterpriseCrmEventbusProtoCondition = z.infer<
  typeof EnterpriseCrmEventbusProtoConditionSchema
>

export const EnterpriseCrmEventbusProtoCombinedConditionSchema = z
  .object({
    conditions: z
      .array(EnterpriseCrmEventbusProtoConditionSchema)
      .meta({ description: 'A set of individual constituent conditions.' })
      .exactOptional(),
  })
  .meta({
    description: 'This message recursively combines constituent conditions using logical AND.',
  })

export type EnterpriseCrmEventbusProtoCombinedCondition = z.infer<
  typeof EnterpriseCrmEventbusProtoCombinedConditionSchema
>

export const EnterpriseCrmEventbusProtoConditionResultSchema = z
  .object({
    currentTaskNumber: z.string().meta({ description: 'the current task number.' }).exactOptional(),
    nextTaskNumber: z.string().meta({ description: 'the next task number.' }).exactOptional(),
    result: z
      .boolean()
      .meta({
        description:
          "the result comes out after evaluate the combined condition. True if there's no combined condition specified.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains the combined condition calculation results.' })

export type EnterpriseCrmEventbusProtoConditionResult = z.infer<
  typeof EnterpriseCrmEventbusProtoConditionResultSchema
>

export const EnterpriseCrmEventbusProtoConnectorsConnectionSchema = z.object({
  connectionName: z
    .string()
    .meta({
      description:
        'Connection name Format: projects/{project}/locations/{location}/connections/{connection}',
    })
    .exactOptional(),
  connectorVersion: z
    .string()
    .meta({
      description:
        'Connector version Format: projects/{project}/locations/{location}/providers/{provider}/connectors/{connector}/versions/{version}',
    })
    .exactOptional(),
  serviceName: z
    .string()
    .meta({
      description:
        'Service name Format: projects/{project}/locations/{location}/namespaces/{namespace}/services/{service}',
    })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoConnectorsConnection = z.infer<
  typeof EnterpriseCrmEventbusProtoConnectorsConnectionSchema
>

export const EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfigSchema = z.object({
  connection: EnterpriseCrmEventbusProtoConnectorsConnectionSchema.meta({
    description: 'User-selected connection.',
  }).exactOptional(),
  operation: z
    .enum([
      'OPERATION_UNSPECIFIED',
      'EXECUTE_ACTION',
      'LIST_ENTITIES',
      'GET_ENTITY',
      'CREATE_ENTITY',
      'UPDATE_ENTITY',
      'DELETE_ENTITY',
    ])
    .meta({ description: 'Operation to perform using the configured connection.' })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfig = z.infer<
  typeof EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfigSchema
>

export const EnterpriseCrmEventbusProtoCoordinateSchema = z
  .object({ x: z.int32().exactOptional(), y: z.int32().exactOptional() })
  .meta({ description: 'Represents two-dimensional positions.' })

export type EnterpriseCrmEventbusProtoCoordinate = z.infer<
  typeof EnterpriseCrmEventbusProtoCoordinateSchema
>

export const EnterpriseCrmEventbusProtoParameterEntrySchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
      })
      .exactOptional(),
    value: EnterpriseCrmEventbusProtoParameterValueTypeSchema.meta({
      description:
        'Values for the defined keys. Each value can either be string, int, double or any proto message.',
    }).exactOptional(),
  })
  .meta({ description: 'Key-value pair of EventBus parameters.' })

export type EnterpriseCrmEventbusProtoParameterEntry = z.infer<
  typeof EnterpriseCrmEventbusProtoParameterEntrySchema
>

export const EnterpriseCrmEventbusProtoEventParametersSchema = z
  .object({
    parameters: z
      .array(EnterpriseCrmEventbusProtoParameterEntrySchema)
      .meta({
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'LINT.IfChange This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus. Please see',
  })

export type EnterpriseCrmEventbusProtoEventParameters = z.infer<
  typeof EnterpriseCrmEventbusProtoEventParametersSchema
>

export const GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema = z
  .object({
    clientId: z
      .string()
      .meta({
        description:
          'Optional. If the client id is provided, then the combination of trigger id and client id is matched across all the workflows. If the client id is not provided, then workflows with matching trigger id are executed for each client id in the {@link TriggerConfig}. For Api Trigger, the client id is required and will be validated against the allowed clients.',
      })
      .exactOptional(),
    ignoreErrorIfNoActiveWorkflow: z
      .boolean()
      .meta({
        description:
          'Optional. Flag to determine whether clients would suppress a warning when no ACTIVE workflows are not found. If this flag is set to be true, an error will not be thrown if the requested trigger_id or client_id is not found in any ACTIVE workflow. Otherwise, the error is always thrown. The flag is set to be false by default.',
      })
      .exactOptional(),
    parameters: EnterpriseCrmEventbusProtoEventParametersSchema.meta({
      description: 'Passed in as parameters to each workflow execution. Optional.',
    }).exactOptional(),
    priority: z
      .enum(['UNSPCIFIED', 'SHEDDABLE', 'SHEDDABLE_PLUS', 'CRITICAL', 'CRITICAL_PLUS'])
      .meta({
        description:
          'The request priority this request should be processed at. For internal users:',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned. Must have no more than 36 characters and contain only alphanumeric characters and hyphens.',
      })
      .exactOptional(),
    scheduledTime: z
      .string()
      .meta({
        description:
          'Optional. Time in milliseconds since epoch when the given event would be scheduled.',
      })
      .exactOptional(),
    testMode: z
      .boolean()
      .meta({
        description:
          'Optional. Sets test mode in {@link enterprise/crm/eventbus/event_message.proto}.',
      })
      .exactOptional(),
    triggerId: z
      .string()
      .meta({
        description:
          'Matched against all {@link TriggerConfig}s across all workflows. i.e. TriggerConfig.trigger_id.equals(trigger_id) Required.',
      })
      .exactOptional(),
    workflowName: z
      .string()
      .meta({
        description:
          'Optional. If provided, the workflow_name is used to filter all the matched workflows having same trigger_id+client_id. A combination of trigger_id, client_id and workflow_name identifies a unique workflow.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Use this request to post all workflows associated with a given trigger id. Next available id: 10',
  })

export type GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequest = z.infer<
  typeof GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema
>

export const EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema = z.object({
  postToQueueWithTriggerIdRequest:
    GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema.meta({
      description: 'Request to fire an event containing the SuspensionInfo message.',
    }).exactOptional(),
  suspensionInfoEventParameterKey: z
    .string()
    .meta({
      description: 'In the fired event, set the SuspensionInfo message as the value for this key.',
    })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoCustomSuspensionRequest = z.infer<
  typeof EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema
>

export const EnterpriseCrmEventbusProtoErrorDetailSchema = z
  .object({
    errorCode: CrmlogErrorCodeSchema.meta({
      description: 'The associated error-code, which can be a common or internal code.',
    }).exactOptional(),
    errorMessage: z
      .string()
      .meta({
        description:
          'The full text of the error message, including any parameters that were thrown along with the exception.',
      })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARN', 'INFO'])
      .meta({ description: 'The severity of the error: ERROR|WARN|INFO.' })
      .exactOptional(),
    taskNumber: z
      .int32()
      .meta({
        description:
          'The task try-number, in which, the error occurred. If zero, the error happened at the event level.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An error, warning, or information message associated with a workflow.' })

export type EnterpriseCrmEventbusProtoErrorDetail = z.infer<
  typeof EnterpriseCrmEventbusProtoErrorDetailSchema
>

export const EnterpriseCrmEventbusProtoPropertyEntrySchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'Key is used to retrieve the corresponding property value. This should be unique for a given fired event. The Tasks should be aware of the keys used while firing the events for them to be able to retrieve the values.',
      })
      .exactOptional(),
    value: EnterpriseCrmEventbusProtoValueTypeSchema.meta({
      description:
        'Values for the defined keys. Each value can either be string, int, double or any proto message.',
    }).exactOptional(),
  })
  .meta({ description: 'Key-value pair of EventBus property.' })

export type EnterpriseCrmEventbusProtoPropertyEntry = z.infer<
  typeof EnterpriseCrmEventbusProtoPropertyEntrySchema
>

export const EnterpriseCrmEventbusProtoEventBusPropertiesSchema = z
  .object({
    properties: z
      .array(EnterpriseCrmEventbusProtoPropertyEntrySchema)
      .meta({ description: 'An unordered list of property entries.' })
      .exactOptional(),
  })
  .meta({
    description:
      'LINT.IfChange This message is used for storing key value pair properties for each Event / Task in the EventBus.',
  })

export type EnterpriseCrmEventbusProtoEventBusProperties = z.infer<
  typeof EnterpriseCrmEventbusProtoEventBusPropertiesSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema = z.object({
  endTime: z
    .string()
    .meta({ description: 'The end time of the event execution for current attempt.' })
    .exactOptional(),
  startTime: z
    .string()
    .meta({
      description:
        "The start time of the event execution for current attempt. This could be in the future if it's been scheduled.",
    })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStats = z.infer<
  typeof EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema =
  z.object({
    eventAttemptNum: z
      .int32()
      .meta({ description: 'the event attempt number this snapshot belongs to.' })
      .exactOptional(),
    taskAttemptNum: z
      .int32()
      .meta({ description: 'the task attempt number this snapshot belongs to. Could be empty.' })
      .exactOptional(),
    taskLabel: z
      .string()
      .meta({ description: 'the task label associated with this snapshot. Could be empty.' })
      .exactOptional(),
    taskName: z
      .string()
      .meta({ description: 'the task name associated with this snapshot. Could be empty.' })
      .exactOptional(),
    taskNumber: z
      .string()
      .meta({ description: 'The task number associated with this snapshot. Could be empty.' })
      .exactOptional(),
  })

export type EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadata =
  z.infer<
    typeof EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema
  >

export const EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema = z.object({
  endTime: z
    .string()
    .meta({ description: 'The end time of the task execution for current attempt.' })
    .exactOptional(),
  startTime: z
    .string()
    .meta({
      description:
        "The start time of the task execution for current attempt. This could be in the future if it's been scheduled.",
    })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStats = z.infer<
  typeof EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema
>

export const EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema = z
  .object({
    taskAttemptStats: z
      .array(EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema)
      .exactOptional(),
    taskExecutionState: z
      .enum([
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
      ])
      .exactOptional(),
    taskNumber: z
      .string()
      .meta({ description: 'Pointer to the task config it used for execution.' })
      .exactOptional(),
  })
  .meta({
    description: 'Contains the details of the execution of this task. Next available id: 11',
  })

export type EnterpriseCrmEventbusProtoTaskExecutionDetails = z.infer<
  typeof EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema = z
  .object({
    checkpointTaskNumber: z
      .string()
      .meta({
        description:
          'Indicates "right after which checkpoint task\'s execution" this snapshot is taken.',
      })
      .exactOptional(),
    conditionResults: z
      .array(EnterpriseCrmEventbusProtoConditionResultSchema)
      .meta({ description: 'All of the computed conditions that been calculated.' })
      .exactOptional(),
    diffParams: EnterpriseCrmEventbusProtoEventParametersSchema.meta({
      description: 'The parameters in Event object that differs from last snapshot.',
    }).exactOptional(),
    eventExecutionInfoId: z
      .string()
      .meta({ description: 'Points to the event execution info this snapshot belongs to.' })
      .exactOptional(),
    eventExecutionSnapshotId: z
      .string()
      .meta({
        description: 'Auto-generated. Used as primary key for EventExecutionSnapshots table.',
      })
      .exactOptional(),
    eventExecutionSnapshotMetadata:
      EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema.exactOptional(),
    eventParams: EnterpriseCrmEventbusProtoEventParametersSchema.meta({
      description: 'The parameters in Event object.',
    }).exactOptional(),
    exceedMaxSize: z
      .boolean()
      .meta({ description: 'indicate whether snapshot exceeded maximum size before clean up' })
      .exactOptional(),
    snapshotTime: z
      .string()
      .meta({ description: 'Indicates when this snapshot is taken.' })
      .exactOptional(),
    taskExecutionDetails: z
      .array(EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema)
      .meta({ description: 'All of the task execution details at the given point of time.' })
      .exactOptional(),
    taskName: z
      .string()
      .meta({ description: 'The task name associated with this snapshot. Could be empty.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the snapshot of the event execution for a given checkpoint. Next available id: 13',
  })

export type EnterpriseCrmEventbusProtoEventExecutionSnapshot = z.infer<
  typeof EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionDetailsSchema = z
  .object({
    eventAttemptStats: z
      .array(EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema)
      .exactOptional(),
    eventExecutionSnapshot: z
      .array(EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema)
      .exactOptional(),
    eventExecutionState: z
      .enum([
        'UNSPECIFIED',
        'ON_HOLD',
        'IN_PROCESS',
        'SUCCEEDED',
        'FAILED',
        'CANCELED',
        'RETRY_ON_HOLD',
        'SUSPENDED',
      ])
      .exactOptional(),
    eventRetriesFromBeginningCount: z
      .int32()
      .meta({
        description:
          'Indicates the number of times the execution has restarted from the beginning.',
      })
      .exactOptional(),
    logFilePath: z
      .string()
      .meta({ description: 'The log file path (aka. cns address) for this event.' })
      .exactOptional(),
    networkAddress: z
      .string()
      .meta({
        description:
          'The network address (aka. bns address) that indicates where the event executor is running.',
      })
      .exactOptional(),
    nextExecutionTime: z
      .string()
      .meta({
        description:
          'Next scheduled execution time in case the execution status was RETRY_ON_HOLD.',
      })
      .exactOptional(),
    ryeLockUnheldCount: z
      .int32()
      .meta({
        description:
          "Used internally and shouldn't be exposed to users. A counter for the cron job to record how many times this event is in in_process state but don't have a lock consecutively/",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the details of the execution info of this event: this includes the tasks execution details plus the event execution statistics. Next available id: 10',
  })

export type EnterpriseCrmEventbusProtoEventExecutionDetails = z.infer<
  typeof EnterpriseCrmEventbusProtoEventExecutionDetailsSchema
>

export const EnterpriseCrmEventbusProtoExecutionTraceInfoSchema = z
  .object({
    parentEventExecutionInfoId: z
      .string()
      .meta({
        description:
          'Parent event execution info id that triggers the current execution through SubWorkflowExecutorTask.',
      })
      .exactOptional(),
    traceId: z
      .string()
      .meta({ description: 'Used to aggregate ExecutionTraceInfo.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Message that helps aggregate all sub-executions triggered by one execution and keeps track of child-parent relationships.',
  })

export type EnterpriseCrmEventbusProtoExecutionTraceInfo = z.infer<
  typeof EnterpriseCrmEventbusProtoExecutionTraceInfoSchema
>

export const EnterpriseCrmEventbusProtoExternalTrafficSchema = z
  .object({
    gcpProjectId: z
      .string()
      .meta({ description: 'User’s GCP project id the traffic is referring to.' })
      .exactOptional(),
    gcpProjectNumber: z
      .string()
      .meta({ description: 'User’s GCP project number the traffic is referring to.' })
      .exactOptional(),
    location: z.string().meta({ description: "Location for the user's request." }).exactOptional(),
    source: z
      .enum(['SOURCE_UNSPECIFIED', 'APIGEE', 'SECURITY'])
      .meta({
        description:
          'LINT.ThenChange(//depot/google3/enterprise/crm/eventbus/proto/product.proto:product, //depot/google3/java/com/google/enterprise/crm/integrationplatform/api/utils/ConverterUtils.java:source_to_product)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents external traffic type and id.' })

export type EnterpriseCrmEventbusProtoExternalTraffic = z.infer<
  typeof EnterpriseCrmEventbusProtoExternalTrafficSchema
>

export const EnterpriseCrmEventbusProtoFailurePolicySchema = z
  .object({
    intervalInSeconds: z
      .string()
      .meta({
        description:
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_WORKFLOW_WITH_BACKOFF. Defines the initial interval for backoff.',
      })
      .exactOptional(),
    maxNumRetries: z
      .int32()
      .meta({
        description:
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_WORKFLOW_WITH_BACKOFF. Defines the number of times the task will be retried if failed.',
      })
      .exactOptional(),
    retryStrategy: z
      .enum([
        'UNSPECIFIED',
        'IGNORE',
        'NONE',
        'FATAL',
        'FIXED_INTERVAL',
        'LINEAR_BACKOFF',
        'EXPONENTIAL_BACKOFF',
        'RESTART_WORKFLOW_WITH_BACKOFF',
      ])
      .meta({ description: 'Defines what happens to the task upon failure.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Policy that defines the task retry logic and failure type. If no FailurePolicy is defined for a task, all its dependent tasks will not be executed (i.e, a `retry_strategy` of NONE will be applied).',
  })

export type EnterpriseCrmEventbusProtoFailurePolicy = z.infer<
  typeof EnterpriseCrmEventbusProtoFailurePolicySchema
>

export const EnterpriseCrmEventbusProtoFieldSchema = z
  .object({
    cardinality: z
      .enum(['UNSPECIFIED', 'OPTIONAL'])
      .meta({
        description:
          'By default, if the cardinality is unspecified the field is considered required while mapping.',
      })
      .exactOptional(),
    defaultValue: EnterpriseCrmEventbusProtoParameterValueTypeSchema.meta({
      description:
        'This holds the default values for the fields. This value is supplied by user so may or may not contain PII or SPII data.',
    }).exactOptional(),
    fieldType: z
      .enum([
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
      ])
      .meta({ description: 'Specifies the data type of the field.' })
      .exactOptional(),
    protoDefPath: z
      .string()
      .meta({
        description:
          'Optional. The fully qualified proto name (e.g. enterprise.crm.storage.Account). Required for output field of type PROTO_VALUE or PROTO_ARRAY. For e.g., if input field_type is BYTES and output field_type is PROTO_VALUE, then fully qualified proto type url should be provided to parse the input bytes. If field_type is *_ARRAY, then all the converted protos are of the same type.',
      })
      .exactOptional(),
    referenceKey: z
      .string()
      .meta({
        description:
          'This holds the reference key of the workflow or task parameter. 1. Any workflow parameter, for e.g. $workflowParam1$. 2. Any task input or output parameter, for e.g. $task1_param1$. 3. Any workflow or task parameters with subfield references, for e.g., $task1_param1.employee.id$',
      })
      .exactOptional(),
    transformExpression: EnterpriseCrmEventbusProtoTransformExpressionSchema.meta({
      description:
        "This is the transform expression to fetch the input field value. for e.g. $param1$.CONCAT('test'). Keep points - 1. Only input field can have a transform expression. 2. If a transform expression is provided, reference_key will be ignored. 3. If no value is returned after evaluation of transform expression, default_value can be mapped if provided. 4. The field_type should be the type of the final object returned after the transform expression is evaluated. Scrubs the transform expression before logging as value provided by user so may or may not contain PII or SPII data.",
    }).exactOptional(),
  })
  .meta({ description: 'Information about the value and type of the field.' })

export type EnterpriseCrmEventbusProtoField = z.infer<typeof EnterpriseCrmEventbusProtoFieldSchema>

export const EnterpriseCrmEventbusProtoMappedFieldSchema = z
  .object({
    inputField: EnterpriseCrmEventbusProtoFieldSchema.meta({
      description: 'The input field being mapped from.',
    }).exactOptional(),
    outputField: EnterpriseCrmEventbusProtoFieldSchema.meta({
      description: 'The output field being mapped to.',
    }).exactOptional(),
  })
  .meta({ description: 'Mapped field is a pair of input field and output field.' })

export type EnterpriseCrmEventbusProtoMappedField = z.infer<
  typeof EnterpriseCrmEventbusProtoMappedFieldSchema
>

export const EnterpriseCrmEventbusProtoFieldMappingConfigSchema = z
  .object({ mappedFields: z.array(EnterpriseCrmEventbusProtoMappedFieldSchema).exactOptional() })
  .meta({
    description:
      'Field Mapping Config to map multiple output fields values from input fields values.',
  })

export type EnterpriseCrmEventbusProtoFieldMappingConfig = z.infer<
  typeof EnterpriseCrmEventbusProtoFieldMappingConfigSchema
>

export const EnterpriseCrmEventbusProtoLoopMetadataSchema = z.object({
  currentIterationCount: z
    .string()
    .meta({ description: 'Starting from 1, not 0.' })
    .exactOptional(),
  currentIterationDetail: z
    .string()
    .meta({
      description:
        'Needs to be set by the loop impl class before each iteration. The abstract loop class will append the request and response to it. Eg. The foreach Loop will clean up and set it as the current iteration element at the start of each loop. The post request and response will be appended to the value once they are available.',
    })
    .exactOptional(),
  errorMsg: z
    .string()
    .meta({ description: 'Add the error message when loops fail.' })
    .exactOptional(),
  failureLocation: z
    .enum([
      'UNKNOWN',
      'SUBWORKFLOW',
      'PARAM_OVERRIDING',
      'PARAM_AGGREGATING',
      'SETTING_ITERATION_ELEMENT',
      'GETTING_LIST_TO_ITERATE',
      'CONDITION_EVALUATION',
      'BUILDING_REQUEST',
    ])
    .meta({ description: 'Indicates where in the loop logic did it error out.' })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoLoopMetadata = z.infer<
  typeof EnterpriseCrmEventbusProtoLoopMetadataSchema
>

export const EnterpriseCrmEventbusProtoNextTaskSchema = z
  .object({
    combinedConditions: z
      .array(EnterpriseCrmEventbusProtoCombinedConditionSchema)
      .meta({
        description:
          'Combined condition for this task to become an eligible next task. Each of these combined_conditions are joined with logical OR. DEPRECATED: use `condition`',
      })
      .exactOptional(),
    condition: z
      .string()
      .meta({
        description: 'Standard filter expression for this task to become an eligible next task.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'User-provided description intended to give more business context about the next task edge or condition.',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'User-provided label that is attached to this edge in the UI.' })
      .exactOptional(),
    taskConfigId: z.string().meta({ description: 'ID of the next task.' }).exactOptional(),
    taskNumber: z.string().meta({ description: 'Task number of the next task.' }).exactOptional(),
  })
  .meta({
    description:
      'The task that is next in line to be executed, if the condition specified evaluated to true.',
  })

export type EnterpriseCrmEventbusProtoNextTask = z.infer<
  typeof EnterpriseCrmEventbusProtoNextTaskSchema
>

export const EnterpriseCrmEventbusProtoNextTeardownTaskSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Required. Name of the next teardown task.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The teardown task that is next in line to be executed. We support only sequential execution of teardown tasks (i.e. no branching).',
  })

export type EnterpriseCrmEventbusProtoNextTeardownTask = z.infer<
  typeof EnterpriseCrmEventbusProtoNextTeardownTaskSchema
>

export const EnterpriseCrmEventbusProtoNodeIdentifierSchema = z
  .object({
    elementIdentifier: z
      .string()
      .meta({ description: 'Configuration of the edge.' })
      .exactOptional(),
    elementType: z
      .enum(['UNKNOWN_TYPE', 'TASK_CONFIG', 'TRIGGER_CONFIG'])
      .meta({ description: 'Destination node where the edge ends. It can only be a task config.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a node identifier (type + id). Next highest id: 3' })

export type EnterpriseCrmEventbusProtoNodeIdentifier = z.infer<
  typeof EnterpriseCrmEventbusProtoNodeIdentifierSchema
>

export const EnterpriseCrmEventbusProtoNotificationSchema = z.object({
  buganizerNotification: EnterpriseCrmEventbusProtoBuganizerNotificationSchema.exactOptional(),
  emailAddress: EnterpriseCrmEventbusProtoAddressSchema.exactOptional(),
  escalatorQueue: z.string().exactOptional(),
  pubsubTopic: z.string().exactOptional(),
  request: EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema.meta({
    description:
      'If the out-of-the-box email/pubsub notifications are not suitable and custom logic is required, fire a workflow containing all info needed to notify users to resume execution.',
  }).exactOptional(),
})

export type EnterpriseCrmEventbusProtoNotification = z.infer<
  typeof EnterpriseCrmEventbusProtoNotificationSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema = z.object({
  descriptivePhrase: z
    .string()
    .meta({ description: 'A short phrase to describe what this parameter contains.' })
    .exactOptional(),
  helpText: z
    .string()
    .meta({
      description:
        'Detailed help text for this parameter containing information not provided elsewhere. For example, instructions on how to migrate from a deprecated parameter.',
    })
    .exactOptional(),
  hideDefaultValue: z
    .boolean()
    .meta({ description: 'Whether the default value is hidden in the UI.' })
    .exactOptional(),
  inputDisplayOption: z
    .enum(['DEFAULT', 'STRING_MULTI_LINE', 'NUMBER_SLIDER', 'BOOLEAN_TOGGLE'])
    .exactOptional(),
  isHidden: z
    .boolean()
    .meta({ description: 'Whether this field is hidden in the UI.' })
    .exactOptional(),
  label: z
    .string()
    .meta({ description: 'A user-friendly label for the parameter.' })
    .exactOptional(),
  parameterNameOption: z
    .enum([
      'DEFAULT_NOT_PARAMETER_NAME',
      'IS_PARAMETER_NAME',
      'KEY_IS_PARAMETER_NAME',
      'VALUE_IS_PARAMETER_NAME',
    ])
    .exactOptional(),
  subSectionLabel: z
    .string()
    .meta({
      description:
        'A user-friendly label for subSection under which the parameter will be displayed.',
    })
    .exactOptional(),
  uiPlaceholderText: z
    .string()
    .meta({
      description: 'Placeholder text which will appear in the UI input form for this parameter.',
    })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoParamSpecEntryConfig = z.infer<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema = z.object({
  fullName: z
    .string()
    .meta({
      description:
        'The fully-qualified proto name. This message, for example, would be "enterprise.crm.eventbus.proto.ParamSpecEntry.ProtoDefinition".',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({ description: "Path to the proto file that contains the message type's definition." })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinition = z.infer<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema = z
  .object({
    max: z
      .number()
      .meta({ description: 'The inclusive maximum of the acceptable range.' })
      .exactOptional(),
    min: z
      .number()
      .meta({ description: 'The inclusive minimum of the acceptable range.' })
      .exactOptional(),
  })
  .meta({ description: 'Range used to validate doubles and floats.' })

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRange = z.infer<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema = z
  .object({
    max: z
      .string()
      .meta({ description: 'The inclusive maximum of the acceptable range.' })
      .exactOptional(),
    min: z
      .string()
      .meta({ description: 'The inclusive minimum of the acceptable range.' })
      .exactOptional(),
  })
  .meta({ description: 'Range used to validate longs and ints.' })

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRange = z.infer<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema = z
  .object({
    exclusive: z
      .boolean()
      .meta({
        description:
          'Whether the regex matcher is applied exclusively (if true, matching values will be rejected).',
      })
      .exactOptional(),
    regex: z
      .string()
      .meta({ description: 'The regex applied to the input value(s).' })
      .exactOptional(),
  })
  .meta({ description: 'Rule used to validate strings.' })

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegex = z.infer<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema = z.object({
  doubleRange:
    EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema.exactOptional(),
  intRange: EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema.exactOptional(),
  stringRegex:
    EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema.exactOptional(),
})

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRule = z.infer<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema
>

export const EnterpriseCrmEventbusProtoParameterMapFieldSchema = z
  .object({
    literalValue: EnterpriseCrmEventbusProtoParameterValueTypeSchema.meta({
      description: 'Passing a literal value.',
    }).exactOptional(),
    referenceKey: z
      .string()
      .meta({ description: 'Referencing one of the WF variables.' })
      .exactOptional(),
  })
  .meta({ description: 'Field represents either the key or value in an entry.' })

export type EnterpriseCrmEventbusProtoParameterMapField = z.infer<
  typeof EnterpriseCrmEventbusProtoParameterMapFieldSchema
>

export const EnterpriseCrmEventbusProtoParameterMapEntrySchema = z
  .object({
    key: EnterpriseCrmEventbusProtoParameterMapFieldSchema.exactOptional(),
    value: EnterpriseCrmEventbusProtoParameterMapFieldSchema.exactOptional(),
  })
  .meta({ description: 'Entry is a pair of key and value.' })

export type EnterpriseCrmEventbusProtoParameterMapEntry = z.infer<
  typeof EnterpriseCrmEventbusProtoParameterMapEntrySchema
>

export const EnterpriseCrmEventbusProtoParameterMapSchema = z
  .object({
    entries: z.array(EnterpriseCrmEventbusProtoParameterMapEntrySchema).exactOptional(),
    keyType: z
      .enum([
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
      ])
      .meta({
        description:
          'Option to specify key value type for all entries of the map. If provided then field types for all entries must conform to this.',
      })
      .exactOptional(),
    valueType: z
      .enum([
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
      ])
      .exactOptional(),
  })
  .meta({
    description:
      'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
  })

export type EnterpriseCrmEventbusProtoParameterMap = z.infer<
  typeof EnterpriseCrmEventbusProtoParameterMapSchema
>

export const EnterpriseCrmEventbusProtoScatterResponseSchema = z.object({
  errorMsg: z
    .string()
    .meta({ description: 'The error message of the failure if applicable.' })
    .exactOptional(),
  executionIds: z
    .array(z.string())
    .meta({ description: 'The execution ids of each Subworkflow fired by this scatter.' })
    .exactOptional(),
  isSuccessful: z
    .boolean()
    .meta({
      description:
        'If execution is sync, this is true if the execution passed and false if it failed. If the execution is async, this is true if the WF was fired off successfully, and false if it failed to execute. The success or failure of the subworkflows executed are not captured.',
    })
    .exactOptional(),
  responseParams: z
    .array(EnterpriseCrmEventbusProtoParameterEntrySchema)
    .meta({
      description:
        'A list of all the response parameters in the aggregtorMap stored with the remapped key.',
    })
    .exactOptional(),
  scatterElement: EnterpriseCrmEventbusProtoParameterValueTypeSchema.meta({
    description: 'The element that was scattered for this execution.',
  }).exactOptional(),
})

export type EnterpriseCrmEventbusProtoScatterResponse = z.infer<
  typeof EnterpriseCrmEventbusProtoScatterResponseSchema
>

export const EnterpriseCrmEventbusProtoSuccessPolicySchema = z
  .object({
    finalState: z
      .enum(['UNSPECIFIED', 'SUCCEEDED', 'SUSPENDED'])
      .meta({
        description:
          'State to which the execution snapshot status will be set if the task succeeds.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Policy that dictates the behavior for the task after it completes successfully.',
  })

export type EnterpriseCrmEventbusProtoSuccessPolicy = z.infer<
  typeof EnterpriseCrmEventbusProtoSuccessPolicySchema
>

export const EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema = z.object({
  emailAddress: z.string().exactOptional(),
  gaiaId: z.string().exactOptional(),
})

export type EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentity = z.infer<
  typeof EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema
>

export const EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema = z
  .object({
    gaiaIdentity: EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema.meta({
      description: 'Represents a Gaia identity for a person or service account.',
    }).exactOptional(),
    googleGroup:
      EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema.exactOptional(),
    loasRole: z.string().exactOptional(),
    mdbGroup: z.string().exactOptional(),
  })
  .meta({ description: 'LINT.IfChange' })

export type EnterpriseCrmEventbusProtoSuspensionAuthPermissions = z.infer<
  typeof EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema
>

export const EnterpriseCrmEventbusProtoSuspensionExpirationSchema = z.object({
  expireAfterMs: z
    .int32()
    .meta({ description: 'Milliseconds after which the suspension expires, if no action taken.' })
    .exactOptional(),
  liftWhenExpired: z
    .boolean()
    .meta({
      description:
        'Whether the suspension will be REJECTED or LIFTED upon expiration. REJECTED is the default behavior.',
    })
    .exactOptional(),
  remindAfterMs: z
    .int32()
    .meta({
      description:
        'Milliseconds after which the previous suspension action reminder, if any, is sent using the selected notification option, for a suspension which is still PENDING_UNSPECIFIED.',
    })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoSuspensionExpiration = z.infer<
  typeof EnterpriseCrmEventbusProtoSuspensionExpirationSchema
>

export const EnterpriseCrmEventbusProtoSuspensionConfigSchema = z.object({
  customMessage: z
    .string()
    .meta({
      description:
        'Optional information to provide recipients of the suspension in addition to the resolution URL, typically containing relevant parameter values from the originating workflow.',
    })
    .exactOptional(),
  notifications: z.array(EnterpriseCrmEventbusProtoNotificationSchema).exactOptional(),
  suspensionExpiration: EnterpriseCrmEventbusProtoSuspensionExpirationSchema.meta({
    description: 'Indicates the next steps when no external actions happen on the suspension.',
  }).exactOptional(),
  whoMayResolve: z
    .array(EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema)
    .meta({ description: 'Identities able to resolve this suspension.' })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoSuspensionConfig = z.infer<
  typeof EnterpriseCrmEventbusProtoSuspensionConfigSchema
>

export const EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema = z.object({
  resolvedBy: z.string().exactOptional(),
  resolvedByCpi: z.string().exactOptional(),
  timestamp: z.string().exactOptional(),
})

export type EnterpriseCrmEventbusProtoSuspensionResolutionInfoAudit = z.infer<
  typeof EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema
>

export const EnterpriseCrmEventbusProtoSuspensionResolutionInfoSchema = z.object({
  audit: EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema.exactOptional(),
  clientId: z
    .string()
    .meta({ description: 'The event data user sends as request.' })
    .exactOptional(),
  cloudKmsConfig: EnterpriseCrmEventbusProtoCloudKmsConfigSchema.meta({
    description: 'KMS info, used by cmek/gmek integration',
  }).exactOptional(),
  createdTimestamp: z.string().meta({ description: 'Auto-generated.' }).exactOptional(),
  encryptedSuspensionResolutionInfo: z
    .string()
    .meta({ description: 'Encrypted SuspensionResolutionInfo' })
    .exactOptional(),
  eventExecutionInfoId: z
    .string()
    .meta({ description: 'Required. ID of the associated execution.' })
    .exactOptional(),
  externalTraffic: EnterpriseCrmEventbusProtoExternalTrafficSchema.meta({
    description: 'The origin of the suspension for periodic notifications.',
  }).exactOptional(),
  lastModifiedTimestamp: z.string().meta({ description: 'Auto-generated.' }).exactOptional(),
  product: z
    .enum(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY'])
    .meta({
      description:
        'Which Google product the suspension belongs to. If not set, the suspension belongs to Integration Platform by default.',
    })
    .exactOptional(),
  status: z.enum(['PENDING_UNSPECIFIED', 'REJECTED', 'LIFTED', 'CANCELED']).exactOptional(),
  suspensionConfig: EnterpriseCrmEventbusProtoSuspensionConfigSchema.exactOptional(),
  suspensionId: z
    .string()
    .meta({ description: 'Primary key for the SuspensionResolutionInfoTable.' })
    .exactOptional(),
  taskNumber: z
    .string()
    .meta({ description: 'Required. Task number of the associated SuspensionTask.' })
    .exactOptional(),
  workflowName: z
    .string()
    .meta({ description: 'Required. The name of the originating workflow.' })
    .exactOptional(),
  wrappedDek: z.string().meta({ description: 'Wrapped dek' }).exactOptional(),
})

export type EnterpriseCrmEventbusProtoSuspensionResolutionInfo = z.infer<
  typeof EnterpriseCrmEventbusProtoSuspensionResolutionInfoSchema
>

export const EnterpriseCrmEventbusProtoTaskAlertConfigSchema = z
  .object({
    aggregationPeriod: z
      .string()
      .meta({
        description:
          'The period over which the metric value should be aggregated and evaluated. Format is , where integer should be a positive integer and unit should be one of (s,m,h,d,w) meaning (second, minute, hour, day, week).',
      })
      .exactOptional(),
    alertDisabled: z
      .boolean()
      .meta({
        description:
          'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this workflow alert.',
      })
      .exactOptional(),
    alertName: z
      .string()
      .meta({
        description:
          'A name to identify this alert. This will be displayed in the alert subject. If set, this name should be unique in within the scope of the containing workflow.',
      })
      .exactOptional(),
    clientId: z
      .string()
      .meta({
        description:
          "Client associated with this alert configuration. Must be a client enabled in one of the containing workflow's triggers.",
      })
      .exactOptional(),
    durationThresholdMs: z
      .string()
      .meta({
        description:
          'Should be specified only for TASK_AVERAGE_DURATION and TASK_PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
      })
      .exactOptional(),
    errorEnumList: EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema.exactOptional(),
    metricType: z
      .enum([
        'METRIC_TYPE_UNSPECIFIED',
        'TASK_ERROR_RATE',
        'TASK_WARNING_RATE',
        'TASK_RATE',
        'TASK_AVERAGE_DURATION',
        'TASK_PERCENTILE_DURATION',
      ])
      .exactOptional(),
    numAggregationPeriods: z
      .int32()
      .meta({
        description:
          'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
      })
      .exactOptional(),
    onlyFinalAttempt: z
      .boolean()
      .meta({ description: 'Only count final task attempts, not retries.' })
      .exactOptional(),
    playbookUrl: z
      .string()
      .meta({
        description: 'Link to a playbook for resolving the issue that triggered this alert.',
      })
      .exactOptional(),
    thresholdType: z
      .enum(['UNSPECIFIED_THRESHOLD_TYPE', 'EXPECTED_MIN', 'EXPECTED_MAX'])
      .meta({
        description:
          'The threshold type for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
      })
      .exactOptional(),
    thresholdValue: EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema.meta({
      description: 'The metric value, above or below which the alert should be triggered.',
    }).exactOptional(),
    warningEnumList: EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema.exactOptional(),
  })
  .meta({
    description:
      'Message to be used to configure alerting in the {@code TaskConfig} protos for tasks in an event.',
  })

export type EnterpriseCrmEventbusProtoTaskAlertConfig = z.infer<
  typeof EnterpriseCrmEventbusProtoTaskAlertConfigSchema
>

export const EnterpriseCrmEventbusProtoTaskMetadataAdminSchema = z
  .object({ googleGroupEmail: z.string().exactOptional(), userEmail: z.string().exactOptional() })
  .meta({
    description:
      'Admins are owners of a Task, and have all permissions on a particular task identified by the task name. By default, Eventbus periodically scans all task metadata and syncs (adds) any new admins defined here to Zanzibar.',
  })

export type EnterpriseCrmEventbusProtoTaskMetadataAdmin = z.infer<
  typeof EnterpriseCrmEventbusProtoTaskMetadataAdminSchema
>

export const EnterpriseCrmEventbusProtoTaskMetadataSchema = z
  .object({
    activeTaskName: z
      .string()
      .meta({
        description:
          'The new task name to replace the current task if it is deprecated. Otherwise, it is the same as the current task name.',
      })
      .exactOptional(),
    admins: z.array(EnterpriseCrmEventbusProtoTaskMetadataAdminSchema).exactOptional(),
    category: z
      .enum([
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
      ])
      .exactOptional(),
    codeSearchLink: z
      .string()
      .meta({ description: 'The Code Search link to the Task Java file.' })
      .exactOptional(),
    defaultJsonValidationOption: z
      .enum([
        'UNSPECIFIED_JSON_VALIDATION_OPTION',
        'SKIP',
        'PRE_EXECUTION',
        'POST_EXECUTION',
        'PRE_POST_EXECUTION',
      ])
      .meta({
        description:
          "Controls whether JSON workflow parameters are validated against provided schemas before and/or after this task's execution.",
      })
      .exactOptional(),
    defaultSpec: z
      .string()
      .meta({
        description:
          'Contains the initial configuration of the task with default values set. For now, The string should be compatible to an ASCII-proto format.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'In a few sentences, describe the purpose and usage of the task.' })
      .exactOptional(),
    descriptiveName: z
      .string()
      .meta({
        description:
          'The string name to show on the task list on the Workflow editor screen. This should be a very short, one to two words name for the task. (e.g. "Send Mail")',
      })
      .exactOptional(),
    docMarkdown: z
      .string()
      .meta({ description: 'Snippet of markdown documentation to embed in the RHP for this task.' })
      .exactOptional(),
    externalCategory: z
      .enum(['UNSPECIFIED_EXTERNAL_CATEGORY', 'CORE', 'CONNECTORS'])
      .exactOptional(),
    externalCategorySequence: z
      .int32()
      .meta({
        description:
          'Sequence with which the task in specific category to be displayed in task discovery panel for external users.',
      })
      .exactOptional(),
    externalDocHtml: z
      .string()
      .meta({ description: 'External-facing documention embedded in the RHP for this task.' })
      .exactOptional(),
    externalDocLink: z
      .string()
      .meta({ description: 'Doc link for external-facing documentation (separate from g3doc).' })
      .exactOptional(),
    externalDocMarkdown: z
      .string()
      .meta({ description: 'DEPRECATED: Use external_doc_html.' })
      .exactOptional(),
    g3DocLink: z
      .string()
      .meta({ description: 'URL to the associated G3 Doc for the task if available' })
      .exactOptional(),
    iconLink: z
      .string()
      .meta({
        description:
          'URL to gstatic image icon for this task. This icon shows up on the task list panel along with the task name in the Workflow Editor screen. Use the 24p, 2x, gray color icon image format.',
      })
      .exactOptional(),
    isDeprecated: z
      .boolean()
      .meta({ description: 'The deprecation status of the current task. Default value is false;' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The actual class name or the annotated name of the task. Task Author should initialize this field with value from the getName() method of the Task class.',
      })
      .exactOptional(),
    standaloneExternalDocHtml: z
      .string()
      .meta({
        description:
          'External-facing documention for standalone IP in pantheon embedded in the RHP for this task. Non null only if different from external_doc_html',
      })
      .exactOptional(),
    status: z
      .enum(['UNSPECIFIED_STATUS', 'DEFAULT_INACTIVE', 'ACTIVE'])
      .meta({
        description:
          'Allows author to indicate if the task is ready to use or not. If not set, then it will default to INACTIVE.',
      })
      .exactOptional(),
    system: z
      .enum([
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
      ])
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'A set of tags that pertain to a particular task. This can be used to improve the searchability of tasks with several names ("REST Caller" vs. "Call REST Endpoint") or to help users find tasks based on related words.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'TaskMetadata are attributes that are associated to every common Task we have.',
  })

export type EnterpriseCrmEventbusProtoTaskMetadata = z.infer<
  typeof EnterpriseCrmEventbusProtoTaskMetadataSchema
>

export const EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema = z
  .object({
    moduleId: z
      .enum([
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
      ])
      .meta({ description: 'ID of the config module.' })
      .exactOptional(),
  })
  .meta({ description: 'Task author would use this type to configure a config module.' })

export type EnterpriseCrmEventbusProtoTaskUiModuleConfig = z.infer<
  typeof EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema
>

export const EnterpriseCrmEventbusProtoTaskUiConfigSchema = z
  .object({
    taskUiModuleConfigs: z
      .array(EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema)
      .meta({ description: 'Configurations of included config modules.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Task authors would use this type to configure the UI for a particular task by specifying what UI config modules should be included to compose the UI. Learn more about config module framework:',
  })

export type EnterpriseCrmEventbusProtoTaskUiConfig = z.infer<
  typeof EnterpriseCrmEventbusProtoTaskUiConfigSchema
>

export const EnterpriseCrmEventbusProtoTeardownTaskConfigSchema = z.object({
  creatorEmail: z.string().meta({ description: "The creator's email address." }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Required. Unique identifier of the teardown task within this Config. We use this field as the identifier to find next teardown tasks.',
    })
    .exactOptional(),
  nextTeardownTask: EnterpriseCrmEventbusProtoNextTeardownTaskSchema.exactOptional(),
  parameters: EnterpriseCrmEventbusProtoEventParametersSchema.meta({
    description: 'The parameters the user can pass to this task.',
  }).exactOptional(),
  properties: EnterpriseCrmEventbusProtoEventBusPropertiesSchema.exactOptional(),
  teardownTaskImplementationClassName: z
    .string()
    .meta({ description: 'Required. Implementation class name.' })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoTeardownTaskConfig = z.infer<
  typeof EnterpriseCrmEventbusProtoTeardownTaskConfigSchema
>

export const EnterpriseCrmEventbusProtoTeardownSchema = z.object({
  teardownTaskConfigs: z
    .array(EnterpriseCrmEventbusProtoTeardownTaskConfigSchema)
    .meta({ description: 'Required.' })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoTeardown = z.infer<
  typeof EnterpriseCrmEventbusProtoTeardownSchema
>

export const EnterpriseCrmEventbusProtoTriggerCriteriaSchema = z.object({
  condition: z
    .string()
    .meta({
      description:
        "Required. Standard filter expression, when true the workflow will be executed. If there's no trigger_criteria_task_implementation_class_name specified, the condition will be validated directly.",
    })
    .exactOptional(),
  parameters: EnterpriseCrmEventbusProtoEventParametersSchema.meta({
    description: 'Optional. To be used in TaskConfig for the implementation class.',
  }).exactOptional(),
  triggerCriteriaTaskImplementationClassName: z
    .string()
    .meta({
      description:
        'Optional. Implementation class name. The class should implement the “TypedTask” interface.',
    })
    .exactOptional(),
})

export type EnterpriseCrmEventbusProtoTriggerCriteria = z.infer<
  typeof EnterpriseCrmEventbusProtoTriggerCriteriaSchema
>

export const EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema = z
  .object({
    aggregationPeriod: z
      .string()
      .meta({
        description:
          'For an EXPECTED_MIN threshold, this aggregation_period must be lesser than 24 hours.',
      })
      .exactOptional(),
    alertDisabled: z
      .boolean()
      .meta({
        description:
          'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this workflow alert.',
      })
      .exactOptional(),
    alertName: z
      .string()
      .meta({
        description:
          'A name to identify this alert. This will be displayed in the alert subject. If set, this name should be unique within the scope of the workflow.',
      })
      .exactOptional(),
    clientId: z
      .string()
      .meta({ description: 'Client associated with this alert configuration.' })
      .exactOptional(),
    durationThresholdMs: z
      .string()
      .meta({
        description:
          'Should be specified only for *AVERAGE_DURATION and *PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
      })
      .exactOptional(),
    errorEnumList: EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema.exactOptional(),
    metricType: z
      .enum([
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
      ])
      .exactOptional(),
    numAggregationPeriods: z
      .int32()
      .meta({
        description:
          'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
      })
      .exactOptional(),
    onlyFinalAttempt: z
      .boolean()
      .meta({
        description:
          'For either events or tasks, depending on the type of alert, count only final attempts, not retries.',
      })
      .exactOptional(),
    playbookUrl: z
      .string()
      .meta({
        description: 'Link to a playbook for resolving the issue that triggered this alert.',
      })
      .exactOptional(),
    thresholdType: z
      .enum(['UNSPECIFIED_THRESHOLD_TYPE', 'EXPECTED_MIN', 'EXPECTED_MAX'])
      .meta({
        description:
          'The threshold type, whether lower(expected_min) or upper(expected_max), for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
      })
      .exactOptional(),
    thresholdValue: EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema.meta({
      description: 'The metric value, above or below which the alert should be triggered.',
    }).exactOptional(),
    warningEnumList: EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema.exactOptional(),
  })
  .meta({
    description:
      'Message to be used to configure custom alerting in the {@code EventConfig} protos for an event.',
  })

export type EnterpriseCrmEventbusProtoWorkflowAlertConfig = z.infer<
  typeof EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema
>

export const EnterpriseCrmEventbusStatsDimensionsSchema = z.object({
  clientId: z.string().exactOptional(),
  enumFilterType: z
    .enum(['DEFAULT_INCLUSIVE', 'EXCLUSIVE'])
    .meta({ description: 'Whether to include or exclude the enums matching the regex.' })
    .exactOptional(),
  errorEnumString: z.string().exactOptional(),
  retryAttempt: z.enum(['UNSPECIFIED', 'FINAL', 'RETRYABLE', 'CANCELED']).exactOptional(),
  taskName: z.string().exactOptional(),
  taskNumber: z.string().exactOptional(),
  triggerId: z
    .string()
    .meta({
      description:
        'Stats have been or will be aggregated on set fields for any semantically-meaningful combination.',
    })
    .exactOptional(),
  warningEnumString: z.string().exactOptional(),
  workflowId: z.string().exactOptional(),
  workflowName: z.string().exactOptional(),
})

export type EnterpriseCrmEventbusStatsDimensions = z.infer<
  typeof EnterpriseCrmEventbusStatsDimensionsSchema
>

export const EnterpriseCrmEventbusStatsSchema = z
  .object({
    dimensions: EnterpriseCrmEventbusStatsDimensionsSchema.meta({
      description: 'Dimensions that these stats have been aggregated on.',
    }).exactOptional(),
    durationInSeconds: z
      .number()
      .meta({ description: 'Average duration in seconds.' })
      .exactOptional(),
    errorRate: z.number().meta({ description: 'Average error rate.' }).exactOptional(),
    qps: z.number().meta({ description: 'Queries per second.' }).exactOptional(),
    warningRate: z.number().meta({ description: 'Average warning rate.' }).exactOptional(),
  })
  .meta({
    description: 'Stats for the requested dimensions: QPS, duration, and error/warning rate',
  })

export type EnterpriseCrmEventbusStats = z.infer<typeof EnterpriseCrmEventbusStatsSchema>

export const EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema = z.object({
  booleanValues: z.array(z.boolean()).exactOptional(),
})

export type EnterpriseCrmFrontendsEventbusProtoBooleanParameterArray = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema = z.object({
  doubleValues: z.array(z.number()).exactOptional(),
})

export type EnterpriseCrmFrontendsEventbusProtoDoubleParameterArray = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema = z.object({
  intValues: z.array(z.string()).exactOptional(),
})

export type EnterpriseCrmFrontendsEventbusProtoIntParameterArray = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema = z.object({
  protoValues: z
    .array(
      z.record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      ),
    )
    .exactOptional(),
})

export type EnterpriseCrmFrontendsEventbusProtoProtoParameterArray = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema = z.object({
  objectValue: z.string().exactOptional(),
})

export type EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameter = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema
>

export const EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema = z.object({
  stringValues: z.array(z.string()).exactOptional(),
})

export type EnterpriseCrmFrontendsEventbusProtoStringParameterArray = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema = z
  .object({
    booleanArray: EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema.exactOptional(),
    booleanValue: z.boolean().exactOptional(),
    doubleArray: EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema.exactOptional(),
    doubleValue: z.number().exactOptional(),
    intArray: EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema.exactOptional(),
    intValue: z.string().exactOptional(),
    jsonValue: z.string().exactOptional(),
    protoArray: EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema.exactOptional(),
    protoValue: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .exactOptional(),
    serializedObjectValue:
      EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema.exactOptional(),
    stringArray: EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema.exactOptional(),
    stringValue: z.string().exactOptional(),
  })
  .meta({ description: 'To support various types of parameter values. Next available id: 14' })

export type EnterpriseCrmFrontendsEventbusProtoParameterValueType = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema = z
  .object({
    dataType: z
      .enum([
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
      ])
      .meta({ description: 'Explicitly getting the type of the parameter.' })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the workflow definition.',
      })
      .exactOptional(),
    value: EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema.meta({
      description:
        'Values for the defined keys. Each value can either be string, int, double or any proto message.',
    }).exactOptional(),
  })
  .meta({ description: 'Key-value pair of EventBus parameters.' })

export type EnterpriseCrmFrontendsEventbusProtoParameterEntry = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventParametersSchema = z
  .object({
    parameters: z
      .array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
      .meta({
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same workflow execution.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'LINT.IfChange This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus. Please see',
  })

export type EnterpriseCrmFrontendsEventbusProtoEventParameters = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoEventParametersSchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema = z.object({
  checkpointTaskNumber: z
    .string()
    .meta({
      description:
        'Indicates "right after which checkpoint task\'s execution" this snapshot is taken.',
    })
    .exactOptional(),
  conditionResults: z
    .array(EnterpriseCrmEventbusProtoConditionResultSchema)
    .meta({ description: 'All of the computed conditions that been calculated.' })
    .exactOptional(),
  diffParams: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.meta({
    description: 'The parameters in Event object that differs from last snapshot.',
  }).exactOptional(),
  eventExecutionInfoId: z
    .string()
    .meta({ description: 'Points to the event execution info this snapshot belongs to.' })
    .exactOptional(),
  eventExecutionSnapshotId: z
    .string()
    .meta({ description: 'Auto-generated. Used as primary key for EventExecutionSnapshots table.' })
    .exactOptional(),
  eventExecutionSnapshotMetadata:
    EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema.exactOptional(),
  eventParams: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.meta({
    description: 'The parameters in Event object.',
  }).exactOptional(),
  snapshotTime: z
    .string()
    .meta({ description: 'Indicates when this snapshot is taken.' })
    .exactOptional(),
  taskExecutionDetails: z
    .array(EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema)
    .meta({ description: 'All of the task execution details at the given point of time.' })
    .exactOptional(),
  taskName: z
    .string()
    .meta({ description: 'The task name associated with this snapshot. Could be empty.' })
    .exactOptional(),
})

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshot = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema = z
  .object({
    eventAttemptStats: z
      .array(EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema)
      .exactOptional(),
    eventExecutionSnapshot: z
      .array(EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema)
      .meta({
        description:
          'After snapshot migration, this field will no longer be populated, but old execution snapshots will still be accessible.',
      })
      .exactOptional(),
    eventExecutionState: z
      .enum([
        'UNSPECIFIED',
        'ON_HOLD',
        'IN_PROCESS',
        'SUCCEEDED',
        'FAILED',
        'CANCELED',
        'RETRY_ON_HOLD',
        'SUSPENDED',
      ])
      .meta({ description: 'The execution state of this event.' })
      .exactOptional(),
    eventRetriesFromBeginningCount: z
      .int32()
      .meta({
        description:
          'Indicates the number of times the execution has restarted from the beginning.',
      })
      .exactOptional(),
    logFilePath: z
      .string()
      .meta({ description: 'The log file path (aka. cns address) for this event.' })
      .exactOptional(),
    networkAddress: z
      .string()
      .meta({
        description:
          'The network address (aka. bns address) that indicates where the event executor is running.',
      })
      .exactOptional(),
    nextExecutionTime: z
      .string()
      .meta({
        description:
          'Next scheduled execution time in case the execution status was RETRY_ON_HOLD.',
      })
      .exactOptional(),
    ryeLockUnheldCount: z
      .int32()
      .meta({
        description:
          "Used internally and shouldn't be exposed to users. A counter for the cron job to record how many times this event is in in_process state but don't have a lock consecutively/",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the details of the execution info of this event: this includes the tasks execution details plus the event execution statistics. Next available id: 10',
  })

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionDetails = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema = z
  .object({
    clientId: z
      .string()
      .meta({ description: 'The event data user sends as request.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Auto-generated.' }).exactOptional(),
    errorCode: CrmlogErrorCodeSchema.meta({
      description: 'Final error-code if event failed.',
    }).exactOptional(),
    errors: z
      .array(EnterpriseCrmEventbusProtoErrorDetailSchema)
      .meta({
        description:
          'Errors, warnings, and informationals associated with the workflow/task. The order in which the errors were added by the workflow/task is maintained.',
      })
      .exactOptional(),
    eventExecutionDetails: EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema.meta({
      description: 'The execution info about this event.',
    }).exactOptional(),
    eventExecutionInfoId: z
      .string()
      .meta({ description: 'Auto-generated primary key.' })
      .exactOptional(),
    executionTraceInfo: EnterpriseCrmEventbusProtoExecutionTraceInfoSchema.meta({
      description: 'Execution trace info to aggregate parent-child executions.',
    }).exactOptional(),
    lastModifiedTime: z.string().meta({ description: 'Auto-generated.' }).exactOptional(),
    postMethod: z
      .enum([
        'UNSPECIFIED',
        'POST',
        'POST_TO_QUEUE',
        'SCHEDULE',
        'POST_BY_EVENT_CONFIG_ID',
        'POST_WITH_EVENT_DETAILS',
      ])
      .meta({ description: 'The ways user posts this event.' })
      .exactOptional(),
    product: z
      .enum(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY'])
      .meta({
        description:
          'Which Google product the execution_info belongs to. If not set, the execution_info belongs to Integration Platform by default.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'Optional. This is used to de-dup incoming request.' })
      .exactOptional(),
    requestParams: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.meta({
      description: 'Event parameters come in as part of the request.',
    }).exactOptional(),
    responseParams: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.meta({
      description: 'Event parameters come out as part of the response.',
    }).exactOptional(),
    snapshotNumber: z.string().meta({ description: 'Workflow snapshot number.' }).exactOptional(),
    tenant: z
      .string()
      .meta({
        description:
          'Tenant this event is created. Used to reschedule the event to correct tenant.',
      })
      .exactOptional(),
    triggerId: z
      .string()
      .meta({
        description:
          'The trigger id of the workflow trigger config. If both trigger_id and client_id is present, the workflow is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
      })
      .exactOptional(),
    workflowId: z
      .string()
      .meta({ description: 'Required. Pointer to the workflow it is executing.' })
      .exactOptional(),
    workflowName: z.string().meta({ description: 'Name of the workflow.' }).exactOptional(),
    workflowRetryBackoffIntervalSeconds: z
      .string()
      .meta({
        description:
          'Time interval in seconds to schedule retry of workflow in manifold when workflow is already running',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains all the execution details for a workflow instance. Next available id: 24',
  })

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionInfo = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema = z
  .object({
    className: z
      .string()
      .meta({
        description:
          'The FQCN of the Java object this represents. A string, for example, would be "java.lang.String". If this is "java.lang.Object", the parameter can be of any type.',
      })
      .exactOptional(),
    collectionElementClassName: z
      .string()
      .meta({
        description:
          'If it is a collection of objects, this would be the FCQN of every individual element in the collection. If this is "java.lang.Object", the parameter is a collection of any type.',
      })
      .exactOptional(),
    config: EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema.meta({
      description: 'Optional fields, such as help text and other useful info.',
    }).exactOptional(),
    dataType: z
      .enum([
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
      ])
      .meta({ description: 'The data type of the parameter.' })
      .exactOptional(),
    defaultValue: EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema.meta({
      description:
        'Default values for the defined keys. Each value can either be string, int, double or any proto message or a serialized object.',
    }).exactOptional(),
    isDeprecated: z
      .boolean()
      .meta({
        description:
          'If set, this entry is deprecated, so further use of this parameter should be prohibited.',
      })
      .exactOptional(),
    isOutput: z.boolean().exactOptional(),
    jsonSchema: z
      .string()
      .meta({ description: 'If the data_type is JSON_VALUE, then this will define its schema.' })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given task. These parameters must be predefined in the workflow definition.',
      })
      .exactOptional(),
    protoDef: EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema.meta({
      description: 'Populated if this represents a proto or proto array.',
    }).exactOptional(),
    required: z
      .boolean()
      .meta({ description: 'If set, the user must provide an input value for this parameter.' })
      .exactOptional(),
    validationRule: EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema.meta({
      description:
        'Rule used to validate inputs (individual values and collection elements) for this parameter.',
    }).exactOptional(),
  })
  .meta({ description: 'Key-value pair of EventBus task parameters. Next id: 13' })

export type EnterpriseCrmFrontendsEventbusProtoParamSpecEntry = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema = z.object({
  parameters: z.array(EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema).exactOptional(),
})

export type EnterpriseCrmFrontendsEventbusProtoParamSpecsMessage = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema = z
  .object({
    literalValue: EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema.meta({
      description: 'Passing a literal value.',
    }).exactOptional(),
    referenceKey: z
      .string()
      .meta({ description: 'Referencing one of the WF variables.' })
      .exactOptional(),
  })
  .meta({ description: 'Field represents either the key or value in an entry.' })

export type EnterpriseCrmFrontendsEventbusProtoParameterMapField = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema = z
  .object({
    key: EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema.exactOptional(),
    value: EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema.exactOptional(),
  })
  .meta({ description: 'Entry is a pair of key and value.' })

export type EnterpriseCrmFrontendsEventbusProtoParameterMapEntry = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterMapSchema = z
  .object({
    entries: z.array(EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema).exactOptional(),
    keyType: z
      .enum([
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
      ])
      .meta({
        description:
          'Option to specify key value type for all entries of the map. If provided then field types for all entries must conform to this.',
      })
      .exactOptional(),
    valueType: z
      .enum([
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
      ])
      .exactOptional(),
  })
  .meta({
    description:
      'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
  })

export type EnterpriseCrmFrontendsEventbusProtoParameterMap = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapSchema
>

export const EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema = z
  .object({
    parameters: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.meta({
      description: 'Optional. The customized parameters the user can pass to this task.',
    }).exactOptional(),
    rollbackTaskImplementationClassName: z
      .string()
      .meta({
        description:
          'Required. This is the name of the task that needs to be executed upon rollback of this task.',
      })
      .exactOptional(),
    taskNumbersToRollback: z
      .array(z.string())
      .meta({
        description:
          'Required. These are the tasks numbers of the tasks whose `rollback_strategy.rollback_task_implementation_class_name` needs to be executed upon failure of this task.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Next available id: 4' })

export type EnterpriseCrmFrontendsEventbusProtoRollbackStrategy = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema
>

export const EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema = z
  .object({
    disabledForVpcSc: z
      .boolean()
      .meta({ description: 'True if the task has conflict with vpcsc' })
      .exactOptional(),
    metadata: EnterpriseCrmEventbusProtoTaskMetadataSchema.meta({
      description: 'Metadata inclueds the task name, author and so on.',
    }).exactOptional(),
    paramSpecs: EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema.meta({
      description:
        'Declarations for inputs/outputs for a TypedTask. This is also associated with the METADATA mask.',
    }).exactOptional(),
    stats: EnterpriseCrmEventbusStatsSchema.meta({
      description: 'Deprecated - statistics from the Monarch query.',
    }).exactOptional(),
    taskType: z
      .enum(['TASK', 'ASIS_TEMPLATE', 'IO_TEMPLATE'])
      .meta({ description: 'Defines the type of the task' })
      .exactOptional(),
    uiConfig: EnterpriseCrmEventbusProtoTaskUiConfigSchema.meta({
      description: 'UI configuration for this task Also associated with the METADATA mask.',
    }).exactOptional(),
  })
  .meta({
    description: "Contains a task's metadata and associated information. Next available id: 7",
  })

export type EnterpriseCrmFrontendsEventbusProtoTaskEntity = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema
>

export const EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema = z
  .object({
    alertConfigs: z
      .array(EnterpriseCrmEventbusProtoTaskAlertConfigSchema)
      .meta({
        description:
          'Alert configurations on error rate, warning rate, number of runs, durations, etc.',
      })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Auto-generated.' }).exactOptional(),
    creatorEmail: z
      .string()
      .meta({ description: "The creator's email address. Auto-generated from the user's email." })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'User-provided description intended to give more business context about the task.',
      })
      .exactOptional(),
    disableStrictTypeValidation: z
      .boolean()
      .meta({
        description:
          'If this config contains a TypedTask, allow validation to succeed if an input is read from the output of another TypedTask whose output type is declared as a superclass of the requested input type. For instance, if the previous task declares an output of type Message, any task with this flag enabled will pass validation when attempting to read any proto Message type from the resultant Event parameter.',
      })
      .exactOptional(),
    errorCatcherId: z
      .string()
      .meta({
        description:
          'Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
      })
      .exactOptional(),
    externalTaskType: z
      .enum(['EXTERNAL_TASK_TYPE_UNSPECIFIED', 'NORMAL_TASK', 'ERROR_TASK'])
      .exactOptional(),
    failurePolicy: EnterpriseCrmEventbusProtoFailurePolicySchema.meta({
      description:
        'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for asynchronous calls to Eventbus alone (Post To Queue, Schedule etc.).',
    }).exactOptional(),
    incomingEdgeCount: z
      .int32()
      .meta({ description: 'The number of edges leading into this TaskConfig.' })
      .exactOptional(),
    jsonValidationOption: z
      .enum([
        'UNSPECIFIED_JSON_VALIDATION_OPTION',
        'SKIP',
        'PRE_EXECUTION',
        'POST_EXECUTION',
        'PRE_POST_EXECUTION',
      ])
      .meta({
        description: 'If set, overrides the option configured in the Task implementation class.',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'User-provided label that is attached to this TaskConfig in the UI.' })
      .exactOptional(),
    lastModifiedTime: z.string().meta({ description: 'Auto-generated.' }).exactOptional(),
    nextTasks: z
      .array(EnterpriseCrmEventbusProtoNextTaskSchema)
      .meta({
        description:
          'The set of tasks that are next in line to be executed as per the execution graph defined for the parent event, specified by `event_config_id`. Each of these next tasks are executed only if the condition associated with them evaluates to true.',
      })
      .exactOptional(),
    nextTasksExecutionPolicy: z
      .enum(['UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH'])
      .meta({
        description:
          'The policy dictating the execution of the next set of tasks for the current task.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
      .meta({ description: 'The customized parameters the user can pass to this task.' })
      .exactOptional(),
    position: EnterpriseCrmEventbusProtoCoordinateSchema.meta({
      description:
        'Optional. Informs the front-end application where to draw this task config on the UI.',
    }).exactOptional(),
    precondition: z
      .string()
      .meta({
        description:
          'Optional. Standard filter expression evaluated before execution. Independent of other conditions and tasks. Can be used to enable rollout. e.g. "rollout(5)" will only allow 5% of incoming traffic to task.',
      })
      .exactOptional(),
    preconditionLabel: z
      .string()
      .meta({
        description: 'Optional. User-provided label that is attached to precondition in the UI.',
      })
      .exactOptional(),
    rollbackStrategy: EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema.meta({
      description:
        'Optional. Contains information about what needs to be done upon failure (either a permanent error or after it has been retried too many times).',
    }).exactOptional(),
    successPolicy: EnterpriseCrmEventbusProtoSuccessPolicySchema.meta({
      description: 'Determines what action to take upon successful task completion.',
    }).exactOptional(),
    synchronousCallFailurePolicy: EnterpriseCrmEventbusProtoFailurePolicySchema.meta({
      description:
        'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for synchronous calls to Eventbus alone (Post).',
    }).exactOptional(),
    taskEntity: EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema.meta({
      description: 'Copy of the task entity that this task config is an instance of.',
    }).exactOptional(),
    taskExecutionStrategy: z
      .enum(['WHEN_ALL_SUCCEED', 'WHEN_ANY_SUCCEED', 'WHEN_ALL_TASKS_AND_CONDITIONS_SUCCEED'])
      .meta({ description: 'The policy dictating the execution strategy of this task.' })
      .exactOptional(),
    taskName: z.string().meta({ description: 'The name for the task.' }).exactOptional(),
    taskNumber: z
      .string()
      .meta({
        description:
          'REQUIRED: the identifier of this task within its parent event config, specified by the client. This should be unique among all the tasks belong to the same event config. We use this field as the identifier to find next tasks (via field `next_tasks.task_number`).',
      })
      .exactOptional(),
    taskSpec: z
      .string()
      .meta({
        description:
          'A string template that allows user to configure task parameters (with either literal default values or tokens which will be resolved at execution time) for the task. It will eventually replace the old "parameters" field.',
      })
      .exactOptional(),
    taskTemplateName: z
      .string()
      .meta({ description: 'Used to define task-template name if task is of type task-template' })
      .exactOptional(),
    taskType: z
      .enum(['TASK', 'ASIS_TEMPLATE', 'IO_TEMPLATE'])
      .meta({ description: 'Defines the type of the task' })
      .exactOptional(),
  })
  .meta({
    description:
      'The task configuration details. This is not the implementation of Task. There might be multiple TaskConfigs for the same Task.',
  })

export type EnterpriseCrmFrontendsEventbusProtoTaskConfig = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema
>

export const EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema = z
  .object({
    alertConfig: z
      .array(EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema)
      .meta({
        description:
          'An alert threshold configuration for the [trigger + client + workflow] tuple. If these values are not specified in the trigger config, default values will be populated by the system. Note that there must be exactly one alert threshold configured per [client + trigger + workflow] when published.',
      })
      .exactOptional(),
    cloudSchedulerConfig: EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema.exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'User-provided description intended to give more business context about the task.',
      })
      .exactOptional(),
    enabledClients: z
      .array(z.string())
      .meta({
        description:
          'Required. The list of client ids which are enabled to execute the workflow using this trigger. In other words, these clients have the workflow execution privledges for this trigger. For API trigger, the client id in the incoming request is validated against the list of enabled clients. For non-API triggers, one workflow execution is triggered on behalf of each enabled client.',
      })
      .exactOptional(),
    errorCatcherId: z
      .string()
      .meta({
        description:
          'Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'The user created label for a particular trigger.' })
      .exactOptional(),
    nextTasksExecutionPolicy: z
      .enum(['UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH'])
      .meta({ description: 'Dictates how next tasks will be executed.' })
      .exactOptional(),
    pauseWorkflowExecutions: z
      .boolean()
      .meta({
        description:
          'Optional. If set to true, any upcoming requests for this trigger config will be paused and the executions will be resumed later when the flag is reset. The workflow to which this trigger config belongs has to be in ACTIVE status for the executions to be paused or resumed.',
      })
      .exactOptional(),
    position: EnterpriseCrmEventbusProtoCoordinateSchema.meta({
      description:
        'Optional. Informs the front-end application where to draw this trigger config on the UI.',
    }).exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Configurable properties of the trigger, not to be confused with workflow parameters. E.g. "name" is a property for API triggers and "subscription" is a property for Cloud Pubsub triggers.',
      })
      .exactOptional(),
    startTasks: z
      .array(EnterpriseCrmEventbusProtoNextTaskSchema)
      .meta({
        description:
          'Set of tasks numbers from where the workflow execution is started by this trigger. If this is empty, then workflow is executed with default start tasks. In the list of start tasks, none of two tasks can have direct ancestor-descendant relationships (i.e. in a same workflow execution graph).',
      })
      .exactOptional(),
    triggerCriteria: EnterpriseCrmEventbusProtoTriggerCriteriaSchema.meta({
      description:
        'Optional. When set, Eventbus will run the task specified in the trigger_criteria and validate the result using the trigger_criteria.condition, and only execute the workflow when result is true.',
    }).exactOptional(),
    triggerId: z.string().meta({ description: 'The backend trigger ID.' }).exactOptional(),
    triggerNumber: z
      .string()
      .meta({
        description:
          'Required. A number to uniquely identify each trigger config within the workflow on UI.',
      })
      .exactOptional(),
    triggerType: z
      .enum([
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
      ])
      .exactOptional(),
  })
  .meta({ description: 'Configuration detail of a trigger. Next available id: 19' })

export type EnterpriseCrmFrontendsEventbusProtoTriggerConfig = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema
>

type EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntryType = {
  attributes?: z.infer<typeof EnterpriseCrmEventbusProtoAttributesSchema>
  children?: EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntryType[]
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
  defaultValue?: z.infer<typeof EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema>
  inOutType?: 'IN_OUT_TYPE_UNSPECIFIED' | 'IN' | 'OUT' | 'IN_OUT'
  isTransient?: boolean
  jsonSchema?: string
  key?: string
  name?: string
  producedBy?: z.infer<typeof EnterpriseCrmEventbusProtoNodeIdentifierSchema>
  producer?: string
  protoDefName?: string
  protoDefPath?: string
}

export const EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema: z.ZodType<EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntryType> =
  z.object({
    attributes: EnterpriseCrmEventbusProtoAttributesSchema.meta({
      description: 'Metadata information about the parameters.',
    }).exactOptional(),
    children: z
      .array(z.lazy(() => EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema))
      .meta({
        description:
          'Child parameters nested within this parameter. This field only applies to protobuf parameters',
      })
      .exactOptional(),
    dataType: z
      .enum([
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
      ])
      .meta({ description: 'The data type of the parameter.' })
      .exactOptional(),
    defaultValue: EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema.meta({
      description:
        'Default values for the defined keys. Each value can either be string, int, double or any proto message or a serialized object.',
    }).exactOptional(),
    inOutType: z
      .enum(['IN_OUT_TYPE_UNSPECIFIED', 'IN', 'OUT', 'IN_OUT'])
      .meta({ description: 'Specifies the input/output type for the parameter.' })
      .exactOptional(),
    isTransient: z
      .boolean()
      .meta({ description: 'Whether this parameter is a transient parameter.' })
      .exactOptional(),
    jsonSchema: z
      .string()
      .meta({
        description:
          'This schema will be used to validate runtime JSON-typed values of this parameter.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the workflow definition.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (without prefix) to be displayed in the UI for this parameter. E.g. if the key is "foo.bar.myName", then the name would be "myName".',
      })
      .exactOptional(),
    producedBy: EnterpriseCrmEventbusProtoNodeIdentifierSchema.meta({
      description:
        'The identifier of the node (TaskConfig/TriggerConfig) this parameter was produced by, if it is a transient param or a copy of an input param.',
    }).exactOptional(),
    producer: z.string().exactOptional(),
    protoDefName: z
      .string()
      .meta({
        description: 'The name of the protobuf type if the parameter has a protobuf data type.',
      })
      .exactOptional(),
    protoDefPath: z
      .string()
      .meta({
        description:
          'If the data type is of type proto or proto array, this field needs to be populated with the fully qualified proto name. This message, for example, would be "enterprise.crm.frontends.eventbus.proto.WorkflowParameterEntry".',
      })
      .exactOptional(),
  })

export type EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntry = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema = z
  .object({
    parameters: z
      .array(EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema)
      .meta({
        description:
          'Parameters are a part of Event and can be used to communiticate between different tasks that are part of the same workflow execution.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "LINT.IfChange This is the frontend version of WorkflowParameters. It's exactly like the backend version except that instead of flattening protobuf parameters and treating every field and subfield of a protobuf parameter as a separate parameter, the fields/subfields of a protobuf parameter will be nested as \"children\" (see 'children' field below) parameters of the parent parameter. Please refer to enterprise/crm/eventbus/proto/workflow_parameters.proto for more information about WorkflowParameters.",
  })

export type EnterpriseCrmFrontendsEventbusProtoWorkflowParameters = z.infer<
  typeof EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema
>

export const GoogleCloudConnectorsV1SecretSchema = z
  .object({
    secretVersion: z
      .string()
      .meta({
        description:
          'The resource name of the secret version in the format, format as: `projects/*/secrets/*/versions/*`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Secret provides a reference to entries in Secret Manager.' })

export type GoogleCloudConnectorsV1Secret = z.infer<typeof GoogleCloudConnectorsV1SecretSchema>

export const GoogleCloudConnectorsV1ConfigVariableSchema = z
  .object({
    boolValue: z.boolean().meta({ description: 'Value is a bool.' }).exactOptional(),
    intValue: z.string().meta({ description: 'Value is an integer' }).exactOptional(),
    key: z.string().meta({ description: 'Key of the config variable.' }).exactOptional(),
    secretValue: GoogleCloudConnectorsV1SecretSchema.meta({
      description: 'Value is a secret.',
    }).exactOptional(),
    stringValue: z.string().meta({ description: 'Value is a string.' }).exactOptional(),
  })
  .meta({
    description:
      'ConfigVariable represents a configuration variable present in a Connection. or AuthConfig.',
  })

export type GoogleCloudConnectorsV1ConfigVariable = z.infer<
  typeof GoogleCloudConnectorsV1ConfigVariableSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema = z
  .object({
    authCode: z
      .string()
      .meta({ description: 'Authorization code to be exchanged for access and refresh tokens.' })
      .exactOptional(),
    clientId: z
      .string()
      .meta({ description: 'Client ID for user-provided OAuth app.' })
      .exactOptional(),
    clientSecret: GoogleCloudConnectorsV1SecretSchema.meta({
      description: 'Client secret for user-provided OAuth app.',
    }).exactOptional(),
    enablePkce: z
      .boolean()
      .meta({ description: 'Whether to enable PKCE when the user performs the auth code flow.' })
      .exactOptional(),
    pkceVerifier: z
      .string()
      .meta({ description: 'PKCE verifier to be used during the auth code exchange.' })
      .exactOptional(),
    redirectUri: z
      .string()
      .meta({ description: 'Redirect URI to be provided during the auth code exchange.' })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description:
          'Scopes the connection will request when the user performs the auth code flow.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters to support Oauth 2.0 Auth Code Grant Authentication. See https://www.rfc-editor.org/rfc/rfc6749#section-1.3.1 for more details.',
  })

export type GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlow = z.infer<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema = z
  .object({
    clientId: z.string().meta({ description: 'The client identifier.' }).exactOptional(),
    clientSecret: GoogleCloudConnectorsV1SecretSchema.meta({
      description: 'Secret version reference containing the client secret.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Parameters to support Oauth 2.0 Client Credentials Grant Authentication. See https://tools.ietf.org/html/rfc6749#section-1.3.4 for more details.',
  })

export type GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentials = z.infer<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema = z
  .object({
    audience: z.string().meta({ description: 'Value for the "aud" claim.' }).exactOptional(),
    issuer: z.string().meta({ description: 'Value for the "iss" claim.' }).exactOptional(),
    subject: z.string().meta({ description: 'Value for the "sub" claim.' }).exactOptional(),
  })
  .meta({ description: 'JWT claims used for the jwt-bearer authorization grant.' })

export type GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaims = z.infer<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema = z
  .object({
    clientKey: GoogleCloudConnectorsV1SecretSchema.meta({
      description:
        'Secret version reference containing a PKCS#8 PEM-encoded private key associated with the Client Certificate. This private key will be used to sign JWTs used for the jwt-bearer authorization grant. Specified in the form as: `projects/*/secrets/*/versions/*`.',
    }).exactOptional(),
    jwtClaims: GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema.meta({
      description: 'JwtClaims providers fields to generate the token.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Parameters to support JSON Web Token (JWT) Profile for Oauth 2.0 Authorization Grant based authentication. See https://tools.ietf.org/html/rfc7523 for more details.',
  })

export type GoogleCloudConnectorsV1AuthConfigOauth2JwtBearer = z.infer<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema
>

export const GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema = z
  .object({
    certType: z.string().meta({ description: 'Format of SSH Client cert.' }).exactOptional(),
    sshClientCert: GoogleCloudConnectorsV1SecretSchema.meta({
      description: 'SSH Client Cert. It should contain both public and private key.',
    }).exactOptional(),
    sshClientCertPass: GoogleCloudConnectorsV1SecretSchema.meta({
      description: 'Password (passphrase) for ssh client certificate if it has one.',
    }).exactOptional(),
    username: z
      .string()
      .meta({ description: 'The user account used to authenticate.' })
      .exactOptional(),
  })
  .meta({ description: 'Parameters to support Ssh public key Authentication.' })

export type GoogleCloudConnectorsV1AuthConfigSshPublicKey = z.infer<
  typeof GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema
>

export const GoogleCloudConnectorsV1AuthConfigUserPasswordSchema = z
  .object({
    password: GoogleCloudConnectorsV1SecretSchema.meta({
      description: 'Secret version reference containing the password.',
    }).exactOptional(),
    username: z.string().meta({ description: 'Username.' }).exactOptional(),
  })
  .meta({ description: 'Parameters to support Username and Password Authentication.' })

export type GoogleCloudConnectorsV1AuthConfigUserPassword = z.infer<
  typeof GoogleCloudConnectorsV1AuthConfigUserPasswordSchema
>

export const GoogleCloudConnectorsV1AuthConfigSchema = z
  .object({
    additionalVariables: z
      .array(GoogleCloudConnectorsV1ConfigVariableSchema)
      .meta({ description: 'List containing additional auth configs.' })
      .exactOptional(),
    authType: z
      .enum([
        'AUTH_TYPE_UNSPECIFIED',
        'USER_PASSWORD',
        'OAUTH2_JWT_BEARER',
        'OAUTH2_CLIENT_CREDENTIALS',
        'SSH_PUBLIC_KEY',
        'OAUTH2_AUTH_CODE_FLOW',
      ])
      .meta({ description: 'The type of authentication configured.' })
      .exactOptional(),
    oauth2AuthCodeFlow: GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema.meta({
      description: 'Oauth2AuthCodeFlow.',
    }).exactOptional(),
    oauth2ClientCredentials: GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema.meta({
      description: 'Oauth2ClientCredentials.',
    }).exactOptional(),
    oauth2JwtBearer: GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema.meta({
      description: 'Oauth2JwtBearer.',
    }).exactOptional(),
    sshPublicKey: GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema.meta({
      description: 'SSH Public Key.',
    }).exactOptional(),
    userPassword: GoogleCloudConnectorsV1AuthConfigUserPasswordSchema.meta({
      description: 'UserPassword.',
    }).exactOptional(),
  })
  .meta({ description: 'AuthConfig defines details of a authentication type.' })

export type GoogleCloudConnectorsV1AuthConfig = z.infer<
  typeof GoogleCloudConnectorsV1AuthConfigSchema
>

export const GoogleCloudConnectorsV1DestinationSchema = z.object({
  host: z.string().meta({ description: 'For publicly routable host.' }).exactOptional(),
  port: z
    .int32()
    .meta({
      description: 'The port is the target port number that is accepted by the destination.',
    })
    .exactOptional(),
  serviceAttachment: z
    .string()
    .meta({
      description: 'PSC service attachments. Format: projects/*/regions/*/serviceAttachments/*',
    })
    .exactOptional(),
})

export type GoogleCloudConnectorsV1Destination = z.infer<
  typeof GoogleCloudConnectorsV1DestinationSchema
>

export const GoogleCloudConnectorsV1DestinationConfigSchema = z
  .object({
    destinations: z
      .array(GoogleCloudConnectorsV1DestinationSchema)
      .meta({ description: 'The destinations for the key.' })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description: 'The key is the destination identifier that is supported by the Connector.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Define the Connectors target endpoint.' })

export type GoogleCloudConnectorsV1DestinationConfig = z.infer<
  typeof GoogleCloudConnectorsV1DestinationConfigSchema
>

export const GoogleCloudConnectorsV1LockConfigSchema = z
  .object({
    locked: z
      .boolean()
      .meta({ description: 'Indicates whether or not the connection is locked.' })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'Describes why a connection is locked.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Determines whether or no a connection is locked. If locked, a reason must be specified.',
  })

export type GoogleCloudConnectorsV1LockConfig = z.infer<
  typeof GoogleCloudConnectorsV1LockConfigSchema
>

export const GoogleCloudConnectorsV1LogConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description: 'Enabled represents whether logging is enabled or not for a connection.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Log configuration for the connection.' })

export type GoogleCloudConnectorsV1LogConfig = z.infer<
  typeof GoogleCloudConnectorsV1LogConfigSchema
>

export const GoogleCloudConnectorsV1NodeConfigSchema = z
  .object({
    maxNodeCount: z
      .int32()
      .meta({ description: 'Maximum number of nodes in the runtime nodes.' })
      .exactOptional(),
    minNodeCount: z
      .int32()
      .meta({ description: 'Minimum number of nodes in the runtime nodes.' })
      .exactOptional(),
  })
  .meta({ description: 'Node configuration for the connection.' })

export type GoogleCloudConnectorsV1NodeConfig = z.infer<
  typeof GoogleCloudConnectorsV1NodeConfigSchema
>

export const GoogleCloudConnectorsV1SslConfigSchema = z
  .object({
    additionalVariables: z
      .array(GoogleCloudConnectorsV1ConfigVariableSchema)
      .meta({ description: 'Additional SSL related field values' })
      .exactOptional(),
    clientCertType: z
      .enum(['CERT_TYPE_UNSPECIFIED', 'PEM'])
      .meta({ description: 'Type of Client Cert (PEM/JKS/.. etc.)' })
      .exactOptional(),
    clientCertificate: GoogleCloudConnectorsV1SecretSchema.meta({
      description: 'Client Certificate',
    }).exactOptional(),
    clientPrivateKey: GoogleCloudConnectorsV1SecretSchema.meta({
      description: 'Client Private Key',
    }).exactOptional(),
    clientPrivateKeyPass: GoogleCloudConnectorsV1SecretSchema.meta({
      description: 'Secret containing the passphrase protecting the Client Private Key',
    }).exactOptional(),
    privateServerCertificate: GoogleCloudConnectorsV1SecretSchema.meta({
      description: 'Private Server Certificate. Needs to be specified if trust model is `PRIVATE`.',
    }).exactOptional(),
    serverCertType: z
      .enum(['CERT_TYPE_UNSPECIFIED', 'PEM'])
      .meta({ description: 'Type of Server Cert (PEM/JKS/.. etc.)' })
      .exactOptional(),
    trustModel: z
      .enum(['PUBLIC', 'PRIVATE', 'INSECURE'])
      .meta({ description: 'Trust Model of the SSL connection' })
      .exactOptional(),
    type: z
      .enum(['SSL_TYPE_UNSPECIFIED', 'TLS', 'MTLS'])
      .meta({ description: 'Controls the ssl type for the given connector version.' })
      .exactOptional(),
    useSsl: z.boolean().meta({ description: 'Bool for enabling SSL' }).exactOptional(),
  })
  .meta({ description: 'SSL Configuration of a connection' })

export type GoogleCloudConnectorsV1SslConfig = z.infer<
  typeof GoogleCloudConnectorsV1SslConfigSchema
>

export const GoogleCloudConnectorsV1ConnectionStatusSchema = z
  .object({
    description: z.string().meta({ description: 'Description.' }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'CREATING',
        'ACTIVE',
        'INACTIVE',
        'DELETING',
        'UPDATING',
        'ERROR',
        'AUTHORIZATION_REQUIRED',
      ])
      .meta({ description: 'State.' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'Status provides detailed information for the state.' })
      .exactOptional(),
  })
  .meta({ description: 'ConnectionStatus indicates the state of the connection.' })

export type GoogleCloudConnectorsV1ConnectionStatus = z.infer<
  typeof GoogleCloudConnectorsV1ConnectionStatusSchema
>

export const GoogleCloudConnectorsV1ConnectionSchema = z
  .object({
    authConfig: GoogleCloudConnectorsV1AuthConfigSchema.meta({
      description:
        "Optional. Configuration for establishing the connection's authentication with an external system.",
    }).exactOptional(),
    configVariables: z
      .array(GoogleCloudConnectorsV1ConfigVariableSchema)
      .meta({
        description:
          'Optional. Configuration for configuring the connection with an external system.',
      })
      .exactOptional(),
    connectorVersion: z
      .string()
      .meta({
        description:
          'Required. Connector version on which the connection is created. The format is: projects/*/locations/*/providers/*/connectors/*/versions/* Only global location is supported for ConnectorVersion resource.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Created time.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the resource.' })
      .exactOptional(),
    destinationConfigs: z
      .array(GoogleCloudConnectorsV1DestinationConfigSchema)
      .meta({
        description:
          "Optional. Configuration of the Connector's destination. Only accepted for Connectors that accepts user defined destination(s).",
      })
      .exactOptional(),
    envoyImageLocation: z
      .string()
      .meta({
        description:
          'Output only. GCR location where the envoy image is stored. formatted like: gcr.io/{bucketName}/{imageName}',
        readOnly: true,
      })
      .exactOptional(),
    imageLocation: z
      .string()
      .meta({
        description:
          'Output only. GCR location where the runtime image is stored. formatted like: gcr.io/{bucketName}/{imageName}',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
      })
      .exactOptional(),
    lockConfig: GoogleCloudConnectorsV1LockConfigSchema.meta({
      description:
        'Optional. Configuration that indicates whether or not the Connection can be edited.',
    }).exactOptional(),
    logConfig: GoogleCloudConnectorsV1LogConfigSchema.meta({
      description: 'Optional. Log configuration for the connection.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of the Connection. Format: projects/{project}/locations/{location}/connections/{connection}',
        readOnly: true,
      })
      .exactOptional(),
    nodeConfig: GoogleCloudConnectorsV1NodeConfigSchema.meta({
      description: 'Optional. Node configuration for the connection.',
    }).exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description: 'Optional. Service account needed for runtime plane to access GCP resources.',
      })
      .exactOptional(),
    serviceDirectory: z
      .string()
      .meta({
        description:
          'Output only. The name of the Service Directory service name. Used for Private Harpoon to resolve the ILB address. e.g. "projects/cloud-connectors-e2e-testing/locations/us-central1/namespaces/istio-system/services/istio-ingressgateway-connectors"',
        readOnly: true,
      })
      .exactOptional(),
    sslConfig: GoogleCloudConnectorsV1SslConfigSchema.meta({
      description: 'Optional. Ssl config of a connection',
    }).exactOptional(),
    status: GoogleCloudConnectorsV1ConnectionStatusSchema.meta({
      description: 'Output only. Current status of the connection.',
      readOnly: true,
    }).exactOptional(),
    suspended: z
      .boolean()
      .meta({
        description: 'Optional. Suspended indicates if a user has suspended a connection or not.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Updated time.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Connection represents an instance of connector.' })

export type GoogleCloudConnectorsV1Connection = z.infer<
  typeof GoogleCloudConnectorsV1ConnectionSchema
>

export const GoogleCloudIntegrationsV1alphaAccessTokenSchema = z
  .object({
    accessToken: z
      .string()
      .meta({
        description: 'The access token encapsulating the security identity of a process or thread.',
      })
      .exactOptional(),
    accessTokenExpireTime: z
      .string()
      .meta({
        description: 'Required. The approximate time until the access token retrieved is valid.',
      })
      .exactOptional(),
    refreshToken: z
      .string()
      .meta({
        description:
          'If the access token will expire, use the refresh token to obtain another access token.',
      })
      .exactOptional(),
    refreshTokenExpireTime: z
      .string()
      .meta({ description: 'The approximate time until the refresh token retrieved is valid.' })
      .exactOptional(),
    tokenType: z
      .string()
      .meta({
        description:
          'Only support "bearer" token in v1 as bearer token is the predominant type used with OAuth 2.0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The access token represents the authorization of a specific application to access specific parts of a user’s data.',
  })

export type GoogleCloudIntegrationsV1alphaAccessToken = z.infer<
  typeof GoogleCloudIntegrationsV1alphaAccessTokenSchema
>

export const GoogleCloudIntegrationsV1alphaAttemptStatsSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'The end time of the event execution for current attempt.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          "The start time of the event execution for current attempt. This could be in the future if it's been scheduled.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Status for the execution attempt.' })

export type GoogleCloudIntegrationsV1alphaAttemptStats = z.infer<
  typeof GoogleCloudIntegrationsV1alphaAttemptStatsSchema
>

export const GoogleCloudIntegrationsV1alphaAuthTokenSchema = z
  .object({
    token: z.string().meta({ description: 'The token for the auth type.' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'Authentication type, e.g. "Basic", "Bearer", etc.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The credentials to authenticate a user agent with a server that is put in HTTP Authorization request header.',
  })

export type GoogleCloudIntegrationsV1alphaAuthToken = z.infer<
  typeof GoogleCloudIntegrationsV1alphaAuthTokenSchema
>

export const GoogleCloudIntegrationsV1alphaJwtSchema = z
  .object({
    jwt: z
      .string()
      .meta({ description: 'The token calculated by the header, payload and signature.' })
      .exactOptional(),
    jwtHeader: z
      .string()
      .meta({ description: 'Identifies which algorithm is used to generate the signature.' })
      .exactOptional(),
    jwtPayload: z
      .string()
      .meta({
        description:
          'Contains a set of claims. The JWT specification defines seven Registered Claim Names which are the standard fields commonly included in tokens. Custom claims are usually also included, depending on the purpose of the token.',
      })
      .exactOptional(),
    secret: z
      .string()
      .meta({ description: "User's pre-shared secret to sign the token." })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents JSON web token(JWT), which is a compact, URL-safe means of representing claims to be transferred between two parties, enabling the claims to be digitally signed or integrity protected.',
  })

export type GoogleCloudIntegrationsV1alphaJwt = z.infer<
  typeof GoogleCloudIntegrationsV1alphaJwtSchema
>

export const GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema = z
  .object({
    booleanValues: z.array(z.boolean()).meta({ description: 'Boolean array.' }).exactOptional(),
  })
  .meta({ description: 'This message only contains a field of boolean array.' })

export type GoogleCloudIntegrationsV1alphaBooleanParameterArray = z.infer<
  typeof GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema = z
  .object({
    doubleValues: z.array(z.number()).meta({ description: 'Double number array.' }).exactOptional(),
  })
  .meta({ description: 'This message only contains a field of double number array.' })

export type GoogleCloudIntegrationsV1alphaDoubleParameterArray = z.infer<
  typeof GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaIntParameterArraySchema = z
  .object({
    intValues: z.array(z.string()).meta({ description: 'Integer array.' }).exactOptional(),
  })
  .meta({ description: 'This message only contains a field of integer array.' })

export type GoogleCloudIntegrationsV1alphaIntParameterArray = z.infer<
  typeof GoogleCloudIntegrationsV1alphaIntParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaStringParameterArraySchema = z
  .object({
    stringValues: z.array(z.string()).meta({ description: 'String array.' }).exactOptional(),
  })
  .meta({ description: 'This message only contains a field of string array.' })

export type GoogleCloudIntegrationsV1alphaStringParameterArray = z.infer<
  typeof GoogleCloudIntegrationsV1alphaStringParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaValueTypeSchema = z
  .object({
    booleanArray: GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema.meta({
      description: 'Boolean Array.',
    }).exactOptional(),
    booleanValue: z.boolean().meta({ description: 'Boolean.' }).exactOptional(),
    doubleArray: GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema.meta({
      description: 'Double Number Array.',
    }).exactOptional(),
    doubleValue: z.number().meta({ description: 'Double Number.' }).exactOptional(),
    intArray: GoogleCloudIntegrationsV1alphaIntParameterArraySchema.meta({
      description: 'Integer Array.',
    }).exactOptional(),
    intValue: z.string().meta({ description: 'Integer.' }).exactOptional(),
    jsonValue: z.string().meta({ description: 'Json.' }).exactOptional(),
    stringArray: GoogleCloudIntegrationsV1alphaStringParameterArraySchema.meta({
      description: 'String Array.',
    }).exactOptional(),
    stringValue: z.string().meta({ description: 'String.' }).exactOptional(),
  })
  .meta({ description: 'The type of the parameter.' })

export type GoogleCloudIntegrationsV1alphaValueType = z.infer<
  typeof GoogleCloudIntegrationsV1alphaValueTypeSchema
>

export const GoogleCloudIntegrationsV1alphaParameterMapFieldSchema = z
  .object({
    literalValue: GoogleCloudIntegrationsV1alphaValueTypeSchema.meta({
      description: 'Passing a literal value.',
    }).exactOptional(),
    referenceKey: z
      .string()
      .meta({ description: 'Referencing one of the Integration variables.' })
      .exactOptional(),
  })
  .meta({ description: 'Field represents either the key or value in an entry.' })

export type GoogleCloudIntegrationsV1alphaParameterMapField = z.infer<
  typeof GoogleCloudIntegrationsV1alphaParameterMapFieldSchema
>

export const GoogleCloudIntegrationsV1alphaParameterMapEntrySchema = z
  .object({
    key: GoogleCloudIntegrationsV1alphaParameterMapFieldSchema.meta({
      description: 'Key of the map entry.',
    }).exactOptional(),
    value: GoogleCloudIntegrationsV1alphaParameterMapFieldSchema.meta({
      description: 'Value of the map entry.',
    }).exactOptional(),
  })
  .meta({ description: 'Entry is a pair of key and value.' })

export type GoogleCloudIntegrationsV1alphaParameterMapEntry = z.infer<
  typeof GoogleCloudIntegrationsV1alphaParameterMapEntrySchema
>

export const GoogleCloudIntegrationsV1alphaParameterMapSchema = z
  .object({
    entries: z
      .array(GoogleCloudIntegrationsV1alphaParameterMapEntrySchema)
      .meta({ description: 'A list of parameter map entries.' })
      .exactOptional(),
    keyType: z
      .enum([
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
      ])
      .meta({
        description:
          'Option to specify key type for all entries of the map. If provided then field types for all entries must conform to this.',
      })
      .exactOptional(),
    valueType: z
      .enum([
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
      ])
      .meta({
        description:
          'Option to specify value type for all entries of the map. If provided then field types for all entries must conform to this.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
  })

export type GoogleCloudIntegrationsV1alphaParameterMap = z.infer<
  typeof GoogleCloudIntegrationsV1alphaParameterMapSchema
>

export const GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema = z
  .object({
    accessToken: GoogleCloudIntegrationsV1alphaAccessTokenSchema.meta({
      description: 'The access token received from the token endpoint.',
    }).exactOptional(),
    applyReauthPolicy: z
      .boolean()
      .meta({
        description:
          'Indicates if the user has opted in Google Reauth Policy. If opted in, the refresh token will be valid for 20 hours, after which time users must re-authenticate in order to obtain a new one.',
      })
      .exactOptional(),
    authCode: z
      .string()
      .meta({ description: 'The Auth Code that is used to initially retrieve the access token.' })
      .exactOptional(),
    authEndpoint: z
      .string()
      .meta({ description: 'The auth url endpoint to send the auth code request to.' })
      .exactOptional(),
    authParams: GoogleCloudIntegrationsV1alphaParameterMapSchema.meta({
      description: 'The auth parameters sent along with the auth code request.',
    }).exactOptional(),
    clientId: z.string().meta({ description: "The client's id." }).exactOptional(),
    clientSecret: z.string().meta({ description: "The client's secret." }).exactOptional(),
    requestType: z
      .enum(['REQUEST_TYPE_UNSPECIFIED', 'REQUEST_BODY', 'QUERY_PARAMETERS', 'ENCODED_HEADER'])
      .meta({ description: 'Represent how to pass parameters to fetch access token' })
      .exactOptional(),
    scope: z
      .string()
      .meta({ description: 'A space-delimited list of requested scope permissions.' })
      .exactOptional(),
    tokenEndpoint: z
      .string()
      .meta({ description: 'The token url endpoint to send the token request to.' })
      .exactOptional(),
    tokenParams: GoogleCloudIntegrationsV1alphaParameterMapSchema.meta({
      description: 'The token parameters sent along with the token request.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The OAuth Type where the client sends request with the client id and requested scopes to auth endpoint. User sees a consent screen and auth code is received at specified redirect url afterwards. The auth code is then combined with the client id and secret and sent to the token endpoint in exchange for the access and refresh token. The refresh token can be used to fetch new access tokens.',
  })

export type GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCode = z.infer<
  typeof GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema
>

export const GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema = z
  .object({
    accessToken: GoogleCloudIntegrationsV1alphaAccessTokenSchema.meta({
      description: 'Access token fetched from the authorization server.',
    }).exactOptional(),
    clientId: z.string().meta({ description: "The client's ID." }).exactOptional(),
    clientSecret: z.string().meta({ description: "The client's secret." }).exactOptional(),
    requestType: z
      .enum(['REQUEST_TYPE_UNSPECIFIED', 'REQUEST_BODY', 'QUERY_PARAMETERS', 'ENCODED_HEADER'])
      .meta({ description: 'Represent how to pass parameters to fetch access token' })
      .exactOptional(),
    scope: z
      .string()
      .meta({ description: 'A space-delimited list of requested scope permissions.' })
      .exactOptional(),
    tokenEndpoint: z
      .string()
      .meta({
        description:
          'The token endpoint is used by the client to obtain an access token by presenting its authorization grant or refresh token.',
      })
      .exactOptional(),
    tokenParams: GoogleCloudIntegrationsV1alphaParameterMapSchema.meta({
      description: 'Token parameters for the auth request.',
    }).exactOptional(),
  })
  .meta({
    description:
      "For client credentials grant, the client sends a POST request with grant_type as 'client_credentials' to the authorization server. The authorization server will respond with a JSON object containing the access token.",
  })

export type GoogleCloudIntegrationsV1alphaOAuth2ClientCredentials = z.infer<
  typeof GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema
>

export const GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema = z
  .object({
    accessToken: GoogleCloudIntegrationsV1alphaAccessTokenSchema.meta({
      description: 'Access token fetched from the authorization server.',
    }).exactOptional(),
    clientId: z.string().meta({ description: "The client's ID." }).exactOptional(),
    clientSecret: z.string().meta({ description: "The client's secret." }).exactOptional(),
    password: z.string().meta({ description: "The user's password." }).exactOptional(),
    requestType: z
      .enum(['REQUEST_TYPE_UNSPECIFIED', 'REQUEST_BODY', 'QUERY_PARAMETERS', 'ENCODED_HEADER'])
      .meta({ description: 'Represent how to pass parameters to fetch access token' })
      .exactOptional(),
    scope: z
      .string()
      .meta({ description: 'A space-delimited list of requested scope permissions.' })
      .exactOptional(),
    tokenEndpoint: z
      .string()
      .meta({
        description:
          'The token endpoint is used by the client to obtain an access token by presenting its authorization grant or refresh token.',
      })
      .exactOptional(),
    tokenParams: GoogleCloudIntegrationsV1alphaParameterMapSchema.meta({
      description: 'Token parameters for the auth request.',
    }).exactOptional(),
    username: z.string().meta({ description: "The user's username." }).exactOptional(),
  })
  .meta({
    description:
      'For resource owner credentials grant, the client will ask the user for their authorization credentials (ususally a username and password) and send a POST request to the authorization server. The authorization server will respond with a JSON object containing the access token.',
  })

export type GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentials = z.infer<
  typeof GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema
>

export const GoogleCloudIntegrationsV1alphaOidcTokenSchema = z
  .object({
    audience: z
      .string()
      .meta({
        description:
          'Audience to be used when generating OIDC token. The audience claim identifies the recipients that the JWT is intended for.',
      })
      .exactOptional(),
    serviceAccountEmail: z
      .string()
      .meta({ description: 'The service account email to be used as the identity for the token.' })
      .exactOptional(),
    token: z
      .string()
      .meta({ description: 'ID token obtained for the service account' })
      .exactOptional(),
    tokenExpireTime: z
      .string()
      .meta({ description: 'The approximate time until the token retrieved is valid.' })
      .exactOptional(),
  })
  .meta({ description: 'OIDC Token' })

export type GoogleCloudIntegrationsV1alphaOidcToken = z.infer<
  typeof GoogleCloudIntegrationsV1alphaOidcTokenSchema
>

export const GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema = z
  .object({
    scope: z
      .string()
      .meta({ description: 'A space-delimited list of requested scope permissions.' })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description: 'Name of the service account that has the permission to make the request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the service account which can be used to generate access token for authenticating the service call.',
  })

export type GoogleCloudIntegrationsV1alphaServiceAccountCredentials = z.infer<
  typeof GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema
>

export const GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema = z
  .object({
    password: z.string().meta({ description: 'Password to be used' }).exactOptional(),
    username: z.string().meta({ description: 'Username to be used' }).exactOptional(),
  })
  .meta({ description: 'Username and password pair.' })

export type GoogleCloudIntegrationsV1alphaUsernameAndPassword = z.infer<
  typeof GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema
>

export const GoogleCloudIntegrationsV1alphaCredentialSchema = z
  .object({
    authToken: GoogleCloudIntegrationsV1alphaAuthTokenSchema.meta({
      description: 'Auth token credential',
    }).exactOptional(),
    credentialType: z
      .enum([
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
      ])
      .meta({ description: 'Credential type associated with auth config.' })
      .exactOptional(),
    jwt: GoogleCloudIntegrationsV1alphaJwtSchema.meta({
      description: 'JWT credential',
    }).exactOptional(),
    oauth2AuthorizationCode: GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema.meta({
      description:
        'The api_key and oauth2_implicit are not covered in v1 and will be picked up once v1 is implemented. ApiKey api_key = 3; OAuth2 authorization code credential',
    }).exactOptional(),
    oauth2ClientCredentials: GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema.meta({
      description: 'OAuth2Implicit oauth2_implicit = 5; OAuth2 client credentials',
    }).exactOptional(),
    oauth2ResourceOwnerCredentials:
      GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema.meta({
        description: 'OAuth2 resource owner credentials',
      }).exactOptional(),
    oidcToken: GoogleCloudIntegrationsV1alphaOidcTokenSchema.meta({
      description: 'Google OIDC ID Token',
    }).exactOptional(),
    serviceAccountCredentials: GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema.meta({
      description: 'Service account credential',
    }).exactOptional(),
    usernameAndPassword: GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema.meta({
      description: 'Username and password credential',
    }).exactOptional(),
  })
  .meta({ description: 'Defines parameters for a single, canonical credential.' })

export type GoogleCloudIntegrationsV1alphaCredential = z.infer<
  typeof GoogleCloudIntegrationsV1alphaCredentialSchema
>

export const GoogleCloudIntegrationsV1alphaAuthConfigSchema = z
  .object({
    certificateId: z
      .string()
      .meta({ description: 'Certificate id for client certificate' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the auth config is created.',
        readOnly: true,
      })
      .exactOptional(),
    creatorEmail: z
      .string()
      .meta({
        description:
          "The creator's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      })
      .exactOptional(),
    credentialType: z
      .enum([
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
      ])
      .meta({ description: 'Credential type of the encrypted credential.' })
      .exactOptional(),
    decryptedCredential: GoogleCloudIntegrationsV1alphaCredentialSchema.meta({
      description: 'Raw auth credentials.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the auth config.' })
      .exactOptional(),
    displayName: z.string().meta({ description: 'The name of the auth config.' }).exactOptional(),
    encryptedCredential: z
      .string()
      .meta({
        description:
          'Auth credential encrypted by Cloud KMS. Can be decrypted as Credential with proper KMS key.',
      })
      .exactOptional(),
    expiryNotificationDuration: z
      .array(z.string())
      .meta({
        description:
          'User can define the time to receive notification after which the auth config becomes invalid. Support up to 30 days. Support granularity in hours.',
      })
      .exactOptional(),
    lastModifierEmail: z
      .string()
      .meta({
        description:
          "The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the SFDC instance projects/{project}/locations/{location}/authConfigs/{authConfig}.',
      })
      .exactOptional(),
    overrideValidTime: z
      .string()
      .meta({
        description:
          'User provided expiry time to override. For the example of Salesforce, username/password credentials can be valid for 6 months depending on the instance settings.',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'The reason / details of the current status.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'VALID',
        'INVALID',
        'SOFT_DELETED',
        'EXPIRED',
        'UNAUTHORIZED',
        'UNSUPPORTED',
      ])
      .meta({ description: 'The status of the auth config.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the auth config is modified.',
        readOnly: true,
      })
      .exactOptional(),
    validTime: z
      .string()
      .meta({
        description:
          "The time until the auth config is valid. Empty or max value is considered the auth config won't expire.",
      })
      .exactOptional(),
    visibility: z
      .enum(['AUTH_CONFIG_VISIBILITY_UNSPECIFIED', 'PRIVATE', 'CLIENT_VISIBLE'])
      .meta({ description: 'The visibility of the auth config.' })
      .exactOptional(),
  })
  .meta({ description: 'The AuthConfig resource use to hold channels and connection config data.' })

export type GoogleCloudIntegrationsV1alphaAuthConfig = z.infer<
  typeof GoogleCloudIntegrationsV1alphaAuthConfigSchema
>

export const GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema = z
  .object({})
  .meta({ description: 'Request for cancelling an execution.' })

export type GoogleCloudIntegrationsV1alphaCancelExecutionRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema = z
  .object({
    isCanceled: z
      .boolean()
      .meta({ description: 'True if cancellation performed successfully' })
      .exactOptional(),
  })
  .meta({ description: 'Response for cancelling an execution.' })

export type GoogleCloudIntegrationsV1alphaCancelExecutionResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaClientCertificateSchema = z
  .object({
    encryptedPrivateKey: z
      .string()
      .meta({
        description:
          'The ssl certificate encoded in PEM format. This string must include the begin header and end footer lines. For example, -----BEGIN CERTIFICATE----- MIICTTCCAbagAwIBAgIJAPT0tSKNxan/MA0GCSqGSIb3DQEBCwUAMCoxFzAVBgNV BAoTDkdvb2dsZSBURVNUSU5HMQ8wDQYDVQQDEwZ0ZXN0Q0EwHhcNMTUwMTAxMDAw MDAwWhcNMjUwMTAxMDAwMDAwWjAuMRcwFQYDVQQKEw5Hb29nbGUgVEVTVElORzET MBEGA1UEAwwKam9lQGJhbmFuYTCBnzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEA vDYFgMgxi5W488d9J7UpCInl0NXmZQpJDEHE4hvkaRlH7pnC71H0DLt0/3zATRP1 JzY2+eqBmbGl4/sgZKYv8UrLnNyQNUTsNx1iZAfPUflf5FwgVsai8BM0pUciq1NB xD429VFcrGZNucvFLh72RuRFIKH8WUpiK/iZNFkWhZ0CAwEAAaN3MHUwDgYDVR0P AQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMB Af8EAjAAMBkGA1UdDgQSBBCVgnFBCWgL/iwCqnGrhTPQMBsGA1UdIwQUMBKAEKey Um2o4k2WiEVA0ldQvNYwDQYJKoZIhvcNAQELBQADgYEAYK986R4E3L1v+Q6esBtW JrUwA9UmJRSQr0N5w3o9XzarU37/bkjOP0Fw0k/A6Vv1n3vlciYfBFaBIam1qRHr 5dMsYf4CZS6w50r7hyzqyrwDoyNxkLnd2PdcHT/sym1QmflsjEs7pejtnohO6N2H wQW6M0H7Zt8claGRla4fKkg= -----END CERTIFICATE-----',
      })
      .exactOptional(),
    passphrase: z
      .string()
      .meta({
        description:
          "'passphrase' should be left unset if private key is not encrypted. Note that 'passphrase' is not the password for web server, but an extra layer of security to protected private key.",
      })
      .exactOptional(),
    sslCertificate: z
      .string()
      .meta({
        description:
          'The ssl certificate encoded in PEM format. This string must include the begin header and end footer lines. For example, -----BEGIN CERTIFICATE----- MIICTTCCAbagAwIBAgIJAPT0tSKNxan/MA0GCSqGSIb3DQEBCwUAMCoxFzAVBgNV BAoTDkdvb2dsZSBURVNUSU5HMQ8wDQYDVQQDEwZ0ZXN0Q0EwHhcNMTUwMTAxMDAw MDAwWhcNMjUwMTAxMDAwMDAwWjAuMRcwFQYDVQQKEw5Hb29nbGUgVEVTVElORzET MBEGA1UEAwwKam9lQGJhbmFuYTCBnzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEA vDYFgMgxi5W488d9J7UpCInl0NXmZQpJDEHE4hvkaRlH7pnC71H0DLt0/3zATRP1 JzY2+eqBmbGl4/sgZKYv8UrLnNyQNUTsNx1iZAfPUflf5FwgVsai8BM0pUciq1NB xD429VFcrGZNucvFLh72RuRFIKH8WUpiK/iZNFkWhZ0CAwEAAaN3MHUwDgYDVR0P AQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMB Af8EAjAAMBkGA1UdDgQSBBCVgnFBCWgL/iwCqnGrhTPQMBsGA1UdIwQUMBKAEKey Um2o4k2WiEVA0ldQvNYwDQYJKoZIhvcNAQELBQADgYEAYK986R4E3L1v+Q6esBtW JrUwA9UmJRSQr0N5w3o9XzarU37/bkjOP0Fw0k/A6Vv1n3vlciYfBFaBIam1qRHr 5dMsYf4CZS6w50r7hyzqyrwDoyNxkLnd2PdcHT/sym1QmflsjEs7pejtnohO6N2H wQW6M0H7Zt8claGRla4fKkg= -----END CERTIFICATE-----',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains client certificate information' })

export type GoogleCloudIntegrationsV1alphaClientCertificate = z.infer<
  typeof GoogleCloudIntegrationsV1alphaClientCertificateSchema
>

export const GoogleCloudIntegrationsV1alphaCertificateSchema = z
  .object({
    certificateStatus: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'EXPIRED'])
      .meta({ description: 'Status of the certificate' })
      .exactOptional(),
    credentialId: z
      .string()
      .meta({
        description:
          'Immutable. Credential id that will be used to register with trawler INTERNAL_ONLY',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Description of the certificate' }).exactOptional(),
    displayName: z.string().meta({ description: 'Name of the certificate' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Auto generated primary key', readOnly: true })
      .exactOptional(),
    rawCertificate: GoogleCloudIntegrationsV1alphaClientCertificateSchema.meta({
      description: 'Input only. Raw client certificate which would be registered with trawler',
    }).exactOptional(),
    requestorId: z
      .string()
      .meta({
        description: 'Immutable. Requestor ID to be used to register certificate with trawler',
      })
      .exactOptional(),
    validEndTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp after which certificate will expire',
        readOnly: true,
      })
      .exactOptional(),
    validStartTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp after which certificate will be valid',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The certificate definition' })

export type GoogleCloudIntegrationsV1alphaCertificate = z.infer<
  typeof GoogleCloudIntegrationsV1alphaCertificateSchema
>

export const GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'Required. A Cloud KMS key is a named object containing one or more key versions, along with metadata for the key. A key exists on exactly one key ring tied to a specific location.',
      })
      .exactOptional(),
    keyVersion: z
      .string()
      .meta({
        description:
          "Optional. Each version of a key contains key material used for encryption or signing. A key's version is represented by an integer, starting at 1. To decrypt data or verify a signature, you must use the same key version that was used to encrypt or sign the data.",
      })
      .exactOptional(),
    kmsLocation: z
      .string()
      .meta({ description: 'Required. Location name of the key ring, e.g. "us-west1".' })
      .exactOptional(),
    kmsProjectId: z
      .string()
      .meta({
        description:
          "Optional. The gcp project id of the project where the kms key stored. If empty, the kms key is stored at the same project as customer's project and ecrypted with CMEK, otherwise, the kms key is stored in the tenant project and encrypted with GMEK",
      })
      .exactOptional(),
    kmsRing: z
      .string()
      .meta({
        description:
          "Required. A key ring organizes keys in a specific Google Cloud location and allows you to manage access control on groups of keys. A key ring's name does not need to be unique across a Google Cloud project, but must be unique within a given location.",
      })
      .exactOptional(),
  })
  .meta({ description: "Configuration information for Client's Cloud KMS information" })

export type GoogleCloudIntegrationsV1alphaCloudKmsConfig = z.infer<
  typeof GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema
>

export const GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema = z
  .object({
    bucket: z.string().meta({ description: 'Cloud bucket name for the project.' }).exactOptional(),
    enableCloudLogging: z
      .boolean()
      .meta({
        description: 'This field determines whether the logs should be sent to cloud logging api',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config info for Cloud Logging' })

export type GoogleCloudIntegrationsV1alphaCloudLoggingConfig = z.infer<
  typeof GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema
>

export const GoogleCloudIntegrationsV1alphaClientConfigSchema = z
  .object({
    billingType: z
      .enum([
        'BILLING_TYPE_UNSPECIFIED',
        'BILLING_TYPE_APIGEE_TRIALS',
        'BILLING_TYPE_APIGEE_SUBSCRIPTION',
        'BILLING_TYPE_PAYG',
      ])
      .meta({ description: 'Indicates the billing type of the client' })
      .exactOptional(),
    clientState: z
      .enum(['CLIENT_STATE_UNSPECIFIED', 'CLIENT_STATE_ACTIVE', 'CLIENT_STATE_DISABLED'])
      .meta({ description: 'Indicates the activity state the client' })
      .exactOptional(),
    cloudKmsConfig: GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.meta({
      description: 'Cloud KMS config for Auth Module to encrypt/decrypt credentials.',
    }).exactOptional(),
    cloudLoggingConfig: GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema.meta({
      description: 'Determines the cloud logging configuration for the project',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The timestamp when the client was first created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of what the client is used for' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Globally unique ID (project_id + region)' })
      .exactOptional(),
    p4ServiceAccount: z
      .string()
      .meta({ description: 'The P4SA account associated with this client' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'The GCP project id of the client associated with' })
      .exactOptional(),
    region: z.string().meta({ description: 'The region the client is linked to.' }).exactOptional(),
  })
  .meta({ description: 'The configuration information for the Client' })

export type GoogleCloudIntegrationsV1alphaClientConfig = z.infer<
  typeof GoogleCloudIntegrationsV1alphaClientConfigSchema
>

export const GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema = z
  .object({
    cronTab: z
      .string()
      .meta({ description: 'Required. The cron tab of cloud scheduler trigger.' })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({
        description:
          'Optional. When the job was deleted from Pantheon UI, error_message will be populated when Get/List integrations',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description: 'Required. The location where associated cloud scheduler job will be created',
      })
      .exactOptional(),
    serviceAccountEmail: z
      .string()
      .meta({
        description:
          'Required. Service account used by Cloud Scheduler to trigger the integration at scheduled time',
      })
      .exactOptional(),
  })
  .meta({ description: 'Cloud Scheduler Trigger configuration' })

export type GoogleCloudIntegrationsV1alphaCloudSchedulerConfig = z.infer<
  typeof GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema
>

export const GoogleCloudIntegrationsV1alphaConnectionSchemaMetadataSchema = z
  .object({
    actions: z.array(z.string()).meta({ description: 'List of actions.' }).exactOptional(),
    entities: z.array(z.string()).meta({ description: 'List of entity names.' }).exactOptional(),
  })
  .meta({ description: 'Metadata of runtime connection schema.' })

export type GoogleCloudIntegrationsV1alphaConnectionSchemaMetadata = z.infer<
  typeof GoogleCloudIntegrationsV1alphaConnectionSchemaMetadataSchema
>

export const GoogleCloudIntegrationsV1alphaCoordinateSchema = z
  .object({
    x: z.int32().meta({ description: 'Required. X axis of the coordinate' }).exactOptional(),
    y: z.int32().meta({ description: 'Required. Y axis of the coordinate' }).exactOptional(),
  })
  .meta({ description: 'Configuration detail of coordinate, it used for UI' })

export type GoogleCloudIntegrationsV1alphaCoordinate = z.infer<
  typeof GoogleCloudIntegrationsV1alphaCoordinateSchema
>

export const GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema = z
  .object({
    appsScriptProject: z
      .string()
      .meta({ description: 'The name of the Apps Script project to be created.' })
      .exactOptional(),
    authConfigId: z
      .string()
      .meta({
        description:
          'The auth config id necessary to fetch the necessary credentials to create the project for external clients',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for CreateAppsScriptProject rpc call.' })

export type GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema
>

export const GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema = z
  .object({
    projectId: z
      .string()
      .meta({ description: 'The created AppsScriptProject ID.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for CreateAppsScriptProject rpc call.' })

export type GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema
>

export const GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema = z
  .object({
    functionName: z
      .string()
      .meta({ description: 'The function name of CF to be created' })
      .exactOptional(),
    functionRegion: z
      .string()
      .meta({ description: 'The function region of CF to be created' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description: 'Indicates the id of the GCP project that the function will be created in.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for Creating Cloud Function rpc call.' })

export type GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema = z
  .object({
    triggerUrl: z
      .string()
      .meta({ description: 'The trigger url that will be returned' })
      .exactOptional(),
  })
  .meta({ description: 'Response for Creating Cloud Function rpc call.' })

export type GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema = z
  .object({})
  .meta({ description: 'Request for the Deprovision rpc' })

export type GoogleCloudIntegrationsV1alphaDeprovisionClientRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema
>

export const GoogleCloudIntegrationsV1alphaDownloadExecutionResponseSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of downloaded execution.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for downloading an execution.' })

export type GoogleCloudIntegrationsV1alphaDownloadExecutionResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaDownloadExecutionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'String representation of the integration version.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for DownloadIntegrationVersion.' })

export type GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema = z
  .object({
    regions: z
      .array(z.string())
      .meta({ description: 'All regions where Connector Platform is provisioned.' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing all provisioned regions for Connector Platform.' })

export type GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaNextTaskSchema = z
  .object({
    condition: z
      .string()
      .meta({
        description: 'Standard filter expression for this task to become an eligible next task.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'User-provided description intended to give additional business context about the task.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'User-provided label that is attached to this edge in the UI.' })
      .exactOptional(),
    taskConfigId: z.string().meta({ description: 'ID of the next task.' }).exactOptional(),
    taskId: z.string().meta({ description: 'Task number of the next task.' }).exactOptional(),
  })
  .meta({
    description:
      'The task that is next in line to be executed, if the condition specified evaluated to true.',
  })

export type GoogleCloudIntegrationsV1alphaNextTask = z.infer<
  typeof GoogleCloudIntegrationsV1alphaNextTaskSchema
>

export const GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. User-provided description intended to give more business context about the error catcher config.',
      })
      .exactOptional(),
    errorCatcherId: z
      .string()
      .meta({
        description:
          'Required. An error catcher id is string representation for the error catcher config. Within a workflow, error_catcher_id uniquely identifies an error catcher config among all error catcher configs for the workflow',
      })
      .exactOptional(),
    errorCatcherNumber: z
      .string()
      .meta({
        description:
          'Required. A number to uniquely identify each error catcher config within the workflow on UI.',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'Optional. The user created label for a particular error catcher. Optional.',
      })
      .exactOptional(),
    position: GoogleCloudIntegrationsV1alphaCoordinateSchema.meta({
      description:
        'Optional. Informs the front-end application where to draw this error catcher config on the UI.',
    }).exactOptional(),
    startErrorTasks: z
      .array(GoogleCloudIntegrationsV1alphaNextTaskSchema)
      .meta({
        description:
          'Required. The set of start tasks that are to be executed for the error catch flow',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration detail of a error catch task' })

export type GoogleCloudIntegrationsV1alphaErrorCatcherConfig = z.infer<
  typeof GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema
>

export const GoogleCloudIntegrationsV1alphaEventParameterSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
      })
      .exactOptional(),
    value: GoogleCloudIntegrationsV1alphaValueTypeSchema.meta({
      description:
        'Values for the defined keys. Each value can either be string, int, double or any proto message.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus.',
  })

export type GoogleCloudIntegrationsV1alphaEventParameter = z.infer<
  typeof GoogleCloudIntegrationsV1alphaEventParameterSchema
>

export const GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema = z
  .object({
    doNotPropagateError: z
      .boolean()
      .meta({
        description:
          'Optional. Flag to determine how to should propagate errors. If this flag is set to be true, it will not throw an exception. Instead, it will return a {@link ExecuteIntegrationsResponse} with an execution id and error messages as PostWithTriggerIdExecutionException in {@link EventParameters}. The flag is set to be false by default.',
      })
      .exactOptional(),
    executionId: z
      .string()
      .meta({ description: 'Optional. The id of the ON_HOLD execution to be resumed.' })
      .exactOptional(),
    inputParameters: z
      .record(z.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema)
      .meta({ description: 'Optional. Input parameters used by integration execution.' })
      .exactOptional(),
    parameterEntries: z
      .array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
      .meta({
        description:
          'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      })
      .exactOptional(),
    parameters: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.meta({
      description: 'Optional. Passed in as parameters to each integration execution. Redacted',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
      })
      .exactOptional(),
    triggerId: z
      .string()
      .meta({
        description:
          'Required. Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id). The trigger_id is in the format of `api_trigger/TRIGGER_NAME`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for executing an integration.' })

export type GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema
>

export const GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema = z
  .object({
    eventParameters: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.meta({
      description: 'Details for the integration that were executed.',
    }).exactOptional(),
    executionFailed: z
      .boolean()
      .meta({ description: 'Is true if any execution in the integration failed. False otherwise.' })
      .exactOptional(),
    executionId: z
      .string()
      .meta({ description: 'The id of the execution corresponding to this run of integration.' })
      .exactOptional(),
    outputParameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'OUTPUT parameters in format of Map. Where Key is the name of the parameter. Note: Name of the system generated parameters are wrapped by backtick(`) to distinguish them from the user defined parameters.',
      })
      .exactOptional(),
    parameterEntries: z
      .array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
      .meta({
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for executing an integration.' })

export type GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema = z
  .object({
    executionAttempt: z
      .int32()
      .meta({ description: 'the execution attempt number this snapshot belongs to.' })
      .exactOptional(),
    task: z
      .string()
      .meta({ description: 'the task name associated with this snapshot.' })
      .exactOptional(),
    taskAttempt: z
      .int32()
      .meta({ description: 'the task attempt number this snapshot belongs to.' })
      .exactOptional(),
    taskLabel: z
      .string()
      .meta({ description: 'the task label associated with this snapshot. Could be empty.' })
      .exactOptional(),
    taskNumber: z
      .string()
      .meta({ description: 'The task number associated with this snapshot.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of the execution snapshot.' })

export type GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadata = z.infer<
  typeof GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema
>

export const GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema = z
  .object({
    taskAttemptStats: z
      .array(GoogleCloudIntegrationsV1alphaAttemptStatsSchema)
      .meta({ description: 'Status for the current task execution attempt.' })
      .exactOptional(),
    taskExecutionState: z
      .enum([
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
      ])
      .meta({ description: 'The execution state of this task.' })
      .exactOptional(),
    taskNumber: z
      .string()
      .meta({ description: 'Pointer to the task config it used for execution.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains the details of the execution of this task.' })

export type GoogleCloudIntegrationsV1alphaTaskExecutionDetails = z.infer<
  typeof GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema = z
  .object({
    checkpointTaskNumber: z
      .string()
      .meta({
        description: 'Indicates "after which checkpoint task\'s execution" this snapshot is taken.',
      })
      .exactOptional(),
    executionSnapshotMetadata:
      GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema.meta({
        description: 'Metadata of the execution snapshot.',
      }).exactOptional(),
    params: z
      .record(z.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema)
      .meta({ description: 'Parameters used during the execution.' })
      .exactOptional(),
    taskExecutionDetails: z
      .array(GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema)
      .meta({ description: 'All of the task execution details at the given point of time.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains the snapshot of the execution for a given checkpoint.' })

export type GoogleCloudIntegrationsV1alphaExecutionSnapshot = z.infer<
  typeof GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionDetailsSchema = z
  .object({
    attemptStats: z
      .array(GoogleCloudIntegrationsV1alphaAttemptStatsSchema)
      .meta({ description: 'List of Start and end time of the execution attempts.' })
      .exactOptional(),
    executionSnapshots: z
      .array(GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema)
      .meta({ description: 'List of snapshots taken during the execution.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'PROCESSING',
        'SUCCEEDED',
        'FAILED',
        'CANCELLED',
        'RETRY_ON_HOLD',
        'SUSPENDED',
      ])
      .meta({ description: 'Status of the execution.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the details of the execution info: this includes the tasks execution details plus the event execution statistics.',
  })

export type GoogleCloudIntegrationsV1alphaExecutionDetails = z.infer<
  typeof GoogleCloudIntegrationsV1alphaExecutionDetailsSchema
>

type GoogleCloudIntegrationsV1alphaExecutionType = {
  createTime?: string
  directSubExecutions?: GoogleCloudIntegrationsV1alphaExecutionType[]
  eventExecutionDetails?: z.infer<typeof EnterpriseCrmEventbusProtoEventExecutionDetailsSchema>
  executionDetails?: z.infer<typeof GoogleCloudIntegrationsV1alphaExecutionDetailsSchema>
  executionMethod?: 'EXECUTION_METHOD_UNSPECIFIED' | 'POST' | 'POST_TO_QUEUE' | 'SCHEDULE'
  name?: string
  requestParameters?: {
    [key: string]: z.infer<typeof GoogleCloudIntegrationsV1alphaValueTypeSchema>
  }
  requestParams?: z.infer<typeof EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema>[]
  responseParameters?: {
    [key: string]: z.infer<typeof GoogleCloudIntegrationsV1alphaValueTypeSchema>
  }
  responseParams?: z.infer<typeof EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema>[]
  triggerId?: string
  updateTime?: string
}

export const GoogleCloudIntegrationsV1alphaExecutionSchema: z.ZodType<GoogleCloudIntegrationsV1alphaExecutionType> =
  z
    .object({
      createTime: z
        .string()
        .meta({ description: 'Output only. Created time of the execution.', readOnly: true })
        .exactOptional(),
      directSubExecutions: z
        .array(z.lazy(() => GoogleCloudIntegrationsV1alphaExecutionSchema))
        .meta({ description: 'Direct sub executions of the following Execution.' })
        .exactOptional(),
      eventExecutionDetails: EnterpriseCrmEventbusProtoEventExecutionDetailsSchema.meta({
        description: 'The execution info about this event.',
      }).exactOptional(),
      executionDetails: GoogleCloudIntegrationsV1alphaExecutionDetailsSchema.meta({
        description: 'Detailed info of this execution.',
      }).exactOptional(),
      executionMethod: z
        .enum(['EXECUTION_METHOD_UNSPECIFIED', 'POST', 'POST_TO_QUEUE', 'SCHEDULE'])
        .meta({ description: 'The ways user posts this event.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Auto-generated primary key.' }).exactOptional(),
      requestParameters: z
        .record(z.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema)
        .meta({ description: 'Event parameters come in as part of the request.' })
        .exactOptional(),
      requestParams: z
        .array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
        .meta({ description: 'Event parameters come in as part of the request.' })
        .exactOptional(),
      responseParameters: z
        .record(z.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema)
        .meta({ description: 'Event parameters returned as part of the response.' })
        .exactOptional(),
      responseParams: z
        .array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
        .meta({ description: 'Event parameters come out as part of the response.' })
        .exactOptional(),
      triggerId: z
        .string()
        .meta({
          description:
            'The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
        })
        .exactOptional(),
      updateTime: z
        .string()
        .meta({ description: 'Output only. Last modified time of the execution.', readOnly: true })
        .exactOptional(),
    })
    .meta({
      description:
        'The Execution resource contains detailed information of an individual integration execution.',
    })

export type GoogleCloudIntegrationsV1alphaExecution = z.infer<
  typeof GoogleCloudIntegrationsV1alphaExecutionSchema
>

export const GoogleCloudIntegrationsV1alphaFailurePolicySchema = z
  .object({
    intervalTime: z
      .string()
      .meta({
        description:
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_INTEGRATION_WITH_BACKOFF. Defines the initial interval in seconds for backoff.',
      })
      .exactOptional(),
    maxRetries: z
      .int32()
      .meta({
        description:
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_INTEGRATION_WITH_BACKOFF. Defines the number of times the task will be retried if failed.',
      })
      .exactOptional(),
    retryStrategy: z
      .enum([
        'RETRY_STRATEGY_UNSPECIFIED',
        'IGNORE',
        'NONE',
        'FATAL',
        'FIXED_INTERVAL',
        'LINEAR_BACKOFF',
        'EXPONENTIAL_BACKOFF',
        'RESTART_INTEGRATION_WITH_BACKOFF',
      ])
      .meta({ description: 'Defines what happens to the task upon failure.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Policy that defines the task retry logic and failure type. If no FailurePolicy is defined for a task, all its dependent tasks will not be executed (i.e, a `retry_strategy` of NONE will be applied).',
  })

export type GoogleCloudIntegrationsV1alphaFailurePolicy = z.infer<
  typeof GoogleCloudIntegrationsV1alphaFailurePolicySchema
>

export const GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'The message that notifies the user if the request succeeded or not.' })
      .exactOptional(),
  })
  .meta({ description: 'Returns success or error message' })

export type GoogleCloudIntegrationsV1alphaGenerateTokenResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema
>

export const GoogleCloudIntegrationsV1alphaProjectPropertiesSchema = z
  .object({
    ipEnablementState: z
      .enum([
        'IP_ENABLEMENT_STATE_UNSPECIFIED',
        'IP_ENABLEMENT_STATE_STANDALONE',
        'IP_ENABLEMENT_STATE_APIGEE',
        'IP_ENABLEMENT_STATE_APIGEE_ENTITLED',
      ])
      .meta({ description: 'An enum value of what the enablement state is for the given project' })
      .exactOptional(),
    provisionedRegions: z
      .array(z.string())
      .meta({ description: 'A list of provisioned regions on the current project' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata information for the given project' })

export type GoogleCloudIntegrationsV1alphaProjectProperties = z.infer<
  typeof GoogleCloudIntegrationsV1alphaProjectPropertiesSchema
>

export const GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema = z
  .object({
    properties: GoogleCloudIntegrationsV1alphaProjectPropertiesSchema.meta({
      description: 'Required. Required: The client configuration that was requested',
    }).exactOptional(),
  })
  .meta({ description: 'Response for the GetClientMetadata rpc' })

export type GoogleCloudIntegrationsV1alphaGetClientMetadataResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema
>

export const GoogleCloudIntegrationsV1alphaGetClientResponseSchema = z
  .object({
    client: GoogleCloudIntegrationsV1alphaClientConfigSchema.meta({
      description: 'Required. Required: The client configuration that was requested',
    }).exactOptional(),
  })
  .meta({ description: 'Response for the GetClient rpc' })

export type GoogleCloudIntegrationsV1alphaGetClientResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaGetClientResponseSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'Required. If any integration version is published.' })
      .exactOptional(),
    description: z.string().meta({ description: 'Optional.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. The resource name of the integration.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Auto-generated.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The integration definition.' })

export type GoogleCloudIntegrationsV1alphaIntegration = z.infer<
  typeof GoogleCloudIntegrationsV1alphaIntegrationSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema = z
  .object({
    absolute: z.string().meta({ description: 'Absolute value threshold.' }).exactOptional(),
    percentage: z.int32().meta({ description: 'Percentage threshold.' }).exactOptional(),
  })
  .meta({
    description:
      'The threshold value of the metric, above or below which the alert should be triggered. See EventAlertConfig or TaskAlertConfig for the different alert metric types in each case. For the *RATE metrics, one or both of these fields may be set. Zero is the default value and can be left at that. For *PERCENTILE_DURATION metrics, one or both of these fields may be set, and also, the duration threshold value should be specified in the threshold_duration_ms member below. For *AVERAGE_DURATION metrics, these fields should not be set at all. A different member, threshold_duration_ms, must be set in the EventAlertConfig or the TaskAlertConfig.',
  })

export type GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValue = z.infer<
  typeof GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema = z
  .object({
    aggregationPeriod: z
      .string()
      .meta({
        description:
          'The period over which the metric value should be aggregated and evaluated. Format is , where integer should be a positive integer and unit should be one of (s,m,h,d,w) meaning (second, minute, hour, day, week). For an EXPECTED_MIN threshold, this aggregation_period must be lesser than 24 hours.',
      })
      .exactOptional(),
    alertThreshold: z
      .int32()
      .meta({
        description:
          'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
      })
      .exactOptional(),
    disableAlert: z
      .boolean()
      .meta({
        description:
          'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this integration alert.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Name of the alert. This will be displayed in the alert subject. If set, this name should be unique within the scope of the integration.',
      })
      .exactOptional(),
    durationThreshold: z
      .string()
      .meta({
        description:
          'Should be specified only for *AVERAGE_DURATION and *PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
      })
      .exactOptional(),
    metricType: z
      .enum([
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
      ])
      .meta({ description: 'The type of metric.' })
      .exactOptional(),
    onlyFinalAttempt: z
      .boolean()
      .meta({
        description:
          'For either events or tasks, depending on the type of alert, count only final attempts, not retries.',
      })
      .exactOptional(),
    thresholdType: z
      .enum(['THRESHOLD_TYPE_UNSPECIFIED', 'EXPECTED_MIN', 'EXPECTED_MAX'])
      .meta({
        description:
          'The threshold type, whether lower(expected_min) or upper(expected_max), for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
      })
      .exactOptional(),
    thresholdValue: GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema.meta({
      description: 'The metric value, above or below which the alert should be triggered.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Message to be used to configure custom alerting in the {@code EventConfig} protos for an event.',
  })

export type GoogleCloudIntegrationsV1alphaIntegrationAlertConfig = z.infer<
  typeof GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationParameterSchema = z
  .object({
    dataType: z
      .enum([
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
      ])
      .meta({ description: 'Type of the parameter.' })
      .exactOptional(),
    defaultValue: GoogleCloudIntegrationsV1alphaValueTypeSchema.meta({
      description:
        'Default values for the defined keys. Each value can either be string, int, double or any proto message or a serialized object.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The name (without prefix) to be displayed in the UI for this parameter. E.g. if the key is "foo.bar.myName", then the name would be "myName".',
      })
      .exactOptional(),
    inputOutputType: z
      .enum(['IN_OUT_TYPE_UNSPECIFIED', 'IN', 'OUT', 'IN_OUT'])
      .meta({ description: 'Specifies the input/output type for the parameter.' })
      .exactOptional(),
    isTransient: z
      .boolean()
      .meta({ description: 'Whether this parameter is a transient parameter.' })
      .exactOptional(),
    jsonSchema: z
      .string()
      .meta({
        description:
          'This schema will be used to validate runtime JSON-typed values of this parameter.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
      })
      .exactOptional(),
    producer: z
      .string()
      .meta({
        description:
          'The identifier of the node (TaskConfig/TriggerConfig) this parameter was produced by, if it is a transient param or a copy of an input param.',
      })
      .exactOptional(),
    searchable: z
      .boolean()
      .meta({ description: 'Searchable in the execution log or not.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Integration Parameter is defined in the integration config and are used to provide information about data types of the expected parameters and provide any default values if needed. They can also be used to add custom attributes. These are static in nature and should not be used for dynamic event definition.',
  })

export type GoogleCloudIntegrationsV1alphaIntegrationParameter = z.infer<
  typeof GoogleCloudIntegrationsV1alphaIntegrationParameterSchema
>

export const GoogleCloudIntegrationsV1alphaSuccessPolicySchema = z
  .object({
    finalState: z
      .enum(['FINAL_STATE_UNSPECIFIED', 'SUCCEEDED', 'SUSPENDED'])
      .meta({
        description:
          'State to which the execution snapshot status will be set if the task succeeds.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Policy that dictates the behavior for the task after it completes successfully.',
  })

export type GoogleCloudIntegrationsV1alphaSuccessPolicy = z.infer<
  typeof GoogleCloudIntegrationsV1alphaSuccessPolicySchema
>

export const GoogleCloudIntegrationsV1alphaTaskConfigSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. User-provided description intended to give additional business context about the task.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Optional. User-provided label that is attached to this TaskConfig in the UI.',
      })
      .exactOptional(),
    errorCatcherId: z
      .string()
      .meta({
        description:
          'Optional. Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
      })
      .exactOptional(),
    externalTaskType: z
      .enum(['EXTERNAL_TASK_TYPE_UNSPECIFIED', 'NORMAL_TASK', 'ERROR_TASK'])
      .meta({ description: 'Optional. External task type of the task' })
      .exactOptional(),
    failurePolicy: GoogleCloudIntegrationsV1alphaFailurePolicySchema.meta({
      description:
        'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for asynchronous calls to Eventbus alone (Post To Queue, Schedule etc.).',
    }).exactOptional(),
    jsonValidationOption: z
      .enum([
        'JSON_VALIDATION_OPTION_UNSPECIFIED',
        'SKIP',
        'PRE_EXECUTION',
        'POST_EXECUTION',
        'PRE_POST_EXECUTION',
      ])
      .meta({
        description:
          'Optional. If set, overrides the option configured in the Task implementation class.',
      })
      .exactOptional(),
    nextTasks: z
      .array(GoogleCloudIntegrationsV1alphaNextTaskSchema)
      .meta({
        description:
          'Optional. The set of tasks that are next in line to be executed as per the execution graph defined for the parent event, specified by `event_config_id`. Each of these next tasks are executed only if the condition associated with them evaluates to true.',
      })
      .exactOptional(),
    nextTasksExecutionPolicy: z
      .enum(['NEXT_TASKS_EXECUTION_POLICY_UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH'])
      .meta({
        description:
          'Optional. The policy dictating the execution of the next set of tasks for the current task.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), GoogleCloudIntegrationsV1alphaEventParameterSchema)
      .meta({ description: 'Optional. The customized parameters the user can pass to this task.' })
      .exactOptional(),
    position: GoogleCloudIntegrationsV1alphaCoordinateSchema.meta({
      description:
        'Optional. Informs the front-end application where to draw this error catcher config on the UI.',
    }).exactOptional(),
    successPolicy: GoogleCloudIntegrationsV1alphaSuccessPolicySchema.meta({
      description: 'Optional. Determines what action to take upon successful task completion.',
    }).exactOptional(),
    synchronousCallFailurePolicy: GoogleCloudIntegrationsV1alphaFailurePolicySchema.meta({
      description:
        'Optional. Determines the number of times the task will be retried on failure and with what retry strategy. This is applicable for synchronous calls to Eventbus alone (Post).',
    }).exactOptional(),
    task: z.string().meta({ description: 'Optional. The name for the task.' }).exactOptional(),
    taskExecutionStrategy: z
      .enum([
        'TASK_EXECUTION_STRATEGY_UNSPECIFIED',
        'WHEN_ALL_SUCCEED',
        'WHEN_ANY_SUCCEED',
        'WHEN_ALL_TASKS_AND_CONDITIONS_SUCCEED',
      ])
      .meta({ description: 'Optional. The policy dictating the execution strategy of this task.' })
      .exactOptional(),
    taskId: z
      .string()
      .meta({
        description:
          'Required. The identifier of this task within its parent event config, specified by the client. This should be unique among all the tasks belong to the same event config. We use this field as the identifier to find next tasks (via field `next_tasks.task_id`).',
      })
      .exactOptional(),
    taskTemplate: z
      .string()
      .meta({
        description: 'Optional. Used to define task-template name if task is of type task-template',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The task configuration details. This is not the implementation of Task. There might be multiple TaskConfigs for the same Task.',
  })

export type GoogleCloudIntegrationsV1alphaTaskConfig = z.infer<
  typeof GoogleCloudIntegrationsV1alphaTaskConfigSchema
>

export const GoogleCloudIntegrationsV1alphaTriggerConfigSchema = z
  .object({
    alertConfig: z
      .array(GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema)
      .meta({
        description:
          'Optional. An alert threshold configuration for the [trigger + client + integration] tuple. If these values are not specified in the trigger config, default values will be populated by the system. Note that there must be exactly one alert threshold configured per [client + trigger + integration] when published.',
      })
      .exactOptional(),
    cloudSchedulerConfig: GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema.meta({
      description: 'Optional. Cloud Scheduler Trigger related metadata',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional. User-provided description intended to give additional business context about the task.',
      })
      .exactOptional(),
    errorCatcherId: z
      .string()
      .meta({
        description:
          'Optional. Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'Optional. The user created label for a particular trigger.' })
      .exactOptional(),
    nextTasksExecutionPolicy: z
      .enum(['NEXT_TASKS_EXECUTION_POLICY_UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH'])
      .meta({ description: 'Optional. Dictates how next tasks will be executed.' })
      .exactOptional(),
    position: GoogleCloudIntegrationsV1alphaCoordinateSchema.meta({
      description:
        'Optional. Informs the front-end application where to draw this error catcher config on the UI.',
    }).exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Configurable properties of the trigger, not to be confused with integration parameters. E.g. "name" is a property for API triggers and "subscription" is a property for Pub/sub triggers.',
      })
      .exactOptional(),
    startTasks: z
      .array(GoogleCloudIntegrationsV1alphaNextTaskSchema)
      .meta({
        description:
          'Optional. Set of tasks numbers from where the integration execution is started by this trigger. If this is empty, then integration is executed with default start tasks. In the list of start tasks, none of two tasks can have direct ancestor-descendant relationships (i.e. in a same integration execution graph).',
      })
      .exactOptional(),
    triggerId: z
      .string()
      .meta({ description: 'Optional. The backend trigger ID.' })
      .exactOptional(),
    triggerNumber: z
      .string()
      .meta({
        description:
          'Required. A number to uniquely identify each trigger config within the integration on UI.',
      })
      .exactOptional(),
    triggerType: z
      .enum([
        'TRIGGER_TYPE_UNSPECIFIED',
        'CRON',
        'API',
        'SFDC_CHANNEL',
        'CLOUD_PUBSUB_EXTERNAL',
        'SFDC_CDC_CHANNEL',
        'CLOUD_SCHEDULER',
      ])
      .meta({ description: 'Optional. Type of trigger' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration detail of a trigger.' })

export type GoogleCloudIntegrationsV1alphaTriggerConfig = z.infer<
  typeof GoogleCloudIntegrationsV1alphaTriggerConfigSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationVersionSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Auto-generated.', readOnly: true })
      .exactOptional(),
    databasePersistencePolicy: z
      .enum(['DATABASE_PERSISTENCE_POLICY_UNSPECIFIED', 'DATABASE_PERSISTENCE_DISABLED'])
      .meta({
        description:
          'Optional. Flag to disable database persistence for execution data, including event execution info, execution export info, execution metadata index and execution param index.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. The integration description.' })
      .exactOptional(),
    errorCatcherConfigs: z
      .array(GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema)
      .meta({
        description: "Optional. Error Catch Task configuration for the integration. It's optional.",
      })
      .exactOptional(),
    integrationParameters: z
      .array(GoogleCloudIntegrationsV1alphaIntegrationParameterSchema)
      .meta({
        description:
          'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
      })
      .exactOptional(),
    integrationParametersInternal: EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema.meta(
      {
        description:
          'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
      },
    ).exactOptional(),
    lastModifierEmail: z
      .string()
      .meta({
        description:
          "Optional. The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      })
      .exactOptional(),
    lockHolder: z
      .string()
      .meta({
        description:
          "Optional. The edit lock holder's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Auto-generated primary key.', readOnly: true })
      .exactOptional(),
    origin: z
      .enum(['UNSPECIFIED', 'UI', 'PIPER_V2', 'PIPER_V3', 'APPLICATION_IP_PROVISIONING'])
      .meta({
        description: 'Optional. The origin that indicates where this integration is coming from.',
      })
      .exactOptional(),
    parentTemplateId: z
      .string()
      .meta({
        description:
          'Optional. The id of the template which was used to create this integration_version.',
      })
      .exactOptional(),
    runAsServiceAccount: z
      .string()
      .meta({
        description:
          'Optional. The run-as service account email, if set and auth config is not configured, that will be used to generate auth token to be used in Connector task, Rest caller task and Cloud function task.',
      })
      .exactOptional(),
    snapshotNumber: z
      .string()
      .meta({
        description:
          'Optional. An increasing sequence that is set when a new snapshot is created. The last created snapshot can be identified by [workflow_name, org_id latest(snapshot_number)]. However, last created snapshot need not be same as the HEAD. So users should always use "HEAD" tag to identify the head.',
      })
      .exactOptional(),
    state: z
      .enum(['INTEGRATION_STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'ARCHIVED', 'SNAPSHOT'])
      .meta({ description: 'Output only. User should not set it as an input.', readOnly: true })
      .exactOptional(),
    status: z
      .enum(['UNKNOWN', 'DRAFT', 'ACTIVE', 'ARCHIVED', 'SNAPSHOT'])
      .meta({
        description: 'Output only. Generated by eventbus. User should not set it as an input.',
        readOnly: true,
      })
      .exactOptional(),
    taskConfigs: z
      .array(GoogleCloudIntegrationsV1alphaTaskConfigSchema)
      .meta({
        description:
          "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
      })
      .exactOptional(),
    taskConfigsInternal: z
      .array(EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema)
      .meta({
        description:
          "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
      })
      .exactOptional(),
    teardown: EnterpriseCrmEventbusProtoTeardownSchema.meta({
      description:
        'Optional. Contains a graph of tasks that will be executed before putting the event in a terminal state (SUCCEEDED/FAILED/FATAL), regardless of success or failure, similar to "finally" in code.',
    }).exactOptional(),
    triggerConfigs: z
      .array(GoogleCloudIntegrationsV1alphaTriggerConfigSchema)
      .meta({ description: 'Optional. Trigger configurations.' })
      .exactOptional(),
    triggerConfigsInternal: z
      .array(EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema)
      .meta({ description: 'Optional. Trigger configurations.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Auto-generated.', readOnly: true })
      .exactOptional(),
    userLabel: z
      .string()
      .meta({
        description:
          'Optional. A user-defined label that annotates an integration version. Typically, this is only set when the integration version is created.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The integration version definition.' })

export type GoogleCloudIntegrationsV1alphaIntegrationVersion = z.infer<
  typeof GoogleCloudIntegrationsV1alphaIntegrationVersionSchema
>

export const GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema = z
  .object({
    suspensionResult: z
      .string()
      .meta({
        description:
          'User passed in suspension result and will be used to control workflow execution branching behavior by setting up corresponnding edge condition with suspension result. For example, if you want to lift the suspension, you can pass "Approved", or if you want to reject the suspension and terminate workfloe execution, you can pass "Rejected" and terminate the workflow execution with configuring the edge condition.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for lift Suspension' })

export type GoogleCloudIntegrationsV1alphaLiftSuspensionRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema = z
  .object({
    eventExecutionInfoId: z
      .string()
      .meta({ description: 'Execution Id that will be returned' })
      .exactOptional(),
  })
  .meta({ description: 'Response of lift Suspense' })

export type GoogleCloudIntegrationsV1alphaLiftSuspensionResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema = z
  .object({
    scriptId: z
      .string()
      .meta({ description: 'The id of the Apps Script project to be linked.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for LinkAppsScriptProject rpc call.' })

export type GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema
>

export const GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema = z
  .object({
    scriptId: z
      .string()
      .meta({ description: 'The id of the linked Apps Script project.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for LinkAppsScriptProject rpc call.' })

export type GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema = z
  .object({
    authConfigs: z
      .array(GoogleCloudIntegrationsV1alphaAuthConfigSchema)
      .meta({ description: 'The list of AuthConfigs retrieved.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The token used to retrieve the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to list AuthConfigs.' })

export type GoogleCloudIntegrationsV1alphaListAuthConfigsResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema = z
  .object({
    certificates: z
      .array(GoogleCloudIntegrationsV1alphaCertificateSchema)
      .meta({ description: 'The list of Certificates retrieved.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The token used to retrieve the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to list Certificates.' })

export type GoogleCloudIntegrationsV1alphaListCertificatesResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema = z
  .object({
    connections: z
      .array(GoogleCloudConnectorsV1ConnectionSchema)
      .meta({ description: 'Connections.' })
      .exactOptional(),
    nextPageToken: z.string().meta({ description: 'Next page token.' }).exactOptional(),
  })
  .meta({ description: 'Response containing Connections listed by region.' })

export type GoogleCloudIntegrationsV1alphaListConnectionsResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema = z
  .object({
    executionInfos: z
      .array(EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema)
      .meta({ description: 'Required. The detailed information of requested executions.' })
      .exactOptional(),
    executions: z
      .array(GoogleCloudIntegrationsV1alphaExecutionSchema)
      .meta({ description: 'The detailed information of requested executions' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The token used to retrieve the next page results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing the integration execution data.' })

export type GoogleCloudIntegrationsV1alphaListExecutionsResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema = z
  .object({
    integrationVersions: z
      .array(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema)
      .meta({ description: 'The integrations which match the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    noPermission: z
      .boolean()
      .meta({ description: 'Whether the user has no permission on the version or not.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListIntegrationVersions.' })

export type GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema = z
  .object({
    integrations: z
      .array(GoogleCloudIntegrationsV1alphaIntegrationSchema)
      .meta({ description: 'The integrations which match the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The next page token for the response.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListIntegrations.' })

export type GoogleCloudIntegrationsV1alphaListIntegrationsResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema = z
  .object({
    action: z.string().meta({ description: 'Name of the action.' }).exactOptional(),
    inputSchema: z
      .string()
      .meta({ description: 'Input parameter schema for the action.' })
      .exactOptional(),
    outputSchema: z
      .string()
      .meta({ description: 'Output parameter schema for the action.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of an action, including schemas for its inputs and outputs.' })

export type GoogleCloudIntegrationsV1alphaRuntimeActionSchema = z.infer<
  typeof GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema
>

export const GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema = z
  .object({
    nextPageToken: z.string().meta({ description: 'Next page token.' }).exactOptional(),
    runtimeActionSchemas: z
      .array(GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema)
      .meta({ description: 'Runtime action schemas.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing RuntimeActionSchemas for a specific Connection.' })

export type GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema
>

export const GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema = z
  .object({
    arrayFieldSchema: z
      .string()
      .meta({ description: 'The above schema, but for an array of the associated entity.' })
      .exactOptional(),
    entity: z.string().meta({ description: 'Name of the entity.' }).exactOptional(),
    fieldSchema: z.string().meta({ description: 'List of fields in the entity.' }).exactOptional(),
  })
  .meta({ description: 'Metadata of an entity, including a schema for its properties.' })

export type GoogleCloudIntegrationsV1alphaRuntimeEntitySchema = z.infer<
  typeof GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema
>

export const GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema = z
  .object({
    nextPageToken: z.string().meta({ description: 'Next page token.' }).exactOptional(),
    runtimeEntitySchemas: z
      .array(GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema)
      .meta({ description: 'Runtime entity schemas.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing RuntimeEntitySchemas for a specific Connection.' })

export type GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSfdcChannelSchema = z
  .object({
    channelTopic: z
      .string()
      .meta({ description: 'The Channel topic defined by salesforce once an channel is opened' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time when the channel is created', readOnly: true })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description: 'Output only. Time when the channel was deleted. Empty if not deleted.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description for this channel' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Client level unique name/alias to easily reference a channel.' })
      .exactOptional(),
    isActive: z
      .boolean()
      .meta({
        description:
          'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
      })
      .exactOptional(),
    lastReplayId: z
      .string()
      .meta({ description: 'Last sfdc messsage replay id for channel' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the SFDC channel projects/{project}/locations/{location}/sfdcInstances/{sfdc_instance}/sfdcChannels/{sfdc_channel}.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Time when the channel was last updated', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The SfdcChannel that points to a CDC or Platform Event Channel.' })

export type GoogleCloudIntegrationsV1alphaSfdcChannel = z.infer<
  typeof GoogleCloudIntegrationsV1alphaSfdcChannelSchema
>

export const GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The token used to retrieve the next page of results.' })
      .exactOptional(),
    sfdcChannels: z
      .array(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
      .meta({ description: 'The list of SfdcChannels retrieved.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to list SfdcChannels.' })

export type GoogleCloudIntegrationsV1alphaListSfdcChannelsResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSfdcInstanceSchema = z
  .object({
    authConfigId: z
      .array(z.string())
      .meta({ description: 'A list of AuthConfigs that can be tried to open the channel to SFDC' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time when the instance is created', readOnly: true })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description: 'Output only. Time when the instance was deleted. Empty if not deleted.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the sfdc instance.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'User selected unique name/alias to easily reference an instance.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the SFDC instance projects/{project}/locations/{location}/sfdcInstances/{sfdcInstance}.',
      })
      .exactOptional(),
    serviceAuthority: z
      .string()
      .meta({
        description:
          'URL used for API calls after authentication (the login authority is configured within the referenced AuthConfig).',
      })
      .exactOptional(),
    sfdcOrgId: z
      .string()
      .meta({ description: 'The SFDC Org Id. This is defined in salesforce.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Time when the instance was last updated', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description: 'The SfdcInstance resource use to hold channels and connection config data.',
  })

export type GoogleCloudIntegrationsV1alphaSfdcInstance = z.infer<
  typeof GoogleCloudIntegrationsV1alphaSfdcInstanceSchema
>

export const GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The token used to retrieve the next page of results.' })
      .exactOptional(),
    sfdcInstances: z
      .array(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema)
      .meta({ description: 'The list of SfdcInstances retrieved.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to list SfdcInstances.' })

export type GoogleCloudIntegrationsV1alphaListSfdcInstancesResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema = z
  .object({
    expireTime: z
      .string()
      .meta({
        description: 'Output only. Time after which the suspension expires, if no action taken.',
        readOnly: true,
      })
      .exactOptional(),
    liftWhenExpired: z
      .boolean()
      .meta({
        description:
          'Whether the suspension will be REJECTED or LIFTED upon expiration. REJECTED is the default behavior.',
      })
      .exactOptional(),
    remindTime: z
      .string()
      .meta({
        description:
          'Time after the previous suspension action reminder, if any, is sent using the selected notification option, for a suspension which is still PENDING_UNSPECIFIED.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Expiration configs for the approval request.' })

export type GoogleCloudIntegrationsV1alphaSuspensionApprovalExpiration = z.infer<
  typeof GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema = z
  .object({
    customMessage: z
      .string()
      .meta({ description: 'Information to provide for recipients.' })
      .exactOptional(),
    emailAddresses: z
      .array(z.string())
      .meta({ description: 'Email addresses to send approval request to.' })
      .exactOptional(),
    expiration: GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema.meta({
      description: 'Indicates the next steps when no external actions happen on the suspension.',
    }).exactOptional(),
  })
  .meta({ description: 'Configurations for approving the Suspension.' })

export type GoogleCloudIntegrationsV1alphaSuspensionApprovalConfig = z.infer<
  typeof GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionAuditSchema = z
  .object({
    resolveTime: z
      .string()
      .meta({ description: 'Time at which this suspension was resolved.' })
      .exactOptional(),
    resolver: z
      .string()
      .meta({ description: 'Email address of the person who resolved this suspension.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains when and by whom the suspension was resolved.' })

export type GoogleCloudIntegrationsV1alphaSuspensionAudit = z.infer<
  typeof GoogleCloudIntegrationsV1alphaSuspensionAuditSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionSchema = z
  .object({
    approvalConfig: GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema.meta({
      description: 'Controls the notifications and approval permissions for this suspension.',
    }).exactOptional(),
    audit: GoogleCloudIntegrationsV1alphaSuspensionAuditSchema.meta({
      description: 'Metadata pertaining to the resolution of this suspension.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Auto-generated.', readOnly: true })
      .exactOptional(),
    eventExecutionInfoId: z
      .string()
      .meta({ description: 'Required. ID of the associated execution.' })
      .exactOptional(),
    integration: z
      .string()
      .meta({ description: 'Required. The name of the originating integration.' })
      .exactOptional(),
    lastModifyTime: z
      .string()
      .meta({ description: 'Output only. Auto-generated.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Resource name for suspensions suspension/{suspension_id}' })
      .exactOptional(),
    state: z
      .enum(['RESOLUTION_STATE_UNSPECIFIED', 'PENDING', 'REJECTED', 'LIFTED'])
      .meta({
        description:
          'Required. State of this suspension, indicating what action a resolver has taken.',
      })
      .exactOptional(),
    suspensionConfig: EnterpriseCrmEventbusProtoSuspensionConfigSchema.meta({
      description: 'Controls the notifications and resolver permissions for this suspension.',
    }).exactOptional(),
    taskId: z
      .string()
      .meta({ description: 'Required. Task id of the associated SuspensionTask.' })
      .exactOptional(),
  })
  .meta({ description: 'A record representing a suspension.' })

export type GoogleCloudIntegrationsV1alphaSuspension = z.infer<
  typeof GoogleCloudIntegrationsV1alphaSuspensionSchema
>

export const GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Token to retrieve the next page of results.' })
      .exactOptional(),
    suspensions: z
      .array(GoogleCloudIntegrationsV1alphaSuspensionSchema)
      .meta({
        description:
          'The suspensions for the relevant execution which the caller has permissions to view and resolve.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for Suspensions.ListSuspensions.' })

export type GoogleCloudIntegrationsV1alphaListSuspensionsResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema = z
  .object({
    cloudKmsConfig: GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.meta({
      description:
        'Optional. OPTIONAL: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
    }).exactOptional(),
    createSampleWorkflows: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates if sample workflow should be created along with provisioning',
      })
      .exactOptional(),
    provisionGmek: z
      .boolean()
      .meta({ description: 'Optional. Indicates provision with GMEK or CMEK' })
      .exactOptional(),
  })
  .meta({ description: 'Request for the Provision rpc' })

export type GoogleCloudIntegrationsV1alphaProvisionClientRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema
>

export const GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema = z
  .object({})
  .meta({ description: 'Request for PublishIntegrationVersion.' })

export type GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema = z
  .object({})
  .meta({ description: 'Response for PublishIntegrationVersion.' })

export type GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema = z
  .object({
    suspension: GoogleCloudIntegrationsV1alphaSuspensionSchema.meta({
      description:
        'Suspension, containing the event_execution_info_id, task_id, and state to set on the corresponding suspension record.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for [Suspensions.ResolveSuspensions].' })

export type GoogleCloudIntegrationsV1alphaResolveSuspensionRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema = z
  .object({})
  .meta({ description: 'Response for Suspensions.ResolveSuspensions.' })

export type GoogleCloudIntegrationsV1alphaResolveSuspensionResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema = z
  .object({
    inputParameters: z
      .record(z.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema)
      .meta({ description: 'Optional. Input parameters used by integration execution.' })
      .exactOptional(),
    parameterEntries: z
      .array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
      .meta({
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      })
      .exactOptional(),
    parameters: EnterpriseCrmEventbusProtoEventParametersSchema.meta({
      description: 'Passed in as parameters to each integration execution.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
      })
      .exactOptional(),
    scheduleTime: z
      .string()
      .meta({
        description:
          'The time that the integration should be executed. If the time is less or equal to the current time, the integration is executed immediately.',
      })
      .exactOptional(),
    triggerId: z
      .string()
      .meta({
        description:
          'Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id)',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for scheduling an integration.' })

export type GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema
>

export const GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema = z
  .object({
    executionInfoIds: z
      .array(z.string())
      .meta({ description: 'The execution info id for the executed integrations.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for executing an integration.' })

export type GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema = z
  .object({
    cloudKmsConfig: GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.meta({
      description:
        'Required. REQUIRED: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for the SwitchEncryption rpc' })

export type GoogleCloudIntegrationsV1alphaSwitchEncryptionRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema = z
  .object({})
  .meta({ description: 'Request for TakeoverEditLock.' })

export type GoogleCloudIntegrationsV1alphaTakeoverEditLockRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema
>

export const GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema = z
  .object({
    integrationVersion: GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.meta({
      description: 'Version after the lock is acquired by the new user.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for TakeoverEditLock.' })

export type GoogleCloudIntegrationsV1alphaTakeoverEditLockResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema
>

export const GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema = z
  .object({
    clientId: z
      .string()
      .meta({
        description:
          'Required. This is used to identify the client on whose behalf the event will be executed.',
      })
      .exactOptional(),
    deadlineSecondsTime: z
      .string()
      .meta({ description: 'Optional. custom deadline of the rpc' })
      .exactOptional(),
    inputParameters: z
      .record(z.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema)
      .meta({ description: 'Optional. Input parameters used during integration execution.' })
      .exactOptional(),
    integrationVersion: GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.meta({
      description: 'Required. integration config to execute the workflow',
    }).exactOptional(),
    parameters: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.meta({
      description: 'Optional. Passed in as parameters to each integration execution.',
    }).exactOptional(),
    testMode: z
      .boolean()
      .meta({
        description:
          'Optional. Can be specified in the event request, otherwise false (default). If true, enables tasks with condition "test_mode = true". If false, disables tasks with condition "test_mode = true" if global test mode (set by platform) is also false {@link EventBusConfig}.',
      })
      .exactOptional(),
    triggerId: z
      .string()
      .meta({
        description:
          'Required. The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for testing an integration.' })

export type GoogleCloudIntegrationsV1alphaTestIntegrationsRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema
>

export const GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema = z
  .object({
    eventParameters: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.meta({
      description: 'Details for the integration that were executed.',
    }).exactOptional(),
    executionFailed: z
      .boolean()
      .meta({ description: 'Is true if any execution in the integration failed. False otherwise.' })
      .exactOptional(),
    executionId: z
      .string()
      .meta({ description: 'The id of the execution corresponding to this run of integration.' })
      .exactOptional(),
    parameterEntries: z
      .array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
      .meta({
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema)
      .meta({
        description:
          'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for testing an integration.' })

export type GoogleCloudIntegrationsV1alphaTestIntegrationsResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema = z
  .object({})
  .meta({ description: 'Request for UnpublishIntegrationVersion.' })

export type GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The textproto of the integration_version.' })
      .exactOptional(),
    fileFormat: z
      .enum(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML'])
      .meta({ description: 'File format for upload request.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for UploadIntegrationVersion.' })

export type GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequest = z.infer<
  typeof GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema = z
  .object({
    integrationVersion: GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.meta({
      description: 'The uploaded integration.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for UploadIntegrationVersion.' })

export type GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponse = z.infer<
  typeof GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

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
    code: z.string().exactOptional(),
    gcpProjectId: z.string().exactOptional(),
    product: z.enum(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY']).exactOptional(),
    redirectUri: z.string().exactOptional(),
    state: z.string().exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema,
})

export const getV1ConnectorPlatformRegionsEnumerateHandler = defineHandler({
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
  response: GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema,
})

export const postV1IntegrationVersionTakeoverEditLockHandler = defineHandler({
  param: z.object({ integrationVersion: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema,
  response: GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    updateMask: z.string().exactOptional(),
    'clientCertificate.passphrase': z.string().exactOptional(),
    'clientCertificate.sslCertificate': z.string().exactOptional(),
  }),
  json: GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
  response: GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema,
  response: GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema,
})

export const getV1NameDownloadHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    fileFormat: z.enum(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML']).exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema,
})

export const postV1NameExecuteHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema,
  response: GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema,
})

export const postV1NameLiftHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema,
  response: GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema,
})

export const postV1NamePublishHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema,
  response: GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema,
})

export const postV1NameResolveHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema,
  response: GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema,
})

export const postV1NameScheduleHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema,
  response: GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema,
})

export const postV1NameTestHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema,
  response: GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema,
})

export const postV1NameUnpublishHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1ParentAppsScriptProjectsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema,
  response: GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema,
})

export const postV1ParentAppsScriptProjectsLinkHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema,
  response: GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema,
})

export const getV1ParentAuthConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema,
})

export const postV1ParentAuthConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    'clientCertificate.encryptedPrivateKey': z.string().exactOptional(),
    'clientCertificate.passphrase': z.string().exactOptional(),
    'clientCertificate.sslCertificate': z.string().exactOptional(),
  }),
  json: GoogleCloudIntegrationsV1alphaAuthConfigSchema,
  response: GoogleCloudIntegrationsV1alphaAuthConfigSchema,
})

export const getV1ParentCertificatesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema,
})

export const postV1ParentCertificatesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaCertificateSchema,
  response: GoogleCloudIntegrationsV1alphaCertificateSchema,
})

export const getV1ParentClientmetadataHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  response: GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema,
})

export const getV1ParentClientsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  response: GoogleCloudIntegrationsV1alphaGetClientResponseSchema,
})

export const postV1ParentClientsDeprovisionHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1ParentClientsProvisionHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1ParentClientsSwitchHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1ParentCloudFunctionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema,
  response: GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema,
})

export const getV1ParentConnectionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema,
})

export const getV1ParentExecutionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    'filterParams.customFilter': z.string().exactOptional(),
    'filterParams.endTime': z.string().exactOptional(),
    'filterParams.eventStatuses': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filterParams.executionId': z.string().exactOptional(),
    'filterParams.parameterKey': z.string().exactOptional(),
    'filterParams.parameterPairKey': z.string().exactOptional(),
    'filterParams.parameterPairValue': z.string().exactOptional(),
    'filterParams.parameterType': z.string().exactOptional(),
    'filterParams.parameterValue': z.string().exactOptional(),
    'filterParams.startTime': z.string().exactOptional(),
    'filterParams.taskStatuses': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filterParams.workflowName': z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
    refreshAcl: z.stringbool().exactOptional(),
    truncateParams: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema,
})

export const getV1ParentIntegrationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema,
})

export const getV1ParentRuntimeActionSchemasHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema,
})

export const getV1ParentRuntimeEntitySchemasHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema,
})

export const getV1ParentSfdcChannelsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema,
})

export const postV1ParentSfdcChannelsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
  response: GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
})

export const getV1ParentSfdcInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema,
})

export const postV1ParentSfdcInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaSfdcInstanceSchema,
  response: GoogleCloudIntegrationsV1alphaSfdcInstanceSchema,
})

export const getV1ParentSuspensionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema,
})

export const getV1ParentVersionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    fieldMask: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema,
})

export const postV1ParentVersionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    newIntegration: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
  response: GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
})

export const postV1ParentVersionsUploadHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema,
  response: GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema,
})
