import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EventVersionSchema = Schema.String.check(
  Schema.isPattern(/^([0-9]+.[0-9]+)$/),
).annotate({
  description: 'The event version in the webhook notification.',
  jsonSchemaDeprecated: true,
})

export type EventVersion = Schema.Schema.Type<typeof EventVersionSchema>

export const ResourceVersionSchema = Schema.String.check(
  Schema.isPattern(/^([0-9]+.[0-9]+)$/),
).annotate({ description: 'The resource version in the webhook notification.' })

export type ResourceVersion = Schema.Schema.Type<typeof ResourceVersionSchema>

export const ResourceSchema = Schema.Unknown.annotate({
  description: 'The resource that triggered the webhook event notification.',
  readOnly: true,
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const LinkDescriptionSchema = Schema.Struct({
  href: Schema.String.annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.annotate({
    description:
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  }),
  method: Schema.optionalKey(
    Schema.Literals([
      'GET',
      'POST',
      'PUT',
      'DELETE',
      'HEAD',
      'CONNECT',
      'OPTIONS',
      'PATCH',
    ]).annotate({ description: 'The HTTP method required to make the related call.' }),
  ),
}).annotate({
  description:
    'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
})

export type LinkDescription = Schema.Schema.Type<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = Schema.Array(LinkDescriptionSchema).annotate({
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  readOnly: true,
})

export type LinkDescriptionList = Schema.Schema.Type<typeof LinkDescriptionListSchema>

export const EventSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the webhook event notification.',
      readOnly: true,
    }),
  ),
  create_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the webhook event notification was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the resource related to the webhook notification event.',
      readOnly: true,
    }),
  ),
  event_version: Schema.optionalKey(EventVersionSchema),
  event_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The event that triggered the webhook event notification.',
      readOnly: true,
    }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A summary description for the event notification.',
      readOnly: true,
    }),
  ),
  resource_version: Schema.optionalKey(ResourceVersionSchema),
  resource: Schema.optionalKey(ResourceSchema),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({ description: 'A webhook event notification.' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventList2Schema = Schema.Array(EventSchema).annotate({
  description: 'An array of webhooks events.',
})

export type EventList2 = Schema.Schema.Type<typeof EventList2Schema>

export const EventListSchema = Schema.Struct({
  events: Schema.optionalKey(EventList2Schema),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of items in each range of results. Note that the response might have fewer items than the requested `page_size` value.',
    }),
  ),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({ description: 'A list of webhooks events.' })

export type EventList = Schema.Schema.Type<typeof EventListSchema>

export const ResourceVersionsSchema = Schema.String.annotate({
  description: 'The ID for an event type. For example, `1.0` or `2.0`.',
})

export type ResourceVersions = Schema.Schema.Type<typeof ResourceVersionsSchema>

export const ResourceVersionsListSchema = Schema.Array(ResourceVersionsSchema).annotate({
  description: 'Identifier for the event type example: 1.0/2.0 etc.',
  readOnly: true,
})

export type ResourceVersionsList = Schema.Schema.Type<typeof ResourceVersionsListSchema>

export const EventTypeSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'The unique event name.<blockquote><strong>Note:</strong> To subscribe to all events, including events as they are added, specify an `*` as the value to represent a wildcard.</blockquote>',
    readOnly: false,
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable description of the event.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status of a webhook event.', readOnly: true }),
  ),
  resource_versions: Schema.optionalKey(ResourceVersionsListSchema),
}).annotate({ description: 'An event type.' })

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const EventTypeList2Schema = Schema.Array(EventTypeSchema).annotate({
  description: 'An array of webhook events.',
})

export type EventTypeList2 = Schema.Schema.Type<typeof EventTypeList2Schema>

export const EventTypeListSchema = Schema.Struct({
  event_types: Schema.optionalKey(EventTypeList2Schema),
}).annotate({ description: 'A list of webhook events.' })

export type EventTypeList = Schema.Schema.Type<typeof EventTypeListSchema>

export const DefinitionsEventTypeListSchema = Schema.Array(EventTypeSchema)
  .check(Schema.isMaxLength(500))
  .annotate({
    description:
      'An array of events to which to subscribe your webhook. To subscribe to all events, including events as they are added, specify the asterisk wild card. To replace the `event_types` array, specify the asterisk wild card. To list all supported events, <a href="#event-type_list">list available events</a>.',
    readOnly: false,
  })

export type DefinitionsEventTypeList = Schema.Schema.Type<typeof DefinitionsEventTypeListSchema>

