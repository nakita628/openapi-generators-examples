import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BehavioralEventHttpCompletionRequestSchema = type({
  'email?': type('string').describe(
    "The visitor's email address. Used for associating the event data with a CRM record.",
  ),
  eventName: type('string').describe(
    "The event's fully qualified name. This value (formatted as `pe{HubID}_{name}`) can be retrieved through the [event definitions API](https://developers.hubspot.com/docs/reference/api/analytics-and-events/custom-events/custom-event-definitions#get-%2Fevents%2Fv3%2Fevent-definitions) or in [HubSpot's UI](https://knowledge.hubspot.com/reports/create-custom-behavioral-events-with-the-code-wizard#find-internal-name).",
  ),
  'objectId?': type('string').describe(
    'The ID of the record for which the event occurred (e.g., contact ID or visitor ID).',
  ),
  'occurredAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The time when this event occurred. If this isn't set, the current time will be used.",
  ),
  properties: type({ '[string]': 'string' }).describe(
    "The event properties to update. Takes the format of key-value pairs (property internal name and property value). Learn more about [HubSpot's default event properties](https://developers.hubspot.com/docs/guides/api/analytics-and-events/custom-events/custom-event-definitions#hubspot-s-default-event-properties).",
  ),
  'utk?': type('string').describe(
    "The visitor's usertoken. Used for associating the event data with a CRM record.",
  ),
  'uuid?': type('string').describe(
    'A unique identifier for the event occurrence. Must be unique within the event type. If not provided, HubSpot will generate a random UUID. When multiple events have the same ID within a year, the first will be accepted and all others will be rejected. Can be useful for matching data between HubSpot and other external systems.',
  ),
})

export type BehavioralEventHttpCompletionRequest =
  typeof BehavioralEventHttpCompletionRequestSchema.infer

export const BatchedBehavioralEventHttpCompletionRequestSchema = type({
  inputs: type(BehavioralEventHttpCompletionRequestSchema)
    .array()
    .describe(
      'An array of BehavioralEventHttpCompletionRequest objects, each representing a single behavioral event to be completed. This property is required.',
    ),
})

export type BatchedBehavioralEventHttpCompletionRequest =
  typeof BatchedBehavioralEventHttpCompletionRequestSchema.infer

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

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'analytics.behavioral_events.send': '',
        'behavioral_events.event_definitions.read_write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'analytics.behavioral_events.send': { portal: ['public', 'private'], developer: false },
    'behavioral_events.event_definitions.read_write': {
      portal: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postEvents202609SendHandler = defineHandler({
  json: { '~standard': BehavioralEventHttpCompletionRequestSchema['~standard'] },
})

export const postEvents202609SendBatchHandler = defineHandler({
  json: { '~standard': BatchedBehavioralEventHttpCompletionRequestSchema['~standard'] },
})
