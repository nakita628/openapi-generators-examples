import { t } from 'elysia'

export const CrmlogErrorCodeSchema = t.Object(
  {
    commonErrorCode: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  },
  {
    description:
      'Registered ids for errors, as "oneof" enums. Each task or logical grouping of tasks may share the same enum.',
  },
)

export const EnterpriseCrmEventbusAuthconfigAuthConfigTaskParamSchema = t.Object({
  allowedCredentialTypes: t.Optional(
    t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      {
        description:
          'Defines the credential types to be supported as Task may restrict specific types to use, e.g. Cloud SQL Task will use username/password type only.',
      },
    ),
  ),
  allowedServiceAccountInContext: t.Optional(t.Boolean()),
  authConfigId: t.Optional(t.String({ description: 'UUID of the AuthConfig.' })),
  scope: t.Optional(
    t.String({ description: 'A space-delimited list of requested scope permissions.' }),
  ),
  useServiceAccountInContext: t.Optional(t.Boolean()),
})

export const EnterpriseCrmEventbusProtoTokenSchema = t.Object({
  name: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const EnterpriseCrmEventbusProtoAddressSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'Required.' })),
    name: t.Optional(t.String()),
    tokens: t.Optional(t.Array(EnterpriseCrmEventbusProtoTokenSchema)),
  },
  {
    description:
      'Email address along with optional name and tokens. These tokens will be substituted for the variables in the form of [{var_name}], where var_name could be any string of no more than 32 bytes.',
  },
)

export const EnterpriseCrmEventbusProtoDoubleArraySchema = t.Object({
  values: t.Optional(t.Array(t.Number({ format: 'double' }))),
})

export const EnterpriseCrmEventbusProtoIntArraySchema = t.Object({
  values: t.Optional(t.Array(t.String())),
})

export const EnterpriseCrmEventbusProtoStringArraySchema = t.Object({
  values: t.Optional(t.Array(t.String())),
})

export const EnterpriseCrmEventbusProtoValueTypeSchema = t.Object(
  {
    booleanValue: t.Optional(t.Boolean()),
    doubleArray: t.Optional(EnterpriseCrmEventbusProtoDoubleArraySchema),
    doubleValue: t.Optional(t.Number({ format: 'double' })),
    intArray: t.Optional(EnterpriseCrmEventbusProtoIntArraySchema),
    intValue: t.Optional(t.String()),
    protoValue: t.Optional(t.Record(t.String(), t.Unknown())),
    stringArray: t.Optional(EnterpriseCrmEventbusProtoStringArraySchema),
    stringValue: t.Optional(t.String()),
  },
  {
    description:
      'Used for define type for values. Currently supported value types include int, string, double, array, and any proto message.',
  },
)

export const EnterpriseCrmLoggingGwsSanitizeOptionsSchema = t.Object(
  {
    isAlreadySanitized: t.Optional(
      t.Boolean({
        description:
          'If true, the value has already been sanitized and needs no further sanitization. For instance, a D3 customer id is already an obfuscated entity and *might not* need further sanitization.',
      }),
    ),
    logType: t.Optional(
      t.Array(t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'GWS', 'GTS', 'ALL'], { default: undefined }), {
        description: 'To which type(s) of logs the sanitize options apply.',
      }),
    ),
    privacy: t.Optional(
      t.UnionEnum(['PRIVACY_TYPE_UNSPECIFIED', 'NOT_PII', 'PII', 'SPII', 'UNSURE'], {
        default: undefined,
      }),
    ),
    sanitizeType: t.Optional(
      t.UnionEnum(
        [
          'SANITIZE_TYPE_UNSPECIFIED',
          'SCRUB',
          'ANONYMIZE',
          'ANONYMIZE_LIMITED_REPEATABLE',
          'OBFUSCATE',
          'ENCRYPT',
          'DO_NOT_SANITIZE',
        ],
        { default: undefined },
      ),
    ),
  },
  {
    description:
      "Identifies whether a field contains, or may contain, PII or sensitive data, and how to sanitize the field if it does. If a field's privacy type cannot be determined then it is sanitized (e.g., scrubbed). The specific sanitizer implementation is determined by run-time configuration and environment options (e.g., prod vs. qa). next_id: 5",
  },
)

export const EnterpriseCrmLoggingGwsFieldLimitsSchema = t.Object(
  {
    logAction: t.Optional(
      t.UnionEnum(['LOG_ACTION_UNSPECIFIED', 'DONT_LOG', 'LOG'], { default: undefined }),
    ),
    logType: t.Optional(
      t.Array(t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'GWS', 'GTS', 'ALL'], { default: undefined }), {
        description: 'To which type(s) of logs the limits apply.',
      }),
    ),
    maxArraySize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'maximum array size. If the array exceds this size, the field (list) is truncated.',
      }),
    ),
    maxStringLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'maximum string length. If the field exceeds this amount the field is shortened.',
      }),
    ),
    shortenerType: t.Optional(
      t.UnionEnum(
        [
          'SHORTENER_TYPE_UNSPECIFIED',
          'SHORTEN',
          'HASH',
          'SHORTEN_WITH_HASH',
          'SHORTEN_EMAIL',
          'SHORTEN_EMAIL_WITH_HASH',
          'SHORTEN_DOMAIN',
        ],
        { default: undefined },
      ),
    ),
  },
  {
    description:
      'Describes string and array limits when writing to logs. When a limit is exceeded the *shortener_type* describes how to shorten the field. next_id: 6',
  },
)

export const EnterpriseCrmEventbusProtoLogSettingsSchema = t.Object(
  {
    logFieldName: t.Optional(
      t.String({
        description:
          'The name of corresponding logging field of the event property. If omitted, assumes the same name as the event property key.',
      }),
    ),
    sanitizeOptions: t.Optional(EnterpriseCrmLoggingGwsSanitizeOptionsSchema),
    seedPeriod: t.Optional(
      t.UnionEnum(['SEED_PERIOD_UNSPECIFIED', 'DAY', 'WEEK', 'MONTH'], { default: undefined }),
    ),
    seedScope: t.Optional(
      t.UnionEnum(['SEED_SCOPE_UNSPECIFIED', 'EVENT_NAME', 'TIME_PERIOD', 'PARAM_NAME'], {
        default: undefined,
      }),
    ),
    shorteningLimits: t.Optional(EnterpriseCrmLoggingGwsFieldLimitsSchema),
  },
  {
    description:
      'The LogSettings define the logging attributes for an event property. These attributes are used to map the property to the parameter in the log proto. Also used to define scrubbing/truncation behavior and PII information.',
  },
)

export const EnterpriseCrmEventbusProtoAttributesSchema = t.Object(
  {
    dataType: t.Optional(
      t.UnionEnum(
        ['DATA_TYPE_UNSPECIFIED', 'EMAIL', 'URL', 'CURRENCY', 'TIMESTAMP', 'DOMAIN_NAME'],
        {
          description: 'Things like URL, Email, Currency, Timestamp (rather than string, int64...)',
          default: undefined,
        },
      ),
    ),
    defaultValue: t.Optional(EnterpriseCrmEventbusProtoValueTypeSchema),
    isRequired: t.Optional(
      t.Boolean({
        description:
          'Required for event execution. The validation will be done by the event bus when the event is triggered.',
      }),
    ),
    isSearchable: t.Optional(
      t.Boolean({
        description:
          'Used to indicate if a ParameterEntry should be converted to ParamIndexes for ST-Spanner full-text search. DEPRECATED: use searchable.',
      }),
    ),
    logSettings: t.Optional(EnterpriseCrmEventbusProtoLogSettingsSchema),
    searchable: t.Optional(t.UnionEnum(['UNSPECIFIED', 'YES', 'NO'], { default: undefined })),
    taskVisibility: t.Optional(
      t.Array(t.String(), {
        description: 'List of tasks that can view this property, if empty then all.',
      }),
    ),
  },
  {
    description:
      'Attributes are additional options that can be associated with each event property. For more information, see',
  },
)

export const EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema = t.Object(
  {
    enumStrings: t.Optional(t.Array(t.String())),
    filterType: t.Optional(t.UnionEnum(['DEFAULT_INCLUSIVE', 'EXCLUSIVE'], { default: undefined })),
  },
  { description: 'List of error enums for alerts.' },
)

export const EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema = t.Object(
  {
    absolute: t.Optional(t.String()),
    percentage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  {
    description:
      'The threshold value of the metric, above or below which the alert should be triggered. See EventAlertConfig or TaskAlertConfig for the different alert metric types in each case. For the *RATE metrics, one or both of these fields may be set. Zero is the default value and can be left at that. For *PERCENTILE_DURATION metrics, one or both of these fields may be set, and also, the duration threshold value should be specified in the threshold_duration_ms member below. For *AVERAGE_DURATION metrics, these fields should not be set at all. A different member, threshold_duration_ms, must be set in the EventAlertConfig or the TaskAlertConfig.',
  },
)

export const EnterpriseCrmEventbusProtoBaseFunctionSchema = t.Object({
  functionName: t.Optional(
    t.UnionEnum(
      [
        'UNSPECIFIED',
        'NOW_IN_MILLIS',
        'INT_LIST',
        'ENVIRONMENT',
        'GET_EXECUTION_ID',
        'GET_INTEGRATION_NAME',
        'GET_REGION',
        'GET_UUID',
        'GET_PROJECT_ID',
      ],
      { default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema = t.Object({
  functionName: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoBooleanFunctionSchema = t.Object({
  functionName: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema = t.Object({
  functionName: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoDoubleFunctionSchema = t.Object({
  functionName: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoIntArrayFunctionSchema = t.Object({
  functionName: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoIntFunctionSchema = t.Object({
  functionName: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoJsonFunctionSchema = t.Object({
  functionName: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoProtoArrayFunctionSchema = t.Object({
  functionName: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoProtoFunctionSchema = t.Object({
  functionName: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoStringArrayFunctionSchema = t.Object({
  functionName: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoStringFunctionSchema = t.Object({
  functionName: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoFunctionTypeSchema = t.Object({
  baseFunction: t.Optional(EnterpriseCrmEventbusProtoBaseFunctionSchema),
  booleanArrayFunction: t.Optional(EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema),
  booleanFunction: t.Optional(EnterpriseCrmEventbusProtoBooleanFunctionSchema),
  doubleArrayFunction: t.Optional(EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema),
  doubleFunction: t.Optional(EnterpriseCrmEventbusProtoDoubleFunctionSchema),
  intArrayFunction: t.Optional(EnterpriseCrmEventbusProtoIntArrayFunctionSchema),
  intFunction: t.Optional(EnterpriseCrmEventbusProtoIntFunctionSchema),
  jsonFunction: t.Optional(EnterpriseCrmEventbusProtoJsonFunctionSchema),
  protoArrayFunction: t.Optional(EnterpriseCrmEventbusProtoProtoArrayFunctionSchema),
  protoFunction: t.Optional(EnterpriseCrmEventbusProtoProtoFunctionSchema),
  stringArrayFunction: t.Optional(EnterpriseCrmEventbusProtoStringArrayFunctionSchema),
  stringFunction: t.Optional(EnterpriseCrmEventbusProtoStringFunctionSchema),
})

export const EnterpriseCrmEventbusProtoBooleanParameterArraySchema = t.Object({
  booleanValues: t.Optional(t.Array(t.Boolean())),
})

export const EnterpriseCrmEventbusProtoDoubleParameterArraySchema = t.Object({
  doubleValues: t.Optional(t.Array(t.Number({ format: 'double' }))),
})

export const EnterpriseCrmEventbusProtoIntParameterArraySchema = t.Object({
  intValues: t.Optional(t.Array(t.String())),
})

export const EnterpriseCrmEventbusProtoProtoParameterArraySchema = t.Object({
  protoValues: t.Optional(t.Array(t.Record(t.String(), t.Unknown()))),
})

export const EnterpriseCrmEventbusProtoSerializedObjectParameterSchema = t.Object({
  objectValue: t.Optional(t.String({ format: 'byte' })),
})

export const EnterpriseCrmEventbusProtoStringParameterArraySchema = t.Object({
  stringValues: t.Optional(t.Array(t.String())),
})

export const EnterpriseCrmEventbusProtoParameterValueTypeSchema = t.Object(
  {
    booleanArray: t.Optional(EnterpriseCrmEventbusProtoBooleanParameterArraySchema),
    booleanValue: t.Optional(t.Boolean()),
    doubleArray: t.Optional(EnterpriseCrmEventbusProtoDoubleParameterArraySchema),
    doubleValue: t.Optional(t.Number({ format: 'double' })),
    intArray: t.Optional(EnterpriseCrmEventbusProtoIntParameterArraySchema),
    intValue: t.Optional(t.String()),
    protoArray: t.Optional(EnterpriseCrmEventbusProtoProtoParameterArraySchema),
    protoValue: t.Optional(t.Record(t.String(), t.Unknown())),
    serializedObjectValue: t.Optional(EnterpriseCrmEventbusProtoSerializedObjectParameterSchema),
    stringArray: t.Optional(EnterpriseCrmEventbusProtoStringParameterArraySchema),
    stringValue: t.Optional(t.String()),
  },
  {
    description:
      'LINT.IfChange To support various types of parameter values. Next available id: 14',
  },
)

const EnterpriseCrmEventbusProtoTransformExpressionModule = t.Module({
  EnterpriseCrmEventbusProtoTransformExpression: t.Object({
    initialValue: t.Optional(t.Ref('EnterpriseCrmEventbusProtoBaseValue')),
    transformationFunctions: t.Optional(
      t.Array(t.Ref('EnterpriseCrmEventbusProtoFunction'), {
        description: 'Transformations to be applied sequentially.',
      }),
    ),
  }),
  EnterpriseCrmEventbusProtoFunction: t.Object({
    functionType: t.Optional(EnterpriseCrmEventbusProtoFunctionTypeSchema),
    parameters: t.Optional(
      t.Array(t.Ref('EnterpriseCrmEventbusProtoTransformExpression'), {
        description: 'List of parameters required for the transformation.',
      }),
    ),
  }),
  EnterpriseCrmEventbusProtoBaseValue: t.Object({
    baseFunction: t.Optional(t.Ref('EnterpriseCrmEventbusProtoFunction')),
    literalValue: t.Optional(EnterpriseCrmEventbusProtoParameterValueTypeSchema),
    referenceValue: t.Optional(
      t.String({ description: 'Start with a reference value to dereference.' }),
    ),
  }),
})

export const EnterpriseCrmEventbusProtoTransformExpressionSchema =
  EnterpriseCrmEventbusProtoTransformExpressionModule.Import(
    'EnterpriseCrmEventbusProtoTransformExpression',
  )

export const EnterpriseCrmEventbusProtoFunctionSchema =
  EnterpriseCrmEventbusProtoTransformExpressionModule.Import('EnterpriseCrmEventbusProtoFunction')

export const EnterpriseCrmEventbusProtoBaseValueSchema =
  EnterpriseCrmEventbusProtoTransformExpressionModule.Import('EnterpriseCrmEventbusProtoBaseValue')

export const EnterpriseCrmEventbusProtoBuganizerNotificationSchema = t.Object({
  assigneeEmailAddress: t.Optional(
    t.String({ description: 'Whom to assign the new bug. Optional.' }),
  ),
  componentId: t.Optional(
    t.String({
      description: 'ID of the buganizer component within which to create a new issue. Required.',
    }),
  ),
  templateId: t.Optional(
    t.String({ description: 'ID of the buganizer template to use. Optional.' }),
  ),
  title: t.Optional(t.String({ description: 'Title of the issue to be created. Required.' })),
})

export const EnterpriseCrmEventbusProtoCloudKmsConfigSchema = t.Object({
  gcpProjectId: t.Optional(
    t.String({
      description:
        'Optional. The id of GCP project where the KMS key is stored. If not provided, assume the key is stored in the same GCP project defined in Client (tag 14).',
    }),
  ),
  keyName: t.Optional(
    t.String({
      description:
        'A Cloud KMS key is a named object containing one or more key versions, along with metadata for the key. A key exists on exactly one key ring tied to a specific location.',
    }),
  ),
  keyRingName: t.Optional(
    t.String({
      description:
        "A key ring organizes keys in a specific Google Cloud location and allows you to manage access control on groups of keys. A key ring's name does not need to be unique across a Google Cloud project, but must be unique within a given location.",
    }),
  ),
  keyVersionName: t.Optional(
    t.String({
      description:
        "Optional. Each version of a key contains key material used for encryption or signing. A key's version is represented by an integer, starting at 1. To decrypt data or verify a signature, you must use the same key version that was used to encrypt or sign the data.",
    }),
  ),
  locationName: t.Optional(
    t.String({ description: 'Location name of the key ring, e.g. "us-west1".' }),
  ),
})

export const EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema = t.Object(
  {
    cronTab: t.Optional(
      t.String({ description: 'Required. The cron tab of cloud scheduler trigger.' }),
    ),
    errorMessage: t.Optional(
      t.String({
        description:
          'Optional. When the job was deleted from Pantheon UI, error_message will be populated when Get/List integrations',
      }),
    ),
    location: t.Optional(
      t.String({
        description: 'Required. The location where associated cloud scheduler job will be created',
      }),
    ),
    serviceAccountEmail: t.Optional(
      t.String({
        description:
          'Required. Service account used by Cloud Scheduler to trigger the integration at scheduled time',
      }),
    ),
  },
  { description: 'Cloud Scheduler Trigger configuration' },
)

export const EnterpriseCrmEventbusProtoConditionSchema = t.Object(
  {
    eventPropertyKey: t.Optional(
      t.String({
        description:
          "Key that's evaluated against the `value`. Please note the data type of the runtime value associated with the key should match the data type of `value`, else an IllegalArgumentException is thrown.",
      }),
    ),
    operator: t.Optional(
      t.UnionEnum(
        [
          'UNSET',
          'EQUALS',
          'CONTAINS',
          'LESS_THAN',
          'GREATER_THAN',
          'EXISTS',
          'DOES_NOT_EXIST',
          'IS_EMPTY',
          'IS_NOT_EMPTY',
        ],
        {
          description:
            'Operator used to evaluate the condition. Please note that an operator with an inappropriate key/value operand will result in IllegalArgumentException, e.g. CONTAINS with boolean key/value pair.',
          default: undefined,
        },
      ),
    ),
    value: t.Optional(EnterpriseCrmEventbusProtoValueTypeSchema),
  },
  { description: 'Condition that uses `operator` to evaluate the key against the value.' },
)

export const EnterpriseCrmEventbusProtoCombinedConditionSchema = t.Object(
  {
    conditions: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoConditionSchema, {
        description: 'A set of individual constituent conditions.',
      }),
    ),
  },
  { description: 'This message recursively combines constituent conditions using logical AND.' },
)

export const EnterpriseCrmEventbusProtoConditionResultSchema = t.Object(
  {
    currentTaskNumber: t.Optional(t.String({ description: 'the current task number.' })),
    nextTaskNumber: t.Optional(t.String({ description: 'the next task number.' })),
    result: t.Optional(
      t.Boolean({
        description:
          "the result comes out after evaluate the combined condition. True if there's no combined condition specified.",
      }),
    ),
  },
  { description: 'Contains the combined condition calculation results.' },
)

export const EnterpriseCrmEventbusProtoConnectorsConnectionSchema = t.Object({
  connectionName: t.Optional(
    t.String({
      description:
        'Connection name Format: projects/{project}/locations/{location}/connections/{connection}',
    }),
  ),
  connectorVersion: t.Optional(
    t.String({
      description:
        'Connector version Format: projects/{project}/locations/{location}/providers/{provider}/connectors/{connector}/versions/{version}',
    }),
  ),
  serviceName: t.Optional(
    t.String({
      description:
        'Service name Format: projects/{project}/locations/{location}/namespaces/{namespace}/services/{service}',
    }),
  ),
})

export const EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfigSchema = t.Object({
  connection: t.Optional(EnterpriseCrmEventbusProtoConnectorsConnectionSchema),
  operation: t.Optional(
    t.UnionEnum(
      [
        'OPERATION_UNSPECIFIED',
        'EXECUTE_ACTION',
        'LIST_ENTITIES',
        'GET_ENTITY',
        'CREATE_ENTITY',
        'UPDATE_ENTITY',
        'DELETE_ENTITY',
      ],
      { description: 'Operation to perform using the configured connection.', default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoCoordinateSchema = t.Object(
  {
    x: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    y: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { description: 'Represents two-dimensional positions.' },
)

export const EnterpriseCrmEventbusProtoParameterEntrySchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
      }),
    ),
    value: t.Optional(EnterpriseCrmEventbusProtoParameterValueTypeSchema),
  },
  { description: 'Key-value pair of EventBus parameters.' },
)

export const EnterpriseCrmEventbusProtoEventParametersSchema = t.Object(
  {
    parameters: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoParameterEntrySchema, {
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      }),
    ),
  },
  {
    description:
      'LINT.IfChange This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus. Please see',
  },
)

export const GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema = t.Object(
  {
    clientId: t.Optional(
      t.String({
        description:
          'Optional. If the client id is provided, then the combination of trigger id and client id is matched across all the workflows. If the client id is not provided, then workflows with matching trigger id are executed for each client id in the {@link TriggerConfig}. For Api Trigger, the client id is required and will be validated against the allowed clients.',
      }),
    ),
    ignoreErrorIfNoActiveWorkflow: t.Optional(
      t.Boolean({
        description:
          'Optional. Flag to determine whether clients would suppress a warning when no ACTIVE workflows are not found. If this flag is set to be true, an error will not be thrown if the requested trigger_id or client_id is not found in any ACTIVE workflow. Otherwise, the error is always thrown. The flag is set to be false by default.',
      }),
    ),
    parameters: t.Optional(EnterpriseCrmEventbusProtoEventParametersSchema),
    priority: t.Optional(
      t.UnionEnum(['UNSPCIFIED', 'SHEDDABLE', 'SHEDDABLE_PLUS', 'CRITICAL', 'CRITICAL_PLUS'], {
        description:
          'The request priority this request should be processed at. For internal users:',
        default: undefined,
      }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned. Must have no more than 36 characters and contain only alphanumeric characters and hyphens.',
      }),
    ),
    scheduledTime: t.Optional(
      t.String({
        description:
          'Optional. Time in milliseconds since epoch when the given event would be scheduled.',
      }),
    ),
    testMode: t.Optional(
      t.Boolean({
        description:
          'Optional. Sets test mode in {@link enterprise/crm/eventbus/event_message.proto}.',
      }),
    ),
    triggerId: t.Optional(
      t.String({
        description:
          'Matched against all {@link TriggerConfig}s across all workflows. i.e. TriggerConfig.trigger_id.equals(trigger_id) Required.',
      }),
    ),
    workflowName: t.Optional(
      t.String({
        description:
          'Optional. If provided, the workflow_name is used to filter all the matched workflows having same trigger_id+client_id. A combination of trigger_id, client_id and workflow_name identifies a unique workflow.',
      }),
    ),
  },
  {
    description:
      'Use this request to post all workflows associated with a given trigger id. Next available id: 10',
  },
)

export const EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema = t.Object({
  postToQueueWithTriggerIdRequest: t.Optional(
    GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema,
  ),
  suspensionInfoEventParameterKey: t.Optional(
    t.String({
      description: 'In the fired event, set the SuspensionInfo message as the value for this key.',
    }),
  ),
})

export const EnterpriseCrmEventbusProtoErrorDetailSchema = t.Object(
  {
    errorCode: t.Optional(CrmlogErrorCodeSchema),
    errorMessage: t.Optional(
      t.String({
        description:
          'The full text of the error message, including any parameters that were thrown along with the exception.',
      }),
    ),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARN', 'INFO'], {
        description: 'The severity of the error: ERROR|WARN|INFO.',
        default: undefined,
      }),
    ),
    taskNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The task try-number, in which, the error occurred. If zero, the error happened at the event level.',
      }),
    ),
  },
  { description: 'An error, warning, or information message associated with a workflow.' },
)

export const EnterpriseCrmEventbusProtoPropertyEntrySchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'Key is used to retrieve the corresponding property value. This should be unique for a given fired event. The Tasks should be aware of the keys used while firing the events for them to be able to retrieve the values.',
      }),
    ),
    value: t.Optional(EnterpriseCrmEventbusProtoValueTypeSchema),
  },
  { description: 'Key-value pair of EventBus property.' },
)

export const EnterpriseCrmEventbusProtoEventBusPropertiesSchema = t.Object(
  {
    properties: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoPropertyEntrySchema, {
        description: 'An unordered list of property entries.',
      }),
    ),
  },
  {
    description:
      'LINT.IfChange This message is used for storing key value pair properties for each Event / Task in the EventBus.',
  },
)

export const EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema = t.Object({
  endTime: t.Optional(
    t.String({ description: 'The end time of the event execution for current attempt.' }),
  ),
  startTime: t.Optional(
    t.String({
      description:
        "The start time of the event execution for current attempt. This could be in the future if it's been scheduled.",
    }),
  ),
})

export const EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema =
  t.Object({
    eventAttemptNum: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'the event attempt number this snapshot belongs to.',
      }),
    ),
    taskAttemptNum: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'the task attempt number this snapshot belongs to. Could be empty.',
      }),
    ),
    taskLabel: t.Optional(
      t.String({ description: 'the task label associated with this snapshot. Could be empty.' }),
    ),
    taskName: t.Optional(
      t.String({ description: 'the task name associated with this snapshot. Could be empty.' }),
    ),
    taskNumber: t.Optional(
      t.String({ description: 'The task number associated with this snapshot. Could be empty.' }),
    ),
  })

export const EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema = t.Object({
  endTime: t.Optional(
    t.String({ description: 'The end time of the task execution for current attempt.' }),
  ),
  startTime: t.Optional(
    t.String({
      description:
        "The start time of the task execution for current attempt. This could be in the future if it's been scheduled.",
    }),
  ),
})

export const EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema = t.Object(
  {
    taskAttemptStats: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema),
    ),
    taskExecutionState: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    taskNumber: t.Optional(
      t.String({ description: 'Pointer to the task config it used for execution.' }),
    ),
  },
  { description: 'Contains the details of the execution of this task. Next available id: 11' },
)

export const EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema = t.Object(
  {
    checkpointTaskNumber: t.Optional(
      t.String({
        description:
          'Indicates "right after which checkpoint task\'s execution" this snapshot is taken.',
      }),
    ),
    conditionResults: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoConditionResultSchema, {
        description: 'All of the computed conditions that been calculated.',
      }),
    ),
    diffParams: t.Optional(EnterpriseCrmEventbusProtoEventParametersSchema),
    eventExecutionInfoId: t.Optional(
      t.String({ description: 'Points to the event execution info this snapshot belongs to.' }),
    ),
    eventExecutionSnapshotId: t.Optional(
      t.String({
        description: 'Auto-generated. Used as primary key for EventExecutionSnapshots table.',
      }),
    ),
    eventExecutionSnapshotMetadata: t.Optional(
      EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema,
    ),
    eventParams: t.Optional(EnterpriseCrmEventbusProtoEventParametersSchema),
    exceedMaxSize: t.Optional(
      t.Boolean({ description: 'indicate whether snapshot exceeded maximum size before clean up' }),
    ),
    snapshotTime: t.Optional(t.String({ description: 'Indicates when this snapshot is taken.' })),
    taskExecutionDetails: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema, {
        description: 'All of the task execution details at the given point of time.',
      }),
    ),
    taskName: t.Optional(
      t.String({ description: 'The task name associated with this snapshot. Could be empty.' }),
    ),
  },
  {
    description:
      'Contains the snapshot of the event execution for a given checkpoint. Next available id: 13',
  },
)

