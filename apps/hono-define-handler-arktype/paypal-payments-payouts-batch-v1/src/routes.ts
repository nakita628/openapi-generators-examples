import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PhoneSchema = type({
  country_code: type('string')
    .and(/^[0-9]{1,3}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe(
      'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    ),
  national_number: type('string')
    .and(/^[0-9]{1,14}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
    .describe(
      'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    ),
  'extension_number?': type('string')
    .and(/^[0-9]{1,15}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('The extension number.'),
}).describe(
  'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
)

export type Phone = typeof PhoneSchema.infer

export const AlternateNotificationMethodSchema = type({
  'phone?': PhoneSchema.describe('The mobile phone number of the receiver.'),
}).describe(
  'Captures additional notification modes to reach out to the receiver regarding this payment.',
)

export type AlternateNotificationMethod = typeof AlternateNotificationMethodSchema.infer

export const ApplicationContextSchema = type({
  'social_feed_privacy?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe(
      "This attribute controls the privacy of a payout transaction in recipient’s feed. PUBLIC, FRIENDS_ONLY & PRIVATE are the values that can be used. PUBLIC - The payment displays on the recipient's public Venmo feed. FRIENDS_ONLY - The payment displays only to the recipient's Venmo friends. PRIVATE - The payment displays only on the recipient's personal feed. Defaults to `PRIVATE` if left blank.",
    ),
  'holler_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'Link to a Holler sticker. For Venmo recipients, the sticker displays with the payout message. The maximum URL length is 151.',
    ),
  'logo_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      "Link to a logo that displays as the sender's profile image in the recipient's Venmo feed. Used to add or update the business profile image. Max image size: 1024 x 1024 pixels. The image should be square and maximum URL length is 2000.",
    ),
}).describe('Metadata for Venmo transactions.')

export type ApplicationContext = typeof ApplicationContextSchema.infer

export const BatchEnumSchema = type(
  "'DENIED' | 'PENDING' | 'PROCESSING' | 'SUCCESS' | 'CANCELED'",
).describe('The payouts status.')

export type BatchEnum = typeof BatchEnumSchema.infer

export const SenderBatchHeaderSchema = type({
  'sender_batch_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'A sender-specified ID number. Tracks the payout in an accounting system.<blockquote><strong>Note:</strong> <p>PayPal does not process duplicate payouts. If you specify a <code>sender_batch_id</code> that was used in the last 30 days, the API rejects the request with an error message that shows the duplicate <code>sender_batch_id</code> and includes a HATEOAS link to the original payout with the same <code>sender_batch_id</code>.</p><p>If you receive an HTTP <code>5<i>nn</i></code> status code, you can safely retry the request with the same <code>sender_batch_id</code>. The API completes a payment only once for a <code>sender_batch_id</code> that is used within 30 days.</p></blockquote>',
    ),
  'recipient_type?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 13 || ctx.mustBe('at most 13 characters'))
    .describe(
      'The ID type that identifies the recipient of the payment. For example, <code>EMAIL</code>.',
    ),
  'email_subject?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The subject line for the email that PayPal sends when payment for a payout item completes. The subject line is the same for all recipients. Value is an alphanumeric string of up to 255 single-byte characters.',
    ),
  'email_message?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'The email message that PayPal sends when the payout item completes. The message is the same for all recipients.',
    ),
  'note?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'The payouts and item-level notes are concatenated in the email. The maximum combined length of the notes is 1000 characters.',
    ),
}).describe('The sender-provided payout header for a payout request.')

export type SenderBatchHeader = typeof SenderBatchHeaderSchema.infer

export const CurrencySchema = type({
  currency: type('string').describe(
    'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/).',
  ),
  value: type('string').describe(
    'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency codes - ISO 4217](https://www.iso.org/iso-4217-currency-codes.html).',
  ),
}).describe(
  'The currency and amount for a financial transaction, such as a balance or payment due.',
)

export type Currency = typeof CurrencySchema.infer

export const LanguageSchema = type('string')
  .and(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}))?$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .describe(
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/docs/integration/direct/rest/country-codes/).',
  )

export type Language = typeof LanguageSchema.infer

