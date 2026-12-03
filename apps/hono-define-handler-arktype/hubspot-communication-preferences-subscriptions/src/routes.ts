import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const StandardErrorSchema = type({
  category: type('string').describe('A string that categorizes the type of error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects providing further information about the error.'),
  'id?': type('string').describe('A string representing the unique identifier of the error.'),
  links: type({ '[string]': 'string' }).describe(
    'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
  ),
  message: type('string').describe(
    'A string containing a human-readable message describing the error.',
  ),
  status: type('string').describe('A string indicating the status of the error.'),
  'subCategory?': type({}).describe(
    'An object providing more specific categorization of the error.',
  ),
}).describe('Ye olde error')

export type StandardError = typeof StandardErrorSchema.infer

export const PublicStatusSchema = type({
  'businessUnitId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the business unit associated with the subscription.'),
  channel: type("'EMAIL'").describe(
    "The type of communication channel, with 'EMAIL' as the only supported option.",
  ),
  'legalBasis?': type(
    "'CONSENT_WITH_NOTICE' | 'LEGITIMATE_INTEREST_CLIENT' | 'LEGITIMATE_INTEREST_OTHER' | 'LEGITIMATE_INTEREST_PQL' | 'NON_GDPR' | 'PERFORMANCE_OF_CONTRACT' | 'PROCESS_AND_STORE'",
  ).describe(
    "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
  ),
  'legalBasisExplanation?': type('string').describe(
    'An explanation for the legal basis used for communication.',
  ),
  'setStatusSuccessReason?': type(
    "'NO_STATUS_CHANGE' | 'REQUESTED_CHANGE_OCCURRED' | 'RESUBSCRIBE_OCCURRED' | 'UNSUBSCRIBE_FROM_ALL_OCCURRED'",
  ).describe(
    "The reason for the successful change in subscription status, such as 'RESUBSCRIBE_OCCURRED' or 'NO_STATUS_CHANGE'.",
  ),
  source: type('string').describe(
    'The origin or method through which the subscription status was set.',
  ),
  status: type("'NOT_SPECIFIED' | 'SUBSCRIBED' | 'UNSUBSCRIBED'").describe(
    "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
  ),
  subscriberIdString: type('string').describe("The contact's email address."),
  subscriptionId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the subscription.'),
  'subscriptionName?': type('string').describe('The name of the subscription.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the subscription status was last updated.'),
})

export type PublicStatus = typeof PublicStatusSchema.infer

export const ActionResponseWithResultsPublicStatusSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the operation was completed.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe('A list of errors that occurred during the operation.'),
  'links?': type({ '[string]': 'string' }).describe(
    'Contains URLs related to the response, such as documentation or resources.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors that occurred during the operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the request was made.'),
  results: type(PublicStatusSchema).array().describe('An array of results from the operation.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the operation started.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'Indicates the current status of the operation, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
  ),
})

export type ActionResponseWithResultsPublicStatus =
  typeof ActionResponseWithResultsPublicStatusSchema.infer

export const PublicWideStatusSchema = type({
  'businessUnitId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the business unit associated with the status.'),
  channel: type("'EMAIL'").describe(
    "The type of communication channel, with 'EMAIL' as the only supported option.",
  ),
  status: type("'NOT_SPECIFIED' | 'SUBSCRIBED' | 'UNSUBSCRIBED'").describe(
    "The subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
  ),
  subscriberIdString: type('string').describe('The email address of the contact.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the status was recorded.'),
  wideStatusType: type("'BUSINESS_UNIT_WIDE' | 'PORTAL_WIDE'").describe(
    "The type of wide status, which can be 'PORTAL_WIDE' or 'BUSINESS_UNIT_WIDE'.",
  ),
})

export type PublicWideStatus = typeof PublicWideStatusSchema.infer

export const ActionResponseWithResultsPublicWideStatusSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the operation was completed.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe('An array of error objects detailing any issues encountered during the operation.'),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing related links, where each key is a link name and each value is a URL.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the request was made.'),
  results: type(PublicWideStatusSchema)
    .array()
    .describe('An array containing the results of the operation.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the operation started.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
  ),
})

