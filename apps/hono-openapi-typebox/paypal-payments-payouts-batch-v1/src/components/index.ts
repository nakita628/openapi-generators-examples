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

export const PhoneSchema = Type.Object(
  {
    country_code: Type.String({
      pattern: '^[0-9]{1,3}?$',
      minLength: 1,
      maxLength: 3,
      description:
        'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    national_number: Type.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    extension_number: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,15}?$',
        minLength: 1,
        maxLength: 15,
        description: 'The extension number.',
      }),
    ),
  },
  {
    ref: 'phone',
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export type Phone = Static<typeof PhoneSchema>

export const AlternateNotificationMethodSchema = Type.Object(
  { phone: Type.Optional(PhoneSchema) },
  {
    ref: 'alternate_notification_method',
    description:
      'Captures additional notification modes to reach out to the receiver regarding this payment.',
  },
)

export type AlternateNotificationMethod = Static<typeof AlternateNotificationMethodSchema>

export const ApplicationContextSchema = Type.Object(
  {
    social_feed_privacy: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 15,
        description:
          "This attribute controls the privacy of a payout transaction in recipient’s feed. PUBLIC, FRIENDS_ONLY & PRIVATE are the values that can be used. PUBLIC - The payment displays on the recipient's public Venmo feed. FRIENDS_ONLY - The payment displays only to the recipient's Venmo friends. PRIVATE - The payment displays only on the recipient's personal feed. Defaults to `PRIVATE` if left blank.",
        default: 'PRIVATE',
      }),
    ),
    holler_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 1000,
        description:
          'Link to a Holler sticker. For Venmo recipients, the sticker displays with the payout message. The maximum URL length is 151.',
        deprecated: true,
      }),
    ),
    logo_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 0,
        maxLength: 1000,
        description:
          "Link to a logo that displays as the sender's profile image in the recipient's Venmo feed. Used to add or update the business profile image. Max image size: 1024 x 1024 pixels. The image should be square and maximum URL length is 2000.",
      }),
    ),
  },
  { ref: 'application_context', description: 'Metadata for Venmo transactions.' },
)

export type ApplicationContext = Static<typeof ApplicationContextSchema>

export const BatchEnumSchema = Type.Union(
  [
    Type.Literal('DENIED'),
    Type.Literal('PENDING'),
    Type.Literal('PROCESSING'),
    Type.Literal('SUCCESS'),
    Type.Literal('CANCELED'),
  ],
  { ref: 'batch_enum', description: 'The payouts status.' },
)

export type BatchEnum = Static<typeof BatchEnumSchema>

export const SenderBatchHeaderSchema = Type.Object(
  {
    sender_batch_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 256,
        description:
          'A sender-specified ID number. Tracks the payout in an accounting system.<blockquote><strong>Note:</strong> <p>PayPal does not process duplicate payouts. If you specify a <code>sender_batch_id</code> that was used in the last 30 days, the API rejects the request with an error message that shows the duplicate <code>sender_batch_id</code> and includes a HATEOAS link to the original payout with the same <code>sender_batch_id</code>.</p><p>If you receive an HTTP <code>5<i>nn</i></code> status code, you can safely retry the request with the same <code>sender_batch_id</code>. The API completes a payment only once for a <code>sender_batch_id</code> that is used within 30 days.</p></blockquote>',
      }),
    ),
    recipient_type: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 13,
        description:
          'The ID type that identifies the recipient of the payment. For example, <code>EMAIL</code>.',
      }),
    ),
    email_subject: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 255,
        description:
          'The subject line for the email that PayPal sends when payment for a payout item completes. The subject line is the same for all recipients. Value is an alphanumeric string of up to 255 single-byte characters.',
      }),
    ),
    email_message: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 1000,
        description:
          'The email message that PayPal sends when the payout item completes. The message is the same for all recipients.',
      }),
    ),
    note: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 1000,
        description:
          'The payouts and item-level notes are concatenated in the email. The maximum combined length of the notes is 1000 characters.',
      }),
    ),
  },
  {
    ref: 'sender_batch_header',
    description: 'The sender-provided payout header for a payout request.',
  },
)

export type SenderBatchHeader = Static<typeof SenderBatchHeaderSchema>

export const CurrencySchema = Type.Object(
  {
    currency: Type.String({
      description:
        'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/).',
    }),
    value: Type.String({
      description:
        'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency codes - ISO 4217](https://www.iso.org/iso-4217-currency-codes.html).',
    }),
  },
  {
    ref: 'currency',
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  },
)