export const EnterpriseCrmEventbusProtoEventExecutionDetailsSchema = t.Object(
  {
    eventAttemptStats: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema),
    ),
    eventExecutionSnapshot: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema),
    ),
    eventExecutionState: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'ON_HOLD',
          'IN_PROCESS',
          'SUCCEEDED',
          'FAILED',
          'CANCELED',
          'RETRY_ON_HOLD',
          'SUSPENDED',
        ],
        { default: undefined },
      ),
    ),
    eventRetriesFromBeginningCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Indicates the number of times the execution has restarted from the beginning.',
      }),
    ),
    logFilePath: t.Optional(
      t.String({ description: 'The log file path (aka. cns address) for this event.' }),
    ),
    networkAddress: t.Optional(
      t.String({
        description:
          'The network address (aka. bns address) that indicates where the event executor is running.',
      }),
    ),
    nextExecutionTime: t.Optional(
      t.String({
        description:
          'Next scheduled execution time in case the execution status was RETRY_ON_HOLD.',
      }),
    ),
    ryeLockUnheldCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Used internally and shouldn't be exposed to users. A counter for the cron job to record how many times this event is in in_process state but don't have a lock consecutively/",
      }),
    ),
  },
  {
    description:
      'Contains the details of the execution info of this event: this includes the tasks execution details plus the event execution statistics. Next available id: 10',
  },
)

export const EnterpriseCrmEventbusProtoExecutionTraceInfoSchema = t.Object(
  {
    parentEventExecutionInfoId: t.Optional(
      t.String({
        description:
          'Parent event execution info id that triggers the current execution through SubWorkflowExecutorTask.',
      }),
    ),
    traceId: t.Optional(t.String({ description: 'Used to aggregate ExecutionTraceInfo.' })),
  },
  {
    description:
      'Message that helps aggregate all sub-executions triggered by one execution and keeps track of child-parent relationships.',
  },
)

export const EnterpriseCrmEventbusProtoExternalTrafficSchema = t.Object(
  {
    gcpProjectId: t.Optional(
      t.String({ description: 'User’s GCP project id the traffic is referring to.' }),
    ),
    gcpProjectNumber: t.Optional(
      t.String({ description: 'User’s GCP project number the traffic is referring to.' }),
    ),
    location: t.Optional(t.String({ description: "Location for the user's request." })),
    source: t.Optional(
      t.UnionEnum(['SOURCE_UNSPECIFIED', 'APIGEE', 'SECURITY'], {
        description:
          'LINT.ThenChange(//depot/google3/enterprise/crm/eventbus/proto/product.proto:product, //depot/google3/java/com/google/enterprise/crm/integrationplatform/api/utils/ConverterUtils.java:source_to_product)',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents external traffic type and id.' },
)

export const EnterpriseCrmEventbusProtoFailurePolicySchema = t.Object(
  {
    intervalInSeconds: t.Optional(
      t.String({
        description:
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_WORKFLOW_WITH_BACKOFF. Defines the initial interval for backoff.',
      }),
    ),
    maxNumRetries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_WORKFLOW_WITH_BACKOFF. Defines the number of times the task will be retried if failed.',
      }),
    ),
    retryStrategy: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'IGNORE',
          'NONE',
          'FATAL',
          'FIXED_INTERVAL',
          'LINEAR_BACKOFF',
          'EXPONENTIAL_BACKOFF',
          'RESTART_WORKFLOW_WITH_BACKOFF',
        ],
        { description: 'Defines what happens to the task upon failure.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Policy that defines the task retry logic and failure type. If no FailurePolicy is defined for a task, all its dependent tasks will not be executed (i.e, a `retry_strategy` of NONE will be applied).',
  },
)

export const EnterpriseCrmEventbusProtoFieldSchema = t.Object(
  {
    cardinality: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'OPTIONAL'], {
        description:
          'By default, if the cardinality is unspecified the field is considered required while mapping.',
        default: undefined,
      }),
    ),
    defaultValue: t.Optional(EnterpriseCrmEventbusProtoParameterValueTypeSchema),
    fieldType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Specifies the data type of the field.', default: undefined },
      ),
    ),
    protoDefPath: t.Optional(
      t.String({
        description:
          'Optional. The fully qualified proto name (e.g. enterprise.crm.storage.Account). Required for output field of type PROTO_VALUE or PROTO_ARRAY. For e.g., if input field_type is BYTES and output field_type is PROTO_VALUE, then fully qualified proto type url should be provided to parse the input bytes. If field_type is *_ARRAY, then all the converted protos are of the same type.',
      }),
    ),
    referenceKey: t.Optional(
      t.String({
        description:
          'This holds the reference key of the workflow or task parameter. 1. Any workflow parameter, for e.g. $workflowParam1$. 2. Any task input or output parameter, for e.g. $task1_param1$. 3. Any workflow or task parameters with subfield references, for e.g., $task1_param1.employee.id$',
      }),
    ),
    transformExpression: t.Optional(EnterpriseCrmEventbusProtoTransformExpressionSchema),
  },
  { description: 'Information about the value and type of the field.' },
)

export const EnterpriseCrmEventbusProtoMappedFieldSchema = t.Object(
  {
    inputField: t.Optional(EnterpriseCrmEventbusProtoFieldSchema),
    outputField: t.Optional(EnterpriseCrmEventbusProtoFieldSchema),
  },
  { description: 'Mapped field is a pair of input field and output field.' },
)

export const EnterpriseCrmEventbusProtoFieldMappingConfigSchema = t.Object(
  { mappedFields: t.Optional(t.Array(EnterpriseCrmEventbusProtoMappedFieldSchema)) },
  {
    description:
      'Field Mapping Config to map multiple output fields values from input fields values.',
  },
)

export const EnterpriseCrmEventbusProtoLoopMetadataSchema = t.Object({
  currentIterationCount: t.Optional(t.String({ description: 'Starting from 1, not 0.' })),
  currentIterationDetail: t.Optional(
    t.String({
      description:
        'Needs to be set by the loop impl class before each iteration. The abstract loop class will append the request and response to it. Eg. The foreach Loop will clean up and set it as the current iteration element at the start of each loop. The post request and response will be appended to the value once they are available.',
    }),
  ),
  errorMsg: t.Optional(t.String({ description: 'Add the error message when loops fail.' })),
  failureLocation: t.Optional(
    t.UnionEnum(
      [
        'UNKNOWN',
        'SUBWORKFLOW',
        'PARAM_OVERRIDING',
        'PARAM_AGGREGATING',
        'SETTING_ITERATION_ELEMENT',
        'GETTING_LIST_TO_ITERATE',
        'CONDITION_EVALUATION',
        'BUILDING_REQUEST',
      ],
      { description: 'Indicates where in the loop logic did it error out.', default: undefined },
    ),
  ),
})

export const EnterpriseCrmEventbusProtoNextTaskSchema = t.Object(
  {
    combinedConditions: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoCombinedConditionSchema, {
        description:
          'Combined condition for this task to become an eligible next task. Each of these combined_conditions are joined with logical OR. DEPRECATED: use `condition`',
      }),
    ),
    condition: t.Optional(
      t.String({
        description: 'Standard filter expression for this task to become an eligible next task.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'User-provided description intended to give more business context about the next task edge or condition.',
      }),
    ),
    label: t.Optional(
      t.String({ description: 'User-provided label that is attached to this edge in the UI.' }),
    ),
    taskConfigId: t.Optional(t.String({ description: 'ID of the next task.' })),
    taskNumber: t.Optional(t.String({ description: 'Task number of the next task.' })),
  },
  {
    description:
      'The task that is next in line to be executed, if the condition specified evaluated to true.',
  },
)

export const EnterpriseCrmEventbusProtoNextTeardownTaskSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Required. Name of the next teardown task.' })) },
  {
    description:
      'The teardown task that is next in line to be executed. We support only sequential execution of teardown tasks (i.e. no branching).',
  },
)

