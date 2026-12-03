import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const PhoneSchema = z
  .object({
    country_code: z
      .string()
      .regex(/^[0-9]{1,3}?$/)
      .min(1)
      .max(3)
      .meta({
        description:
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
    national_number: z
      .string()
      .regex(/^[0-9]{1,14}?$/)
      .min(1)
      .max(14)
      .meta({
        description:
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
    extension_number: z
      .string()
      .regex(/^[0-9]{1,15}?$/)
      .min(1)
      .max(15)
      .meta({ description: 'The extension number.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  })
  .meta({ ref: 'phone' })

export type Phone = z.infer<typeof PhoneSchema>

export const AlternateNotificationMethodSchema = z
  .object({
    phone: PhoneSchema.meta({
      description: 'The mobile phone number of the receiver.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Captures additional notification modes to reach out to the receiver regarding this payment.',
  })
  .meta({ ref: 'alternate_notification_method' })

export type AlternateNotificationMethod = z.infer<typeof AlternateNotificationMethodSchema>

export const ApplicationContextSchema = z
  .object({
    social_feed_privacy: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(15)
      .default('PRIVATE')
      .meta({
        description:
          "This attribute controls the privacy of a payout transaction in recipient’s feed. PUBLIC, FRIENDS_ONLY & PRIVATE are the values that can be used. PUBLIC - The payment displays on the recipient's public Venmo feed. FRIENDS_ONLY - The payment displays only to the recipient's Venmo friends. PRIVATE - The payment displays only on the recipient's personal feed. Defaults to `PRIVATE` if left blank.",
      })
      .exactOptional(),
    holler_url: z
      .url()
      .min(1)
      .max(1000)
      .meta({
        description:
          'Link to a Holler sticker. For Venmo recipients, the sticker displays with the payout message. The maximum URL length is 151.',
        deprecated: true,
      })
      .exactOptional(),
    logo_url: z
      .url()
      .min(0)
      .max(1000)
      .meta({
        description:
          "Link to a logo that displays as the sender's profile image in the recipient's Venmo feed. Used to add or update the business profile image. Max image size: 1024 x 1024 pixels. The image should be square and maximum URL length is 2000.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for Venmo transactions.' })
  .meta({ ref: 'application_context' })

export type ApplicationContext = z.infer<typeof ApplicationContextSchema>

export const BatchEnumSchema = z
  .enum(['DENIED', 'PENDING', 'PROCESSING', 'SUCCESS', 'CANCELED'])
  .meta({ description: 'The payouts status.' })
  .meta({ ref: 'batch_enum' })

export type BatchEnum = z.infer<typeof BatchEnumSchema>

export const SenderBatchHeaderSchema = z
  .object({
    sender_batch_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(256)
      .meta({
        description:
          'A sender-specified ID number. Tracks the payout in an accounting system.<blockquote><strong>Note:</strong> <p>PayPal does not process duplicate payouts. If you specify a <code>sender_batch_id</code> that was used in the last 30 days, the API rejects the request with an error message that shows the duplicate <code>sender_batch_id</code> and includes a HATEOAS link to the original payout with the same <code>sender_batch_id</code>.</p><p>If you receive an HTTP <code>5<i>nn</i></code> status code, you can safely retry the request with the same <code>sender_batch_id</code>. The API completes a payment only once for a <code>sender_batch_id</code> that is used within 30 days.</p></blockquote>',
      })
      .exactOptional(),
    recipient_type: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(13)
      .meta({
        description:
          'The ID type that identifies the recipient of the payment. For example, <code>EMAIL</code>.',
      })
      .exactOptional(),
    email_subject: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(255)
      .meta({
        description:
          'The subject line for the email that PayPal sends when payment for a payout item completes. The subject line is the same for all recipients. Value is an alphanumeric string of up to 255 single-byte characters.',
      })
      .exactOptional(),
    email_message: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(1000)
      .meta({
        description:
          'The email message that PayPal sends when the payout item completes. The message is the same for all recipients.',
      })
      .exactOptional(),
    note: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(1000)
      .meta({
        description:
          'The payouts and item-level notes are concatenated in the email. The maximum combined length of the notes is 1000 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The sender-provided payout header for a payout request.' })
  .meta({ ref: 'sender_batch_header' })

export type SenderBatchHeader = z.infer<typeof SenderBatchHeaderSchema>

export const CurrencySchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/).',
      }),
    value: z
      .string()
      .meta({
        description:
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency codes - ISO 4217](https://www.iso.org/iso-4217-currency-codes.html).',
      }),
  })
  .meta({
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  })
  .meta({ ref: 'currency' })

export type Currency = z.infer<typeof CurrencySchema>

export const LanguageSchema = z
  .string()
  .regex(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}))?$/)
  .min(2)
  .max(10)
  .meta({
    description:
      'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/docs/integration/direct/rest/country-codes/).',
  })
  .meta({ ref: 'language' })

export type Language = z.infer<typeof LanguageSchema>

export const PurposeEnumSchema = z
  .enum([
    'AWARDS',
    'PRIZES',
    'DONATIONS',
    'GOODS',
    'SERVICES',
    'REBATES',
    'CASHBACK',
    'DISCOUNTS',
    'NON_GOODS_OR_SERVICES',
  ])
  .meta({ description: 'The purpose of the transaction.' })
  .meta({ ref: 'purpose_enum' })

export type PurposeEnum = z.infer<typeof PurposeEnumSchema>

export const PayoutItemRequestSchema = z
  .object({
    recipient_type: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(13)
      .meta({
        description:
          'The recipient type. Value is:<ul><li><p><code>EMAIL</code>. The unencrypted email. Value is a string of up to 127 single-byte characters.</p></li><li><p><code>PHONE</code>. The unencrypted phone number.</p><blockquote><strong>Note:</strong> The PayPal sandbox does not support the <code>PHONE</code> recipient type.</blockquote></li><li><p><code>PAYPAL_ID</code>. The encrypted PayPal account number.</p></li><li><p><code>USER_HANDLE</code>. User handle (or) Username associated with Venmo account.</p></li></ul><br/>If the <code>sender_batch_header</code> includes the <code>recipient_type</code> attribute, payout items use the <code>recipient_type</code> of the <code>sender_batch_header</code>, unless a payout item has its own <code>recipient_type</code> attribute. If the <code>sender_batch_header</code> omits the <code>recipient_type</code> attribute, each payout item must include its own <code>recipient_type</code> value.',
      })
      .exactOptional(),
    amount: CurrencySchema.meta({ description: 'The currency and amount to pay the receiver.' }),
    note: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(4000)
      .meta({
        description:
          'The sender-specified note for notifications. Supports up to 4000 ASCII characters and 1000 non-ASCII characters.',
      })
      .exactOptional(),
    receiver: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(127)
      .meta({
        description:
          'The receiver of the payment. Corresponds to the `recipient_type` value in the request. Max value of up to 127 single-byte characters.',
      }),
    sender_item_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(63)
      .meta({
        description: 'The sender-specified ID number. Tracks the payout in an accounting system.',
      })
      .exactOptional(),
    recipient_wallet: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(36)
      .default('PAYPAL')
      .meta({ description: 'The recipient wallet.' })
      .exactOptional(),
    alternate_notification_method: AlternateNotificationMethodSchema.meta({
      description:
        'Captures additional notification modes to reach out to the receiver regarding this payment.',
    }).exactOptional(),
    notification_language: LanguageSchema.meta({
      description:
        "The language in which to show the payout recipient's email message. Used only when the recipient does not have a PayPal account. If you omit the language or provide invalid language and the recipient does not have a PayPal account, the email message is sent in the language of the merchant's PayPal account.",
    }).exactOptional(),
    application_context: ApplicationContextSchema.meta({
      description: 'Metadata for accepting additional information from merchants to Venmo.',
    }).exactOptional(),
    purpose: PurposeEnumSchema.meta({
      description: 'The purpose of the transaction.',
    }).exactOptional(),
  })
  .meta({ description: 'The sender-created payout to a recipient.' })
  .meta({ ref: 'payout_item_request' })

export type PayoutItemRequest = z.infer<typeof PayoutItemRequestSchema>

export const PayoutItemRequestListSchema = z
  .array(PayoutItemRequestSchema)
  .min(1)
  .max(15000)
  .meta({ description: 'An array of individual payout items.' })
  .meta({ ref: 'payout_item_request_list' })

export type PayoutItemRequestList = z.infer<typeof PayoutItemRequestListSchema>

export const CreatePayoutRequestSchema = z
  .object({
    sender_batch_header: SenderBatchHeaderSchema.meta({
      description: 'The sender-provided payout header for a payout request.',
    }),
    items: PayoutItemRequestListSchema,
  })
  .meta({ description: 'The create payout request.' })
  .meta({ ref: 'create_payout_request' })

export type CreatePayoutRequest = z.infer<typeof CreatePayoutRequestSchema>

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
  .meta({ ref: 'link_description' })

export type LinkDescription = z.infer<typeof LinkDescriptionSchema>

export const DefinitionsLinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(1)
  .max(15000)
  .meta({
    description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    readOnly: true,
  })
  .meta({ ref: 'definitions-link_description_list' })

export type DefinitionsLinkDescriptionList = z.infer<typeof DefinitionsLinkDescriptionListSchema>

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
  .meta({ ref: 'error_details-2' })

export type ErrorDetails2 = z.infer<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = z
  .array(ErrorDetails2Schema)
  .meta({ description: 'An array of additional details about the error.' })
  .meta({ ref: 'error_details_list' })

export type ErrorDetailsList = z.infer<typeof ErrorDetailsListSchema>

export const LinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .meta({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  })
  .meta({ ref: 'link_description_list' })

export type LinkDescriptionList = z.infer<typeof LinkDescriptionListSchema>

export const ErrorSchema = z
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
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorLocationSchema = z
  .enum(['body', 'path', 'query'])
  .default('body')
  .meta({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })
  .meta({ ref: 'error_location' })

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
  .meta({ ref: 'error_details' })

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
  .meta({ ref: 'error_link_description' })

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
  .meta({ ref: 'error_400' })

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
  .meta({ ref: 'error_401' })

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
  .meta({ ref: 'error_403' })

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
  .meta({ ref: 'error_404' })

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
  .meta({ ref: 'error_409' })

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
  .meta({ ref: 'error_415' })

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
  .meta({ ref: 'error_422' })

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
  .meta({ ref: 'error_500' })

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
  .meta({ ref: 'error_503' })

export type Error503 = z.infer<typeof Error503Schema>

export const ErrorDefaultSchema = z
  .xor([
    Error400Schema,
    Error401Schema,
    Error403Schema,
    Error404Schema,
    Error409Schema,
    Error415Schema,
    Error422Schema,
    Error500Schema,
    Error503Schema,
  ])
  .meta({ description: 'The default error response.' })
  .meta({ ref: 'error_default' })

export type ErrorDefault = z.infer<typeof ErrorDefaultSchema>

export const FundingSourceSchema = z
  .literal('BALANCE')
  .meta({ description: 'Identifies a funding source type.' })
  .meta({ ref: 'funding_source' })

export type FundingSource = z.infer<typeof FundingSourceSchema>

export const NameSchema = z
  .object({
    prefix: z
      .string()
      .max(140)
      .meta({ description: "The prefix, or title, to the party's name." })
      .exactOptional(),
    given_name: z
      .string()
      .max(140)
      .meta({ description: "When the party is a person, the party's given, or first, name." })
      .exactOptional(),
    surname: z
      .string()
      .max(140)
      .meta({
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      })
      .exactOptional(),
    middle_name: z
      .string()
      .max(140)
      .meta({
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      })
      .exactOptional(),
    suffix: z
      .string()
      .max(140)
      .meta({ description: "The suffix for the party's name." })
      .exactOptional(),
    alternate_full_name: z
      .string()
      .max(300)
      .meta({
        description:
          "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
      })
      .exactOptional(),
    full_name: z
      .string()
      .max(300)
      .meta({ description: "When the party is a person, the party's full name." })
      .exactOptional(),
  })
  .meta({ description: 'The name of the party.' })
  .meta({ ref: 'name' })

export type Name = z.infer<typeof NameSchema>

export const RecipientEnumSchema = z
  .enum(['EMAIL', 'PHONE', 'PAYPAL_ID'])
  .meta({ description: 'The ID type that identifies the payment receiver.' })
  .meta({ ref: 'recipient_enum' })

export type RecipientEnum = z.infer<typeof RecipientEnumSchema>

export const PayoutSenderBatchHeaderSchema = z
  .object({
    sender_batch_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(256)
      .meta({
        description:
          'The sender-specified ID number. Tracks the payout in an accounting system.<blockquote><strong>Note:</strong> <p>PayPal does not process duplicate payouts. If you specify a <code>sender_batch_id</code> that was used in the last 30 days, the API rejects the request with an error message that shows the duplicate <code>sender_batch_id</code> and includes a HATEOAS link to the original payout with the same <code>sender_batch_id</code>.</p><p>If you receive an HTTP <code>5<i>nn</i></code> status code, you can safely retry the request with the same <code>sender_batch_id</code>. The API completes a payment only once for a <code>sender_batch_id</code> that is used within 30 days.</p></blockquote>',
      })
      .exactOptional(),
    recipient_type: RecipientEnumSchema.exactOptional(),
    email_subject: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(255)
      .meta({
        description:
          'The subject line for the email that PayPal sends when payment for a payout item completes. The subject line is the same for all recipients. Value is an alphanumeric string with a maximum length of 255 single-byte characters.',
      })
      .exactOptional(),
    email_message: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(1000)
      .meta({
        description:
          'The email message that PayPal sends when the payout item completes. The message is the same for all recipients.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The sender-provided header for a payout request.' })
  .meta({ ref: 'payout_sender_batch_header' })

export type PayoutSenderBatchHeader = z.infer<typeof PayoutSenderBatchHeaderSchema>

export const PayoutHeaderSchema = z
  .object({
    payout_batch_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(30)
      .meta({ description: 'The PayPal-generated ID for a payout.' }),
    batch_status: BatchEnumSchema.meta({
      description:
        'The PayPal-generated payout status. If the payout passes preliminary checks, the status is `PENDING`.',
    }),
    time_created: z.iso
      .datetime({ offset: true })
      .min(0)
      .max(100)
      .meta({
        description:
          'The date and time when processing for the payout began, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      })
      .exactOptional(),
    sender_batch_header: PayoutSenderBatchHeaderSchema.meta({
      description: 'The original payout header, as provided by the payment sender.',
    }),
  })
  .meta({
    description:
      'The payout header that is returned in response to a payout header request. Shows details for an entire payout request.',
  })
  .meta({ ref: 'payout_header' })

export type PayoutHeader = z.infer<typeof PayoutHeaderSchema>

export const PayoutSchema = z
  .object({
    batch_header: PayoutHeaderSchema.meta({ description: 'The payout header.' }).exactOptional(),
    links: DefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The create payout response.' })
  .meta({ ref: 'payout' })

export type Payout = z.infer<typeof PayoutSchema>

export const PayoutBatchHeaderSchema = z
  .object({
    payout_batch_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(30)
      .meta({ description: 'The PayPal-generated ID for a payout.' }),
    batch_status: BatchEnumSchema.meta({
      description:
        'The PayPal-generated payout status. If the payout passes preliminary checks, the status is `PENDING`.',
    }),
    time_created: z.iso
      .datetime({ offset: true })
      .min(0)
      .max(100)
      .meta({
        description:
          'The date and time when processing for the payout began, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      })
      .exactOptional(),
    time_completed: z.iso
      .datetime({ offset: true })
      .min(0)
      .max(100)
      .meta({
        description:
          'The date and time when processing for the payout was completed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      })
      .exactOptional(),
    time_closed: z.iso
      .datetime({ offset: true })
      .min(0)
      .max(100)
      .meta({
        description:
          'The date and time when the payout was closed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). A payout is considered closed when all items in a batch are processed and the available balance from the temporary hold is released.',
      })
      .exactOptional(),
    sender_batch_header: PayoutSenderBatchHeaderSchema.meta({
      description: 'The original payout header, as provided by the payment sender.',
    }),
    funding_source: FundingSourceSchema.meta({
      description:
        'The ID to differentiate a PayPal balance-funded transaction from a PayPal treasury-funded transaction.',
    }).exactOptional(),
    amount: CurrencySchema.meta({
      description: 'The currency and total amount requested for the payouts.',
    }).exactOptional(),
    fees: CurrencySchema.meta({
      description:
        'The currency and amount of the total estimate for the applicable payouts fees. Initially, the fee is `0`. The fee is populated after the payout moves to the `PROCESSING` state.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The payout header that is returned in response to a payout header request. Shows details for an entire payout request.',
  })
  .meta({ ref: 'payout_batch_header' })

export type PayoutBatchHeader = z.infer<typeof PayoutBatchHeaderSchema>

export const TransactionEnumSchema = z
  .enum([
    'SUCCESS',
    'FAILED',
    'PENDING',
    'UNCLAIMED',
    'RETURNED',
    'ONHOLD',
    'BLOCKED',
    'REFUNDED',
    'REVERSED',
  ])
  .meta({
    description:
      'The item transaction status.<blockquote><strong>Note:</strong> For <code>POST/v1/payments/payouts-item/{payout_item_id}/cancel</code>, the only possible <code>transaction_status</code> value is <code>RETURNED</code>.</blockquote>',
  })
  .meta({ ref: 'transaction_enum' })

export type TransactionEnum = z.infer<typeof TransactionEnumSchema>

export const RecipientWalletEnumSchema = z
  .enum(['PAYPAL', 'VENMO'])
  .default('PAYPAL')
  .meta({
    description:
      "The wallet where the recipient receives the payout. Payouts to Venmo recipients require a 'note' string and a US mobile phone number.",
  })
  .meta({ ref: 'recipient_wallet_enum' })

export type RecipientWalletEnum = z.infer<typeof RecipientWalletEnumSchema>

export const PayoutItemDetailSchema = z
  .object({
    recipient_type: RecipientEnumSchema.exactOptional(),
    amount: CurrencySchema.meta({
      description:
        'The currency and amount of payout item. Might be an integer for currencies like `JPY` that are not typically fractional or a decimal fraction for currencies like `TND` that are subdivided into thousandths. For the required number of decimal places for a currency code, see [Currency codes - ISO 4217](https://www.iso.org/iso-4217-currency-codes.html).',
    }),
    note: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(4000)
      .meta({
        description:
          'The sender-specified note for notifications. Supports up to 4000 ASCII characters and 1000 non-ASCII characters.',
      })
      .exactOptional(),
    receiver: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(127)
      .meta({
        description:
          'The receiver of the payment. Corresponds to the `recipient_type` value in the request.',
      }),
    sender_item_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(63)
      .meta({
        description: 'A sender-specified ID number. Tracks the payout in an accounting system.',
      })
      .exactOptional(),
    recipient_name: NameSchema.meta({
      description:
        'The name of the recipient where money is credited. For `UNCLAIMED` payments, the recipient name is populated after the payment is claimed.',
    }).exactOptional(),
    recipient_wallet: RecipientWalletEnumSchema.meta({
      description: 'The recipient wallet.',
    }).exactOptional(),
    purpose: PurposeEnumSchema.meta({
      description: 'The purpose of the transaction.',
    }).exactOptional(),
  })
  .meta({ description: 'The details for a sender-created payout to a single recipient.' })
  .meta({ ref: 'payout_item_detail' })

export type PayoutItemDetail = z.infer<typeof PayoutItemDetailSchema>

export const PayoutCurrencyConversionSchema = z
  .object({
    from_amount: CurrencySchema.meta({
      description: 'The amount that is converted from.',
    }).exactOptional(),
    to_amount: CurrencySchema.meta({
      description: 'The amount that is converted to.',
    }).exactOptional(),
    exchange_rate: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(30)
      .meta({ description: 'The exchange rate that is applied for this payout.' })
      .exactOptional(),
  })
  .meta({ description: 'The currency conversion resource.' })
  .meta({ ref: 'payout_currency_conversion' })

export type PayoutCurrencyConversion = z.infer<typeof PayoutCurrencyConversionSchema>

export const PayoutBatchItemsDefinitionsLinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(0)
  .max(15000)
  .meta({
    description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    readOnly: true,
  })
  .meta({ ref: 'payout_batch_items_definitions-link_description_list' })

export type PayoutBatchItemsDefinitionsLinkDescriptionList = z.infer<
  typeof PayoutBatchItemsDefinitionsLinkDescriptionListSchema
>

export const PayoutBatchItemsSchema = z
  .object({
    payout_item_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(30)
      .meta({
        description: 'The ID for the payout item. Viewable when you show details for a payout.',
      }),
    transaction_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(30)
      .meta({ description: 'The PayPal-generated ID for the transaction.' })
      .exactOptional(),
    activity_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(30)
      .meta({
        description:
          'The unique PayPal-generated common ID created to link sender side and receiver side transaction. Used for tracking.',
      })
      .exactOptional(),
    transaction_status: TransactionEnumSchema.exactOptional(),
    payout_item_fee: CurrencySchema.meta({
      description: 'The fee, in U.S. dollars.',
    }).exactOptional(),
    payout_batch_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(30)
      .meta({ description: 'The PayPal-generated ID for the payout.' }),
    payout_item: PayoutItemDetailSchema.meta({
      description: 'The sender-provided information for the payout item.',
    }),
    currency_conversion: PayoutCurrencyConversionSchema.meta({
      description: 'The currency conversion applicable for this payout item.',
    }).exactOptional(),
    time_processed: z.iso
      .datetime({ offset: true })
      .min(0)
      .max(100)
      .meta({
        description:
          'The date and time when this item was last processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      })
      .exactOptional(),
    errors: ErrorSchema.exactOptional(),
    links: PayoutBatchItemsDefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The payout item status and other details.' })
  .meta({ ref: 'payout_batch_items' })

export type PayoutBatchItems = z.infer<typeof PayoutBatchItemsSchema>

export const PayoutBatchItemsListSchema = z
  .array(PayoutBatchItemsSchema)
  .min(0)
  .max(15000)
  .meta({ description: 'An array of individual items.' })
  .meta({ ref: 'payout_batch_items_list' })

export type PayoutBatchItemsList = z.infer<typeof PayoutBatchItemsListSchema>

export const PayoutBatchDefinitionsLinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(0)
  .max(15000)
  .meta({
    description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    readOnly: true,
  })
  .meta({ ref: 'payout_batch_definitions-link_description_list' })

export type PayoutBatchDefinitionsLinkDescriptionList = z.infer<
  typeof PayoutBatchDefinitionsLinkDescriptionListSchema
>

export const PayoutBatchSchema = z
  .object({
    total_items: z
      .int()
      .min(0)
      .max(15000)
      .meta({ description: 'The total number of items in the full result list.' })
      .exactOptional(),
    total_pages: z
      .int()
      .min(0)
      .max(1000)
      .meta({ description: 'The total number of pages.' })
      .exactOptional(),
    batch_header: PayoutBatchHeaderSchema.meta({
      description: 'A payout header. Includes the generated payout status.',
    }).exactOptional(),
    items: PayoutBatchItemsListSchema.exactOptional(),
    links: PayoutBatchDefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The PayPal-generated batch status.' })
  .meta({ ref: 'payout_batch' })

export type PayoutBatch = z.infer<typeof PayoutBatchSchema>

export const PayoutItemDefinitionsLinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(0)
  .max(15000)
  .meta({
    description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    readOnly: true,
  })
  .meta({ ref: 'payout_item_definitions-link_description_list' })

export type PayoutItemDefinitionsLinkDescriptionList = z.infer<
  typeof PayoutItemDefinitionsLinkDescriptionListSchema
>

export const PayoutItemSchema = z
  .object({
    payout_item_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(30)
      .meta({
        description: 'The ID for the payout item. Visible when you show details for a payout.',
      }),
    transaction_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(30)
      .meta({ description: 'The PayPal-generated ID for the transaction.' })
      .exactOptional(),
    activity_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(30)
      .meta({
        description:
          'The unique PayPal-generated common ID that links the sender- and receiver-side transactions. Used for tracking.',
      })
      .exactOptional(),
    transaction_status: TransactionEnumSchema.exactOptional(),
    payout_item_fee: CurrencySchema.meta({
      description:
        'The estimate for the payout fee. Initially, the fee is `0`. The fee is populated after the item moves to the `PENDING` state',
    }).exactOptional(),
    payout_batch_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(30)
      .meta({ description: 'The PayPal-generated ID for the payout batch.' }),
    sender_batch_id: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(256)
      .meta({
        description:
          'A sender-specified ID. Tracks the payout in an accounting system. Should be unique within 30 days.',
      })
      .exactOptional(),
    payout_item: PayoutItemDetailSchema.meta({
      description: 'The sender-provided information for the payout item.',
    }),
    currency_conversion: PayoutCurrencyConversionSchema.meta({
      description: 'The currency conversion applicable for this payout item.',
    }).exactOptional(),
    time_processed: z.iso
      .datetime({ offset: true })
      .min(1)
      .max(100)
      .meta({
        description:
          'The date and time when this item was last processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      })
      .exactOptional(),
    errors: ErrorSchema.meta({ description: 'The error details.' }).exactOptional(),
    links: PayoutItemDefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({
    description:
      'The payout item status and other details. A <code>payout_item_id</code> helps you identify denied payments. If a payment is denied, you can use the <code>payout_item_id</code> to identify the payment even if it lacks a <code>transaction_id</code>.',
  })
  .meta({ ref: 'payout_item' })

export type PayoutItem = z.infer<typeof PayoutItemSchema>

export const PaypalRequestIdParamsSchema = resolver(z.string().regex(/^.*$/).min(1).max(1000))
export const IdParamsSchema = resolver(z.string().regex(/^.*$/).min(1).max(1000))
export const FieldsParamsSchema = resolver(z.string().regex(/^.*$/).min(1).max(1000))
export const PageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0).max(1000),
    )
    .default(1),
)
export const PageSizeParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0).max(1000),
  ),
)
export const TotalRequiredParamsSchema = resolver(z.stringbool().default(false))
export const PayoutItemIdParamsSchema = resolver(z.string().regex(/^.*$/).min(1).max(32))

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/payments/payouts': 'Payout to a list of recipients.',
        'https://uri.paypal.com/services/payments/payouts-item/reverse':
          'For reversing a completed payout item.',
        'https://uri.paypal.com/services/payments/payout-applications/status':
          'For retrieving payouts application status',
        'https://uri.paypal.com/services/payments/payout-applications/update-status':
          'For updating payouts application status',
      },
    },
  },
}
