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

export const CrmlogErrorCodeSchema = Type.Object(
  {
    commonErrorCode: Type.Optional(
      Type.Union([
        Type.Literal('COMMON_ERROR_CODE_UNSPECIFIED'),
        Type.Literal('INVALID_CREDENTIALS'),
        Type.Literal('REQUIRED_FIELDS_MISSING'),
        Type.Literal('INVALID_FIELDS'),
        Type.Literal('BACKEND'),
        Type.Literal('GENERAL'),
        Type.Literal('INTERNAL'),
        Type.Literal('IO_ERROR'),
        Type.Literal('NOT_FOUND'),
        Type.Literal('EVENT_BUS'),
        Type.Literal('ALREADY_EXISTS'),
        Type.Literal('CONCORD'),
        Type.Literal('CONVERSION'),
        Type.Literal('FLUME'),
        Type.Literal('PERMISSION'),
        Type.Literal('SALES_FORCE'),
        Type.Literal('SPANNER'),
        Type.Literal('UNIMPLEMENTED'),
        Type.Literal('RELTIO'),
        Type.Literal('WORKFLOW_NOT_FOUND'),
        Type.Literal('QUOTA_THROTTLED'),
        Type.Literal('QUOTA_ENQUEUED'),
        Type.Literal('INVALID_QUOTA_CONFIGURATION'),
        Type.Literal('TASK_NOT_FOUND'),
        Type.Literal('EXECUTION_TIMEOUT'),
        Type.Literal('INVALID_EVENT_EXECUTION_STATE'),
        Type.Literal('INVALID_ATTRIBUTE'),
        Type.Literal('MISSING_ATTRIBUTE'),
        Type.Literal('CLIENT_UNAUTHORIZED_FOR_WORKFLOW'),
        Type.Literal('INVALID_PARAMETER'),
        Type.Literal('MISSING_PARAMETER'),
        Type.Literal('UNAUTHROIZED_WORKFLOW_EDITOR_ACTION'),
        Type.Literal('FAILED_PRECONDITION'),
        Type.Literal('INVALID_CLIENT'),
        Type.Literal('MISSING_CLIENT'),
        Type.Literal('INVALID_WORKFLOW'),
        Type.Literal('MISSING_QUOTA_CONFIGURATION'),
        Type.Literal('UNHANDLED_TASK_ERROR'),
        Type.Literal('SCRIPT_TASK_RUNTIME_ERROR'),
        Type.Literal('RPC'),
        Type.Literal('INVALID_PROTO'),
        Type.Literal('UNHANDLED_EVENTBUS_ERROR'),
        Type.Literal('INVALID_TASK_STATE'),
        Type.Literal('TYPED_TASK_INVALID_INPUT_OPERATION'),
        Type.Literal('TYPED_TASK_INVALID_OUTPUT_OPERATION'),
        Type.Literal('VALIDATION_ERROR'),
        Type.Literal('RESUME_ERROR'),
        Type.Literal('APPS_SCRIPT_EXECUTION_ERROR'),
        Type.Literal('INVALID_VECTOR_USER'),
        Type.Literal('INFORMATICA'),
        Type.Literal('RETRYABLE_TASK_ERROR'),
        Type.Literal('INVALID_TENANT'),
        Type.Literal('WRONG_TENANT'),
        Type.Literal('INFORMATICA_BACKEND_UNAVAILABLE'),
        Type.Literal('RPC_PERMISSION_DENIED'),
        Type.Literal('SYNC_EVENTBUS_EXECUTION_TIMEOUT'),
        Type.Literal('ASYNC_EVENTBUS_EXECUTION_TIMEOUT'),
        Type.Literal('NOT_SUPPORTED_DATA_TYPE'),
        Type.Literal('UNSANITIZED_USER_INPUT'),
        Type.Literal('TRANSFORM_EXPRESSION_EVALUATION_ERROR'),
        Type.Literal('HTTP_EXCEPTION'),
        Type.Literal('EXECUTION_CANCELLED'),
      ]),
    ),
  },
  {
    ref: 'CrmlogErrorCode',
    description:
      'Registered ids for errors, as "oneof" enums. Each task or logical grouping of tasks may share the same enum.',
  },
)

export type CrmlogErrorCode = Static<typeof CrmlogErrorCodeSchema>

export const EnterpriseCrmEventbusAuthconfigAuthConfigTaskParamSchema = Type.Object(
  {
    allowedCredentialTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CREDENTIAL_TYPE_UNSPECIFIED'),
          Type.Literal('USERNAME_AND_PASSWORD'),
          Type.Literal('API_KEY'),
          Type.Literal('OAUTH2_AUTHORIZATION_CODE'),
          Type.Literal('OAUTH2_IMPLICIT'),
          Type.Literal('OAUTH2_CLIENT_CREDENTIALS'),
          Type.Literal('OAUTH2_RESOURCE_OWNER_CREDENTIALS'),
          Type.Literal('JWT'),
          Type.Literal('AUTH_TOKEN'),
          Type.Literal('SERVICE_ACCOUNT'),
          Type.Literal('CLIENT_CERTIFICATE_ONLY'),
          Type.Literal('OIDC_TOKEN'),
        ]),
        {
          description:
            'Defines the credential types to be supported as Task may restrict specific types to use, e.g. Cloud SQL Task will use username/password type only.',
        },
      ),
    ),
    allowedServiceAccountInContext: Type.Optional(Type.Boolean()),
    authConfigId: Type.Optional(Type.String({ description: 'UUID of the AuthConfig.' })),
    scope: Type.Optional(
      Type.String({ description: 'A space-delimited list of requested scope permissions.' }),
    ),
    useServiceAccountInContext: Type.Optional(Type.Boolean()),
  },
  { ref: 'EnterpriseCrmEventbusAuthconfigAuthConfigTaskParam' },
)

export type EnterpriseCrmEventbusAuthconfigAuthConfigTaskParam = Static<
  typeof EnterpriseCrmEventbusAuthconfigAuthConfigTaskParamSchema
>

export const EnterpriseCrmEventbusProtoTokenSchema = Type.Object(
  { name: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'EnterpriseCrmEventbusProtoToken' },
)

export type EnterpriseCrmEventbusProtoToken = Static<typeof EnterpriseCrmEventbusProtoTokenSchema>

export const EnterpriseCrmEventbusProtoAddressSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'Required.' })),
    name: Type.Optional(Type.String()),
    tokens: Type.Optional(Type.Array(EnterpriseCrmEventbusProtoTokenSchema)),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoAddress',
    description:
      'Email address along with optional name and tokens. These tokens will be substituted for the variables in the form of [{var_name}], where var_name could be any string of no more than 32 bytes.',
  },
)

export type EnterpriseCrmEventbusProtoAddress = Static<
  typeof EnterpriseCrmEventbusProtoAddressSchema
>

export const EnterpriseCrmEventbusProtoDoubleArraySchema = Type.Object(
  { values: Type.Optional(Type.Array(Type.Number())) },
  { ref: 'EnterpriseCrmEventbusProtoDoubleArray' },
)

export type EnterpriseCrmEventbusProtoDoubleArray = Static<
  typeof EnterpriseCrmEventbusProtoDoubleArraySchema
>

export const EnterpriseCrmEventbusProtoIntArraySchema = Type.Object(
  { values: Type.Optional(Type.Array(Type.String())) },
  { ref: 'EnterpriseCrmEventbusProtoIntArray' },
)

export type EnterpriseCrmEventbusProtoIntArray = Static<
  typeof EnterpriseCrmEventbusProtoIntArraySchema
>

export const EnterpriseCrmEventbusProtoStringArraySchema = Type.Object(
  { values: Type.Optional(Type.Array(Type.String())) },
  { ref: 'EnterpriseCrmEventbusProtoStringArray' },
)

export type EnterpriseCrmEventbusProtoStringArray = Static<
  typeof EnterpriseCrmEventbusProtoStringArraySchema
>

export const EnterpriseCrmEventbusProtoValueTypeSchema = Type.Object(
  {
    booleanValue: Type.Optional(Type.Boolean()),
    doubleArray: Type.Optional(EnterpriseCrmEventbusProtoDoubleArraySchema),
    doubleValue: Type.Optional(Type.Number()),
    intArray: Type.Optional(EnterpriseCrmEventbusProtoIntArraySchema),
    intValue: Type.Optional(Type.String()),
    protoValue: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
      ),
    ),
    stringArray: Type.Optional(EnterpriseCrmEventbusProtoStringArraySchema),
    stringValue: Type.Optional(Type.String()),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoValueType',
    description:
      'Used for define type for values. Currently supported value types include int, string, double, array, and any proto message.',
  },
)

export type EnterpriseCrmEventbusProtoValueType = Static<
  typeof EnterpriseCrmEventbusProtoValueTypeSchema
>

export const EnterpriseCrmLoggingGwsSanitizeOptionsSchema = Type.Object(
  {
    isAlreadySanitized: Type.Optional(
      Type.Boolean({
        description:
          'If true, the value has already been sanitized and needs no further sanitization. For instance, a D3 customer id is already an obfuscated entity and *might not* need further sanitization.',
      }),
    ),
    logType: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('GWS'),
          Type.Literal('GTS'),
          Type.Literal('ALL'),
        ]),
        { description: 'To which type(s) of logs the sanitize options apply.' },
      ),
    ),
    privacy: Type.Optional(
      Type.Union([
        Type.Literal('PRIVACY_TYPE_UNSPECIFIED'),
        Type.Literal('NOT_PII'),
        Type.Literal('PII'),
        Type.Literal('SPII'),
        Type.Literal('UNSURE'),
      ]),
    ),
    sanitizeType: Type.Optional(
      Type.Union([
        Type.Literal('SANITIZE_TYPE_UNSPECIFIED'),
        Type.Literal('SCRUB'),
        Type.Literal('ANONYMIZE'),
        Type.Literal('ANONYMIZE_LIMITED_REPEATABLE'),
        Type.Literal('OBFUSCATE'),
        Type.Literal('ENCRYPT'),
        Type.Literal('DO_NOT_SANITIZE'),
      ]),
    ),
  },
  {
    ref: 'EnterpriseCrmLoggingGwsSanitizeOptions',
    description:
      "Identifies whether a field contains, or may contain, PII or sensitive data, and how to sanitize the field if it does. If a field's privacy type cannot be determined then it is sanitized (e.g., scrubbed). The specific sanitizer implementation is determined by run-time configuration and environment options (e.g., prod vs. qa). next_id: 5",
  },
)

export type EnterpriseCrmLoggingGwsSanitizeOptions = Static<
  typeof EnterpriseCrmLoggingGwsSanitizeOptionsSchema
>

export const EnterpriseCrmLoggingGwsFieldLimitsSchema = Type.Object(
  {
    logAction: Type.Optional(
      Type.Union([
        Type.Literal('LOG_ACTION_UNSPECIFIED'),
        Type.Literal('DONT_LOG'),
        Type.Literal('LOG'),
      ]),
    ),
    logType: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('GWS'),
          Type.Literal('GTS'),
          Type.Literal('ALL'),
        ]),
        { description: 'To which type(s) of logs the limits apply.' },
      ),
    ),
    maxArraySize: Type.Optional(
      Type.Integer({
        description:
          'maximum array size. If the array exceds this size, the field (list) is truncated.',
      }),
    ),
    maxStringLength: Type.Optional(
      Type.Integer({
        description:
          'maximum string length. If the field exceeds this amount the field is shortened.',
      }),
    ),
    shortenerType: Type.Optional(
      Type.Union([
        Type.Literal('SHORTENER_TYPE_UNSPECIFIED'),
        Type.Literal('SHORTEN'),
        Type.Literal('HASH'),
        Type.Literal('SHORTEN_WITH_HASH'),
        Type.Literal('SHORTEN_EMAIL'),
        Type.Literal('SHORTEN_EMAIL_WITH_HASH'),
        Type.Literal('SHORTEN_DOMAIN'),
      ]),
    ),
  },
  {
    ref: 'EnterpriseCrmLoggingGwsFieldLimits',
    description:
      'Describes string and array limits when writing to logs. When a limit is exceeded the *shortener_type* describes how to shorten the field. next_id: 6',
  },
)

export type EnterpriseCrmLoggingGwsFieldLimits = Static<
  typeof EnterpriseCrmLoggingGwsFieldLimitsSchema
>

export const EnterpriseCrmEventbusProtoLogSettingsSchema = Type.Object(
  {
    logFieldName: Type.Optional(
      Type.String({
        description:
          'The name of corresponding logging field of the event property. If omitted, assumes the same name as the event property key.',
      }),
    ),
    sanitizeOptions: Type.Optional(EnterpriseCrmLoggingGwsSanitizeOptionsSchema),
    seedPeriod: Type.Optional(
      Type.Union([
        Type.Literal('SEED_PERIOD_UNSPECIFIED'),
        Type.Literal('DAY'),
        Type.Literal('WEEK'),
        Type.Literal('MONTH'),
      ]),
    ),
    seedScope: Type.Optional(
      Type.Union([
        Type.Literal('SEED_SCOPE_UNSPECIFIED'),
        Type.Literal('EVENT_NAME'),
        Type.Literal('TIME_PERIOD'),
        Type.Literal('PARAM_NAME'),
      ]),
    ),
    shorteningLimits: Type.Optional(EnterpriseCrmLoggingGwsFieldLimitsSchema),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoLogSettings',
    description:
      'The LogSettings define the logging attributes for an event property. These attributes are used to map the property to the parameter in the log proto. Also used to define scrubbing/truncation behavior and PII information.',
  },
)

export type EnterpriseCrmEventbusProtoLogSettings = Static<
  typeof EnterpriseCrmEventbusProtoLogSettingsSchema
>

export const EnterpriseCrmEventbusProtoAttributesSchema = Type.Object(
  {
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('EMAIL'),
          Type.Literal('URL'),
          Type.Literal('CURRENCY'),
          Type.Literal('TIMESTAMP'),
          Type.Literal('DOMAIN_NAME'),
        ],
        {
          description: 'Things like URL, Email, Currency, Timestamp (rather than string, int64...)',
        },
      ),
    ),
    defaultValue: Type.Optional(EnterpriseCrmEventbusProtoValueTypeSchema),
    isRequired: Type.Optional(
      Type.Boolean({
        description:
          'Required for event execution. The validation will be done by the event bus when the event is triggered.',
      }),
    ),
    isSearchable: Type.Optional(
      Type.Boolean({
        description:
          'Used to indicate if a ParameterEntry should be converted to ParamIndexes for ST-Spanner full-text search. DEPRECATED: use searchable.',
      }),
    ),
    logSettings: Type.Optional(EnterpriseCrmEventbusProtoLogSettingsSchema),
    searchable: Type.Optional(
      Type.Union([Type.Literal('UNSPECIFIED'), Type.Literal('YES'), Type.Literal('NO')]),
    ),
    taskVisibility: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of tasks that can view this property, if empty then all.',
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoAttributes',
    description:
      'Attributes are additional options that can be associated with each event property. For more information, see',
  },
)

export type EnterpriseCrmEventbusProtoAttributes = Static<
  typeof EnterpriseCrmEventbusProtoAttributesSchema
>

export const EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema = Type.Object(
  {
    enumStrings: Type.Optional(Type.Array(Type.String())),
    filterType: Type.Optional(
      Type.Union([Type.Literal('DEFAULT_INCLUSIVE'), Type.Literal('EXCLUSIVE')]),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumList',
    description: 'List of error enums for alerts.',
  },
)

export type EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumList = Static<
  typeof EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema
>

export const EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema = Type.Object(
  { absolute: Type.Optional(Type.String()), percentage: Type.Optional(Type.Integer()) },
  {
    ref: 'EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValue',
    description:
      'The threshold value of the metric, above or below which the alert should be triggered. See EventAlertConfig or TaskAlertConfig for the different alert metric types in each case. For the *RATE metrics, one or both of these fields may be set. Zero is the default value and can be left at that. For *PERCENTILE_DURATION metrics, one or both of these fields may be set, and also, the duration threshold value should be specified in the threshold_duration_ms member below. For *AVERAGE_DURATION metrics, these fields should not be set at all. A different member, threshold_duration_ms, must be set in the EventAlertConfig or the TaskAlertConfig.',
  },
)

export type EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValue = Static<
  typeof EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema
>

export const EnterpriseCrmEventbusProtoBaseFunctionSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('NOW_IN_MILLIS'),
        Type.Literal('INT_LIST'),
        Type.Literal('ENVIRONMENT'),
        Type.Literal('GET_EXECUTION_ID'),
        Type.Literal('GET_INTEGRATION_NAME'),
        Type.Literal('GET_REGION'),
        Type.Literal('GET_UUID'),
        Type.Literal('GET_PROJECT_ID'),
      ]),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoBaseFunction' },
)

export type EnterpriseCrmEventbusProtoBaseFunction = Static<
  typeof EnterpriseCrmEventbusProtoBaseFunctionSchema
>

export const EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('GET'),
        Type.Literal('APPEND'),
        Type.Literal('SIZE'),
        Type.Literal('TO_SET'),
        Type.Literal('APPEND_ALL'),
        Type.Literal('TO_JSON'),
        Type.Literal('SET'),
        Type.Literal('REMOVE'),
        Type.Literal('REMOVE_AT'),
        Type.Literal('CONTAINS'),
        Type.Literal('FOR_EACH'),
        Type.Literal('FILTER'),
      ]),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoBooleanArrayFunction' },
)

export type EnterpriseCrmEventbusProtoBooleanArrayFunction = Static<
  typeof EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoBooleanFunctionSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('TO_JSON'),
        Type.Literal('NOT'),
        Type.Literal('AND'),
        Type.Literal('NAND'),
        Type.Literal('OR'),
        Type.Literal('XOR'),
        Type.Literal('NOR'),
        Type.Literal('XNOR'),
        Type.Literal('TO_STRING'),
        Type.Literal('EQUALS'),
      ]),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoBooleanFunction' },
)

export type EnterpriseCrmEventbusProtoBooleanFunction = Static<
  typeof EnterpriseCrmEventbusProtoBooleanFunctionSchema
>

export const EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('GET'),
        Type.Literal('APPEND'),
        Type.Literal('SIZE'),
        Type.Literal('SUM'),
        Type.Literal('AVG'),
        Type.Literal('MAX'),
        Type.Literal('MIN'),
        Type.Literal('TO_SET'),
        Type.Literal('APPEND_ALL'),
        Type.Literal('TO_JSON'),
        Type.Literal('SET'),
        Type.Literal('REMOVE'),
        Type.Literal('REMOVE_AT'),
        Type.Literal('CONTAINS'),
        Type.Literal('FOR_EACH'),
        Type.Literal('FILTER'),
      ]),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoDoubleArrayFunction' },
)

export type EnterpriseCrmEventbusProtoDoubleArrayFunction = Static<
  typeof EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoDoubleFunctionSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('TO_JSON'),
        Type.Literal('TO_STRING'),
        Type.Literal('ADD'),
        Type.Literal('SUBTRACT'),
        Type.Literal('MULTIPLY'),
        Type.Literal('DIVIDE'),
        Type.Literal('EXPONENT'),
        Type.Literal('ROUND'),
        Type.Literal('FLOOR'),
        Type.Literal('CEIL'),
        Type.Literal('GREATER_THAN'),
        Type.Literal('LESS_THAN'),
        Type.Literal('EQUALS'),
        Type.Literal('GREATER_THAN_EQUALS'),
        Type.Literal('LESS_THAN_EQUALS'),
        Type.Literal('MOD'),
      ]),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoDoubleFunction' },
)

export type EnterpriseCrmEventbusProtoDoubleFunction = Static<
  typeof EnterpriseCrmEventbusProtoDoubleFunctionSchema
>

export const EnterpriseCrmEventbusProtoIntArrayFunctionSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('GET'),
        Type.Literal('APPEND'),
        Type.Literal('SIZE'),
        Type.Literal('SUM'),
        Type.Literal('AVG'),
        Type.Literal('MAX'),
        Type.Literal('MIN'),
        Type.Literal('TO_SET'),
        Type.Literal('APPEND_ALL'),
        Type.Literal('TO_JSON'),
        Type.Literal('SET'),
        Type.Literal('REMOVE'),
        Type.Literal('REMOVE_AT'),
        Type.Literal('CONTAINS'),
        Type.Literal('FOR_EACH'),
        Type.Literal('FILTER'),
      ]),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoIntArrayFunction' },
)

export type EnterpriseCrmEventbusProtoIntArrayFunction = Static<
  typeof EnterpriseCrmEventbusProtoIntArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoIntFunctionSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('ADD'),
        Type.Literal('SUBTRACT'),
        Type.Literal('MULTIPLY'),
        Type.Literal('DIVIDE'),
        Type.Literal('EXPONENT'),
        Type.Literal('GREATER_THAN_EQUAL_TO'),
        Type.Literal('GREATER_THAN'),
        Type.Literal('LESS_THAN_EQUAL_TO'),
        Type.Literal('LESS_THAN'),
        Type.Literal('TO_DOUBLE'),
        Type.Literal('TO_STRING'),
        Type.Literal('EQUALS'),
        Type.Literal('TO_JSON'),
        Type.Literal('MOD'),
        Type.Literal('EPOCH_TO_HUMAN_READABLE_TIME'),
      ]),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoIntFunction' },
)

export type EnterpriseCrmEventbusProtoIntFunction = Static<
  typeof EnterpriseCrmEventbusProtoIntFunctionSchema
>

export const EnterpriseCrmEventbusProtoJsonFunctionSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('GET_PROPERTY'),
        Type.Literal('GET_ELEMENT'),
        Type.Literal('APPEND_ELEMENT'),
        Type.Literal('SIZE'),
        Type.Literal('SET_PROPERTY'),
        Type.Literal('FLATTEN'),
        Type.Literal('FLATTEN_ONCE'),
        Type.Literal('MERGE'),
        Type.Literal('TO_STRING'),
        Type.Literal('TO_INT'),
        Type.Literal('TO_DOUBLE'),
        Type.Literal('TO_BOOLEAN'),
        Type.Literal('TO_PROTO'),
        Type.Literal('TO_STRING_ARRAY'),
        Type.Literal('TO_INT_ARRAY'),
        Type.Literal('TO_DOUBLE_ARRAY'),
        Type.Literal('TO_PROTO_ARRAY'),
        Type.Literal('TO_BOOLEAN_ARRAY'),
        Type.Literal('REMOVE_PROPERTY'),
        Type.Literal('RESOLVE_TEMPLATE'),
        Type.Literal('EQUALS'),
        Type.Literal('FOR_EACH'),
        Type.Literal('FILTER_ELEMENTS'),
      ]),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoJsonFunction' },
)

export type EnterpriseCrmEventbusProtoJsonFunction = Static<
  typeof EnterpriseCrmEventbusProtoJsonFunctionSchema
>

export const EnterpriseCrmEventbusProtoProtoArrayFunctionSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('GET'),
        Type.Literal('APPEND'),
        Type.Literal('SIZE'),
        Type.Literal('TO_SET'),
        Type.Literal('APPEND_ALL'),
        Type.Literal('TO_JSON'),
        Type.Literal('SET'),
        Type.Literal('REMOVE'),
        Type.Literal('REMOVE_AT'),
        Type.Literal('CONTAINS'),
        Type.Literal('FOR_EACH'),
        Type.Literal('FILTER'),
      ]),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoProtoArrayFunction' },
)

export type EnterpriseCrmEventbusProtoProtoArrayFunction = Static<
  typeof EnterpriseCrmEventbusProtoProtoArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoProtoFunctionSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('GET_STRING_SUBFIELD'),
        Type.Literal('GET_INT_SUBFIELD'),
        Type.Literal('GET_DOUBLE_SUBFIELD'),
        Type.Literal('GET_BOOLEAN_SUBFIELD'),
        Type.Literal('GET_STRING_ARRAY_SUBFIELD'),
        Type.Literal('GET_INT_ARRAY_SUBFIELD'),
        Type.Literal('GET_DOUBLE_ARRAY_SUBFIELD'),
        Type.Literal('GET_BOOLEAN_ARRAY_SUBFIELD'),
        Type.Literal('GET_PROTO_ARRAY_SUBFIELD'),
        Type.Literal('GET_PROTO_SUBFIELD'),
        Type.Literal('TO_JSON'),
        Type.Literal('GET_BYTES_SUBFIELD_AS_UTF_8_STRING'),
        Type.Literal('GET_BYTES_SUBFIELD_AS_PROTO'),
        Type.Literal('EQUALS'),
      ]),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoProtoFunction' },
)

export type EnterpriseCrmEventbusProtoProtoFunction = Static<
  typeof EnterpriseCrmEventbusProtoProtoFunctionSchema
>

export const EnterpriseCrmEventbusProtoStringArrayFunctionSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('GET'),
        Type.Literal('APPEND'),
        Type.Literal('SIZE'),
        Type.Literal('TO_SET'),
        Type.Literal('APPEND_ALL'),
        Type.Literal('TO_JSON'),
        Type.Literal('SET'),
        Type.Literal('REMOVE'),
        Type.Literal('REMOVE_AT'),
        Type.Literal('CONTAINS'),
        Type.Literal('FOR_EACH'),
        Type.Literal('FILTER'),
      ]),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoStringArrayFunction' },
)

export type EnterpriseCrmEventbusProtoStringArrayFunction = Static<
  typeof EnterpriseCrmEventbusProtoStringArrayFunctionSchema
>

export const EnterpriseCrmEventbusProtoStringFunctionSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('CONCAT'),
        Type.Literal('TO_UPPERCASE'),
        Type.Literal('TO_LOWERCASE'),
        Type.Literal('CONTAINS'),
        Type.Literal('SPLIT'),
        Type.Literal('LENGTH'),
        Type.Literal('EQUALS'),
        Type.Literal('TO_INT'),
        Type.Literal('TO_DOUBLE'),
        Type.Literal('TO_BOOLEAN'),
        Type.Literal('TO_BASE_64'),
        Type.Literal('TO_JSON'),
        Type.Literal('EQUALS_IGNORE_CASE'),
        Type.Literal('REPLACE_ALL'),
        Type.Literal('SUBSTRING'),
        Type.Literal('RESOLVE_TEMPLATE'),
        Type.Literal('DECODE_BASE64_STRING'),
      ]),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoStringFunction' },
)

export type EnterpriseCrmEventbusProtoStringFunction = Static<
  typeof EnterpriseCrmEventbusProtoStringFunctionSchema
>

export const EnterpriseCrmEventbusProtoFunctionTypeSchema = Type.Object(
  {
    baseFunction: Type.Optional(EnterpriseCrmEventbusProtoBaseFunctionSchema),
    booleanArrayFunction: Type.Optional(EnterpriseCrmEventbusProtoBooleanArrayFunctionSchema),
    booleanFunction: Type.Optional(EnterpriseCrmEventbusProtoBooleanFunctionSchema),
    doubleArrayFunction: Type.Optional(EnterpriseCrmEventbusProtoDoubleArrayFunctionSchema),
    doubleFunction: Type.Optional(EnterpriseCrmEventbusProtoDoubleFunctionSchema),
    intArrayFunction: Type.Optional(EnterpriseCrmEventbusProtoIntArrayFunctionSchema),
    intFunction: Type.Optional(EnterpriseCrmEventbusProtoIntFunctionSchema),
    jsonFunction: Type.Optional(EnterpriseCrmEventbusProtoJsonFunctionSchema),
    protoArrayFunction: Type.Optional(EnterpriseCrmEventbusProtoProtoArrayFunctionSchema),
    protoFunction: Type.Optional(EnterpriseCrmEventbusProtoProtoFunctionSchema),
    stringArrayFunction: Type.Optional(EnterpriseCrmEventbusProtoStringArrayFunctionSchema),
    stringFunction: Type.Optional(EnterpriseCrmEventbusProtoStringFunctionSchema),
  },
  { ref: 'EnterpriseCrmEventbusProtoFunctionType' },
)

