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

export const EventVersionSchema = Type.String({
  ref: 'event_version',
  pattern: '^([0-9]+.[0-9]+)$',
  description: 'The event version in the webhook notification.',
  deprecated: true,
})

export type EventVersion = Static<typeof EventVersionSchema>

export const ResourceVersionSchema = Type.String({
  ref: 'resource_version',
  pattern: '^([0-9]+.[0-9]+)$',
  description: 'The resource version in the webhook notification.',
})

export type ResourceVersion = Static<typeof ResourceVersionSchema>

export const ResourceSchema = Type.Any({
  ref: 'resource',
  description: 'The resource that triggered the webhook event notification.',
  readOnly: true,
})

export type Resource = Static<typeof ResourceSchema>

export const LinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('HEAD'),
          Type.Literal('CONNECT'),
          Type.Literal('OPTIONS'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
  },
  {
    ref: 'link_description',
    description:
      'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
  },
)

export type LinkDescription = Static<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'link_description_list',
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  readOnly: true,
})

export type LinkDescriptionList = Static<typeof LinkDescriptionListSchema>

export const EventSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ID of the webhook event notification.', readOnly: true }),
    ),
    create_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the webhook event notification was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The name of the resource related to the webhook notification event.',
        readOnly: true,
      }),
    ),
    event_version: Type.Optional(EventVersionSchema),
    event_type: Type.Optional(
      Type.String({
        description: 'The event that triggered the webhook event notification.',
        readOnly: true,
      }),
    ),
    summary: Type.Optional(
      Type.String({
        description: 'A summary description for the event notification.',
        readOnly: true,
      }),
    ),
    resource_version: Type.Optional(ResourceVersionSchema),
    resource: Type.Optional(ResourceSchema),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'event', description: 'A webhook event notification.' },
)

export type Event = Static<typeof EventSchema>

export const EventList2Schema = Type.Array(EventSchema, {
  ref: 'event_list',
  description: 'An array of webhooks events.',
})

export type EventList2 = Static<typeof EventList2Schema>

export const EventListSchema = Type.Object(
  {
    events: Type.Optional(EventList2Schema),
    count: Type.Optional(
      Type.Integer({
        description:
          'The number of items in each range of results. Note that the response might have fewer items than the requested `page_size` value.',
      }),
    ),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'EventList', description: 'A list of webhooks events.' },
)

export type EventList = Static<typeof EventListSchema>

export const ResourceVersionsSchema = Type.String({
  ref: 'resource_versions',
  description: 'The ID for an event type. For example, `1.0` or `2.0`.',
})

export type ResourceVersions = Static<typeof ResourceVersionsSchema>

export const ResourceVersionsListSchema = Type.Array(ResourceVersionsSchema, {
  ref: 'resource_versions_list',
  description: 'Identifier for the event type example: 1.0/2.0 etc.',
  readOnly: true,
})

export type ResourceVersionsList = Static<typeof ResourceVersionsListSchema>

export const EventTypeSchema = Type.Object(
  {
    name: Type.String({
      description:
        'The unique event name.<blockquote><strong>Note:</strong> To subscribe to all events, including events as they are added, specify an `*` as the value to represent a wildcard.</blockquote>',
      readOnly: false,
    }),
    description: Type.Optional(
      Type.String({ description: 'A human-readable description of the event.', readOnly: true }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of a webhook event.', readOnly: true }),
    ),
    resource_versions: Type.Optional(ResourceVersionsListSchema),
  },
  { ref: 'event_type', description: 'An event type.' },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventTypeList2Schema = Type.Array(EventTypeSchema, {
  ref: 'event_type_list',
  description: 'An array of webhook events.',
})

export type EventTypeList2 = Static<typeof EventTypeList2Schema>

export const EventTypeListSchema = Type.Object(
  { event_types: Type.Optional(EventTypeList2Schema) },
  { ref: 'EventTypeList', description: 'A list of webhook events.' },
)

export type EventTypeList = Static<typeof EventTypeListSchema>

export const DefinitionsEventTypeListSchema = Type.Array(EventTypeSchema, {
  ref: 'definitions-event_type_list',
  maxItems: 500,
  description:
    'An array of events to which to subscribe your webhook. To subscribe to all events, including events as they are added, specify the asterisk wild card. To replace the `event_types` array, specify the asterisk wild card. To list all supported events, <a href="#event-type_list">list available events</a>.',
  readOnly: false,
})

export type DefinitionsEventTypeList = Static<typeof DefinitionsEventTypeListSchema>

export const DefinitionsLinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'definitions-link_description_list',
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links/).',
  readOnly: true,
})

