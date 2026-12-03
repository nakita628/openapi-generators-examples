import { t } from 'elysia'

export const PhoneSchema = t.Object(
  {
    country_code: t.String({
      pattern: '^[0-9]{1,3}?$',
      minLength: 1,
      maxLength: 3,
      description:
        'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    national_number: t.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    extension_number: t.Optional(
      t.String({
        pattern: '^[0-9]{1,15}?$',
        minLength: 1,
        maxLength: 15,
        description: 'The extension number.',
      }),
    ),
  },
  {
    title: 'Phone',
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export const AlternateNotificationMethodSchema = t.Object(
  { phone: t.Optional(PhoneSchema) },
  {
    title: 'Alternate Notification Method',
    description:
      'Captures additional notification modes to reach out to the receiver regarding this payment.',
  },
)

export const ApplicationContextSchema = t.Object(
  {
    social_feed_privacy: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 15,
        description:
          "This attribute controls the privacy of a payout transaction in recipient’s feed. PUBLIC, FRIENDS_ONLY & PRIVATE are the values that can be used. PUBLIC - The payment displays on the recipient's public Venmo feed. FRIENDS_ONLY - The payment displays only to the recipient's Venmo friends. PRIVATE - The payment displays only on the recipient's personal feed. Defaults to `PRIVATE` if left blank.",
        default: 'PRIVATE',
      }),
    ),
    holler_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 1000,
        description:
          'Link to a Holler sticker. For Venmo recipients, the sticker displays with the payout message. The maximum URL length is 151.',
        deprecated: true,
      }),
    ),
    logo_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 0,
        maxLength: 1000,
        description:
          "Link to a logo that displays as the sender's profile image in the recipient's Venmo feed. Used to add or update the business profile image. Max image size: 1024 x 1024 pixels. The image should be square and maximum URL length is 2000.",
      }),
    ),
  },
  { title: 'Application Context', description: 'Metadata for Venmo transactions.' },
)

export const BatchEnumSchema = t.UnionEnum(
  ['DENIED', 'PENDING', 'PROCESSING', 'SUCCESS', 'CANCELED'],
  { title: 'Batch status', description: 'The payouts status.', default: undefined },
)

export const SenderBatchHeaderSchema = t.Object(
  {
    sender_batch_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 256,
        description:
          'A sender-specified ID number. Tracks the payout in an accounting system.<blockquote><strong>Note:</strong> <p>PayPal does not process duplicate payouts. If you specify a <code>sender_batch_id</code> that was used in the last 30 days, the API rejects the request with an error message that shows the duplicate <code>sender_batch_id</code> and includes a HATEOAS link to the original payout with the same <code>sender_batch_id</code>.</p><p>If you receive an HTTP <code>5<i>nn</i></code> status code, you can safely retry the request with the same <code>sender_batch_id</code>. The API completes a payment only once for a <code>sender_batch_id</code> that is used within 30 days.</p></blockquote>',
      }),
    ),
    recipient_type: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 13,
        description:
          'The ID type that identifies the recipient of the payment. For example, <code>EMAIL</code>.',
      }),
    ),
    email_subject: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 255,
        description:
          'The subject line for the email that PayPal sends when payment for a payout item completes. The subject line is the same for all recipients. Value is an alphanumeric string of up to 255 single-byte characters.',
      }),
    ),
    email_message: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 1000,
        description:
          'The email message that PayPal sends when the payout item completes. The message is the same for all recipients.',
      }),
    ),
    note: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 1000,
        description:
          'The payouts and item-level notes are concatenated in the email. The maximum combined length of the notes is 1000 characters.',
      }),
    ),
  },
  {
    title: 'Sender Batch Header',
    description: 'The sender-provided payout header for a payout request.',
  },
)

export const CurrencySchema = t.Object(
  {
    currency: t.String({
      description:
        'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/).',
    }),
    value: t.String({
      description:
        'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency codes - ISO 4217](https://www.iso.org/iso-4217-currency-codes.html).',
    }),
  },
  {
    title: 'Currency',
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  },
)

export const LanguageSchema = t.String({
  pattern: '^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}))?$',
  minLength: 2,
  maxLength: 10,
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/docs/integration/direct/rest/country-codes/).',
})

