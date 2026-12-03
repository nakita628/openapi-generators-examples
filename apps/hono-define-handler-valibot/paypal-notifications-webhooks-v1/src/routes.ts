import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EventVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([0-9]+.[0-9]+)$/)),
  v.description('The event version in the webhook notification.'),
  v.metadata({ deprecated: true }),
)

export type EventVersion = v.InferOutput<typeof EventVersionSchema>

export const ResourceVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([0-9]+.[0-9]+)$/)),
  v.description('The resource version in the webhook notification.'),
)

export type ResourceVersion = v.InferOutput<typeof ResourceVersionSchema>

export const ResourceSchema = v.pipe(
  v.any(),
  v.description('The resource that triggered the webhook event notification.'),
  v.metadata({ readOnly: true }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const LinkDescriptionSchema = v.pipe(
  v.object({
    href: v.pipe(
      v.string(),
      v.description(
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      ),
    ),
    rel: v.pipe(
      v.string(),
      v.description(
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      ),
    ),
    method: v.optional(
      v.pipe(
        v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH']),
        v.description('The HTTP method required to make the related call.'),
      ),
    ),
  }),
  v.description(
    'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
  ),
)

export type LinkDescription = v.InferOutput<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = v.pipe(
  v.array(LinkDescriptionSchema),
  v.description(
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  ),
  v.metadata({ readOnly: true }),
)

export type LinkDescriptionList = v.InferOutput<typeof LinkDescriptionListSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the webhook event notification.'),
        v.metadata({ readOnly: true }),
      ),
      create_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the webhook event notification was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
        v.metadata({ readOnly: true }),
      ),
      resource_type: v.pipe(
        v.string(),
        v.description('The name of the resource related to the webhook notification event.'),
        v.metadata({ readOnly: true }),
      ),
      event_version: EventVersionSchema,
      event_type: v.pipe(
        v.string(),
        v.description('The event that triggered the webhook event notification.'),
        v.metadata({ readOnly: true }),
      ),
      summary: v.pipe(
        v.string(),
        v.description('A summary description for the event notification.'),
        v.metadata({ readOnly: true }),
      ),
      resource_version: ResourceVersionSchema,
      resource: ResourceSchema,
      links: LinkDescriptionListSchema,
    }),
  ),
  v.description('A webhook event notification.'),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventList2Schema = v.pipe(
  v.array(EventSchema),
  v.description('An array of webhooks events.'),
)

export type EventList2 = v.InferOutput<typeof EventList2Schema>

export const EventListSchema = v.pipe(
  v.partial(
    v.object({
      events: EventList2Schema,
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of items in each range of results. Note that the response might have fewer items than the requested `page_size` value.',
        ),
      ),
      links: LinkDescriptionListSchema,
    }),
  ),
  v.description('A list of webhooks events.'),
)

export type EventList = v.InferOutput<typeof EventListSchema>

export const ResourceVersionsSchema = v.pipe(
  v.string(),
  v.description('The ID for an event type. For example, `1.0` or `2.0`.'),
)

export type ResourceVersions = v.InferOutput<typeof ResourceVersionsSchema>

export const ResourceVersionsListSchema = v.pipe(
  v.array(ResourceVersionsSchema),
  v.description('Identifier for the event type example: 1.0/2.0 etc.'),
  v.metadata({ readOnly: true }),
)

export type ResourceVersionsList = v.InferOutput<typeof ResourceVersionsListSchema>

export const EventTypeSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The unique event name.<blockquote><strong>Note:</strong> To subscribe to all events, including events as they are added, specify an `*` as the value to represent a wildcard.</blockquote>',
      ),
      v.metadata({ readOnly: false }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A human-readable description of the event.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description('The status of a webhook event.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    resource_versions: v.optional(ResourceVersionsListSchema),
  }),
  v.description('An event type.'),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventTypeList2Schema = v.pipe(
  v.array(EventTypeSchema),
  v.description('An array of webhook events.'),
)

export type EventTypeList2 = v.InferOutput<typeof EventTypeList2Schema>

export const EventTypeListSchema = v.pipe(
  v.partial(v.object({ event_types: EventTypeList2Schema })),
  v.description('A list of webhook events.'),
)

export type EventTypeList = v.InferOutput<typeof EventTypeListSchema>

export const DefinitionsEventTypeListSchema = v.pipe(
  v.pipe(v.array(EventTypeSchema), v.maxLength(500)),
  v.description(
    'An array of events to which to subscribe your webhook. To subscribe to all events, including events as they are added, specify the asterisk wild card. To replace the `event_types` array, specify the asterisk wild card. To list all supported events, <a href="#event-type_list">list available events</a>.',
  ),
  v.metadata({ readOnly: false }),
)

