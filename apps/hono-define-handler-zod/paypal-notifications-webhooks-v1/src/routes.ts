import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EventVersionSchema = z
  .string()
  .regex(/^([0-9]+.[0-9]+)$/)
  .meta({ description: 'The event version in the webhook notification.', deprecated: true })

export type EventVersion = z.infer<typeof EventVersionSchema>

export const ResourceVersionSchema = z
  .string()
  .regex(/^([0-9]+.[0-9]+)$/)
  .meta({ description: 'The resource version in the webhook notification.' })

export type ResourceVersion = z.infer<typeof ResourceVersionSchema>

export const ResourceSchema = z
  .any()
  .meta({
    description: 'The resource that triggered the webhook event notification.',
    readOnly: true,
  })

export type Resource = z.infer<typeof ResourceSchema>

export const LinkDescriptionSchema = z
  .object({
    href: z
      .string()
      .meta({
        description:
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      }),
    rel: z
      .string()
      .meta({
        description:
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      }),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'])
      .meta({ description: 'The HTTP method required to make the related call.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
  })

export type LinkDescription = z.infer<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .meta({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  })

export type LinkDescriptionList = z.infer<typeof LinkDescriptionListSchema>

export const EventSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The ID of the webhook event notification.', readOnly: true })
      .exactOptional(),
    create_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the webhook event notification was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The name of the resource related to the webhook notification event.',
        readOnly: true,
      })
      .exactOptional(),
    event_version: EventVersionSchema.exactOptional(),
    event_type: z
      .string()
      .meta({
        description: 'The event that triggered the webhook event notification.',
        readOnly: true,
      })
      .exactOptional(),
    summary: z
      .string()
      .meta({ description: 'A summary description for the event notification.', readOnly: true })
      .exactOptional(),
    resource_version: ResourceVersionSchema.exactOptional(),
    resource: ResourceSchema.exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'A webhook event notification.' })

export type Event = z.infer<typeof EventSchema>

export const EventList2Schema = z
  .array(EventSchema)
  .meta({ description: 'An array of webhooks events.' })

export type EventList2 = z.infer<typeof EventList2Schema>

export const EventListSchema = z
  .object({
    events: EventList2Schema.exactOptional(),
    count: z
      .int()
      .meta({
        description:
          'The number of items in each range of results. Note that the response might have fewer items than the requested `page_size` value.',
      })
      .exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'A list of webhooks events.' })

export type EventList = z.infer<typeof EventListSchema>

export const ResourceVersionsSchema = z
  .string()
  .meta({ description: 'The ID for an event type. For example, `1.0` or `2.0`.' })

export type ResourceVersions = z.infer<typeof ResourceVersionsSchema>

export const ResourceVersionsListSchema = z
  .array(ResourceVersionsSchema)
  .meta({ description: 'Identifier for the event type example: 1.0/2.0 etc.', readOnly: true })

export type ResourceVersionsList = z.infer<typeof ResourceVersionsListSchema>

export const EventTypeSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The unique event name.<blockquote><strong>Note:</strong> To subscribe to all events, including events as they are added, specify an `*` as the value to represent a wildcard.</blockquote>',
        readOnly: false,
      }),
    description: z
      .string()
      .meta({ description: 'A human-readable description of the event.', readOnly: true })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of a webhook event.', readOnly: true })
      .exactOptional(),
    resource_versions: ResourceVersionsListSchema.exactOptional(),
  })
  .meta({ description: 'An event type.' })

export type EventType = z.infer<typeof EventTypeSchema>

export const EventTypeList2Schema = z
  .array(EventTypeSchema)
  .meta({ description: 'An array of webhook events.' })

export type EventTypeList2 = z.infer<typeof EventTypeList2Schema>

export const EventTypeListSchema = z
  .object({ event_types: EventTypeList2Schema.exactOptional() })
  .meta({ description: 'A list of webhook events.' })

export type EventTypeList = z.infer<typeof EventTypeListSchema>

export const DefinitionsEventTypeListSchema = z
  .array(EventTypeSchema)
  .max(500)
  .meta({
    description:
      'An array of events to which to subscribe your webhook. To subscribe to all events, including events as they are added, specify the asterisk wild card. To replace the `event_types` array, specify the asterisk wild card. To list all supported events, <a href="#event-type_list">list available events</a>.',
    readOnly: false,
  })

export type DefinitionsEventTypeList = z.infer<typeof DefinitionsEventTypeListSchema>

export const DefinitionsLinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .meta({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links/).',
    readOnly: true,
  })

export type DefinitionsLinkDescriptionList = z.infer<typeof DefinitionsLinkDescriptionListSchema>