export type EnterpriseCrmEventbusProtoFunctionType = Static<
  typeof EnterpriseCrmEventbusProtoFunctionTypeSchema
>

export const EnterpriseCrmEventbusProtoBooleanParameterArraySchema = Type.Object(
  { booleanValues: Type.Optional(Type.Array(Type.Boolean())) },
  { ref: 'EnterpriseCrmEventbusProtoBooleanParameterArray' },
)

export type EnterpriseCrmEventbusProtoBooleanParameterArray = Static<
  typeof EnterpriseCrmEventbusProtoBooleanParameterArraySchema
>

export const EnterpriseCrmEventbusProtoDoubleParameterArraySchema = Type.Object(
  { doubleValues: Type.Optional(Type.Array(Type.Number())) },
  { ref: 'EnterpriseCrmEventbusProtoDoubleParameterArray' },
)

export type EnterpriseCrmEventbusProtoDoubleParameterArray = Static<
  typeof EnterpriseCrmEventbusProtoDoubleParameterArraySchema
>

export const EnterpriseCrmEventbusProtoIntParameterArraySchema = Type.Object(
  { intValues: Type.Optional(Type.Array(Type.String())) },
  { ref: 'EnterpriseCrmEventbusProtoIntParameterArray' },
)

export type EnterpriseCrmEventbusProtoIntParameterArray = Static<
  typeof EnterpriseCrmEventbusProtoIntParameterArraySchema
>

export const EnterpriseCrmEventbusProtoProtoParameterArraySchema = Type.Object(
  {
    protoValues: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
      ),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoProtoParameterArray' },
)

export type EnterpriseCrmEventbusProtoProtoParameterArray = Static<
  typeof EnterpriseCrmEventbusProtoProtoParameterArraySchema
>

export const EnterpriseCrmEventbusProtoSerializedObjectParameterSchema = Type.Object(
  { objectValue: Type.Optional(Type.String()) },
  { ref: 'EnterpriseCrmEventbusProtoSerializedObjectParameter' },
)

export type EnterpriseCrmEventbusProtoSerializedObjectParameter = Static<
  typeof EnterpriseCrmEventbusProtoSerializedObjectParameterSchema
>

export const EnterpriseCrmEventbusProtoStringParameterArraySchema = Type.Object(
  { stringValues: Type.Optional(Type.Array(Type.String())) },
  { ref: 'EnterpriseCrmEventbusProtoStringParameterArray' },
)

export type EnterpriseCrmEventbusProtoStringParameterArray = Static<
  typeof EnterpriseCrmEventbusProtoStringParameterArraySchema
>

export const EnterpriseCrmEventbusProtoParameterValueTypeSchema = Type.Object(
  {
    booleanArray: Type.Optional(EnterpriseCrmEventbusProtoBooleanParameterArraySchema),
    booleanValue: Type.Optional(Type.Boolean()),
    doubleArray: Type.Optional(EnterpriseCrmEventbusProtoDoubleParameterArraySchema),
    doubleValue: Type.Optional(Type.Number()),
    intArray: Type.Optional(EnterpriseCrmEventbusProtoIntParameterArraySchema),
    intValue: Type.Optional(Type.String()),
    protoArray: Type.Optional(EnterpriseCrmEventbusProtoProtoParameterArraySchema),
    protoValue: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
      ),
    ),
    serializedObjectValue: Type.Optional(EnterpriseCrmEventbusProtoSerializedObjectParameterSchema),
    stringArray: Type.Optional(EnterpriseCrmEventbusProtoStringParameterArraySchema),
    stringValue: Type.Optional(Type.String()),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoParameterValueType',
    description:
      'LINT.IfChange To support various types of parameter values. Next available id: 14',
  },
)

export type EnterpriseCrmEventbusProtoParameterValueType = Static<
  typeof EnterpriseCrmEventbusProtoParameterValueTypeSchema
>

export const EnterpriseCrmEventbusProtoBaseValueSchema = Type.Cyclic(
  {
    EnterpriseCrmEventbusProtoTransformExpressionSchema: Type.Object({
      initialValue: Type.Optional(
        Type.Ref('EnterpriseCrmEventbusProtoBaseValueSchema', {
          description: 'Initial value upon which to perform transformations.',
        }),
      ),
      transformationFunctions: Type.Optional(
        Type.Array(Type.Ref('EnterpriseCrmEventbusProtoFunctionSchema'), {
          description: 'Transformations to be applied sequentially.',
        }),
      ),
    }),
    EnterpriseCrmEventbusProtoFunctionSchema: Type.Object({
      functionType: Type.Optional(EnterpriseCrmEventbusProtoFunctionTypeSchema),
      parameters: Type.Optional(
        Type.Array(Type.Ref('EnterpriseCrmEventbusProtoTransformExpressionSchema'), {
          description: 'List of parameters required for the transformation.',
        }),
      ),
    }),
    EnterpriseCrmEventbusProtoBaseValueSchema: Type.Object({
      baseFunction: Type.Optional(
        Type.Ref('EnterpriseCrmEventbusProtoFunctionSchema', {
          description:
            'Start with a function that does not build on existing values. Eg. CurrentTime, Min, Max, Exists, etc.',
        }),
      ),
      literalValue: Type.Optional(EnterpriseCrmEventbusProtoParameterValueTypeSchema),
      referenceValue: Type.Optional(
        Type.String({ description: 'Start with a reference value to dereference.' }),
      ),
    }),
  },
  'EnterpriseCrmEventbusProtoBaseValueSchema',
  { ref: 'EnterpriseCrmEventbusProtoBaseValue' },
)

export type EnterpriseCrmEventbusProtoBaseValue = Static<
  typeof EnterpriseCrmEventbusProtoBaseValueSchema
>

export const EnterpriseCrmEventbusProtoFunctionSchema = Type.Cyclic(
  {
    EnterpriseCrmEventbusProtoTransformExpressionSchema: Type.Object({
      initialValue: Type.Optional(
        Type.Ref('EnterpriseCrmEventbusProtoBaseValueSchema', {
          description: 'Initial value upon which to perform transformations.',
        }),
      ),
      transformationFunctions: Type.Optional(
        Type.Array(Type.Ref('EnterpriseCrmEventbusProtoFunctionSchema'), {
          description: 'Transformations to be applied sequentially.',
        }),
      ),
    }),
    EnterpriseCrmEventbusProtoBaseValueSchema: Type.Object({
      baseFunction: Type.Optional(
        Type.Ref('EnterpriseCrmEventbusProtoFunctionSchema', {
          description:
            'Start with a function that does not build on existing values. Eg. CurrentTime, Min, Max, Exists, etc.',
        }),
      ),
      literalValue: Type.Optional(EnterpriseCrmEventbusProtoParameterValueTypeSchema),
      referenceValue: Type.Optional(
        Type.String({ description: 'Start with a reference value to dereference.' }),
      ),
    }),
    EnterpriseCrmEventbusProtoFunctionSchema: Type.Object({
      functionType: Type.Optional(EnterpriseCrmEventbusProtoFunctionTypeSchema),
      parameters: Type.Optional(
        Type.Array(Type.Ref('EnterpriseCrmEventbusProtoTransformExpressionSchema'), {
          description: 'List of parameters required for the transformation.',
        }),
      ),
    }),
  },
  'EnterpriseCrmEventbusProtoFunctionSchema',
  { ref: 'EnterpriseCrmEventbusProtoFunction' },
)

export type EnterpriseCrmEventbusProtoFunction = Static<
  typeof EnterpriseCrmEventbusProtoFunctionSchema
>

export const EnterpriseCrmEventbusProtoTransformExpressionSchema = Type.Cyclic(
  {
    EnterpriseCrmEventbusProtoFunctionSchema: Type.Object({
      functionType: Type.Optional(EnterpriseCrmEventbusProtoFunctionTypeSchema),
      parameters: Type.Optional(
        Type.Array(Type.Ref('EnterpriseCrmEventbusProtoTransformExpressionSchema'), {
          description: 'List of parameters required for the transformation.',
        }),
      ),
    }),
    EnterpriseCrmEventbusProtoBaseValueSchema: Type.Object({
      baseFunction: Type.Optional(
        Type.Ref('EnterpriseCrmEventbusProtoFunctionSchema', {
          description:
            'Start with a function that does not build on existing values. Eg. CurrentTime, Min, Max, Exists, etc.',
        }),
      ),
      literalValue: Type.Optional(EnterpriseCrmEventbusProtoParameterValueTypeSchema),
      referenceValue: Type.Optional(
        Type.String({ description: 'Start with a reference value to dereference.' }),
      ),
    }),
    EnterpriseCrmEventbusProtoTransformExpressionSchema: Type.Object({
      initialValue: Type.Optional(
        Type.Ref('EnterpriseCrmEventbusProtoBaseValueSchema', {
          description: 'Initial value upon which to perform transformations.',
        }),
      ),
      transformationFunctions: Type.Optional(
        Type.Array(Type.Ref('EnterpriseCrmEventbusProtoFunctionSchema'), {
          description: 'Transformations to be applied sequentially.',
        }),
      ),
    }),
  },
  'EnterpriseCrmEventbusProtoTransformExpressionSchema',
  { ref: 'EnterpriseCrmEventbusProtoTransformExpression' },
)

export type EnterpriseCrmEventbusProtoTransformExpression = Static<
  typeof EnterpriseCrmEventbusProtoTransformExpressionSchema
>

export const EnterpriseCrmEventbusProtoBuganizerNotificationSchema = Type.Object(
  {
    assigneeEmailAddress: Type.Optional(
      Type.String({ description: 'Whom to assign the new bug. Optional.' }),
    ),
    componentId: Type.Optional(
      Type.String({
        description: 'ID of the buganizer component within which to create a new issue. Required.',
      }),
    ),
    templateId: Type.Optional(
      Type.String({ description: 'ID of the buganizer template to use. Optional.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Title of the issue to be created. Required.' }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoBuganizerNotification' },
)

export type EnterpriseCrmEventbusProtoBuganizerNotification = Static<
  typeof EnterpriseCrmEventbusProtoBuganizerNotificationSchema
>

export const EnterpriseCrmEventbusProtoCloudKmsConfigSchema = Type.Object(
  {
    gcpProjectId: Type.Optional(
      Type.String({
        description:
          'Optional. The id of GCP project where the KMS key is stored. If not provided, assume the key is stored in the same GCP project defined in Client (tag 14).',
      }),
    ),
    keyName: Type.Optional(
      Type.String({
        description:
          'A Cloud KMS key is a named object containing one or more key versions, along with metadata for the key. A key exists on exactly one key ring tied to a specific location.',
      }),
    ),
    keyRingName: Type.Optional(
      Type.String({
        description:
          "A key ring organizes keys in a specific Google Cloud location and allows you to manage access control on groups of keys. A key ring's name does not need to be unique across a Google Cloud project, but must be unique within a given location.",
      }),
    ),
    keyVersionName: Type.Optional(
      Type.String({
        description:
          "Optional. Each version of a key contains key material used for encryption or signing. A key's version is represented by an integer, starting at 1. To decrypt data or verify a signature, you must use the same key version that was used to encrypt or sign the data.",
      }),
    ),
    locationName: Type.Optional(
      Type.String({ description: 'Location name of the key ring, e.g. "us-west1".' }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoCloudKmsConfig' },
)

export type EnterpriseCrmEventbusProtoCloudKmsConfig = Static<
  typeof EnterpriseCrmEventbusProtoCloudKmsConfigSchema
>

export const EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema = Type.Object(
  {
    cronTab: Type.Optional(
      Type.String({ description: 'Required. The cron tab of cloud scheduler trigger.' }),
    ),
    errorMessage: Type.Optional(
      Type.String({
        description:
          'Optional. When the job was deleted from Pantheon UI, error_message will be populated when Get/List integrations',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description: 'Required. The location where associated cloud scheduler job will be created',
      }),
    ),
    serviceAccountEmail: Type.Optional(
      Type.String({
        description:
          'Required. Service account used by Cloud Scheduler to trigger the integration at scheduled time',
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoCloudSchedulerConfig',
    description: 'Cloud Scheduler Trigger configuration',
  },
)

export type EnterpriseCrmEventbusProtoCloudSchedulerConfig = Static<
  typeof EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema
>

export const EnterpriseCrmEventbusProtoConditionSchema = Type.Object(
  {
    eventPropertyKey: Type.Optional(
      Type.String({
        description:
          "Key that's evaluated against the `value`. Please note the data type of the runtime value associated with the key should match the data type of `value`, else an IllegalArgumentException is thrown.",
      }),
    ),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSET'),
          Type.Literal('EQUALS'),
          Type.Literal('CONTAINS'),
          Type.Literal('LESS_THAN'),
          Type.Literal('GREATER_THAN'),
          Type.Literal('EXISTS'),
          Type.Literal('DOES_NOT_EXIST'),
          Type.Literal('IS_EMPTY'),
          Type.Literal('IS_NOT_EMPTY'),
        ],
        {
          description:
            'Operator used to evaluate the condition. Please note that an operator with an inappropriate key/value operand will result in IllegalArgumentException, e.g. CONTAINS with boolean key/value pair.',
        },
      ),
    ),
    value: Type.Optional(EnterpriseCrmEventbusProtoValueTypeSchema),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoCondition',
    description: 'Condition that uses `operator` to evaluate the key against the value.',
  },
)

export type EnterpriseCrmEventbusProtoCondition = Static<
  typeof EnterpriseCrmEventbusProtoConditionSchema
>

export const EnterpriseCrmEventbusProtoCombinedConditionSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoConditionSchema, {
        description: 'A set of individual constituent conditions.',
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoCombinedCondition',
    description: 'This message recursively combines constituent conditions using logical AND.',
  },
)

export type EnterpriseCrmEventbusProtoCombinedCondition = Static<
  typeof EnterpriseCrmEventbusProtoCombinedConditionSchema
>

export const EnterpriseCrmEventbusProtoConditionResultSchema = Type.Object(
  {
    currentTaskNumber: Type.Optional(Type.String({ description: 'the current task number.' })),
    nextTaskNumber: Type.Optional(Type.String({ description: 'the next task number.' })),
    result: Type.Optional(
      Type.Boolean({
        description:
          "the result comes out after evaluate the combined condition. True if there's no combined condition specified.",
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoConditionResult',
    description: 'Contains the combined condition calculation results.',
  },
)

export type EnterpriseCrmEventbusProtoConditionResult = Static<
  typeof EnterpriseCrmEventbusProtoConditionResultSchema
>

export const EnterpriseCrmEventbusProtoConnectorsConnectionSchema = Type.Object(
  {
    connectionName: Type.Optional(
      Type.String({
        description:
          'Connection name Format: projects/{project}/locations/{location}/connections/{connection}',
      }),
    ),
    connectorVersion: Type.Optional(
      Type.String({
        description:
          'Connector version Format: projects/{project}/locations/{location}/providers/{provider}/connectors/{connector}/versions/{version}',
      }),
    ),
    serviceName: Type.Optional(
      Type.String({
        description:
          'Service name Format: projects/{project}/locations/{location}/namespaces/{namespace}/services/{service}',
      }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoConnectorsConnection' },
)

export type EnterpriseCrmEventbusProtoConnectorsConnection = Static<
  typeof EnterpriseCrmEventbusProtoConnectorsConnectionSchema
>

export const EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfigSchema = Type.Object(
  {
    connection: Type.Optional(EnterpriseCrmEventbusProtoConnectorsConnectionSchema),
    operation: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_UNSPECIFIED'),
          Type.Literal('EXECUTE_ACTION'),
          Type.Literal('LIST_ENTITIES'),
          Type.Literal('GET_ENTITY'),
          Type.Literal('CREATE_ENTITY'),
          Type.Literal('UPDATE_ENTITY'),
          Type.Literal('DELETE_ENTITY'),
        ],
        { description: 'Operation to perform using the configured connection.' },
      ),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfig' },
)

export type EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfig = Static<
  typeof EnterpriseCrmEventbusProtoConnectorsGenericConnectorTaskConfigSchema
>

export const EnterpriseCrmEventbusProtoCoordinateSchema = Type.Object(
  { x: Type.Optional(Type.Integer()), y: Type.Optional(Type.Integer()) },
  {
    ref: 'EnterpriseCrmEventbusProtoCoordinate',
    description: 'Represents two-dimensional positions.',
  },
)

export type EnterpriseCrmEventbusProtoCoordinate = Static<
  typeof EnterpriseCrmEventbusProtoCoordinateSchema
>

export const EnterpriseCrmEventbusProtoParameterEntrySchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
      }),
    ),
    value: Type.Optional(EnterpriseCrmEventbusProtoParameterValueTypeSchema),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoParameterEntry',
    description: 'Key-value pair of EventBus parameters.',
  },
)

export type EnterpriseCrmEventbusProtoParameterEntry = Static<
  typeof EnterpriseCrmEventbusProtoParameterEntrySchema
>

export const EnterpriseCrmEventbusProtoEventParametersSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoParameterEntrySchema, {
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoEventParameters',
    description:
      'LINT.IfChange This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus. Please see',
  },
)

export type EnterpriseCrmEventbusProtoEventParameters = Static<
  typeof EnterpriseCrmEventbusProtoEventParametersSchema
>

export const GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema = Type.Object(
  {
    clientId: Type.Optional(
      Type.String({
        description:
          'Optional. If the client id is provided, then the combination of trigger id and client id is matched across all the workflows. If the client id is not provided, then workflows with matching trigger id are executed for each client id in the {@link TriggerConfig}. For Api Trigger, the client id is required and will be validated against the allowed clients.',
      }),
    ),
    ignoreErrorIfNoActiveWorkflow: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Flag to determine whether clients would suppress a warning when no ACTIVE workflows are not found. If this flag is set to be true, an error will not be thrown if the requested trigger_id or client_id is not found in any ACTIVE workflow. Otherwise, the error is always thrown. The flag is set to be false by default.',
      }),
    ),
    parameters: Type.Optional(EnterpriseCrmEventbusProtoEventParametersSchema),
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPCIFIED'),
          Type.Literal('SHEDDABLE'),
          Type.Literal('SHEDDABLE_PLUS'),
          Type.Literal('CRITICAL'),
          Type.Literal('CRITICAL_PLUS'),
        ],
        {
          description:
            'The request priority this request should be processed at. For internal users:',
        },
      ),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned. Must have no more than 36 characters and contain only alphanumeric characters and hyphens.',
      }),
    ),
    scheduledTime: Type.Optional(
      Type.String({
        description:
          'Optional. Time in milliseconds since epoch when the given event would be scheduled.',
      }),
    ),
    testMode: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Sets test mode in {@link enterprise/crm/eventbus/event_message.proto}.',
      }),
    ),
    triggerId: Type.Optional(
      Type.String({
        description:
          'Matched against all {@link TriggerConfig}s across all workflows. i.e. TriggerConfig.trigger_id.equals(trigger_id) Required.',
      }),
    ),
    workflowName: Type.Optional(
      Type.String({
        description:
          'Optional. If provided, the workflow_name is used to filter all the matched workflows having same trigger_id+client_id. A combination of trigger_id, client_id and workflow_name identifies a unique workflow.',
      }),
    ),
  },
  {
    ref: 'GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequest',
    description:
      'Use this request to post all workflows associated with a given trigger id. Next available id: 10',
  },
)

export type GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequest = Static<
  typeof GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema
>

export const EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema = Type.Object(
  {
    postToQueueWithTriggerIdRequest: Type.Optional(
      GoogleInternalCloudCrmEventbusV3PostToQueueWithTriggerIdRequestSchema,
    ),
    suspensionInfoEventParameterKey: Type.Optional(
      Type.String({
        description:
          'In the fired event, set the SuspensionInfo message as the value for this key.',
      }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoCustomSuspensionRequest' },
)

export type EnterpriseCrmEventbusProtoCustomSuspensionRequest = Static<
  typeof EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema
>

export const EnterpriseCrmEventbusProtoErrorDetailSchema = Type.Object(
  {
    errorCode: Type.Optional(CrmlogErrorCodeSchema),
    errorMessage: Type.Optional(
      Type.String({
        description:
          'The full text of the error message, including any parameters that were thrown along with the exception.',
      }),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('ERROR'),
          Type.Literal('WARN'),
          Type.Literal('INFO'),
        ],
        { description: 'The severity of the error: ERROR|WARN|INFO.' },
      ),
    ),
    taskNumber: Type.Optional(
      Type.Integer({
        description:
          'The task try-number, in which, the error occurred. If zero, the error happened at the event level.',
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoErrorDetail',
    description: 'An error, warning, or information message associated with a workflow.',
  },
)

export type EnterpriseCrmEventbusProtoErrorDetail = Static<
  typeof EnterpriseCrmEventbusProtoErrorDetailSchema
>

export const EnterpriseCrmEventbusProtoPropertyEntrySchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'Key is used to retrieve the corresponding property value. This should be unique for a given fired event. The Tasks should be aware of the keys used while firing the events for them to be able to retrieve the values.',
      }),
    ),
    value: Type.Optional(EnterpriseCrmEventbusProtoValueTypeSchema),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoPropertyEntry',
    description: 'Key-value pair of EventBus property.',
  },
)

export type EnterpriseCrmEventbusProtoPropertyEntry = Static<
  typeof EnterpriseCrmEventbusProtoPropertyEntrySchema
>

export const EnterpriseCrmEventbusProtoEventBusPropertiesSchema = Type.Object(
  {
    properties: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoPropertyEntrySchema, {
        description: 'An unordered list of property entries.',
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoEventBusProperties',
    description:
      'LINT.IfChange This message is used for storing key value pair properties for each Event / Task in the EventBus.',
  },
)

export type EnterpriseCrmEventbusProtoEventBusProperties = Static<
  typeof EnterpriseCrmEventbusProtoEventBusPropertiesSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: 'The end time of the event execution for current attempt.' }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          "The start time of the event execution for current attempt. This could be in the future if it's been scheduled.",
      }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStats' },
)

export type EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStats = Static<
  typeof EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema =
  Type.Object(
    {
      eventAttemptNum: Type.Optional(
        Type.Integer({ description: 'the event attempt number this snapshot belongs to.' }),
      ),
      taskAttemptNum: Type.Optional(
        Type.Integer({
          description: 'the task attempt number this snapshot belongs to. Could be empty.',
        }),
      ),
      taskLabel: Type.Optional(
        Type.String({
          description: 'the task label associated with this snapshot. Could be empty.',
        }),
      ),
      taskName: Type.Optional(
        Type.String({
          description: 'the task name associated with this snapshot. Could be empty.',
        }),
      ),
      taskNumber: Type.Optional(
        Type.String({
          description: 'The task number associated with this snapshot. Could be empty.',
        }),
      ),
    },
    { ref: 'EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadata' },
  )

export type EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadata = Static<
  typeof EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema
>

export const EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: 'The end time of the task execution for current attempt.' }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          "The start time of the task execution for current attempt. This could be in the future if it's been scheduled.",
      }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStats' },
)

export type EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStats = Static<
  typeof EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema
>

export const EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema = Type.Object(
  {
    taskAttemptStats: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoTaskExecutionDetailsTaskAttemptStatsSchema),
    ),
    taskExecutionState: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('PENDING_EXECUTION'),
        Type.Literal('IN_PROCESS'),
        Type.Literal('SUCCEED'),
        Type.Literal('FAILED'),
        Type.Literal('FATAL'),
        Type.Literal('RETRY_ON_HOLD'),
        Type.Literal('SKIPPED'),
        Type.Literal('CANCELED'),
        Type.Literal('PENDING_ROLLBACK'),
        Type.Literal('ROLLBACK_IN_PROCESS'),
        Type.Literal('ROLLEDBACK'),
        Type.Literal('SUSPENDED'),
      ]),
    ),
    taskNumber: Type.Optional(
      Type.String({ description: 'Pointer to the task config it used for execution.' }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoTaskExecutionDetails',
    description: 'Contains the details of the execution of this task. Next available id: 11',
  },
)

export type EnterpriseCrmEventbusProtoTaskExecutionDetails = Static<
  typeof EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema = Type.Object(
  {
    checkpointTaskNumber: Type.Optional(
      Type.String({
        description:
          'Indicates "right after which checkpoint task\'s execution" this snapshot is taken.',
      }),
    ),
    conditionResults: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoConditionResultSchema, {
        description: 'All of the computed conditions that been calculated.',
      }),
    ),
    diffParams: Type.Optional(EnterpriseCrmEventbusProtoEventParametersSchema),
    eventExecutionInfoId: Type.Optional(
      Type.String({ description: 'Points to the event execution info this snapshot belongs to.' }),
    ),
    eventExecutionSnapshotId: Type.Optional(
      Type.String({
        description: 'Auto-generated. Used as primary key for EventExecutionSnapshots table.',
      }),
    ),
    eventExecutionSnapshotMetadata: Type.Optional(
      EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema,
    ),
    eventParams: Type.Optional(EnterpriseCrmEventbusProtoEventParametersSchema),
    exceedMaxSize: Type.Optional(
      Type.Boolean({
        description: 'indicate whether snapshot exceeded maximum size before clean up',
      }),
    ),
    snapshotTime: Type.Optional(
      Type.String({ description: 'Indicates when this snapshot is taken.' }),
    ),
    taskExecutionDetails: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema, {
        description: 'All of the task execution details at the given point of time.',
      }),
    ),
    taskName: Type.Optional(
      Type.String({ description: 'The task name associated with this snapshot. Could be empty.' }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoEventExecutionSnapshot',
    description:
      'Contains the snapshot of the event execution for a given checkpoint. Next available id: 13',
  },
)

export type EnterpriseCrmEventbusProtoEventExecutionSnapshot = Static<
  typeof EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema
>

