import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PublicObjectIdSchema = type({
  id: type('string').describe('The unique identifier for the public object.'),
})
  .describe('Contains the Id of a Public Object')
  .configure({ ref: 'PublicObjectId' })

export type PublicObjectId = typeof PublicObjectIdSchema.infer

export const BatchInputPublicObjectIdSchema = type({
  inputs: type(PublicObjectIdSchema).array().describe('An array of deal split inputs'),
}).configure({ ref: 'BatchInputPublicObjectId' })

export type BatchInputPublicObjectId = typeof BatchInputPublicObjectIdSchema.infer

export const ValueWithTimestampSchema = type({
  'sourceId?': type('string').describe(
    'A string representing the unique identifier of the source.',
  ),
  'sourceLabel?': type('string').describe(
    'A string providing a human-readable label for the source.',
  ),
  sourceType: type('string').describe(
    'A string indicating the type of source from which the value originated.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A string in date-time format indicating when the value was recorded.'),
  'updatedByUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the ID of the user who last updated the value.',
  ),
  value: type('string').describe('A string representing the main value being tracked.'),
})
  .describe('Property model that includes timestamp.')
  .configure({ ref: 'ValueWithTimestamp' })

export type ValueWithTimestamp = typeof ValueWithTimestampSchema.infer

export const SimplePublicObjectSchema = type({
  archived: type('boolean').describe('A boolean indicating whether this object is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this object was archived, in ISO 8601 format.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this object was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for this object, represented as a string.'),
  'objectWriteTraceId?': type('string').describe(
    'A string identifier used for tracing write operations on this object.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'A map of property names to their values, where each value is a string.',
  ),
  'propertiesWithHistory?': type({ '[string]': type(ValueWithTimestampSchema).array() }).describe(
    'A map of property names to arrays of historical values, each containing a value and its associated timestamp.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this object was last updated, in ISO 8601 format.'),
  'url?': type('string').describe('A string representing the URL associated with this object.'),
})
  .describe('A simple public object.')
  .configure({ ref: 'SimplePublicObject' })

export type SimplePublicObject = typeof SimplePublicObjectSchema.infer

export const DealToDealSplitsSchema = type({
  id: type('string').describe(
    'The unique identifier for the deal associated with the deal splits.',
  ),
  splits: type(SimplePublicObjectSchema)
    .array()
    .describe(
      'An array of deal split objects, each representing a portion of the deal assigned to an owner.',
    ),
}).configure({ ref: 'DealToDealSplits' })

export type DealToDealSplits = typeof DealToDealSplitsSchema.infer

export const BatchResponseDealToDealSplitsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp indicating when the batch operation was completed, in date-time format.',
  ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs for additional resources or documentation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp indicating when the batch operation was requested, in date-time format.',
  ),
  results: type(DealToDealSplitsSchema)
    .array()
    .describe(
      'An array of deal-to-deal split objects representing the results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the batch operation started, in date-time format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
  ),
}).configure({ ref: 'BatchResponseDealToDealSplits' })

export type BatchResponseDealToDealSplits = typeof BatchResponseDealToDealSplitsSchema.infer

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
})
  .describe(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  )
  .configure({ ref: 'ErrorDetail' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const StandardErrorSchema = type({
  category: type('string').describe('The error category'),
  context: type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects that provide further information about the error.'),
  'id?': type('string').describe('The id of the error'),
  links: type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe('The error message'),
  status: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type({}).describe(
    'A specific category that contains more specific detail about the error',
  ),
})
  .describe('Ye olde error')
  .configure({ ref: 'StandardError' })

export type StandardError = typeof StandardErrorSchema.infer

export const BatchResponseDealToDealSplitsWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp indicating when the batch operation was completed, in date-time format.',
  ),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of error objects detailing the errors that occurred during the batch operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs for additional resources or documentation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp indicating when the batch operation was requested, in date-time format.',
  ),
  results: type(DealToDealSplitsSchema)
    .array()
    .describe(
      'An array of deal-to-deal split objects representing the results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the batch operation started, in date-time format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
  ),
}).configure({ ref: 'BatchResponseDealToDealSplitsWithErrors' })

export type BatchResponseDealToDealSplitsWithErrors =
  typeof BatchResponseDealToDealSplitsWithErrorsSchema.infer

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
})
  .describe(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  )
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const PublicDealSplitInputSchema = type({
  ownerId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier of the owner receiving the deal split.',
  ),
  percentage: type('number').describe(
    'The portion of the deal assigned to the owner, expressed as a percentage. The total percentage for all splits in a deal must sum up to 1.0 (100%) and can have up to 8 decimal places.',
  ),
}).configure({ ref: 'PublicDealSplitInput' })

export type PublicDealSplitInput = typeof PublicDealSplitInputSchema.infer

export const PublicDealSplitsCreateRequestSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the deal.'),
  splits: type(PublicDealSplitInputSchema)
    .array()
    .describe(
      'An array of deal split inputs, each containing an owner ID and a percentage of the deal split.',
    ),
}).configure({ ref: 'PublicDealSplitsCreateRequest' })

export type PublicDealSplitsCreateRequest = typeof PublicDealSplitsCreateRequestSchema.infer

export const PublicDealSplitsBatchCreateRequestSchema = type({
  inputs: type(PublicDealSplitsCreateRequestSchema)
    .array()
    .describe('An array of deal split inputs'),
}).configure({ ref: 'PublicDealSplitsBatchCreateRequest' })

export type PublicDealSplitsBatchCreateRequest =
  typeof PublicDealSplitsBatchCreateRequestSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'crm.objects.deal_splits.read': '', 'crm.objects.deal_splits.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.deal_splits.read': { portal: ['public', 'private'], developer: false },
    'crm.objects.deal_splits.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