export const PurposeEnumSchema = t.UnionEnum(
  [
    'AWARDS',
    'PRIZES',
    'DONATIONS',
    'GOODS',
    'SERVICES',
    'REBATES',
    'CASHBACK',
    'DISCOUNTS',
    'NON_GOODS_OR_SERVICES',
  ],
  { title: 'Purpose', description: 'The purpose of the transaction.', default: undefined },
)

export const PayoutItemRequestSchema = t.Object(
  {
    recipient_type: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 13,
        description:
          'The recipient type. Value is:<ul><li><p><code>EMAIL</code>. The unencrypted email. Value is a string of up to 127 single-byte characters.</p></li><li><p><code>PHONE</code>. The unencrypted phone number.</p><blockquote><strong>Note:</strong> The PayPal sandbox does not support the <code>PHONE</code> recipient type.</blockquote></li><li><p><code>PAYPAL_ID</code>. The encrypted PayPal account number.</p></li><li><p><code>USER_HANDLE</code>. User handle (or) Username associated with Venmo account.</p></li></ul><br/>If the <code>sender_batch_header</code> includes the <code>recipient_type</code> attribute, payout items use the <code>recipient_type</code> of the <code>sender_batch_header</code>, unless a payout item has its own <code>recipient_type</code> attribute. If the <code>sender_batch_header</code> omits the <code>recipient_type</code> attribute, each payout item must include its own <code>recipient_type</code> value.',
      }),
    ),
    amount: CurrencySchema,
    note: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 4000,
        description:
          'The sender-specified note for notifications. Supports up to 4000 ASCII characters and 1000 non-ASCII characters.',
      }),
    ),
    receiver: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 127,
      description:
        'The receiver of the payment. Corresponds to the `recipient_type` value in the request. Max value of up to 127 single-byte characters.',
    }),
    sender_item_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 63,
        description: 'The sender-specified ID number. Tracks the payout in an accounting system.',
      }),
    ),
    recipient_wallet: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 36,
        description: 'The recipient wallet.',
        default: 'PAYPAL',
      }),
    ),
    alternate_notification_method: t.Optional(AlternateNotificationMethodSchema),
    notification_language: t.Optional(LanguageSchema),
    application_context: t.Optional(ApplicationContextSchema),
    purpose: t.Optional(PurposeEnumSchema),
  },
  { title: 'Payout Item', description: 'The sender-created payout to a recipient.' },
)

export const PayoutItemRequestListSchema = t.Array(PayoutItemRequestSchema, {
  minItems: 1,
  maxItems: 15000,
  description: 'An array of individual payout items.',
})

export const CreatePayoutRequestSchema = t.Object(
  { sender_batch_header: SenderBatchHeaderSchema, items: PayoutItemRequestListSchema },
  { title: 'Create Payout Request', description: 'The create payout request.' },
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

export const DefinitionsLinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  minItems: 1,
  maxItems: 15000,
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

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

export const LinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  readOnly: true,
})

export const ErrorSchema = t.Object(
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

export const ErrorDefaultSchema = t.Union(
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
  { description: 'The default error response.' },
)

export const FundingSourceSchema = t.Literal('BALANCE', {
  title: 'Funding source',
  description: 'Identifies a funding source type.',
})

export const NameSchema = t.Object(
  {
    prefix: t.Optional(
      t.String({ maxLength: 140, description: "The prefix, or title, to the party's name." }),
    ),
    given_name: t.Optional(
      t.String({
        maxLength: 140,
        description: "When the party is a person, the party's given, or first, name.",
      }),
    ),
    surname: t.Optional(
      t.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      }),
    ),
    middle_name: t.Optional(
      t.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      }),
    ),
    suffix: t.Optional(
      t.String({ maxLength: 140, description: "The suffix for the party's name." }),
    ),
    alternate_full_name: t.Optional(
      t.String({
        maxLength: 300,
        description:
          "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
      }),
    ),
    full_name: t.Optional(
      t.String({
        maxLength: 300,
        description: "When the party is a person, the party's full name.",
      }),
    ),
  },
  { title: 'Name', description: 'The name of the party.' },
)

export const RecipientEnumSchema = t.UnionEnum(['EMAIL', 'PHONE', 'PAYPAL_ID'], {
  title: 'Recipient type',
  description: 'The ID type that identifies the payment receiver.',
  default: undefined,
})