export const EnterpriseCrmEventbusProtoEventExecutionDetailsSchema = Type.Object(
  {
    eventAttemptStats: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema),
    ),
    eventExecutionSnapshot: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoEventExecutionSnapshotSchema),
    ),
    eventExecutionState: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('ON_HOLD'),
        Type.Literal('IN_PROCESS'),
        Type.Literal('SUCCEEDED'),
        Type.Literal('FAILED'),
        Type.Literal('CANCELED'),
        Type.Literal('RETRY_ON_HOLD'),
        Type.Literal('SUSPENDED'),
      ]),
    ),
    eventRetriesFromBeginningCount: Type.Optional(
      Type.Integer({
        description:
          'Indicates the number of times the execution has restarted from the beginning.',
      }),
    ),
    logFilePath: Type.Optional(
      Type.String({ description: 'The log file path (aka. cns address) for this event.' }),
    ),
    networkAddress: Type.Optional(
      Type.String({
        description:
          'The network address (aka. bns address) that indicates where the event executor is running.',
      }),
    ),
    nextExecutionTime: Type.Optional(
      Type.String({
        description:
          'Next scheduled execution time in case the execution status was RETRY_ON_HOLD.',
      }),
    ),
    ryeLockUnheldCount: Type.Optional(
      Type.Integer({
        description:
          "Used internally and shouldn't be exposed to users. A counter for the cron job to record how many times this event is in in_process state but don't have a lock consecutively/",
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoEventExecutionDetails',
    description:
      'Contains the details of the execution info of this event: this includes the tasks execution details plus the event execution statistics. Next available id: 10',
  },
)

export type EnterpriseCrmEventbusProtoEventExecutionDetails = Static<
  typeof EnterpriseCrmEventbusProtoEventExecutionDetailsSchema
>

export const EnterpriseCrmEventbusProtoExecutionTraceInfoSchema = Type.Object(
  {
    parentEventExecutionInfoId: Type.Optional(
      Type.String({
        description:
          'Parent event execution info id that triggers the current execution through SubWorkflowExecutorTask.',
      }),
    ),
    traceId: Type.Optional(Type.String({ description: 'Used to aggregate ExecutionTraceInfo.' })),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoExecutionTraceInfo',
    description:
      'Message that helps aggregate all sub-executions triggered by one execution and keeps track of child-parent relationships.',
  },
)

export type EnterpriseCrmEventbusProtoExecutionTraceInfo = Static<
  typeof EnterpriseCrmEventbusProtoExecutionTraceInfoSchema
>

export const EnterpriseCrmEventbusProtoExternalTrafficSchema = Type.Object(
  {
    gcpProjectId: Type.Optional(
      Type.String({ description: 'User’s GCP project id the traffic is referring to.' }),
    ),
    gcpProjectNumber: Type.Optional(
      Type.String({ description: 'User’s GCP project number the traffic is referring to.' }),
    ),
    location: Type.Optional(Type.String({ description: "Location for the user's request." })),
    source: Type.Optional(
      Type.Union(
        [Type.Literal('SOURCE_UNSPECIFIED'), Type.Literal('APIGEE'), Type.Literal('SECURITY')],
        {
          description:
            'LINT.ThenChange(//depot/google3/enterprise/crm/eventbus/proto/product.proto:product, //depot/google3/java/com/google/enterprise/crm/integrationplatform/api/utils/ConverterUtils.java:source_to_product)',
        },
      ),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoExternalTraffic',
    description: 'Represents external traffic type and id.',
  },
)

export type EnterpriseCrmEventbusProtoExternalTraffic = Static<
  typeof EnterpriseCrmEventbusProtoExternalTrafficSchema
>

export const EnterpriseCrmEventbusProtoFailurePolicySchema = Type.Object(
  {
    intervalInSeconds: Type.Optional(
      Type.String({
        description:
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_WORKFLOW_WITH_BACKOFF. Defines the initial interval for backoff.',
      }),
    ),
    maxNumRetries: Type.Optional(
      Type.Integer({
        description:
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_WORKFLOW_WITH_BACKOFF. Defines the number of times the task will be retried if failed.',
      }),
    ),
    retryStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('IGNORE'),
          Type.Literal('NONE'),
          Type.Literal('FATAL'),
          Type.Literal('FIXED_INTERVAL'),
          Type.Literal('LINEAR_BACKOFF'),
          Type.Literal('EXPONENTIAL_BACKOFF'),
          Type.Literal('RESTART_WORKFLOW_WITH_BACKOFF'),
        ],
        { description: 'Defines what happens to the task upon failure.' },
      ),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoFailurePolicy',
    description:
      'Policy that defines the task retry logic and failure type. If no FailurePolicy is defined for a task, all its dependent tasks will not be executed (i.e, a `retry_strategy` of NONE will be applied).',
  },
)

export type EnterpriseCrmEventbusProtoFailurePolicy = Static<
  typeof EnterpriseCrmEventbusProtoFailurePolicySchema
>

export const EnterpriseCrmEventbusProtoFieldSchema = Type.Object(
  {
    cardinality: Type.Optional(
      Type.Union([Type.Literal('UNSPECIFIED'), Type.Literal('OPTIONAL')], {
        description:
          'By default, if the cardinality is unspecified the field is considered required while mapping.',
      }),
    ),
    defaultValue: Type.Optional(EnterpriseCrmEventbusProtoParameterValueTypeSchema),
    fieldType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('STRING_VALUE'),
          Type.Literal('INT_VALUE'),
          Type.Literal('DOUBLE_VALUE'),
          Type.Literal('BOOLEAN_VALUE'),
          Type.Literal('PROTO_VALUE'),
          Type.Literal('SERIALIZED_OBJECT_VALUE'),
          Type.Literal('STRING_ARRAY'),
          Type.Literal('INT_ARRAY'),
          Type.Literal('DOUBLE_ARRAY'),
          Type.Literal('PROTO_ARRAY'),
          Type.Literal('PROTO_ENUM'),
          Type.Literal('BOOLEAN_ARRAY'),
          Type.Literal('PROTO_ENUM_ARRAY'),
          Type.Literal('BYTES'),
          Type.Literal('BYTES_ARRAY'),
          Type.Literal('NON_SERIALIZABLE_OBJECT'),
          Type.Literal('JSON_VALUE'),
        ],
        { description: 'Specifies the data type of the field.' },
      ),
    ),
    protoDefPath: Type.Optional(
      Type.String({
        description:
          'Optional. The fully qualified proto name (e.g. enterprise.crm.storage.Account). Required for output field of type PROTO_VALUE or PROTO_ARRAY. For e.g., if input field_type is BYTES and output field_type is PROTO_VALUE, then fully qualified proto type url should be provided to parse the input bytes. If field_type is *_ARRAY, then all the converted protos are of the same type.',
      }),
    ),
    referenceKey: Type.Optional(
      Type.String({
        description:
          'This holds the reference key of the workflow or task parameter. 1. Any workflow parameter, for e.g. $workflowParam1$. 2. Any task input or output parameter, for e.g. $task1_param1$. 3. Any workflow or task parameters with subfield references, for e.g., $task1_param1.employee.id$',
      }),
    ),
    transformExpression: Type.Optional(EnterpriseCrmEventbusProtoTransformExpressionSchema),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoField',
    description: 'Information about the value and type of the field.',
  },
)

export type EnterpriseCrmEventbusProtoField = Static<typeof EnterpriseCrmEventbusProtoFieldSchema>

export const EnterpriseCrmEventbusProtoMappedFieldSchema = Type.Object(
  {
    inputField: Type.Optional(EnterpriseCrmEventbusProtoFieldSchema),
    outputField: Type.Optional(EnterpriseCrmEventbusProtoFieldSchema),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoMappedField',
    description: 'Mapped field is a pair of input field and output field.',
  },
)

export type EnterpriseCrmEventbusProtoMappedField = Static<
  typeof EnterpriseCrmEventbusProtoMappedFieldSchema
>

export const EnterpriseCrmEventbusProtoFieldMappingConfigSchema = Type.Object(
  { mappedFields: Type.Optional(Type.Array(EnterpriseCrmEventbusProtoMappedFieldSchema)) },
  {
    ref: 'EnterpriseCrmEventbusProtoFieldMappingConfig',
    description:
      'Field Mapping Config to map multiple output fields values from input fields values.',
  },
)

export type EnterpriseCrmEventbusProtoFieldMappingConfig = Static<
  typeof EnterpriseCrmEventbusProtoFieldMappingConfigSchema
>

export const EnterpriseCrmEventbusProtoLoopMetadataSchema = Type.Object(
  {
    currentIterationCount: Type.Optional(Type.String({ description: 'Starting from 1, not 0.' })),
    currentIterationDetail: Type.Optional(
      Type.String({
        description:
          'Needs to be set by the loop impl class before each iteration. The abstract loop class will append the request and response to it. Eg. The foreach Loop will clean up and set it as the current iteration element at the start of each loop. The post request and response will be appended to the value once they are available.',
      }),
    ),
    errorMsg: Type.Optional(Type.String({ description: 'Add the error message when loops fail.' })),
    failureLocation: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('SUBWORKFLOW'),
          Type.Literal('PARAM_OVERRIDING'),
          Type.Literal('PARAM_AGGREGATING'),
          Type.Literal('SETTING_ITERATION_ELEMENT'),
          Type.Literal('GETTING_LIST_TO_ITERATE'),
          Type.Literal('CONDITION_EVALUATION'),
          Type.Literal('BUILDING_REQUEST'),
        ],
        { description: 'Indicates where in the loop logic did it error out.' },
      ),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoLoopMetadata' },
)

export type EnterpriseCrmEventbusProtoLoopMetadata = Static<
  typeof EnterpriseCrmEventbusProtoLoopMetadataSchema
>

export const EnterpriseCrmEventbusProtoNextTaskSchema = Type.Object(
  {
    combinedConditions: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoCombinedConditionSchema, {
        description:
          'Combined condition for this task to become an eligible next task. Each of these combined_conditions are joined with logical OR. DEPRECATED: use `condition`',
      }),
    ),
    condition: Type.Optional(
      Type.String({
        description: 'Standard filter expression for this task to become an eligible next task.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'User-provided description intended to give more business context about the next task edge or condition.',
      }),
    ),
    label: Type.Optional(
      Type.String({ description: 'User-provided label that is attached to this edge in the UI.' }),
    ),
    taskConfigId: Type.Optional(Type.String({ description: 'ID of the next task.' })),
    taskNumber: Type.Optional(Type.String({ description: 'Task number of the next task.' })),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoNextTask',
    description:
      'The task that is next in line to be executed, if the condition specified evaluated to true.',
  },
)

export type EnterpriseCrmEventbusProtoNextTask = Static<
  typeof EnterpriseCrmEventbusProtoNextTaskSchema
>

export const EnterpriseCrmEventbusProtoNextTeardownTaskSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Required. Name of the next teardown task.' })),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoNextTeardownTask',
    description:
      'The teardown task that is next in line to be executed. We support only sequential execution of teardown tasks (i.e. no branching).',
  },
)

export type EnterpriseCrmEventbusProtoNextTeardownTask = Static<
  typeof EnterpriseCrmEventbusProtoNextTeardownTaskSchema
>

export const EnterpriseCrmEventbusProtoNodeIdentifierSchema = Type.Object(
  {
    elementIdentifier: Type.Optional(Type.String({ description: 'Configuration of the edge.' })),
    elementType: Type.Optional(
      Type.Union(
        [Type.Literal('UNKNOWN_TYPE'), Type.Literal('TASK_CONFIG'), Type.Literal('TRIGGER_CONFIG')],
        { description: 'Destination node where the edge ends. It can only be a task config.' },
      ),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoNodeIdentifier',
    description: 'Represents a node identifier (type + id). Next highest id: 3',
  },
)

export type EnterpriseCrmEventbusProtoNodeIdentifier = Static<
  typeof EnterpriseCrmEventbusProtoNodeIdentifierSchema
>

export const EnterpriseCrmEventbusProtoNotificationSchema = Type.Object(
  {
    buganizerNotification: Type.Optional(EnterpriseCrmEventbusProtoBuganizerNotificationSchema),
    emailAddress: Type.Optional(EnterpriseCrmEventbusProtoAddressSchema),
    escalatorQueue: Type.Optional(Type.String()),
    pubsubTopic: Type.Optional(Type.String()),
    request: Type.Optional(EnterpriseCrmEventbusProtoCustomSuspensionRequestSchema),
  },
  { ref: 'EnterpriseCrmEventbusProtoNotification' },
)

export type EnterpriseCrmEventbusProtoNotification = Static<
  typeof EnterpriseCrmEventbusProtoNotificationSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema = Type.Object(
  {
    descriptivePhrase: Type.Optional(
      Type.String({ description: 'A short phrase to describe what this parameter contains.' }),
    ),
    helpText: Type.Optional(
      Type.String({
        description:
          'Detailed help text for this parameter containing information not provided elsewhere. For example, instructions on how to migrate from a deprecated parameter.',
      }),
    ),
    hideDefaultValue: Type.Optional(
      Type.Boolean({ description: 'Whether the default value is hidden in the UI.' }),
    ),
    inputDisplayOption: Type.Optional(
      Type.Union([
        Type.Literal('DEFAULT'),
        Type.Literal('STRING_MULTI_LINE'),
        Type.Literal('NUMBER_SLIDER'),
        Type.Literal('BOOLEAN_TOGGLE'),
      ]),
    ),
    isHidden: Type.Optional(
      Type.Boolean({ description: 'Whether this field is hidden in the UI.' }),
    ),
    label: Type.Optional(Type.String({ description: 'A user-friendly label for the parameter.' })),
    parameterNameOption: Type.Optional(
      Type.Union([
        Type.Literal('DEFAULT_NOT_PARAMETER_NAME'),
        Type.Literal('IS_PARAMETER_NAME'),
        Type.Literal('KEY_IS_PARAMETER_NAME'),
        Type.Literal('VALUE_IS_PARAMETER_NAME'),
      ]),
    ),
    subSectionLabel: Type.Optional(
      Type.String({
        description:
          'A user-friendly label for subSection under which the parameter will be displayed.',
      }),
    ),
    uiPlaceholderText: Type.Optional(
      Type.String({
        description: 'Placeholder text which will appear in the UI input form for this parameter.',
      }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoParamSpecEntryConfig' },
)

export type EnterpriseCrmEventbusProtoParamSpecEntryConfig = Static<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema = Type.Object(
  {
    fullName: Type.Optional(
      Type.String({
        description:
          'The fully-qualified proto name. This message, for example, would be "enterprise.crm.eventbus.proto.ParamSpecEntry.ProtoDefinition".',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description: "Path to the proto file that contains the message type's definition.",
      }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinition' },
)

export type EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinition = Static<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema = Type.Object(
  {
    max: Type.Optional(
      Type.Number({ description: 'The inclusive maximum of the acceptable range.' }),
    ),
    min: Type.Optional(
      Type.Number({ description: 'The inclusive minimum of the acceptable range.' }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRange',
    description: 'Range used to validate doubles and floats.',
  },
)

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRange = Static<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema = Type.Object(
  {
    max: Type.Optional(
      Type.String({ description: 'The inclusive maximum of the acceptable range.' }),
    ),
    min: Type.Optional(
      Type.String({ description: 'The inclusive minimum of the acceptable range.' }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRange',
    description: 'Range used to validate longs and ints.',
  },
)

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRange = Static<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema = Type.Object(
  {
    exclusive: Type.Optional(
      Type.Boolean({
        description:
          'Whether the regex matcher is applied exclusively (if true, matching values will be rejected).',
      }),
    ),
    regex: Type.Optional(Type.String({ description: 'The regex applied to the input value(s).' })),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegex',
    description: 'Rule used to validate strings.',
  },
)

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegex = Static<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema
>

export const EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema = Type.Object(
  {
    doubleRange: Type.Optional(
      EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleDoubleRangeSchema,
    ),
    intRange: Type.Optional(EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleIntRangeSchema),
    stringRegex: Type.Optional(
      EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleStringRegexSchema,
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoParamSpecEntryValidationRule' },
)

export type EnterpriseCrmEventbusProtoParamSpecEntryValidationRule = Static<
  typeof EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema
>

export const EnterpriseCrmEventbusProtoParameterMapFieldSchema = Type.Object(
  {
    literalValue: Type.Optional(EnterpriseCrmEventbusProtoParameterValueTypeSchema),
    referenceKey: Type.Optional(
      Type.String({ description: 'Referencing one of the WF variables.' }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoParameterMapField',
    description: 'Field represents either the key or value in an entry.',
  },
)

export type EnterpriseCrmEventbusProtoParameterMapField = Static<
  typeof EnterpriseCrmEventbusProtoParameterMapFieldSchema
>

export const EnterpriseCrmEventbusProtoParameterMapEntrySchema = Type.Object(
  {
    key: Type.Optional(EnterpriseCrmEventbusProtoParameterMapFieldSchema),
    value: Type.Optional(EnterpriseCrmEventbusProtoParameterMapFieldSchema),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoParameterMapEntry',
    description: 'Entry is a pair of key and value.',
  },
)

export type EnterpriseCrmEventbusProtoParameterMapEntry = Static<
  typeof EnterpriseCrmEventbusProtoParameterMapEntrySchema
>

export const EnterpriseCrmEventbusProtoParameterMapSchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(EnterpriseCrmEventbusProtoParameterMapEntrySchema)),
    keyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('STRING_VALUE'),
          Type.Literal('INT_VALUE'),
          Type.Literal('DOUBLE_VALUE'),
          Type.Literal('BOOLEAN_VALUE'),
          Type.Literal('PROTO_VALUE'),
          Type.Literal('SERIALIZED_OBJECT_VALUE'),
          Type.Literal('STRING_ARRAY'),
          Type.Literal('INT_ARRAY'),
          Type.Literal('DOUBLE_ARRAY'),
          Type.Literal('PROTO_ARRAY'),
          Type.Literal('PROTO_ENUM'),
          Type.Literal('BOOLEAN_ARRAY'),
          Type.Literal('PROTO_ENUM_ARRAY'),
          Type.Literal('BYTES'),
          Type.Literal('BYTES_ARRAY'),
          Type.Literal('NON_SERIALIZABLE_OBJECT'),
          Type.Literal('JSON_VALUE'),
        ],
        {
          description:
            'Option to specify key value type for all entries of the map. If provided then field types for all entries must conform to this.',
        },
      ),
    ),
    valueType: Type.Optional(
      Type.Union([
        Type.Literal('DATA_TYPE_UNSPECIFIED'),
        Type.Literal('STRING_VALUE'),
        Type.Literal('INT_VALUE'),
        Type.Literal('DOUBLE_VALUE'),
        Type.Literal('BOOLEAN_VALUE'),
        Type.Literal('PROTO_VALUE'),
        Type.Literal('SERIALIZED_OBJECT_VALUE'),
        Type.Literal('STRING_ARRAY'),
        Type.Literal('INT_ARRAY'),
        Type.Literal('DOUBLE_ARRAY'),
        Type.Literal('PROTO_ARRAY'),
        Type.Literal('PROTO_ENUM'),
        Type.Literal('BOOLEAN_ARRAY'),
        Type.Literal('PROTO_ENUM_ARRAY'),
        Type.Literal('BYTES'),
        Type.Literal('BYTES_ARRAY'),
        Type.Literal('NON_SERIALIZABLE_OBJECT'),
        Type.Literal('JSON_VALUE'),
      ]),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoParameterMap',
    description:
      'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
  },
)

export type EnterpriseCrmEventbusProtoParameterMap = Static<
  typeof EnterpriseCrmEventbusProtoParameterMapSchema
>

export const EnterpriseCrmEventbusProtoScatterResponseSchema = Type.Object(
  {
    errorMsg: Type.Optional(
      Type.String({ description: 'The error message of the failure if applicable.' }),
    ),
    executionIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The execution ids of each Subworkflow fired by this scatter.',
      }),
    ),
    isSuccessful: Type.Optional(
      Type.Boolean({
        description:
          'If execution is sync, this is true if the execution passed and false if it failed. If the execution is async, this is true if the WF was fired off successfully, and false if it failed to execute. The success or failure of the subworkflows executed are not captured.',
      }),
    ),
    responseParams: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoParameterEntrySchema, {
        description:
          'A list of all the response parameters in the aggregtorMap stored with the remapped key.',
      }),
    ),
    scatterElement: Type.Optional(EnterpriseCrmEventbusProtoParameterValueTypeSchema),
  },
  { ref: 'EnterpriseCrmEventbusProtoScatterResponse' },
)

export type EnterpriseCrmEventbusProtoScatterResponse = Static<
  typeof EnterpriseCrmEventbusProtoScatterResponseSchema
>

export const EnterpriseCrmEventbusProtoSuccessPolicySchema = Type.Object(
  {
    finalState: Type.Optional(
      Type.Union(
        [Type.Literal('UNSPECIFIED'), Type.Literal('SUCCEEDED'), Type.Literal('SUSPENDED')],
        {
          description:
            'State to which the execution snapshot status will be set if the task succeeds.',
        },
      ),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoSuccessPolicy',
    description: 'Policy that dictates the behavior for the task after it completes successfully.',
  },
)

export type EnterpriseCrmEventbusProtoSuccessPolicy = Static<
  typeof EnterpriseCrmEventbusProtoSuccessPolicySchema
>

export const EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema = Type.Object(
  { emailAddress: Type.Optional(Type.String()), gaiaId: Type.Optional(Type.String()) },
  { ref: 'EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentity' },
)

export type EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentity = Static<
  typeof EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema
>

export const EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema = Type.Object(
  {
    gaiaIdentity: Type.Optional(
      EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema,
    ),
    googleGroup: Type.Optional(
      EnterpriseCrmEventbusProtoSuspensionAuthPermissionsGaiaIdentitySchema,
    ),
    loasRole: Type.Optional(Type.String()),
    mdbGroup: Type.Optional(Type.String()),
  },
  { ref: 'EnterpriseCrmEventbusProtoSuspensionAuthPermissions', description: 'LINT.IfChange' },
)

export type EnterpriseCrmEventbusProtoSuspensionAuthPermissions = Static<
  typeof EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema
>

export const EnterpriseCrmEventbusProtoSuspensionExpirationSchema = Type.Object(
  {
    expireAfterMs: Type.Optional(
      Type.Integer({
        description: 'Milliseconds after which the suspension expires, if no action taken.',
      }),
    ),
    liftWhenExpired: Type.Optional(
      Type.Boolean({
        description:
          'Whether the suspension will be REJECTED or LIFTED upon expiration. REJECTED is the default behavior.',
      }),
    ),
    remindAfterMs: Type.Optional(
      Type.Integer({
        description:
          'Milliseconds after which the previous suspension action reminder, if any, is sent using the selected notification option, for a suspension which is still PENDING_UNSPECIFIED.',
      }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoSuspensionExpiration' },
)

export type EnterpriseCrmEventbusProtoSuspensionExpiration = Static<
  typeof EnterpriseCrmEventbusProtoSuspensionExpirationSchema
>

export const EnterpriseCrmEventbusProtoSuspensionConfigSchema = Type.Object(
  {
    customMessage: Type.Optional(
      Type.String({
        description:
          'Optional information to provide recipients of the suspension in addition to the resolution URL, typically containing relevant parameter values from the originating workflow.',
      }),
    ),
    notifications: Type.Optional(Type.Array(EnterpriseCrmEventbusProtoNotificationSchema)),
    suspensionExpiration: Type.Optional(EnterpriseCrmEventbusProtoSuspensionExpirationSchema),
    whoMayResolve: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoSuspensionAuthPermissionsSchema, {
        description: 'Identities able to resolve this suspension.',
      }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoSuspensionConfig' },
)

export type EnterpriseCrmEventbusProtoSuspensionConfig = Static<
  typeof EnterpriseCrmEventbusProtoSuspensionConfigSchema
>

export const EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema = Type.Object(
  {
    resolvedBy: Type.Optional(Type.String()),
    resolvedByCpi: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
  },
  { ref: 'EnterpriseCrmEventbusProtoSuspensionResolutionInfoAudit' },
)

export type EnterpriseCrmEventbusProtoSuspensionResolutionInfoAudit = Static<
  typeof EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema
>

export const EnterpriseCrmEventbusProtoSuspensionResolutionInfoSchema = Type.Object(
  {
    audit: Type.Optional(EnterpriseCrmEventbusProtoSuspensionResolutionInfoAuditSchema),
    clientId: Type.Optional(Type.String({ description: 'The event data user sends as request.' })),
    cloudKmsConfig: Type.Optional(EnterpriseCrmEventbusProtoCloudKmsConfigSchema),
    createdTimestamp: Type.Optional(Type.String({ description: 'Auto-generated.' })),
    encryptedSuspensionResolutionInfo: Type.Optional(
      Type.String({ description: 'Encrypted SuspensionResolutionInfo' }),
    ),
    eventExecutionInfoId: Type.Optional(
      Type.String({ description: 'Required. ID of the associated execution.' }),
    ),
    externalTraffic: Type.Optional(EnterpriseCrmEventbusProtoExternalTrafficSchema),
    lastModifiedTimestamp: Type.Optional(Type.String({ description: 'Auto-generated.' })),
    product: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_PRODUCT'),
          Type.Literal('IP'),
          Type.Literal('APIGEE'),
          Type.Literal('SECURITY'),
        ],
        {
          description:
            'Which Google product the suspension belongs to. If not set, the suspension belongs to Integration Platform by default.',
        },
      ),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Literal('PENDING_UNSPECIFIED'),
        Type.Literal('REJECTED'),
        Type.Literal('LIFTED'),
        Type.Literal('CANCELED'),
      ]),
    ),
    suspensionConfig: Type.Optional(EnterpriseCrmEventbusProtoSuspensionConfigSchema),
    suspensionId: Type.Optional(
      Type.String({ description: 'Primary key for the SuspensionResolutionInfoTable.' }),
    ),
    taskNumber: Type.Optional(
      Type.String({ description: 'Required. Task number of the associated SuspensionTask.' }),
    ),
    workflowName: Type.Optional(
      Type.String({ description: 'Required. The name of the originating workflow.' }),
    ),
    wrappedDek: Type.Optional(Type.String({ description: 'Wrapped dek' })),
  },
  { ref: 'EnterpriseCrmEventbusProtoSuspensionResolutionInfo' },
)

export type EnterpriseCrmEventbusProtoSuspensionResolutionInfo = Static<
  typeof EnterpriseCrmEventbusProtoSuspensionResolutionInfoSchema
>

export const EnterpriseCrmEventbusProtoTaskAlertConfigSchema = Type.Object(
  {
    aggregationPeriod: Type.Optional(
      Type.String({
        description:
          'The period over which the metric value should be aggregated and evaluated. Format is , where integer should be a positive integer and unit should be one of (s,m,h,d,w) meaning (second, minute, hour, day, week).',
      }),
    ),
    alertDisabled: Type.Optional(
      Type.Boolean({
        description:
          'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this workflow alert.',
      }),
    ),
    alertName: Type.Optional(
      Type.String({
        description:
          'A name to identify this alert. This will be displayed in the alert subject. If set, this name should be unique in within the scope of the containing workflow.',
      }),
    ),
    clientId: Type.Optional(
      Type.String({
        description:
          "Client associated with this alert configuration. Must be a client enabled in one of the containing workflow's triggers.",
      }),
    ),
    durationThresholdMs: Type.Optional(
      Type.String({
        description:
          'Should be specified only for TASK_AVERAGE_DURATION and TASK_PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
      }),
    ),
    errorEnumList: Type.Optional(EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema),
    metricType: Type.Optional(
      Type.Union([
        Type.Literal('METRIC_TYPE_UNSPECIFIED'),
        Type.Literal('TASK_ERROR_RATE'),
        Type.Literal('TASK_WARNING_RATE'),
        Type.Literal('TASK_RATE'),
        Type.Literal('TASK_AVERAGE_DURATION'),
        Type.Literal('TASK_PERCENTILE_DURATION'),
      ]),
    ),
    numAggregationPeriods: Type.Optional(
      Type.Integer({
        description:
          'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
      }),
    ),
    onlyFinalAttempt: Type.Optional(
      Type.Boolean({ description: 'Only count final task attempts, not retries.' }),
    ),
    playbookUrl: Type.Optional(
      Type.String({
        description: 'Link to a playbook for resolving the issue that triggered this alert.',
      }),
    ),
    thresholdType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_THRESHOLD_TYPE'),
          Type.Literal('EXPECTED_MIN'),
          Type.Literal('EXPECTED_MAX'),
        ],
        {
          description:
            'The threshold type for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
        },
      ),
    ),
    thresholdValue: Type.Optional(EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema),
    warningEnumList: Type.Optional(EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoTaskAlertConfig',
    description:
      'Message to be used to configure alerting in the {@code TaskConfig} protos for tasks in an event.',
  },
)

export type EnterpriseCrmEventbusProtoTaskAlertConfig = Static<
  typeof EnterpriseCrmEventbusProtoTaskAlertConfigSchema
>

export const EnterpriseCrmEventbusProtoTaskMetadataAdminSchema = Type.Object(
  { googleGroupEmail: Type.Optional(Type.String()), userEmail: Type.Optional(Type.String()) },
  {
    ref: 'EnterpriseCrmEventbusProtoTaskMetadataAdmin',
    description:
      'Admins are owners of a Task, and have all permissions on a particular task identified by the task name. By default, Eventbus periodically scans all task metadata and syncs (adds) any new admins defined here to Zanzibar.',
  },
)

export type EnterpriseCrmEventbusProtoTaskMetadataAdmin = Static<
  typeof EnterpriseCrmEventbusProtoTaskMetadataAdminSchema
>

export const EnterpriseCrmEventbusProtoTaskMetadataSchema = Type.Object(
  {
    activeTaskName: Type.Optional(
      Type.String({
        description:
          'The new task name to replace the current task if it is deprecated. Otherwise, it is the same as the current task name.',
      }),
    ),
    admins: Type.Optional(Type.Array(EnterpriseCrmEventbusProtoTaskMetadataAdminSchema)),
    category: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED_CATEGORY'),
        Type.Literal('CUSTOM'),
        Type.Literal('FLOW_CONTROL'),
        Type.Literal('DATA_MANIPULATION'),
        Type.Literal('SCRIPTING'),
        Type.Literal('CONNECTOR'),
        Type.Literal('HIDDEN'),
        Type.Literal('CLOUD_SYSTEMS'),
        Type.Literal('CUSTOM_TASK_TEMPLATE'),
        Type.Literal('TASK_RECOMMENDATIONS'),
      ]),
    ),
    codeSearchLink: Type.Optional(
      Type.String({ description: 'The Code Search link to the Task Java file.' }),
    ),
    defaultJsonValidationOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_JSON_VALIDATION_OPTION'),
          Type.Literal('SKIP'),
          Type.Literal('PRE_EXECUTION'),
          Type.Literal('POST_EXECUTION'),
          Type.Literal('PRE_POST_EXECUTION'),
        ],
        {
          description:
            "Controls whether JSON workflow parameters are validated against provided schemas before and/or after this task's execution.",
        },
      ),
    ),
    defaultSpec: Type.Optional(
      Type.String({
        description:
          'Contains the initial configuration of the task with default values set. For now, The string should be compatible to an ASCII-proto format.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'In a few sentences, describe the purpose and usage of the task.',
      }),
    ),
    descriptiveName: Type.Optional(
      Type.String({
        description:
          'The string name to show on the task list on the Workflow editor screen. This should be a very short, one to two words name for the task. (e.g. "Send Mail")',
      }),
    ),
    docMarkdown: Type.Optional(
      Type.String({
        description: 'Snippet of markdown documentation to embed in the RHP for this task.',
      }),
    ),
    externalCategory: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED_EXTERNAL_CATEGORY'),
        Type.Literal('CORE'),
        Type.Literal('CONNECTORS'),
      ]),
    ),
    externalCategorySequence: Type.Optional(
      Type.Integer({
        description:
          'Sequence with which the task in specific category to be displayed in task discovery panel for external users.',
      }),
    ),
    externalDocHtml: Type.Optional(
      Type.String({
        description: 'External-facing documention embedded in the RHP for this task.',
      }),
    ),
    externalDocLink: Type.Optional(
      Type.String({
        description: 'Doc link for external-facing documentation (separate from g3doc).',
      }),
    ),
    externalDocMarkdown: Type.Optional(
      Type.String({ description: 'DEPRECATED: Use external_doc_html.' }),
    ),
    g3DocLink: Type.Optional(
      Type.String({ description: 'URL to the associated G3 Doc for the task if available' }),
    ),
    iconLink: Type.Optional(
      Type.String({
        description:
          'URL to gstatic image icon for this task. This icon shows up on the task list panel along with the task name in the Workflow Editor screen. Use the 24p, 2x, gray color icon image format.',
      }),
    ),
    isDeprecated: Type.Optional(
      Type.Boolean({
        description: 'The deprecation status of the current task. Default value is false;',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The actual class name or the annotated name of the task. Task Author should initialize this field with value from the getName() method of the Task class.',
      }),
    ),
    standaloneExternalDocHtml: Type.Optional(
      Type.String({
        description:
          'External-facing documention for standalone IP in pantheon embedded in the RHP for this task. Non null only if different from external_doc_html',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_STATUS'),
          Type.Literal('DEFAULT_INACTIVE'),
          Type.Literal('ACTIVE'),
        ],
        {
          description:
            'Allows author to indicate if the task is ready to use or not. If not set, then it will default to INACTIVE.',
        },
      ),
    ),
    system: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED_SYSTEM'),
        Type.Literal('GENERIC'),
        Type.Literal('BUGANIZER'),
        Type.Literal('SALESFORCE'),
        Type.Literal('CLOUD_SQL'),
        Type.Literal('PLX'),
        Type.Literal('SHEETS'),
        Type.Literal('GOOGLE_GROUPS'),
        Type.Literal('EMAIL'),
        Type.Literal('SPANNER'),
        Type.Literal('DATA_BRIDGE'),
      ]),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of tags that pertain to a particular task. This can be used to improve the searchability of tasks with several names ("REST Caller" vs. "Call REST Endpoint") or to help users find tasks based on related words.',
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoTaskMetadata',
    description: 'TaskMetadata are attributes that are associated to every common Task we have.',
  },
)