export const WebhookSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the webhook.', readOnly: true }).exactOptional(),
    url: z
      .url()
      .max(2048)
      .meta({
        description:
          'The URL that is configured to listen on `localhost` for incoming `POST` notification messages that contain event information.',
        readOnly: false,
      }),
    event_types: DefinitionsEventTypeListSchema,
    links: DefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'One or more webhook objects.' })

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhookList2Schema = z
  .array(WebhookSchema)
  .meta({ description: 'An array of webhooks.' })

export type WebhookList2 = z.infer<typeof WebhookList2Schema>

export const WebhookListSchema = z
  .object({ webhooks: WebhookList2Schema.exactOptional() })
  .meta({ description: 'A list of webhooks.' })

export type WebhookList = z.infer<typeof WebhookListSchema>

export const WebhooksLookupSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The ID of the webhook lookup.', readOnly: true })
      .exactOptional(),
    client_id: z
      .string()
      .regex(/^(?!\d+$)\w+\S+/)
      .max(128)
      .meta({ description: 'The application client ID.', readOnly: true })
      .exactOptional(),
    links: DefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The webhook lookup details.' })

export type WebhooksLookup = z.infer<typeof WebhooksLookupSchema>

export const WebhooksLookupListSchema = z
  .array(WebhooksLookupSchema)
  .meta({ description: 'An array of webhook lookups.' })

export type WebhooksLookupList = z.infer<typeof WebhooksLookupListSchema>

export const WebhookLookupListSchema = z
  .object({ webhooks_lookups: WebhooksLookupListSchema.exactOptional() })
  .meta({ description: 'A list of webhook lookups.' })

export type WebhookLookupList = z.infer<typeof WebhookLookupListSchema>

export const ErrorSchema = z.any()

export type Error = z.infer<typeof ErrorSchema>

