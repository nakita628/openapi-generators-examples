import { t } from 'elysia'

export const EventVersionSchema = t.String({
  pattern: '^([0-9]+.[0-9]+)$',
  title: 'Event Version',
  description: 'The event version in the webhook notification.',
  deprecated: true,
})

export const ResourceVersionSchema = t.String({
  pattern: '^([0-9]+.[0-9]+)$',
  title: 'Resource Version',
  description: 'The resource version in the webhook notification.',
})

export const ResourceSchema = t.Object(
  {},
  {
    title: 'Resource',
    description: 'The resource that triggered the webhook event notification.',
    readOnly: true,
  },
)

export const LinkDescriptionSchema = t.Object(
  {
    href: t.String({
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
  },
)

export const LinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  readOnly: true,
})

export const EventSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the webhook event notification.', readOnly: true }),
    ),
    create_time: t.ReadonlyOptional(
      t.Date({
        description:
          'The date and time when the webhook event notification was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        description: 'The name of the resource related to the webhook notification event.',
        readOnly: true,
      }),
    ),
    event_version: t.Optional(EventVersionSchema),
    event_type: t.ReadonlyOptional(
      t.String({
        description: 'The event that triggered the webhook event notification.',
        readOnly: true,
      }),
    ),
    summary: t.ReadonlyOptional(
      t.String({
        description: 'A summary description for the event notification.',
        readOnly: true,
      }),
    ),
    resource_version: t.Optional(ResourceVersionSchema),
    resource: t.Optional(ResourceSchema),
    links: t.Optional(LinkDescriptionListSchema),
  },
  { title: 'Event', description: 'A webhook event notification.' },
)

export const EventList2Schema = t.Array(EventSchema, {
  description: 'An array of webhooks events.',
})

export const EventListSchema = t.Object(
  {
    events: t.Optional(EventList2Schema),
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of items in each range of results. Note that the response might have fewer items than the requested `page_size` value.',
      }),
    ),
    links: t.Optional(LinkDescriptionListSchema),
  },
  { title: 'Event List', description: 'A list of webhooks events.' },
)

export const ResourceVersionsSchema = t.String({
  description: 'The ID for an event type. For example, `1.0` or `2.0`.',
})

export const ResourceVersionsListSchema = t.Array(ResourceVersionsSchema, {
  description: 'Identifier for the event type example: 1.0/2.0 etc.',
  readOnly: true,
})

export const EventTypeSchema = t.Object(
  {
    name: t.String({
      description:
        'The unique event name.<blockquote><strong>Note:</strong> To subscribe to all events, including events as they are added, specify an `*` as the value to represent a wildcard.</blockquote>',
      readOnly: false,
    }),
    description: t.ReadonlyOptional(
      t.String({ description: 'A human-readable description of the event.', readOnly: true }),
    ),
    status: t.ReadonlyOptional(
      t.String({ description: 'The status of a webhook event.', readOnly: true }),
    ),
    resource_versions: t.Optional(ResourceVersionsListSchema),
  },
  { title: 'Event Type', description: 'An event type.' },
)

export const EventTypeList2Schema = t.Array(EventTypeSchema, {
  description: 'An array of webhook events.',
})

export const EventTypeListSchema = t.Object(
  { event_types: t.Optional(EventTypeList2Schema) },
  { title: 'Event Type List', description: 'A list of webhook events.' },
)

export const DefinitionsEventTypeListSchema = t.Array(EventTypeSchema, {
  maxItems: 500,
  description:
    'An array of events to which to subscribe your webhook. To subscribe to all events, including events as they are added, specify the asterisk wild card. To replace the `event_types` array, specify the asterisk wild card. To list all supported events, <a href="#event-type_list">list available events</a>.',
  readOnly: false,
})

export const DefinitionsLinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links/).',
  readOnly: true,
})

export const WebhookSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the webhook.', readOnly: true })),
    url: t.String({
      format: 'uri',
      maxLength: 2048,
      description:
        'The URL that is configured to listen on `localhost` for incoming `POST` notification messages that contain event information.',
      readOnly: false,
    }),
    event_types: DefinitionsEventTypeListSchema,
    links: t.Optional(DefinitionsLinkDescriptionListSchema),
  },
  { title: 'Webhook', description: 'One or more webhook objects.' },
)

export const WebhookList2Schema = t.Array(WebhookSchema, { description: 'An array of webhooks.' })

export const WebhookListSchema = t.Object(
  { webhooks: t.Optional(WebhookList2Schema) },
  { title: 'Webhook List', description: 'A list of webhooks.' },
)