export type DefinitionsLinkDescriptionList = Static<typeof DefinitionsLinkDescriptionListSchema>

export const WebhookSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the webhook.', readOnly: true })),
    url: Type.String({
      format: 'uri',
      maxLength: 2048,
      description:
        'The URL that is configured to listen on `localhost` for incoming `POST` notification messages that contain event information.',
      readOnly: false,
    }),
    event_types: DefinitionsEventTypeListSchema,
    links: Type.Optional(DefinitionsLinkDescriptionListSchema),
  },
  { ref: 'webhook', description: 'One or more webhook objects.' },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhookList2Schema = Type.Array(WebhookSchema, {
  ref: 'webhook_list',
  description: 'An array of webhooks.',
})

export type WebhookList2 = Static<typeof WebhookList2Schema>

export const WebhookListSchema = Type.Object(
  { webhooks: Type.Optional(WebhookList2Schema) },
  { ref: 'WebhookList', description: 'A list of webhooks.' },
)

export type WebhookList = Static<typeof WebhookListSchema>

export const WebhooksLookupSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ID of the webhook lookup.', readOnly: true }),
    ),
    client_id: Type.Optional(
      Type.String({
        pattern: '^(?!\\d+$)\\w+\\S+',
        maxLength: 128,
        description: 'The application client ID.',
        readOnly: true,
      }),
    ),
    links: Type.Optional(DefinitionsLinkDescriptionListSchema),
  },
  { ref: 'webhooks_lookup', description: 'The webhook lookup details.' },
)

export type WebhooksLookup = Static<typeof WebhooksLookupSchema>

export const WebhooksLookupListSchema = Type.Array(WebhooksLookupSchema, {
  ref: 'webhooks_lookup_list',
  description: 'An array of webhook lookups.',
})

export type WebhooksLookupList = Static<typeof WebhooksLookupListSchema>

export const WebhookLookupListSchema = Type.Object(
  { webhooks_lookups: Type.Optional(WebhooksLookupListSchema) },
  { ref: 'WebhookLookupList', description: 'A list of webhook lookups.' },
)

export type WebhookLookupList = Static<typeof WebhookLookupListSchema>

export const ErrorSchema = Type.Any({ ref: 'error' })

export type Error = Static<typeof ErrorSchema>

export const ErrorDetails2Schema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value of the field that caused the error.' }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
        default: 'body',
      }),
    ),
    issue: Type.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: Type.Optional(
      Type.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    ref: 'error_details-2',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export type ErrorDetails2 = Static<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = Type.Array(ErrorDetails2Schema, {
  ref: 'error_details_list',
  description: 'An array of additional details about the error.',
})

export type ErrorDetailsList = Static<typeof ErrorDetailsListSchema>

export const Error2Schema = Type.Object(
  {
    name: Type.String({ description: 'The human-readable, unique name of the error.' }),
    message: Type.String({ description: 'The message that describes the error.' }),
    debug_id: Type.String({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
    information_link: Type.Optional(
      Type.String({
        description:
          'The information link, or URI, that shows detailed information about this error for the developer.',
        readOnly: true,
      }),
    ),
    details: Type.Optional(ErrorDetailsListSchema),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'error-2', description: 'The error details.' },
)

export type Error2 = Static<typeof Error2Schema>

export const ErrorLocationSchema = Type.Optional(
  Type.Union([Type.Literal('body'), Type.Literal('path'), Type.Literal('query')], {
    ref: 'error_location',
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    default: 'body',
  }),
)

export type ErrorLocation = Static<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value of the field that caused the error.' }),
    ),
    location: Type.Optional(ErrorLocationSchema),
    issue: Type.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: Type.Optional(
      Type.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    ref: 'error_details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 20000,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 100,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
  },
  {
    ref: 'error_link_description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type ErrorLinkDescription = Static<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('INVALID_REQUEST')),
    message: Type.Optional(
      Type.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_400',
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  },
)

export type Error400 = Static<typeof Error400Schema>

export const Error401Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('AUTHENTICATION_FAILURE')),
    message: Type.Optional(
      Type.Literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_401',
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  },
)

