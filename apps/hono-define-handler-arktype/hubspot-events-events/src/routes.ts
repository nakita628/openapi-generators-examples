import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NextPageSchema = type({
  after: type('string').describe(
    'The cursor token to pass as the after query parameter to retrieve the next page of results.',
  ),
  'link?': type('string').describe(
    'The full URL of the next page of results, with the after cursor token included as a query parameter.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe(
    'The cursor token to pass as the before query parameter to retrieve the previous page of results.',
  ),
  'link?': type('string').describe(
    'The full URL of the previous page of results, with the before cursor token included as a query parameter.',
  ),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPage = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema }).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type Paging = typeof PagingSchema.infer

export const ExternalUnifiedEventSchema = type({
  eventType: type('string').describe(
    'The format of the `eventType` string is `ae{appId}_{eventTypeLabel}`, `pe{portalId}_{eventTypeLabel}`, or just `e_{eventTypeLabel}` for HubSpot events.',
  ),
  id: type('string').describe('A unique identifier for the event.'),
  objectId: type('string').describe('The objectId of the object which did the event.'),
  objectType: type('string').describe('The objectType for the object which did the event.'),
  occurredAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('An ISO 8601 timestamp when the event occurred.'),
  properties: type({ '[string]': 'string' }).describe(
    'A key-value map of event-specific properties. The available properties depend on the event type definition.',
  ),
})

export type ExternalUnifiedEvent = typeof ExternalUnifiedEventSchema.infer

export const CollectionResponseExternalUnifiedEventSchema = type({
  'paging?': PagingSchema,
  results: type(ExternalUnifiedEventSchema)
    .array()
    .describe(
      'An array of ExternalUnifiedEvent objects, each representing an individual event with its associated details.',
    ),
})

export type CollectionResponseExternalUnifiedEvent =
  typeof CollectionResponseExternalUnifiedEventSchema.infer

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

export const VisibleExternalEventTypeNamesSchema = type({
  eventTypes: type('string[]').describe('List of event type names.'),
})

export type VisibleExternalEventTypeNames = typeof VisibleExternalEventTypeNamesSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { oauth: '' },
    },
  },
  'x-hubspot-app-availability': {
    oauth: { portal: ['public', 'private'], user: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getEventsEventOccurrences202609Handler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'eventType?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'objectId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'objectProperty.{propname}?': type({}),
      'objectType?': 'string',
      'occurredAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'occurredBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'property.{propname}?': type({}),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponseExternalUnifiedEventSchema['~standard'] },
})

export const getEventsEventOccurrences202609EventTypesHandler = defineHandler({
  response: { '~standard': VisibleExternalEventTypeNamesSchema['~standard'] },
})