export const PurposeEnumSchema = type(
  "'AWARDS' | 'PRIZES' | 'DONATIONS' | 'GOODS' | 'SERVICES' | 'REBATES' | 'CASHBACK' | 'DISCOUNTS' | 'NON_GOODS_OR_SERVICES'",
).describe('The purpose of the transaction.')

export type PurposeEnum = typeof PurposeEnumSchema.infer

export const PayoutItemRequestSchema = type({
  'recipient_type?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 13 || ctx.mustBe('at most 13 characters'))
    .describe(
      'The recipient type. Value is:<ul><li><p><code>EMAIL</code>. The unencrypted email. Value is a string of up to 127 single-byte characters.</p></li><li><p><code>PHONE</code>. The unencrypted phone number.</p><blockquote><strong>Note:</strong> The PayPal sandbox does not support the <code>PHONE</code> recipient type.</blockquote></li><li><p><code>PAYPAL_ID</code>. The encrypted PayPal account number.</p></li><li><p><code>USER_HANDLE</code>. User handle (or) Username associated with Venmo account.</p></li></ul><br/>If the <code>sender_batch_header</code> includes the <code>recipient_type</code> attribute, payout items use the <code>recipient_type</code> of the <code>sender_batch_header</code>, unless a payout item has its own <code>recipient_type</code> attribute. If the <code>sender_batch_header</code> omits the <code>recipient_type</code> attribute, each payout item must include its own <code>recipient_type</code> value.',
    ),
  amount: CurrencySchema.describe('The currency and amount to pay the receiver.'),
  'note?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe(
      'The sender-specified note for notifications. Supports up to 4000 ASCII characters and 1000 non-ASCII characters.',
    ),
  receiver: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The receiver of the payment. Corresponds to the `recipient_type` value in the request. Max value of up to 127 single-byte characters.',
    ),
  'sender_item_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
    .describe('The sender-specified ID number. Tracks the payout in an accounting system.'),
  'recipient_wallet?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe('The recipient wallet.'),
  'alternate_notification_method?': AlternateNotificationMethodSchema.describe(
    'Captures additional notification modes to reach out to the receiver regarding this payment.',
  ),
  'notification_language?': LanguageSchema.describe(
    "The language in which to show the payout recipient's email message. Used only when the recipient does not have a PayPal account. If you omit the language or provide invalid language and the recipient does not have a PayPal account, the email message is sent in the language of the merchant's PayPal account.",
  ),
  'application_context?': ApplicationContextSchema.describe(
    'Metadata for accepting additional information from merchants to Venmo.',
  ),
  'purpose?': PurposeEnumSchema.describe('The purpose of the transaction.'),
}).describe('The sender-created payout to a recipient.')

export type PayoutItemRequest = typeof PayoutItemRequestSchema.infer

export const PayoutItemRequestListSchema = type(type(PayoutItemRequestSchema).array())
  .and(type('1 <= unknown[] <= 15000'))
  .describe('An array of individual payout items.')

export type PayoutItemRequestList = typeof PayoutItemRequestListSchema.infer

export const CreatePayoutRequestSchema = type({
  sender_batch_header: SenderBatchHeaderSchema.describe(
    'The sender-provided payout header for a payout request.',
  ),
  items: PayoutItemRequestListSchema,
}).describe('The create payout request.')

export type CreatePayoutRequest = typeof CreatePayoutRequestSchema.infer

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

export const DefinitionsLinkDescriptionListSchema = type(type(LinkDescriptionSchema).array())
  .and(type('1 <= unknown[] <= 15000'))
  .describe('An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).')

export type DefinitionsLinkDescriptionList = typeof DefinitionsLinkDescriptionListSchema.infer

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

export const LinkDescriptionListSchema = type(LinkDescriptionSchema)
  .array()
  .describe(
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  )

export type LinkDescriptionList = typeof LinkDescriptionListSchema.infer

export const ErrorSchema = type({
  name: type('string').describe('The human-readable, unique name of the error.'),
  message: type('string').describe('The message that describes the error.'),
  debug_id: type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'information_link?': type('string').describe(
    'The information link, or URI, that shows detailed information about this error for the developer.',
  ),
  'details?': ErrorDetailsListSchema,
  'links?': LinkDescriptionListSchema,
}).describe('The error details.')

export type Error = typeof ErrorSchema.infer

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