export const WebhooksLookupSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the webhook lookup.', readOnly: true }),
    ),
    client_id: t.ReadonlyOptional(
      t.String({
        pattern: '^(?!\\d+$)\\w+\\S+',
        maxLength: 128,
        description: 'The application client ID.',
        readOnly: true,
      }),
    ),
    links: t.Optional(DefinitionsLinkDescriptionListSchema),
  },
  { title: 'Webhook Lookup', description: 'The webhook lookup details.' },
)

export const WebhooksLookupListSchema = t.Array(WebhooksLookupSchema, {
  description: 'An array of webhook lookups.',
})

export const WebhookLookupListSchema = t.Object(
  { webhooks_lookups: t.Optional(WebhooksLookupListSchema) },
  { title: 'Webhook Lookup List', description: 'A list of webhook lookups.' },
)

export const ErrorSchema = t.Unknown()

export const ErrorDetails2Schema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the field that caused the error.' })),
    location: t.Optional(
      t.String({
        description:
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
        default: 'body',
      }),
    ),
    issue: t.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: t.Optional(
      t.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    title: 'Error Details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export const ErrorDetailsListSchema = t.Array(ErrorDetails2Schema, {
  description: 'An array of additional details about the error.',
})

export const Error2Schema = t.Object(
  {
    name: t.String({ description: 'The human-readable, unique name of the error.' }),
    message: t.String({ description: 'The message that describes the error.' }),
    debug_id: t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    information_link: t.ReadonlyOptional(
      t.String({
        description:
          'The information link, or URI, that shows detailed information about this error for the developer.',
        readOnly: true,
      }),
    ),
    details: t.Optional(ErrorDetailsListSchema),
    links: t.Optional(LinkDescriptionListSchema),
  },
  { title: 'Error', description: 'The error details.' },
)

export const ErrorLocationSchema = t.UnionEnum(['body', 'path', 'query'], {
  description:
    'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  default: 'body',
})

