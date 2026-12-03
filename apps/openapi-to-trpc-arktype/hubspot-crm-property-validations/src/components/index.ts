import { type } from 'arktype'

export const PublicPropertyValidationRuleSchema = type({
  ruleArguments: type('string[]').describe(
    'A list of arguments that define the specific conditions or parameters for the validation rule.',
  ),
  ruleType: type
    .enumerated(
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
    )
    .describe(
      'The category of validation applied to the property, such as FORMAT, ALPHANUMERIC, or MAX_LENGTH.',
    ),
  'shouldApplyNormalization?': type('boolean').describe(
    'A boolean indicating whether normalization should be applied to the property value before validation.',
  ),
})

export type PublicPropertyValidationRuleSchema = typeof PublicPropertyValidationRuleSchema.infer

export const PublicPropertyValidationRuleMapSchema = type({
  propertyName: type('string').describe(
    'The name of the property for which validation rules are defined.',
  ),
  propertyValidationRules: type(PublicPropertyValidationRuleSchema)
    .array()
    .describe('A list of validation rules applicable to the property.'),
})

export type PublicPropertyValidationRuleMapSchema =
  typeof PublicPropertyValidationRuleMapSchema.infer

export const CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema = type({
  results: type(PublicPropertyValidationRuleMapSchema)
    .array()
    .describe(
      'Collection of properties with their validation rules. Each item maps a property name to its configured validation rules for the specified object type.',
    ),
})

export type CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema =
  typeof CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema.infer

export const CollectionResponsePublicPropertyValidationRuleNoPagingSchema = type({
  results: type(PublicPropertyValidationRuleSchema)
    .array()
    .describe(
      'Collection of validation rules configured for the specified property. Each rule defines a constraint that property values must satisfy (e.g., format requirements, length limits, allowed values).',
    ),
})

export type CollectionResponsePublicPropertyValidationRuleNoPagingSchema =
  typeof CollectionResponsePublicPropertyValidationRuleNoPagingSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetailSchema = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type ErrorSchema = typeof ErrorSchema.infer

export const PublicPropertyValidationRuleUpdateSchema = type({
  ruleArguments: type('string[]').describe(
    'A list of arguments that define the constraints for the validation rule.',
  ),
  'shouldApplyNormalization?': type('boolean').describe(
    'A boolean indicating whether normalization should be applied to the property value as part of the validation process.',
  ),
})

export type PublicPropertyValidationRuleUpdateSchema =
  typeof PublicPropertyValidationRuleUpdateSchema.infer