export const EnterpriseCrmEventbusProtoNodeIdentifierSchema = t.Object(
  {
    elementIdentifier: t.Optional(t.String({ description: 'Configuration of the edge.' })),
    elementType: t.Optional(
      t.UnionEnum(['UNKNOWN_TYPE', 'TASK_CONFIG', 'TRIGGER_CONFIG'], {
        description: 'Destination node where the edge ends. It can only be a task config.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a node identifier (type + id). Next highest id: 3' },
)

export const EnterpriseCrmEventbusProtoNotificationSchema = t.Object({
  buganizerNotification: t.Optional(EnterpriseCrmEventbusProtoBuganizerNotificationSchema),
  emailAddress: t.Optional(EnterpriseCrmEventbusProtoAddressSchema),
  escalatorQueue: t.Optional(t.String()),
  pubsubTopic: t.Optional(t.String()),
  request: t.Optional(EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema),
})

export const EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema = t.Object({
  descriptivePhrase: t.Optional(
    t.String({ description: 'A short phrase to describe what this parameter contains.' }),
  ),
  helpText: t.Optional(
    t.String({
      description:
        'Detailed help text for this parameter containing information not provided elsewhere. For example, instructions on how to migrate from a deprecated parameter.',
    }),
  ),
  hideDefaultValue: t.Optional(
    t.Boolean({ description: 'Whether the default value is hidden in the UI.' }),
  ),
  inputDisplayOption: t.Optional(
    t.UnionEnum(['DEFAULT', 'STRING_MULTI_LINE', 'NUMBER_SLIDER', 'BOOLEAN_TOGGLE'], {
      default: undefined,
    }),
  ),
  isHidden: t.Optional(t.Boolean({ description: 'Whether this field is hidden in the UI.' })),
  label: t.Optional(t.String({ description: 'A user-friendly label for the parameter.' })),
  parameterNameOption: t.Optional(
    t.UnionEnum(
      [
        'DEFAULT_NOT_PARAMETER_NAME',
        'IS_PARAMETER_NAME',
        'KEY_IS_PARAMETER_NAME',
        'VALUE_IS_PARAMETER_NAME',
      ],
      { default: undefined },
    ),
  ),
  subSectionLabel: t.Optional(
    t.String({
      description:
        'A user-friendly label for subSection under which the parameter will be displayed.',
    }),
  ),
  uiPlaceholderText: t.Optional(
    t.String({
      description: 'Placeholder text which will appear in the UI input form for this parameter.',
    }),
  ),
})

export const EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema = t.Object({
  fullName: t.Optional(
    t.String({
      description:
        'The fully-qualified proto name. This message, for example, would be "enterprise.crm.eventbus.proto.ParamSpecEntry.ProtoDefinition".',
    }),
  ),
  path: t.Optional(
    t.String({
      description: "Path to the proto file that contains the message type's definition.",
    }),
  ),
})

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema = t.Object(
  {
    max: t.Optional(
      t.Number({ format: 'double', description: 'The inclusive maximum of the acceptable range.' }),
    ),
    min: t.Optional(
      t.Number({ format: 'double', description: 'The inclusive minimum of the acceptable range.' }),
    ),
  },
  { description: 'Range used to validate doubles and floats.' },
)

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema = t.Object(
  {
    max: t.Optional(t.String({ description: 'The inclusive maximum of the acceptable range.' })),
    min: t.Optional(t.String({ description: 'The inclusive minimum of the acceptable range.' })),
  },
  { description: 'Range used to validate longs and ints.' },
)

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema = t.Object(
  {
    exclusive: t.Optional(
      t.Boolean({
        description:
          'Whether the regex matcher is applied exclusively (if true, matching values will be rejected).',
      }),
    ),
    regex: t.Optional(t.String({ description: 'The regex applied to the input value(s).' })),
  },
  { description: 'Rule used to validate strings.' },
)

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema = t.Object({
  doubleRange: t.Optional(EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema),
  intRange: t.Optional(EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema),
  stringRegex: t.Optional(EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema),
})

export const EnterpriseCrmEventbusProtoParameterMapFieldSchema = t.Object(
  {
    literalValue: t.Optional(EnterpriseCrmEventbusProtoParameterValueTypeSchema),
    referenceKey: t.Optional(t.String({ description: 'Referencing one of the WF variables.' })),
  },
  { description: 'Field represents either the key or value in an entry.' },
)

export const EnterpriseCrmEventbusProtoParameterMapEntrySchema = t.Object(
  {
    key: t.Optional(EnterpriseCrmEventbusProtoParameterMapFieldSchema),
    value: t.Optional(EnterpriseCrmEventbusProtoParameterMapFieldSchema),
  },
  { description: 'Entry is a pair of key and value.' },
)

export const EnterpriseCrmEventbusProtoParameterMapSchema = t.Object(
  {
    entries: t.Optional(t.Array(EnterpriseCrmEventbusProtoParameterMapEntrySchema)),
    keyType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Option to specify key value type for all entries of the map. If provided then field types for all entries must conform to this.',
          default: undefined,
        },
      ),
    ),
    valueType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  },
  {
    description:
      'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
  },
)

export const EnterpriseCrmEventbusProtoScatterResponseSchema = t.Object({
  errorMsg: t.Optional(
    t.String({ description: 'The error message of the failure if applicable.' }),
  ),
  executionIds: t.Optional(
    t.Array(t.String(), {
      description: 'The execution ids of each Subworkflow fired by this scatter.',
    }),
  ),
  isSuccessful: t.Optional(
    t.Boolean({
      description:
        'If execution is sync, this is true if the execution passed and false if it failed. If the execution is async, this is true if the WF was fired off successfully, and false if it failed to execute. The success or failure of the subworkflows executed are not captured.',
    }),
  ),
  responseParams: t.Optional(
    t.Array(EnterpriseCrmEventbusProtoParameterEntrySchema, {
      description:
        'A list of all the response parameters in the aggregtorMap stored with the remapped key.',
    }),
  ),
  scatterElement: t.Optional(EnterpriseCrmEventbusProtoParameterValueTypeSchema),
})

export const EnterpriseCrmEventbusProtoSuccessPolicySchema = t.Object(
  {
    finalState: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'SUCCEEDED', 'SUSPENDED'], {
        description:
          'State to which the execution snapshot status will be set if the task succeeds.',
        default: undefined,
      }),
    ),
  },
  {
    description: 'Policy that dictates the behavior for the task after it completes successfully.',
  },
)

export const EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema = t.Object({
  emailAddress: t.Optional(t.String()),
  gaiaId: t.Optional(t.String()),
})

export const EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema = t.Object(
  {
    gaiaIdentity: t.Optional(EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema),
    googleGroup: t.Optional(EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema),
    loasRole: t.Optional(t.String()),
    mdbGroup: t.Optional(t.String()),
  },
  { description: 'LINT.IfChange' },
)

export const EnterpriseCrmEventbusProtoSuspensionExpirationSchema = t.Object({
  expireAfterMs: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Milliseconds after which the suspension expires, if no action taken.',
    }),
  ),
  liftWhenExpired: t.Optional(
    t.Boolean({
      description:
        'Whether the suspension will be REJECTED or LIFTED upon expiration. REJECTED is the default behavior.',
    }),
  ),
  remindAfterMs: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Milliseconds after which the previous suspension action reminder, if any, is sent using the selected notification option, for a suspension which is still PENDING_UNSPECIFIED.',
    }),
  ),
})

export const EnterpriseCrmEventbusProtoSuspensionConfigSchema = t.Object({
  customMessage: t.Optional(
    t.String({
      description:
        'Optional information to provide recipients of the suspension in addition to the resolution URL, typically containing relevant parameter values from the originating workflow.',
    }),
  ),
  notifications: t.Optional(t.Array(EnterpriseCrmEventbusProtoNotificationSchema)),
  suspensionExpiration: t.Optional(EnterpriseCrmEventbusProtoSuspensionExpirationSchema),
  whoMayResolve: t.Optional(
    t.Array(EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema, {
      description: 'Identities able to resolve this suspension.',
    }),
  ),
})

export const EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema = t.Object({
  resolvedBy: t.Optional(t.String()),
  resolvedByCpi: t.Optional(t.String()),
  timestamp: t.Optional(t.String()),
})

export const EnterpriseCrmEventbusProtoSuspensionResolutionInfoSchema = t.Object({
  audit: t.Optional(EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema),
  clientId: t.Optional(t.String({ description: 'The event data user sends as request.' })),
  cloudKmsConfig: t.Optional(EnterpriseCrmEventbusProtoCloudKmsConfigSchema),
  createdTimestamp: t.Optional(t.String({ description: 'Auto-generated.' })),
  encryptedSuspensionResolutionInfo: t.Optional(
    t.String({ format: 'byte', description: 'Encrypted SuspensionResolutionInfo' }),
  ),
  eventExecutionInfoId: t.Optional(
    t.String({ description: 'Required. ID of the associated execution.' }),
  ),
  externalTraffic: t.Optional(EnterpriseCrmEventbusProtoExternalTrafficSchema),
  lastModifiedTimestamp: t.Optional(t.String({ description: 'Auto-generated.' })),
  product: t.Optional(
    t.UnionEnum(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY'], {
      description:
        'Which Google product the suspension belongs to. If not set, the suspension belongs to Integration Platform by default.',
      default: undefined,
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['PENDING_UNSPECIFIED', 'REJECTED', 'LIFTED', 'CANCELED'], { default: undefined }),
  ),
  suspensionConfig: t.Optional(EnterpriseCrmEventbusProtoSuspensionConfigSchema),
  suspensionId: t.Optional(
    t.String({ description: 'Primary key for the SuspensionResolutionInfoTable.' }),
  ),
  taskNumber: t.Optional(
    t.String({ description: 'Required. Task number of the associated SuspensionTask.' }),
  ),
  workflowName: t.Optional(
    t.String({ description: 'Required. The name of the originating workflow.' }),
  ),
  wrappedDek: t.Optional(t.String({ format: 'byte', description: 'Wrapped dek' })),
})

export const EnterpriseCrmEventbusProtoTaskAlertConfigSchema = t.Object(
  {
    aggregationPeriod: t.Optional(
      t.String({
        description:
          'The period over which the metric value should be aggregated and evaluated. Format is , where integer should be a positive integer and unit should be one of (s,m,h,d,w) meaning (second, minute, hour, day, week).',
      }),
    ),
    alertDisabled: t.Optional(
      t.Boolean({
        description:
          'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this workflow alert.',
      }),
    ),
    alertName: t.Optional(
      t.String({
        description:
          'A name to identify this alert. This will be displayed in the alert subject. If set, this name should be unique in within the scope of the containing workflow.',
      }),
    ),
    clientId: t.Optional(
      t.String({
        description:
          "Client associated with this alert configuration. Must be a client enabled in one of the containing workflow's triggers.",
      }),
    ),
    durationThresholdMs: t.Optional(
      t.String({
        description:
          'Should be specified only for TASK_AVERAGE_DURATION and TASK_PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
      }),
    ),
    errorEnumList: t.Optional(EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema),
    metricType: t.Optional(
      t.UnionEnum(
        [
          'METRIC_TYPE_UNSPECIFIED',
          'TASK_ERROR_RATE',
          'TASK_WARNING_RATE',
          'TASK_RATE',
          'TASK_AVERAGE_DURATION',
          'TASK_PERCENTILE_DURATION',
        ],
        { default: undefined },
      ),
    ),
    numAggregationPeriods: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
      }),
    ),
    onlyFinalAttempt: t.Optional(
      t.Boolean({ description: 'Only count final task attempts, not retries.' }),
    ),
    playbookUrl: t.Optional(
      t.String({
        description: 'Link to a playbook for resolving the issue that triggered this alert.',
      }),
    ),
    thresholdType: t.Optional(
      t.UnionEnum(['UNSPECIFIED_THRESHOLD_TYPE', 'EXPECTED_MIN', 'EXPECTED_MAX'], {
        description:
          'The threshold type for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
        default: undefined,
      }),
    ),
    thresholdValue: t.Optional(EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema),
    warningEnumList: t.Optional(EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema),
  },
  {
    description:
      'Message to be used to configure alerting in the {@code TaskConfig} protos for tasks in an event.',
  },
)

export const EnterpriseCrmEventbusProtoTaskMetadataAdminSchema = t.Object(
  { googleGroupEmail: t.Optional(t.String()), userEmail: t.Optional(t.String()) },
  {
    description:
      'Admins are owners of a Task, and have all permissions on a particular task identified by the task name. By default, Eventbus periodically scans all task metadata and syncs (adds) any new admins defined here to Zanzibar.',
  },
)

export const EnterpriseCrmEventbusProtoTaskMetadataSchema = t.Object(
  {
    activeTaskName: t.Optional(
      t.String({
        description:
          'The new task name to replace the current task if it is deprecated. Otherwise, it is the same as the current task name.',
      }),
    ),
    admins: t.Optional(t.Array(EnterpriseCrmEventbusProtoTaskMetadataAdminSchema)),
    category: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    codeSearchLink: t.Optional(
      t.String({ description: 'The Code Search link to the Task Java file.' }),
    ),
    defaultJsonValidationOption: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED_JSON_VALIDATION_OPTION',
          'SKIP',
          'PRE_EXECUTION',
          'POST_EXECUTION',
          'PRE_POST_EXECUTION',
        ],
        {
          description:
            "Controls whether JSON workflow parameters are validated against provided schemas before and/or after this task's execution.",
          default: undefined,
        },
      ),
    ),
    defaultSpec: t.Optional(
      t.String({
        description:
          'Contains the initial configuration of the task with default values set. For now, The string should be compatible to an ASCII-proto format.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'In a few sentences, describe the purpose and usage of the task.' }),
    ),
    descriptiveName: t.Optional(
      t.String({
        description:
          'The string name to show on the task list on the Workflow editor screen. This should be a very short, one to two words name for the task. (e.g. "Send Mail")',
      }),
    ),
    docMarkdown: t.Optional(
      t.String({
        description: 'Snippet of markdown documentation to embed in the RHP for this task.',
      }),
    ),
    externalCategory: t.Optional(
      t.UnionEnum(['UNSPECIFIED_EXTERNAL_CATEGORY', 'CORE', 'CONNECTORS'], { default: undefined }),
    ),
    externalCategorySequence: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Sequence with which the task in specific category to be displayed in task discovery panel for external users.',
      }),
    ),
    externalDocHtml: t.Optional(
      t.String({ description: 'External-facing documention embedded in the RHP for this task.' }),
    ),
    externalDocLink: t.Optional(
      t.String({
        description: 'Doc link for external-facing documentation (separate from g3doc).',
      }),
    ),
    externalDocMarkdown: t.Optional(
      t.String({ description: 'DEPRECATED: Use external_doc_html.' }),
    ),
    g3DocLink: t.Optional(
      t.String({ description: 'URL to the associated G3 Doc for the task if available' }),
    ),
    iconLink: t.Optional(
      t.String({
        description:
          'URL to gstatic image icon for this task. This icon shows up on the task list panel along with the task name in the Workflow Editor screen. Use the 24p, 2x, gray color icon image format.',
      }),
    ),
    isDeprecated: t.Optional(
      t.Boolean({
        description: 'The deprecation status of the current task. Default value is false;',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The actual class name or the annotated name of the task. Task Author should initialize this field with value from the getName() method of the Task class.',
      }),
    ),
    standaloneExternalDocHtml: t.Optional(
      t.String({
        description:
          'External-facing documention for standalone IP in pantheon embedded in the RHP for this task. Non null only if different from external_doc_html',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['UNSPECIFIED_STATUS', 'DEFAULT_INACTIVE', 'ACTIVE'], {
        description:
          'Allows author to indicate if the task is ready to use or not. If not set, then it will default to INACTIVE.',
        default: undefined,
      }),
    ),
    system: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'A set of tags that pertain to a particular task. This can be used to improve the searchability of tasks with several names ("REST Caller" vs. "Call REST Endpoint") or to help users find tasks based on related words.',
      }),
    ),
  },
  { description: 'TaskMetadata are attributes that are associated to every common Task we have.' },
)

export const EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema = t.Object(
  {
    moduleId: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'ID of the config module.', default: undefined },
      ),
    ),
  },
  { description: 'Task author would use this type to configure a config module.' },
)

export const EnterpriseCrmEventbusProtoTaskUiConfigSchema = t.Object(
  {
    taskUiModuleConfigs: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema, {
        description: 'Configurations of included config modules.',
      }),
    ),
  },
  {
    description:
      'Task authors would use this type to configure the UI for a particular task by specifying what UI config modules should be included to compose the UI. Learn more about config module framework:',
  },
)

export const EnterpriseCrmEventbusProtoTeardownTaskConfigSchema = t.Object({
  creatorEmail: t.Optional(t.String({ description: "The creator's email address." })),
  name: t.Optional(
    t.String({
      description:
        'Required. Unique identifier of the teardown task within this Config. We use this field as the identifier to find next teardown tasks.',
    }),
  ),
  nextTeardownTask: t.Optional(EnterpriseCrmEventbusProtoNextTeardownTaskSchema),
  parameters: t.Optional(EnterpriseCrmEventbusProtoEventParametersSchema),
  properties: t.Optional(EnterpriseCrmEventbusProtoEventBusPropertiesSchema),
  teardownTaskImplementationClassName: t.Optional(
    t.String({ description: 'Required. Implementation class name.' }),
  ),
})

export const EnterpriseCrmEventbusProtoTeardownSchema = t.Object({
  teardownTaskConfigs: t.Optional(
    t.Array(EnterpriseCrmEventbusProtoTeardownTaskConfigSchema, { description: 'Required.' }),
  ),
})

export const EnterpriseCrmEventbusProtoTriggerCriteriaSchema = t.Object({
  condition: t.Optional(
    t.String({
      description:
        "Required. Standard filter expression, when true the workflow will be executed. If there's no trigger_criteria_task_implementation_class_name specified, the condition will be validated directly.",
    }),
  ),
  parameters: t.Optional(EnterpriseCrmEventbusProtoEventParametersSchema),
  triggerCriteriaTaskImplementationClassName: t.Optional(
    t.String({
      description:
        'Optional. Implementation class name. The class should implement the “TypedTask” interface.',
    }),
  ),
})

export const EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema = t.Object(
  {
    aggregationPeriod: t.Optional(
      t.String({
        description:
          'For an EXPECTED_MIN threshold, this aggregation_period must be lesser than 24 hours.',
      }),
    ),
    alertDisabled: t.Optional(
      t.Boolean({
        description:
          'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this workflow alert.',
      }),
    ),
    alertName: t.Optional(
      t.String({
        description:
          'A name to identify this alert. This will be displayed in the alert subject. If set, this name should be unique within the scope of the workflow.',
      }),
    ),
    clientId: t.Optional(
      t.String({ description: 'Client associated with this alert configuration.' }),
    ),
    durationThresholdMs: t.Optional(
      t.String({
        description:
          'Should be specified only for *AVERAGE_DURATION and *PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
      }),
    ),
    errorEnumList: t.Optional(EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema),
    metricType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    numAggregationPeriods: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
      }),
    ),
    onlyFinalAttempt: t.Optional(
      t.Boolean({
        description:
          'For either events or tasks, depending on the type of alert, count only final attempts, not retries.',
      }),
    ),
    playbookUrl: t.Optional(
      t.String({
        description: 'Link to a playbook for resolving the issue that triggered this alert.',
      }),
    ),
    thresholdType: t.Optional(
      t.UnionEnum(['UNSPECIFIED_THRESHOLD_TYPE', 'EXPECTED_MIN', 'EXPECTED_MAX'], {
        description:
          'The threshold type, whether lower(expected_min) or upper(expected_max), for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
        default: undefined,
      }),
    ),
    thresholdValue: t.Optional(EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema),
    warningEnumList: t.Optional(EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema),
  },
  {
    description:
      'Message to be used to configure custom alerting in the {@code EventConfig} protos for an event.',
  },
)

export const EnterpriseCrmEventbusStatsDimensionsSchema = t.Object({
  clientId: t.Optional(t.String()),
  enumFilterType: t.Optional(
    t.UnionEnum(['DEFAULT_INCLUSIVE', 'EXCLUSIVE'], {
      description: 'Whether to include or exclude the enums matching the regex.',
      default: undefined,
    }),
  ),
  errorEnumString: t.Optional(t.String()),
  retryAttempt: t.Optional(
    t.UnionEnum(['UNSPECIFIED', 'FINAL', 'RETRYABLE', 'CANCELED'], { default: undefined }),
  ),
  taskName: t.Optional(t.String()),
  taskNumber: t.Optional(t.String()),
  triggerId: t.Optional(
    t.String({
      description:
        'Stats have been or will be aggregated on set fields for any semantically-meaningful combination.',
    }),
  ),
  warningEnumString: t.Optional(t.String()),
  workflowId: t.Optional(t.String()),
  workflowName: t.Optional(t.String()),
})