export type DefinitionsEventTypeList = v.InferOutput<typeof DefinitionsEventTypeListSchema>

export const DefinitionsLinkDescriptionListSchema = v.pipe(
  v.array(LinkDescriptionSchema),
  v.description(
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links/).',
  ),
  v.metadata({ readOnly: true }),
)

export type DefinitionsLinkDescriptionList = v.InferOutput<
  typeof DefinitionsLinkDescriptionListSchema
>

export const WebhookSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(v.string(), v.description('The ID of the webhook.'), v.metadata({ readOnly: true })),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(2048)),
      v.description(
        'The URL that is configured to listen on `localhost` for incoming `POST` notification messages that contain event information.',
      ),
      v.metadata({ readOnly: false }),
    ),
    event_types: DefinitionsEventTypeListSchema,
    links: v.optional(DefinitionsLinkDescriptionListSchema),
  }),
  v.description('One or more webhook objects.'),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhookList2Schema = v.pipe(
  v.array(WebhookSchema),
  v.description('An array of webhooks.'),
)

export type WebhookList2 = v.InferOutput<typeof WebhookList2Schema>

export const WebhookListSchema = v.pipe(
  v.partial(v.object({ webhooks: WebhookList2Schema })),
  v.description('A list of webhooks.'),
)

export type WebhookList = v.InferOutput<typeof WebhookListSchema>

export const WebhooksLookupSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the webhook lookup.'),
        v.metadata({ readOnly: true }),
      ),
      client_id: v.pipe(
        v.pipe(v.string(), v.regex(/^(?!\d+$)\w+\S+/), v.maxCodePoints(128)),
        v.description('The application client ID.'),
        v.metadata({ readOnly: true }),
      ),
      links: DefinitionsLinkDescriptionListSchema,
    }),
  ),
  v.description('The webhook lookup details.'),
)

export type WebhooksLookup = v.InferOutput<typeof WebhooksLookupSchema>

export const WebhooksLookupListSchema = v.pipe(
  v.array(WebhooksLookupSchema),
  v.description('An array of webhook lookups.'),
)

export type WebhooksLookupList = v.InferOutput<typeof WebhooksLookupListSchema>

export const WebhookLookupListSchema = v.pipe(
  v.partial(v.object({ webhooks_lookups: WebhooksLookupListSchema })),
  v.description('A list of webhook lookups.'),
)

export type WebhookLookupList = v.InferOutput<typeof WebhookLookupListSchema>

export const ErrorSchema = v.any()

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorDetails2Schema = v.pipe(
  v.object({
    field: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
        ),
      ),
    ),
    value: v.optional(
      v.pipe(v.string(), v.description('The value of the field that caused the error.')),
    ),
    location: v.pipe(
      v.optional(v.string(), 'body'),
      v.description(
        'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
      ),
    ),
    issue: v.pipe(
      v.string(),
      v.description('The unique, fine-grained application-level error code.'),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
        ),
      ),
    ),
  }),
  v.description('The error details. Required for client-side `4XX` errors.'),
)

export type ErrorDetails2 = v.InferOutput<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = v.pipe(
  v.array(ErrorDetails2Schema),
  v.description('An array of additional details about the error.'),
)

export type ErrorDetailsList = v.InferOutput<typeof ErrorDetailsListSchema>

export const Error2Schema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The human-readable, unique name of the error.')),
    message: v.pipe(v.string(), v.description('The message that describes the error.')),
    debug_id: v.pipe(
      v.string(),
      v.description('The PayPal internal ID. Used for correlation purposes.'),
    ),
    information_link: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The information link, or URI, that shows detailed information about this error for the developer.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    details: v.optional(ErrorDetailsListSchema),
    links: v.optional(LinkDescriptionListSchema),
  }),
  v.description('The error details.'),
)

export type Error2 = v.InferOutput<typeof Error2Schema>

export const ErrorLocationSchema = v.pipe(
  v.optional(v.picklist(['body', 'path', 'query']), 'body'),
  v.description(
    'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  ),
)

export type ErrorLocation = v.InferOutput<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = v.pipe(
  v.object({
    field: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
        ),
      ),
    ),
    value: v.optional(
      v.pipe(v.string(), v.description('The value of the field that caused the error.')),
    ),
    location: v.optional(ErrorLocationSchema),
    issue: v.pipe(
      v.string(),
      v.description('The unique, fine-grained application-level error code.'),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
        ),
      ),
    ),
  }),
  v.description('The error details. Required for client-side `4XX` errors.'),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = v.pipe(
  v.object({
    href: v.pipe(
      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(20000)),
      v.description(
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      ),
    ),
    rel: v.pipe(
      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(100)),
      v.description(
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      ),
    ),
    method: v.optional(
      v.pipe(
        v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']),
        v.description('The HTTP method required to make the related call.'),
      ),
    ),
  }),
  v.description(
    'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  ),
)