export type EnterpriseCrmEventbusProtoTaskMetadata = Static<
  typeof EnterpriseCrmEventbusProtoTaskMetadataSchema
>

export const EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema = Type.Object(
  {
    moduleId: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_TASK_MODULE'),
          Type.Literal('LABEL'),
          Type.Literal('ERROR_HANDLING'),
          Type.Literal('TASK_PARAM_TABLE'),
          Type.Literal('TASK_PARAM_FORM'),
          Type.Literal('PRECONDITION'),
          Type.Literal('SCRIPT_EDITOR'),
          Type.Literal('RPC'),
          Type.Literal('TASK_SUMMARY'),
          Type.Literal('SUSPENSION'),
          Type.Literal('RPC_TYPED'),
          Type.Literal('SUB_WORKFLOW'),
          Type.Literal('APPS_SCRIPT_NAVIGATOR'),
          Type.Literal('SUB_WORKFLOW_FOR_EACH_LOOP'),
          Type.Literal('FIELD_MAPPING'),
          Type.Literal('README'),
          Type.Literal('REST_CALLER'),
          Type.Literal('SUB_WORKFLOW_SCATTER_GATHER'),
          Type.Literal('CLOUD_SQL'),
          Type.Literal('GENERIC_CONNECTOR_TASK'),
        ],
        { description: 'ID of the config module.' },
      ),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoTaskUiModuleConfig',
    description: 'Task author would use this type to configure a config module.',
  },
)

export type EnterpriseCrmEventbusProtoTaskUiModuleConfig = Static<
  typeof EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema
>

export const EnterpriseCrmEventbusProtoTaskUiConfigSchema = Type.Object(
  {
    taskUiModuleConfigs: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoTaskUiModuleConfigSchema, {
        description: 'Configurations of included config modules.',
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoTaskUiConfig',
    description:
      'Task authors would use this type to configure the UI for a particular task by specifying what UI config modules should be included to compose the UI. Learn more about config module framework:',
  },
)

export type EnterpriseCrmEventbusProtoTaskUiConfig = Static<
  typeof EnterpriseCrmEventbusProtoTaskUiConfigSchema
>

export const EnterpriseCrmEventbusProtoTeardownTaskConfigSchema = Type.Object(
  {
    creatorEmail: Type.Optional(Type.String({ description: "The creator's email address." })),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Unique identifier of the teardown task within this Config. We use this field as the identifier to find next teardown tasks.',
      }),
    ),
    nextTeardownTask: Type.Optional(EnterpriseCrmEventbusProtoNextTeardownTaskSchema),
    parameters: Type.Optional(EnterpriseCrmEventbusProtoEventParametersSchema),
    properties: Type.Optional(EnterpriseCrmEventbusProtoEventBusPropertiesSchema),
    teardownTaskImplementationClassName: Type.Optional(
      Type.String({ description: 'Required. Implementation class name.' }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoTeardownTaskConfig' },
)

export type EnterpriseCrmEventbusProtoTeardownTaskConfig = Static<
  typeof EnterpriseCrmEventbusProtoTeardownTaskConfigSchema
>

export const EnterpriseCrmEventbusProtoTeardownSchema = Type.Object(
  {
    teardownTaskConfigs: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoTeardownTaskConfigSchema, { description: 'Required.' }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoTeardown' },
)

export type EnterpriseCrmEventbusProtoTeardown = Static<
  typeof EnterpriseCrmEventbusProtoTeardownSchema
>

export const EnterpriseCrmEventbusProtoTriggerCriteriaSchema = Type.Object(
  {
    condition: Type.Optional(
      Type.String({
        description:
          "Required. Standard filter expression, when true the workflow will be executed. If there's no trigger_criteria_task_implementation_class_name specified, the condition will be validated directly.",
      }),
    ),
    parameters: Type.Optional(EnterpriseCrmEventbusProtoEventParametersSchema),
    triggerCriteriaTaskImplementationClassName: Type.Optional(
      Type.String({
        description:
          'Optional. Implementation class name. The class should implement the “TypedTask” interface.',
      }),
    ),
  },
  { ref: 'EnterpriseCrmEventbusProtoTriggerCriteria' },
)

export type EnterpriseCrmEventbusProtoTriggerCriteria = Static<
  typeof EnterpriseCrmEventbusProtoTriggerCriteriaSchema
>

export const EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema = Type.Object(
  {
    aggregationPeriod: Type.Optional(
      Type.String({
        description:
          'For an EXPECTED_MIN threshold, this aggregation_period must be lesser than 24 hours.',
      }),
    ),
    alertDisabled: Type.Optional(
      Type.Boolean({
        description:
          'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this workflow alert.',
      }),
    ),
    alertName: Type.Optional(
      Type.String({
        description:
          'A name to identify this alert. This will be displayed in the alert subject. If set, this name should be unique within the scope of the workflow.',
      }),
    ),
    clientId: Type.Optional(
      Type.String({ description: 'Client associated with this alert configuration.' }),
    ),
    durationThresholdMs: Type.Optional(
      Type.String({
        description:
          'Should be specified only for *AVERAGE_DURATION and *PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
      }),
    ),
    errorEnumList: Type.Optional(EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema),
    metricType: Type.Optional(
      Type.Union([
        Type.Literal('METRIC_TYPE_UNSPECIFIED'),
        Type.Literal('EVENT_ERROR_RATE'),
        Type.Literal('EVENT_WARNING_RATE'),
        Type.Literal('TASK_ERROR_RATE'),
        Type.Literal('TASK_WARNING_RATE'),
        Type.Literal('TASK_RATE'),
        Type.Literal('EVENT_RATE'),
        Type.Literal('EVENT_AVERAGE_DURATION'),
        Type.Literal('EVENT_PERCENTILE_DURATION'),
        Type.Literal('TASK_AVERAGE_DURATION'),
        Type.Literal('TASK_PERCENTILE_DURATION'),
      ]),
    ),
    numAggregationPeriods: Type.Optional(
      Type.Integer({
        description:
          'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
      }),
    ),
    onlyFinalAttempt: Type.Optional(
      Type.Boolean({
        description:
          'For either events or tasks, depending on the type of alert, count only final attempts, not retries.',
      }),
    ),
    playbookUrl: Type.Optional(
      Type.String({
        description: 'Link to a playbook for resolving the issue that triggered this alert.',
      }),
    ),
    thresholdType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_THRESHOLD_TYPE'),
          Type.Literal('EXPECTED_MIN'),
          Type.Literal('EXPECTED_MAX'),
        ],
        {
          description:
            'The threshold type, whether lower(expected_min) or upper(expected_max), for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
        },
      ),
    ),
    thresholdValue: Type.Optional(EnterpriseCrmEventbusProtoBaseAlertConfigThresholdValueSchema),
    warningEnumList: Type.Optional(EnterpriseCrmEventbusProtoBaseAlertConfigErrorEnumListSchema),
  },
  {
    ref: 'EnterpriseCrmEventbusProtoWorkflowAlertConfig',
    description:
      'Message to be used to configure custom alerting in the {@code EventConfig} protos for an event.',
  },
)

export type EnterpriseCrmEventbusProtoWorkflowAlertConfig = Static<
  typeof EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema
>

export const EnterpriseCrmEventbusStatsDimensionsSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String()),
    enumFilterType: Type.Optional(
      Type.Union([Type.Literal('DEFAULT_INCLUSIVE'), Type.Literal('EXCLUSIVE')], {
        description: 'Whether to include or exclude the enums matching the regex.',
      }),
    ),
    errorEnumString: Type.Optional(Type.String()),
    retryAttempt: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('FINAL'),
        Type.Literal('RETRYABLE'),
        Type.Literal('CANCELED'),
      ]),
    ),
    taskName: Type.Optional(Type.String()),
    taskNumber: Type.Optional(Type.String()),
    triggerId: Type.Optional(
      Type.String({
        description:
          'Stats have been or will be aggregated on set fields for any semantically-meaningful combination.',
      }),
    ),
    warningEnumString: Type.Optional(Type.String()),
    workflowId: Type.Optional(Type.String()),
    workflowName: Type.Optional(Type.String()),
  },
  { ref: 'EnterpriseCrmEventbusStatsDimensions' },
)

export type EnterpriseCrmEventbusStatsDimensions = Static<
  typeof EnterpriseCrmEventbusStatsDimensionsSchema
>

export const EnterpriseCrmEventbusStatsSchema = Type.Object(
  {
    dimensions: Type.Optional(EnterpriseCrmEventbusStatsDimensionsSchema),
    durationInSeconds: Type.Optional(Type.Number({ description: 'Average duration in seconds.' })),
    errorRate: Type.Optional(Type.Number({ description: 'Average error rate.' })),
    qps: Type.Optional(Type.Number({ description: 'Queries per second.' })),
    warningRate: Type.Optional(Type.Number({ description: 'Average warning rate.' })),
  },
  {
    ref: 'EnterpriseCrmEventbusStats',
    description: 'Stats for the requested dimensions: QPS, duration, and error/warning rate',
  },
)

export type EnterpriseCrmEventbusStats = Static<typeof EnterpriseCrmEventbusStatsSchema>

export const EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema = Type.Object(
  { booleanValues: Type.Optional(Type.Array(Type.Boolean())) },
  { ref: 'EnterpriseCrmFrontendsEventbusProtoBooleanParameterArray' },
)

export type EnterpriseCrmFrontendsEventbusProtoBooleanParameterArray = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema = Type.Object(
  { doubleValues: Type.Optional(Type.Array(Type.Number())) },
  { ref: 'EnterpriseCrmFrontendsEventbusProtoDoubleParameterArray' },
)

export type EnterpriseCrmFrontendsEventbusProtoDoubleParameterArray = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema = Type.Object(
  { intValues: Type.Optional(Type.Array(Type.String())) },
  { ref: 'EnterpriseCrmFrontendsEventbusProtoIntParameterArray' },
)

export type EnterpriseCrmFrontendsEventbusProtoIntParameterArray = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema = Type.Object(
  {
    protoValues: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
      ),
    ),
  },
  { ref: 'EnterpriseCrmFrontendsEventbusProtoProtoParameterArray' },
)

export type EnterpriseCrmFrontendsEventbusProtoProtoParameterArray = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema = Type.Object(
  { objectValue: Type.Optional(Type.String()) },
  { ref: 'EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameter' },
)

export type EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameter = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema
>

export const EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema = Type.Object(
  { stringValues: Type.Optional(Type.Array(Type.String())) },
  { ref: 'EnterpriseCrmFrontendsEventbusProtoStringParameterArray' },
)

export type EnterpriseCrmFrontendsEventbusProtoStringParameterArray = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema = Type.Object(
  {
    booleanArray: Type.Optional(EnterpriseCrmFrontendsEventbusProtoBooleanParameterArraySchema),
    booleanValue: Type.Optional(Type.Boolean()),
    doubleArray: Type.Optional(EnterpriseCrmFrontendsEventbusProtoDoubleParameterArraySchema),
    doubleValue: Type.Optional(Type.Number()),
    intArray: Type.Optional(EnterpriseCrmFrontendsEventbusProtoIntParameterArraySchema),
    intValue: Type.Optional(Type.String()),
    jsonValue: Type.Optional(Type.String()),
    protoArray: Type.Optional(EnterpriseCrmFrontendsEventbusProtoProtoParameterArraySchema),
    protoValue: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
      ),
    ),
    serializedObjectValue: Type.Optional(
      EnterpriseCrmFrontendsEventbusProtoSerializedObjectParameterSchema,
    ),
    stringArray: Type.Optional(EnterpriseCrmFrontendsEventbusProtoStringParameterArraySchema),
    stringValue: Type.Optional(Type.String()),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoParameterValueType',
    description: 'To support various types of parameter values. Next available id: 14',
  },
)

export type EnterpriseCrmFrontendsEventbusProtoParameterValueType = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema = Type.Object(
  {
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('STRING_VALUE'),
          Type.Literal('INT_VALUE'),
          Type.Literal('DOUBLE_VALUE'),
          Type.Literal('BOOLEAN_VALUE'),
          Type.Literal('PROTO_VALUE'),
          Type.Literal('SERIALIZED_OBJECT_VALUE'),
          Type.Literal('STRING_ARRAY'),
          Type.Literal('INT_ARRAY'),
          Type.Literal('DOUBLE_ARRAY'),
          Type.Literal('PROTO_ARRAY'),
          Type.Literal('PROTO_ENUM'),
          Type.Literal('BOOLEAN_ARRAY'),
          Type.Literal('PROTO_ENUM_ARRAY'),
          Type.Literal('BYTES'),
          Type.Literal('BYTES_ARRAY'),
          Type.Literal('NON_SERIALIZABLE_OBJECT'),
          Type.Literal('JSON_VALUE'),
        ],
        { description: 'Explicitly getting the type of the parameter.' },
      ),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the workflow definition.',
      }),
    ),
    value: Type.Optional(EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoParameterEntry',
    description: 'Key-value pair of EventBus parameters.',
  },
)

export type EnterpriseCrmFrontendsEventbusProtoParameterEntry = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventParametersSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same workflow execution.',
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoEventParameters',
    description:
      'LINT.IfChange This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus. Please see',
  },
)

export type EnterpriseCrmFrontendsEventbusProtoEventParameters = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoEventParametersSchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema = Type.Object(
  {
    checkpointTaskNumber: Type.Optional(
      Type.String({
        description:
          'Indicates "right after which checkpoint task\'s execution" this snapshot is taken.',
      }),
    ),
    conditionResults: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoConditionResultSchema, {
        description: 'All of the computed conditions that been calculated.',
      }),
    ),
    diffParams: Type.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    eventExecutionInfoId: Type.Optional(
      Type.String({ description: 'Points to the event execution info this snapshot belongs to.' }),
    ),
    eventExecutionSnapshotId: Type.Optional(
      Type.String({
        description: 'Auto-generated. Used as primary key for EventExecutionSnapshots table.',
      }),
    ),
    eventExecutionSnapshotMetadata: Type.Optional(
      EnterpriseCrmEventbusProtoEventExecutionSnapshotEventExecutionSnapshotMetadataSchema,
    ),
    eventParams: Type.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    snapshotTime: Type.Optional(
      Type.String({ description: 'Indicates when this snapshot is taken.' }),
    ),
    taskExecutionDetails: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoTaskExecutionDetailsSchema, {
        description: 'All of the task execution details at the given point of time.',
      }),
    ),
    taskName: Type.Optional(
      Type.String({ description: 'The task name associated with this snapshot. Could be empty.' }),
    ),
  },
  { ref: 'EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshot' },
)

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshot = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema = Type.Object(
  {
    eventAttemptStats: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoEventExecutionDetailsEventAttemptStatsSchema),
    ),
    eventExecutionSnapshot: Type.Optional(
      Type.Array(EnterpriseCrmFrontendsEventbusProtoEventExecutionSnapshotSchema, {
        description:
          'After snapshot migration, this field will no longer be populated, but old execution snapshots will still be accessible.',
      }),
    ),
    eventExecutionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('ON_HOLD'),
          Type.Literal('IN_PROCESS'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELED'),
          Type.Literal('RETRY_ON_HOLD'),
          Type.Literal('SUSPENDED'),
        ],
        { description: 'The execution state of this event.' },
      ),
    ),
    eventRetriesFromBeginningCount: Type.Optional(
      Type.Integer({
        description:
          'Indicates the number of times the execution has restarted from the beginning.',
      }),
    ),
    logFilePath: Type.Optional(
      Type.String({ description: 'The log file path (aka. cns address) for this event.' }),
    ),
    networkAddress: Type.Optional(
      Type.String({
        description:
          'The network address (aka. bns address) that indicates where the event executor is running.',
      }),
    ),
    nextExecutionTime: Type.Optional(
      Type.String({
        description:
          'Next scheduled execution time in case the execution status was RETRY_ON_HOLD.',
      }),
    ),
    ryeLockUnheldCount: Type.Optional(
      Type.Integer({
        description:
          "Used internally and shouldn't be exposed to users. A counter for the cron job to record how many times this event is in in_process state but don't have a lock consecutively/",
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoEventExecutionDetails',
    description:
      'Contains the details of the execution info of this event: this includes the tasks execution details plus the event execution statistics. Next available id: 10',
  },
)

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionDetails = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema
>

export const EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String({ description: 'The event data user sends as request.' })),
    createTime: Type.Optional(Type.String({ description: 'Auto-generated.' })),
    errorCode: Type.Optional(CrmlogErrorCodeSchema),
    errors: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoErrorDetailSchema, {
        description:
          'Errors, warnings, and informationals associated with the workflow/task. The order in which the errors were added by the workflow/task is maintained.',
      }),
    ),
    eventExecutionDetails: Type.Optional(
      EnterpriseCrmFrontendsEventbusProtoEventExecutionDetailsSchema,
    ),
    eventExecutionInfoId: Type.Optional(
      Type.String({ description: 'Auto-generated primary key.' }),
    ),
    executionTraceInfo: Type.Optional(EnterpriseCrmEventbusProtoExecutionTraceInfoSchema),
    lastModifiedTime: Type.Optional(Type.String({ description: 'Auto-generated.' })),
    postMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('POST'),
          Type.Literal('POST_TO_QUEUE'),
          Type.Literal('SCHEDULE'),
          Type.Literal('POST_BY_EVENT_CONFIG_ID'),
          Type.Literal('POST_WITH_EVENT_DETAILS'),
        ],
        { description: 'The ways user posts this event.' },
      ),
    ),
    product: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_PRODUCT'),
          Type.Literal('IP'),
          Type.Literal('APIGEE'),
          Type.Literal('SECURITY'),
        ],
        {
          description:
            'Which Google product the execution_info belongs to. If not set, the execution_info belongs to Integration Platform by default.',
        },
      ),
    ),
    requestId: Type.Optional(
      Type.String({ description: 'Optional. This is used to de-dup incoming request.' }),
    ),
    requestParams: Type.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    responseParams: Type.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    snapshotNumber: Type.Optional(Type.String({ description: 'Workflow snapshot number.' })),
    tenant: Type.Optional(
      Type.String({
        description:
          'Tenant this event is created. Used to reschedule the event to correct tenant.',
      }),
    ),
    triggerId: Type.Optional(
      Type.String({
        description:
          'The trigger id of the workflow trigger config. If both trigger_id and client_id is present, the workflow is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
      }),
    ),
    workflowId: Type.Optional(
      Type.String({ description: 'Required. Pointer to the workflow it is executing.' }),
    ),
    workflowName: Type.Optional(Type.String({ description: 'Name of the workflow.' })),
    workflowRetryBackoffIntervalSeconds: Type.Optional(
      Type.String({
        description:
          'Time interval in seconds to schedule retry of workflow in manifold when workflow is already running',
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoEventExecutionInfo',
    description:
      'Contains all the execution details for a workflow instance. Next available id: 24',
  },
)

export type EnterpriseCrmFrontendsEventbusProtoEventExecutionInfo = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema = Type.Object(
  {
    className: Type.Optional(
      Type.String({
        description:
          'The FQCN of the Java object this represents. A string, for example, would be "java.lang.String". If this is "java.lang.Object", the parameter can be of any type.',
      }),
    ),
    collectionElementClassName: Type.Optional(
      Type.String({
        description:
          'If it is a collection of objects, this would be the FCQN of every individual element in the collection. If this is "java.lang.Object", the parameter is a collection of any type.',
      }),
    ),
    config: Type.Optional(EnterpriseCrmEventbusProtoParamSpecEntryConfigSchema),
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('STRING_VALUE'),
          Type.Literal('INT_VALUE'),
          Type.Literal('DOUBLE_VALUE'),
          Type.Literal('BOOLEAN_VALUE'),
          Type.Literal('PROTO_VALUE'),
          Type.Literal('SERIALIZED_OBJECT_VALUE'),
          Type.Literal('STRING_ARRAY'),
          Type.Literal('INT_ARRAY'),
          Type.Literal('DOUBLE_ARRAY'),
          Type.Literal('PROTO_ARRAY'),
          Type.Literal('PROTO_ENUM'),
          Type.Literal('BOOLEAN_ARRAY'),
          Type.Literal('PROTO_ENUM_ARRAY'),
          Type.Literal('BYTES'),
          Type.Literal('BYTES_ARRAY'),
          Type.Literal('NON_SERIALIZABLE_OBJECT'),
          Type.Literal('JSON_VALUE'),
        ],
        { description: 'The data type of the parameter.' },
      ),
    ),
    defaultValue: Type.Optional(EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema),
    isDeprecated: Type.Optional(
      Type.Boolean({
        description:
          'If set, this entry is deprecated, so further use of this parameter should be prohibited.',
      }),
    ),
    isOutput: Type.Optional(Type.Boolean()),
    jsonSchema: Type.Optional(
      Type.String({
        description: 'If the data_type is JSON_VALUE, then this will define its schema.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given task. These parameters must be predefined in the workflow definition.',
      }),
    ),
    protoDef: Type.Optional(EnterpriseCrmEventbusProtoParamSpecEntryProtoDefinitionSchema),
    required: Type.Optional(
      Type.Boolean({
        description: 'If set, the user must provide an input value for this parameter.',
      }),
    ),
    validationRule: Type.Optional(EnterpriseCrmEventbusProtoParamSpecEntryValidationRuleSchema),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoParamSpecEntry',
    description: 'Key-value pair of EventBus task parameters. Next id: 13',
  },
)

export type EnterpriseCrmFrontendsEventbusProtoParamSpecEntry = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema = Type.Object(
  {
    parameters: Type.Optional(Type.Array(EnterpriseCrmFrontendsEventbusProtoParamSpecEntrySchema)),
  },
  { ref: 'EnterpriseCrmFrontendsEventbusProtoParamSpecsMessage' },
)

export type EnterpriseCrmFrontendsEventbusProtoParamSpecsMessage = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema = Type.Object(
  {
    literalValue: Type.Optional(EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema),
    referenceKey: Type.Optional(
      Type.String({ description: 'Referencing one of the WF variables.' }),
    ),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoParameterMapField',
    description: 'Field represents either the key or value in an entry.',
  },
)

export type EnterpriseCrmFrontendsEventbusProtoParameterMapField = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema = Type.Object(
  {
    key: Type.Optional(EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema),
    value: Type.Optional(EnterpriseCrmFrontendsEventbusProtoParameterMapFieldSchema),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoParameterMapEntry',
    description: 'Entry is a pair of key and value.',
  },
)

export type EnterpriseCrmFrontendsEventbusProtoParameterMapEntry = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoParameterMapSchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(EnterpriseCrmFrontendsEventbusProtoParameterMapEntrySchema)),
    keyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('STRING_VALUE'),
          Type.Literal('INT_VALUE'),
          Type.Literal('DOUBLE_VALUE'),
          Type.Literal('BOOLEAN_VALUE'),
          Type.Literal('PROTO_VALUE'),
          Type.Literal('SERIALIZED_OBJECT_VALUE'),
          Type.Literal('STRING_ARRAY'),
          Type.Literal('INT_ARRAY'),
          Type.Literal('DOUBLE_ARRAY'),
          Type.Literal('PROTO_ARRAY'),
          Type.Literal('PROTO_ENUM'),
          Type.Literal('BOOLEAN_ARRAY'),
          Type.Literal('PROTO_ENUM_ARRAY'),
          Type.Literal('BYTES'),
          Type.Literal('BYTES_ARRAY'),
          Type.Literal('NON_SERIALIZABLE_OBJECT'),
          Type.Literal('JSON_VALUE'),
        ],
        {
          description:
            'Option to specify key value type for all entries of the map. If provided then field types for all entries must conform to this.',
        },
      ),
    ),
    valueType: Type.Optional(
      Type.Union([
        Type.Literal('DATA_TYPE_UNSPECIFIED'),
        Type.Literal('STRING_VALUE'),
        Type.Literal('INT_VALUE'),
        Type.Literal('DOUBLE_VALUE'),
        Type.Literal('BOOLEAN_VALUE'),
        Type.Literal('PROTO_VALUE'),
        Type.Literal('SERIALIZED_OBJECT_VALUE'),
        Type.Literal('STRING_ARRAY'),
        Type.Literal('INT_ARRAY'),
        Type.Literal('DOUBLE_ARRAY'),
        Type.Literal('PROTO_ARRAY'),
        Type.Literal('PROTO_ENUM'),
        Type.Literal('BOOLEAN_ARRAY'),
        Type.Literal('PROTO_ENUM_ARRAY'),
        Type.Literal('BYTES'),
        Type.Literal('BYTES_ARRAY'),
        Type.Literal('NON_SERIALIZABLE_OBJECT'),
        Type.Literal('JSON_VALUE'),
      ]),
    ),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoParameterMap',
    description:
      'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
  },
)