export const EnterpriseCrmEventbusStatsSchema = t.Object(
  {
    dimensions: t.Optional(EnterpriseCrmEventbusStatsDimensionsSchema),
    durationInSeconds: t.Optional(
      t.Number({ format: 'double', description: 'Average duration in seconds.' }),
    ),
    errorRate: t.Optional(t.Number({ format: 'double', description: 'Average error rate.' })),
    qps: t.Optional(t.Number({ format: 'double', description: 'Queries per second.' })),
    warningRate: t.Optional(t.Number({ format: 'double', description: 'Average warning rate.' })),
  },
  { description: 'Stats for the requested dimensions: QPS, duration, and error/warning rate' },
)

export const EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema = t.Object({
  booleanValues: t.Optional(t.Array(t.Boolean())),
})

export const EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema = t.Object({
  doubleValues: t.Optional(t.Array(t.Number({ format: 'double' }))),
})

export const EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema = t.Object({
  intValues: t.Optional(t.Array(t.String())),
})

export const EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema = t.Object({
  protoValues: t.Optional(t.Array(t.Record(t.String(), t.Unknown()))),
})

export const EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema = t.Object({
  objectValue: t.Optional(t.String({ format: 'byte' })),
})

export const EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema = t.Object({
  stringValues: t.Optional(t.Array(t.String())),
})

export const EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema = t.Object(
  {
    booleanArray: t.Optional(EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema),
    booleanValue: t.Optional(t.Boolean()),
    doubleArray: t.Optional(EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema),
    doubleValue: t.Optional(t.Number({ format: 'double' })),
    intArray: t.Optional(EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema),
    intValue: t.Optional(t.String()),
    jsonValue: t.Optional(t.String()),
    protoArray: t.Optional(EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema),
    protoValue: t.Optional(t.Record(t.String(), t.Unknown())),
    serializedObjectValue: t.Optional(
      EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema,
    ),
    stringArray: t.Optional(EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema),
    stringValue: t.Optional(t.String()),
  },
  { description: 'To support various types of parameter values. Next available id: 14' },
)

export const EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema = t.Object(
  {
    dataType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Explicitly getting the type of the parameter.', default: undefined },
      ),
    ),
    key: t.Optional(
      t.String({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the workflow definition.',
      }),
    ),
    value: t.Optional(EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema),
  },
  { description: 'Key-value pair of EventBus parameters.' },
)

export const EnterpriseCrmFrontendsEventbusProtoEventParametersSchema = t.Object(
  {
    parameters: t.Optional(
      t.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same workflow execution.',
      }),
    ),
  },
  {
    description:
      'LINT.IfChange This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus. Please see',
  },
)

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema = t.Object({
  checkpointTaskNumber: t.Optional(
    t.String({
      description:
        'Indicates "right after which checkpoint task\'s execution" this snapshot is taken.',
    }),
  ),
  conditionResults: t.Optional(
    t.Array(EnterpriseCrmEventbusProtoConditionResultSchema, {
      description: 'All of the computed conditions that been calculated.',
    }),
  ),
  diffParams: t.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
  eventExecutionInfoId: t.Optional(
    t.String({ description: 'Points to the event execution info this snapshot belongs to.' }),
  ),
  eventExecutionSnapshotId: t.Optional(
    t.String({
      description: 'Auto-generated. Used as primary key for EventExecutionSnapshots table.',
    }),
  ),
  eventExecutionSnapshotMetadata: t.Optional(
    EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema,
  ),
  eventParams: t.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
  snapshotTime: t.Optional(t.String({ description: 'Indicates when this snapshot is taken.' })),
  taskExecutionDetails: t.Optional(
    t.Array(EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema, {
      description: 'All of the task execution details at the given point of time.',
    }),
  ),
  taskName: t.Optional(
    t.String({ description: 'The task name associated with this snapshot. Could be empty.' }),
  ),
})

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema = t.Object(
  {
    eventAttemptStats: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema),
    ),
    eventExecutionSnapshot: t.Optional(
      t.Array(EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema, {
        description:
          'After snapshot migration, this field will no longer be populated, but old execution snapshots will still be accessible.',
      }),
    ),
    eventExecutionState: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'ON_HOLD',
          'IN_PROCESS',
          'SUCCEEDED',
          'FAILED',
          'CANCELED',
          'RETRY_ON_HOLD',
          'SUSPENDED',
        ],
        { description: 'The execution state of this event.', default: undefined },
      ),
    ),
    eventRetriesFromBeginningCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Indicates the number of times the execution has restarted from the beginning.',
      }),
    ),
    logFilePath: t.Optional(
      t.String({ description: 'The log file path (aka. cns address) for this event.' }),
    ),
    networkAddress: t.Optional(
      t.String({
        description:
          'The network address (aka. bns address) that indicates where the event executor is running.',
      }),
    ),
    nextExecutionTime: t.Optional(
      t.String({
        description:
          'Next scheduled execution time in case the execution status was RETRY_ON_HOLD.',
      }),
    ),
    ryeLockUnheldCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Used internally and shouldn't be exposed to users. A counter for the cron job to record how many times this event is in in_process state but don't have a lock consecutively/",
      }),
    ),
  },
  {
    description:
      'Contains the details of the execution info of this event: this includes the tasks execution details plus the event execution statistics. Next available id: 10',
  },
)

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema = t.Object(
  {
    clientId: t.Optional(t.String({ description: 'The event data user sends as request.' })),
    createTime: t.Optional(t.String({ description: 'Auto-generated.' })),
    errorCode: t.Optional(CrmlogErrorCodeSchema),
    errors: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoErrorDetailSchema, {
        description:
          'Errors, warnings, and informationals associated with the workflow/task. The order in which the errors were added by the workflow/task is maintained.',
      }),
    ),
    eventExecutionDetails: t.Optional(
      EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema,
    ),
    eventExecutionInfoId: t.Optional(t.String({ description: 'Auto-generated primary key.' })),
    executionTraceInfo: t.Optional(EnterpriseCrmEventbusProtoExecutionTraceInfoSchema),
    lastModifiedTime: t.Optional(t.String({ description: 'Auto-generated.' })),
    postMethod: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'POST',
          'POST_TO_QUEUE',
          'SCHEDULE',
          'POST_BY_EVENT_CONFIG_ID',
          'POST_WITH_EVENT_DETAILS',
        ],
        { description: 'The ways user posts this event.', default: undefined },
      ),
    ),
    product: t.Optional(
      t.UnionEnum(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY'], {
        description:
          'Which Google product the execution_info belongs to. If not set, the execution_info belongs to Integration Platform by default.',
        default: undefined,
      }),
    ),
    requestId: t.Optional(
      t.String({ description: 'Optional. This is used to de-dup incoming request.' }),
    ),
    requestParams: t.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    responseParams: t.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    snapshotNumber: t.Optional(t.String({ description: 'Workflow snapshot number.' })),
    tenant: t.Optional(
      t.String({
        description:
          'Tenant this event is created. Used to reschedule the event to correct tenant.',
      }),
    ),
    triggerId: t.Optional(
      t.String({
        description:
          'The trigger id of the workflow trigger config. If both trigger_id and client_id is present, the workflow is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
      }),
    ),
    workflowId: t.Optional(
      t.String({ description: 'Required. Pointer to the workflow it is executing.' }),
    ),
    workflowName: t.Optional(t.String({ description: 'Name of the workflow.' })),
    workflowRetryBackoffIntervalSeconds: t.Optional(
      t.String({
        description:
          'Time interval in seconds to schedule retry of workflow in manifold when workflow is already running',
      }),
    ),
  },
  {
    description:
      'Contains all the execution details for a workflow instance. Next available id: 24',
  },
)

export const EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema = t.Object(
  {
    className: t.Optional(
      t.String({
        description:
          'The FQCN of the Java object this represents. A string, for example, would be "java.lang.String". If this is "java.lang.Object", the parameter can be of any type.',
      }),
    ),
    collectionElementClassName: t.Optional(
      t.String({
        description:
          'If it is a collection of objects, this would be the FCQN of every individual element in the collection. If this is "java.lang.Object", the parameter is a collection of any type.',
      }),
    ),
    config: t.Optional(EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema),
    dataType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The data type of the parameter.', default: undefined },
      ),
    ),
    defaultValue: t.Optional(EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema),
    isDeprecated: t.Optional(
      t.Boolean({
        description:
          'If set, this entry is deprecated, so further use of this parameter should be prohibited.',
      }),
    ),
    isOutput: t.Optional(t.Boolean()),
    jsonSchema: t.Optional(
      t.String({
        description: 'If the data_type is JSON_VALUE, then this will define its schema.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given task. These parameters must be predefined in the workflow definition.',
      }),
    ),
    protoDef: t.Optional(EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema),
    required: t.Optional(
      t.Boolean({
        description: 'If set, the user must provide an input value for this parameter.',
      }),
    ),
    validationRule: t.Optional(EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema),
  },
  { description: 'Key-value pair of EventBus task parameters. Next id: 13' },
)

export const EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema = t.Object({
  parameters: t.Optional(t.Array(EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema)),
})

export const EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema = t.Object(
  {
    literalValue: t.Optional(EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema),
    referenceKey: t.Optional(t.String({ description: 'Referencing one of the WF variables.' })),
  },
  { description: 'Field represents either the key or value in an entry.' },
)

export const EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema = t.Object(
  {
    key: t.Optional(EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema),
    value: t.Optional(EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema),
  },
  { description: 'Entry is a pair of key and value.' },
)

export const EnterpriseCrmFrontendsEventbusProtoParameterMapSchema = t.Object(
  {
    entries: t.Optional(t.Array(EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema)),
    keyType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Option to specify key value type for all entries of the map. If provided then field types for all entries must conform to this.',
          default: undefined,
        },
      ),
    ),
    valueType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  },
  {
    description:
      'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
  },
)

export const EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema = t.Object(
  {
    parameters: t.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    rollbackTaskImplementationClassName: t.Optional(
      t.String({
        description:
          'Required. This is the name of the task that needs to be executed upon rollback of this task.',
      }),
    ),
    taskNumbersToRollback: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. These are the tasks numbers of the tasks whose `rollback_strategy.rollback_task_implementation_class_name` needs to be executed upon failure of this task.',
      }),
    ),
  },
  { description: 'Next available id: 4' },
)

export const EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema = t.Object(
  {
    disabledForVpcSc: t.Optional(
      t.Boolean({ description: 'True if the task has conflict with vpcsc' }),
    ),
    metadata: t.Optional(EnterpriseCrmEventbusProtoTaskMetadataSchema),
    paramSpecs: t.Optional(EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema),
    stats: t.Optional(EnterpriseCrmEventbusStatsSchema),
    taskType: t.Optional(
      t.UnionEnum(['TASK', 'ASIS_TEMPLATE', 'IO_TEMPLATE'], {
        description: 'Defines the type of the task',
        default: undefined,
      }),
    ),
    uiConfig: t.Optional(EnterpriseCrmEventbusProtoTaskUiConfigSchema),
  },
  { description: "Contains a task's metadata and associated information. Next available id: 7" },
)

export const EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema = t.Object(
  {
    alertConfigs: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoTaskAlertConfigSchema, {
        description:
          'Alert configurations on error rate, warning rate, number of runs, durations, etc.',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'Auto-generated.' })),
    creatorEmail: t.Optional(
      t.String({
        description: "The creator's email address. Auto-generated from the user's email.",
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'User-provided description intended to give more business context about the task.',
      }),
    ),
    disableStrictTypeValidation: t.Optional(
      t.Boolean({
        description:
          'If this config contains a TypedTask, allow validation to succeed if an input is read from the output of another TypedTask whose output type is declared as a superclass of the requested input type. For instance, if the previous task declares an output of type Message, any task with this flag enabled will pass validation when attempting to read any proto Message type from the resultant Event parameter.',
      }),
    ),
    errorCatcherId: t.Optional(
      t.String({
        description:
          'Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
      }),
    ),
    externalTaskType: t.Optional(
      t.UnionEnum(['EXTERNAL_TASK_TYPE_UNSPECIFIED', 'NORMAL_TASK', 'ERROR_TASK'], {
        default: undefined,
      }),
    ),
    failurePolicy: t.Optional(EnterpriseCrmEventbusProtoFailurePolicySchema),
    incomingEdgeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of edges leading into this TaskConfig.',
      }),
    ),
    jsonValidationOption: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED_JSON_VALIDATION_OPTION',
          'SKIP',
          'PRE_EXECUTION',
          'POST_EXECUTION',
          'PRE_POST_EXECUTION',
        ],
        {
          description: 'If set, overrides the option configured in the Task implementation class.',
          default: undefined,
        },
      ),
    ),
    label: t.Optional(
      t.String({
        description: 'User-provided label that is attached to this TaskConfig in the UI.',
      }),
    ),
    lastModifiedTime: t.Optional(t.String({ description: 'Auto-generated.' })),
    nextTasks: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoNextTaskSchema, {
        description:
          'The set of tasks that are next in line to be executed as per the execution graph defined for the parent event, specified by `event_config_id`. Each of these next tasks are executed only if the condition associated with them evaluates to true.',
      }),
    ),
    nextTasksExecutionPolicy: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH'], {
        description:
          'The policy dictating the execution of the next set of tasks for the current task.',
        default: undefined,
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
        description: 'The customized parameters the user can pass to this task.',
      }),
    ),
    position: t.Optional(EnterpriseCrmEventbusProtoCoordinateSchema),
    precondition: t.Optional(
      t.String({
        description:
          'Optional. Standard filter expression evaluated before execution. Independent of other conditions and tasks. Can be used to enable rollout. e.g. "rollout(5)" will only allow 5% of incoming traffic to task.',
      }),
    ),
    preconditionLabel: t.Optional(
      t.String({
        description: 'Optional. User-provided label that is attached to precondition in the UI.',
      }),
    ),
    rollbackStrategy: t.Optional(EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema),
    successPolicy: t.Optional(EnterpriseCrmEventbusProtoSuccessPolicySchema),
    synchronousCallFailurePolicy: t.Optional(EnterpriseCrmEventbusProtoFailurePolicySchema),
    taskEntity: t.Optional(EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema),
    taskExecutionStrategy: t.Optional(
      t.UnionEnum(
        ['WHEN_ALL_SUCCEED', 'WHEN_ANY_SUCCEED', 'WHEN_ALL_TASKS_AND_CONDITIONS_SUCCEED'],
        {
          description: 'The policy dictating the execution strategy of this task.',
          default: undefined,
        },
      ),
    ),
    taskName: t.Optional(t.String({ description: 'The name for the task.' })),
    taskNumber: t.Optional(
      t.String({
        description:
          'REQUIRED: the identifier of this task within its parent event config, specified by the client. This should be unique among all the tasks belong to the same event config. We use this field as the identifier to find next tasks (via field `next_tasks.task_number`).',
      }),
    ),
    taskSpec: t.Optional(
      t.String({
        description:
          'A string template that allows user to configure task parameters (with either literal default values or tokens which will be resolved at execution time) for the task. It will eventually replace the old "parameters" field.',
      }),
    ),
    taskTemplateName: t.Optional(
      t.String({
        description: 'Used to define task-template name if task is of type task-template',
      }),
    ),
    taskType: t.Optional(
      t.UnionEnum(['TASK', 'ASIS_TEMPLATE', 'IO_TEMPLATE'], {
        description: 'Defines the type of the task',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The task configuration details. This is not the implementation of Task. There might be multiple TaskConfigs for the same Task.',
  },
)

export const EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema = t.Object(
  {
    alertConfig: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema, {
        description:
          'An alert threshold configuration for the [trigger + client + workflow] tuple. If these values are not specified in the trigger config, default values will be populated by the system. Note that there must be exactly one alert threshold configured per [client + trigger + workflow] when published.',
      }),
    ),
    cloudSchedulerConfig: t.Optional(EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema),
    description: t.Optional(
      t.String({
        description:
          'User-provided description intended to give more business context about the task.',
      }),
    ),
    enabledClients: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The list of client ids which are enabled to execute the workflow using this trigger. In other words, these clients have the workflow execution privledges for this trigger. For API trigger, the client id in the incoming request is validated against the list of enabled clients. For non-API triggers, one workflow execution is triggered on behalf of each enabled client.',
      }),
    ),
    errorCatcherId: t.Optional(
      t.String({
        description:
          'Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
      }),
    ),
    label: t.Optional(
      t.String({ description: 'The user created label for a particular trigger.' }),
    ),
    nextTasksExecutionPolicy: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH'], {
        description: 'Dictates how next tasks will be executed.',
        default: undefined,
      }),
    ),
    pauseWorkflowExecutions: t.Optional(
      t.Boolean({
        description:
          'Optional. If set to true, any upcoming requests for this trigger config will be paused and the executions will be resumed later when the flag is reset. The workflow to which this trigger config belongs has to be in ACTIVE status for the executions to be paused or resumed.',
      }),
    ),
    position: t.Optional(EnterpriseCrmEventbusProtoCoordinateSchema),
    properties: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Configurable properties of the trigger, not to be confused with workflow parameters. E.g. "name" is a property for API triggers and "subscription" is a property for Cloud Pubsub triggers.',
      }),
    ),
    startTasks: t.Optional(
      t.Array(EnterpriseCrmEventbusProtoNextTaskSchema, {
        description:
          'Set of tasks numbers from where the workflow execution is started by this trigger. If this is empty, then workflow is executed with default start tasks. In the list of start tasks, none of two tasks can have direct ancestor-descendant relationships (i.e. in a same workflow execution graph).',
      }),
    ),
    triggerCriteria: t.Optional(EnterpriseCrmEventbusProtoTriggerCriteriaSchema),
    triggerId: t.Optional(t.String({ description: 'The backend trigger ID.' })),
    triggerNumber: t.Optional(
      t.String({
        description:
          'Required. A number to uniquely identify each trigger config within the workflow on UI.',
      }),
    ),
    triggerType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  },
  { description: 'Configuration detail of a trigger. Next available id: 19' },
)

export const EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema = t.Recursive((Self) =>
  t.Object({
    attributes: t.Optional(EnterpriseCrmEventbusProtoAttributesSchema),
    children: t.Optional(
      t.Array(Self, {
        description:
          'Child parameters nested within this parameter. This field only applies to protobuf parameters',
      }),
    ),
    dataType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The data type of the parameter.', default: undefined },
      ),
    ),
    defaultValue: t.Optional(EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema),
    inOutType: t.Optional(
      t.UnionEnum(['IN_OUT_TYPE_UNSPECIFIED', 'IN', 'OUT', 'IN_OUT'], {
        description: 'Specifies the input/output type for the parameter.',
        default: undefined,
      }),
    ),
    isTransient: t.Optional(
      t.Boolean({ description: 'Whether this parameter is a transient parameter.' }),
    ),
    jsonSchema: t.Optional(
      t.String({
        description:
          'This schema will be used to validate runtime JSON-typed values of this parameter.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the workflow definition.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (without prefix) to be displayed in the UI for this parameter. E.g. if the key is "foo.bar.myName", then the name would be "myName".',
      }),
    ),
    producedBy: t.Optional(EnterpriseCrmEventbusProtoNodeIdentifierSchema),
    producer: t.Optional(t.String()),
    protoDefName: t.Optional(
      t.String({
        description: 'The name of the protobuf type if the parameter has a protobuf data type.',
      }),
    ),
    protoDefPath: t.Optional(
      t.String({
        description:
          'If the data type is of type proto or proto array, this field needs to be populated with the fully qualified proto name. This message, for example, would be "enterprise.crm.frontends.eventbus.proto.WorkflowParameterEntry".',
      }),
    ),
  }),
)

