import { t } from 'elysia'

export const PublicPropertyValidationRuleSchema = t.Object(
  {
    ruleArguments: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'A list of arguments that define the specific conditions or parameters for the validation rule.',
    }),
    ruleType: t.UnionEnum(
      [
        'AFTER_DATETIME_DURATION',
        'AFTER_DURATION',
        'ALPHANUMERIC',
        'BEFORE_DATETIME_DURATION',
        'BEFORE_DURATION',
        'DAYS_OF_WEEK',
        'DECIMAL',
        'DOMAIN',
        'EMAIL',
        'EMAIL_ALLOWED_DOMAINS',
        'EMAIL_BLOCKED_DOMAINS',
        'END_DATE',
        'END_DATETIME',
        'FORMAT',
        'MAX_LENGTH',
        'MAX_NUMBER',
        'MIN_LENGTH',
        'MIN_NUMBER',
        'PHONE_NUMBER_WITH_EXPLICIT_COUNTRY_CODE',
        'REGEX',
        'SPECIAL_CHARACTERS',
        'START_DATE',
        'START_DATETIME',
        'URL',
        'URL_ALLOWED_DOMAINS',
        'URL_BLOCKED_DOMAINS',
        'WHITESPACE',
      ],
      {
        example: null,
        description:
          'The category of validation applied to the property, such as FORMAT, ALPHANUMERIC, or MAX_LENGTH.',
        default: undefined,
      },
    ),
    shouldApplyNormalization: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether normalization should be applied to the property value before validation.',
      }),
    ),
  },
  { example: null },
)

export const PublicPropertyValidationRuleMapSchema = t.Object(
  {
    propertyName: t.String({
      example: null,
      description: 'The name of the property for which validation rules are defined.',
    }),
    propertyValidationRules: t.Array(PublicPropertyValidationRuleSchema, {
      example: null,
      description: 'A list of validation rules applicable to the property.',
    }),
  },
  { example: null },
)

export const CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema = t.Object(
  {
    results: t.Array(PublicPropertyValidationRuleMapSchema, {
      example: null,
      description:
        'Collection of properties with their validation rules. Each item maps a property name to its configured validation rules for the specified object type.',
    }),
  },
  { example: null },
)

export const CollectionResponsePublicPropertyValidationRuleNoPagingSchema = t.Object(
  {
    results: t.Array(PublicPropertyValidationRuleSchema, {
      example: null,
      description:
        'Collection of validation rules configured for the specified property. Each rule defines a constraint that property values must satisfy (e.g., format requirements, length limits, allowed values).',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const PublicPropertyValidationRuleUpdateSchema = t.Object(
  {
    ruleArguments: t.Array(t.String({ example: null }), {
      example: null,
      description: 'A list of arguments that define the constraints for the validation rule.',
    }),
    shouldApplyNormalization: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether normalization should be applied to the property value as part of the validation process.',
      }),
    ),
  },
  { example: null },
)