export type Currency = Static<typeof CurrencySchema>

export const LanguageSchema = Type.String({
  ref: 'language',
  pattern: '^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}))?$',
  minLength: 2,
  maxLength: 10,
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/docs/integration/direct/rest/country-codes/).',
})

export type Language = Static<typeof LanguageSchema>

export const PurposeEnumSchema = Type.Union(
  [
    Type.Literal('AWARDS'),
    Type.Literal('PRIZES'),
    Type.Literal('DONATIONS'),
    Type.Literal('GOODS'),
    Type.Literal('SERVICES'),
    Type.Literal('REBATES'),
    Type.Literal('CASHBACK'),
    Type.Literal('DISCOUNTS'),
    Type.Literal('NON_GOODS_OR_SERVICES'),
  ],
  { ref: 'purpose_enum', description: 'The purpose of the transaction.' },
)

export type PurposeEnum = Static<typeof PurposeEnumSchema>

export const PayoutItemRequestSchema = Type.Object(
  {
    recipient_type: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 13,
        description:
          'The recipient type. Value is:<ul><li><p><code>EMAIL</code>. The unencrypted email. Value is a string of up to 127 single-byte characters.</p></li><li><p><code>PHONE</code>. The unencrypted phone number.</p><blockquote><strong>Note:</strong> The PayPal sandbox does not support the <code>PHONE</code> recipient type.</blockquote></li><li><p><code>PAYPAL_ID</code>. The encrypted PayPal account number.</p></li><li><p><code>USER_HANDLE</code>. User handle (or) Username associated with Venmo account.</p></li></ul><br/>If the <code>sender_batch_header</code> includes the <code>recipient_type</code> attribute, payout items use the <code>recipient_type</code> of the <code>sender_batch_header</code>, unless a payout item has its own <code>recipient_type</code> attribute. If the <code>sender_batch_header</code> omits the <code>recipient_type</code> attribute, each payout item must include its own <code>recipient_type</code> value.',
      }),
    ),
    amount: CurrencySchema,
    note: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 4000,
        description:
          'The sender-specified note for notifications. Supports up to 4000 ASCII characters and 1000 non-ASCII characters.',
      }),
    ),
    receiver: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 127,
      description:
        'The receiver of the payment. Corresponds to the `recipient_type` value in the request. Max value of up to 127 single-byte characters.',
    }),
    sender_item_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 63,
        description: 'The sender-specified ID number. Tracks the payout in an accounting system.',
      }),
    ),
    recipient_wallet: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 36,
        description: 'The recipient wallet.',
        default: 'PAYPAL',
      }),
    ),
    alternate_notification_method: Type.Optional(AlternateNotificationMethodSchema),
    notification_language: Type.Optional(LanguageSchema),
    application_context: Type.Optional(ApplicationContextSchema),
    purpose: Type.Optional(PurposeEnumSchema),
  },
  { ref: 'payout_item_request', description: 'The sender-created payout to a recipient.' },
)

export type PayoutItemRequest = Static<typeof PayoutItemRequestSchema>

export const PayoutItemRequestListSchema = Type.Array(PayoutItemRequestSchema, {
  ref: 'payout_item_request_list',
  minItems: 1,
  maxItems: 15000,
  description: 'An array of individual payout items.',
})

export type PayoutItemRequestList = Static<typeof PayoutItemRequestListSchema>

export const CreatePayoutRequestSchema = Type.Object(
  { sender_batch_header: SenderBatchHeaderSchema, items: PayoutItemRequestListSchema },
  { ref: 'create_payout_request', description: 'The create payout request.' },
)

export type CreatePayoutRequest = Static<typeof CreatePayoutRequestSchema>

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

export const DefinitionsLinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'definitions-link_description_list',
  minItems: 1,
  maxItems: 15000,
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export type DefinitionsLinkDescriptionList = Static<typeof DefinitionsLinkDescriptionListSchema>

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

export const LinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'link_description_list',
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  readOnly: true,
})

export type LinkDescriptionList = Static<typeof LinkDescriptionListSchema>

export const ErrorSchema = Type.Object(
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
  { ref: 'error', description: 'The error details.' },
)

export type Error = Static<typeof ErrorSchema>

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

export const ErrorDefaultSchema = Type.Union(
  [
    Error400Schema,
    Error401Schema,
    Error403Schema,
    Error404Schema,
    Error409Schema,
    Error415Schema,
    Error422Schema,
    Error500Schema,
    Error503Schema,
  ],
  { ref: 'error_default', description: 'The default error response.' },
)