export const EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema = t.Object(
  {
    parameters: t.Optional(
      t.Array(EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema, {
        description:
          'Parameters are a part of Event and can be used to communiticate between different tasks that are part of the same workflow execution.',
      }),
    ),
  },
  {
    description:
      "LINT.IfChange This is the frontend version of WorkflowParameters. It's exactly like the backend version except that instead of flattening protobuf parameters and treating every field and subfield of a protobuf parameter as a separate parameter, the fields/subfields of a protobuf parameter will be nested as \"children\" (see 'children' field below) parameters of the parent parameter. Please refer to enterprise/crm/eventbus/proto/workflow_parameters.proto for more information about WorkflowParameters.",
  },
)

export const GoogleCloudConnectorsV1SecretSchema = t.Object(
  {
    secretVersion: t.Optional(
      t.String({
        description:
          'The resource name of the secret version in the format, format as: `projects/*/secrets/*/versions/*`.',
      }),
    ),
  },
  { description: 'Secret provides a reference to entries in Secret Manager.' },
)

export const GoogleCloudConnectorsV1ConfigVariableSchema = t.Object(
  {
    boolValue: t.Optional(t.Boolean({ description: 'Value is a bool.' })),
    intValue: t.Optional(t.String({ description: 'Value is an integer' })),
    key: t.Optional(t.String({ description: 'Key of the config variable.' })),
    secretValue: t.Optional(GoogleCloudConnectorsV1SecretSchema),
    stringValue: t.Optional(t.String({ description: 'Value is a string.' })),
  },
  {
    description:
      'ConfigVariable represents a configuration variable present in a Connection. or AuthConfig.',
  },
)

export const GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema = t.Object(
  {
    authCode: t.Optional(
      t.String({
        description: 'Authorization code to be exchanged for access and refresh tokens.',
      }),
    ),
    clientId: t.Optional(t.String({ description: 'Client ID for user-provided OAuth app.' })),
    clientSecret: t.Optional(GoogleCloudConnectorsV1SecretSchema),
    enablePkce: t.Optional(
      t.Boolean({
        description: 'Whether to enable PKCE when the user performs the auth code flow.',
      }),
    ),
    pkceVerifier: t.Optional(
      t.String({ description: 'PKCE verifier to be used during the auth code exchange.' }),
    ),
    redirectUri: t.Optional(
      t.String({ description: 'Redirect URI to be provided during the auth code exchange.' }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        description:
          'Scopes the connection will request when the user performs the auth code flow.',
      }),
    ),
  },
  {
    description:
      'Parameters to support Oauth 2.0 Auth Code Grant Authentication. See https://www.rfc-editor.org/rfc/rfc6749#section-1.3.1 for more details.',
  },
)

export const GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema = t.Object(
  {
    clientId: t.Optional(t.String({ description: 'The client identifier.' })),
    clientSecret: t.Optional(GoogleCloudConnectorsV1SecretSchema),
  },
  {
    description:
      'Parameters to support Oauth 2.0 Client Credentials Grant Authentication. See https://tools.ietf.org/html/rfc6749#section-1.3.4 for more details.',
  },
)

export const GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema = t.Object(
  {
    audience: t.Optional(t.String({ description: 'Value for the "aud" claim.' })),
    issuer: t.Optional(t.String({ description: 'Value for the "iss" claim.' })),
    subject: t.Optional(t.String({ description: 'Value for the "sub" claim.' })),
  },
  { description: 'JWT claims used for the jwt-bearer authorization grant.' },
)

export const GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema = t.Object(
  {
    clientKey: t.Optional(GoogleCloudConnectorsV1SecretSchema),
    jwtClaims: t.Optional(GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema),
  },
  {
    description:
      'Parameters to support JSON Web Token (JWT) Profile for Oauth 2.0 Authorization Grant based authentication. See https://tools.ietf.org/html/rfc7523 for more details.',
  },
)

export const GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema = t.Object(
  {
    certType: t.Optional(t.String({ description: 'Format of SSH Client cert.' })),
    sshClientCert: t.Optional(GoogleCloudConnectorsV1SecretSchema),
    sshClientCertPass: t.Optional(GoogleCloudConnectorsV1SecretSchema),
    username: t.Optional(t.String({ description: 'The user account used to authenticate.' })),
  },
  { description: 'Parameters to support Ssh public key Authentication.' },
)

export const GoogleCloudConnectorsV1AuthConfigUserPasswordSchema = t.Object(
  {
    password: t.Optional(GoogleCloudConnectorsV1SecretSchema),
    username: t.Optional(t.String({ description: 'Username.' })),
  },
  { description: 'Parameters to support Username and Password Authentication.' },
)

export const GoogleCloudConnectorsV1AuthConfigSchema = t.Object(
  {
    additionalVariables: t.Optional(
      t.Array(GoogleCloudConnectorsV1ConfigVariableSchema, {
        description: 'List containing additional auth configs.',
      }),
    ),
    authType: t.Optional(
      t.UnionEnum(
        [
          'AUTH_TYPE_UNSPECIFIED',
          'USER_PASSWORD',
          'OAUTH2_JWT_BEARER',
          'OAUTH2_CLIENT_CREDENTIALS',
          'SSH_PUBLIC_KEY',
          'OAUTH2_AUTH_CODE_FLOW',
        ],
        { description: 'The type of authentication configured.', default: undefined },
      ),
    ),
    oauth2AuthCodeFlow: t.Optional(GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema),
    oauth2ClientCredentials: t.Optional(
      GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema,
    ),
    oauth2JwtBearer: t.Optional(GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema),
    sshPublicKey: t.Optional(GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema),
    userPassword: t.Optional(GoogleCloudConnectorsV1AuthConfigUserPasswordSchema),
  },
  { description: 'AuthConfig defines details of a authentication type.' },
)

export const GoogleCloudConnectorsV1DestinationSchema = t.Object({
  host: t.Optional(t.String({ description: 'For publicly routable host.' })),
  port: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The port is the target port number that is accepted by the destination.',
    }),
  ),
  serviceAttachment: t.Optional(
    t.String({
      description: 'PSC service attachments. Format: projects/*/regions/*/serviceAttachments/*',
    }),
  ),
})

export const GoogleCloudConnectorsV1DestinationConfigSchema = t.Object(
  {
    destinations: t.Optional(
      t.Array(GoogleCloudConnectorsV1DestinationSchema, {
        description: 'The destinations for the key.',
      }),
    ),
    key: t.Optional(
      t.String({
        description: 'The key is the destination identifier that is supported by the Connector.',
      }),
    ),
  },
  { description: 'Define the Connectors target endpoint.' },
)

export const GoogleCloudConnectorsV1LockConfigSchema = t.Object(
  {
    locked: t.Optional(
      t.Boolean({ description: 'Indicates whether or not the connection is locked.' }),
    ),
    reason: t.Optional(t.String({ description: 'Describes why a connection is locked.' })),
  },
  {
    description:
      'Determines whether or no a connection is locked. If locked, a reason must be specified.',
  },
)

export const GoogleCloudConnectorsV1LogConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description: 'Enabled represents whether logging is enabled or not for a connection.',
      }),
    ),
  },
  { description: 'Log configuration for the connection.' },
)

export const GoogleCloudConnectorsV1NodeConfigSchema = t.Object(
  {
    maxNodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of nodes in the runtime nodes.',
      }),
    ),
    minNodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimum number of nodes in the runtime nodes.',
      }),
    ),
  },
  { description: 'Node configuration for the connection.' },
)

export const GoogleCloudConnectorsV1SslConfigSchema = t.Object(
  {
    additionalVariables: t.Optional(
      t.Array(GoogleCloudConnectorsV1ConfigVariableSchema, {
        description: 'Additional SSL related field values',
      }),
    ),
    clientCertType: t.Optional(
      t.UnionEnum(['CERT_TYPE_UNSPECIFIED', 'PEM'], {
        description: 'Type of Client Cert (PEM/JKS/.. etc.)',
        default: undefined,
      }),
    ),
    clientCertificate: t.Optional(GoogleCloudConnectorsV1SecretSchema),
    clientPrivateKey: t.Optional(GoogleCloudConnectorsV1SecretSchema),
    clientPrivateKeyPass: t.Optional(GoogleCloudConnectorsV1SecretSchema),
    privateServerCertificate: t.Optional(GoogleCloudConnectorsV1SecretSchema),
    serverCertType: t.Optional(
      t.UnionEnum(['CERT_TYPE_UNSPECIFIED', 'PEM'], {
        description: 'Type of Server Cert (PEM/JKS/.. etc.)',
        default: undefined,
      }),
    ),
    trustModel: t.Optional(
      t.UnionEnum(['PUBLIC', 'PRIVATE', 'INSECURE'], {
        description: 'Trust Model of the SSL connection',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['SSL_TYPE_UNSPECIFIED', 'TLS', 'MTLS'], {
        description: 'Controls the ssl type for the given connector version.',
        default: undefined,
      }),
    ),
    useSsl: t.Optional(t.Boolean({ description: 'Bool for enabling SSL' })),
  },
  { description: 'SSL Configuration of a connection' },
)

export const GoogleCloudConnectorsV1ConnectionStatusSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description.' })),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'CREATING',
          'ACTIVE',
          'INACTIVE',
          'DELETING',
          'UPDATING',
          'ERROR',
          'AUTHORIZATION_REQUIRED',
        ],
        { description: 'State.', default: undefined },
      ),
    ),
    status: t.Optional(
      t.String({ description: 'Status provides detailed information for the state.' }),
    ),
  },
  { description: 'ConnectionStatus indicates the state of the connection.' },
)

export const GoogleCloudConnectorsV1ConnectionSchema = t.Object(
  {
    authConfig: t.Optional(GoogleCloudConnectorsV1AuthConfigSchema),
    configVariables: t.Optional(
      t.Array(GoogleCloudConnectorsV1ConfigVariableSchema, {
        description:
          'Optional. Configuration for configuring the connection with an external system.',
      }),
    ),
    connectorVersion: t.Optional(
      t.String({
        description:
          'Required. Connector version on which the connection is created. The format is: projects/*/locations/*/providers/*/connectors/*/versions/* Only global location is supported for ConnectorVersion resource.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Created time.', readOnly: true }),
    ),
    description: t.Optional(t.String({ description: 'Optional. Description of the resource.' })),
    destinationConfigs: t.Optional(
      t.Array(GoogleCloudConnectorsV1DestinationConfigSchema, {
        description:
          "Optional. Configuration of the Connector's destination. Only accepted for Connectors that accepts user defined destination(s).",
      }),
    ),
    envoyImageLocation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. GCR location where the envoy image is stored. formatted like: gcr.io/{bucketName}/{imageName}',
        readOnly: true,
      }),
    ),
    imageLocation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. GCR location where the runtime image is stored. formatted like: gcr.io/{bucketName}/{imageName}',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
      }),
    ),
    lockConfig: t.Optional(GoogleCloudConnectorsV1LockConfigSchema),
    logConfig: t.Optional(GoogleCloudConnectorsV1LogConfigSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of the Connection. Format: projects/{project}/locations/{location}/connections/{connection}',
        readOnly: true,
      }),
    ),
    nodeConfig: t.Optional(GoogleCloudConnectorsV1NodeConfigSchema),
    serviceAccount: t.Optional(
      t.String({
        description: 'Optional. Service account needed for runtime plane to access GCP resources.',
      }),
    ),
    serviceDirectory: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of the Service Directory service name. Used for Private Harpoon to resolve the ILB address. e.g. "projects/cloud-connectors-e2e-testing/locations/us-central1/namespaces/istio-system/services/istio-ingressgateway-connectors"',
        readOnly: true,
      }),
    ),
    sslConfig: t.Optional(GoogleCloudConnectorsV1SslConfigSchema),
    status: t.ReadonlyOptional(GoogleCloudConnectorsV1ConnectionStatusSchema),
    suspended: t.Optional(
      t.Boolean({
        description: 'Optional. Suspended indicates if a user has suspended a connection or not.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Updated time.', readOnly: true }),
    ),
  },
  { description: 'Connection represents an instance of connector.' },
)

export const GoogleCloudIntegrationsV1alphaAccessTokenSchema = t.Object(
  {
    accessToken: t.Optional(
      t.String({
        description: 'The access token encapsulating the security identity of a process or thread.',
      }),
    ),
    accessTokenExpireTime: t.Optional(
      t.String({
        description: 'Required. The approximate time until the access token retrieved is valid.',
      }),
    ),
    refreshToken: t.Optional(
      t.String({
        description:
          'If the access token will expire, use the refresh token to obtain another access token.',
      }),
    ),
    refreshTokenExpireTime: t.Optional(
      t.String({ description: 'The approximate time until the refresh token retrieved is valid.' }),
    ),
    tokenType: t.Optional(
      t.String({
        description:
          'Only support "bearer" token in v1 as bearer token is the predominant type used with OAuth 2.0.',
      }),
    ),
  },
  {
    description:
      'The access token represents the authorization of a specific application to access specific parts of a user’s data.',
  },
)

export const GoogleCloudIntegrationsV1alphaAttemptStatsSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({ description: 'The end time of the event execution for current attempt.' }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          "The start time of the event execution for current attempt. This could be in the future if it's been scheduled.",
      }),
    ),
  },
  { description: 'Status for the execution attempt.' },
)

export const GoogleCloudIntegrationsV1alphaAuthTokenSchema = t.Object(
  {
    token: t.Optional(t.String({ description: 'The token for the auth type.' })),
    type: t.Optional(
      t.String({ description: 'Authentication type, e.g. "Basic", "Bearer", etc.' }),
    ),
  },
  {
    description:
      'The credentials to authenticate a user agent with a server that is put in HTTP Authorization request header.',
  },
)

export const GoogleCloudIntegrationsV1alphaJwtSchema = t.Object(
  {
    jwt: t.Optional(
      t.String({ description: 'The token calculated by the header, payload and signature.' }),
    ),
    jwtHeader: t.Optional(
      t.String({ description: 'Identifies which algorithm is used to generate the signature.' }),
    ),
    jwtPayload: t.Optional(
      t.String({
        description:
          'Contains a set of claims. The JWT specification defines seven Registered Claim Names which are the standard fields commonly included in tokens. Custom claims are usually also included, depending on the purpose of the token.',
      }),
    ),
    secret: t.Optional(t.String({ description: "User's pre-shared secret to sign the token." })),
  },
  {
    description:
      'Represents JSON web token(JWT), which is a compact, URL-safe means of representing claims to be transferred between two parties, enabling the claims to be digitally signed or integrity protected.',
  },
)

export const GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema = t.Object(
  { booleanValues: t.Optional(t.Array(t.Boolean(), { description: 'Boolean array.' })) },
  { description: 'This message only contains a field of boolean array.' },
)

export const GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema = t.Object(
  {
    doubleValues: t.Optional(
      t.Array(t.Number({ format: 'double' }), { description: 'Double number array.' }),
    ),
  },
  { description: 'This message only contains a field of double number array.' },
)

export const GoogleCloudIntegrationsV1alphaIntParameterArraySchema = t.Object(
  { intValues: t.Optional(t.Array(t.String(), { description: 'Integer array.' })) },
  { description: 'This message only contains a field of integer array.' },
)

export const GoogleCloudIntegrationsV1alphaStringParameterArraySchema = t.Object(
  { stringValues: t.Optional(t.Array(t.String(), { description: 'String array.' })) },
  { description: 'This message only contains a field of string array.' },
)

export const GoogleCloudIntegrationsV1alphaValueTypeSchema = t.Object(
  {
    booleanArray: t.Optional(GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema),
    booleanValue: t.Optional(t.Boolean({ description: 'Boolean.' })),
    doubleArray: t.Optional(GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema),
    doubleValue: t.Optional(t.Number({ format: 'double', description: 'Double Number.' })),
    intArray: t.Optional(GoogleCloudIntegrationsV1alphaIntParameterArraySchema),
    intValue: t.Optional(t.String({ description: 'Integer.' })),
    jsonValue: t.Optional(t.String({ description: 'Json.' })),
    stringArray: t.Optional(GoogleCloudIntegrationsV1alphaStringParameterArraySchema),
    stringValue: t.Optional(t.String({ description: 'String.' })),
  },
  { description: 'The type of the parameter.' },
)

export const GoogleCloudIntegrationsV1alphaParameterMapFieldSchema = t.Object(
  {
    literalValue: t.Optional(GoogleCloudIntegrationsV1alphaValueTypeSchema),
    referenceKey: t.Optional(
      t.String({ description: 'Referencing one of the Integration variables.' }),
    ),
  },
  { description: 'Field represents either the key or value in an entry.' },
)

export const GoogleCloudIntegrationsV1alphaParameterMapEntrySchema = t.Object(
  {
    key: t.Optional(GoogleCloudIntegrationsV1alphaParameterMapFieldSchema),
    value: t.Optional(GoogleCloudIntegrationsV1alphaParameterMapFieldSchema),
  },
  { description: 'Entry is a pair of key and value.' },
)

export const GoogleCloudIntegrationsV1alphaParameterMapSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaParameterMapEntrySchema, {
        description: 'A list of parameter map entries.',
      }),
    ),
    keyType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Option to specify key type for all entries of the map. If provided then field types for all entries must conform to this.',
          default: undefined,
        },
      ),
    ),
    valueType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Option to specify value type for all entries of the map. If provided then field types for all entries must conform to this.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
  },
)