export const ErrorDefaultSchema = type(
  type(
    type(
      type(
        type(
          type(type(type(Error400Schema).or(Error401Schema)).or(Error403Schema)).or(Error404Schema),
        ).or(Error409Schema),
      ).or(Error415Schema),
    ).or(Error422Schema),
  ).or(Error500Schema),
)
  .or(Error503Schema)
  .describe('The default error response.')

export type ErrorDefault = typeof ErrorDefaultSchema.infer

export const FundingSourceSchema = type("'BALANCE'").describe('Identifies a funding source type.')

export type FundingSource = typeof FundingSourceSchema.infer

export const NameSchema = type({
  'prefix?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("The prefix, or title, to the party's name."),
  'given_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("When the party is a person, the party's given, or first, name."),
  'surname?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
    ),
  'middle_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
    ),
  'suffix?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("The suffix for the party's name."),
  'alternate_full_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
    ),
  'full_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe("When the party is a person, the party's full name."),
}).describe('The name of the party.')

export type Name = typeof NameSchema.infer

export const RecipientEnumSchema = type("'EMAIL' | 'PHONE' | 'PAYPAL_ID'").describe(
  'The ID type that identifies the payment receiver.',
)

export type RecipientEnum = typeof RecipientEnumSchema.infer

export const PayoutSenderBatchHeaderSchema = type({
  'sender_batch_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The sender-specified ID number. Tracks the payout in an accounting system.<blockquote><strong>Note:</strong> <p>PayPal does not process duplicate payouts. If you specify a <code>sender_batch_id</code> that was used in the last 30 days, the API rejects the request with an error message that shows the duplicate <code>sender_batch_id</code> and includes a HATEOAS link to the original payout with the same <code>sender_batch_id</code>.</p><p>If you receive an HTTP <code>5<i>nn</i></code> status code, you can safely retry the request with the same <code>sender_batch_id</code>. The API completes a payment only once for a <code>sender_batch_id</code> that is used within 30 days.</p></blockquote>',
    ),
  'recipient_type?': RecipientEnumSchema,
  'email_subject?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The subject line for the email that PayPal sends when payment for a payout item completes. The subject line is the same for all recipients. Value is an alphanumeric string with a maximum length of 255 single-byte characters.',
    ),
  'email_message?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'The email message that PayPal sends when the payout item completes. The message is the same for all recipients.',
    ),
}).describe('The sender-provided header for a payout request.')

export type PayoutSenderBatchHeader = typeof PayoutSenderBatchHeaderSchema.infer

export const PayoutHeaderSchema = type({
  payout_batch_id: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The PayPal-generated ID for a payout.'),
  batch_status: BatchEnumSchema.describe(
    'The PayPal-generated payout status. If the payout passes preliminary checks, the status is `PENDING`.',
  ),
  'time_created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The date and time when processing for the payout began, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  sender_batch_header: PayoutSenderBatchHeaderSchema.describe(
    'The original payout header, as provided by the payment sender.',
  ),
}).describe(
  'The payout header that is returned in response to a payout header request. Shows details for an entire payout request.',
)

export type PayoutHeader = typeof PayoutHeaderSchema.infer

export const PayoutSchema = type({
  'batch_header?': PayoutHeaderSchema.describe('The payout header.'),
  'links?': DefinitionsLinkDescriptionListSchema,
}).describe('The create payout response.')

export type Payout = typeof PayoutSchema.infer

export const PayoutBatchHeaderSchema = type({
  payout_batch_id: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The PayPal-generated ID for a payout.'),
  batch_status: BatchEnumSchema.describe(
    'The PayPal-generated payout status. If the payout passes preliminary checks, the status is `PENDING`.',
  ),
  'time_created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The date and time when processing for the payout began, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  'time_completed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The date and time when processing for the payout was completed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  'time_closed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The date and time when the payout was closed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). A payout is considered closed when all items in a batch are processed and the available balance from the temporary hold is released.',
    ),
  sender_batch_header: PayoutSenderBatchHeaderSchema.describe(
    'The original payout header, as provided by the payment sender.',
  ),
  'funding_source?': FundingSourceSchema.describe(
    'The ID to differentiate a PayPal balance-funded transaction from a PayPal treasury-funded transaction.',
  ),
  'amount?': CurrencySchema.describe('The currency and total amount requested for the payouts.'),
  'fees?': CurrencySchema.describe(
    'The currency and amount of the total estimate for the applicable payouts fees. Initially, the fee is `0`. The fee is populated after the payout moves to the `PROCESSING` state.',
  ),
}).describe(
  'The payout header that is returned in response to a payout header request. Shows details for an entire payout request.',
)