export type ErrorLinkDescription = v.InferOutput<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = v.pipe(
  v.partial(
    v.object({
      name: v.literal('INVALID_REQUEST'),
      message: v.literal(
        'Request is not well-formed, syntactically incorrect, or violates schema.',
      ),
      details: v.array(ErrorDetailsSchema),
      debug_id: v.pipe(
        v.string(),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      links: v.pipe(
        v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
        v.description(
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
        ),
      ),
    }),
  ),
  v.description('Request is not well-formed, syntactically incorrect, or violates schema.'),
)

export type Error400 = v.InferOutput<typeof Error400Schema>

export const Error401Schema = v.pipe(
  v.partial(
    v.object({
      name: v.literal('AUTHENTICATION_FAILURE'),
      message: v.literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
      details: v.array(ErrorDetailsSchema),
      debug_id: v.pipe(
        v.string(),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      links: v.pipe(
        v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
        v.description(
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
        ),
      ),
    }),
  ),
  v.description(
    'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  ),
)

export type Error401 = v.InferOutput<typeof Error401Schema>

export const Error403Schema = v.pipe(
  v.partial(
    v.object({
      name: v.literal('NOT_AUTHORIZED'),
      message: v.literal('Authorization failed due to insufficient permissions.'),
      details: v.array(ErrorDetailsSchema),
      debug_id: v.pipe(
        v.string(),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      links: v.pipe(
        v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
        v.description(
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
        ),
      ),
    }),
  ),
  v.description(
    'The client is not authorized to access this resource, although it may have valid credentials. ',
  ),
)

export type Error403 = v.InferOutput<typeof Error403Schema>

export const Error404Schema = v.pipe(
  v.partial(
    v.object({
      name: v.literal('RESOURCE_NOT_FOUND'),
      message: v.literal('The specified resource does not exist.'),
      details: v.array(ErrorDetailsSchema),
      debug_id: v.pipe(
        v.string(),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      links: v.pipe(
        v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
        v.description(
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
        ),
      ),
    }),
  ),
  v.description(
    'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  ),
)

export type Error404 = v.InferOutput<typeof Error404Schema>

export const Error409Schema = v.pipe(
  v.partial(
    v.object({
      name: v.literal('RESOURCE_CONFLICT'),
      message: v.literal('The server has detected a conflict while processing this request.'),
      details: v.array(ErrorDetailsSchema),
      debug_id: v.pipe(
        v.string(),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      links: v.pipe(
        v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
        v.description(
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
        ),
      ),
    }),
  ),
  v.description('The server has detected a conflict while processing this request.'),
)

export type Error409 = v.InferOutput<typeof Error409Schema>

export const Error415Schema = v.pipe(
  v.partial(
    v.object({
      name: v.literal('UNSUPPORTED_MEDIA_TYPE'),
      message: v.literal("The server does not support the request payload's media type."),
      details: v.array(ErrorDetailsSchema),
      debug_id: v.pipe(
        v.string(),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      links: v.pipe(
        v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
        v.description(
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
        ),
      ),
    }),
  ),
  v.description("The server does not support the request payload's media type."),
)

export type Error415 = v.InferOutput<typeof Error415Schema>

export const Error422Schema = v.pipe(
  v.partial(
    v.object({
      name: v.literal('UNPROCESSABLE_ENTITY'),
      message: v.literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
      details: v.array(ErrorDetailsSchema),
      debug_id: v.pipe(
        v.string(),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      links: v.pipe(
        v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
        v.description(
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
        ),
      ),
    }),
  ),
  v.description(
    'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  ),
)

export type Error422 = v.InferOutput<typeof Error422Schema>

export const Error500Schema = v.pipe(
  v.partial(
    v.object({
      name: v.literal('INTERNAL_SERVER_ERROR'),
      message: v.literal('An internal server error occurred.'),
      debug_id: v.pipe(
        v.string(),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      links: v.pipe(
        v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
        v.description(
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
        ),
      ),
    }),
  ),
  v.description(
    'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  ),
  v.metadata({
    examples: [
      {
        name: 'INTERNAL_SERVER_ERROR',
        message: 'An internal server error occurred.',
        debug_id: '90957fca61718',
        links: [
          {
            href: 'https://developer.paypal.com/api/orders/v2/#error-INTERNAL_SERVER_ERROR',
            rel: 'information_link',
          },
        ],
      },
    ],
  }),
)

export type Error500 = v.InferOutput<typeof Error500Schema>

export const Error503Schema = v.pipe(
  v.partial(
    v.object({
      name: v.literal('SERVICE_UNAVAILABLE'),
      message: v.literal('Service Unavailable.'),
      debug_id: v.pipe(
        v.string(),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      links: v.pipe(
        v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
        v.description(
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
        ),
      ),
    }),
  ),
  v.description(
    'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  ),
  v.metadata({
    examples: [
      {
        name: 'SERVICE_UNAVAILABLE',
        message: 'Service Unavailable.',
        debug_id: '90957fca61718',
        information_link:
          'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
      },
    ],
  }),
)

export type Error503 = v.InferOutput<typeof Error503Schema>

export const ErrorTypeSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID for the webhook error type.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The unique error type name.'),
      v.metadata({ readOnly: false }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A human-readable description of the error type.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('The type of webhook error that occurred.'),
)

export type ErrorType = v.InferOutput<typeof ErrorTypeSchema>

export const WebhookIdsSchema = v.pipe(
  v.string(),
  v.description('The ID of the webhook event notification to resend.'),
)

export type WebhookIds = v.InferOutput<typeof WebhookIdsSchema>

export const WebhookIdsListSchema = v.pipe(
  v.pipe(v.array(WebhookIdsSchema), v.maxLength(500)),
  v.description('An array of webhook account IDs.'),
)

export type WebhookIdsList = v.InferOutput<typeof WebhookIdsListSchema>

export const EventResendSchema = v.pipe(
  v.partial(v.object({ webhook_ids: WebhookIdsListSchema })),
  v.description('Resends a webhook event notification, by ID.'),
)

export type EventResend = v.InferOutput<typeof EventResendSchema>

export const PatchSchema = v.pipe(
  v.object({
    op: v.pipe(
      v.picklist(['add', 'remove', 'replace', 'move', 'copy', 'test']),
      v.description('The operation.'),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
        ),
      ),
    ),
    value: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The value to apply. The <code>remove</code> operation does not require a value.',
        ),
      ),
    ),
    from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
        ),
      ),
    ),
  }),
  v.description('The JSON patch object to apply partial updates to resources.'),
)

export type Patch = v.InferOutput<typeof PatchSchema>

export const PatchRequestSchema = v.pipe(
  v.array(PatchSchema),
  v.description('An array of JSON patch objects to apply partial updates to resources.'),
)

export type PatchRequest = v.InferOutput<typeof PatchRequestSchema>

export const SimulateEventSchema = v.pipe(
  v.object({
    webhook_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)),
        v.description('The ID of the webhook. If omitted, the URL is required.'),
        v.metadata({ readOnly: false }),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url(), v.maxCodePoints(2048)),
        v.description('The URL for the webhook endpoint. If omitted, the webhook ID is required.'),
        v.metadata({ readOnly: false }),
      ),
    ),
    event_type: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9.]+$/), v.maxCodePoints(50)),
      v.description(
        'The event name. Specify one of the subscribed events. For each request, provide only one event.',
      ),
      v.metadata({ readOnly: false }),
    ),
    resource_version: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier for event type ex: 1.0/2.0 etc.'),
        v.metadata({ readOnly: false }),
      ),
    ),
  }),
  v.description('Simulates a mock webhook event.'),
)