export const GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema = t.Object(
  {
    accessToken: t.Optional(GoogleCloudIntegrationsV1alphaAccessTokenSchema),
    applyReauthPolicy: t.Optional(
      t.Boolean({
        description:
          'Indicates if the user has opted in Google Reauth Policy. If opted in, the refresh token will be valid for 20 hours, after which time users must re-authenticate in order to obtain a new one.',
      }),
    ),
    authCode: t.Optional(
      t.String({
        description: 'The Auth Code that is used to initially retrieve the access token.',
      }),
    ),
    authEndpoint: t.Optional(
      t.String({ description: 'The auth url endpoint to send the auth code request to.' }),
    ),
    authParams: t.Optional(GoogleCloudIntegrationsV1alphaParameterMapSchema),
    clientId: t.Optional(t.String({ description: "The client's id." })),
    clientSecret: t.Optional(t.String({ description: "The client's secret." })),
    requestType: t.Optional(
      t.UnionEnum(
        ['REQUEST_TYPE_UNSPECIFIED', 'REQUEST_BODY', 'QUERY_PARAMETERS', 'ENCODED_HEADER'],
        {
          description: 'Represent how to pass parameters to fetch access token',
          default: undefined,
        },
      ),
    ),
    scope: t.Optional(
      t.String({ description: 'A space-delimited list of requested scope permissions.' }),
    ),
    tokenEndpoint: t.Optional(
      t.String({ description: 'The token url endpoint to send the token request to.' }),
    ),
    tokenParams: t.Optional(GoogleCloudIntegrationsV1alphaParameterMapSchema),
  },
  {
    description:
      'The OAuth Type where the client sends request with the client id and requested scopes to auth endpoint. User sees a consent screen and auth code is received at specified redirect url afterwards. The auth code is then combined with the client id and secret and sent to the token endpoint in exchange for the access and refresh token. The refresh token can be used to fetch new access tokens.',
  },
)

export const GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema = t.Object(
  {
    accessToken: t.Optional(GoogleCloudIntegrationsV1alphaAccessTokenSchema),
    clientId: t.Optional(t.String({ description: "The client's ID." })),
    clientSecret: t.Optional(t.String({ description: "The client's secret." })),
    requestType: t.Optional(
      t.UnionEnum(
        ['REQUEST_TYPE_UNSPECIFIED', 'REQUEST_BODY', 'QUERY_PARAMETERS', 'ENCODED_HEADER'],
        {
          description: 'Represent how to pass parameters to fetch access token',
          default: undefined,
        },
      ),
    ),
    scope: t.Optional(
      t.String({ description: 'A space-delimited list of requested scope permissions.' }),
    ),
    tokenEndpoint: t.Optional(
      t.String({
        description:
          'The token endpoint is used by the client to obtain an access token by presenting its authorization grant or refresh token.',
      }),
    ),
    tokenParams: t.Optional(GoogleCloudIntegrationsV1alphaParameterMapSchema),
  },
  {
    description:
      "For client credentials grant, the client sends a POST request with grant_type as 'client_credentials' to the authorization server. The authorization server will respond with a JSON object containing the access token.",
  },
)

export const GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema = t.Object(
  {
    accessToken: t.Optional(GoogleCloudIntegrationsV1alphaAccessTokenSchema),
    clientId: t.Optional(t.String({ description: "The client's ID." })),
    clientSecret: t.Optional(t.String({ description: "The client's secret." })),
    password: t.Optional(t.String({ description: "The user's password." })),
    requestType: t.Optional(
      t.UnionEnum(
        ['REQUEST_TYPE_UNSPECIFIED', 'REQUEST_BODY', 'QUERY_PARAMETERS', 'ENCODED_HEADER'],
        {
          description: 'Represent how to pass parameters to fetch access token',
          default: undefined,
        },
      ),
    ),
    scope: t.Optional(
      t.String({ description: 'A space-delimited list of requested scope permissions.' }),
    ),
    tokenEndpoint: t.Optional(
      t.String({
        description:
          'The token endpoint is used by the client to obtain an access token by presenting its authorization grant or refresh token.',
      }),
    ),
    tokenParams: t.Optional(GoogleCloudIntegrationsV1alphaParameterMapSchema),
    username: t.Optional(t.String({ description: "The user's username." })),
  },
  {
    description:
      'For resource owner credentials grant, the client will ask the user for their authorization credentials (ususally a username and password) and send a POST request to the authorization server. The authorization server will respond with a JSON object containing the access token.',
  },
)

export const GoogleCloudIntegrationsV1alphaOidcTokenSchema = t.Object(
  {
    audience: t.Optional(
      t.String({
        description:
          'Audience to be used when generating OIDC token. The audience claim identifies the recipients that the JWT is intended for.',
      }),
    ),
    serviceAccountEmail: t.Optional(
      t.String({
        description: 'The service account email to be used as the identity for the token.',
      }),
    ),
    token: t.Optional(t.String({ description: 'ID token obtained for the service account' })),
    tokenExpireTime: t.Optional(
      t.String({ description: 'The approximate time until the token retrieved is valid.' }),
    ),
  },
  { description: 'OIDC Token' },
)

export const GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema = t.Object(
  {
    scope: t.Optional(
      t.String({ description: 'A space-delimited list of requested scope permissions.' }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description: 'Name of the service account that has the permission to make the request.',
      }),
    ),
  },
  {
    description:
      'Represents the service account which can be used to generate access token for authenticating the service call.',
  },
)

export const GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema = t.Object(
  {
    password: t.Optional(t.String({ description: 'Password to be used' })),
    username: t.Optional(t.String({ description: 'Username to be used' })),
  },
  { description: 'Username and password pair.' },
)

export const GoogleCloudIntegrationsV1alphaCredentialSchema = t.Object(
  {
    authToken: t.Optional(GoogleCloudIntegrationsV1alphaAuthTokenSchema),
    credentialType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Credential type associated with auth config.', default: undefined },
      ),
    ),
    jwt: t.Optional(GoogleCloudIntegrationsV1alphaJwtSchema),
    oauth2AuthorizationCode: t.Optional(
      GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema,
    ),
    oauth2ClientCredentials: t.Optional(
      GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema,
    ),
    oauth2ResourceOwnerCredentials: t.Optional(
      GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema,
    ),
    oidcToken: t.Optional(GoogleCloudIntegrationsV1alphaOidcTokenSchema),
    serviceAccountCredentials: t.Optional(
      GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema,
    ),
    usernameAndPassword: t.Optional(GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema),
  },
  { description: 'Defines parameters for a single, canonical credential.' },
)

export const GoogleCloudIntegrationsV1alphaAuthConfigSchema = t.Object(
  {
    certificateId: t.Optional(t.String({ description: 'Certificate id for client certificate' })),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the auth config is created.',
        readOnly: true,
      }),
    ),
    creatorEmail: t.Optional(
      t.String({
        description:
          "The creator's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      }),
    ),
    credentialType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Credential type of the encrypted credential.', default: undefined },
      ),
    ),
    decryptedCredential: t.Optional(GoogleCloudIntegrationsV1alphaCredentialSchema),
    description: t.Optional(t.String({ description: 'A description of the auth config.' })),
    displayName: t.Optional(t.String({ description: 'The name of the auth config.' })),
    encryptedCredential: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Auth credential encrypted by Cloud KMS. Can be decrypted as Credential with proper KMS key.',
      }),
    ),
    expiryNotificationDuration: t.Optional(
      t.Array(t.String(), {
        description:
          'User can define the time to receive notification after which the auth config becomes invalid. Support up to 30 days. Support granularity in hours.',
      }),
    ),
    lastModifierEmail: t.Optional(
      t.String({
        description:
          "The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the SFDC instance projects/{project}/locations/{location}/authConfigs/{authConfig}.',
      }),
    ),
    overrideValidTime: t.Optional(
      t.String({
        description:
          'User provided expiry time to override. For the example of Salesforce, username/password credentials can be valid for 6 months depending on the instance settings.',
      }),
    ),
    reason: t.Optional(t.String({ description: 'The reason / details of the current status.' })),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'VALID',
          'INVALID',
          'SOFT_DELETED',
          'EXPIRED',
          'UNAUTHORIZED',
          'UNSUPPORTED',
        ],
        { description: 'The status of the auth config.', default: undefined },
      ),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the auth config is modified.',
        readOnly: true,
      }),
    ),
    validTime: t.Optional(
      t.String({
        description:
          "The time until the auth config is valid. Empty or max value is considered the auth config won't expire.",
      }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['AUTH_CONFIG_VISIBILITY_UNSPECIFIED', 'PRIVATE', 'CLIENT_VISIBLE'], {
        description: 'The visibility of the auth config.',
        default: undefined,
      }),
    ),
  },
  { description: 'The AuthConfig resource use to hold channels and connection config data.' },
)

export const GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema = t.Object(
  {},
  { description: 'Request for cancelling an execution.' },
)

export const GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema = t.Object(
  {
    isCanceled: t.Optional(
      t.Boolean({ description: 'True if cancellation performed successfully' }),
    ),
  },
  { description: 'Response for cancelling an execution.' },
)

export const GoogleCloudIntegrationsV1alphaClientCertificateSchema = t.Object(
  {
    encryptedPrivateKey: t.Optional(
      t.String({
        description:
          'The ssl certificate encoded in PEM format. This string must include the begin header and end footer lines. For example, -----BEGIN CERTIFICATE----- MIICTTCCAbagAwIBAgIJAPT0tSKNxan/MA0GCSqGSIb3DQEBCwUAMCoxFzAVBgNV BAoTDkdvb2dsZSBURVNUSU5HMQ8wDQYDVQQDEwZ0ZXN0Q0EwHhcNMTUwMTAxMDAw MDAwWhcNMjUwMTAxMDAwMDAwWjAuMRcwFQYDVQQKEw5Hb29nbGUgVEVTVElORzET MBEGA1UEAwwKam9lQGJhbmFuYTCBnzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEA vDYFgMgxi5W488d9J7UpCInl0NXmZQpJDEHE4hvkaRlH7pnC71H0DLt0/3zATRP1 JzY2+eqBmbGl4/sgZKYv8UrLnNyQNUTsNx1iZAfPUflf5FwgVsai8BM0pUciq1NB xD429VFcrGZNucvFLh72RuRFIKH8WUpiK/iZNFkWhZ0CAwEAAaN3MHUwDgYDVR0P AQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMB Af8EAjAAMBkGA1UdDgQSBBCVgnFBCWgL/iwCqnGrhTPQMBsGA1UdIwQUMBKAEKey Um2o4k2WiEVA0ldQvNYwDQYJKoZIhvcNAQELBQADgYEAYK986R4E3L1v+Q6esBtW JrUwA9UmJRSQr0N5w3o9XzarU37/bkjOP0Fw0k/A6Vv1n3vlciYfBFaBIam1qRHr 5dMsYf4CZS6w50r7hyzqyrwDoyNxkLnd2PdcHT/sym1QmflsjEs7pejtnohO6N2H wQW6M0H7Zt8claGRla4fKkg= -----END CERTIFICATE-----',
      }),
    ),
    passphrase: t.Optional(
      t.String({
        description:
          "'passphrase' should be left unset if private key is not encrypted. Note that 'passphrase' is not the password for web server, but an extra layer of security to protected private key.",
      }),
    ),
    sslCertificate: t.Optional(
      t.String({
        description:
          'The ssl certificate encoded in PEM format. This string must include the begin header and end footer lines. For example, -----BEGIN CERTIFICATE----- MIICTTCCAbagAwIBAgIJAPT0tSKNxan/MA0GCSqGSIb3DQEBCwUAMCoxFzAVBgNV BAoTDkdvb2dsZSBURVNUSU5HMQ8wDQYDVQQDEwZ0ZXN0Q0EwHhcNMTUwMTAxMDAw MDAwWhcNMjUwMTAxMDAwMDAwWjAuMRcwFQYDVQQKEw5Hb29nbGUgVEVTVElORzET MBEGA1UEAwwKam9lQGJhbmFuYTCBnzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEA vDYFgMgxi5W488d9J7UpCInl0NXmZQpJDEHE4hvkaRlH7pnC71H0DLt0/3zATRP1 JzY2+eqBmbGl4/sgZKYv8UrLnNyQNUTsNx1iZAfPUflf5FwgVsai8BM0pUciq1NB xD429VFcrGZNucvFLh72RuRFIKH8WUpiK/iZNFkWhZ0CAwEAAaN3MHUwDgYDVR0P AQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMB Af8EAjAAMBkGA1UdDgQSBBCVgnFBCWgL/iwCqnGrhTPQMBsGA1UdIwQUMBKAEKey Um2o4k2WiEVA0ldQvNYwDQYJKoZIhvcNAQELBQADgYEAYK986R4E3L1v+Q6esBtW JrUwA9UmJRSQr0N5w3o9XzarU37/bkjOP0Fw0k/A6Vv1n3vlciYfBFaBIam1qRHr 5dMsYf4CZS6w50r7hyzqyrwDoyNxkLnd2PdcHT/sym1QmflsjEs7pejtnohO6N2H wQW6M0H7Zt8claGRla4fKkg= -----END CERTIFICATE-----',
      }),
    ),
  },
  { description: 'Contains client certificate information' },
)

export const GoogleCloudIntegrationsV1alphaCertificateSchema = t.Object(
  {
    certificateStatus: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'EXPIRED'], {
        description: 'Status of the certificate',
        default: undefined,
      }),
    ),
    credentialId: t.Optional(
      t.String({
        description:
          'Immutable. Credential id that will be used to register with trawler INTERNAL_ONLY',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the certificate' })),
    displayName: t.Optional(t.String({ description: 'Name of the certificate' })),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Auto generated primary key', readOnly: true }),
    ),
    rawCertificate: t.Optional(GoogleCloudIntegrationsV1alphaClientCertificateSchema),
    requestorId: t.Optional(
      t.String({
        description: 'Immutable. Requestor ID to be used to register certificate with trawler',
      }),
    ),
    validEndTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp after which certificate will expire',
        readOnly: true,
      }),
    ),
    validStartTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp after which certificate will be valid',
        readOnly: true,
      }),
    ),
  },
  { description: 'The certificate definition' },
)

export const GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'Required. A Cloud KMS key is a named object containing one or more key versions, along with metadata for the key. A key exists on exactly one key ring tied to a specific location.',
      }),
    ),
    keyVersion: t.Optional(
      t.String({
        description:
          "Optional. Each version of a key contains key material used for encryption or signing. A key's version is represented by an integer, starting at 1. To decrypt data or verify a signature, you must use the same key version that was used to encrypt or sign the data.",
      }),
    ),
    kmsLocation: t.Optional(
      t.String({ description: 'Required. Location name of the key ring, e.g. "us-west1".' }),
    ),
    kmsProjectId: t.Optional(
      t.String({
        description:
          "Optional. The gcp project id of the project where the kms key stored. If empty, the kms key is stored at the same project as customer's project and ecrypted with CMEK, otherwise, the kms key is stored in the tenant project and encrypted with GMEK",
      }),
    ),
    kmsRing: t.Optional(
      t.String({
        description:
          "Required. A key ring organizes keys in a specific Google Cloud location and allows you to manage access control on groups of keys. A key ring's name does not need to be unique across a Google Cloud project, but must be unique within a given location.",
      }),
    ),
  },
  { description: "Configuration information for Client's Cloud KMS information" },
)

export const GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema = t.Object(
  {
    bucket: t.Optional(t.String({ description: 'Cloud bucket name for the project.' })),
    enableCloudLogging: t.Optional(
      t.Boolean({
        description: 'This field determines whether the logs should be sent to cloud logging api',
      }),
    ),
  },
  { description: 'Config info for Cloud Logging' },
)

export const GoogleCloudIntegrationsV1alphaClientConfigSchema = t.Object(
  {
    billingType: t.Optional(
      t.UnionEnum(
        [
          'BILLING_TYPE_UNSPECIFIED',
          'BILLING_TYPE_APIGEE_TRIALS',
          'BILLING_TYPE_APIGEE_SUBSCRIPTION',
          'BILLING_TYPE_PAYG',
        ],
        { description: 'Indicates the billing type of the client', default: undefined },
      ),
    ),
    clientState: t.Optional(
      t.UnionEnum(['CLIENT_STATE_UNSPECIFIED', 'CLIENT_STATE_ACTIVE', 'CLIENT_STATE_DISABLED'], {
        description: 'Indicates the activity state the client',
        default: undefined,
      }),
    ),
    cloudKmsConfig: t.Optional(GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema),
    cloudLoggingConfig: t.Optional(GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema),
    createTime: t.Optional(
      t.String({ description: 'The timestamp when the client was first created.' }),
    ),
    description: t.Optional(
      t.String({ description: 'Description of what the client is used for' }),
    ),
    id: t.Optional(t.String({ description: 'Globally unique ID (project_id + region)' })),
    p4ServiceAccount: t.Optional(
      t.String({ description: 'The P4SA account associated with this client' }),
    ),
    projectId: t.Optional(
      t.String({ description: 'The GCP project id of the client associated with' }),
    ),
    region: t.Optional(t.String({ description: 'The region the client is linked to.' })),
  },
  { description: 'The configuration information for the Client' },
)

export const GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema = t.Object(
  {
    cronTab: t.Optional(
      t.String({ description: 'Required. The cron tab of cloud scheduler trigger.' }),
    ),
    errorMessage: t.Optional(
      t.String({
        description:
          'Optional. When the job was deleted from Pantheon UI, error_message will be populated when Get/List integrations',
      }),
    ),
    location: t.Optional(
      t.String({
        description: 'Required. The location where associated cloud scheduler job will be created',
      }),
    ),
    serviceAccountEmail: t.Optional(
      t.String({
        description:
          'Required. Service account used by Cloud Scheduler to trigger the integration at scheduled time',
      }),
    ),
  },
  { description: 'Cloud Scheduler Trigger configuration' },
)

export const GoogleCloudIntegrationsV1alphaConnectionSchemaMetadataSchema = t.Object(
  {
    actions: t.Optional(t.Array(t.String(), { description: 'List of actions.' })),
    entities: t.Optional(t.Array(t.String(), { description: 'List of entity names.' })),
  },
  { description: 'Metadata of runtime connection schema.' },
)

export const GoogleCloudIntegrationsV1alphaCoordinateSchema = t.Object(
  {
    x: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. X axis of the coordinate',
      }),
    ),
    y: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. Y axis of the coordinate',
      }),
    ),
  },
  { description: 'Configuration detail of coordinate, it used for UI' },
)

export const GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema = t.Object(
  {
    appsScriptProject: t.Optional(
      t.String({ description: 'The name of the Apps Script project to be created.' }),
    ),
    authConfigId: t.Optional(
      t.String({
        description:
          'The auth config id necessary to fetch the necessary credentials to create the project for external clients',
      }),
    ),
  },
  { description: 'Request for CreateAppsScriptProject rpc call.' },
)

export const GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema = t.Object(
  { projectId: t.Optional(t.String({ description: 'The created AppsScriptProject ID.' })) },
  { description: 'Response for CreateAppsScriptProject rpc call.' },
)

export const GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema = t.Object(
  {
    functionName: t.Optional(t.String({ description: 'The function name of CF to be created' })),
    functionRegion: t.Optional(
      t.String({ description: 'The function region of CF to be created' }),
    ),
    projectId: t.Optional(
      t.String({
        description: 'Indicates the id of the GCP project that the function will be created in.',
      }),
    ),
  },
  { description: 'Request for Creating Cloud Function rpc call.' },
)

export const GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema = t.Object(
  { triggerUrl: t.Optional(t.String({ description: 'The trigger url that will be returned' })) },
  { description: 'Response for Creating Cloud Function rpc call.' },
)

export const GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema = t.Object(
  {},
  { description: 'Request for the Deprovision rpc' },
)