export type ErrorDefault = Static<typeof ErrorDefaultSchema>

export const FundingSourceSchema = Type.Literal('BALANCE', {
  ref: 'funding_source',
  description: 'Identifies a funding source type.',
})

export type FundingSource = Static<typeof FundingSourceSchema>

export const NameSchema = Type.Object(
  {
    prefix: Type.Optional(
      Type.String({ maxLength: 140, description: "The prefix, or title, to the party's name." }),
    ),
    given_name: Type.Optional(
      Type.String({
        maxLength: 140,
        description: "When the party is a person, the party's given, or first, name.",
      }),
    ),
    surname: Type.Optional(
      Type.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      }),
    ),
    middle_name: Type.Optional(
      Type.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      }),
    ),
    suffix: Type.Optional(
      Type.String({ maxLength: 140, description: "The suffix for the party's name." }),
    ),
    alternate_full_name: Type.Optional(
      Type.String({
        maxLength: 300,
        description:
          "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
      }),
    ),
    full_name: Type.Optional(
      Type.String({
        maxLength: 300,
        description: "When the party is a person, the party's full name.",
      }),
    ),
  },
  { ref: 'name', description: 'The name of the party.' },
)

export type Name = Static<typeof NameSchema>

export const RecipientEnumSchema = Type.Union(
  [Type.Literal('EMAIL'), Type.Literal('PHONE'), Type.Literal('PAYPAL_ID')],
  { ref: 'recipient_enum', description: 'The ID type that identifies the payment receiver.' },
)

export type RecipientEnum = Static<typeof RecipientEnumSchema>

export const PayoutSenderBatchHeaderSchema = Type.Object(
  {
    sender_batch_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 256,
        description:
          'The sender-specified ID number. Tracks the payout in an accounting system.<blockquote><strong>Note:</strong> <p>PayPal does not process duplicate payouts. If you specify a <code>sender_batch_id</code> that was used in the last 30 days, the API rejects the request with an error message that shows the duplicate <code>sender_batch_id</code> and includes a HATEOAS link to the original payout with the same <code>sender_batch_id</code>.</p><p>If you receive an HTTP <code>5<i>nn</i></code> status code, you can safely retry the request with the same <code>sender_batch_id</code>. The API completes a payment only once for a <code>sender_batch_id</code> that is used within 30 days.</p></blockquote>',
      }),
    ),
    recipient_type: Type.Optional(RecipientEnumSchema),
    email_subject: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 255,
        description:
          'The subject line for the email that PayPal sends when payment for a payout item completes. The subject line is the same for all recipients. Value is an alphanumeric string with a maximum length of 255 single-byte characters.',
      }),
    ),
    email_message: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 1000,
        description:
          'The email message that PayPal sends when the payout item completes. The message is the same for all recipients.',
      }),
    ),
  },
  {
    ref: 'payout_sender_batch_header',
    description: 'The sender-provided header for a payout request.',
  },
)

export type PayoutSenderBatchHeader = Static<typeof PayoutSenderBatchHeaderSchema>

export const PayoutHeaderSchema = Type.Object(
  {
    payout_batch_id: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 30,
      description: 'The PayPal-generated ID for a payout.',
    }),
    batch_status: BatchEnumSchema,
    time_created: Type.Optional(
      Type.String({
        format: 'date-time',
        minLength: 0,
        maxLength: 100,
        description:
          'The date and time when processing for the payout began, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      }),
    ),
    sender_batch_header: PayoutSenderBatchHeaderSchema,
  },
  {
    ref: 'payout_header',
    description:
      'The payout header that is returned in response to a payout header request. Shows details for an entire payout request.',
  },
)

export type PayoutHeader = Static<typeof PayoutHeaderSchema>

export const PayoutSchema = Type.Object(
  {
    batch_header: Type.Optional(PayoutHeaderSchema),
    links: Type.Optional(DefinitionsLinkDescriptionListSchema),
  },
  { ref: 'payout', description: 'The create payout response.' },
)

export type Payout = Static<typeof PayoutSchema>