export type PayoutBatchHeader = typeof PayoutBatchHeaderSchema.infer

export const TransactionEnumSchema = type(
  "'SUCCESS' | 'FAILED' | 'PENDING' | 'UNCLAIMED' | 'RETURNED' | 'ONHOLD' | 'BLOCKED' | 'REFUNDED' | 'REVERSED'",
).describe(
  'The item transaction status.<blockquote><strong>Note:</strong> For <code>POST/v1/payments/payouts-item/{payout_item_id}/cancel</code>, the only possible <code>transaction_status</code> value is <code>RETURNED</code>.</blockquote>',
)

export type TransactionEnum = typeof TransactionEnumSchema.infer

export const RecipientWalletEnumSchema = type("'PAYPAL' | 'VENMO'").describe(
  "The wallet where the recipient receives the payout. Payouts to Venmo recipients require a 'note' string and a US mobile phone number.",
)

export type RecipientWalletEnum = typeof RecipientWalletEnumSchema.infer

export const PayoutItemDetailSchema = type({
  'recipient_type?': RecipientEnumSchema,
  amount: CurrencySchema.describe(
    'The currency and amount of payout item. Might be an integer for currencies like `JPY` that are not typically fractional or a decimal fraction for currencies like `TND` that are subdivided into thousandths. For the required number of decimal places for a currency code, see [Currency codes - ISO 4217](https://www.iso.org/iso-4217-currency-codes.html).',
  ),
  'note?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe(
      'The sender-specified note for notifications. Supports up to 4000 ASCII characters and 1000 non-ASCII characters.',
    ),
  receiver: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The receiver of the payment. Corresponds to the `recipient_type` value in the request.',
    ),
  'sender_item_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
    .describe('A sender-specified ID number. Tracks the payout in an accounting system.'),
  'recipient_name?': NameSchema.describe(
    'The name of the recipient where money is credited. For `UNCLAIMED` payments, the recipient name is populated after the payment is claimed.',
  ),
  'recipient_wallet?': RecipientWalletEnumSchema.describe('The recipient wallet.'),
  'purpose?': PurposeEnumSchema.describe('The purpose of the transaction.'),
}).describe('The details for a sender-created payout to a single recipient.')

export type PayoutItemDetail = typeof PayoutItemDetailSchema.infer

export const PayoutCurrencyConversionSchema = type({
  'from_amount?': CurrencySchema.describe('The amount that is converted from.'),
  'to_amount?': CurrencySchema.describe('The amount that is converted to.'),
  'exchange_rate?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The exchange rate that is applied for this payout.'),
}).describe('The currency conversion resource.')

export type PayoutCurrencyConversion = typeof PayoutCurrencyConversionSchema.infer

export const PayoutBatchItemsDefinitionsLinkDescriptionListSchema = type(
  type(LinkDescriptionSchema).array(),
)
  .and(type('0 <= unknown[] <= 15000'))
  .describe('An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).')

export type PayoutBatchItemsDefinitionsLinkDescriptionList =
  typeof PayoutBatchItemsDefinitionsLinkDescriptionListSchema.infer

export const PayoutBatchItemsSchema = type({
  payout_item_id: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The ID for the payout item. Viewable when you show details for a payout.'),
  'transaction_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The PayPal-generated ID for the transaction.'),
  'activity_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe(
      'The unique PayPal-generated common ID created to link sender side and receiver side transaction. Used for tracking.',
    ),
  'transaction_status?': TransactionEnumSchema,
  'payout_item_fee?': CurrencySchema.describe('The fee, in U.S. dollars.'),
  payout_batch_id: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The PayPal-generated ID for the payout.'),
  payout_item: PayoutItemDetailSchema.describe(
    'The sender-provided information for the payout item.',
  ),
  'currency_conversion?': PayoutCurrencyConversionSchema.describe(
    'The currency conversion applicable for this payout item.',
  ),
  'time_processed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The date and time when this item was last processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  'errors?': ErrorSchema,
  'links?': PayoutBatchItemsDefinitionsLinkDescriptionListSchema,
}).describe('The payout item status and other details.')