export type ActionResponseWithResultsPublicWideStatus =
  typeof ActionResponseWithResultsPublicWideStatusSchema.infer

export const PublicSubscriptionTranslationSchema = type({
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp indicating when the subscription translation was created.'),
  description: type('string').describe('A text description of the subscription translation.'),
  languageCode: type('string').describe(
    'The code representing the language of the subscription translation.',
  ),
  name: type('string').describe('The name of the subscription translation.'),
  subscriptionId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the subscription associated with the translation.'),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp indicating when the subscription translation was last updated.'),
})

export type PublicSubscriptionTranslation = typeof PublicSubscriptionTranslationSchema.infer

export const SubscriptionDefinitionSchema = type({
  'businessUnitId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the business unit associated with the subscription.'),
  'communicationMethod?': type('string').describe(
    'The method of communication for the subscription.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the subscription was created.'),
  description: type('string').describe('A description of the subscription.'),
  id: type('string').describe('The unique identifier for the subscription.'),
  isActive: type('boolean').describe('Indicates whether the subscription is active.'),
  isDefault: type('boolean').describe('Indicates whether the subscription is the default option.'),
  isInternal: type('boolean').describe('Indicates whether the subscription is internal.'),
  name: type('string').describe('The name of the subscription.'),
  'purpose?': type('string').describe('The purpose of the subscription.'),
  'subscriptionTranslations?': type(PublicSubscriptionTranslationSchema)
    .array()
    .describe('A list of translations associated with the subscription.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the subscription was last updated.'),
})

export type SubscriptionDefinition = typeof SubscriptionDefinitionSchema.infer

export const ActionResponseWithResultsSubscriptionDefinitionSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the operation was completed.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe('An array of errors that occurred during the operation.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A collection of related links associated with the operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the operation was requested.'),
  results: type(SubscriptionDefinitionSchema)
    .array()
    .describe('An array containing the results of the operation.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the operation started.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
  ),
})

export type ActionResponseWithResultsSubscriptionDefinition =
  typeof ActionResponseWithResultsSubscriptionDefinitionSchema.infer

export const PublicStatusRequestSchema = type({
  channel: type("'EMAIL'").describe(
    'The type of communication channel. Currently, only `EMAIL` is supported.',
  ),
  'legalBasis?': type(
    "'CONSENT_WITH_NOTICE' | 'LEGITIMATE_INTEREST_CLIENT' | 'LEGITIMATE_INTEREST_OTHER' | 'LEGITIMATE_INTEREST_PQL' | 'NON_GDPR' | 'PERFORMANCE_OF_CONTRACT' | 'PROCESS_AND_STORE'",
  ).describe('The legal basis for communication.'),
  'legalBasisExplanation?': type('string').describe('The explanation for the legal basis.'),
  statusState: type("'NOT_SPECIFIED' | 'SUBSCRIBED' | 'UNSUBSCRIBED'").describe(
    "The status of the contact's subscription.",
  ),
  subscriberIdString: type('string').describe("The contact's email address."),
  subscriptionId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the subscription to update.'),
})

export type PublicStatusRequest = typeof PublicStatusRequestSchema.infer

export const BatchInputPublicStatusRequestSchema = type({
  inputs: type(PublicStatusRequestSchema)
    .array()
    .describe(
      'An array of PublicStatusRequest objects, each representing a subscription status update request. This property is required.',
    ),
})

export type BatchInputPublicStatusRequest = typeof BatchInputPublicStatusRequestSchema.infer

export const BatchInputStringSchema = type({
  inputs: type('string[]').describe(
    'A list of strings representing the inputs for batch operations.',
  ),
})

export type BatchInputString = typeof BatchInputStringSchema.infer

export const PublicBulkOptOutFromAllResponseSchema = type({
  'statuses?': type(PublicStatusSchema)
    .array()
    .describe('An array of subscription status objects for the contact.'),
  subscriberIdString: type('string').describe('The email address of the contact.'),
})

export type PublicBulkOptOutFromAllResponse = typeof PublicBulkOptOutFromAllResponseSchema.infer