export const ErrorDetailsSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the field that caused the error.' })),
    location: t.Optional(ErrorLocationSchema),
    issue: t.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: t.Optional(
      t.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    title: 'Error Details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export const ErrorLinkDescriptionSchema = t.Object(
  {
    href: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 20000,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 100,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export const Error400Schema = t.Object(
  {
    name: t.Optional(t.Literal('INVALID_REQUEST')),
    message: t.Optional(
      t.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Bad Request Error',
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  },
)

export const Error401Schema = t.Object(
  {
    name: t.Optional(t.Literal('AUTHENTICATION_FAILURE')),
    message: t.Optional(
      t.Literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unauthorized Error',
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  },
)

export const Error403Schema = t.Object(
  {
    name: t.Optional(t.Literal('NOT_AUTHORIZED')),
    message: t.Optional(t.Literal('Authorization failed due to insufficient permissions.')),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Not Authorized Error',
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  },
)

export const Error404Schema = t.Object(
  {
    name: t.Optional(t.Literal('RESOURCE_NOT_FOUND')),
    message: t.Optional(t.Literal('The specified resource does not exist.')),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Not found Error',
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  },
)

export const Error409Schema = t.Object(
  {
    name: t.Optional(t.Literal('RESOURCE_CONFLICT')),
    message: t.Optional(
      t.Literal('The server has detected a conflict while processing this request.'),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Resource Conflict Error',
    description: 'The server has detected a conflict while processing this request.',
  },
)

export const Error415Schema = t.Object(
  {
    name: t.Optional(t.Literal('UNSUPPORTED_MEDIA_TYPE')),
    message: t.Optional(t.Literal("The server does not support the request payload's media type.")),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unsupported Media Type Error',
    description: "The server does not support the request payload's media type.",
  },
)

export const Error422Schema = t.Object(
  {
    name: t.Optional(t.Literal('UNPROCESSABLE_ENTITY')),
    message: t.Optional(
      t.Literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unprocessable Entity Error',
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  },
)

export const Error500Schema = t.Object(
  {
    name: t.Optional(t.Literal('INTERNAL_SERVER_ERROR')),
    message: t.Optional(t.Literal('An internal server error occurred.')),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    example: {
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
    title: 'Internal Server Error',
    description:
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  },
)

export const Error503Schema = t.Object(
  {
    name: t.Optional(t.Literal('SERVICE_UNAVAILABLE')),
    message: t.Optional(t.Literal('Service Unavailable.')),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    example: {
      name: 'SERVICE_UNAVAILABLE',
      message: 'Service Unavailable.',
      debug_id: '90957fca61718',
      information_link:
        'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
    },
    title: 'Service Unavailable Error',
    description:
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  },
)

export const ErrorTypeSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID for the webhook error type.', readOnly: true }),
    ),
    name: t.String({ description: 'The unique error type name.', readOnly: false }),
    description: t.ReadonlyOptional(
      t.String({ description: 'A human-readable description of the error type.', readOnly: true }),
    ),
  },
  { title: 'Error Type', description: 'The type of webhook error that occurred.' },
)

export const WebhookIdsSchema = t.String({
  description: 'The ID of the webhook event notification to resend.',
})

export const WebhookIdsListSchema = t.Array(WebhookIdsSchema, {
  maxItems: 500,
  description: 'An array of webhook account IDs.',
})

export const EventResendSchema = t.Object(
  { webhook_ids: t.Optional(WebhookIdsListSchema) },
  { title: 'Event Resend', description: 'Resends a webhook event notification, by ID.' },
)

export const PatchSchema = t.Object(
  {
    op: t.UnionEnum(['add', 'remove', 'replace', 'move', 'copy', 'test'], {
      description: 'The operation.',
      default: undefined,
    }),
    path: t.Optional(
      t.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      }),
    ),
    value: t.Optional(
      t.Union([
        t.Union([
          t.Number({
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.Integer({
            maximum: 9007199254740991,
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.String({
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.Boolean({
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.Array(t.Unknown(), {
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.Object(
            {},
            {
              title: 'Patch Value',
              description:
                'The value to apply. The <code>remove</code> operation does not require a value.',
            },
          ),
        ]),
        t.Null(),
      ]),
    ),
    from: t.Optional(
      t.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      }),
    ),
  },
  { title: 'Patch', description: 'The JSON patch object to apply partial updates to resources.' },
)

export const PatchRequestSchema = t.Array(PatchSchema, {
  title: 'Patch Request',
  description: 'An array of JSON patch objects to apply partial updates to resources.',
})

export const SimulateEventSchema = t.Object(
  {
    webhook_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]+$',
        maxLength: 50,
        description: 'The ID of the webhook. If omitted, the URL is required.',
        readOnly: false,
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        maxLength: 2048,
        description: 'The URL for the webhook endpoint. If omitted, the webhook ID is required.',
        readOnly: false,
      }),
    ),
    event_type: t.String({
      pattern: '^[a-zA-Z0-9.]+$',
      maxLength: 50,
      description:
        'The event name. Specify one of the subscribed events. For each request, provide only one event.',
      readOnly: false,
    }),
    resource_version: t.Optional(
      t.String({ description: 'The identifier for event type ex: 1.0/2.0 etc.', readOnly: false }),
    ),
  },
  { title: 'Simulate Event', description: 'Simulates a mock webhook event.' },
)

export const SwaggerLinkDescriptionSchema = LinkDescriptionSchema

export const VerifyWebhookSignatureSchema = t.Object(
  {
    auth_algo: t.String({
      pattern: '^[a-zA-Z0-9]+$',
      maxLength: 100,
      description:
        'The algorithm that PayPal uses to generate the signature and that you can use to verify the signature. Extract this value from the `PAYPAL-AUTH-ALGO` response header, which is received with the webhook notification.',
    }),
    cert_url: t.String({
      format: 'uri',
      maxLength: 500,
      description:
        'The X.509 public key certificate. Download the certificate from this URL and use it to verify the signature. Extract this value from the `PAYPAL-CERT-URL` response header, which is received with the webhook notification.',
    }),
    transmission_id: t.String({
      pattern: '^(?!\\d+$)\\w+\\S+',
      maxLength: 50,
      description:
        'The ID of the HTTP transmission. Contained in the `PAYPAL-TRANSMISSION-ID` header of the notification message.',
    }),
    transmission_sig: t.String({
      pattern: '^(?!\\d+$)\\w+\\S+',
      maxLength: 500,
      description:
        'The PayPal-generated asymmetric signature. Appears in the `PAYPAL-TRANSMISSION-SIG` header of the notification message.',
    }),
    transmission_time: t.Date({
      description:
        'The date and time of the HTTP transmission, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Appears in the `PAYPAL-TRANSMISSION-TIME` header of the notification message.',
    }),
    webhook_id: t.String({
      pattern: '^[a-zA-Z0-9]+$',
      maxLength: 50,
      description: 'The ID of the webhook as configured in your Developer Portal account.',
    }),
    webhook_event: EventSchema,
  },
  { title: 'Verify Webhook Signature', description: 'A verify webhook signature request.' },
)

export const VerifyWebhookSignatureResponseSchema = t.Object(
  {
    verification_status: t.UnionEnum(['SUCCESS', 'FAILURE'], {
      description: 'The status of the signature verification.',
      default: undefined,
    }),
  },
  {
    title: 'Verify Webhook Signature Response',
    description: 'The verify webhook signature response.',
  },
)
