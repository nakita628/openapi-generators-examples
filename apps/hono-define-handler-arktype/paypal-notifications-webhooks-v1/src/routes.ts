import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EventVersionSchema = type('string')
  .and(/^([0-9]+.[0-9]+)$/)
  .describe('The event version in the webhook notification.')

export type EventVersion = typeof EventVersionSchema.infer

export const ResourceVersionSchema = type('string')
  .and(/^([0-9]+.[0-9]+)$/)
  .describe('The resource version in the webhook notification.')

export type ResourceVersion = typeof ResourceVersionSchema.infer

export const ResourceSchema = type('unknown').describe(
  'The resource that triggered the webhook event notification.',
)

export type Resource = typeof ResourceSchema.infer

export const LinkDescriptionSchema = type({
  href: type('string').describe(
    'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  ),
  rel: type('string').describe(
    'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  ),
  'method?': type(
    "'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'PATCH'",
  ).describe('The HTTP method required to make the related call.'),
}).describe(
  'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
)

export type LinkDescription = typeof LinkDescriptionSchema.infer

export const LinkDescriptionListSchema = type(LinkDescriptionSchema)
  .array()
  .describe(
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  )

export type LinkDescriptionList = typeof LinkDescriptionListSchema.infer

export const EventSchema = type({
  'id?': type('string').describe('The ID of the webhook event notification.'),
  'create_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the webhook event notification was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'resource_type?': type('string').describe(
    'The name of the resource related to the webhook notification event.',
  ),
  'event_version?': EventVersionSchema,
  'event_type?': type('string').describe(
    'The event that triggered the webhook event notification.',
  ),
  'summary?': type('string').describe('A summary description for the event notification.'),
  'resource_version?': ResourceVersionSchema,
  'resource?': ResourceSchema,
  'links?': LinkDescriptionListSchema,
}).describe('A webhook event notification.')

export type Event = typeof EventSchema.infer

export const EventList2Schema = type(EventSchema).array().describe('An array of webhooks events.')

export type EventList2 = typeof EventList2Schema.infer

export const EventListSchema = type({
  'events?': EventList2Schema,
  'count?': type('number.integer').describe(
    'The number of items in each range of results. Note that the response might have fewer items than the requested `page_size` value.',
  ),
  'links?': LinkDescriptionListSchema,
}).describe('A list of webhooks events.')

export type EventList = typeof EventListSchema.infer

export const ResourceVersionsSchema = type('string').describe(
  'The ID for an event type. For example, `1.0` or `2.0`.',
)

export type ResourceVersions = typeof ResourceVersionsSchema.infer

export const ResourceVersionsListSchema = type(ResourceVersionsSchema)
  .array()
  .describe('Identifier for the event type example: 1.0/2.0 etc.')

export type ResourceVersionsList = typeof ResourceVersionsListSchema.infer

export const EventTypeSchema = type({
  name: type('string').describe(
    'The unique event name.<blockquote><strong>Note:</strong> To subscribe to all events, including events as they are added, specify an `*` as the value to represent a wildcard.</blockquote>',
  ),
  'description?': type('string').describe('A human-readable description of the event.'),
  'status?': type('string').describe('The status of a webhook event.'),
  'resource_versions?': ResourceVersionsListSchema,
}).describe('An event type.')

export type EventType = typeof EventTypeSchema.infer

export const EventTypeList2Schema = type(EventTypeSchema)
  .array()
  .describe('An array of webhook events.')

export type EventTypeList2 = typeof EventTypeList2Schema.infer

export const EventTypeListSchema = type({ 'event_types?': EventTypeList2Schema }).describe(
  'A list of webhook events.',
)

export type EventTypeList = typeof EventTypeListSchema.infer

export const DefinitionsEventTypeListSchema = type(type(EventTypeSchema).array())
  .and(type('unknown[] <= 500'))
  .describe(
    'An array of events to which to subscribe your webhook. To subscribe to all events, including events as they are added, specify the asterisk wild card. To replace the `event_types` array, specify the asterisk wild card. To list all supported events, <a href="#event-type_list">list available events</a>.',
  )

export type DefinitionsEventTypeList = typeof DefinitionsEventTypeListSchema.infer

export const DefinitionsLinkDescriptionListSchema = type(LinkDescriptionSchema)
  .array()
  .describe(
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links/).',
  )

export type DefinitionsLinkDescriptionList = typeof DefinitionsLinkDescriptionListSchema.infer