export const DefinitionsLinkDescriptionListSchema = Schema.Array(LinkDescriptionSchema).annotate({
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links/).',
  readOnly: true,
})

export type DefinitionsLinkDescriptionList = Schema.Schema.Type<
  typeof DefinitionsLinkDescriptionListSchema
>

export const WebhookSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the webhook.', readOnly: true }),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      'The URL that is configured to listen on `localhost` for incoming `POST` notification messages that contain event information.',
    readOnly: false,
  }),
  event_types: DefinitionsEventTypeListSchema,
  links: Schema.optionalKey(DefinitionsLinkDescriptionListSchema),
}).annotate({ description: 'One or more webhook objects.' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookList2Schema = Schema.Array(WebhookSchema).annotate({
  description: 'An array of webhooks.',
})

export type WebhookList2 = Schema.Schema.Type<typeof WebhookList2Schema>

export const WebhookListSchema = Schema.Struct({
  webhooks: Schema.optionalKey(WebhookList2Schema),
}).annotate({ description: 'A list of webhooks.' })

export type WebhookList = Schema.Schema.Type<typeof WebhookListSchema>

export const WebhooksLookupSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the webhook lookup.', readOnly: true }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^(?!\d+$)\w+\S+/),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The application client ID.', readOnly: true }),
  ),
  links: Schema.optionalKey(DefinitionsLinkDescriptionListSchema),
}).annotate({ description: 'The webhook lookup details.' })

export type WebhooksLookup = Schema.Schema.Type<typeof WebhooksLookupSchema>

export const WebhooksLookupListSchema = Schema.Array(WebhooksLookupSchema).annotate({
  description: 'An array of webhook lookups.',
})

export type WebhooksLookupList = Schema.Schema.Type<typeof WebhooksLookupListSchema>

export const WebhookLookupListSchema = Schema.Struct({
  webhooks_lookups: Schema.optionalKey(WebhooksLookupListSchema),
}).annotate({ description: 'A list of webhook lookups.' })

export type WebhookLookupList = Schema.Schema.Type<typeof WebhookLookupListSchema>

export const ErrorSchema = Schema.Unknown

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorDetails2Schema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the field that caused the error.' }),
  ),
  location: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('body'))).annotate({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  }),
  issue: Schema.String.annotate({
    description: 'The unique, fine-grained application-level error code.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
    }),
  ),
}).annotate({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails2 = Schema.Schema.Type<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = Schema.Array(ErrorDetails2Schema).annotate({
  description: 'An array of additional details about the error.',
})

export type ErrorDetailsList = Schema.Schema.Type<typeof ErrorDetailsListSchema>

export const Error2Schema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The human-readable, unique name of the error.' }),
  message: Schema.String.annotate({ description: 'The message that describes the error.' }),
  debug_id: Schema.String.annotate({
    description: 'The PayPal internal ID. Used for correlation purposes.',
  }),
  information_link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The information link, or URI, that shows detailed information about this error for the developer.',
      readOnly: true,
    }),
  ),
  details: Schema.optionalKey(ErrorDetailsListSchema),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({ description: 'The error details.' })

export type Error2 = Schema.Schema.Type<typeof Error2Schema>

export const ErrorLocationSchema = Schema.Literals(['body', 'path', 'query'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('body')))
  .annotate({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })

export type ErrorLocation = Schema.Schema.Type<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the field that caused the error.' }),
  ),
  location: Schema.optionalKey(ErrorLocationSchema),
  issue: Schema.String.annotate({
    description: 'The unique, fine-grained application-level error code.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
    }),
  ),
}).annotate({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails = Schema.Schema.Type<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = Schema.Struct({
  href: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 20000, {
      expected: 'a string of at most 20000 characters',
    }),
  ).annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description:
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  }),
  method: Schema.optionalKey(
    Schema.Literals(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']).annotate({
      description: 'The HTTP method required to make the related call.',
    }),
  ),
}).annotate({
  description:
    'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
})

export type ErrorLinkDescription = Schema.Schema.Type<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('INVALID_REQUEST')),
  message: Schema.optionalKey(
    Schema.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
})

export type Error400 = Schema.Schema.Type<typeof Error400Schema>

export const Error401Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('AUTHENTICATION_FAILURE')),
  message: Schema.optionalKey(
    Schema.Literal(
      'Authentication failed due to missing authorization header, or invalid authentication credentials.',
    ),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
})