export type PayoutBatchItems = typeof PayoutBatchItemsSchema.infer

export const PayoutBatchItemsListSchema = type(type(PayoutBatchItemsSchema).array())
  .and(type('0 <= unknown[] <= 15000'))
  .describe('An array of individual items.')

export type PayoutBatchItemsList = typeof PayoutBatchItemsListSchema.infer

export const PayoutBatchDefinitionsLinkDescriptionListSchema = type(
  type(LinkDescriptionSchema).array(),
)
  .and(type('0 <= unknown[] <= 15000'))
  .describe('An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).')

export type PayoutBatchDefinitionsLinkDescriptionList =
  typeof PayoutBatchDefinitionsLinkDescriptionListSchema.infer

export const PayoutBatchSchema = type({
  'total_items?': type('number.integer >= 0 & number.integer <= 15000').describe(
    'The total number of items in the full result list.',
  ),
  'total_pages?': type('number.integer >= 0 & number.integer <= 1000').describe(
    'The total number of pages.',
  ),
  'batch_header?': PayoutBatchHeaderSchema.describe(
    'A payout header. Includes the generated payout status.',
  ),
  'items?': PayoutBatchItemsListSchema,
  'links?': PayoutBatchDefinitionsLinkDescriptionListSchema,
}).describe('The PayPal-generated batch status.')

export type PayoutBatch = typeof PayoutBatchSchema.infer

export const PayoutItemDefinitionsLinkDescriptionListSchema = type(
  type(LinkDescriptionSchema).array(),
)
  .and(type('0 <= unknown[] <= 15000'))
  .describe('An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).')

export type PayoutItemDefinitionsLinkDescriptionList =
  typeof PayoutItemDefinitionsLinkDescriptionListSchema.infer

export const PayoutItemSchema = type({
  payout_item_id: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The ID for the payout item. Visible when you show details for a payout.'),
  'transaction_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The PayPal-generated ID for the transaction.'),
  'activity_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe(
      'The unique PayPal-generated common ID that links the sender- and receiver-side transactions. Used for tracking.',
    ),
  'transaction_status?': TransactionEnumSchema,
  'payout_item_fee?': CurrencySchema.describe(
    'The estimate for the payout fee. Initially, the fee is `0`. The fee is populated after the item moves to the `PENDING` state',
  ),
  payout_batch_id: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The PayPal-generated ID for the payout batch.'),
  'sender_batch_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'A sender-specified ID. Tracks the payout in an accounting system. Should be unique within 30 days.',
    ),
  payout_item: PayoutItemDetailSchema.describe(
    'The sender-provided information for the payout item.',
  ),
  'currency_conversion?': PayoutCurrencyConversionSchema.describe(
    'The currency conversion applicable for this payout item.',
  ),
  'time_processed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The date and time when this item was last processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  'errors?': ErrorSchema.describe('The error details.'),
  'links?': PayoutItemDefinitionsLinkDescriptionListSchema,
}).describe(
  'The payout item status and other details. A <code>payout_item_id</code> helps you identify denied payments. If a payment is denied, you can use the <code>payout_item_id</code> to identify the payment even if it lacks a <code>transaction_id</code>.',
)

export type PayoutItem = typeof PayoutItemSchema.infer

export const PaypalRequestIdParamsSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
export const IdParamsSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
export const FieldsParamsSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
export const PageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0 & number.integer <= 1000')
export const PageSizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0 & number.integer <= 1000')
export const TotalRequiredParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const PayoutItemIdParamsSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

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

export const postV1PaymentsPayoutsHandler = defineHandler({
  header: {
    '~standard': type({
      'paypal-request-id?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  json: { '~standard': CreatePayoutRequestSchema['~standard'] },
  response: { '~standard': PayoutSchema['~standard'] },
})

export const getV1PaymentsPayoutsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PayoutBatchSchema['~standard'] },
})

export const getV1PaymentsPayoutsItemPayoutItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      payout_item_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    })['~standard'],
  },
  response: { '~standard': PayoutItemSchema['~standard'] },
})

export const postV1PaymentsPayoutsItemPayoutItemIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      payout_item_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    })['~standard'],
  },
  response: { '~standard': PayoutItemSchema['~standard'] },
})