export type EnterpriseCrmFrontendsEventbusProtoParameterMap = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoParameterMapSchema
>

export const EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema = Type.Object(
  {
    parameters: Type.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    rollbackTaskImplementationClassName: Type.Optional(
      Type.String({
        description:
          'Required. This is the name of the task that needs to be executed upon rollback of this task.',
      }),
    ),
    taskNumbersToRollback: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. These are the tasks numbers of the tasks whose `rollback_strategy.rollback_task_implementation_class_name` needs to be executed upon failure of this task.',
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoRollbackStrategy',
    description: 'Next available id: 4',
  },
)

export type EnterpriseCrmFrontendsEventbusProtoRollbackStrategy = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema
>

export const EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema = Type.Object(
  {
    disabledForVpcSc: Type.Optional(
      Type.Boolean({ description: 'True if the task has conflict with vpcsc' }),
    ),
    metadata: Type.Optional(EnterpriseCrmEventbusProtoTaskMetadataSchema),
    paramSpecs: Type.Optional(EnterpriseCrmFrontendsEventbusProtoParamSpecsMessageSchema),
    stats: Type.Optional(EnterpriseCrmEventbusStatsSchema),
    taskType: Type.Optional(
      Type.Union(
        [Type.Literal('TASK'), Type.Literal('ASIS_TEMPLATE'), Type.Literal('IO_TEMPLATE')],
        { description: 'Defines the type of the task' },
      ),
    ),
    uiConfig: Type.Optional(EnterpriseCrmEventbusProtoTaskUiConfigSchema),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoTaskEntity',
    description: "Contains a task's metadata and associated information. Next available id: 7",
  },
)

export type EnterpriseCrmFrontendsEventbusProtoTaskEntity = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema
>

export const EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema = Type.Object(
  {
    alertConfigs: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoTaskAlertConfigSchema, {
        description:
          'Alert configurations on error rate, warning rate, number of runs, durations, etc.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'Auto-generated.' })),
    creatorEmail: Type.Optional(
      Type.String({
        description: "The creator's email address. Auto-generated from the user's email.",
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'User-provided description intended to give more business context about the task.',
      }),
    ),
    disableStrictTypeValidation: Type.Optional(
      Type.Boolean({
        description:
          'If this config contains a TypedTask, allow validation to succeed if an input is read from the output of another TypedTask whose output type is declared as a superclass of the requested input type. For instance, if the previous task declares an output of type Message, any task with this flag enabled will pass validation when attempting to read any proto Message type from the resultant Event parameter.',
      }),
    ),
    errorCatcherId: Type.Optional(
      Type.String({
        description:
          'Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
      }),
    ),
    externalTaskType: Type.Optional(
      Type.Union([
        Type.Literal('EXTERNAL_TASK_TYPE_UNSPECIFIED'),
        Type.Literal('NORMAL_TASK'),
        Type.Literal('ERROR_TASK'),
      ]),
    ),
    failurePolicy: Type.Optional(EnterpriseCrmEventbusProtoFailurePolicySchema),
    incomingEdgeCount: Type.Optional(
      Type.Integer({ description: 'The number of edges leading into this TaskConfig.' }),
    ),
    jsonValidationOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_JSON_VALIDATION_OPTION'),
          Type.Literal('SKIP'),
          Type.Literal('PRE_EXECUTION'),
          Type.Literal('POST_EXECUTION'),
          Type.Literal('PRE_POST_EXECUTION'),
        ],
        {
          description: 'If set, overrides the option configured in the Task implementation class.',
        },
      ),
    ),
    label: Type.Optional(
      Type.String({
        description: 'User-provided label that is attached to this TaskConfig in the UI.',
      }),
    ),
    lastModifiedTime: Type.Optional(Type.String({ description: 'Auto-generated.' })),
    nextTasks: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoNextTaskSchema, {
        description:
          'The set of tasks that are next in line to be executed as per the execution graph defined for the parent event, specified by `event_config_id`. Each of these next tasks are executed only if the condition associated with them evaluates to true.',
      }),
    ),
    nextTasksExecutionPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('RUN_ALL_MATCH'),
          Type.Literal('RUN_FIRST_MATCH'),
        ],
        {
          description:
            'The policy dictating the execution of the next set of tasks for the current task.',
        },
      ),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
        description: 'The customized parameters the user can pass to this task.',
      }),
    ),
    position: Type.Optional(EnterpriseCrmEventbusProtoCoordinateSchema),
    precondition: Type.Optional(
      Type.String({
        description:
          'Optional. Standard filter expression evaluated before execution. Independent of other conditions and tasks. Can be used to enable rollout. e.g. "rollout(5)" will only allow 5% of incoming traffic to task.',
      }),
    ),
    preconditionLabel: Type.Optional(
      Type.String({
        description: 'Optional. User-provided label that is attached to precondition in the UI.',
      }),
    ),
    rollbackStrategy: Type.Optional(EnterpriseCrmFrontendsEventbusProtoRollbackStrategySchema),
    successPolicy: Type.Optional(EnterpriseCrmEventbusProtoSuccessPolicySchema),
    synchronousCallFailurePolicy: Type.Optional(EnterpriseCrmEventbusProtoFailurePolicySchema),
    taskEntity: Type.Optional(EnterpriseCrmFrontendsEventbusProtoTaskEntitySchema),
    taskExecutionStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('WHEN_ALL_SUCCEED'),
          Type.Literal('WHEN_ANY_SUCCEED'),
          Type.Literal('WHEN_ALL_TASKS_AND_CONDITIONS_SUCCEED'),
        ],
        { description: 'The policy dictating the execution strategy of this task.' },
      ),
    ),
    taskName: Type.Optional(Type.String({ description: 'The name for the task.' })),
    taskNumber: Type.Optional(
      Type.String({
        description:
          'REQUIRED: the identifier of this task within its parent event config, specified by the client. This should be unique among all the tasks belong to the same event config. We use this field as the identifier to find next tasks (via field `next_tasks.task_number`).',
      }),
    ),
    taskSpec: Type.Optional(
      Type.String({
        description:
          'A string template that allows user to configure task parameters (with either literal default values or tokens which will be resolved at execution time) for the task. It will eventually replace the old "parameters" field.',
      }),
    ),
    taskTemplateName: Type.Optional(
      Type.String({
        description: 'Used to define task-template name if task is of type task-template',
      }),
    ),
    taskType: Type.Optional(
      Type.Union(
        [Type.Literal('TASK'), Type.Literal('ASIS_TEMPLATE'), Type.Literal('IO_TEMPLATE')],
        { description: 'Defines the type of the task' },
      ),
    ),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoTaskConfig',
    description:
      'The task configuration details. This is not the implementation of Task. There might be multiple TaskConfigs for the same Task.',
  },
)

export type EnterpriseCrmFrontendsEventbusProtoTaskConfig = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema
>

export const EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema = Type.Object(
  {
    alertConfig: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoWorkflowAlertConfigSchema, {
        description:
          'An alert threshold configuration for the [trigger + client + workflow] tuple. If these values are not specified in the trigger config, default values will be populated by the system. Note that there must be exactly one alert threshold configured per [client + trigger + workflow] when published.',
      }),
    ),
    cloudSchedulerConfig: Type.Optional(EnterpriseCrmEventbusProtoCloudSchedulerConfigSchema),
    description: Type.Optional(
      Type.String({
        description:
          'User-provided description intended to give more business context about the task.',
      }),
    ),
    enabledClients: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The list of client ids which are enabled to execute the workflow using this trigger. In other words, these clients have the workflow execution privledges for this trigger. For API trigger, the client id in the incoming request is validated against the list of enabled clients. For non-API triggers, one workflow execution is triggered on behalf of each enabled client.',
      }),
    ),
    errorCatcherId: Type.Optional(
      Type.String({
        description:
          'Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
      }),
    ),
    label: Type.Optional(
      Type.String({ description: 'The user created label for a particular trigger.' }),
    ),
    nextTasksExecutionPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('RUN_ALL_MATCH'),
          Type.Literal('RUN_FIRST_MATCH'),
        ],
        { description: 'Dictates how next tasks will be executed.' },
      ),
    ),
    pauseWorkflowExecutions: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If set to true, any upcoming requests for this trigger config will be paused and the executions will be resumed later when the flag is reset. The workflow to which this trigger config belongs has to be in ACTIVE status for the executions to be paused or resumed.',
      }),
    ),
    position: Type.Optional(EnterpriseCrmEventbusProtoCoordinateSchema),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Configurable properties of the trigger, not to be confused with workflow parameters. E.g. "name" is a property for API triggers and "subscription" is a property for Cloud Pubsub triggers.',
      }),
    ),
    startTasks: Type.Optional(
      Type.Array(EnterpriseCrmEventbusProtoNextTaskSchema, {
        description:
          'Set of tasks numbers from where the workflow execution is started by this trigger. If this is empty, then workflow is executed with default start tasks. In the list of start tasks, none of two tasks can have direct ancestor-descendant relationships (i.e. in a same workflow execution graph).',
      }),
    ),
    triggerCriteria: Type.Optional(EnterpriseCrmEventbusProtoTriggerCriteriaSchema),
    triggerId: Type.Optional(Type.String({ description: 'The backend trigger ID.' })),
    triggerNumber: Type.Optional(
      Type.String({
        description:
          'Required. A number to uniquely identify each trigger config within the workflow on UI.',
      }),
    ),
    triggerType: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN'),
        Type.Literal('CLOUD_PUBSUB'),
        Type.Literal('GOOPS'),
        Type.Literal('SFDC_SYNC'),
        Type.Literal('CRON'),
        Type.Literal('API'),
        Type.Literal('MANIFOLD_TRIGGER'),
        Type.Literal('DATALAYER_DATA_CHANGE'),
        Type.Literal('SFDC_CHANNEL'),
        Type.Literal('CLOUD_PUBSUB_EXTERNAL'),
        Type.Literal('SFDC_CDC_CHANNEL'),
        Type.Literal('SFDC_PLATFORM_EVENTS_CHANNEL'),
        Type.Literal('CLOUD_SCHEDULER'),
      ]),
    ),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoTriggerConfig',
    description: 'Configuration detail of a trigger. Next available id: 19',
  },
)

export type EnterpriseCrmFrontendsEventbusProtoTriggerConfig = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema
>

export const EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema = Type.Cyclic(
  {
    EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema: Type.Object({
      attributes: Type.Optional(EnterpriseCrmEventbusProtoAttributesSchema),
      children: Type.Optional(
        Type.Array(Type.Ref('EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema'), {
          description:
            'Child parameters nested within this parameter. This field only applies to protobuf parameters',
        }),
      ),
      dataType: Type.Optional(
        Type.Union(
          [
            Type.Literal('DATA_TYPE_UNSPECIFIED'),
            Type.Literal('STRING_VALUE'),
            Type.Literal('INT_VALUE'),
            Type.Literal('DOUBLE_VALUE'),
            Type.Literal('BOOLEAN_VALUE'),
            Type.Literal('PROTO_VALUE'),
            Type.Literal('SERIALIZED_OBJECT_VALUE'),
            Type.Literal('STRING_ARRAY'),
            Type.Literal('INT_ARRAY'),
            Type.Literal('DOUBLE_ARRAY'),
            Type.Literal('PROTO_ARRAY'),
            Type.Literal('PROTO_ENUM'),
            Type.Literal('BOOLEAN_ARRAY'),
            Type.Literal('PROTO_ENUM_ARRAY'),
            Type.Literal('BYTES'),
            Type.Literal('BYTES_ARRAY'),
            Type.Literal('NON_SERIALIZABLE_OBJECT'),
            Type.Literal('JSON_VALUE'),
          ],
          { description: 'The data type of the parameter.' },
        ),
      ),
      defaultValue: Type.Optional(EnterpriseCrmFrontendsEventbusProtoParameterValueTypeSchema),
      inOutType: Type.Optional(
        Type.Union(
          [
            Type.Literal('IN_OUT_TYPE_UNSPECIFIED'),
            Type.Literal('IN'),
            Type.Literal('OUT'),
            Type.Literal('IN_OUT'),
          ],
          { description: 'Specifies the input/output type for the parameter.' },
        ),
      ),
      isTransient: Type.Optional(
        Type.Boolean({ description: 'Whether this parameter is a transient parameter.' }),
      ),
      jsonSchema: Type.Optional(
        Type.String({
          description:
            'This schema will be used to validate runtime JSON-typed values of this parameter.',
        }),
      ),
      key: Type.Optional(
        Type.String({
          description:
            'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the workflow definition.',
        }),
      ),
      name: Type.Optional(
        Type.String({
          description:
            'The name (without prefix) to be displayed in the UI for this parameter. E.g. if the key is "foo.bar.myName", then the name would be "myName".',
        }),
      ),
      producedBy: Type.Optional(EnterpriseCrmEventbusProtoNodeIdentifierSchema),
      producer: Type.Optional(Type.String()),
      protoDefName: Type.Optional(
        Type.String({
          description: 'The name of the protobuf type if the parameter has a protobuf data type.',
        }),
      ),
      protoDefPath: Type.Optional(
        Type.String({
          description:
            'If the data type is of type proto or proto array, this field needs to be populated with the fully qualified proto name. This message, for example, would be "enterprise.crm.frontends.eventbus.proto.WorkflowParameterEntry".',
        }),
      ),
    }),
  },
  'EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema',
  { ref: 'EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntry' },
)

export type EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntry = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema
>

export const EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Array(EnterpriseCrmFrontendsEventbusProtoWorkflowParameterEntrySchema, {
        description:
          'Parameters are a part of Event and can be used to communiticate between different tasks that are part of the same workflow execution.',
      }),
    ),
  },
  {
    ref: 'EnterpriseCrmFrontendsEventbusProtoWorkflowParameters',
    description:
      "LINT.IfChange This is the frontend version of WorkflowParameters. It's exactly like the backend version except that instead of flattening protobuf parameters and treating every field and subfield of a protobuf parameter as a separate parameter, the fields/subfields of a protobuf parameter will be nested as \"children\" (see 'children' field below) parameters of the parent parameter. Please refer to enterprise/crm/eventbus/proto/workflow_parameters.proto for more information about WorkflowParameters.",
  },
)

export type EnterpriseCrmFrontendsEventbusProtoWorkflowParameters = Static<
  typeof EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema
>

export const GoogleCloudConnectorsV1SecretSchema = Type.Object(
  {
    secretVersion: Type.Optional(
      Type.String({
        description:
          'The resource name of the secret version in the format, format as: `projects/*/secrets/*/versions/*`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudConnectorsV1Secret',
    description: 'Secret provides a reference to entries in Secret Manager.',
  },
)

export type GoogleCloudConnectorsV1Secret = Static<typeof GoogleCloudConnectorsV1SecretSchema>

export const GoogleCloudConnectorsV1ConfigVariableSchema = Type.Object(
  {
    boolValue: Type.Optional(Type.Boolean({ description: 'Value is a bool.' })),
    intValue: Type.Optional(Type.String({ description: 'Value is an integer' })),
    key: Type.Optional(Type.String({ description: 'Key of the config variable.' })),
    secretValue: Type.Optional(GoogleCloudConnectorsV1SecretSchema),
    stringValue: Type.Optional(Type.String({ description: 'Value is a string.' })),
  },
  {
    ref: 'GoogleCloudConnectorsV1ConfigVariable',
    description:
      'ConfigVariable represents a configuration variable present in a Connection. or AuthConfig.',
  },
)

export type GoogleCloudConnectorsV1ConfigVariable = Static<
  typeof GoogleCloudConnectorsV1ConfigVariableSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema = Type.Object(
  {
    authCode: Type.Optional(
      Type.String({
        description: 'Authorization code to be exchanged for access and refresh tokens.',
      }),
    ),
    clientId: Type.Optional(Type.String({ description: 'Client ID for user-provided OAuth app.' })),
    clientSecret: Type.Optional(GoogleCloudConnectorsV1SecretSchema),
    enablePkce: Type.Optional(
      Type.Boolean({
        description: 'Whether to enable PKCE when the user performs the auth code flow.',
      }),
    ),
    pkceVerifier: Type.Optional(
      Type.String({ description: 'PKCE verifier to be used during the auth code exchange.' }),
    ),
    redirectUri: Type.Optional(
      Type.String({ description: 'Redirect URI to be provided during the auth code exchange.' }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Scopes the connection will request when the user performs the auth code flow.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlow',
    description:
      'Parameters to support Oauth 2.0 Auth Code Grant Authentication. See https://www.rfc-editor.org/rfc/rfc6749#section-1.3.1 for more details.',
  },
)

export type GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlow = Static<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String({ description: 'The client identifier.' })),
    clientSecret: Type.Optional(GoogleCloudConnectorsV1SecretSchema),
  },
  {
    ref: 'GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentials',
    description:
      'Parameters to support Oauth 2.0 Client Credentials Grant Authentication. See https://tools.ietf.org/html/rfc6749#section-1.3.4 for more details.',
  },
)

export type GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentials = Static<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema = Type.Object(
  {
    audience: Type.Optional(Type.String({ description: 'Value for the "aud" claim.' })),
    issuer: Type.Optional(Type.String({ description: 'Value for the "iss" claim.' })),
    subject: Type.Optional(Type.String({ description: 'Value for the "sub" claim.' })),
  },
  {
    ref: 'GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaims',
    description: 'JWT claims used for the jwt-bearer authorization grant.',
  },
)

export type GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaims = Static<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema
>

export const GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema = Type.Object(
  {
    clientKey: Type.Optional(GoogleCloudConnectorsV1SecretSchema),
    jwtClaims: Type.Optional(GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerJwtClaimsSchema),
  },
  {
    ref: 'GoogleCloudConnectorsV1AuthConfigOauth2JwtBearer',
    description:
      'Parameters to support JSON Web Token (JWT) Profile for Oauth 2.0 Authorization Grant based authentication. See https://tools.ietf.org/html/rfc7523 for more details.',
  },
)

export type GoogleCloudConnectorsV1AuthConfigOauth2JwtBearer = Static<
  typeof GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema
>

export const GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema = Type.Object(
  {
    certType: Type.Optional(Type.String({ description: 'Format of SSH Client cert.' })),
    sshClientCert: Type.Optional(GoogleCloudConnectorsV1SecretSchema),
    sshClientCertPass: Type.Optional(GoogleCloudConnectorsV1SecretSchema),
    username: Type.Optional(Type.String({ description: 'The user account used to authenticate.' })),
  },
  {
    ref: 'GoogleCloudConnectorsV1AuthConfigSshPublicKey',
    description: 'Parameters to support Ssh public key Authentication.',
  },
)

export type GoogleCloudConnectorsV1AuthConfigSshPublicKey = Static<
  typeof GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema
>

export const GoogleCloudConnectorsV1AuthConfigUserPasswordSchema = Type.Object(
  {
    password: Type.Optional(GoogleCloudConnectorsV1SecretSchema),
    username: Type.Optional(Type.String({ description: 'Username.' })),
  },
  {
    ref: 'GoogleCloudConnectorsV1AuthConfigUserPassword',
    description: 'Parameters to support Username and Password Authentication.',
  },
)

export type GoogleCloudConnectorsV1AuthConfigUserPassword = Static<
  typeof GoogleCloudConnectorsV1AuthConfigUserPasswordSchema
>

export const GoogleCloudConnectorsV1AuthConfigSchema = Type.Object(
  {
    additionalVariables: Type.Optional(
      Type.Array(GoogleCloudConnectorsV1ConfigVariableSchema, {
        description: 'List containing additional auth configs.',
      }),
    ),
    authType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTH_TYPE_UNSPECIFIED'),
          Type.Literal('USER_PASSWORD'),
          Type.Literal('OAUTH2_JWT_BEARER'),
          Type.Literal('OAUTH2_CLIENT_CREDENTIALS'),
          Type.Literal('SSH_PUBLIC_KEY'),
          Type.Literal('OAUTH2_AUTH_CODE_FLOW'),
        ],
        { description: 'The type of authentication configured.' },
      ),
    ),
    oauth2AuthCodeFlow: Type.Optional(GoogleCloudConnectorsV1AuthConfigOauth2AuthCodeFlowSchema),
    oauth2ClientCredentials: Type.Optional(
      GoogleCloudConnectorsV1AuthConfigOauth2ClientCredentialsSchema,
    ),
    oauth2JwtBearer: Type.Optional(GoogleCloudConnectorsV1AuthConfigOauth2JwtBearerSchema),
    sshPublicKey: Type.Optional(GoogleCloudConnectorsV1AuthConfigSshPublicKeySchema),
    userPassword: Type.Optional(GoogleCloudConnectorsV1AuthConfigUserPasswordSchema),
  },
  {
    ref: 'GoogleCloudConnectorsV1AuthConfig',
    description: 'AuthConfig defines details of a authentication type.',
  },
)

export type GoogleCloudConnectorsV1AuthConfig = Static<
  typeof GoogleCloudConnectorsV1AuthConfigSchema
>

export const GoogleCloudConnectorsV1DestinationSchema = Type.Object(
  {
    host: Type.Optional(Type.String({ description: 'For publicly routable host.' })),
    port: Type.Optional(
      Type.Integer({
        description: 'The port is the target port number that is accepted by the destination.',
      }),
    ),
    serviceAttachment: Type.Optional(
      Type.String({
        description: 'PSC service attachments. Format: projects/*/regions/*/serviceAttachments/*',
      }),
    ),
  },
  { ref: 'GoogleCloudConnectorsV1Destination' },
)

export type GoogleCloudConnectorsV1Destination = Static<
  typeof GoogleCloudConnectorsV1DestinationSchema
>

export const GoogleCloudConnectorsV1DestinationConfigSchema = Type.Object(
  {
    destinations: Type.Optional(
      Type.Array(GoogleCloudConnectorsV1DestinationSchema, {
        description: 'The destinations for the key.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description: 'The key is the destination identifier that is supported by the Connector.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudConnectorsV1DestinationConfig',
    description: 'Define the Connectors target endpoint.',
  },
)

export type GoogleCloudConnectorsV1DestinationConfig = Static<
  typeof GoogleCloudConnectorsV1DestinationConfigSchema
>

export const GoogleCloudConnectorsV1LockConfigSchema = Type.Object(
  {
    locked: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not the connection is locked.' }),
    ),
    reason: Type.Optional(Type.String({ description: 'Describes why a connection is locked.' })),
  },
  {
    ref: 'GoogleCloudConnectorsV1LockConfig',
    description:
      'Determines whether or no a connection is locked. If locked, a reason must be specified.',
  },
)

export type GoogleCloudConnectorsV1LockConfig = Static<
  typeof GoogleCloudConnectorsV1LockConfigSchema
>

export const GoogleCloudConnectorsV1LogConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Enabled represents whether logging is enabled or not for a connection.',
      }),
    ),
  },
  { ref: 'GoogleCloudConnectorsV1LogConfig', description: 'Log configuration for the connection.' },
)

export type GoogleCloudConnectorsV1LogConfig = Static<typeof GoogleCloudConnectorsV1LogConfigSchema>

export const GoogleCloudConnectorsV1NodeConfigSchema = Type.Object(
  {
    maxNodeCount: Type.Optional(
      Type.Integer({ description: 'Maximum number of nodes in the runtime nodes.' }),
    ),
    minNodeCount: Type.Optional(
      Type.Integer({ description: 'Minimum number of nodes in the runtime nodes.' }),
    ),
  },
  {
    ref: 'GoogleCloudConnectorsV1NodeConfig',
    description: 'Node configuration for the connection.',
  },
)

export type GoogleCloudConnectorsV1NodeConfig = Static<
  typeof GoogleCloudConnectorsV1NodeConfigSchema
>

export const GoogleCloudConnectorsV1SslConfigSchema = Type.Object(
  {
    additionalVariables: Type.Optional(
      Type.Array(GoogleCloudConnectorsV1ConfigVariableSchema, {
        description: 'Additional SSL related field values',
      }),
    ),
    clientCertType: Type.Optional(
      Type.Union([Type.Literal('CERT_TYPE_UNSPECIFIED'), Type.Literal('PEM')], {
        description: 'Type of Client Cert (PEM/JKS/.. etc.)',
      }),
    ),
    clientCertificate: Type.Optional(GoogleCloudConnectorsV1SecretSchema),
    clientPrivateKey: Type.Optional(GoogleCloudConnectorsV1SecretSchema),
    clientPrivateKeyPass: Type.Optional(GoogleCloudConnectorsV1SecretSchema),
    privateServerCertificate: Type.Optional(GoogleCloudConnectorsV1SecretSchema),
    serverCertType: Type.Optional(
      Type.Union([Type.Literal('CERT_TYPE_UNSPECIFIED'), Type.Literal('PEM')], {
        description: 'Type of Server Cert (PEM/JKS/.. etc.)',
      }),
    ),
    trustModel: Type.Optional(
      Type.Union([Type.Literal('PUBLIC'), Type.Literal('PRIVATE'), Type.Literal('INSECURE')], {
        description: 'Trust Model of the SSL connection',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('SSL_TYPE_UNSPECIFIED'), Type.Literal('TLS'), Type.Literal('MTLS')],
        { description: 'Controls the ssl type for the given connector version.' },
      ),
    ),
    useSsl: Type.Optional(Type.Boolean({ description: 'Bool for enabling SSL' })),
  },
  { ref: 'GoogleCloudConnectorsV1SslConfig', description: 'SSL Configuration of a connection' },
)

export type GoogleCloudConnectorsV1SslConfig = Static<typeof GoogleCloudConnectorsV1SslConfigSchema>

export const GoogleCloudConnectorsV1ConnectionStatusSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('INACTIVE'),
          Type.Literal('DELETING'),
          Type.Literal('UPDATING'),
          Type.Literal('ERROR'),
          Type.Literal('AUTHORIZATION_REQUIRED'),
        ],
        { description: 'State.' },
      ),
    ),
    status: Type.Optional(
      Type.String({ description: 'Status provides detailed information for the state.' }),
    ),
  },
  {
    ref: 'GoogleCloudConnectorsV1ConnectionStatus',
    description: 'ConnectionStatus indicates the state of the connection.',
  },
)

export type GoogleCloudConnectorsV1ConnectionStatus = Static<
  typeof GoogleCloudConnectorsV1ConnectionStatusSchema
>