export type Error401 = Schema.Schema.Type<typeof Error401Schema>

export const Error403Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('NOT_AUTHORIZED')),
  message: Schema.optionalKey(
    Schema.Literal('Authorization failed due to insufficient permissions.'),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The client is not authorized to access this resource, although it may have valid credentials. ',
})

export type Error403 = Schema.Schema.Type<typeof Error403Schema>

export const Error404Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('RESOURCE_NOT_FOUND')),
  message: Schema.optionalKey(Schema.Literal('The specified resource does not exist.')),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
})

export type Error404 = Schema.Schema.Type<typeof Error404Schema>

export const Error409Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('RESOURCE_CONFLICT')),
  message: Schema.optionalKey(
    Schema.Literal('The server has detected a conflict while processing this request.'),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({ description: 'The server has detected a conflict while processing this request.' })

export type Error409 = Schema.Schema.Type<typeof Error409Schema>

export const Error415Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('UNSUPPORTED_MEDIA_TYPE')),
  message: Schema.optionalKey(
    Schema.Literal("The server does not support the request payload's media type."),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({ description: "The server does not support the request payload's media type." })

export type Error415 = Schema.Schema.Type<typeof Error415Schema>

export const Error422Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('UNPROCESSABLE_ENTITY')),
  message: Schema.optionalKey(
    Schema.Literal(
      'The requested action could not be performed, semantically incorrect, or failed business validation.',
    ),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
})

export type Error422 = Schema.Schema.Type<typeof Error422Schema>

export const Error500Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('INTERNAL_SERVER_ERROR')),
  message: Schema.optionalKey(Schema.Literal('An internal server error occurred.')),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  jsonSchemaExamples: [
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
})

export type Error500 = Schema.Schema.Type<typeof Error500Schema>

export const Error503Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('SERVICE_UNAVAILABLE')),
  message: Schema.optionalKey(Schema.Literal('Service Unavailable.')),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  jsonSchemaExamples: [
    {
      name: 'SERVICE_UNAVAILABLE',
      message: 'Service Unavailable.',
      debug_id: '90957fca61718',
      information_link:
        'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
    },
  ],
})

export type Error503 = Schema.Schema.Type<typeof Error503Schema>

export const ErrorTypeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID for the webhook error type.', readOnly: true }),
  ),
  name: Schema.String.annotate({ description: 'The unique error type name.', readOnly: false }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable description of the error type.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The type of webhook error that occurred.' })

export type ErrorType = Schema.Schema.Type<typeof ErrorTypeSchema>

export const WebhookIdsSchema = Schema.String.annotate({
  description: 'The ID of the webhook event notification to resend.',
})

export type WebhookIds = Schema.Schema.Type<typeof WebhookIdsSchema>

export const WebhookIdsListSchema = Schema.Array(WebhookIdsSchema)
  .check(Schema.isMaxLength(500))
  .annotate({ description: 'An array of webhook account IDs.' })

export type WebhookIdsList = Schema.Schema.Type<typeof WebhookIdsListSchema>

export const EventResendSchema = Schema.Struct({
  webhook_ids: Schema.optionalKey(WebhookIdsListSchema),
}).annotate({ description: 'Resends a webhook event notification, by ID.' })

export type EventResend = Schema.Schema.Type<typeof EventResendSchema>

export const PatchSchema = Schema.Struct({
  op: Schema.Literals(['add', 'remove', 'replace', 'move', 'copy', 'test']).annotate({
    description: 'The operation.',
  }),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The value to apply. The <code>remove</code> operation does not require a value.',
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
    }),
  ),
}).annotate({ description: 'The JSON patch object to apply partial updates to resources.' })

export type Patch = Schema.Schema.Type<typeof PatchSchema>

export const PatchRequestSchema = Schema.Array(PatchSchema).annotate({
  description: 'An array of JSON patch objects to apply partial updates to resources.',
})

export type PatchRequest = Schema.Schema.Type<typeof PatchRequestSchema>

export const SimulateEventSchema = Schema.Struct({
  webhook_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]+$/),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'The ID of the webhook. If omitted, the URL is required.',
      readOnly: false,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({
      description: 'The URL for the webhook endpoint. If omitted, the webhook ID is required.',
      readOnly: false,
    }),
  ),
  event_type: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9.]+$/),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description:
      'The event name. Specify one of the subscribed events. For each request, provide only one event.',
    readOnly: false,
  }),
  resource_version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for event type ex: 1.0/2.0 etc.',
      readOnly: false,
    }),
  ),
}).annotate({ description: 'Simulates a mock webhook event.' })