export type SimulateEvent = v.InferOutput<typeof SimulateEventSchema>

export const SwaggerLinkDescriptionSchema = LinkDescriptionSchema

export type SwaggerLinkDescription = v.InferOutput<typeof SwaggerLinkDescriptionSchema>

export const VerifyWebhookSignatureSchema = v.pipe(
  v.object({
    auth_algo: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(100)),
      v.description(
        'The algorithm that PayPal uses to generate the signature and that you can use to verify the signature. Extract this value from the `PAYPAL-AUTH-ALGO` response header, which is received with the webhook notification.',
      ),
    ),
    cert_url: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(500)),
      v.description(
        'The X.509 public key certificate. Download the certificate from this URL and use it to verify the signature. Extract this value from the `PAYPAL-CERT-URL` response header, which is received with the webhook notification.',
      ),
    ),
    transmission_id: v.pipe(
      v.pipe(v.string(), v.regex(/^(?!\d+$)\w+\S+/), v.maxCodePoints(50)),
      v.description(
        'The ID of the HTTP transmission. Contained in the `PAYPAL-TRANSMISSION-ID` header of the notification message.',
      ),
    ),
    transmission_sig: v.pipe(
      v.pipe(v.string(), v.regex(/^(?!\d+$)\w+\S+/), v.maxCodePoints(500)),
      v.description(
        'The PayPal-generated asymmetric signature. Appears in the `PAYPAL-TRANSMISSION-SIG` header of the notification message.',
      ),
    ),
    transmission_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.maxCodePoints(100),
      ),
      v.description(
        'The date and time of the HTTP transmission, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Appears in the `PAYPAL-TRANSMISSION-TIME` header of the notification message.',
      ),
    ),
    webhook_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)),
      v.description('The ID of the webhook as configured in your Developer Portal account.'),
    ),
    webhook_event: EventSchema,
  }),
  v.description('A verify webhook signature request.'),
)