export const PayoutSenderBatchHeaderSchema = t.Object(
  {
    sender_batch_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 256,
        description:
          'The sender-specified ID number. Tracks the payout in an accounting system.<blockquote><strong>Note:</strong> <p>PayPal does not process duplicate payouts. If you specify a <code>sender_batch_id</code> that was used in the last 30 days, the API rejects the request with an error message that shows the duplicate <code>sender_batch_id</code> and includes a HATEOAS link to the original payout with the same <code>sender_batch_id</code>.</p><p>If you receive an HTTP <code>5<i>nn</i></code> status code, you can safely retry the request with the same <code>sender_batch_id</code>. The API completes a payment only once for a <code>sender_batch_id</code> that is used within 30 days.</p></blockquote>',
      }),
    ),
    recipient_type: t.Optional(RecipientEnumSchema),
    email_subject: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 255,
        description:
          'The subject line for the email that PayPal sends when payment for a payout item completes. The subject line is the same for all recipients. Value is an alphanumeric string with a maximum length of 255 single-byte characters.',
      }),
    ),
    email_message: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 1000,
        description:
          'The email message that PayPal sends when the payout item completes. The message is the same for all recipients.',
      }),
    ),
  },
  {
    title: 'Payout Sender Batch Header',
    description: 'The sender-provided header for a payout request.',
  },
)

export const PayoutHeaderSchema = t.Object(
  {
    payout_batch_id: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 30,
      description: 'The PayPal-generated ID for a payout.',
    }),
    batch_status: BatchEnumSchema,
    time_created: t.Optional(
      t.Date({
        description:
          'The date and time when processing for the payout began, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      }),
    ),
    sender_batch_header: PayoutSenderBatchHeaderSchema,
  },
  {
    title: 'Payout Header',
    description:
      'The payout header that is returned in response to a payout header request. Shows details for an entire payout request.',
  },
)

export const PayoutSchema = t.Object(
  {
    batch_header: t.Optional(PayoutHeaderSchema),
    links: t.Optional(DefinitionsLinkDescriptionListSchema),
  },
  { title: 'Create Payout Response', description: 'The create payout response.' },
)

export const PayoutBatchHeaderSchema = t.Object(
  {
    payout_batch_id: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 30,
      description: 'The PayPal-generated ID for a payout.',
    }),
    batch_status: BatchEnumSchema,
    time_created: t.Optional(
      t.Date({
        description:
          'The date and time when processing for the payout began, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      }),
    ),
    time_completed: t.Optional(
      t.Date({
        description:
          'The date and time when processing for the payout was completed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      }),
    ),
    time_closed: t.Optional(
      t.Date({
        description:
          'The date and time when the payout was closed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). A payout is considered closed when all items in a batch are processed and the available balance from the temporary hold is released.',
      }),
    ),
    sender_batch_header: PayoutSenderBatchHeaderSchema,
    funding_source: t.Optional(FundingSourceSchema),
    amount: t.Optional(CurrencySchema),
    fees: t.Optional(CurrencySchema),
  },
  {
    title: 'Payout Batch Header',
    description:
      'The payout header that is returned in response to a payout header request. Shows details for an entire payout request.',
  },
)

export const TransactionEnumSchema = t.UnionEnum(
  [
    'SUCCESS',
    'FAILED',
    'PENDING',
    'UNCLAIMED',
    'RETURNED',
    'ONHOLD',
    'BLOCKED',
    'REFUNDED',
    'REVERSED',
  ],
  {
    title: 'Transaction status',
    description:
      'The item transaction status.<blockquote><strong>Note:</strong> For <code>POST/v1/payments/payouts-item/{payout_item_id}/cancel</code>, the only possible <code>transaction_status</code> value is <code>RETURNED</code>.</blockquote>',
    default: undefined,
  },
)

export const RecipientWalletEnumSchema = t.UnionEnum(['PAYPAL', 'VENMO'], {
  title: 'Recipient wallet',
  description:
    "The wallet where the recipient receives the payout. Payouts to Venmo recipients require a 'note' string and a US mobile phone number.",
  default: 'PAYPAL',
})

export const PayoutItemDetailSchema = t.Object(
  {
    recipient_type: t.Optional(RecipientEnumSchema),
    amount: CurrencySchema,
    note: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 4000,
        description:
          'The sender-specified note for notifications. Supports up to 4000 ASCII characters and 1000 non-ASCII characters.',
      }),
    ),
    receiver: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 127,
      description:
        'The receiver of the payment. Corresponds to the `recipient_type` value in the request.',
    }),
    sender_item_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 63,
        description: 'A sender-specified ID number. Tracks the payout in an accounting system.',
      }),
    ),
    recipient_name: t.Optional(NameSchema),
    recipient_wallet: t.Optional(RecipientWalletEnumSchema),
    purpose: t.Optional(PurposeEnumSchema),
  },
  {
    title: 'Payout Item Detail',
    description: 'The details for a sender-created payout to a single recipient.',
  },
)