export const WebhookSchema = type({
  'id?': type('string').describe('The ID of the webhook.'),
  url: type('string.url')
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      'The URL that is configured to listen on `localhost` for incoming `POST` notification messages that contain event information.',
    ),
  event_types: DefinitionsEventTypeListSchema,
  'links?': DefinitionsLinkDescriptionListSchema,
}).describe('One or more webhook objects.')

export type Webhook = typeof WebhookSchema.infer

export const WebhookList2Schema = type(WebhookSchema).array().describe('An array of webhooks.')

export type WebhookList2 = typeof WebhookList2Schema.infer

export const WebhookListSchema = type({ 'webhooks?': WebhookList2Schema }).describe(
  'A list of webhooks.',
)

export type WebhookList = typeof WebhookListSchema.infer

export const WebhooksLookupSchema = type({
  'id?': type('string').describe('The ID of the webhook lookup.'),
  'client_id?': type('string')
    .and(/^(?!\d+$)\w+\S+/)
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The application client ID.'),
  'links?': DefinitionsLinkDescriptionListSchema,
}).describe('The webhook lookup details.')

export type WebhooksLookup = typeof WebhooksLookupSchema.infer

export const WebhooksLookupListSchema = type(WebhooksLookupSchema)
  .array()
  .describe('An array of webhook lookups.')

export type WebhooksLookupList = typeof WebhooksLookupListSchema.infer

export const WebhookLookupListSchema = type({
  'webhooks_lookups?': WebhooksLookupListSchema,
}).describe('A list of webhook lookups.')

export type WebhookLookupList = typeof WebhookLookupListSchema.infer

export const ErrorSchema = type('unknown')

export type Error = typeof ErrorSchema.infer

export const ErrorDetails2Schema = type({
  'field?': type('string').describe(
    "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
  ),
  'value?': type('string').describe('The value of the field that caused the error.'),
  'location?': type('string').describe(
    'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  ),
  issue: type('string').describe('The unique, fine-grained application-level error code.'),
  'description?': type('string').describe(
    'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
  ),
}).describe('The error details. Required for client-side `4XX` errors.')

export type ErrorDetails2 = typeof ErrorDetails2Schema.infer

export const ErrorDetailsListSchema = type(ErrorDetails2Schema)
  .array()
  .describe('An array of additional details about the error.')

export type ErrorDetailsList = typeof ErrorDetailsListSchema.infer

export const Error2Schema = type({
  name: type('string').describe('The human-readable, unique name of the error.'),
  message: type('string').describe('The message that describes the error.'),
  debug_id: type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'information_link?': type('string').describe(
    'The information link, or URI, that shows detailed information about this error for the developer.',
  ),
  'details?': ErrorDetailsListSchema,
  'links?': LinkDescriptionListSchema,
}).describe('The error details.')

export type Error2 = typeof Error2Schema.infer

export const ErrorLocationSchema = type("'body' | 'path' | 'query'").describe(
  'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
)

export type ErrorLocation = typeof ErrorLocationSchema.infer

export const ErrorDetailsSchema = type({
  'field?': type('string').describe(
    "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
  ),
  'value?': type('string').describe('The value of the field that caused the error.'),
  'location?': ErrorLocationSchema,
  issue: type('string').describe('The unique, fine-grained application-level error code.'),
  'description?': type('string').describe(
    'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
  ),
}).describe('The error details. Required for client-side `4XX` errors.')

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const ErrorLinkDescriptionSchema = type({
  href: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    ),
  rel: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    ),
  'method?': type("'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'").describe(
    'The HTTP method required to make the related call.',
  ),
}).describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')

export type ErrorLinkDescription = typeof ErrorLinkDescriptionSchema.infer