export const GoogleCloudConnectorsV1ConnectionSchema = Type.Object(
  {
    authConfig: Type.Optional(GoogleCloudConnectorsV1AuthConfigSchema),
    configVariables: Type.Optional(
      Type.Array(GoogleCloudConnectorsV1ConfigVariableSchema, {
        description:
          'Optional. Configuration for configuring the connection with an external system.',
      }),
    ),
    connectorVersion: Type.Optional(
      Type.String({
        description:
          'Required. Connector version on which the connection is created. The format is: projects/*/locations/*/providers/*/connectors/*/versions/* Only global location is supported for ConnectorVersion resource.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Created time.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. Description of the resource.' }),
    ),
    destinationConfigs: Type.Optional(
      Type.Array(GoogleCloudConnectorsV1DestinationConfigSchema, {
        description:
          "Optional. Configuration of the Connector's destination. Only accepted for Connectors that accepts user defined destination(s).",
      }),
    ),
    envoyImageLocation: Type.Optional(
      Type.String({
        description:
          'Output only. GCR location where the envoy image is stored. formatted like: gcr.io/{bucketName}/{imageName}',
        readOnly: true,
      }),
    ),
    imageLocation: Type.Optional(
      Type.String({
        description:
          'Output only. GCR location where the runtime image is stored. formatted like: gcr.io/{bucketName}/{imageName}',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
      }),
    ),
    lockConfig: Type.Optional(GoogleCloudConnectorsV1LockConfigSchema),
    logConfig: Type.Optional(GoogleCloudConnectorsV1LogConfigSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the Connection. Format: projects/{project}/locations/{location}/connections/{connection}',
        readOnly: true,
      }),
    ),
    nodeConfig: Type.Optional(GoogleCloudConnectorsV1NodeConfigSchema),
    serviceAccount: Type.Optional(
      Type.String({
        description: 'Optional. Service account needed for runtime plane to access GCP resources.',
      }),
    ),
    serviceDirectory: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the Service Directory service name. Used for Private Harpoon to resolve the ILB address. e.g. "projects/cloud-connectors-e2e-testing/locations/us-central1/namespaces/istio-system/services/istio-ingressgateway-connectors"',
        readOnly: true,
      }),
    ),
    sslConfig: Type.Optional(GoogleCloudConnectorsV1SslConfigSchema),
    status: Type.Optional(GoogleCloudConnectorsV1ConnectionStatusSchema),
    suspended: Type.Optional(
      Type.Boolean({
        description: 'Optional. Suspended indicates if a user has suspended a connection or not.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Updated time.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudConnectorsV1Connection',
    description: 'Connection represents an instance of connector.',
  },
)

export type GoogleCloudConnectorsV1Connection = Static<
  typeof GoogleCloudConnectorsV1ConnectionSchema
>

export const GoogleCloudIntegrationsV1alphaAccessTokenSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.String({
        description: 'The access token encapsulating the security identity of a process or thread.',
      }),
    ),
    accessTokenExpireTime: Type.Optional(
      Type.String({
        description: 'Required. The approximate time until the access token retrieved is valid.',
      }),
    ),
    refreshToken: Type.Optional(
      Type.String({
        description:
          'If the access token will expire, use the refresh token to obtain another access token.',
      }),
    ),
    refreshTokenExpireTime: Type.Optional(
      Type.String({
        description: 'The approximate time until the refresh token retrieved is valid.',
      }),
    ),
    tokenType: Type.Optional(
      Type.String({
        description:
          'Only support "bearer" token in v1 as bearer token is the predominant type used with OAuth 2.0.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaAccessToken',
    description:
      'The access token represents the authorization of a specific application to access specific parts of a user’s data.',
  },
)

export type GoogleCloudIntegrationsV1alphaAccessToken = Static<
  typeof GoogleCloudIntegrationsV1alphaAccessTokenSchema
>

export const GoogleCloudIntegrationsV1alphaAttemptStatsSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: 'The end time of the event execution for current attempt.' }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          "The start time of the event execution for current attempt. This could be in the future if it's been scheduled.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaAttemptStats',
    description: 'Status for the execution attempt.',
  },
)

export type GoogleCloudIntegrationsV1alphaAttemptStats = Static<
  typeof GoogleCloudIntegrationsV1alphaAttemptStatsSchema
>

export const GoogleCloudIntegrationsV1alphaAuthTokenSchema = Type.Object(
  {
    token: Type.Optional(Type.String({ description: 'The token for the auth type.' })),
    type: Type.Optional(
      Type.String({ description: 'Authentication type, e.g. "Basic", "Bearer", etc.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaAuthToken',
    description:
      'The credentials to authenticate a user agent with a server that is put in HTTP Authorization request header.',
  },
)

export type GoogleCloudIntegrationsV1alphaAuthToken = Static<
  typeof GoogleCloudIntegrationsV1alphaAuthTokenSchema
>

export const GoogleCloudIntegrationsV1alphaJwtSchema = Type.Object(
  {
    jwt: Type.Optional(
      Type.String({ description: 'The token calculated by the header, payload and signature.' }),
    ),
    jwtHeader: Type.Optional(
      Type.String({ description: 'Identifies which algorithm is used to generate the signature.' }),
    ),
    jwtPayload: Type.Optional(
      Type.String({
        description:
          'Contains a set of claims. The JWT specification defines seven Registered Claim Names which are the standard fields commonly included in tokens. Custom claims are usually also included, depending on the purpose of the token.',
      }),
    ),
    secret: Type.Optional(
      Type.String({ description: "User's pre-shared secret to sign the token." }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaJwt',
    description:
      'Represents JSON web token(JWT), which is a compact, URL-safe means of representing claims to be transferred between two parties, enabling the claims to be digitally signed or integrity protected.',
  },
)

export type GoogleCloudIntegrationsV1alphaJwt = Static<
  typeof GoogleCloudIntegrationsV1alphaJwtSchema
>

export const GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema = Type.Object(
  { booleanValues: Type.Optional(Type.Array(Type.Boolean(), { description: 'Boolean array.' })) },
  {
    ref: 'GoogleCloudIntegrationsV1alphaBooleanParameterArray',
    description: 'This message only contains a field of boolean array.',
  },
)

export type GoogleCloudIntegrationsV1alphaBooleanParameterArray = Static<
  typeof GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema = Type.Object(
  {
    doubleValues: Type.Optional(Type.Array(Type.Number(), { description: 'Double number array.' })),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaDoubleParameterArray',
    description: 'This message only contains a field of double number array.',
  },
)

export type GoogleCloudIntegrationsV1alphaDoubleParameterArray = Static<
  typeof GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaIntParameterArraySchema = Type.Object(
  { intValues: Type.Optional(Type.Array(Type.String(), { description: 'Integer array.' })) },
  {
    ref: 'GoogleCloudIntegrationsV1alphaIntParameterArray',
    description: 'This message only contains a field of integer array.',
  },
)

export type GoogleCloudIntegrationsV1alphaIntParameterArray = Static<
  typeof GoogleCloudIntegrationsV1alphaIntParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaStringParameterArraySchema = Type.Object(
  { stringValues: Type.Optional(Type.Array(Type.String(), { description: 'String array.' })) },
  {
    ref: 'GoogleCloudIntegrationsV1alphaStringParameterArray',
    description: 'This message only contains a field of string array.',
  },
)

export type GoogleCloudIntegrationsV1alphaStringParameterArray = Static<
  typeof GoogleCloudIntegrationsV1alphaStringParameterArraySchema
>

export const GoogleCloudIntegrationsV1alphaValueTypeSchema = Type.Object(
  {
    booleanArray: Type.Optional(GoogleCloudIntegrationsV1alphaBooleanParameterArraySchema),
    booleanValue: Type.Optional(Type.Boolean({ description: 'Boolean.' })),
    doubleArray: Type.Optional(GoogleCloudIntegrationsV1alphaDoubleParameterArraySchema),
    doubleValue: Type.Optional(Type.Number({ description: 'Double Number.' })),
    intArray: Type.Optional(GoogleCloudIntegrationsV1alphaIntParameterArraySchema),
    intValue: Type.Optional(Type.String({ description: 'Integer.' })),
    jsonValue: Type.Optional(Type.String({ description: 'Json.' })),
    stringArray: Type.Optional(GoogleCloudIntegrationsV1alphaStringParameterArraySchema),
    stringValue: Type.Optional(Type.String({ description: 'String.' })),
  },
  { ref: 'GoogleCloudIntegrationsV1alphaValueType', description: 'The type of the parameter.' },
)

export type GoogleCloudIntegrationsV1alphaValueType = Static<
  typeof GoogleCloudIntegrationsV1alphaValueTypeSchema
>

export const GoogleCloudIntegrationsV1alphaParameterMapFieldSchema = Type.Object(
  {
    literalValue: Type.Optional(GoogleCloudIntegrationsV1alphaValueTypeSchema),
    referenceKey: Type.Optional(
      Type.String({ description: 'Referencing one of the Integration variables.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaParameterMapField',
    description: 'Field represents either the key or value in an entry.',
  },
)

export type GoogleCloudIntegrationsV1alphaParameterMapField = Static<
  typeof GoogleCloudIntegrationsV1alphaParameterMapFieldSchema
>

export const GoogleCloudIntegrationsV1alphaParameterMapEntrySchema = Type.Object(
  {
    key: Type.Optional(GoogleCloudIntegrationsV1alphaParameterMapFieldSchema),
    value: Type.Optional(GoogleCloudIntegrationsV1alphaParameterMapFieldSchema),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaParameterMapEntry',
    description: 'Entry is a pair of key and value.',
  },
)

export type GoogleCloudIntegrationsV1alphaParameterMapEntry = Static<
  typeof GoogleCloudIntegrationsV1alphaParameterMapEntrySchema
>

export const GoogleCloudIntegrationsV1alphaParameterMapSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaParameterMapEntrySchema, {
        description: 'A list of parameter map entries.',
      }),
    ),
    keyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTEGRATION_PARAMETER_DATA_TYPE_UNSPECIFIED'),
          Type.Literal('STRING_VALUE'),
          Type.Literal('INT_VALUE'),
          Type.Literal('DOUBLE_VALUE'),
          Type.Literal('BOOLEAN_VALUE'),
          Type.Literal('STRING_ARRAY'),
          Type.Literal('INT_ARRAY'),
          Type.Literal('DOUBLE_ARRAY'),
          Type.Literal('BOOLEAN_ARRAY'),
          Type.Literal('JSON_VALUE'),
          Type.Literal('PROTO_VALUE'),
          Type.Literal('PROTO_ARRAY'),
        ],
        {
          description:
            'Option to specify key type for all entries of the map. If provided then field types for all entries must conform to this.',
        },
      ),
    ),
    valueType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTEGRATION_PARAMETER_DATA_TYPE_UNSPECIFIED'),
          Type.Literal('STRING_VALUE'),
          Type.Literal('INT_VALUE'),
          Type.Literal('DOUBLE_VALUE'),
          Type.Literal('BOOLEAN_VALUE'),
          Type.Literal('STRING_ARRAY'),
          Type.Literal('INT_ARRAY'),
          Type.Literal('DOUBLE_ARRAY'),
          Type.Literal('BOOLEAN_ARRAY'),
          Type.Literal('JSON_VALUE'),
          Type.Literal('PROTO_VALUE'),
          Type.Literal('PROTO_ARRAY'),
        ],
        {
          description:
            'Option to specify value type for all entries of the map. If provided then field types for all entries must conform to this.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaParameterMap',
    description:
      'A generic multi-map that holds key value pairs. They keys and values can be of any type, unless specified.',
  },
)

export type GoogleCloudIntegrationsV1alphaParameterMap = Static<
  typeof GoogleCloudIntegrationsV1alphaParameterMapSchema
>

export const GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema = Type.Object(
  {
    accessToken: Type.Optional(GoogleCloudIntegrationsV1alphaAccessTokenSchema),
    applyReauthPolicy: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the user has opted in Google Reauth Policy. If opted in, the refresh token will be valid for 20 hours, after which time users must re-authenticate in order to obtain a new one.',
      }),
    ),
    authCode: Type.Optional(
      Type.String({
        description: 'The Auth Code that is used to initially retrieve the access token.',
      }),
    ),
    authEndpoint: Type.Optional(
      Type.String({ description: 'The auth url endpoint to send the auth code request to.' }),
    ),
    authParams: Type.Optional(GoogleCloudIntegrationsV1alphaParameterMapSchema),
    clientId: Type.Optional(Type.String({ description: "The client's id." })),
    clientSecret: Type.Optional(Type.String({ description: "The client's secret." })),
    requestType: Type.Optional(
      Type.Union(
        [
          Type.Literal('REQUEST_TYPE_UNSPECIFIED'),
          Type.Literal('REQUEST_BODY'),
          Type.Literal('QUERY_PARAMETERS'),
          Type.Literal('ENCODED_HEADER'),
        ],
        { description: 'Represent how to pass parameters to fetch access token' },
      ),
    ),
    scope: Type.Optional(
      Type.String({ description: 'A space-delimited list of requested scope permissions.' }),
    ),
    tokenEndpoint: Type.Optional(
      Type.String({ description: 'The token url endpoint to send the token request to.' }),
    ),
    tokenParams: Type.Optional(GoogleCloudIntegrationsV1alphaParameterMapSchema),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCode',
    description:
      'The OAuth Type where the client sends request with the client id and requested scopes to auth endpoint. User sees a consent screen and auth code is received at specified redirect url afterwards. The auth code is then combined with the client id and secret and sent to the token endpoint in exchange for the access and refresh token. The refresh token can be used to fetch new access tokens.',
  },
)

export type GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCode = Static<
  typeof GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema
>

export const GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema = Type.Object(
  {
    accessToken: Type.Optional(GoogleCloudIntegrationsV1alphaAccessTokenSchema),
    clientId: Type.Optional(Type.String({ description: "The client's ID." })),
    clientSecret: Type.Optional(Type.String({ description: "The client's secret." })),
    requestType: Type.Optional(
      Type.Union(
        [
          Type.Literal('REQUEST_TYPE_UNSPECIFIED'),
          Type.Literal('REQUEST_BODY'),
          Type.Literal('QUERY_PARAMETERS'),
          Type.Literal('ENCODED_HEADER'),
        ],
        { description: 'Represent how to pass parameters to fetch access token' },
      ),
    ),
    scope: Type.Optional(
      Type.String({ description: 'A space-delimited list of requested scope permissions.' }),
    ),
    tokenEndpoint: Type.Optional(
      Type.String({
        description:
          'The token endpoint is used by the client to obtain an access token by presenting its authorization grant or refresh token.',
      }),
    ),
    tokenParams: Type.Optional(GoogleCloudIntegrationsV1alphaParameterMapSchema),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaOAuth2ClientCredentials',
    description:
      "For client credentials grant, the client sends a POST request with grant_type as 'client_credentials' to the authorization server. The authorization server will respond with a JSON object containing the access token.",
  },
)

export type GoogleCloudIntegrationsV1alphaOAuth2ClientCredentials = Static<
  typeof GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema
>

export const GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema = Type.Object(
  {
    accessToken: Type.Optional(GoogleCloudIntegrationsV1alphaAccessTokenSchema),
    clientId: Type.Optional(Type.String({ description: "The client's ID." })),
    clientSecret: Type.Optional(Type.String({ description: "The client's secret." })),
    password: Type.Optional(Type.String({ description: "The user's password." })),
    requestType: Type.Optional(
      Type.Union(
        [
          Type.Literal('REQUEST_TYPE_UNSPECIFIED'),
          Type.Literal('REQUEST_BODY'),
          Type.Literal('QUERY_PARAMETERS'),
          Type.Literal('ENCODED_HEADER'),
        ],
        { description: 'Represent how to pass parameters to fetch access token' },
      ),
    ),
    scope: Type.Optional(
      Type.String({ description: 'A space-delimited list of requested scope permissions.' }),
    ),
    tokenEndpoint: Type.Optional(
      Type.String({
        description:
          'The token endpoint is used by the client to obtain an access token by presenting its authorization grant or refresh token.',
      }),
    ),
    tokenParams: Type.Optional(GoogleCloudIntegrationsV1alphaParameterMapSchema),
    username: Type.Optional(Type.String({ description: "The user's username." })),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentials',
    description:
      'For resource owner credentials grant, the client will ask the user for their authorization credentials (ususally a username and password) and send a POST request to the authorization server. The authorization server will respond with a JSON object containing the access token.',
  },
)

export type GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentials = Static<
  typeof GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema
>

export const GoogleCloudIntegrationsV1alphaOidcTokenSchema = Type.Object(
  {
    audience: Type.Optional(
      Type.String({
        description:
          'Audience to be used when generating OIDC token. The audience claim identifies the recipients that the JWT is intended for.',
      }),
    ),
    serviceAccountEmail: Type.Optional(
      Type.String({
        description: 'The service account email to be used as the identity for the token.',
      }),
    ),
    token: Type.Optional(Type.String({ description: 'ID token obtained for the service account' })),
    tokenExpireTime: Type.Optional(
      Type.String({ description: 'The approximate time until the token retrieved is valid.' }),
    ),
  },
  { ref: 'GoogleCloudIntegrationsV1alphaOidcToken', description: 'OIDC Token' },
)

export type GoogleCloudIntegrationsV1alphaOidcToken = Static<
  typeof GoogleCloudIntegrationsV1alphaOidcTokenSchema
>

export const GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema = Type.Object(
  {
    scope: Type.Optional(
      Type.String({ description: 'A space-delimited list of requested scope permissions.' }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description: 'Name of the service account that has the permission to make the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaServiceAccountCredentials',
    description:
      'Represents the service account which can be used to generate access token for authenticating the service call.',
  },
)

export type GoogleCloudIntegrationsV1alphaServiceAccountCredentials = Static<
  typeof GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema
>

export const GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema = Type.Object(
  {
    password: Type.Optional(Type.String({ description: 'Password to be used' })),
    username: Type.Optional(Type.String({ description: 'Username to be used' })),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaUsernameAndPassword',
    description: 'Username and password pair.',
  },
)

export type GoogleCloudIntegrationsV1alphaUsernameAndPassword = Static<
  typeof GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema
>

export const GoogleCloudIntegrationsV1alphaCredentialSchema = Type.Object(
  {
    authToken: Type.Optional(GoogleCloudIntegrationsV1alphaAuthTokenSchema),
    credentialType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREDENTIAL_TYPE_UNSPECIFIED'),
          Type.Literal('USERNAME_AND_PASSWORD'),
          Type.Literal('API_KEY'),
          Type.Literal('OAUTH2_AUTHORIZATION_CODE'),
          Type.Literal('OAUTH2_IMPLICIT'),
          Type.Literal('OAUTH2_CLIENT_CREDENTIALS'),
          Type.Literal('OAUTH2_RESOURCE_OWNER_CREDENTIALS'),
          Type.Literal('JWT'),
          Type.Literal('AUTH_TOKEN'),
          Type.Literal('SERVICE_ACCOUNT'),
          Type.Literal('CLIENT_CERTIFICATE_ONLY'),
          Type.Literal('OIDC_TOKEN'),
        ],
        { description: 'Credential type associated with auth config.' },
      ),
    ),
    jwt: Type.Optional(GoogleCloudIntegrationsV1alphaJwtSchema),
    oauth2AuthorizationCode: Type.Optional(
      GoogleCloudIntegrationsV1alphaOAuth2AuthorizationCodeSchema,
    ),
    oauth2ClientCredentials: Type.Optional(
      GoogleCloudIntegrationsV1alphaOAuth2ClientCredentialsSchema,
    ),
    oauth2ResourceOwnerCredentials: Type.Optional(
      GoogleCloudIntegrationsV1alphaOAuth2ResourceOwnerCredentialsSchema,
    ),
    oidcToken: Type.Optional(GoogleCloudIntegrationsV1alphaOidcTokenSchema),
    serviceAccountCredentials: Type.Optional(
      GoogleCloudIntegrationsV1alphaServiceAccountCredentialsSchema,
    ),
    usernameAndPassword: Type.Optional(GoogleCloudIntegrationsV1alphaUsernameAndPasswordSchema),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaCredential',
    description: 'Defines parameters for a single, canonical credential.',
  },
)

export type GoogleCloudIntegrationsV1alphaCredential = Static<
  typeof GoogleCloudIntegrationsV1alphaCredentialSchema
>

export const GoogleCloudIntegrationsV1alphaAuthConfigSchema = Type.Object(
  {
    certificateId: Type.Optional(
      Type.String({ description: 'Certificate id for client certificate' }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the auth config is created.',
        readOnly: true,
      }),
    ),
    creatorEmail: Type.Optional(
      Type.String({
        description:
          "The creator's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      }),
    ),
    credentialType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREDENTIAL_TYPE_UNSPECIFIED'),
          Type.Literal('USERNAME_AND_PASSWORD'),
          Type.Literal('API_KEY'),
          Type.Literal('OAUTH2_AUTHORIZATION_CODE'),
          Type.Literal('OAUTH2_IMPLICIT'),
          Type.Literal('OAUTH2_CLIENT_CREDENTIALS'),
          Type.Literal('OAUTH2_RESOURCE_OWNER_CREDENTIALS'),
          Type.Literal('JWT'),
          Type.Literal('AUTH_TOKEN'),
          Type.Literal('SERVICE_ACCOUNT'),
          Type.Literal('CLIENT_CERTIFICATE_ONLY'),
          Type.Literal('OIDC_TOKEN'),
        ],
        { description: 'Credential type of the encrypted credential.' },
      ),
    ),
    decryptedCredential: Type.Optional(GoogleCloudIntegrationsV1alphaCredentialSchema),
    description: Type.Optional(Type.String({ description: 'A description of the auth config.' })),
    displayName: Type.Optional(Type.String({ description: 'The name of the auth config.' })),
    encryptedCredential: Type.Optional(
      Type.String({
        description:
          'Auth credential encrypted by Cloud KMS. Can be decrypted as Credential with proper KMS key.',
      }),
    ),
    expiryNotificationDuration: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'User can define the time to receive notification after which the auth config becomes invalid. Support up to 30 days. Support granularity in hours.',
      }),
    ),
    lastModifierEmail: Type.Optional(
      Type.String({
        description:
          "The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the SFDC instance projects/{project}/locations/{location}/authConfigs/{authConfig}.',
      }),
    ),
    overrideValidTime: Type.Optional(
      Type.String({
        description:
          'User provided expiry time to override. For the example of Salesforce, username/password credentials can be valid for 6 months depending on the instance settings.',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'The reason / details of the current status.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('VALID'),
          Type.Literal('INVALID'),
          Type.Literal('SOFT_DELETED'),
          Type.Literal('EXPIRED'),
          Type.Literal('UNAUTHORIZED'),
          Type.Literal('UNSUPPORTED'),
        ],
        { description: 'The status of the auth config.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the auth config is modified.',
        readOnly: true,
      }),
    ),
    validTime: Type.Optional(
      Type.String({
        description:
          "The time until the auth config is valid. Empty or max value is considered the auth config won't expire.",
      }),
    ),
    visibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTH_CONFIG_VISIBILITY_UNSPECIFIED'),
          Type.Literal('PRIVATE'),
          Type.Literal('CLIENT_VISIBLE'),
        ],
        { description: 'The visibility of the auth config.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaAuthConfig',
    description: 'The AuthConfig resource use to hold channels and connection config data.',
  },
)

export type GoogleCloudIntegrationsV1alphaAuthConfig = Static<
  typeof GoogleCloudIntegrationsV1alphaAuthConfigSchema
>

export const GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudIntegrationsV1alphaCancelExecutionRequest',
    description: 'Request for cancelling an execution.',
  },
)

export type GoogleCloudIntegrationsV1alphaCancelExecutionRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaCancelExecutionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema = Type.Object(
  {
    isCanceled: Type.Optional(
      Type.Boolean({ description: 'True if cancellation performed successfully' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaCancelExecutionResponse',
    description: 'Response for cancelling an execution.',
  },
)

export type GoogleCloudIntegrationsV1alphaCancelExecutionResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaClientCertificateSchema = Type.Object(
  {
    encryptedPrivateKey: Type.Optional(
      Type.String({
        description:
          'The ssl certificate encoded in PEM format. This string must include the begin header and end footer lines. For example, -----BEGIN CERTIFICATE----- MIICTTCCAbagAwIBAgIJAPT0tSKNxan/MA0GCSqGSIb3DQEBCwUAMCoxFzAVBgNV BAoTDkdvb2dsZSBURVNUSU5HMQ8wDQYDVQQDEwZ0ZXN0Q0EwHhcNMTUwMTAxMDAw MDAwWhcNMjUwMTAxMDAwMDAwWjAuMRcwFQYDVQQKEw5Hb29nbGUgVEVTVElORzET MBEGA1UEAwwKam9lQGJhbmFuYTCBnzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEA vDYFgMgxi5W488d9J7UpCInl0NXmZQpJDEHE4hvkaRlH7pnC71H0DLt0/3zATRP1 JzY2+eqBmbGl4/sgZKYv8UrLnNyQNUTsNx1iZAfPUflf5FwgVsai8BM0pUciq1NB xD429VFcrGZNucvFLh72RuRFIKH8WUpiK/iZNFkWhZ0CAwEAAaN3MHUwDgYDVR0P AQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMB Af8EAjAAMBkGA1UdDgQSBBCVgnFBCWgL/iwCqnGrhTPQMBsGA1UdIwQUMBKAEKey Um2o4k2WiEVA0ldQvNYwDQYJKoZIhvcNAQELBQADgYEAYK986R4E3L1v+Q6esBtW JrUwA9UmJRSQr0N5w3o9XzarU37/bkjOP0Fw0k/A6Vv1n3vlciYfBFaBIam1qRHr 5dMsYf4CZS6w50r7hyzqyrwDoyNxkLnd2PdcHT/sym1QmflsjEs7pejtnohO6N2H wQW6M0H7Zt8claGRla4fKkg= -----END CERTIFICATE-----',
      }),
    ),
    passphrase: Type.Optional(
      Type.String({
        description:
          "'passphrase' should be left unset if private key is not encrypted. Note that 'passphrase' is not the password for web server, but an extra layer of security to protected private key.",
      }),
    ),
    sslCertificate: Type.Optional(
      Type.String({
        description:
          'The ssl certificate encoded in PEM format. This string must include the begin header and end footer lines. For example, -----BEGIN CERTIFICATE----- MIICTTCCAbagAwIBAgIJAPT0tSKNxan/MA0GCSqGSIb3DQEBCwUAMCoxFzAVBgNV BAoTDkdvb2dsZSBURVNUSU5HMQ8wDQYDVQQDEwZ0ZXN0Q0EwHhcNMTUwMTAxMDAw MDAwWhcNMjUwMTAxMDAwMDAwWjAuMRcwFQYDVQQKEw5Hb29nbGUgVEVTVElORzET MBEGA1UEAwwKam9lQGJhbmFuYTCBnzANBgkqhkiG9w0BAQEFAAOBjQAwgYkCgYEA vDYFgMgxi5W488d9J7UpCInl0NXmZQpJDEHE4hvkaRlH7pnC71H0DLt0/3zATRP1 JzY2+eqBmbGl4/sgZKYv8UrLnNyQNUTsNx1iZAfPUflf5FwgVsai8BM0pUciq1NB xD429VFcrGZNucvFLh72RuRFIKH8WUpiK/iZNFkWhZ0CAwEAAaN3MHUwDgYDVR0P AQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMB Af8EAjAAMBkGA1UdDgQSBBCVgnFBCWgL/iwCqnGrhTPQMBsGA1UdIwQUMBKAEKey Um2o4k2WiEVA0ldQvNYwDQYJKoZIhvcNAQELBQADgYEAYK986R4E3L1v+Q6esBtW JrUwA9UmJRSQr0N5w3o9XzarU37/bkjOP0Fw0k/A6Vv1n3vlciYfBFaBIam1qRHr 5dMsYf4CZS6w50r7hyzqyrwDoyNxkLnd2PdcHT/sym1QmflsjEs7pejtnohO6N2H wQW6M0H7Zt8claGRla4fKkg= -----END CERTIFICATE-----',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaClientCertificate',
    description: 'Contains client certificate information',
  },
)

export type GoogleCloudIntegrationsV1alphaClientCertificate = Static<
  typeof GoogleCloudIntegrationsV1alphaClientCertificateSchema
>

export const GoogleCloudIntegrationsV1alphaCertificateSchema = Type.Object(
  {
    certificateStatus: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('EXPIRED')],
        { description: 'Status of the certificate' },
      ),
    ),
    credentialId: Type.Optional(
      Type.String({
        description:
          'Immutable. Credential id that will be used to register with trawler INTERNAL_ONLY',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the certificate' })),
    displayName: Type.Optional(Type.String({ description: 'Name of the certificate' })),
    name: Type.Optional(
      Type.String({ description: 'Output only. Auto generated primary key', readOnly: true }),
    ),
    rawCertificate: Type.Optional(GoogleCloudIntegrationsV1alphaClientCertificateSchema),
    requestorId: Type.Optional(
      Type.String({
        description: 'Immutable. Requestor ID to be used to register certificate with trawler',
      }),
    ),
    validEndTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp after which certificate will expire',
        readOnly: true,
      }),
    ),
    validStartTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp after which certificate will be valid',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudIntegrationsV1alphaCertificate', description: 'The certificate definition' },
)

export type GoogleCloudIntegrationsV1alphaCertificate = Static<
  typeof GoogleCloudIntegrationsV1alphaCertificateSchema
>

export const GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'Required. A Cloud KMS key is a named object containing one or more key versions, along with metadata for the key. A key exists on exactly one key ring tied to a specific location.',
      }),
    ),
    keyVersion: Type.Optional(
      Type.String({
        description:
          "Optional. Each version of a key contains key material used for encryption or signing. A key's version is represented by an integer, starting at 1. To decrypt data or verify a signature, you must use the same key version that was used to encrypt or sign the data.",
      }),
    ),
    kmsLocation: Type.Optional(
      Type.String({ description: 'Required. Location name of the key ring, e.g. "us-west1".' }),
    ),
    kmsProjectId: Type.Optional(
      Type.String({
        description:
          "Optional. The gcp project id of the project where the kms key stored. If empty, the kms key is stored at the same project as customer's project and ecrypted with CMEK, otherwise, the kms key is stored in the tenant project and encrypted with GMEK",
      }),
    ),
    kmsRing: Type.Optional(
      Type.String({
        description:
          "Required. A key ring organizes keys in a specific Google Cloud location and allows you to manage access control on groups of keys. A key ring's name does not need to be unique across a Google Cloud project, but must be unique within a given location.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaCloudKmsConfig',
    description: "Configuration information for Client's Cloud KMS information",
  },
)

export type GoogleCloudIntegrationsV1alphaCloudKmsConfig = Static<
  typeof GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema
>

export const GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema = Type.Object(
  {
    bucket: Type.Optional(Type.String({ description: 'Cloud bucket name for the project.' })),
    enableCloudLogging: Type.Optional(
      Type.Boolean({
        description: 'This field determines whether the logs should be sent to cloud logging api',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaCloudLoggingConfig',
    description: 'Config info for Cloud Logging',
  },
)

export type GoogleCloudIntegrationsV1alphaCloudLoggingConfig = Static<
  typeof GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema
>

export const GoogleCloudIntegrationsV1alphaClientConfigSchema = Type.Object(
  {
    billingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BILLING_TYPE_UNSPECIFIED'),
          Type.Literal('BILLING_TYPE_APIGEE_TRIALS'),
          Type.Literal('BILLING_TYPE_APIGEE_SUBSCRIPTION'),
          Type.Literal('BILLING_TYPE_PAYG'),
        ],
        { description: 'Indicates the billing type of the client' },
      ),
    ),
    clientState: Type.Optional(
      Type.Union(
        [
          Type.Literal('CLIENT_STATE_UNSPECIFIED'),
          Type.Literal('CLIENT_STATE_ACTIVE'),
          Type.Literal('CLIENT_STATE_DISABLED'),
        ],
        { description: 'Indicates the activity state the client' },
      ),
    ),
    cloudKmsConfig: Type.Optional(GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema),
    cloudLoggingConfig: Type.Optional(GoogleCloudIntegrationsV1alphaCloudLoggingConfigSchema),
    createTime: Type.Optional(
      Type.String({ description: 'The timestamp when the client was first created.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description of what the client is used for' }),
    ),
    id: Type.Optional(Type.String({ description: 'Globally unique ID (project_id + region)' })),
    p4ServiceAccount: Type.Optional(
      Type.String({ description: 'The P4SA account associated with this client' }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'The GCP project id of the client associated with' }),
    ),
    region: Type.Optional(Type.String({ description: 'The region the client is linked to.' })),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaClientConfig',
    description: 'The configuration information for the Client',
  },
)