export type Error401 = Static<typeof Error401Schema>

export const Error403Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('NOT_AUTHORIZED')),
    message: Type.Optional(Type.Literal('Authorization failed due to insufficient permissions.')),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_403',
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  },
)

export type Error403 = Static<typeof Error403Schema>

export const Error404Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('RESOURCE_NOT_FOUND')),
    message: Type.Optional(Type.Literal('The specified resource does not exist.')),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_404',
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  },
)

export type Error404 = Static<typeof Error404Schema>

export const Error409Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('RESOURCE_CONFLICT')),
    message: Type.Optional(
      Type.Literal('The server has detected a conflict while processing this request.'),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_409',
    description: 'The server has detected a conflict while processing this request.',
  },
)

export type Error409 = Static<typeof Error409Schema>

export const Error415Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('UNSUPPORTED_MEDIA_TYPE')),
    message: Type.Optional(
      Type.Literal("The server does not support the request payload's media type."),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_415',
    description: "The server does not support the request payload's media type.",
  },
)

export type Error415 = Static<typeof Error415Schema>

export const Error422Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('UNPROCESSABLE_ENTITY')),
    message: Type.Optional(
      Type.Literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_422',
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  },
)

export type Error422 = Static<typeof Error422Schema>

export const Error500Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('INTERNAL_SERVER_ERROR')),
    message: Type.Optional(Type.Literal('An internal server error occurred.')),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_500',
    description:
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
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
  },
)

export type Error500 = Static<typeof Error500Schema>

export const Error503Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('SERVICE_UNAVAILABLE')),
    message: Type.Optional(Type.Literal('Service Unavailable.')),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_503',
    description:
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
    examples: [
      {
        name: 'SERVICE_UNAVAILABLE',
        message: 'Service Unavailable.',
        debug_id: '90957fca61718',
        information_link:
          'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
      },
    ],
  },
)

export type Error503 = Static<typeof Error503Schema>

export const ErrorTypeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ID for the webhook error type.', readOnly: true }),
    ),
    name: Type.String({ description: 'The unique error type name.', readOnly: false }),
    description: Type.Optional(
      Type.String({
        description: 'A human-readable description of the error type.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'error_type', description: 'The type of webhook error that occurred.' },
)

export type ErrorType = Static<typeof ErrorTypeSchema>

export const WebhookIdsSchema = Type.String({
  ref: 'webhook_ids',
  description: 'The ID of the webhook event notification to resend.',
})

export type WebhookIds = Static<typeof WebhookIdsSchema>

export const WebhookIdsListSchema = Type.Array(WebhookIdsSchema, {
  ref: 'webhook_ids_list',
  maxItems: 500,
  description: 'An array of webhook account IDs.',
})

export type WebhookIdsList = Static<typeof WebhookIdsListSchema>

export const EventResendSchema = Type.Object(
  { webhook_ids: Type.Optional(WebhookIdsListSchema) },
  { ref: 'event_resend', description: 'Resends a webhook event notification, by ID.' },
)

export type EventResend = Static<typeof EventResendSchema>

export const PatchSchema = Type.Object(
  {
    op: Type.Union(
      [
        Type.Literal('add'),
        Type.Literal('remove'),
        Type.Literal('replace'),
        Type.Literal('move'),
        Type.Literal('copy'),
        Type.Literal('test'),
      ],
      { description: 'The operation.' },
    ),
    path: Type.Optional(
      Type.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The value to apply. The <code>remove</code> operation does not require a value.',
        }),
        Type.Null(),
      ]),
    ),
    from: Type.Optional(
      Type.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      }),
    ),
  },
  { ref: 'patch', description: 'The JSON patch object to apply partial updates to resources.' },
)