export type VerifyWebhookSignature = v.InferOutput<typeof VerifyWebhookSignatureSchema>

export const VerifyWebhookSignatureResponseSchema = v.pipe(
  v.object({
    verification_status: v.pipe(
      v.picklist(['SUCCESS', 'FAILURE']),
      v.description('The status of the signature verification.'),
    ),
  }),
  v.description('The verify webhook signature response.'),
)

export type VerifyWebhookSignatureResponse = v.InferOutput<
  typeof VerifyWebhookSignatureResponseSchema
>

export const AnchorTypeParamsSchema = v.optional(
  v.picklist(['APPLICATION', 'ACCOUNT']),
  'APPLICATION',
)
export const WebhookIdParamsSchema = v.string()
export const WebhookLookupIdParamsSchema = v.string()
export const PageSizeParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '10',
  ),
  v.metadata({ default: 10 }),
)
export const StartTimeParamsSchema = v.string()
export const EndTimeParamsSchema = v.string()
export const TransactionIdParamsSchema = v.string()
export const EventTypeParamsSchema = v.string()
export const EventIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]+$/),
  v.maxCodePoints(50),
)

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
  query: v.object({
    anchor_type: v.optional(v.picklist(['APPLICATION', 'ACCOUNT']), 'APPLICATION'),
  }),
  response: WebhookListSchema,
})

export const postV1NotificationsWebhooksHandler = defineHandler({
  json: WebhookSchema,
  response: WebhookSchema,
})

export const getV1NotificationsWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhook_id: v.string() }),
  response: WebhookSchema,
})

export const deleteV1NotificationsWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhook_id: v.string() }),
})

export const patchV1NotificationsWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhook_id: v.string() }),
  json: PatchRequestSchema,
  response: WebhookSchema,
})

export const getV1NotificationsWebhooksWebhookIdEventTypesHandler = defineHandler({
  param: v.object({ webhook_id: v.string() }),
  response: EventTypeListSchema,
})

export const getV1NotificationsWebhooksLookupHandler = defineHandler({
  response: WebhookLookupListSchema,
})

export const postV1NotificationsWebhooksLookupHandler = defineHandler({
  response: WebhooksLookupSchema,
})

export const getV1NotificationsWebhooksLookupWebhookLookupIdHandler = defineHandler({
  param: v.object({ webhook_lookup_id: v.string() }),
  response: WebhooksLookupSchema,
})

export const deleteV1NotificationsWebhooksLookupWebhookLookupIdHandler = defineHandler({
  param: v.object({ webhook_lookup_id: v.string() }),
})

export const postV1NotificationsVerifyWebhookSignatureHandler = defineHandler({
  json: VerifyWebhookSignatureSchema,
  response: VerifyWebhookSignatureResponseSchema,
})

export const getV1NotificationsWebhooksEventTypesHandler = defineHandler({
  response: EventTypeListSchema,
})

export const getV1NotificationsWebhooksEventsHandler = defineHandler({
  query: v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start_time: v.optional(v.string()),
    end_time: v.optional(v.string()),
    transaction_id: v.optional(v.string()),
    event_type: v.optional(v.string()),
  }),
  response: EventListSchema,
})

export const getV1NotificationsWebhooksEventsEventIdHandler = defineHandler({
  param: v.object({ event_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)) }),
  response: EventSchema,
})

export const postV1NotificationsWebhooksEventsEventIdResendHandler = defineHandler({
  param: v.object({ event_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)) }),
  json: EventResendSchema,
  response: EventSchema,
})

export const postV1NotificationsSimulateEventHandler = defineHandler({
  json: SimulateEventSchema,
  response: EventSchema,
})