export type GoogleCloudIntegrationsV1alphaClientConfig = Static<
  typeof GoogleCloudIntegrationsV1alphaClientConfigSchema
>

export const GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema = Type.Object(
  {
    cronTab: Type.Optional(
      Type.String({ description: 'Required. The cron tab of cloud scheduler trigger.' }),
    ),
    errorMessage: Type.Optional(
      Type.String({
        description:
          'Optional. When the job was deleted from Pantheon UI, error_message will be populated when Get/List integrations',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description: 'Required. The location where associated cloud scheduler job will be created',
      }),
    ),
    serviceAccountEmail: Type.Optional(
      Type.String({
        description:
          'Required. Service account used by Cloud Scheduler to trigger the integration at scheduled time',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaCloudSchedulerConfig',
    description: 'Cloud Scheduler Trigger configuration',
  },
)

export type GoogleCloudIntegrationsV1alphaCloudSchedulerConfig = Static<
  typeof GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema
>

export const GoogleCloudIntegrationsV1alphaConnectionSchemaMetadataSchema = Type.Object(
  {
    actions: Type.Optional(Type.Array(Type.String(), { description: 'List of actions.' })),
    entities: Type.Optional(Type.Array(Type.String(), { description: 'List of entity names.' })),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaConnectionSchemaMetadata',
    description: 'Metadata of runtime connection schema.',
  },
)

export type GoogleCloudIntegrationsV1alphaConnectionSchemaMetadata = Static<
  typeof GoogleCloudIntegrationsV1alphaConnectionSchemaMetadataSchema
>

export const GoogleCloudIntegrationsV1alphaCoordinateSchema = Type.Object(
  {
    x: Type.Optional(Type.Integer({ description: 'Required. X axis of the coordinate' })),
    y: Type.Optional(Type.Integer({ description: 'Required. Y axis of the coordinate' })),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaCoordinate',
    description: 'Configuration detail of coordinate, it used for UI',
  },
)

export type GoogleCloudIntegrationsV1alphaCoordinate = Static<
  typeof GoogleCloudIntegrationsV1alphaCoordinateSchema
>

export const GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema = Type.Object(
  {
    appsScriptProject: Type.Optional(
      Type.String({ description: 'The name of the Apps Script project to be created.' }),
    ),
    authConfigId: Type.Optional(
      Type.String({
        description:
          'The auth config id necessary to fetch the necessary credentials to create the project for external clients',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequest',
    description: 'Request for CreateAppsScriptProject rpc call.',
  },
)

export type GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectRequestSchema
>

export const GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema = Type.Object(
  { projectId: Type.Optional(Type.String({ description: 'The created AppsScriptProject ID.' })) },
  {
    ref: 'GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponse',
    description: 'Response for CreateAppsScriptProject rpc call.',
  },
)

export type GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema
>

export const GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.String({ description: 'The function name of CF to be created' }),
    ),
    functionRegion: Type.Optional(
      Type.String({ description: 'The function region of CF to be created' }),
    ),
    projectId: Type.Optional(
      Type.String({
        description: 'Indicates the id of the GCP project that the function will be created in.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequest',
    description: 'Request for Creating Cloud Function rpc call.',
  },
)

export type GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaCreateCloudFunctionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema = Type.Object(
  {
    triggerUrl: Type.Optional(
      Type.String({ description: 'The trigger url that will be returned' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponse',
    description: 'Response for Creating Cloud Function rpc call.',
  },
)

export type GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudIntegrationsV1alphaDeprovisionClientRequest',
    description: 'Request for the Deprovision rpc',
  },
)

export type GoogleCloudIntegrationsV1alphaDeprovisionClientRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaDeprovisionClientRequestSchema
>

export const GoogleCloudIntegrationsV1alphaDownloadExecutionResponseSchema = Type.Object(
  { content: Type.Optional(Type.String({ description: 'The content of downloaded execution.' })) },
  {
    ref: 'GoogleCloudIntegrationsV1alphaDownloadExecutionResponse',
    description: 'Response for downloading an execution.',
  },
)

export type GoogleCloudIntegrationsV1alphaDownloadExecutionResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaDownloadExecutionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'String representation of the integration version.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponse',
    description: 'Response for DownloadIntegrationVersion.',
  },
)

export type GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema =
  Type.Object(
    {
      regions: Type.Optional(
        Type.Array(Type.String(), {
          description: 'All regions where Connector Platform is provisioned.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponse',
      description: 'Response containing all provisioned regions for Connector Platform.',
    },
  )

export type GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaNextTaskSchema = Type.Object(
  {
    condition: Type.Optional(
      Type.String({
        description: 'Standard filter expression for this task to become an eligible next task.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'User-provided description intended to give additional business context about the task.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'User-provided label that is attached to this edge in the UI.' }),
    ),
    taskConfigId: Type.Optional(Type.String({ description: 'ID of the next task.' })),
    taskId: Type.Optional(Type.String({ description: 'Task number of the next task.' })),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaNextTask',
    description:
      'The task that is next in line to be executed, if the condition specified evaluated to true.',
  },
)

export type GoogleCloudIntegrationsV1alphaNextTask = Static<
  typeof GoogleCloudIntegrationsV1alphaNextTaskSchema
>

export const GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. User-provided description intended to give more business context about the error catcher config.',
      }),
    ),
    errorCatcherId: Type.Optional(
      Type.String({
        description:
          'Required. An error catcher id is string representation for the error catcher config. Within a workflow, error_catcher_id uniquely identifies an error catcher config among all error catcher configs for the workflow',
      }),
    ),
    errorCatcherNumber: Type.Optional(
      Type.String({
        description:
          'Required. A number to uniquely identify each error catcher config within the workflow on UI.',
      }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'Optional. The user created label for a particular error catcher. Optional.',
      }),
    ),
    position: Type.Optional(GoogleCloudIntegrationsV1alphaCoordinateSchema),
    startErrorTasks: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaNextTaskSchema, {
        description:
          'Required. The set of start tasks that are to be executed for the error catch flow',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaErrorCatcherConfig',
    description: 'Configuration detail of a error catch task',
  },
)

export type GoogleCloudIntegrationsV1alphaErrorCatcherConfig = Static<
  typeof GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema
>

export const GoogleCloudIntegrationsV1alphaEventParameterSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
      }),
    ),
    value: Type.Optional(GoogleCloudIntegrationsV1alphaValueTypeSchema),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaEventParameter',
    description:
      'This message is used for processing and persisting (when applicable) key value pair parameters for each event in the event bus.',
  },
)

export type GoogleCloudIntegrationsV1alphaEventParameter = Static<
  typeof GoogleCloudIntegrationsV1alphaEventParameterSchema
>

export const GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema = Type.Object(
  {
    doNotPropagateError: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Flag to determine how to should propagate errors. If this flag is set to be true, it will not throw an exception. Instead, it will return a {@link ExecuteIntegrationsResponse} with an execution id and error messages as PostWithTriggerIdExecutionException in {@link EventParameters}. The flag is set to be false by default.',
      }),
    ),
    executionId: Type.Optional(
      Type.String({ description: 'Optional. The id of the ON_HOLD execution to be resumed.' }),
    ),
    inputParameters: Type.Optional(
      Type.Record(Type.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
        description: 'Optional. Input parameters used by integration execution.',
      }),
    ),
    parameterEntries: Type.Optional(
      Type.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
        description:
          'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      }),
    ),
    parameters: Type.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
      }),
    ),
    triggerId: Type.Optional(
      Type.String({
        description:
          'Required. Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id). The trigger_id is in the format of `api_trigger/TRIGGER_NAME`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequest',
    description: 'The request for executing an integration.',
  },
)

export type GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaExecuteIntegrationsRequestSchema
>

export const GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema = Type.Object(
  {
    eventParameters: Type.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    executionFailed: Type.Optional(
      Type.Boolean({
        description: 'Is true if any execution in the integration failed. False otherwise.',
      }),
    ),
    executionId: Type.Optional(
      Type.String({
        description: 'The id of the execution corresponding to this run of integration.',
      }),
    ),
    outputParameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'OUTPUT parameters in format of Map. Where Key is the name of the parameter. Note: Name of the system generated parameters are wrapped by backtick(`) to distinguish them from the user defined parameters.',
      }),
    ),
    parameterEntries: Type.Optional(
      Type.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponse',
    description: 'The response for executing an integration.',
  },
)

export type GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema =
  Type.Object(
    {
      executionAttempt: Type.Optional(
        Type.Integer({ description: 'the execution attempt number this snapshot belongs to.' }),
      ),
      task: Type.Optional(
        Type.String({ description: 'the task name associated with this snapshot.' }),
      ),
      taskAttempt: Type.Optional(
        Type.Integer({ description: 'the task attempt number this snapshot belongs to.' }),
      ),
      taskLabel: Type.Optional(
        Type.String({
          description: 'the task label associated with this snapshot. Could be empty.',
        }),
      ),
      taskNumber: Type.Optional(
        Type.String({ description: 'The task number associated with this snapshot.' }),
      ),
    },
    {
      ref: 'GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadata',
      description: 'Metadata of the execution snapshot.',
    },
  )

export type GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadata = Static<
  typeof GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema
>

export const GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema = Type.Object(
  {
    taskAttemptStats: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaAttemptStatsSchema, {
        description: 'Status for the current task execution attempt.',
      }),
    ),
    taskExecutionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('TASK_EXECUTION_STATE_UNSPECIFIED'),
          Type.Literal('PENDING_EXECUTION'),
          Type.Literal('IN_PROCESS'),
          Type.Literal('SUCCEED'),
          Type.Literal('FAILED'),
          Type.Literal('FATAL'),
          Type.Literal('RETRY_ON_HOLD'),
          Type.Literal('SKIPPED'),
          Type.Literal('CANCELLED'),
          Type.Literal('PENDING_ROLLBACK'),
          Type.Literal('ROLLBACK_IN_PROCESS'),
          Type.Literal('ROLLEDBACK'),
          Type.Literal('SUSPENDED'),
        ],
        { description: 'The execution state of this task.' },
      ),
    ),
    taskNumber: Type.Optional(
      Type.String({ description: 'Pointer to the task config it used for execution.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaTaskExecutionDetails',
    description: 'Contains the details of the execution of this task.',
  },
)

export type GoogleCloudIntegrationsV1alphaTaskExecutionDetails = Static<
  typeof GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema = Type.Object(
  {
    checkpointTaskNumber: Type.Optional(
      Type.String({
        description: 'Indicates "after which checkpoint task\'s execution" this snapshot is taken.',
      }),
    ),
    executionSnapshotMetadata: Type.Optional(
      GoogleCloudIntegrationsV1alphaExecutionSnapshotExecutionSnapshotMetadataSchema,
    ),
    params: Type.Optional(
      Type.Record(Type.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
        description: 'Parameters used during the execution.',
      }),
    ),
    taskExecutionDetails: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaTaskExecutionDetailsSchema, {
        description: 'All of the task execution details at the given point of time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaExecutionSnapshot',
    description: 'Contains the snapshot of the execution for a given checkpoint.',
  },
)

export type GoogleCloudIntegrationsV1alphaExecutionSnapshot = Static<
  typeof GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionDetailsSchema = Type.Object(
  {
    attemptStats: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaAttemptStatsSchema, {
        description: 'List of Start and end time of the execution attempts.',
      }),
    ),
    executionSnapshots: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaExecutionSnapshotSchema, {
        description: 'List of snapshots taken during the execution.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('PROCESSING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
          Type.Literal('RETRY_ON_HOLD'),
          Type.Literal('SUSPENDED'),
        ],
        { description: 'Status of the execution.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaExecutionDetails',
    description:
      'Contains the details of the execution info: this includes the tasks execution details plus the event execution statistics.',
  },
)

export type GoogleCloudIntegrationsV1alphaExecutionDetails = Static<
  typeof GoogleCloudIntegrationsV1alphaExecutionDetailsSchema
>

export const GoogleCloudIntegrationsV1alphaExecutionSchema = Type.Cyclic(
  {
    GoogleCloudIntegrationsV1alphaExecutionSchema: Type.Object(
      {
        createTime: Type.Optional(
          Type.String({
            description: 'Output only. Created time of the execution.',
            readOnly: true,
          }),
        ),
        directSubExecutions: Type.Optional(
          Type.Array(Type.Ref('GoogleCloudIntegrationsV1alphaExecutionSchema'), {
            description: 'Direct sub executions of the following Execution.',
          }),
        ),
        eventExecutionDetails: Type.Optional(EnterpriseCrmEventbusProtoEventExecutionDetailsSchema),
        executionDetails: Type.Optional(GoogleCloudIntegrationsV1alphaExecutionDetailsSchema),
        executionMethod: Type.Optional(
          Type.Union(
            [
              Type.Literal('EXECUTION_METHOD_UNSPECIFIED'),
              Type.Literal('POST'),
              Type.Literal('POST_TO_QUEUE'),
              Type.Literal('SCHEDULE'),
            ],
            { description: 'The ways user posts this event.' },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'Auto-generated primary key.' })),
        requestParameters: Type.Optional(
          Type.Record(Type.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
            description: 'Event parameters come in as part of the request.',
          }),
        ),
        requestParams: Type.Optional(
          Type.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
            description: 'Event parameters come in as part of the request.',
          }),
        ),
        responseParameters: Type.Optional(
          Type.Record(Type.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
            description: 'Event parameters returned as part of the response.',
          }),
        ),
        responseParams: Type.Optional(
          Type.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
            description: 'Event parameters come out as part of the response.',
          }),
        ),
        triggerId: Type.Optional(
          Type.String({
            description:
              'The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
          }),
        ),
        updateTime: Type.Optional(
          Type.String({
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
  },
  'GoogleCloudIntegrationsV1alphaExecutionSchema',
  { ref: 'GoogleCloudIntegrationsV1alphaExecution' },
)

export type GoogleCloudIntegrationsV1alphaExecution = Static<
  typeof GoogleCloudIntegrationsV1alphaExecutionSchema
>

export const GoogleCloudIntegrationsV1alphaFailurePolicySchema = Type.Object(
  {
    intervalTime: Type.Optional(
      Type.String({
        description:
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_INTEGRATION_WITH_BACKOFF. Defines the initial interval in seconds for backoff.',
      }),
    ),
    maxRetries: Type.Optional(
      Type.Integer({
        description:
          'Required if retry_strategy is FIXED_INTERVAL or LINEAR/EXPONENTIAL_BACKOFF/RESTART_INTEGRATION_WITH_BACKOFF. Defines the number of times the task will be retried if failed.',
      }),
    ),
    retryStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('RETRY_STRATEGY_UNSPECIFIED'),
          Type.Literal('IGNORE'),
          Type.Literal('NONE'),
          Type.Literal('FATAL'),
          Type.Literal('FIXED_INTERVAL'),
          Type.Literal('LINEAR_BACKOFF'),
          Type.Literal('EXPONENTIAL_BACKOFF'),
          Type.Literal('RESTART_INTEGRATION_WITH_BACKOFF'),
        ],
        { description: 'Defines what happens to the task upon failure.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaFailurePolicy',
    description:
      'Policy that defines the task retry logic and failure type. If no FailurePolicy is defined for a task, all its dependent tasks will not be executed (i.e, a `retry_strategy` of NONE will be applied).',
  },
)

export type GoogleCloudIntegrationsV1alphaFailurePolicy = Static<
  typeof GoogleCloudIntegrationsV1alphaFailurePolicySchema
>

export const GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'The message that notifies the user if the request succeeded or not.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaGenerateTokenResponse',
    description: 'Returns success or error message',
  },
)

export type GoogleCloudIntegrationsV1alphaGenerateTokenResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema
>

export const GoogleCloudIntegrationsV1alphaProjectPropertiesSchema = Type.Object(
  {
    ipEnablementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('IP_ENABLEMENT_STATE_UNSPECIFIED'),
          Type.Literal('IP_ENABLEMENT_STATE_STANDALONE'),
          Type.Literal('IP_ENABLEMENT_STATE_APIGEE'),
          Type.Literal('IP_ENABLEMENT_STATE_APIGEE_ENTITLED'),
        ],
        { description: 'An enum value of what the enablement state is for the given project' },
      ),
    ),
    provisionedRegions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of provisioned regions on the current project',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaProjectProperties',
    description: 'Metadata information for the given project',
  },
)

export type GoogleCloudIntegrationsV1alphaProjectProperties = Static<
  typeof GoogleCloudIntegrationsV1alphaProjectPropertiesSchema
>

export const GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema = Type.Object(
  { properties: Type.Optional(GoogleCloudIntegrationsV1alphaProjectPropertiesSchema) },
  {
    ref: 'GoogleCloudIntegrationsV1alphaGetClientMetadataResponse',
    description: 'Response for the GetClientMetadata rpc',
  },
)

export type GoogleCloudIntegrationsV1alphaGetClientMetadataResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema
>

export const GoogleCloudIntegrationsV1alphaGetClientResponseSchema = Type.Object(
  { client: Type.Optional(GoogleCloudIntegrationsV1alphaClientConfigSchema) },
  {
    ref: 'GoogleCloudIntegrationsV1alphaGetClientResponse',
    description: 'Response for the GetClient rpc',
  },
)

export type GoogleCloudIntegrationsV1alphaGetClientResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaGetClientResponseSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'Required. If any integration version is published.' }),
    ),
    description: Type.Optional(Type.String({ description: 'Optional.' })),
    name: Type.Optional(
      Type.String({ description: 'Required. The resource name of the integration.' }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Auto-generated.', readOnly: true }),
    ),
  },
  { ref: 'GoogleCloudIntegrationsV1alphaIntegration', description: 'The integration definition.' },
)

export type GoogleCloudIntegrationsV1alphaIntegration = Static<
  typeof GoogleCloudIntegrationsV1alphaIntegrationSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema = Type.Object(
  {
    absolute: Type.Optional(Type.String({ description: 'Absolute value threshold.' })),
    percentage: Type.Optional(Type.Integer({ description: 'Percentage threshold.' })),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValue',
    description:
      'The threshold value of the metric, above or below which the alert should be triggered. See EventAlertConfig or TaskAlertConfig for the different alert metric types in each case. For the *RATE metrics, one or both of these fields may be set. Zero is the default value and can be left at that. For *PERCENTILE_DURATION metrics, one or both of these fields may be set, and also, the duration threshold value should be specified in the threshold_duration_ms member below. For *AVERAGE_DURATION metrics, these fields should not be set at all. A different member, threshold_duration_ms, must be set in the EventAlertConfig or the TaskAlertConfig.',
  },
)

export type GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValue = Static<
  typeof GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema = Type.Object(
  {
    aggregationPeriod: Type.Optional(
      Type.String({
        description:
          'The period over which the metric value should be aggregated and evaluated. Format is , where integer should be a positive integer and unit should be one of (s,m,h,d,w) meaning (second, minute, hour, day, week). For an EXPECTED_MIN threshold, this aggregation_period must be lesser than 24 hours.',
      }),
    ),
    alertThreshold: Type.Optional(
      Type.Integer({
        description:
          'For how many contiguous aggregation periods should the expected min or max be violated for the alert to be fired.',
      }),
    ),
    disableAlert: Type.Optional(
      Type.Boolean({
        description:
          'Set to false by default. When set to true, the metrics are not aggregated or pushed to Monarch for this integration alert.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Name of the alert. This will be displayed in the alert subject. If set, this name should be unique within the scope of the integration.',
      }),
    ),
    durationThreshold: Type.Optional(
      Type.String({
        description:
          'Should be specified only for *AVERAGE_DURATION and *PERCENTILE_DURATION metrics. This member should be used to specify what duration value the metrics should exceed for the alert to trigger.',
      }),
    ),
    metricType: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_TYPE_UNSPECIFIED'),
          Type.Literal('EVENT_ERROR_RATE'),
          Type.Literal('EVENT_WARNING_RATE'),
          Type.Literal('TASK_ERROR_RATE'),
          Type.Literal('TASK_WARNING_RATE'),
          Type.Literal('TASK_RATE'),
          Type.Literal('EVENT_RATE'),
          Type.Literal('EVENT_AVERAGE_DURATION'),
          Type.Literal('EVENT_PERCENTILE_DURATION'),
          Type.Literal('TASK_AVERAGE_DURATION'),
          Type.Literal('TASK_PERCENTILE_DURATION'),
        ],
        { description: 'The type of metric.' },
      ),
    ),
    onlyFinalAttempt: Type.Optional(
      Type.Boolean({
        description:
          'For either events or tasks, depending on the type of alert, count only final attempts, not retries.',
      }),
    ),
    thresholdType: Type.Optional(
      Type.Union(
        [
          Type.Literal('THRESHOLD_TYPE_UNSPECIFIED'),
          Type.Literal('EXPECTED_MIN'),
          Type.Literal('EXPECTED_MAX'),
        ],
        {
          description:
            'The threshold type, whether lower(expected_min) or upper(expected_max), for which this alert is being configured. If value falls below expected_min or exceeds expected_max, an alert will be fired.',
        },
      ),
    ),
    thresholdValue: Type.Optional(
      GoogleCloudIntegrationsV1alphaIntegrationAlertConfigThresholdValueSchema,
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaIntegrationAlertConfig',
    description:
      'Message to be used to configure custom alerting in the {@code EventConfig} protos for an event.',
  },
)