export type SimulateEvent = Schema.Schema.Type<typeof SimulateEventSchema>

export const SwaggerLinkDescriptionSchema = LinkDescriptionSchema

export type SwaggerLinkDescription = Schema.Schema.Type<typeof SwaggerLinkDescriptionSchema>

export const VerifyWebhookSignatureSchema = Schema.Struct({
  auth_algo: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9]+$/),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description:
      'The algorithm that PayPal uses to generate the signature and that you can use to verify the signature. Extract this value from the `PAYPAL-AUTH-ALGO` response header, which is received with the webhook notification.',
  }),
  cert_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description:
      'The X.509 public key certificate. Download the certificate from this URL and use it to verify the signature. Extract this value from the `PAYPAL-CERT-URL` response header, which is received with the webhook notification.',
  }),
  transmission_id: Schema.String.check(
    Schema.isPattern(/^(?!\d+$)\w+\S+/),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description:
      'The ID of the HTTP transmission. Contained in the `PAYPAL-TRANSMISSION-ID` header of the notification message.',
  }),
  transmission_sig: Schema.String.check(
    Schema.isPattern(/^(?!\d+$)\w+\S+/),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description:
      'The PayPal-generated asymmetric signature. Appears in the `PAYPAL-TRANSMISSION-SIG` header of the notification message.',
  }),
  transmission_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description:
      'The date and time of the HTTP transmission, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Appears in the `PAYPAL-TRANSMISSION-TIME` header of the notification message.',
  }),
  webhook_id: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9]+$/),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description: 'The ID of the webhook as configured in your Developer Portal account.',
  }),
  webhook_event: EventSchema,
}).annotate({ description: 'A verify webhook signature request.' })

export type VerifyWebhookSignature = Schema.Schema.Type<typeof VerifyWebhookSignatureSchema>

export const VerifyWebhookSignatureResponseSchema = Schema.Struct({
  verification_status: Schema.Literals(['SUCCESS', 'FAILURE']).annotate({
    description: 'The status of the signature verification.',
  }),
}).annotate({ description: 'The verify webhook signature response.' })

export type VerifyWebhookSignatureResponse = Schema.Schema.Type<
  typeof VerifyWebhookSignatureResponseSchema
>

export const AnchorTypeParamsSchema = Schema.Literals(['APPLICATION', 'ACCOUNT']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('APPLICATION')),
)
export const WebhookIdParamsSchema = Schema.String
export const WebhookLookupIdParamsSchema = Schema.String
export const PageSizeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const StartTimeParamsSchema = Schema.String
export const EndTimeParamsSchema = Schema.String
export const TransactionIdParamsSchema = Schema.String
export const EventTypeParamsSchema = Schema.String
export const EventIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9]+$/),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      anchor_type: Schema.Literals(['APPLICATION', 'ACCOUNT']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('APPLICATION')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookListSchema),
})

export const postV1NotificationsWebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebhookSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getV1NotificationsWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteV1NotificationsWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })),
})

export const patchV1NotificationsWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getV1NotificationsWebhooksWebhookIdEventTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })),
  response: Schema.toStandardSchemaV1(EventTypeListSchema),
})

export const getV1NotificationsWebhooksLookupHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WebhookLookupListSchema),
})

export const postV1NotificationsWebhooksLookupHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WebhooksLookupSchema),
})

export const getV1NotificationsWebhooksLookupWebhookLookupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_lookup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhooksLookupSchema),
})

export const deleteV1NotificationsWebhooksLookupWebhookLookupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_lookup_id: Schema.String })),
})

export const postV1NotificationsVerifyWebhookSignatureHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VerifyWebhookSignatureSchema),
  response: Schema.toStandardSchemaV1(VerifyWebhookSignatureResponseSchema),
})

export const getV1NotificationsWebhooksEventTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EventTypeListSchema),
})

export const getV1NotificationsWebhooksEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      start_time: Schema.optionalKey(Schema.String),
      end_time: Schema.optionalKey(Schema.String),
      transaction_id: Schema.optionalKey(Schema.String),
      event_type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventListSchema),
})

export const getV1NotificationsWebhooksEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const postV1NotificationsWebhooksEventsEventIdResendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EventResendSchema),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const postV1NotificationsSimulateEventHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimulateEventSchema),
  response: Schema.toStandardSchemaV1(EventSchema),
})