export const BatchResponsePublicBulkOptOutFromAllResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the bulk opt-out operation was completed.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of error objects detailing any issues encountered during the bulk opt-out operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A collection of URLs linking to related resources or documentation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of errors encountered during the bulk opt-out operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the bulk opt-out request was made.'),
  results: type(PublicBulkOptOutFromAllResponseSchema)
    .array()
    .describe(
      'An array containing the results of the bulk opt-out from all communications operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the bulk opt-out operation began.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the bulk opt-out operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
  ),
})

export type BatchResponsePublicBulkOptOutFromAllResponse =
  typeof BatchResponsePublicBulkOptOutFromAllResponseSchema.infer

export const BatchResponsePublicStatusSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe('An array of error objects detailing any issues encountered.'),
  'links?': type({ '[string]': 'string' }).describe(
    'URLs linking to related resources or documentation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the request was made.'),
  results: type(PublicStatusSchema)
    .array()
    .describe('An array containing the results of the batch operation.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the batch operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
  ),
})

export type BatchResponsePublicStatus = typeof BatchResponsePublicStatusSchema.infer

export const PublicStatusBulkResponseSchema = type({
  statuses: type(PublicStatusSchema)
    .array()
    .describe('An array of subscription status objects for the contact.'),
  subscriberIdString: type('string').describe('The email address of the contact.'),
})

export type PublicStatusBulkResponse = typeof PublicStatusBulkResponseSchema.infer

export const BatchResponsePublicStatusBulkResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch process was completed.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A collection of related links associated with the batch response.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch request was made.'),
  results: type(PublicStatusBulkResponseSchema)
    .array()
    .describe(
      'The array of results from the batch process, each containing subscription status information.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch process began.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the batch process, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
  ),
})

export type BatchResponsePublicStatusBulkResponse =
  typeof BatchResponsePublicStatusBulkResponseSchema.infer

export const BatchResponsePublicStatusBulkResponseWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the operation was completed.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe('An array of error objects detailing any issues encountered during the operation.'),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing related links, where each key is a link name and each value is a URL.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the request was made.'),
  results: type(PublicStatusBulkResponseSchema)
    .array()
    .describe('An array containing the results of the operation.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the operation started.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
  ),
})

export type BatchResponsePublicStatusBulkResponseWithErrors =
  typeof BatchResponsePublicStatusBulkResponseWithErrorsSchema.infer

export const PublicWideStatusBulkResponseSchema = type({
  subscriberIdString: type('string').describe("The contact's email address."),
  wideStatuses: type(PublicWideStatusSchema)
    .array()
    .describe('An array containing the wide status results for the operation.'),
})

export type PublicWideStatusBulkResponse = typeof PublicWideStatusBulkResponseSchema.infer

export const BatchResponsePublicWideStatusBulkResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch process was completed.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A collection of related links associated with the batch response.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch request was made.'),
  results: type(PublicWideStatusBulkResponseSchema)
    .array()
    .describe(
      'The array of results from the batch process, each containing subscription status information.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch process began.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the batch process, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
  ),
})

export type BatchResponsePublicWideStatusBulkResponse =
  typeof BatchResponsePublicWideStatusBulkResponseSchema.infer

export const BatchResponsePublicWideStatusBulkResponseWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the operation was completed.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe('An array of error objects detailing any issues encountered during the operation.'),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing related links, where each key is a link name and each value is a URL.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the operation was requested.'),
  results: type(PublicWideStatusBulkResponseSchema)
    .array()
    .describe('An array containing the results of the operation.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the operation started.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
  ),
})

export type BatchResponsePublicWideStatusBulkResponseWithErrors =
  typeof BatchResponsePublicWideStatusBulkResponseWithErrorsSchema.infer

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

export type Error = typeof ErrorSchema.infer

export const PartialPublicStatusRequestSchema = type({
  channel: type("'EMAIL'").describe(
    "The type of communication channel, with 'EMAIL' as the only supported option.",
  ),
  'legalBasis?': type(
    "'CONSENT_WITH_NOTICE' | 'LEGITIMATE_INTEREST_CLIENT' | 'LEGITIMATE_INTEREST_OTHER' | 'LEGITIMATE_INTEREST_PQL' | 'NON_GDPR' | 'PERFORMANCE_OF_CONTRACT' | 'PROCESS_AND_STORE'",
  ).describe(
    "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
  ),
  'legalBasisExplanation?': type('string').describe(
    'An explanation for the legal basis used for communication.',
  ),
  statusState: type("'NOT_SPECIFIED' | 'SUBSCRIBED' | 'UNSUBSCRIBED'").describe(
    "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
  ),
  subscriptionId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the subscription to be updated.'),
})