export type GoogleCloudIntegrationsV1alphaIntegrationAlertConfig = Static<
  typeof GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationParameterSchema = Type.Object(
  {
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTEGRATION_PARAMETER_DATA_TYPE_UNSPECIFIED'),
          Type.Literal('STRING_VALUE'),
          Type.Literal('INT_VALUE'),
          Type.Literal('DOUBLE_VALUE'),
          Type.Literal('BOOLEAN_VALUE'),
          Type.Literal('STRING_ARRAY'),
          Type.Literal('INT_ARRAY'),
          Type.Literal('DOUBLE_ARRAY'),
          Type.Literal('BOOLEAN_ARRAY'),
          Type.Literal('JSON_VALUE'),
          Type.Literal('PROTO_VALUE'),
          Type.Literal('PROTO_ARRAY'),
        ],
        { description: 'Type of the parameter.' },
      ),
    ),
    defaultValue: Type.Optional(GoogleCloudIntegrationsV1alphaValueTypeSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'The name (without prefix) to be displayed in the UI for this parameter. E.g. if the key is "foo.bar.myName", then the name would be "myName".',
      }),
    ),
    inputOutputType: Type.Optional(
      Type.Union(
        [
          Type.Literal('IN_OUT_TYPE_UNSPECIFIED'),
          Type.Literal('IN'),
          Type.Literal('OUT'),
          Type.Literal('IN_OUT'),
        ],
        { description: 'Specifies the input/output type for the parameter.' },
      ),
    ),
    isTransient: Type.Optional(
      Type.Boolean({ description: 'Whether this parameter is a transient parameter.' }),
    ),
    jsonSchema: Type.Optional(
      Type.String({
        description:
          'This schema will be used to validate runtime JSON-typed values of this parameter.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'Key is used to retrieve the corresponding parameter value. This should be unique for a given fired event. These parameters must be predefined in the integration definition.',
      }),
    ),
    producer: Type.Optional(
      Type.String({
        description:
          'The identifier of the node (TaskConfig/TriggerConfig) this parameter was produced by, if it is a transient param or a copy of an input param.',
      }),
    ),
    searchable: Type.Optional(
      Type.Boolean({ description: 'Searchable in the execution log or not.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaIntegrationParameter',
    description:
      'Integration Parameter is defined in the integration config and are used to provide information about data types of the expected parameters and provide any default values if needed. They can also be used to add custom attributes. These are static in nature and should not be used for dynamic event definition.',
  },
)

export type GoogleCloudIntegrationsV1alphaIntegrationParameter = Static<
  typeof GoogleCloudIntegrationsV1alphaIntegrationParameterSchema
>

export const GoogleCloudIntegrationsV1alphaSuccessPolicySchema = Type.Object(
  {
    finalState: Type.Optional(
      Type.Union(
        [
          Type.Literal('FINAL_STATE_UNSPECIFIED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('SUSPENDED'),
        ],
        {
          description:
            'State to which the execution snapshot status will be set if the task succeeds.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaSuccessPolicy',
    description: 'Policy that dictates the behavior for the task after it completes successfully.',
  },
)

export type GoogleCloudIntegrationsV1alphaSuccessPolicy = Static<
  typeof GoogleCloudIntegrationsV1alphaSuccessPolicySchema
>

export const GoogleCloudIntegrationsV1alphaTaskConfigSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. User-provided description intended to give additional business context about the task.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Optional. User-provided label that is attached to this TaskConfig in the UI.',
      }),
    ),
    errorCatcherId: Type.Optional(
      Type.String({
        description:
          'Optional. Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
      }),
    ),
    externalTaskType: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXTERNAL_TASK_TYPE_UNSPECIFIED'),
          Type.Literal('NORMAL_TASK'),
          Type.Literal('ERROR_TASK'),
        ],
        { description: 'Optional. External task type of the task' },
      ),
    ),
    failurePolicy: Type.Optional(GoogleCloudIntegrationsV1alphaFailurePolicySchema),
    jsonValidationOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('JSON_VALIDATION_OPTION_UNSPECIFIED'),
          Type.Literal('SKIP'),
          Type.Literal('PRE_EXECUTION'),
          Type.Literal('POST_EXECUTION'),
          Type.Literal('PRE_POST_EXECUTION'),
        ],
        {
          description:
            'Optional. If set, overrides the option configured in the Task implementation class.',
        },
      ),
    ),
    nextTasks: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaNextTaskSchema, {
        description:
          'Optional. The set of tasks that are next in line to be executed as per the execution graph defined for the parent event, specified by `event_config_id`. Each of these next tasks are executed only if the condition associated with them evaluates to true.',
      }),
    ),
    nextTasksExecutionPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('NEXT_TASKS_EXECUTION_POLICY_UNSPECIFIED'),
          Type.Literal('RUN_ALL_MATCH'),
          Type.Literal('RUN_FIRST_MATCH'),
        ],
        {
          description:
            'Optional. The policy dictating the execution of the next set of tasks for the current task.',
        },
      ),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), GoogleCloudIntegrationsV1alphaEventParameterSchema, {
        description: 'Optional. The customized parameters the user can pass to this task.',
      }),
    ),
    position: Type.Optional(GoogleCloudIntegrationsV1alphaCoordinateSchema),
    successPolicy: Type.Optional(GoogleCloudIntegrationsV1alphaSuccessPolicySchema),
    synchronousCallFailurePolicy: Type.Optional(GoogleCloudIntegrationsV1alphaFailurePolicySchema),
    task: Type.Optional(Type.String({ description: 'Optional. The name for the task.' })),
    taskExecutionStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('TASK_EXECUTION_STRATEGY_UNSPECIFIED'),
          Type.Literal('WHEN_ALL_SUCCEED'),
          Type.Literal('WHEN_ANY_SUCCEED'),
          Type.Literal('WHEN_ALL_TASKS_AND_CONDITIONS_SUCCEED'),
        ],
        { description: 'Optional. The policy dictating the execution strategy of this task.' },
      ),
    ),
    taskId: Type.Optional(
      Type.String({
        description:
          'Required. The identifier of this task within its parent event config, specified by the client. This should be unique among all the tasks belong to the same event config. We use this field as the identifier to find next tasks (via field `next_tasks.task_id`).',
      }),
    ),
    taskTemplate: Type.Optional(
      Type.String({
        description: 'Optional. Used to define task-template name if task is of type task-template',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaTaskConfig',
    description:
      'The task configuration details. This is not the implementation of Task. There might be multiple TaskConfigs for the same Task.',
  },
)

export type GoogleCloudIntegrationsV1alphaTaskConfig = Static<
  typeof GoogleCloudIntegrationsV1alphaTaskConfigSchema
>

export const GoogleCloudIntegrationsV1alphaTriggerConfigSchema = Type.Object(
  {
    alertConfig: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaIntegrationAlertConfigSchema, {
        description:
          'Optional. An alert threshold configuration for the [trigger + client + integration] tuple. If these values are not specified in the trigger config, default values will be populated by the system. Note that there must be exactly one alert threshold configured per [client + trigger + integration] when published.',
      }),
    ),
    cloudSchedulerConfig: Type.Optional(GoogleCloudIntegrationsV1alphaCloudSchedulerConfigSchema),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. User-provided description intended to give additional business context about the task.',
      }),
    ),
    errorCatcherId: Type.Optional(
      Type.String({
        description:
          'Optional. Optional Error catcher id of the error catch flow which will be executed when execution error happens in the task',
      }),
    ),
    label: Type.Optional(
      Type.String({ description: 'Optional. The user created label for a particular trigger.' }),
    ),
    nextTasksExecutionPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('NEXT_TASKS_EXECUTION_POLICY_UNSPECIFIED'),
          Type.Literal('RUN_ALL_MATCH'),
          Type.Literal('RUN_FIRST_MATCH'),
        ],
        { description: 'Optional. Dictates how next tasks will be executed.' },
      ),
    ),
    position: Type.Optional(GoogleCloudIntegrationsV1alphaCoordinateSchema),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Configurable properties of the trigger, not to be confused with integration parameters. E.g. "name" is a property for API triggers and "subscription" is a property for Pub/sub triggers.',
      }),
    ),
    startTasks: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaNextTaskSchema, {
        description:
          'Optional. Set of tasks numbers from where the integration execution is started by this trigger. If this is empty, then integration is executed with default start tasks. In the list of start tasks, none of two tasks can have direct ancestor-descendant relationships (i.e. in a same integration execution graph).',
      }),
    ),
    triggerId: Type.Optional(Type.String({ description: 'Optional. The backend trigger ID.' })),
    triggerNumber: Type.Optional(
      Type.String({
        description:
          'Required. A number to uniquely identify each trigger config within the integration on UI.',
      }),
    ),
    triggerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRIGGER_TYPE_UNSPECIFIED'),
          Type.Literal('CRON'),
          Type.Literal('API'),
          Type.Literal('SFDC_CHANNEL'),
          Type.Literal('CLOUD_PUBSUB_EXTERNAL'),
          Type.Literal('SFDC_CDC_CHANNEL'),
          Type.Literal('CLOUD_SCHEDULER'),
        ],
        { description: 'Optional. Type of trigger' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaTriggerConfig',
    description: 'Configuration detail of a trigger.',
  },
)

export type GoogleCloudIntegrationsV1alphaTriggerConfig = Static<
  typeof GoogleCloudIntegrationsV1alphaTriggerConfigSchema
>

export const GoogleCloudIntegrationsV1alphaIntegrationVersionSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Auto-generated.', readOnly: true }),
    ),
    databasePersistencePolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATABASE_PERSISTENCE_POLICY_UNSPECIFIED'),
          Type.Literal('DATABASE_PERSISTENCE_DISABLED'),
        ],
        {
          description:
            'Optional. Flag to disable database persistence for execution data, including event execution info, execution export info, execution metadata index and execution param index.',
        },
      ),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. The integration description.' }),
    ),
    errorCatcherConfigs: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema, {
        description: "Optional. Error Catch Task configuration for the integration. It's optional.",
      }),
    ),
    integrationParameters: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaIntegrationParameterSchema, {
        description:
          'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
      }),
    ),
    integrationParametersInternal: Type.Optional(
      EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema,
    ),
    lastModifierEmail: Type.Optional(
      Type.String({
        description:
          "Optional. The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      }),
    ),
    lockHolder: Type.Optional(
      Type.String({
        description:
          "Optional. The edit lock holder's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Auto-generated primary key.', readOnly: true }),
    ),
    origin: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UI'),
          Type.Literal('PIPER_V2'),
          Type.Literal('PIPER_V3'),
          Type.Literal('APPLICATION_IP_PROVISIONING'),
        ],
        {
          description: 'Optional. The origin that indicates where this integration is coming from.',
        },
      ),
    ),
    parentTemplateId: Type.Optional(
      Type.String({
        description:
          'Optional. The id of the template which was used to create this integration_version.',
      }),
    ),
    runAsServiceAccount: Type.Optional(
      Type.String({
        description:
          'Optional. The run-as service account email, if set and auth config is not configured, that will be used to generate auth token to be used in Connector task, Rest caller task and Cloud function task.',
      }),
    ),
    snapshotNumber: Type.Optional(
      Type.String({
        description:
          'Optional. An increasing sequence that is set when a new snapshot is created. The last created snapshot can be identified by [workflow_name, org_id latest(snapshot_number)]. However, last created snapshot need not be same as the HEAD. So users should always use "HEAD" tag to identify the head.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTEGRATION_STATE_UNSPECIFIED'),
          Type.Literal('DRAFT'),
          Type.Literal('ACTIVE'),
          Type.Literal('ARCHIVED'),
          Type.Literal('SNAPSHOT'),
        ],
        { description: 'Output only. User should not set it as an input.', readOnly: true },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('DRAFT'),
          Type.Literal('ACTIVE'),
          Type.Literal('ARCHIVED'),
          Type.Literal('SNAPSHOT'),
        ],
        {
          description: 'Output only. Generated by eventbus. User should not set it as an input.',
          readOnly: true,
        },
      ),
    ),
    taskConfigs: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaTaskConfigSchema, {
        description:
          "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
      }),
    ),
    taskConfigsInternal: Type.Optional(
      Type.Array(EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema, {
        description:
          "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
      }),
    ),
    teardown: Type.Optional(EnterpriseCrmEventbusProtoTeardownSchema),
    triggerConfigs: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaTriggerConfigSchema, {
        description: 'Optional. Trigger configurations.',
      }),
    ),
    triggerConfigsInternal: Type.Optional(
      Type.Array(EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema, {
        description: 'Optional. Trigger configurations.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Auto-generated.', readOnly: true }),
    ),
    userLabel: Type.Optional(
      Type.String({
        description:
          'Optional. A user-defined label that annotates an integration version. Typically, this is only set when the integration version is created.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaIntegrationVersion',
    description: 'The integration version definition.',
  },
)

export type GoogleCloudIntegrationsV1alphaIntegrationVersion = Static<
  typeof GoogleCloudIntegrationsV1alphaIntegrationVersionSchema
>

export const GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema = Type.Object(
  {
    suspensionResult: Type.Optional(
      Type.String({
        description:
          'User passed in suspension result and will be used to control workflow execution branching behavior by setting up corresponnding edge condition with suspension result. For example, if you want to lift the suspension, you can pass "Approved", or if you want to reject the suspension and terminate workfloe execution, you can pass "Rejected" and terminate the workflow execution with configuring the edge condition.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaLiftSuspensionRequest',
    description: 'Request for lift Suspension',
  },
)

export type GoogleCloudIntegrationsV1alphaLiftSuspensionRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaLiftSuspensionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema = Type.Object(
  {
    eventExecutionInfoId: Type.Optional(
      Type.String({ description: 'Execution Id that will be returned' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaLiftSuspensionResponse',
    description: 'Response of lift Suspense',
  },
)

export type GoogleCloudIntegrationsV1alphaLiftSuspensionResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema = Type.Object(
  {
    scriptId: Type.Optional(
      Type.String({ description: 'The id of the Apps Script project to be linked.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequest',
    description: 'Request for LinkAppsScriptProject rpc call.',
  },
)

export type GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectRequestSchema
>

export const GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema = Type.Object(
  {
    scriptId: Type.Optional(
      Type.String({ description: 'The id of the linked Apps Script project.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponse',
    description: 'Response for LinkAppsScriptProject rpc call.',
  },
)

export type GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema = Type.Object(
  {
    authConfigs: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaAuthConfigSchema, {
        description: 'The list of AuthConfigs retrieved.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token used to retrieve the next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaListAuthConfigsResponse',
    description: 'Response to list AuthConfigs.',
  },
)

export type GoogleCloudIntegrationsV1alphaListAuthConfigsResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema = Type.Object(
  {
    certificates: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaCertificateSchema, {
        description: 'The list of Certificates retrieved.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token used to retrieve the next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaListCertificatesResponse',
    description: 'Response to list Certificates.',
  },
)

export type GoogleCloudIntegrationsV1alphaListCertificatesResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema = Type.Object(
  {
    connections: Type.Optional(
      Type.Array(GoogleCloudConnectorsV1ConnectionSchema, { description: 'Connections.' }),
    ),
    nextPageToken: Type.Optional(Type.String({ description: 'Next page token.' })),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaListConnectionsResponse',
    description: 'Response containing Connections listed by region.',
  },
)

export type GoogleCloudIntegrationsV1alphaListConnectionsResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema = Type.Object(
  {
    executionInfos: Type.Optional(
      Type.Array(EnterpriseCrmFrontendsEventbusProtoEventExecutionInfoSchema, {
        description: 'Required. The detailed information of requested executions.',
      }),
    ),
    executions: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaExecutionSchema, {
        description: 'The detailed information of requested executions',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token used to retrieve the next page results.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaListExecutionsResponse',
    description: 'Response for listing the integration execution data.',
  },
)

export type GoogleCloudIntegrationsV1alphaListExecutionsResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema = Type.Object(
  {
    integrationVersions: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema, {
        description: 'The integrations which match the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    noPermission: Type.Optional(
      Type.Boolean({ description: 'Whether the user has no permission on the version or not.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponse',
    description: 'Response for ListIntegrationVersions.',
  },
)

export type GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema = Type.Object(
  {
    integrations: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaIntegrationSchema, {
        description: 'The integrations which match the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The next page token for the response.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaListIntegrationsResponse',
    description: 'Response for ListIntegrations.',
  },
)

export type GoogleCloudIntegrationsV1alphaListIntegrationsResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema = Type.Object(
  {
    action: Type.Optional(Type.String({ description: 'Name of the action.' })),
    inputSchema: Type.Optional(
      Type.String({ description: 'Input parameter schema for the action.' }),
    ),
    outputSchema: Type.Optional(
      Type.String({ description: 'Output parameter schema for the action.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaRuntimeActionSchema',
    description: 'Metadata of an action, including schemas for its inputs and outputs.',
  },
)

export type GoogleCloudIntegrationsV1alphaRuntimeActionSchema = Static<
  typeof GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema
>

export const GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String({ description: 'Next page token.' })),
    runtimeActionSchemas: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaRuntimeActionSchemaSchema, {
        description: 'Runtime action schemas.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponse',
    description: 'Response for listing RuntimeActionSchemas for a specific Connection.',
  },
)

export type GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema
>

export const GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema = Type.Object(
  {
    arrayFieldSchema: Type.Optional(
      Type.String({ description: 'The above schema, but for an array of the associated entity.' }),
    ),
    entity: Type.Optional(Type.String({ description: 'Name of the entity.' })),
    fieldSchema: Type.Optional(Type.String({ description: 'List of fields in the entity.' })),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaRuntimeEntitySchema',
    description: 'Metadata of an entity, including a schema for its properties.',
  },
)

export type GoogleCloudIntegrationsV1alphaRuntimeEntitySchema = Static<
  typeof GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema
>

export const GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String({ description: 'Next page token.' })),
    runtimeEntitySchemas: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaRuntimeEntitySchemaSchema, {
        description: 'Runtime entity schemas.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponse',
    description: 'Response for listing RuntimeEntitySchemas for a specific Connection.',
  },
)

export type GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSfdcChannelSchema = Type.Object(
  {
    channelTopic: Type.Optional(
      Type.String({
        description: 'The Channel topic defined by salesforce once an channel is opened',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Time when the channel is created', readOnly: true }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the channel was deleted. Empty if not deleted.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description for this channel' })),
    displayName: Type.Optional(
      Type.String({ description: 'Client level unique name/alias to easily reference a channel.' }),
    ),
    isActive: Type.Optional(
      Type.Boolean({
        description:
          'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
      }),
    ),
    lastReplayId: Type.Optional(
      Type.String({ description: 'Last sfdc messsage replay id for channel' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the SFDC channel projects/{project}/locations/{location}/sfdcInstances/{sfdc_instance}/sfdcChannels/{sfdc_channel}.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the channel was last updated',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaSfdcChannel',
    description: 'The SfdcChannel that points to a CDC or Platform Event Channel.',
  },
)

export type GoogleCloudIntegrationsV1alphaSfdcChannel = Static<
  typeof GoogleCloudIntegrationsV1alphaSfdcChannelSchema
>

export const GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token used to retrieve the next page of results.' }),
    ),
    sfdcChannels: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaSfdcChannelSchema, {
        description: 'The list of SfdcChannels retrieved.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaListSfdcChannelsResponse',
    description: 'Response to list SfdcChannels.',
  },
)

export type GoogleCloudIntegrationsV1alphaListSfdcChannelsResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSfdcInstanceSchema = Type.Object(
  {
    authConfigId: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of AuthConfigs that can be tried to open the channel to SFDC',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the instance is created',
        readOnly: true,
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the instance was deleted. Empty if not deleted.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A description of the sfdc instance.' })),
    displayName: Type.Optional(
      Type.String({
        description: 'User selected unique name/alias to easily reference an instance.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the SFDC instance projects/{project}/locations/{location}/sfdcInstances/{sfdcInstance}.',
      }),
    ),
    serviceAuthority: Type.Optional(
      Type.String({
        description:
          'URL used for API calls after authentication (the login authority is configured within the referenced AuthConfig).',
      }),
    ),
    sfdcOrgId: Type.Optional(
      Type.String({ description: 'The SFDC Org Id. This is defined in salesforce.' }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the instance was last updated',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaSfdcInstance',
    description: 'The SfdcInstance resource use to hold channels and connection config data.',
  },
)

export type GoogleCloudIntegrationsV1alphaSfdcInstance = Static<
  typeof GoogleCloudIntegrationsV1alphaSfdcInstanceSchema
>

export const GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token used to retrieve the next page of results.' }),
    ),
    sfdcInstances: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema, {
        description: 'The list of SfdcInstances retrieved.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaListSfdcInstancesResponse',
    description: 'Response to list SfdcInstances.',
  },
)

export type GoogleCloudIntegrationsV1alphaListSfdcInstancesResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema = Type.Object(
  {
    expireTime: Type.Optional(
      Type.String({
        description: 'Output only. Time after which the suspension expires, if no action taken.',
        readOnly: true,
      }),
    ),
    liftWhenExpired: Type.Optional(
      Type.Boolean({
        description:
          'Whether the suspension will be REJECTED or LIFTED upon expiration. REJECTED is the default behavior.',
      }),
    ),
    remindTime: Type.Optional(
      Type.String({
        description:
          'Time after the previous suspension action reminder, if any, is sent using the selected notification option, for a suspension which is still PENDING_UNSPECIFIED.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaSuspensionApprovalExpiration',
    description: 'Expiration configs for the approval request.',
  },
)

export type GoogleCloudIntegrationsV1alphaSuspensionApprovalExpiration = Static<
  typeof GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema = Type.Object(
  {
    customMessage: Type.Optional(
      Type.String({ description: 'Information to provide for recipients.' }),
    ),
    emailAddresses: Type.Optional(
      Type.Array(Type.String(), { description: 'Email addresses to send approval request to.' }),
    ),
    expiration: Type.Optional(GoogleCloudIntegrationsV1alphaSuspensionApprovalExpirationSchema),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaSuspensionApprovalConfig',
    description: 'Configurations for approving the Suspension.',
  },
)

export type GoogleCloudIntegrationsV1alphaSuspensionApprovalConfig = Static<
  typeof GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionAuditSchema = Type.Object(
  {
    resolveTime: Type.Optional(
      Type.String({ description: 'Time at which this suspension was resolved.' }),
    ),
    resolver: Type.Optional(
      Type.String({ description: 'Email address of the person who resolved this suspension.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaSuspensionAudit',
    description: 'Contains when and by whom the suspension was resolved.',
  },
)

export type GoogleCloudIntegrationsV1alphaSuspensionAudit = Static<
  typeof GoogleCloudIntegrationsV1alphaSuspensionAuditSchema
>

export const GoogleCloudIntegrationsV1alphaSuspensionSchema = Type.Object(
  {
    approvalConfig: Type.Optional(GoogleCloudIntegrationsV1alphaSuspensionApprovalConfigSchema),
    audit: Type.Optional(GoogleCloudIntegrationsV1alphaSuspensionAuditSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Auto-generated.', readOnly: true }),
    ),
    eventExecutionInfoId: Type.Optional(
      Type.String({ description: 'Required. ID of the associated execution.' }),
    ),
    integration: Type.Optional(
      Type.String({ description: 'Required. The name of the originating integration.' }),
    ),
    lastModifyTime: Type.Optional(
      Type.String({ description: 'Output only. Auto-generated.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Resource name for suspensions suspension/{suspension_id}' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESOLUTION_STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('REJECTED'),
          Type.Literal('LIFTED'),
        ],
        {
          description:
            'Required. State of this suspension, indicating what action a resolver has taken.',
        },
      ),
    ),
    suspensionConfig: Type.Optional(EnterpriseCrmEventbusProtoSuspensionConfigSchema),
    taskId: Type.Optional(
      Type.String({ description: 'Required. Task id of the associated SuspensionTask.' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaSuspension',
    description: 'A record representing a suspension.',
  },
)

export type GoogleCloudIntegrationsV1alphaSuspension = Static<
  typeof GoogleCloudIntegrationsV1alphaSuspensionSchema
>

export const GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to retrieve the next page of results.' }),
    ),
    suspensions: Type.Optional(
      Type.Array(GoogleCloudIntegrationsV1alphaSuspensionSchema, {
        description:
          'The suspensions for the relevant execution which the caller has permissions to view and resolve.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaListSuspensionsResponse',
    description: 'Response for Suspensions.ListSuspensions.',
  },
)

export type GoogleCloudIntegrationsV1alphaListSuspensionsResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema = Type.Object(
  {
    cloudKmsConfig: Type.Optional(GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema),
    createSampleWorkflows: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates if sample workflow should be created along with provisioning',
      }),
    ),
    provisionGmek: Type.Optional(
      Type.Boolean({ description: 'Optional. Indicates provision with GMEK or CMEK' }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaProvisionClientRequest',
    description: 'Request for the Provision rpc',
  },
)

export type GoogleCloudIntegrationsV1alphaProvisionClientRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaProvisionClientRequestSchema
>

export const GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequest',
    description: 'Request for PublishIntegrationVersion.',
  },
)

export type GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaPublishIntegrationVersionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponse',
    description: 'Response for PublishIntegrationVersion.',
  },
)

export type GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema = Type.Object(
  { suspension: Type.Optional(GoogleCloudIntegrationsV1alphaSuspensionSchema) },
  {
    ref: 'GoogleCloudIntegrationsV1alphaResolveSuspensionRequest',
    description: 'Request for [Suspensions.ResolveSuspensions].',
  },
)

export type GoogleCloudIntegrationsV1alphaResolveSuspensionRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaResolveSuspensionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudIntegrationsV1alphaResolveSuspensionResponse',
    description: 'Response for Suspensions.ResolveSuspensions.',
  },
)

export type GoogleCloudIntegrationsV1alphaResolveSuspensionResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema
>

export const GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema = Type.Object(
  {
    inputParameters: Type.Optional(
      Type.Record(Type.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
        description: 'Optional. Input parameters used by integration execution.',
      }),
    ),
    parameterEntries: Type.Optional(
      Type.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      }),
    ),
    parameters: Type.Optional(EnterpriseCrmEventbusProtoEventParametersSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          'This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
      }),
    ),
    scheduleTime: Type.Optional(
      Type.String({
        description:
          'The time that the integration should be executed. If the time is less or equal to the current time, the integration is executed immediately.',
      }),
    ),
    triggerId: Type.Optional(
      Type.String({
        description:
          'Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id)',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequest',
    description: 'The request for scheduling an integration.',
  },
)

export type GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaScheduleIntegrationsRequestSchema
>

export const GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema = Type.Object(
  {
    executionInfoIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The execution info id for the executed integrations.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponse',
    description: 'The response for executing an integration.',
  },
)

export type GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema = Type.Object(
  { cloudKmsConfig: Type.Optional(GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema) },
  {
    ref: 'GoogleCloudIntegrationsV1alphaSwitchEncryptionRequest',
    description: 'Request for the SwitchEncryption rpc',
  },
)

export type GoogleCloudIntegrationsV1alphaSwitchEncryptionRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaSwitchEncryptionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudIntegrationsV1alphaTakeoverEditLockRequest',
    description: 'Request for TakeoverEditLock.',
  },
)

export type GoogleCloudIntegrationsV1alphaTakeoverEditLockRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaTakeoverEditLockRequestSchema
>

export const GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema = Type.Object(
  { integrationVersion: Type.Optional(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema) },
  {
    ref: 'GoogleCloudIntegrationsV1alphaTakeoverEditLockResponse',
    description: 'Response for TakeoverEditLock.',
  },
)

export type GoogleCloudIntegrationsV1alphaTakeoverEditLockResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema
>

export const GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema = Type.Object(
  {
    clientId: Type.Optional(
      Type.String({
        description:
          'Required. This is used to identify the client on whose behalf the event will be executed.',
      }),
    ),
    deadlineSecondsTime: Type.Optional(
      Type.String({ description: 'Optional. custom deadline of the rpc' }),
    ),
    inputParameters: Type.Optional(
      Type.Record(Type.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
        description: 'Optional. Input parameters used during integration execution.',
      }),
    ),
    integrationVersion: Type.Optional(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema),
    parameters: Type.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    testMode: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Can be specified in the event request, otherwise false (default). If true, enables tasks with condition "test_mode = true". If false, disables tasks with condition "test_mode = true" if global test mode (set by platform) is also false {@link EventBusConfig}.',
      }),
    ),
    triggerId: Type.Optional(
      Type.String({
        description:
          'Required. The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaTestIntegrationsRequest',
    description: 'The request for testing an integration.',
  },
)

export type GoogleCloudIntegrationsV1alphaTestIntegrationsRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaTestIntegrationsRequestSchema
>

export const GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema = Type.Object(
  {
    eventParameters: Type.Optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
    executionFailed: Type.Optional(
      Type.Boolean({
        description: 'Is true if any execution in the integration failed. False otherwise.',
      }),
    ),
    executionId: Type.Optional(
      Type.String({
        description: 'The id of the execution corresponding to this run of integration.',
      }),
    ),
    parameterEntries: Type.Optional(
      Type.Array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema, {
        description:
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), GoogleCloudIntegrationsV1alphaValueTypeSchema, {
        description:
          'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaTestIntegrationsResponse',
    description: 'The response for testing an integration.',
  },
)

export type GoogleCloudIntegrationsV1alphaTestIntegrationsResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema
>

export const GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequest',
    description: 'Request for UnpublishIntegrationVersion.',
  },
)

export type GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaUnpublishIntegrationVersionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The textproto of the integration_version.' }),
    ),
    fileFormat: Type.Optional(
      Type.Union(
        [Type.Literal('FILE_FORMAT_UNSPECIFIED'), Type.Literal('JSON'), Type.Literal('YAML')],
        { description: 'File format for upload request.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequest',
    description: 'Request for UploadIntegrationVersion.',
  },
)

export type GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequest = Static<
  typeof GoogleCloudIntegrationsV1alphaUploadIntegrationVersionRequestSchema
>

export const GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema = Type.Object(
  { integrationVersion: Type.Optional(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema) },
  {
    ref: 'GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponse',
    description: 'Response for UploadIntegrationVersion.',
  },
)

export type GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponse = Static<
  typeof GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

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