export const PayoutBatchHeaderSchema = Type.Object(
  {
    payout_batch_id: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 30,
      description: 'The PayPal-generated ID for a payout.',
    }),
    batch_status: BatchEnumSchema,
    time_created: Type.Optional(
      Type.String({
        format: 'date-time',
        minLength: 0,
        maxLength: 100,
        description:
          'The date and time when processing for the payout began, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      }),
    ),
    time_completed: Type.Optional(
      Type.String({
        format: 'date-time',
        minLength: 0,
        maxLength: 100,
        description:
          'The date and time when processing for the payout was completed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      }),
    ),
    time_closed: Type.Optional(
      Type.String({
        format: 'date-time',
        minLength: 0,
        maxLength: 100,
        description:
          'The date and time when the payout was closed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). A payout is considered closed when all items in a batch are processed and the available balance from the temporary hold is released.',
      }),
    ),
    sender_batch_header: PayoutSenderBatchHeaderSchema,
    funding_source: Type.Optional(FundingSourceSchema),
    amount: Type.Optional(CurrencySchema),
    fees: Type.Optional(CurrencySchema),
  },
  {
    ref: 'payout_batch_header',
    description:
      'The payout header that is returned in response to a payout header request. Shows details for an entire payout request.',
  },
)

export type PayoutBatchHeader = Static<typeof PayoutBatchHeaderSchema>

export const TransactionEnumSchema = Type.Union(
  [
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
    Type.Literal('PENDING'),
    Type.Literal('UNCLAIMED'),
    Type.Literal('RETURNED'),
    Type.Literal('ONHOLD'),
    Type.Literal('BLOCKED'),
    Type.Literal('REFUNDED'),
    Type.Literal('REVERSED'),
  ],
  {
    ref: 'transaction_enum',
    description:
      'The item transaction status.<blockquote><strong>Note:</strong> For <code>POST/v1/payments/payouts-item/{payout_item_id}/cancel</code>, the only possible <code>transaction_status</code> value is <code>RETURNED</code>.</blockquote>',
  },
)

export type TransactionEnum = Static<typeof TransactionEnumSchema>

export const RecipientWalletEnumSchema = Type.Optional(
  Type.Union([Type.Literal('PAYPAL'), Type.Literal('VENMO')], {
    ref: 'recipient_wallet_enum',
    description:
      "The wallet where the recipient receives the payout. Payouts to Venmo recipients require a 'note' string and a US mobile phone number.",
    default: 'PAYPAL',
  }),
)

export type RecipientWalletEnum = Static<typeof RecipientWalletEnumSchema>

export const PayoutItemDetailSchema = Type.Object(
  {
    recipient_type: Type.Optional(RecipientEnumSchema),
    amount: CurrencySchema,
    note: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 4000,
        description:
          'The sender-specified note for notifications. Supports up to 4000 ASCII characters and 1000 non-ASCII characters.',
      }),
    ),
    receiver: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 127,
      description:
        'The receiver of the payment. Corresponds to the `recipient_type` value in the request.',
    }),
    sender_item_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 63,
        description: 'A sender-specified ID number. Tracks the payout in an accounting system.',
      }),
    ),
    recipient_name: Type.Optional(NameSchema),
    recipient_wallet: Type.Optional(RecipientWalletEnumSchema),
    purpose: Type.Optional(PurposeEnumSchema),
  },
  {
    ref: 'payout_item_detail',
    description: 'The details for a sender-created payout to a single recipient.',
  },
)

export type PayoutItemDetail = Static<typeof PayoutItemDetailSchema>

export const PayoutCurrencyConversionSchema = Type.Object(
  {
    from_amount: Type.Optional(CurrencySchema),
    to_amount: Type.Optional(CurrencySchema),
    exchange_rate: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 30,
        description: 'The exchange rate that is applied for this payout.',
      }),
    ),
  },
  { ref: 'payout_currency_conversion', description: 'The currency conversion resource.' },
)

export type PayoutCurrencyConversion = Static<typeof PayoutCurrencyConversionSchema>

export const PayoutBatchItemsDefinitionsLinkDescriptionListSchema = Type.Array(
  LinkDescriptionSchema,
  {
    ref: 'payout_batch_items_definitions-link_description_list',
    minItems: 0,
    maxItems: 15000,
    description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    readOnly: true,
  },
)

export type PayoutBatchItemsDefinitionsLinkDescriptionList = Static<
  typeof PayoutBatchItemsDefinitionsLinkDescriptionListSchema
>