export type PartialPublicStatusRequest = typeof PartialPublicStatusRequestSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'communication_preferences.read': '',
        'communication_preferences.read_write': '',
        'communication_preferences.statuses.batch.read': '',
        'communication_preferences.statuses.batch.write': '',
        'communication_preferences.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'communication_preferences.read': { portal: ['public', 'private'], developer: false },
    'communication_preferences.read_write': { portal: ['public', 'private'], developer: false },
    'communication_preferences.statuses.batch.read': {
      portal: ['public', 'private'],
      developer: false,
    },
    'communication_preferences.statuses.batch.write': {
      portal: ['public', 'private'],
      developer: false,
    },
    'communication_preferences.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCommunicationPreferences202609DefinitionsHandler = defineHandler({
  query: {
    '~standard': type({
      'businessUnitId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'includeTranslations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ActionResponseWithResultsSubscriptionDefinitionSchema['~standard'] },
})

export const postCommunicationPreferences202609StatusesBatchReadHandler = defineHandler({
  query: {
    '~standard': type({
      channel: "'EMAIL'",
      'businessUnitId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': BatchInputStringSchema['~standard'] },
  response: {
    '~standard': type(BatchResponsePublicStatusBulkResponseSchema).or(
      BatchResponsePublicStatusBulkResponseWithErrorsSchema,
    )['~standard'],
  },
})

export const postCommunicationPreferences202609StatusesBatchUnsubscribeAllHandler = defineHandler({
  query: {
    '~standard': type({
      channel: "'EMAIL'",
      'businessUnitId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': BatchInputStringSchema['~standard'] },
  response: { '~standard': BatchResponsePublicBulkOptOutFromAllResponseSchema['~standard'] },
})

export const postCommunicationPreferences202609StatusesBatchUnsubscribeAllReadHandler =
  defineHandler({
    query: {
      '~standard': type({
        channel: "'EMAIL'",
        'businessUnitId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    json: { '~standard': BatchInputStringSchema['~standard'] },
    response: {
      '~standard': type(BatchResponsePublicWideStatusBulkResponseSchema).or(
        BatchResponsePublicWideStatusBulkResponseWithErrorsSchema,
      )['~standard'],
    },
  })

export const postCommunicationPreferences202609StatusesBatchWriteHandler = defineHandler({
  json: { '~standard': BatchInputPublicStatusRequestSchema['~standard'] },
  response: { '~standard': BatchResponsePublicStatusSchema['~standard'] },
})

export const getCommunicationPreferences202609StatusesSubscriberIdStringHandler = defineHandler({
  param: { '~standard': type({ subscriberIdString: 'string' })['~standard'] },
  query: {
    '~standard': type({
      channel: "'EMAIL'",
      'businessUnitId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ActionResponseWithResultsPublicStatusSchema['~standard'] },
})

export const postCommunicationPreferences202609StatusesSubscriberIdStringHandler = defineHandler({
  param: { '~standard': type({ subscriberIdString: 'string' })['~standard'] },
  json: { '~standard': PartialPublicStatusRequestSchema['~standard'] },
  response: { '~standard': ActionResponseWithResultsPublicStatusSchema['~standard'] },
})

export const getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllHandler =
  defineHandler({
    param: { '~standard': type({ subscriberIdString: 'string' })['~standard'] },
    query: {
      '~standard': type({
        channel: "'EMAIL'",
        'businessUnitId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': ActionResponseWithResultsPublicWideStatusSchema['~standard'] },
  })

export const postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllHandler =
  defineHandler({
    param: { '~standard': type({ subscriberIdString: 'string' })['~standard'] },
    query: {
      '~standard': type({
        channel: "'EMAIL'",
        'businessUnitId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': ActionResponseWithResultsPublicStatusSchema['~standard'] },
  })