export type Patch = Static<typeof PatchSchema>

export const PatchRequestSchema = Type.Array(PatchSchema, {
  ref: 'patch_request',
  description: 'An array of JSON patch objects to apply partial updates to resources.',
})

export type PatchRequest = Static<typeof PatchRequestSchema>

export const SimulateEventSchema = Type.Object(
  {
    webhook_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]+$',
        maxLength: 50,
        description: 'The ID of the webhook. If omitted, the URL is required.',
        readOnly: false,
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        maxLength: 2048,
        description: 'The URL for the webhook endpoint. If omitted, the webhook ID is required.',
        readOnly: false,
      }),
    ),
    event_type: Type.String({
      pattern: '^[a-zA-Z0-9.]+$',
      maxLength: 50,
      description:
        'The event name. Specify one of the subscribed events. For each request, provide only one event.',
      readOnly: false,
    }),
    resource_version: Type.Optional(
      Type.String({
        description: 'The identifier for event type ex: 1.0/2.0 etc.',
        readOnly: false,
      }),
    ),
  },
  { ref: 'simulate_event', description: 'Simulates a mock webhook event.' },
)

export type SimulateEvent = Static<typeof SimulateEventSchema>

export const SwaggerLinkDescriptionSchema = LinkDescriptionSchema

export type SwaggerLinkDescription = Static<typeof SwaggerLinkDescriptionSchema>

export const VerifyWebhookSignatureSchema = Type.Object(
  {
    auth_algo: Type.String({
      pattern: '^[a-zA-Z0-9]+$',
      maxLength: 100,
      description:
        'The algorithm that PayPal uses to generate the signature and that you can use to verify the signature. Extract this value from the `PAYPAL-AUTH-ALGO` response header, which is received with the webhook notification.',
    }),
    cert_url: Type.String({
      format: 'uri',
      maxLength: 500,
      description:
        'The X.509 public key certificate. Download the certificate from this URL and use it to verify the signature. Extract this value from the `PAYPAL-CERT-URL` response header, which is received with the webhook notification.',
    }),
    transmission_id: Type.String({
      pattern: '^(?!\\d+$)\\w+\\S+',
      maxLength: 50,
      description:
        'The ID of the HTTP transmission. Contained in the `PAYPAL-TRANSMISSION-ID` header of the notification message.',
    }),
    transmission_sig: Type.String({
      pattern: '^(?!\\d+$)\\w+\\S+',
      maxLength: 500,
      description:
        'The PayPal-generated asymmetric signature. Appears in the `PAYPAL-TRANSMISSION-SIG` header of the notification message.',
    }),
    transmission_time: Type.String({
      format: 'date-time',
      maxLength: 100,
      description:
        'The date and time of the HTTP transmission, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Appears in the `PAYPAL-TRANSMISSION-TIME` header of the notification message.',
    }),
    webhook_id: Type.String({
      pattern: '^[a-zA-Z0-9]+$',
      maxLength: 50,
      description: 'The ID of the webhook as configured in your Developer Portal account.',
    }),
    webhook_event: EventSchema,
  },
  { ref: 'verify_webhook_signature', description: 'A verify webhook signature request.' },
)

export type VerifyWebhookSignature = Static<typeof VerifyWebhookSignatureSchema>

export const VerifyWebhookSignatureResponseSchema = Type.Object(
  {
    verification_status: Type.Union([Type.Literal('SUCCESS'), Type.Literal('FAILURE')], {
      description: 'The status of the signature verification.',
    }),
  },
  {
    ref: 'verify_webhook_signature_response',
    description: 'The verify webhook signature response.',
  },
)

export type VerifyWebhookSignatureResponse = Static<typeof VerifyWebhookSignatureResponseSchema>

export const AnchorTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('APPLICATION'), Type.Literal('ACCOUNT')], {
        default: 'APPLICATION',
      }),
    ),
  ),
)
export const WebhookIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WebhookLookupIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const StartTimeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EndTimeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TransactionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EventTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EventIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9]+$', maxLength: 50 })),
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