export const PayoutCurrencyConversionSchema = t.Object(
  {
    from_amount: t.Optional(CurrencySchema),
    to_amount: t.Optional(CurrencySchema),
    exchange_rate: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 30,
        description: 'The exchange rate that is applied for this payout.',
      }),
    ),
  },
  { title: 'Currency conversion resource', description: 'The currency conversion resource.' },
)

export const PayoutBatchItemsDefinitionsLinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  minItems: 0,
  maxItems: 15000,
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export const PayoutBatchItemsSchema = t.Object(
  {
    payout_item_id: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 30,
      description: 'The ID for the payout item. Viewable when you show details for a payout.',
    }),
    transaction_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 30,
        description: 'The PayPal-generated ID for the transaction.',
      }),
    ),
    activity_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 30,
        description:
          'The unique PayPal-generated common ID created to link sender side and receiver side transaction. Used for tracking.',
      }),
    ),
    transaction_status: t.Optional(TransactionEnumSchema),
    payout_item_fee: t.Optional(CurrencySchema),
    payout_batch_id: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 30,
      description: 'The PayPal-generated ID for the payout.',
    }),
    payout_item: PayoutItemDetailSchema,
    currency_conversion: t.Optional(PayoutCurrencyConversionSchema),
    time_processed: t.Optional(
      t.Date({
        description:
          'The date and time when this item was last processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      }),
    ),
    errors: t.Optional(ErrorSchema),
    links: t.Optional(PayoutBatchItemsDefinitionsLinkDescriptionListSchema),
  },
  { title: 'Payout Item', description: 'The payout item status and other details.' },
)

export const PayoutBatchItemsListSchema = t.Array(PayoutBatchItemsSchema, {
  minItems: 0,
  maxItems: 15000,
  description: 'An array of individual items.',
})

export const PayoutBatchDefinitionsLinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  minItems: 0,
  maxItems: 15000,
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export const PayoutBatchSchema = t.Object(
  {
    total_items: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 15000,
        description: 'The total number of items in the full result list.',
      }),
    ),
    total_pages: t.Optional(
      t.Integer({ minimum: 0, maximum: 1000, description: 'The total number of pages.' }),
    ),
    batch_header: t.Optional(PayoutBatchHeaderSchema),
    items: t.Optional(PayoutBatchItemsListSchema),
    links: t.Optional(PayoutBatchDefinitionsLinkDescriptionListSchema),
  },
  { title: 'Payout Batch', description: 'The PayPal-generated batch status.' },
)

export const PayoutItemDefinitionsLinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  minItems: 0,
  maxItems: 15000,
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export const PayoutItemSchema = t.Object(
  {
    payout_item_id: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 30,
      description: 'The ID for the payout item. Visible when you show details for a payout.',
    }),
    transaction_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 30,
        description: 'The PayPal-generated ID for the transaction.',
      }),
    ),
    activity_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 30,
        description:
          'The unique PayPal-generated common ID that links the sender- and receiver-side transactions. Used for tracking.',
      }),
    ),
    transaction_status: t.Optional(TransactionEnumSchema),
    payout_item_fee: t.Optional(CurrencySchema),
    payout_batch_id: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 30,
      description: 'The PayPal-generated ID for the payout batch.',
    }),
    sender_batch_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 256,
        description:
          'A sender-specified ID. Tracks the payout in an accounting system. Should be unique within 30 days.',
      }),
    ),
    payout_item: PayoutItemDetailSchema,
    currency_conversion: t.Optional(PayoutCurrencyConversionSchema),
    time_processed: t.Optional(
      t.Date({
        description:
          'The date and time when this item was last processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      }),
    ),
    errors: t.Optional(ErrorSchema),
    links: t.Optional(PayoutItemDefinitionsLinkDescriptionListSchema),
  },
  {
    title: 'Payout Item',
    description:
      'The payout item status and other details. A <code>payout_item_id</code> helps you identify denied payments. If a payment is denied, you can use the <code>payout_item_id</code> to identify the payment even if it lacks a <code>transaction_id</code>.',
  },
)