export const ErrorDetails2Schema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the field that caused the error.' })
      .exactOptional(),
    location: z
      .string()
      .default('body')
      .meta({
        description:
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
      })
      .exactOptional(),
    issue: z
      .string()
      .meta({ description: 'The unique, fine-grained application-level error code.' }),
    description: z
      .string()
      .meta({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails2 = z.infer<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = z
  .array(ErrorDetails2Schema)
  .meta({ description: 'An array of additional details about the error.' })

export type ErrorDetailsList = z.infer<typeof ErrorDetailsListSchema>

export const Error2Schema = z
  .object({
    name: z.string().meta({ description: 'The human-readable, unique name of the error.' }),
    message: z.string().meta({ description: 'The message that describes the error.' }),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    information_link: z
      .string()
      .meta({
        description:
          'The information link, or URI, that shows detailed information about this error for the developer.',
        readOnly: true,
      })
      .exactOptional(),
    details: ErrorDetailsListSchema.exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The error details.' })

export type Error2 = z.infer<typeof Error2Schema>

export const ErrorLocationSchema = z
  .enum(['body', 'path', 'query'])
  .default('body')
  .meta({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })

export type ErrorLocation = z.infer<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the field that caused the error.' })
      .exactOptional(),
    location: ErrorLocationSchema.exactOptional(),
    issue: z
      .string()
      .meta({ description: 'The unique, fine-grained application-level error code.' }),
    description: z
      .string()
      .meta({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = z
  .object({
    href: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(20000)
      .meta({
        description:
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      }),
    rel: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(100)
      .meta({
        description:
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      }),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
      .meta({ description: 'The HTTP method required to make the related call.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  })

export type ErrorLinkDescription = z.infer<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = z
  .object({
    name: z.literal('INVALID_REQUEST').exactOptional(),
    message: z
      .literal('Request is not well-formed, syntactically incorrect, or violates schema.')
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request is not well-formed, syntactically incorrect, or violates schema.' })

export type Error400 = z.infer<typeof Error400Schema>

export const Error401Schema = z
  .object({
    name: z.literal('AUTHENTICATION_FAILURE').exactOptional(),
    message: z
      .literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      )
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  })

export type Error401 = z.infer<typeof Error401Schema>

export const Error403Schema = z
  .object({
    name: z.literal('NOT_AUTHORIZED').exactOptional(),
    message: z.literal('Authorization failed due to insufficient permissions.').exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  })

export type Error403 = z.infer<typeof Error403Schema>

export const Error404Schema = z
  .object({
    name: z.literal('RESOURCE_NOT_FOUND').exactOptional(),
    message: z.literal('The specified resource does not exist.').exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  })

export type Error404 = z.infer<typeof Error404Schema>

export const Error409Schema = z
  .object({
    name: z.literal('RESOURCE_CONFLICT').exactOptional(),
    message: z
      .literal('The server has detected a conflict while processing this request.')
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The server has detected a conflict while processing this request.' })

export type Error409 = z.infer<typeof Error409Schema>

export const Error415Schema = z
  .object({
    name: z.literal('UNSUPPORTED_MEDIA_TYPE').exactOptional(),
    message: z
      .literal("The server does not support the request payload's media type.")
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: "The server does not support the request payload's media type." })

export type Error415 = z.infer<typeof Error415Schema>

export const Error422Schema = z
  .object({
    name: z.literal('UNPROCESSABLE_ENTITY').exactOptional(),
    message: z
      .literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      )
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  })

export type Error422 = z.infer<typeof Error422Schema>

export const Error500Schema = z
  .object({
    name: z.literal('INTERNAL_SERVER_ERROR').exactOptional(),
    message: z.literal('An internal server error occurred.').exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error500 = z.infer<typeof Error500Schema>

export const Error503Schema = z
  .object({
    name: z.literal('SERVICE_UNAVAILABLE').exactOptional(),
    message: z.literal('Service Unavailable.').exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error503 = z.infer<typeof Error503Schema>

export const ErrorTypeSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The ID for the webhook error type.', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'The unique error type name.', readOnly: false }),
    description: z
      .string()
      .meta({ description: 'A human-readable description of the error type.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The type of webhook error that occurred.' })

export type ErrorType = z.infer<typeof ErrorTypeSchema>

export const WebhookIdsSchema = z
  .string()
  .meta({ description: 'The ID of the webhook event notification to resend.' })

export type WebhookIds = z.infer<typeof WebhookIdsSchema>

export const WebhookIdsListSchema = z
  .array(WebhookIdsSchema)
  .max(500)
  .meta({ description: 'An array of webhook account IDs.' })

export type WebhookIdsList = z.infer<typeof WebhookIdsListSchema>

export const EventResendSchema = z
  .object({ webhook_ids: WebhookIdsListSchema.exactOptional() })
  .meta({ description: 'Resends a webhook event notification, by ID.' })

export type EventResend = z.infer<typeof EventResendSchema>

export const PatchSchema = z
  .object({
    op: z
      .enum(['add', 'remove', 'replace', 'move', 'copy', 'test'])
      .meta({ description: 'The operation.' }),
    path: z
      .string()
      .meta({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      })
      .exactOptional(),
    value: z
      .string()
      .nullable()
      .meta({
        description:
          'The value to apply. The <code>remove</code> operation does not require a value.',
      })
      .exactOptional(),
    from: z
      .string()
      .meta({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The JSON patch object to apply partial updates to resources.' })

export type Patch = z.infer<typeof PatchSchema>

export const PatchRequestSchema = z
  .array(PatchSchema)
  .meta({ description: 'An array of JSON patch objects to apply partial updates to resources.' })

export type PatchRequest = z.infer<typeof PatchRequestSchema>

export const SimulateEventSchema = z
  .object({
    webhook_id: z
      .string()
      .regex(/^[a-zA-Z0-9]+$/)
      .max(50)
      .meta({
        description: 'The ID of the webhook. If omitted, the URL is required.',
        readOnly: false,
      })
      .exactOptional(),
    url: z
      .url()
      .max(2048)
      .meta({
        description: 'The URL for the webhook endpoint. If omitted, the webhook ID is required.',
        readOnly: false,
      })
      .exactOptional(),
    event_type: z
      .string()
      .regex(/^[a-zA-Z0-9.]+$/)
      .max(50)
      .meta({
        description:
          'The event name. Specify one of the subscribed events. For each request, provide only one event.',
        readOnly: false,
      }),
    resource_version: z
      .string()
      .meta({ description: 'The identifier for event type ex: 1.0/2.0 etc.', readOnly: false })
      .exactOptional(),
  })
  .meta({ description: 'Simulates a mock webhook event.' })

export type SimulateEvent = z.infer<typeof SimulateEventSchema>

export const SwaggerLinkDescriptionSchema = LinkDescriptionSchema

export type SwaggerLinkDescription = z.infer<typeof SwaggerLinkDescriptionSchema>

export const VerifyWebhookSignatureSchema = z
  .object({
    auth_algo: z
      .string()
      .regex(/^[a-zA-Z0-9]+$/)
      .max(100)
      .meta({
        description:
          'The algorithm that PayPal uses to generate the signature and that you can use to verify the signature. Extract this value from the `PAYPAL-AUTH-ALGO` response header, which is received with the webhook notification.',
      }),
    cert_url: z
      .url()
      .max(500)
      .meta({
        description:
          'The X.509 public key certificate. Download the certificate from this URL and use it to verify the signature. Extract this value from the `PAYPAL-CERT-URL` response header, which is received with the webhook notification.',
      }),
    transmission_id: z
      .string()
      .regex(/^(?!\d+$)\w+\S+/)
      .max(50)
      .meta({
        description:
          'The ID of the HTTP transmission. Contained in the `PAYPAL-TRANSMISSION-ID` header of the notification message.',
      }),
    transmission_sig: z
      .string()
      .regex(/^(?!\d+$)\w+\S+/)
      .max(500)
      .meta({
        description:
          'The PayPal-generated asymmetric signature. Appears in the `PAYPAL-TRANSMISSION-SIG` header of the notification message.',
      }),
    transmission_time: z.iso
      .datetime({ offset: true })
      .max(100)
      .meta({
        description:
          'The date and time of the HTTP transmission, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Appears in the `PAYPAL-TRANSMISSION-TIME` header of the notification message.',
      }),
    webhook_id: z
      .string()
      .regex(/^[a-zA-Z0-9]+$/)
      .max(50)
      .meta({
        description: 'The ID of the webhook as configured in your Developer Portal account.',
      }),
    webhook_event: EventSchema,
  })
  .meta({ description: 'A verify webhook signature request.' })

export type VerifyWebhookSignature = z.infer<typeof VerifyWebhookSignatureSchema>

export const VerifyWebhookSignatureResponseSchema = z
  .object({
    verification_status: z
      .enum(['SUCCESS', 'FAILURE'])
      .meta({ description: 'The status of the signature verification.' }),
  })
  .meta({ description: 'The verify webhook signature response.' })

export type VerifyWebhookSignatureResponse = z.infer<typeof VerifyWebhookSignatureResponseSchema>

export const AnchorTypeParamsSchema = z.enum(['APPLICATION', 'ACCOUNT']).default('APPLICATION')
export const WebhookIdParamsSchema = z.string()
export const WebhookLookupIdParamsSchema = z.string()
export const PageSizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(10)
export const StartTimeParamsSchema = z.string()
export const EndTimeParamsSchema = z.string()
export const TransactionIdParamsSchema = z.string()
export const EventTypeParamsSchema = z.string()
export const EventIdParamsSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]+$/)
  .max(50)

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
  query: z.object({
    anchor_type: z.enum(['APPLICATION', 'ACCOUNT']).default('APPLICATION').exactOptional(),
  }),
  response: WebhookListSchema,
})

export const postV1NotificationsWebhooksHandler = defineHandler({
  json: WebhookSchema,
  response: WebhookSchema,
})

export const getV1NotificationsWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string() }),
  response: WebhookSchema,
})

export const deleteV1NotificationsWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string() }),
})

export const patchV1NotificationsWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string() }),
  json: PatchRequestSchema,
  response: WebhookSchema,
})

export const getV1NotificationsWebhooksWebhookIdEventTypesHandler = defineHandler({
  param: z.object({ webhook_id: z.string() }),
  response: EventTypeListSchema,
})

export const getV1NotificationsWebhooksLookupHandler = defineHandler({
  response: WebhookLookupListSchema,
})

export const postV1NotificationsWebhooksLookupHandler = defineHandler({
  response: WebhooksLookupSchema,
})

export const getV1NotificationsWebhooksLookupWebhookLookupIdHandler = defineHandler({
  param: z.object({ webhook_lookup_id: z.string() }),
  response: WebhooksLookupSchema,
})

export const deleteV1NotificationsWebhooksLookupWebhookLookupIdHandler = defineHandler({
  param: z.object({ webhook_lookup_id: z.string() }),
})

export const postV1NotificationsVerifyWebhookSignatureHandler = defineHandler({
  json: VerifyWebhookSignatureSchema,
  response: VerifyWebhookSignatureResponseSchema,
})

export const getV1NotificationsWebhooksEventTypesHandler = defineHandler({
  response: EventTypeListSchema,
})

export const getV1NotificationsWebhooksEventsHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    start_time: z.string().exactOptional(),
    end_time: z.string().exactOptional(),
    transaction_id: z.string().exactOptional(),
    event_type: z.string().exactOptional(),
  }),
  response: EventListSchema,
})

export const getV1NotificationsWebhooksEventsEventIdHandler = defineHandler({
  param: z.object({
    event_id: z
      .string()
      .regex(/^[a-zA-Z0-9]+$/)
      .max(50),
  }),
  response: EventSchema,
})

export const postV1NotificationsWebhooksEventsEventIdResendHandler = defineHandler({
  param: z.object({
    event_id: z
      .string()
      .regex(/^[a-zA-Z0-9]+$/)
      .max(50),
  }),
  json: EventResendSchema,
  response: EventSchema,
})

export const postV1NotificationsSimulateEventHandler = defineHandler({
  json: SimulateEventSchema,
  response: EventSchema,
})