export const GoogleCloudIntegrationsV1alphaDownloadExecutionResponseSchema = t.Object(
  { content: t.Optional(t.String({ description: 'The content of downloaded execution.' })) },
  { description: 'Response for downloading an execution.' },
)

export const GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema = t.Object(
  {
    content: t.Optional(
      t.String({ description: 'String representation of the integration version.' }),
    ),
  },
  { description: 'Response for DownloadIntegrationVersion.' },
)

export const GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema =
  t.Object(
    {
      regions: t.Optional(
        t.Array(t.String(), {
          description: 'All regions where Connector Platform is provisioned.',
        }),
      ),
    },
    { description: 'Response containing all provisioned regions for Connector Platform.' },
  )

export const GoogleCloudIntegrationsV1alphaNextTaskSchema = t.Object(
  {
    condition: t.Optional(
      t.String({
        description: 'Standard filter expression for this task to become an eligible next task.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'User-provided description intended to give additional business context about the task.',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'User-provided label that is attached to this edge in the UI.' }),
    ),
    taskConfigId: t.Optional(t.String({ description: 'ID of the next task.' })),
    taskId: t.Optional(t.String({ description: 'Task number of the next task.' })),
  },
  {
    description:
      'The task that is next in line to be executed, if the condition specified evaluated to true.',
  },
)

export const GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. User-provided description intended to give more business context about the error catcher config.',
      }),
    ),
    errorCatcherId: t.Optional(
      t.String({
        description:
          'Required. An error catcher id is string representation for the error catcher config. Within a workflow, error_catcher_id uniquely identifies an error catcher config among all error catcher configs for the workflow',
      }),
    ),
    errorCatcherNumber: t.Optional(
      t.String({
        description:
          'Required. A number to uniquely identify each error catcher config within the workflow on UI.',
      }),
    ),
    label: t.Optional(
      t.String({
        description: 'Optional. The user created label for a particular error catcher. Optional.',
      }),
    ),
    position: t.Optional(GoogleCloudIntegrationsV1alphaCoordinateSchema),
    startErrorTasks: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaNextTaskSchema, {
        description:
          'Required. The set of start tasks that are to be executed for the error catch flow',
      }),
    ),
  },
  { description: 'Configuration detail of a error catch task' },
)

export const GoogleCloudIntegrationsV1alphaEventParameterSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
      }),
    ),
    value: t.Optional(GoogleCloudIntegrationsV1alphaValueTypeSchema),
  },
  {
    description:
      'This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus.',
  },
)

export const GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema = t.Object(
  {
    doNotPropagateError: t.Optional(
      t.Boolean({
        description:
          'Optional. Flag to determine how to should propagate errors. If this flag is set to be true, it will not throw an exception. Instead, it will return a {@link ExecuteIntegrationsResponse} with an execution id and error messages as PostWithTriggerIdExecutionException in {@link EventParameters}. The flag is set to be false by default.',
      }),
    ),
    executionId: t.Optional(
      t.String({ description: 'Optional. The id of the ON_HOLD execution to be resumed.' }),
    ),
    inputParameters: t.Optional(
      t.Record(t.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
        description: 'Optional. Input parameters used by integration execution.',
      }),
    ),
    parameterEntries: t.Optional(
      t.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
        description:
          'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      }),
    ),
    parameters: t.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    requestId: t.Optional(
      t.String({
        description:
          'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
      }),
    ),
    triggerId: t.Optional(
      t.String({
        description:
          'Required. Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id). The trigger_id is in the format of `api_trigger/TRIGGER_NAME`.',
      }),
    ),
  },
  { description: 'The request for executing an integration.' },
)

export const GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema = t.Object(
  {
    eventParameters: t.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    executionFailed: t.Optional(
      t.Boolean({
        description: 'Is true if any execution in the integration failed. False otherwise.',
      }),
    ),
    executionId: t.Optional(
      t.String({
        description: 'The id of the execution corresponding to this run of integration.',
      }),
    ),
    outputParameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'OUTPUT parameters in format of Map. Where Key is the name of the parameter. Note: Name of the system generated parameters are wrapped by backtick(`) to distinguish them from the user defined parameters.',
      }),
    ),
    parameterEntries: t.Optional(
      t.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      }),
    ),
  },
  { description: 'The response for executing an integration.' },
)

export const GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema =
  t.Object(
    {
      executionAttempt: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'the execution attempt number this snapshot belongs to.',
        }),
      ),
      task: t.Optional(t.String({ description: 'the task name associated with this snapshot.' })),
      taskAttempt: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'the task attempt number this snapshot belongs to.',
        }),
      ),
      taskLabel: t.Optional(
        t.String({ description: 'the task label associated with this snapshot. Could be empty.' }),
      ),
      taskNumber: t.Optional(
        t.String({ description: 'The task number associated with this snapshot.' }),
      ),
    },
    { description: 'Metadata of the execution snapshot.' },
  )

export const GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema = t.Object(
  {
    taskAttemptStats: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaAttemptStatsSchema, {
        description: 'Status for the current task execution attempt.',
      }),
    ),
    taskExecutionState: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The execution state of this task.', default: undefined },
      ),
    ),
    taskNumber: t.Optional(
      t.String({ description: 'Pointer to the task config it used for execution.' }),
    ),
  },
  { description: 'Contains the details of the execution of this task.' },
)

export const GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema = t.Object(
  {
    checkpointTaskNumber: t.Optional(
      t.String({
        description: 'Indicates "after which checkpoint task\'s execution" this snapshot is taken.',
      }),
    ),
    executionSnapshotMetadata: t.Optional(
      GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema,
    ),
    params: t.Optional(
      t.Record(t.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
        description: 'Parameters used during the execution.',
      }),
    ),
    taskExecutionDetails: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema, {
        description: 'All of the task execution details at the given point of time.',
      }),
    ),
  },
  { description: 'Contains the snapshot of the execution for a given checkpoint.' },
)

export const GoogleCloudIntegrationsV1alphaExecutionDetailsSchema = t.Object(
  {
    attemptStats: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaAttemptStatsSchema, {
        description: 'List of Start and end time of the execution attempts.',
      }),
    ),
    executionSnapshots: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema, {
        description: 'List of snapshots taken during the execution.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'PENDING',
          'PROCESSING',
          'SUCCEEDED',
          'FAILED',
          'CANCELLED',
          'RETRY_ON_HOLD',
          'SUSPENDED',
        ],
        { description: 'Status of the execution.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Contains the details of the execution info: this includes the tasks execution details plus the event execution statistics.',
  },
)

export const GoogleCloudIntegrationsV1alphaExecutionSchema = t.Recursive((Self) =>
  t.Object(
    {
      createTime: t.ReadonlyOptional(
        t.String({ description: 'Output only. Created time of the execution.', readOnly: true }),
      ),
      directSubExecutions: t.Optional(
        t.Array(Self, { description: 'Direct sub executions of the following Execution.' }),
      ),
      eventExecutionDetails: t.Optional(EnterpriseCrmEventbusProtoEventExecutionDetailsSchema),
      executionDetails: t.Optional(GoogleCloudIntegrationsV1alphaExecutionDetailsSchema),
      executionMethod: t.Optional(
        t.UnionEnum(['EXECUTION_METHOD_UNSPECIFIED', 'POST', 'POST_TO_QUEUE', 'SCHEDULE'], {
          description: 'The ways user posts this event.',
          default: undefined,
        }),
      ),
      name: t.Optional(t.String({ description: 'Auto-generated primary key.' })),
      requestParameters: t.Optional(
        t.Record(t.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
          description: 'Event parameters come in as part of the request.',
        }),
      ),
      requestParams: t.Optional(
        t.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
          description: 'Event parameters come in as part of the request.',
        }),
      ),
      responseParameters: t.Optional(
        t.Record(t.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
          description: 'Event parameters returned as part of the response.',
        }),
      ),
      responseParams: t.Optional(
        t.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
          description: 'Event parameters come out as part of the response.',
        }),
      ),
      triggerId: t.Optional(
        t.String({
          description:
            'The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
        }),
      ),
      updateTime: t.ReadonlyOptional(
        t.String({
          description: 'Output only. Last modified time of the execution.',
          readOnly: true,
        }),
      ),
    },
    {
      description:
        'The Execution resource contains detailed information of an individual integration execution.',
    },
  ),
)

export const GoogleCloudIntegrationsV1alphaFailurePolicySchema = t.Object(
  {
    intervalTime: t.Optional(
      t.String({
        description:
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_INTEGRATION_WITH_BACKOFF. Defines the initial interval in seconds for backoff.',
      }),
    ),
    maxRetries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_INTEGRATION_WITH_BACKOFF. Defines the number of times the task will be retried if failed.',
      }),
    ),
    retryStrategy: t.Optional(
      t.UnionEnum(
        [
          'RETRY_STRATEGY_UNSPECIFIED',
          'IGNORE',
          'NONE',
          'FATAL',
          'FIXED_INTERVAL',
          'LINEAR_BACKOFF',
          'EXPONENTIAL_BACKOFF',
          'RESTART_INTEGRATION_WITH_BACKOFF',
        ],
        { description: 'Defines what happens to the task upon failure.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Policy that defines the task retry logic and failure type. If no FailurePolicy is defined for a task, all its dependent tasks will not be executed (i.e, a `retry_strategy` of NONE will be applied).',
  },
)

export const GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema = t.Object(
  {
    message: t.Optional(
      t.String({
        description: 'The message that notifies the user if the request succeeded or not.',
      }),
    ),
  },
  { description: 'Returns success or error message' },
)

export const GoogleCloudIntegrationsV1alphaProjectPropertiesSchema = t.Object(
  {
    ipEnablementState: t.Optional(
      t.UnionEnum(
        [
          'IP_ENABLEMENT_STATE_UNSPECIFIED',
          'IP_ENABLEMENT_STATE_STANDALONE',
          'IP_ENABLEMENT_STATE_APIGEE',
          'IP_ENABLEMENT_STATE_APIGEE_ENTITLED',
        ],
        {
          description: 'An enum value of what the enablement state is for the given project',
          default: undefined,
        },
      ),
    ),
    provisionedRegions: t.Optional(
      t.Array(t.String(), { description: 'A list of provisioned regions on the current project' }),
    ),
  },
  { description: 'Metadata information for the given project' },
)

export const GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema = t.Object(
  { properties: t.Optional(GoogleCloudIntegrationsV1alphaProjectPropertiesSchema) },
  { description: 'Response for the GetClientMetadata rpc' },
)

export const GoogleCloudIntegrationsV1alphaGetClientResponseSchema = t.Object(
  { client: t.Optional(GoogleCloudIntegrationsV1alphaClientConfigSchema) },
  { description: 'Response for the GetClient rpc' },
)

export const GoogleCloudIntegrationsV1alphaIntegrationSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'Required. If any integration version is published.' }),
    ),
    description: t.Optional(t.String({ description: 'Optional.' })),
    name: t.Optional(t.String({ description: 'Required. The resource name of the integration.' })),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Auto-generated.', readOnly: true }),
    ),
  },
  { description: 'The integration definition.' },
)

export const GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema = t.Object(
  {
    absolute: t.Optional(t.String({ description: 'Absolute value threshold.' })),
    percentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Percentage threshold.',
      }),
    ),
  },
  {
    description:
      'The threshold value of the metric, above or below which the alert should be triggered. See EventAlertConfig or TaskAlertConfig for the different alert metric types in each case. For the *RATE metrics, one or both of these fields may be set. Zero is the default value and can be left at that. For *PERCENTILE_DURATION metrics, one or both of these fields may be set, and also, the duration threshold value should be specified in the threshold_duration_ms member below. For *AVERAGE_DURATION metrics, these fields should not be set at all. A different member, threshold_duration_ms, must be set in the EventAlertConfig or the TaskAlertConfig.',
  },
)

export const GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema = t.Object(
  {
    aggregationPeriod: t.Optional(
      t.String({
        description:
          'The period over which the metric value should be aggregated and evaluated. Format is , where integer should be a positive integer and unit should be one of (s,m,h,d,w) meaning (second, minute, hour, day, week). For an EXPECTED_MIN threshold, this aggregation_period must be lesser than 24 hours.',
      }),
    ),
    alertThreshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
      }),
    ),
    disableAlert: t.Optional(
      t.Boolean({
        description:
          'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this integration alert.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Name of the alert. This will be displayed in the alert subject. If set, this name should be unique within the scope of the integration.',
      }),
    ),
    durationThreshold: t.Optional(
      t.String({
        description:
          'Should be specified only for *AVERAGE_DURATION and *PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
      }),
    ),
    metricType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of metric.', default: undefined },
      ),
    ),
    onlyFinalAttempt: t.Optional(
      t.Boolean({
        description:
          'For either events or tasks, depending on the type of alert, count only final attempts, not retries.',
      }),
    ),
    thresholdType: t.Optional(
      t.UnionEnum(['THRESHOLD_TYPE_UNSPECIFIED', 'EXPECTED_MIN', 'EXPECTED_MAX'], {
        description:
          'The threshold type, whether lower(expected_min) or upper(expected_max), for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
        default: undefined,
      }),
    ),
    thresholdValue: t.Optional(
      GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema,
    ),
  },
  {
    description:
      'Message to be used to configure custom alerting in the {@code EventConfig} protos for an event.',
  },
)

export const GoogleCloudIntegrationsV1alphaIntegrationParameterSchema = t.Object(
  {
    dataType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Type of the parameter.', default: undefined },
      ),
    ),
    defaultValue: t.Optional(GoogleCloudIntegrationsV1alphaValueTypeSchema),
    displayName: t.Optional(
      t.String({
        description:
          'The name (without prefix) to be displayed in the UI for this parameter. E.g. if the key is "foo.bar.myName", then the name would be "myName".',
      }),
    ),
    inputOutputType: t.Optional(
      t.UnionEnum(['IN_OUT_TYPE_UNSPECIFIED', 'IN', 'OUT', 'IN_OUT'], {
        description: 'Specifies the input/output type for the parameter.',
        default: undefined,
      }),
    ),
    isTransient: t.Optional(
      t.Boolean({ description: 'Whether this parameter is a transient parameter.' }),
    ),
    jsonSchema: t.Optional(
      t.String({
        description:
          'This schema will be used to validate runtime JSON-typed values of this parameter.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
      }),
    ),
    producer: t.Optional(
      t.String({
        description:
          'The identifier of the node (TaskConfig/TriggerConfig) this parameter was produced by, if it is a transient param or a copy of an input param.',
      }),
    ),
    searchable: t.Optional(t.Boolean({ description: 'Searchable in the execution log or not.' })),
  },
  {
    description:
      'Integration Parameter is defined in the integration config and are used to provide information about data types of the expected parameters and provide any default values if needed. They can also be used to add custom attributes. These are static in nature and should not be used for dynamic event definition.',
  },
)

export const GoogleCloudIntegrationsV1alphaSuccessPolicySchema = t.Object(
  {
    finalState: t.Optional(
      t.UnionEnum(['FINAL_STATE_UNSPECIFIED', 'SUCCEEDED', 'SUSPENDED'], {
        description:
          'State to which the execution snapshot status will be set if the task succeeds.',
        default: undefined,
      }),
    ),
  },
  {
    description: 'Policy that dictates the behavior for the task after it completes successfully.',
  },
)

export const GoogleCloudIntegrationsV1alphaTaskConfigSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. User-provided description intended to give additional business context about the task.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Optional. User-provided label that is attached to this TaskConfig in the UI.',
      }),
    ),
    errorCatcherId: t.Optional(
      t.String({
        description:
          'Optional. Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
      }),
    ),
    externalTaskType: t.Optional(
      t.UnionEnum(['EXTERNAL_TASK_TYPE_UNSPECIFIED', 'NORMAL_TASK', 'ERROR_TASK'], {
        description: 'Optional. External task type of the task',
        default: undefined,
      }),
    ),
    failurePolicy: t.Optional(GoogleCloudIntegrationsV1alphaFailurePolicySchema),
    jsonValidationOption: t.Optional(
      t.UnionEnum(
        [
          'JSON_VALIDATION_OPTION_UNSPECIFIED',
          'SKIP',
          'PRE_EXECUTION',
          'POST_EXECUTION',
          'PRE_POST_EXECUTION',
        ],
        {
          description:
            'Optional. If set, overrides the option configured in the Task implementation class.',
          default: undefined,
        },
      ),
    ),
    nextTasks: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaNextTaskSchema, {
        description:
          'Optional. The set of tasks that are next in line to be executed as per the execution graph defined for the parent event, specified by `event_config_id`. Each of these next tasks are executed only if the condition associated with them evaluates to true.',
      }),
    ),
    nextTasksExecutionPolicy: t.Optional(
      t.UnionEnum(['NEXT_TASKS_EXECUTION_POLICY_UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH'], {
        description:
          'Optional. The policy dictating the execution of the next set of tasks for the current task.',
        default: undefined,
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), GoogleCloudIntegrationsV1alphaEventParameterSchema, {
        description: 'Optional. The customized parameters the user can pass to this task.',
      }),
    ),
    position: t.Optional(GoogleCloudIntegrationsV1alphaCoordinateSchema),
    successPolicy: t.Optional(GoogleCloudIntegrationsV1alphaSuccessPolicySchema),
    synchronousCallFailurePolicy: t.Optional(GoogleCloudIntegrationsV1alphaFailurePolicySchema),
    task: t.Optional(t.String({ description: 'Optional. The name for the task.' })),
    taskExecutionStrategy: t.Optional(
      t.UnionEnum(
        [
          'TASK_EXECUTION_STRATEGY_UNSPECIFIED',
          'WHEN_ALL_SUCCEED',
          'WHEN_ANY_SUCCEED',
          'WHEN_ALL_TASKS_AND_CONDITIONS_SUCCEED',
        ],
        {
          description: 'Optional. The policy dictating the execution strategy of this task.',
          default: undefined,
        },
      ),
    ),
    taskId: t.Optional(
      t.String({
        description:
          'Required. The identifier of this task within its parent event config, specified by the client. This should be unique among all the tasks belong to the same event config. We use this field as the identifier to find next tasks (via field `next_tasks.task_id`).',
      }),
    ),
    taskTemplate: t.Optional(
      t.String({
        description: 'Optional. Used to define task-template name if task is of type task-template',
      }),
    ),
  },
  {
    description:
      'The task configuration details. This is not the implementation of Task. There might be multiple TaskConfigs for the same Task.',
  },
)