export const PayoutBatchItemsSchema = Type.Object(
  {
    payout_item_id: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 30,
      description: 'The ID for the payout item. Viewable when you show details for a payout.',
    }),
    transaction_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 30,
        description: 'The PayPal-generated ID for the transaction.',
      }),
    ),
    activity_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 30,
        description:
          'The unique PayPal-generated common ID created to link sender side and receiver side transaction. Used for tracking.',
      }),
    ),
    transaction_status: Type.Optional(TransactionEnumSchema),
    payout_item_fee: Type.Optional(CurrencySchema),
    payout_batch_id: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 30,
      description: 'The PayPal-generated ID for the payout.',
    }),
    payout_item: PayoutItemDetailSchema,
    currency_conversion: Type.Optional(PayoutCurrencyConversionSchema),
    time_processed: Type.Optional(
      Type.String({
        format: 'date-time',
        minLength: 0,
        maxLength: 100,
        description:
          'The date and time when this item was last processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      }),
    ),
    errors: Type.Optional(ErrorSchema),
    links: Type.Optional(PayoutBatchItemsDefinitionsLinkDescriptionListSchema),
  },
  { ref: 'payout_batch_items', description: 'The payout item status and other details.' },
)

export type PayoutBatchItems = Static<typeof PayoutBatchItemsSchema>

export const PayoutBatchItemsListSchema = Type.Array(PayoutBatchItemsSchema, {
  ref: 'payout_batch_items_list',
  minItems: 0,
  maxItems: 15000,
  description: 'An array of individual items.',
})

export type PayoutBatchItemsList = Static<typeof PayoutBatchItemsListSchema>

export const PayoutBatchDefinitionsLinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'payout_batch_definitions-link_description_list',
  minItems: 0,
  maxItems: 15000,
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export type PayoutBatchDefinitionsLinkDescriptionList = Static<
  typeof PayoutBatchDefinitionsLinkDescriptionListSchema
>

export const PayoutBatchSchema = Type.Object(
  {
    total_items: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 15000,
        description: 'The total number of items in the full result list.',
      }),
    ),
    total_pages: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 1000, description: 'The total number of pages.' }),
    ),
    batch_header: Type.Optional(PayoutBatchHeaderSchema),
    items: Type.Optional(PayoutBatchItemsListSchema),
    links: Type.Optional(PayoutBatchDefinitionsLinkDescriptionListSchema),
  },
  { ref: 'payout_batch', description: 'The PayPal-generated batch status.' },
)

export type PayoutBatch = Static<typeof PayoutBatchSchema>

export const PayoutItemDefinitionsLinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'payout_item_definitions-link_description_list',
  minItems: 0,
  maxItems: 15000,
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export type PayoutItemDefinitionsLinkDescriptionList = Static<
  typeof PayoutItemDefinitionsLinkDescriptionListSchema
>

export const PayoutItemSchema = Type.Object(
  {
    payout_item_id: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 30,
      description: 'The ID for the payout item. Visible when you show details for a payout.',
    }),
    transaction_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 30,
        description: 'The PayPal-generated ID for the transaction.',
      }),
    ),
    activity_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 30,
        description:
          'The unique PayPal-generated common ID that links the sender- and receiver-side transactions. Used for tracking.',
      }),
    ),
    transaction_status: Type.Optional(TransactionEnumSchema),
    payout_item_fee: Type.Optional(CurrencySchema),
    payout_batch_id: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 30,
      description: 'The PayPal-generated ID for the payout batch.',
    }),
    sender_batch_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 256,
        description:
          'A sender-specified ID. Tracks the payout in an accounting system. Should be unique within 30 days.',
      }),
    ),
    payout_item: PayoutItemDetailSchema,
    currency_conversion: Type.Optional(PayoutCurrencyConversionSchema),
    time_processed: Type.Optional(
      Type.String({
        format: 'date-time',
        minLength: 1,
        maxLength: 100,
        description:
          'The date and time when this item was last processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      }),
    ),
    errors: Type.Optional(ErrorSchema),
    links: Type.Optional(PayoutItemDefinitionsLinkDescriptionListSchema),
  },
  {
    ref: 'payout_item',
    description:
      'The payout item status and other details. A <code>payout_item_id</code> helps you identify denied payments. If a payment is denied, you can use the <code>payout_item_id</code> to identify the payment even if it lacks a <code>transaction_id</code>.',
  },
)

export type PayoutItem = Static<typeof PayoutItemSchema>

export const PaypalRequestIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 })),
)
export const IdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 })),
)
export const FieldsParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 })),
)
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
        (value) => Number(value) <= 1000,
        () => 'must be <= 1000',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TotalRequiredParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const PayoutItemIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^.*$', minLength: 1, maxLength: 32 })),
)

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