export const Error400Schema = type({
  'name?': "'INVALID_REQUEST'",
  'message?': "'Request is not well-formed, syntactically incorrect, or violates schema.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe('Request is not well-formed, syntactically incorrect, or violates schema.')

export type Error400 = typeof Error400Schema.infer

export const Error401Schema = type({
  'name?': "'AUTHENTICATION_FAILURE'",
  'message?':
    "'Authentication failed due to missing authorization header, or invalid authentication credentials.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
)

export type Error401 = typeof Error401Schema.infer

export const Error403Schema = type({
  'name?': "'NOT_AUTHORIZED'",
  'message?': "'Authorization failed due to insufficient permissions.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The client is not authorized to access this resource, although it may have valid credentials. ',
)

export type Error403 = typeof Error403Schema.infer

export const Error404Schema = type({
  'name?': "'RESOURCE_NOT_FOUND'",
  'message?': "'The specified resource does not exist.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
)

export type Error404 = typeof Error404Schema.infer

export const Error409Schema = type({
  'name?': "'RESOURCE_CONFLICT'",
  'message?': "'The server has detected a conflict while processing this request.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe('The server has detected a conflict while processing this request.')

export type Error409 = typeof Error409Schema.infer

export const Error415Schema = type({
  'name?': "'UNSUPPORTED_MEDIA_TYPE'",
  'message?': type.enumerated("The server does not support the request payload's media type."),
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe("The server does not support the request payload's media type.")

export type Error415 = typeof Error415Schema.infer

export const Error422Schema = type({
  'name?': "'UNPROCESSABLE_ENTITY'",
  'message?':
    "'The requested action could not be performed, semantically incorrect, or failed business validation.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
)

export type Error422 = typeof Error422Schema.infer

export const Error500Schema = type({
  'name?': "'INTERNAL_SERVER_ERROR'",
  'message?': "'An internal server error occurred.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
)

export type Error500 = typeof Error500Schema.infer

export const Error503Schema = type({
  'name?': "'SERVICE_UNAVAILABLE'",
  'message?': "'Service Unavailable.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
)

export type Error503 = typeof Error503Schema.infer

export const ErrorTypeSchema = type({
  'id?': type('string').describe('The ID for the webhook error type.'),
  name: type('string').describe('The unique error type name.'),
  'description?': type('string').describe('A human-readable description of the error type.'),
}).describe('The type of webhook error that occurred.')

export type ErrorType = typeof ErrorTypeSchema.infer

export const WebhookIdsSchema = type('string').describe(
  'The ID of the webhook event notification to resend.',
)

export type WebhookIds = typeof WebhookIdsSchema.infer

export const WebhookIdsListSchema = type(type(WebhookIdsSchema).array())
  .and(type('unknown[] <= 500'))
  .describe('An array of webhook account IDs.')

export type WebhookIdsList = typeof WebhookIdsListSchema.infer

export const EventResendSchema = type({ 'webhook_ids?': WebhookIdsListSchema }).describe(
  'Resends a webhook event notification, by ID.',
)

export type EventResend = typeof EventResendSchema.infer

export const PatchSchema = type({
  op: type("'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'").describe('The operation.'),
  'path?': type('string').describe(
    'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
  ),
  'value?': type('string | null').describe(
    'The value to apply. The <code>remove</code> operation does not require a value.',
  ),
  'from?': type('string').describe(
    'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
  ),
}).describe('The JSON patch object to apply partial updates to resources.')

export type Patch = typeof PatchSchema.infer

export const PatchRequestSchema = type(PatchSchema)
  .array()
  .describe('An array of JSON patch objects to apply partial updates to resources.')

export type PatchRequest = typeof PatchRequestSchema.infer

export const SimulateEventSchema = type({
  'webhook_id?': type('string')
    .and(/^[a-zA-Z0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The ID of the webhook. If omitted, the URL is required.'),
  'url?': type('string.url')
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('The URL for the webhook endpoint. If omitted, the webhook ID is required.'),
  event_type: type('string')
    .and(/^[a-zA-Z0-9.]+$/)
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The event name. Specify one of the subscribed events. For each request, provide only one event.',
    ),
  'resource_version?': type('string').describe('The identifier for event type ex: 1.0/2.0 etc.'),
}).describe('Simulates a mock webhook event.')

export type SimulateEvent = typeof SimulateEventSchema.infer

export const SwaggerLinkDescriptionSchema = LinkDescriptionSchema

export type SwaggerLinkDescription = typeof SwaggerLinkDescriptionSchema.infer

export const VerifyWebhookSignatureSchema = type({
  auth_algo: type('string')
    .and(/^[a-zA-Z0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The algorithm that PayPal uses to generate the signature and that you can use to verify the signature. Extract this value from the `PAYPAL-AUTH-ALGO` response header, which is received with the webhook notification.',
    ),
  cert_url: type('string.url')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'The X.509 public key certificate. Download the certificate from this URL and use it to verify the signature. Extract this value from the `PAYPAL-CERT-URL` response header, which is received with the webhook notification.',
    ),
  transmission_id: type('string')
    .and(/^(?!\d+$)\w+\S+/)
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The ID of the HTTP transmission. Contained in the `PAYPAL-TRANSMISSION-ID` header of the notification message.',
    ),
  transmission_sig: type('string')
    .and(/^(?!\d+$)\w+\S+/)
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'The PayPal-generated asymmetric signature. Appears in the `PAYPAL-TRANSMISSION-SIG` header of the notification message.',
    ),
  transmission_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The date and time of the HTTP transmission, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Appears in the `PAYPAL-TRANSMISSION-TIME` header of the notification message.',
    ),
  webhook_id: type('string')
    .and(/^[a-zA-Z0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The ID of the webhook as configured in your Developer Portal account.'),
  webhook_event: EventSchema,
}).describe('A verify webhook signature request.')

export type VerifyWebhookSignature = typeof VerifyWebhookSignatureSchema.infer

export const VerifyWebhookSignatureResponseSchema = type({
  verification_status: type("'SUCCESS' | 'FAILURE'").describe(
    'The status of the signature verification.',
  ),
}).describe('The verify webhook signature response.')

export type VerifyWebhookSignatureResponse = typeof VerifyWebhookSignatureResponseSchema.infer

export const AnchorTypeParamsSchema = type("'APPLICATION' | 'ACCOUNT'")
export const WebhookIdParamsSchema = type('string')
export const WebhookLookupIdParamsSchema = type('string')
export const PageSizeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const StartTimeParamsSchema = type('string')
export const EndTimeParamsSchema = type('string')
export const TransactionIdParamsSchema = type('string')
export const EventTypeParamsSchema = type('string')
export const EventIdParamsSchema = type('string')
  .and(/^[a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/applications/webhooks': 'Access/update Webhooks.',
        'https://uri.paypal.com/services/applications/verify-webhook-signature':
          'Verify Webhook Signature',
      },
    },
  },
}

export const getV1NotificationsWebhooksHandler = defineHandler({
  query: { '~standard': type({ 'anchor_type?': "'APPLICATION' | 'ACCOUNT'" })['~standard'] },
  response: { '~standard': WebhookListSchema['~standard'] },
})

export const postV1NotificationsWebhooksHandler = defineHandler({
  json: { '~standard': WebhookSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getV1NotificationsWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteV1NotificationsWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
})

export const patchV1NotificationsWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
  json: { '~standard': PatchRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getV1NotificationsWebhooksWebhookIdEventTypesHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
  response: { '~standard': EventTypeListSchema['~standard'] },
})

export const getV1NotificationsWebhooksLookupHandler = defineHandler({
  response: { '~standard': WebhookLookupListSchema['~standard'] },
})

export const postV1NotificationsWebhooksLookupHandler = defineHandler({
  response: { '~standard': WebhooksLookupSchema['~standard'] },
})

export const getV1NotificationsWebhooksLookupWebhookLookupIdHandler = defineHandler({
  param: { '~standard': type({ webhook_lookup_id: 'string' })['~standard'] },
  response: { '~standard': WebhooksLookupSchema['~standard'] },
})

export const deleteV1NotificationsWebhooksLookupWebhookLookupIdHandler = defineHandler({
  param: { '~standard': type({ webhook_lookup_id: 'string' })['~standard'] },
})

export const postV1NotificationsVerifyWebhookSignatureHandler = defineHandler({
  json: { '~standard': VerifyWebhookSignatureSchema['~standard'] },
  response: { '~standard': VerifyWebhookSignatureResponseSchema['~standard'] },
})

export const getV1NotificationsWebhooksEventTypesHandler = defineHandler({
  response: { '~standard': EventTypeListSchema['~standard'] },
})

export const getV1NotificationsWebhooksEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start_time?': 'string',
      'end_time?': 'string',
      'transaction_id?': 'string',
      'event_type?': 'string',
    })['~standard'],
  },
  response: { '~standard': EventListSchema['~standard'] },
})

export const getV1NotificationsWebhooksEventsEventIdHandler = defineHandler({
  param: {
    '~standard': type({
      event_id: type('string')
        .and(/^[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  response: { '~standard': EventSchema['~standard'] },
})

export const postV1NotificationsWebhooksEventsEventIdResendHandler = defineHandler({
  param: {
    '~standard': type({
      event_id: type('string')
        .and(/^[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  json: { '~standard': EventResendSchema['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const postV1NotificationsSimulateEventHandler = defineHandler({
  json: { '~standard': SimulateEventSchema['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})