export const GoogleCloudIntegrationsV1alphaTriggerConfigSchema = t.Object(
  {
    alertConfig: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema, {
        description:
          'Optional. An alert threshold configuration for the [trigger + client + integration] tuple. If these values are not specified in the trigger config, default values will be populated by the system. Note that there must be exactly one alert threshold configured per [client + trigger + integration] when published.',
      }),
    ),
    cloudSchedulerConfig: t.Optional(GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema),
    description: t.Optional(
      t.String({
        description:
          'Optional. User-provided description intended to give additional business context about the task.',
      }),
    ),
    errorCatcherId: t.Optional(
      t.String({
        description:
          'Optional. Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
      }),
    ),
    label: t.Optional(
      t.String({ description: 'Optional. The user created label for a particular trigger.' }),
    ),
    nextTasksExecutionPolicy: t.Optional(
      t.UnionEnum(['NEXT_TASKS_EXECUTION_POLICY_UNSPECIFIED', 'RUN_ALL_MATCH', 'RUN_FIRST_MATCH'], {
        description: 'Optional. Dictates how next tasks will be executed.',
        default: undefined,
      }),
    ),
    position: t.Optional(GoogleCloudIntegrationsV1alphaCoordinateSchema),
    properties: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Configurable properties of the trigger, not to be confused with integration parameters. E.g. "name" is a property for API triggers and "subscription" is a property for Pub/sub triggers.',
      }),
    ),
    startTasks: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaNextTaskSchema, {
        description:
          'Optional. Set of tasks numbers from where the integration execution is started by this trigger. If this is empty, then integration is executed with default start tasks. In the list of start tasks, none of two tasks can have direct ancestor-descendant relationships (i.e. in a same integration execution graph).',
      }),
    ),
    triggerId: t.Optional(t.String({ description: 'Optional. The backend trigger ID.' })),
    triggerNumber: t.Optional(
      t.String({
        description:
          'Required. A number to uniquely identify each trigger config within the integration on UI.',
      }),
    ),
    triggerType: t.Optional(
      t.UnionEnum(
        [
          'TRIGGER_TYPE_UNSPECIFIED',
          'CRON',
          'API',
          'SFDC_CHANNEL',
          'CLOUD_PUBSUB_EXTERNAL',
          'SFDC_CDC_CHANNEL',
          'CLOUD_SCHEDULER',
        ],
        { description: 'Optional. Type of trigger', default: undefined },
      ),
    ),
  },
  { description: 'Configuration detail of a trigger.' },
)

export const GoogleCloudIntegrationsV1alphaIntegrationVersionSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Auto-generated.', readOnly: true }),
    ),
    databasePersistencePolicy: t.Optional(
      t.UnionEnum(['DATABASE_PERSISTENCE_POLICY_UNSPECIFIED', 'DATABASE_PERSISTENCE_DISABLED'], {
        description:
          'Optional. Flag to disable database persistence for execution data, including event execution info, execution export info, execution metadata index and execution param index.',
        default: undefined,
      }),
    ),
    description: t.Optional(t.String({ description: 'Optional. The integration description.' })),
    errorCatcherConfigs: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema, {
        description: "Optional. Error Catch Task configuration for the integration. It's optional.",
      }),
    ),
    integrationParameters: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaIntegrationParameterSchema, {
        description:
          'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
      }),
    ),
    integrationParametersInternal: t.Optional(
      EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema,
    ),
    lastModifierEmail: t.Optional(
      t.String({
        description:
          "Optional. The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      }),
    ),
    lockHolder: t.Optional(
      t.String({
        description:
          "Optional. The edit lock holder's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Auto-generated primary key.', readOnly: true }),
    ),
    origin: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UI', 'PIPER_V2', 'PIPER_V3', 'APPLICATION_IP_PROVISIONING'], {
        description: 'Optional. The origin that indicates where this integration is coming from.',
        default: undefined,
      }),
    ),
    parentTemplateId: t.Optional(
      t.String({
        description:
          'Optional. The id of the template which was used to create this integration_version.',
      }),
    ),
    runAsServiceAccount: t.Optional(
      t.String({
        description:
          'Optional. The run-as service account email, if set and auth config is not configured, that will be used to generate auth token to be used in Connector task, Rest caller task and Cloud function task.',
      }),
    ),
    snapshotNumber: t.Optional(
      t.String({
        description:
          'Optional. An increasing sequence that is set when a new snapshot is created. The last created snapshot can be identified by [workflow_name, org_id latest(snapshot_number)]. However, last created snapshot need not be same as the HEAD. So users should always use "HEAD" tag to identify the head.',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['INTEGRATION_STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'ARCHIVED', 'SNAPSHOT'], {
        description: 'Output only. User should not set it as an input.',
        readOnly: true,
        default: undefined,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['UNKNOWN', 'DRAFT', 'ACTIVE', 'ARCHIVED', 'SNAPSHOT'], {
        description: 'Output only. Generated by eventbus. User should not set it as an input.',
        readOnly: true,
        default: undefined,
      }),
    ),
    taskConfigs: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaTaskConfigSchema, {
        description:
          "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
      }),
    ),
    taskConfigsInternal: t.Optional(
      t.Array(EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema, {
        description:
          "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
      }),
    ),
    teardown: t.Optional(EnterpriseCrmEventbusProtoTeardownSchema),
    triggerConfigs: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaTriggerConfigSchema, {
        description: 'Optional. Trigger configurations.',
      }),
    ),
    triggerConfigsInternal: t.Optional(
      t.Array(EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema, {
        description: 'Optional. Trigger configurations.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Auto-generated.', readOnly: true }),
    ),
    userLabel: t.Optional(
      t.String({
        description:
          'Optional. A user-defined label that annotates an integration version. Typically, this is only set when the integration version is created.',
      }),
    ),
  },
  { description: 'The integration version definition.' },
)

export const GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema = t.Object(
  {
    suspensionResult: t.Optional(
      t.String({
        description:
          'User passed in suspension result and will be used to control workflow execution branching behavior by setting up corresponnding edge condition with suspension result. For example, if you want to lift the suspension, you can pass "Approved", or if you want to reject the suspension and terminate workfloe execution, you can pass "Rejected" and terminate the workflow execution with configuring the edge condition.',
      }),
    ),
  },
  { description: 'Request for lift Suspension' },
)

export const GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema = t.Object(
  {
    eventExecutionInfoId: t.Optional(
      t.String({ description: 'Execution Id that will be returned' }),
    ),
  },
  { description: 'Response of lift Suspense' },
)

export const GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema = t.Object(
  {
    scriptId: t.Optional(
      t.String({ description: 'The id of the Apps Script project to be linked.' }),
    ),
  },
  { description: 'Request for LinkAppsScriptProject rpc call.' },
)

export const GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema = t.Object(
  { scriptId: t.Optional(t.String({ description: 'The id of the linked Apps Script project.' })) },
  { description: 'Response for LinkAppsScriptProject rpc call.' },
)

export const GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema = t.Object(
  {
    authConfigs: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaAuthConfigSchema, {
        description: 'The list of AuthConfigs retrieved.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The token used to retrieve the next page of results.' }),
    ),
  },
  { description: 'Response to list AuthConfigs.' },
)

export const GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema = t.Object(
  {
    certificates: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaCertificateSchema, {
        description: 'The list of Certificates retrieved.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The token used to retrieve the next page of results.' }),
    ),
  },
  { description: 'Response to list Certificates.' },
)

export const GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema = t.Object(
  {
    connections: t.Optional(
      t.Array(GoogleCloudConnectorsV1ConnectionSchema, { description: 'Connections.' }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'Next page token.' })),
  },
  { description: 'Response containing Connections listed by region.' },
)

export const GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema = t.Object(
  {
    executionInfos: t.Optional(
      t.Array(EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema, {
        description: 'Required. The detailed information of requested executions.',
      }),
    ),
    executions: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaExecutionSchema, {
        description: 'The detailed information of requested executions',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The token used to retrieve the next page results.' }),
    ),
  },
  { description: 'Response for listing the integration execution data.' },
)

export const GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema = t.Object(
  {
    integrationVersions: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema, {
        description: 'The integrations which match the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    noPermission: t.Optional(
      t.Boolean({ description: 'Whether the user has no permission on the version or not.' }),
    ),
  },
  { description: 'Response for ListIntegrationVersions.' },
)

export const GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema = t.Object(
  {
    integrations: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaIntegrationSchema, {
        description: 'The integrations which match the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The next page token for the response.' })),
  },
  { description: 'Response for ListIntegrations.' },
)

export const GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema = t.Object(
  {
    action: t.Optional(t.String({ description: 'Name of the action.' })),
    inputSchema: t.Optional(t.String({ description: 'Input parameter schema for the action.' })),
    outputSchema: t.Optional(t.String({ description: 'Output parameter schema for the action.' })),
  },
  { description: 'Metadata of an action, including schemas for its inputs and outputs.' },
)

export const GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'Next page token.' })),
    runtimeActionSchemas: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema, {
        description: 'Runtime action schemas.',
      }),
    ),
  },
  { description: 'Response for listing RuntimeActionSchemas for a specific Connection.' },
)

export const GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema = t.Object(
  {
    arrayFieldSchema: t.Optional(
      t.String({ description: 'The above schema, but for an array of the associated entity.' }),
    ),
    entity: t.Optional(t.String({ description: 'Name of the entity.' })),
    fieldSchema: t.Optional(t.String({ description: 'List of fields in the entity.' })),
  },
  { description: 'Metadata of an entity, including a schema for its properties.' },
)

export const GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'Next page token.' })),
    runtimeEntitySchemas: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema, {
        description: 'Runtime entity schemas.',
      }),
    ),
  },
  { description: 'Response for listing RuntimeEntitySchemas for a specific Connection.' },
)

export const GoogleCloudIntegrationsV1alphaSfdcChannelSchema = t.Object(
  {
    channelTopic: t.Optional(
      t.String({
        description: 'The Channel topic defined by salesforce once an channel is opened',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time when the channel is created', readOnly: true }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the channel was deleted. Empty if not deleted.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'The description for this channel' })),
    displayName: t.Optional(
      t.String({ description: 'Client level unique name/alias to easily reference a channel.' }),
    ),
    isActive: t.Optional(
      t.Boolean({
        description:
          'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
      }),
    ),
    lastReplayId: t.Optional(t.String({ description: 'Last sfdc messsage replay id for channel' })),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the SFDC channel projects/{project}/locations/{location}/sfdcInstances/{sfdc_instance}/sfdcChannels/{sfdc_channel}.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the channel was last updated',
        readOnly: true,
      }),
    ),
  },
  { description: 'The SfdcChannel that points to a CDC or Platform Event Channel.' },
)

export const GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'The token used to retrieve the next page of results.' }),
    ),
    sfdcChannels: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaSfdcChannelSchema, {
        description: 'The list of SfdcChannels retrieved.',
      }),
    ),
  },
  { description: 'Response to list SfdcChannels.' },
)

export const GoogleCloudIntegrationsV1alphaSfdcInstanceSchema = t.Object(
  {
    authConfigId: t.Optional(
      t.Array(t.String(), {
        description: 'A list of AuthConfigs that can be tried to open the channel to SFDC',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time when the instance is created', readOnly: true }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the instance was deleted. Empty if not deleted.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'A description of the sfdc instance.' })),
    displayName: t.Optional(
      t.String({ description: 'User selected unique name/alias to easily reference an instance.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the SFDC instance projects/{project}/locations/{location}/sfdcInstances/{sfdcInstance}.',
      }),
    ),
    serviceAuthority: t.Optional(
      t.String({
        description:
          'URL used for API calls after authentication (the login authority is configured within the referenced AuthConfig).',
      }),
    ),
    sfdcOrgId: t.Optional(
      t.String({ description: 'The SFDC Org Id. This is defined in salesforce.' }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the instance was last updated',
        readOnly: true,
      }),
    ),
  },
  { description: 'The SfdcInstance resource use to hold channels and connection config data.' },
)

export const GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'The token used to retrieve the next page of results.' }),
    ),
    sfdcInstances: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema, {
        description: 'The list of SfdcInstances retrieved.',
      }),
    ),
  },
  { description: 'Response to list SfdcInstances.' },
)

export const GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema = t.Object(
  {
    expireTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time after which the suspension expires, if no action taken.',
        readOnly: true,
      }),
    ),
    liftWhenExpired: t.Optional(
      t.Boolean({
        description:
          'Whether the suspension will be REJECTED or LIFTED upon expiration. REJECTED is the default behavior.',
      }),
    ),
    remindTime: t.Optional(
      t.String({
        description:
          'Time after the previous suspension action reminder, if any, is sent using the selected notification option, for a suspension which is still PENDING_UNSPECIFIED.',
      }),
    ),
  },
  { description: 'Expiration configs for the approval request.' },
)

export const GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema = t.Object(
  {
    customMessage: t.Optional(t.String({ description: 'Information to provide for recipients.' })),
    emailAddresses: t.Optional(
      t.Array(t.String(), { description: 'Email addresses to send approval request to.' }),
    ),
    expiration: t.Optional(GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema),
  },
  { description: 'Configurations for approving the Suspension.' },
)

export const GoogleCloudIntegrationsV1alphaSuspensionAuditSchema = t.Object(
  {
    resolveTime: t.Optional(
      t.String({ description: 'Time at which this suspension was resolved.' }),
    ),
    resolver: t.Optional(
      t.String({ description: 'Email address of the person who resolved this suspension.' }),
    ),
  },
  { description: 'Contains when and by whom the suspension was resolved.' },
)

export const GoogleCloudIntegrationsV1alphaSuspensionSchema = t.Object(
  {
    approvalConfig: t.Optional(GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema),
    audit: t.Optional(GoogleCloudIntegrationsV1alphaSuspensionAuditSchema),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Auto-generated.', readOnly: true }),
    ),
    eventExecutionInfoId: t.Optional(
      t.String({ description: 'Required. ID of the associated execution.' }),
    ),
    integration: t.Optional(
      t.String({ description: 'Required. The name of the originating integration.' }),
    ),
    lastModifyTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Auto-generated.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({ description: 'Resource name for suspensions suspension/{suspension_id}' }),
    ),
    state: t.Optional(
      t.UnionEnum(['RESOLUTION_STATE_UNSPECIFIED', 'PENDING', 'REJECTED', 'LIFTED'], {
        description:
          'Required. State of this suspension, indicating what action a resolver has taken.',
        default: undefined,
      }),
    ),
    suspensionConfig: t.Optional(EnterpriseCrmEventbusProtoSuspensionConfigSchema),
    taskId: t.Optional(
      t.String({ description: 'Required. Task id of the associated SuspensionTask.' }),
    ),
  },
  { description: 'A record representing a suspension.' },
)

export const GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Token to retrieve the next page of results.' }),
    ),
    suspensions: t.Optional(
      t.Array(GoogleCloudIntegrationsV1alphaSuspensionSchema, {
        description:
          'The suspensions for the relevant execution which the caller has permissions to view and resolve.',
      }),
    ),
  },
  { description: 'Response for Suspensions.ListSuspensions.' },
)

export const GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema = t.Object(
  {
    cloudKmsConfig: t.Optional(GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema),
    createSampleWorkflows: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates if sample workflow should be created along with provisioning',
      }),
    ),
    provisionGmek: t.Optional(
      t.Boolean({ description: 'Optional. Indicates provision with GMEK or CMEK' }),
    ),
  },
  { description: 'Request for the Provision rpc' },
)

export const GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema = t.Object(
  {},
  { description: 'Request for PublishIntegrationVersion.' },
)

export const GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema = t.Object(
  {},
  { description: 'Response for PublishIntegrationVersion.' },
)

export const GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema = t.Object(
  { suspension: t.Optional(GoogleCloudIntegrationsV1alphaSuspensionSchema) },
  { description: 'Request for [Suspensions.ResolveSuspensions].' },
)

export const GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema = t.Object(
  {},
  { description: 'Response for Suspensions.ResolveSuspensions.' },
)

export const GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema = t.Object(
  {
    inputParameters: t.Optional(
      t.Record(t.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
        description: 'Optional. Input parameters used by integration execution.',
      }),
    ),
    parameterEntries: t.Optional(
      t.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      }),
    ),
    parameters: t.Optional(EnterpriseCrmEventbusProtoEventParametersSchema),
    requestId: t.Optional(
      t.String({
        description:
          'This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
      }),
    ),
    scheduleTime: t.Optional(
      t.String({
        description:
          'The time that the integration should be executed. If the time is less or equal to the current time, the integration is executed immediately.',
      }),
    ),
    triggerId: t.Optional(
      t.String({
        description:
          'Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id)',
      }),
    ),
  },
  { description: 'The request for scheduling an integration.' },
)

export const GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema = t.Object(
  {
    executionInfoIds: t.Optional(
      t.Array(t.String(), { description: 'The execution info id for the executed integrations.' }),
    ),
  },
  { description: 'The response for executing an integration.' },
)

export const GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema = t.Object(
  { cloudKmsConfig: t.Optional(GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema) },
  { description: 'Request for the SwitchEncryption rpc' },
)

export const GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema = t.Object(
  {},
  { description: 'Request for TakeoverEditLock.' },
)

export const GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema = t.Object(
  { integrationVersion: t.Optional(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema) },
  { description: 'Response for TakeoverEditLock.' },
)

export const GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema = t.Object(
  {
    clientId: t.Optional(
      t.String({
        description:
          'Required. This is used to identify the client on whose behalf the event will be executed.',
      }),
    ),
    deadlineSecondsTime: t.Optional(
      t.String({ description: 'Optional. custom deadline of the rpc' }),
    ),
    inputParameters: t.Optional(
      t.Record(t.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
        description: 'Optional. Input parameters used during integration execution.',
      }),
    ),
    integrationVersion: t.Optional(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema),
    parameters: t.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    testMode: t.Optional(
      t.Boolean({
        description:
          'Optional. Can be specified in the event request, otherwise false (default). If true, enables tasks with condition "test_mode = true". If false, disables tasks with condition "test_mode = true" if global test mode (set by platform) is also false {@link EventBusConfig}.',
      }),
    ),
    triggerId: t.Optional(
      t.String({
        description:
          'Required. The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
      }),
    ),
  },
  { description: 'The request for testing an integration.' },
)

export const GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema = t.Object(
  {
    eventParameters: t.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    executionFailed: t.Optional(
      t.Boolean({
        description: 'Is true if any execution in the integration failed. False otherwise.',
      }),
    ),
    executionId: t.Optional(
      t.String({
        description: 'The id of the execution corresponding to this run of integration.',
      }),
    ),
    parameterEntries: t.Optional(
      t.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
        description:
          'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      }),
    ),
  },
  { description: 'The response for testing an integration.' },
)

export const GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema = t.Object(
  {},
  { description: 'Request for UnpublishIntegrationVersion.' },
)

export const GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema = t.Object(
  {
    content: t.Optional(t.String({ description: 'The textproto of the integration_version.' })),
    fileFormat: t.Optional(
      t.UnionEnum(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML'], {
        description: 'File format for upload request.',
        default: undefined,
      }),
    ),
  },
  { description: 'Request for UploadIntegrationVersion.' },
)

export const GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema = t.Object(
  { integrationVersion: t.Optional(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema) },
  { description: 'Response for UploadIntegrationVersion.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
