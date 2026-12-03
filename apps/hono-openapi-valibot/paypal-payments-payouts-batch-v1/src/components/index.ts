import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const PhoneSchema = v.pipe(
  v.pipe(
    v.object({
      country_code: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,3}?$/), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description(
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
      ),
      national_number: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,14}?$/), v.minCodePoints(1), v.maxCodePoints(14)),
        v.description(
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
      ),
      extension_number: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{1,15}?$/), v.minCodePoints(1), v.maxCodePoints(15)),
          v.description('The extension number.'),
        ),
      ),
    }),
    v.description(
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    ),
  ),
  v.metadata({ ref: 'phone' }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const AlternateNotificationMethodSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        phone: v.pipe(PhoneSchema, v.description('The mobile phone number of the receiver.')),
      }),
    ),
    v.description(
      'Captures additional notification modes to reach out to the receiver regarding this payment.',
    ),
  ),
  v.metadata({ ref: 'alternate_notification_method' }),
)

export type AlternateNotificationMethod = v.InferOutput<typeof AlternateNotificationMethodSchema>

export const ApplicationContextSchema = v.pipe(
  v.pipe(
    v.object({
      social_feed_privacy: v.pipe(
        v.optional(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(15)),
          'PRIVATE',
        ),
        v.description(
          "This attribute controls the privacy of a payout transaction in recipient’s feed. PUBLIC, FRIENDS_ONLY & PRIVATE are the values that can be used. PUBLIC - The payment displays on the recipient's public Venmo feed. FRIENDS_ONLY - The payment displays only to the recipient's Venmo friends. PRIVATE - The payment displays only on the recipient's personal feed. Defaults to `PRIVATE` if left blank.",
        ),
      ),
      holler_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description(
            'Link to a Holler sticker. For Venmo recipients, the sticker displays with the payout message. The maximum URL length is 151.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      logo_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description(
            "Link to a logo that displays as the sender's profile image in the recipient's Venmo feed. Used to add or update the business profile image. Max image size: 1024 x 1024 pixels. The image should be square and maximum URL length is 2000.",
          ),
        ),
      ),
    }),
    v.description('Metadata for Venmo transactions.'),
  ),
  v.metadata({ ref: 'application_context' }),
)

export type ApplicationContext = v.InferOutput<typeof ApplicationContextSchema>

export const BatchEnumSchema = v.pipe(
  v.pipe(
    v.picklist(['DENIED', 'PENDING', 'PROCESSING', 'SUCCESS', 'CANCELED']),
    v.description('The payouts status.'),
  ),
  v.metadata({ ref: 'batch_enum' }),
)

export type BatchEnum = v.InferOutput<typeof BatchEnumSchema>

export const SenderBatchHeaderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sender_batch_id: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description(
            'A sender-specified ID number. Tracks the payout in an accounting system.<blockquote><strong>Note:</strong> <p>PayPal does not process duplicate payouts. If you specify a <code>sender_batch_id</code> that was used in the last 30 days, the API rejects the request with an error message that shows the duplicate <code>sender_batch_id</code> and includes a HATEOAS link to the original payout with the same <code>sender_batch_id</code>.</p><p>If you receive an HTTP <code>5<i>nn</i></code> status code, you can safely retry the request with the same <code>sender_batch_id</code>. The API completes a payment only once for a <code>sender_batch_id</code> that is used within 30 days.</p></blockquote>',
          ),
        ),
        recipient_type: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(13)),
          v.description(
            'The ID type that identifies the recipient of the payment. For example, <code>EMAIL</code>.',
          ),
        ),
        email_subject: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(255)),
          v.description(
            'The subject line for the email that PayPal sends when payment for a payout item completes. The subject line is the same for all recipients. Value is an alphanumeric string of up to 255 single-byte characters.',
          ),
        ),
        email_message: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description(
            'The email message that PayPal sends when the payout item completes. The message is the same for all recipients.',
          ),
        ),
        note: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description(
            'The payouts and item-level notes are concatenated in the email. The maximum combined length of the notes is 1000 characters.',
          ),
        ),
      }),
    ),
    v.description('The sender-provided payout header for a payout request.'),
  ),
  v.metadata({ ref: 'sender_batch_header' }),
)

export type SenderBatchHeader = v.InferOutput<typeof SenderBatchHeaderSchema>

export const CurrencySchema = v.pipe(
  v.pipe(
    v.object({
      currency: v.pipe(
        v.string(),
        v.description(
          'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/).',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency codes - ISO 4217](https://www.iso.org/iso-4217-currency-codes.html).',
        ),
      ),
    }),
    v.description(
      'The currency and amount for a financial transaction, such as a balance or payment due.',
    ),
  ),
  v.metadata({ ref: 'currency' }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const LanguageSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}))?$/),
      v.minCodePoints(2),
      v.maxCodePoints(10),
    ),
    v.description(
      'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/docs/integration/direct/rest/country-codes/).',
    ),
  ),
  v.metadata({ ref: 'language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const PurposeEnumSchema = v.pipe(
  v.pipe(
    v.picklist([
      'AWARDS',
      'PRIZES',
      'DONATIONS',
      'GOODS',
      'SERVICES',
      'REBATES',
      'CASHBACK',
      'DISCOUNTS',
      'NON_GOODS_OR_SERVICES',
    ]),
    v.description('The purpose of the transaction.'),
  ),
  v.metadata({ ref: 'purpose_enum' }),
)

export type PurposeEnum = v.InferOutput<typeof PurposeEnumSchema>

export const PayoutItemRequestSchema = v.pipe(
  v.pipe(
    v.object({
      recipient_type: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(13)),
          v.description(
            'The recipient type. Value is:<ul><li><p><code>EMAIL</code>. The unencrypted email. Value is a string of up to 127 single-byte characters.</p></li><li><p><code>PHONE</code>. The unencrypted phone number.</p><blockquote><strong>Note:</strong> The PayPal sandbox does not support the <code>PHONE</code> recipient type.</blockquote></li><li><p><code>PAYPAL_ID</code>. The encrypted PayPal account number.</p></li><li><p><code>USER_HANDLE</code>. User handle (or) Username associated with Venmo account.</p></li></ul><br/>If the <code>sender_batch_header</code> includes the <code>recipient_type</code> attribute, payout items use the <code>recipient_type</code> of the <code>sender_batch_header</code>, unless a payout item has its own <code>recipient_type</code> attribute. If the <code>sender_batch_header</code> omits the <code>recipient_type</code> attribute, each payout item must include its own <code>recipient_type</code> value.',
          ),
        ),
      ),
      amount: v.pipe(CurrencySchema, v.description('The currency and amount to pay the receiver.')),
      note: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            'The sender-specified note for notifications. Supports up to 4000 ASCII characters and 1000 non-ASCII characters.',
          ),
        ),
      ),
      receiver: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(127)),
        v.description(
          'The receiver of the payment. Corresponds to the `recipient_type` value in the request. Max value of up to 127 single-byte characters.',
        ),
      ),
      sender_item_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(63)),
          v.description(
            'The sender-specified ID number. Tracks the payout in an accounting system.',
          ),
        ),
      ),
      recipient_wallet: v.pipe(
        v.optional(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(36)),
          'PAYPAL',
        ),
        v.description('The recipient wallet.'),
      ),
      alternate_notification_method: v.optional(
        v.pipe(
          AlternateNotificationMethodSchema,
          v.description(
            'Captures additional notification modes to reach out to the receiver regarding this payment.',
          ),
        ),
      ),
      notification_language: v.optional(
        v.pipe(
          LanguageSchema,
          v.description(
            "The language in which to show the payout recipient's email message. Used only when the recipient does not have a PayPal account. If you omit the language or provide invalid language and the recipient does not have a PayPal account, the email message is sent in the language of the merchant's PayPal account.",
          ),
        ),
      ),
      application_context: v.optional(
        v.pipe(
          ApplicationContextSchema,
          v.description('Metadata for accepting additional information from merchants to Venmo.'),
        ),
      ),
      purpose: v.optional(
        v.pipe(PurposeEnumSchema, v.description('The purpose of the transaction.')),
      ),
    }),
    v.description('The sender-created payout to a recipient.'),
  ),
  v.metadata({ ref: 'payout_item_request' }),
)

export type PayoutItemRequest = v.InferOutput<typeof PayoutItemRequestSchema>

export const PayoutItemRequestListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(PayoutItemRequestSchema), v.minLength(1), v.maxLength(15000)),
    v.description('An array of individual payout items.'),
  ),
  v.metadata({ ref: 'payout_item_request_list' }),
)

export type PayoutItemRequestList = v.InferOutput<typeof PayoutItemRequestListSchema>

export const CreatePayoutRequestSchema = v.pipe(
  v.pipe(
    v.object({
      sender_batch_header: v.pipe(
        SenderBatchHeaderSchema,
        v.description('The sender-provided payout header for a payout request.'),
      ),
      items: PayoutItemRequestListSchema,
    }),
    v.description('The create payout request.'),
  ),
  v.metadata({ ref: 'create_payout_request' }),
)

export type CreatePayoutRequest = v.InferOutput<typeof CreatePayoutRequestSchema>

export const LinkDescriptionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'link_description' }),
)

export type LinkDescription = v.InferOutput<typeof LinkDescriptionSchema>

export const DefinitionsLinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(1), v.maxLength(15000)),
    v.description(
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'definitions-link_description_list' }),
)

export type DefinitionsLinkDescriptionList = v.InferOutput<
  typeof DefinitionsLinkDescriptionListSchema
>

export const ErrorDetails2Schema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error_details-2' }),
)

export type ErrorDetails2 = v.InferOutput<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = v.pipe(
  v.pipe(
    v.array(ErrorDetails2Schema),
    v.description('An array of additional details about the error.'),
  ),
  v.metadata({ ref: 'error_details_list' }),
)

export type ErrorDetailsList = v.InferOutput<typeof ErrorDetailsListSchema>

export const LinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.array(LinkDescriptionSchema),
    v.description(
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'link_description_list' }),
)

export type LinkDescriptionList = v.InferOutput<typeof LinkDescriptionListSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorLocationSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['body', 'path', 'query']), 'body'),
    v.description(
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    ),
  ),
  v.metadata({ ref: 'error_location' }),
)

export type ErrorLocation = v.InferOutput<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error_details' }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error_link_description' }),
)

export type ErrorLinkDescription = v.InferOutput<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error_400' }),
)

export type Error400 = v.InferOutput<typeof Error400Schema>

export const Error401Schema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error_401' }),
)

export type Error401 = v.InferOutput<typeof Error401Schema>

export const Error403Schema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error_403' }),
)

export type Error403 = v.InferOutput<typeof Error403Schema>

export const Error404Schema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error_404' }),
)

export type Error404 = v.InferOutput<typeof Error404Schema>

export const Error409Schema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error_409' }),
)

export type Error409 = v.InferOutput<typeof Error409Schema>

export const Error415Schema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error_415' }),
)

export type Error415 = v.InferOutput<typeof Error415Schema>

export const Error422Schema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error_422' }),
)

export type Error422 = v.InferOutput<typeof Error422Schema>

export const Error500Schema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error_500' }),
)

export type Error500 = v.InferOutput<typeof Error500Schema>

export const Error503Schema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error_503' }),
)

export type Error503 = v.InferOutput<typeof Error503Schema>

export const ErrorDefaultSchema = v.pipe(
  v.pipe(
    v.union([
      Error400Schema,
      Error401Schema,
      Error403Schema,
      Error404Schema,
      Error409Schema,
      Error415Schema,
      Error422Schema,
      Error500Schema,
      Error503Schema,
    ]),
    v.description('The default error response.'),
  ),
  v.metadata({ ref: 'error_default' }),
)

export type ErrorDefault = v.InferOutput<typeof ErrorDefaultSchema>

export const FundingSourceSchema = v.pipe(
  v.pipe(v.literal('BALANCE'), v.description('Identifies a funding source type.')),
  v.metadata({ ref: 'funding_source' }),
)

export type FundingSource = v.InferOutput<typeof FundingSourceSchema>

export const NameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        prefix: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description("The prefix, or title, to the party's name."),
        ),
        given_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description("When the party is a person, the party's given, or first, name."),
        ),
        surname: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description(
            "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
          ),
        ),
        middle_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description(
            "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
          ),
        ),
        suffix: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description("The suffix for the party's name."),
        ),
        alternate_full_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description(
            "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
          ),
        ),
        full_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description("When the party is a person, the party's full name."),
        ),
      }),
    ),
    v.description('The name of the party.'),
  ),
  v.metadata({ ref: 'name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const RecipientEnumSchema = v.pipe(
  v.pipe(
    v.picklist(['EMAIL', 'PHONE', 'PAYPAL_ID']),
    v.description('The ID type that identifies the payment receiver.'),
  ),
  v.metadata({ ref: 'recipient_enum' }),
)

export type RecipientEnum = v.InferOutput<typeof RecipientEnumSchema>

export const PayoutSenderBatchHeaderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sender_batch_id: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description(
            'The sender-specified ID number. Tracks the payout in an accounting system.<blockquote><strong>Note:</strong> <p>PayPal does not process duplicate payouts. If you specify a <code>sender_batch_id</code> that was used in the last 30 days, the API rejects the request with an error message that shows the duplicate <code>sender_batch_id</code> and includes a HATEOAS link to the original payout with the same <code>sender_batch_id</code>.</p><p>If you receive an HTTP <code>5<i>nn</i></code> status code, you can safely retry the request with the same <code>sender_batch_id</code>. The API completes a payment only once for a <code>sender_batch_id</code> that is used within 30 days.</p></blockquote>',
          ),
        ),
        recipient_type: RecipientEnumSchema,
        email_subject: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(255)),
          v.description(
            'The subject line for the email that PayPal sends when payment for a payout item completes. The subject line is the same for all recipients. Value is an alphanumeric string with a maximum length of 255 single-byte characters.',
          ),
        ),
        email_message: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description(
            'The email message that PayPal sends when the payout item completes. The message is the same for all recipients.',
          ),
        ),
      }),
    ),
    v.description('The sender-provided header for a payout request.'),
  ),
  v.metadata({ ref: 'payout_sender_batch_header' }),
)

export type PayoutSenderBatchHeader = v.InferOutput<typeof PayoutSenderBatchHeaderSchema>

export const PayoutHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      payout_batch_id: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(30)),
        v.description('The PayPal-generated ID for a payout.'),
      ),
      batch_status: v.pipe(
        BatchEnumSchema,
        v.description(
          'The PayPal-generated payout status. If the payout passes preliminary checks, the status is `PENDING`.',
        ),
      ),
      time_created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.minCodePoints(0),
            v.maxCodePoints(100),
          ),
          v.description(
            'The date and time when processing for the payout began, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
      ),
      sender_batch_header: v.pipe(
        PayoutSenderBatchHeaderSchema,
        v.description('The original payout header, as provided by the payment sender.'),
      ),
    }),
    v.description(
      'The payout header that is returned in response to a payout header request. Shows details for an entire payout request.',
    ),
  ),
  v.metadata({ ref: 'payout_header' }),
)

export type PayoutHeader = v.InferOutput<typeof PayoutHeaderSchema>

export const PayoutSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batch_header: v.pipe(PayoutHeaderSchema, v.description('The payout header.')),
        links: DefinitionsLinkDescriptionListSchema,
      }),
    ),
    v.description('The create payout response.'),
  ),
  v.metadata({ ref: 'payout' }),
)

export type Payout = v.InferOutput<typeof PayoutSchema>

export const PayoutBatchHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      payout_batch_id: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(30)),
        v.description('The PayPal-generated ID for a payout.'),
      ),
      batch_status: v.pipe(
        BatchEnumSchema,
        v.description(
          'The PayPal-generated payout status. If the payout passes preliminary checks, the status is `PENDING`.',
        ),
      ),
      time_created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.minCodePoints(0),
            v.maxCodePoints(100),
          ),
          v.description(
            'The date and time when processing for the payout began, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
      ),
      time_completed: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.minCodePoints(0),
            v.maxCodePoints(100),
          ),
          v.description(
            'The date and time when processing for the payout was completed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
      ),
      time_closed: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.minCodePoints(0),
            v.maxCodePoints(100),
          ),
          v.description(
            'The date and time when the payout was closed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). A payout is considered closed when all items in a batch are processed and the available balance from the temporary hold is released.',
          ),
        ),
      ),
      sender_batch_header: v.pipe(
        PayoutSenderBatchHeaderSchema,
        v.description('The original payout header, as provided by the payment sender.'),
      ),
      funding_source: v.optional(
        v.pipe(
          FundingSourceSchema,
          v.description(
            'The ID to differentiate a PayPal balance-funded transaction from a PayPal treasury-funded transaction.',
          ),
        ),
      ),
      amount: v.optional(
        v.pipe(
          CurrencySchema,
          v.description('The currency and total amount requested for the payouts.'),
        ),
      ),
      fees: v.optional(
        v.pipe(
          CurrencySchema,
          v.description(
            'The currency and amount of the total estimate for the applicable payouts fees. Initially, the fee is `0`. The fee is populated after the payout moves to the `PROCESSING` state.',
          ),
        ),
      ),
    }),
    v.description(
      'The payout header that is returned in response to a payout header request. Shows details for an entire payout request.',
    ),
  ),
  v.metadata({ ref: 'payout_batch_header' }),
)

export type PayoutBatchHeader = v.InferOutput<typeof PayoutBatchHeaderSchema>

export const TransactionEnumSchema = v.pipe(
  v.pipe(
    v.picklist([
      'SUCCESS',
      'FAILED',
      'PENDING',
      'UNCLAIMED',
      'RETURNED',
      'ONHOLD',
      'BLOCKED',
      'REFUNDED',
      'REVERSED',
    ]),
    v.description(
      'The item transaction status.<blockquote><strong>Note:</strong> For <code>POST/v1/payments/payouts-item/{payout_item_id}/cancel</code>, the only possible <code>transaction_status</code> value is <code>RETURNED</code>.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'transaction_enum' }),
)

export type TransactionEnum = v.InferOutput<typeof TransactionEnumSchema>

export const RecipientWalletEnumSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['PAYPAL', 'VENMO']), 'PAYPAL'),
    v.description(
      "The wallet where the recipient receives the payout. Payouts to Venmo recipients require a 'note' string and a US mobile phone number.",
    ),
  ),
  v.metadata({ ref: 'recipient_wallet_enum' }),
)

export type RecipientWalletEnum = v.InferOutput<typeof RecipientWalletEnumSchema>

export const PayoutItemDetailSchema = v.pipe(
  v.pipe(
    v.object({
      recipient_type: v.optional(RecipientEnumSchema),
      amount: v.pipe(
        CurrencySchema,
        v.description(
          'The currency and amount of payout item. Might be an integer for currencies like `JPY` that are not typically fractional or a decimal fraction for currencies like `TND` that are subdivided into thousandths. For the required number of decimal places for a currency code, see [Currency codes - ISO 4217](https://www.iso.org/iso-4217-currency-codes.html).',
        ),
      ),
      note: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            'The sender-specified note for notifications. Supports up to 4000 ASCII characters and 1000 non-ASCII characters.',
          ),
        ),
      ),
      receiver: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(127)),
        v.description(
          'The receiver of the payment. Corresponds to the `recipient_type` value in the request.',
        ),
      ),
      sender_item_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(63)),
          v.description('A sender-specified ID number. Tracks the payout in an accounting system.'),
        ),
      ),
      recipient_name: v.optional(
        v.pipe(
          NameSchema,
          v.description(
            'The name of the recipient where money is credited. For `UNCLAIMED` payments, the recipient name is populated after the payment is claimed.',
          ),
        ),
      ),
      recipient_wallet: v.optional(
        v.pipe(RecipientWalletEnumSchema, v.description('The recipient wallet.')),
      ),
      purpose: v.optional(
        v.pipe(PurposeEnumSchema, v.description('The purpose of the transaction.')),
      ),
    }),
    v.description('The details for a sender-created payout to a single recipient.'),
  ),
  v.metadata({ ref: 'payout_item_detail' }),
)

export type PayoutItemDetail = v.InferOutput<typeof PayoutItemDetailSchema>

export const PayoutCurrencyConversionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        from_amount: v.pipe(CurrencySchema, v.description('The amount that is converted from.')),
        to_amount: v.pipe(CurrencySchema, v.description('The amount that is converted to.')),
        exchange_rate: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(30)),
          v.description('The exchange rate that is applied for this payout.'),
        ),
      }),
    ),
    v.description('The currency conversion resource.'),
  ),
  v.metadata({ ref: 'payout_currency_conversion' }),
)

export type PayoutCurrencyConversion = v.InferOutput<typeof PayoutCurrencyConversionSchema>

export const PayoutBatchItemsDefinitionsLinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(0), v.maxLength(15000)),
    v.description(
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'payout_batch_items_definitions-link_description_list' }),
)

export type PayoutBatchItemsDefinitionsLinkDescriptionList = v.InferOutput<
  typeof PayoutBatchItemsDefinitionsLinkDescriptionListSchema
>

export const PayoutBatchItemsSchema = v.pipe(
  v.pipe(
    v.object({
      payout_item_id: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(30)),
        v.description('The ID for the payout item. Viewable when you show details for a payout.'),
      ),
      transaction_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(30)),
          v.description('The PayPal-generated ID for the transaction.'),
        ),
      ),
      activity_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(30)),
          v.description(
            'The unique PayPal-generated common ID created to link sender side and receiver side transaction. Used for tracking.',
          ),
        ),
      ),
      transaction_status: v.optional(TransactionEnumSchema),
      payout_item_fee: v.optional(
        v.pipe(CurrencySchema, v.description('The fee, in U.S. dollars.')),
      ),
      payout_batch_id: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(30)),
        v.description('The PayPal-generated ID for the payout.'),
      ),
      payout_item: v.pipe(
        PayoutItemDetailSchema,
        v.description('The sender-provided information for the payout item.'),
      ),
      currency_conversion: v.optional(
        v.pipe(
          PayoutCurrencyConversionSchema,
          v.description('The currency conversion applicable for this payout item.'),
        ),
      ),
      time_processed: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.minCodePoints(0),
            v.maxCodePoints(100),
          ),
          v.description(
            'The date and time when this item was last processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
      ),
      errors: v.optional(ErrorSchema),
      links: v.optional(PayoutBatchItemsDefinitionsLinkDescriptionListSchema),
    }),
    v.description('The payout item status and other details.'),
  ),
  v.metadata({ ref: 'payout_batch_items' }),
)

export type PayoutBatchItems = v.InferOutput<typeof PayoutBatchItemsSchema>

export const PayoutBatchItemsListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(PayoutBatchItemsSchema), v.minLength(0), v.maxLength(15000)),
    v.description('An array of individual items.'),
  ),
  v.metadata({ ref: 'payout_batch_items_list' }),
)

export type PayoutBatchItemsList = v.InferOutput<typeof PayoutBatchItemsListSchema>

export const PayoutBatchDefinitionsLinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(0), v.maxLength(15000)),
    v.description(
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'payout_batch_definitions-link_description_list' }),
)

export type PayoutBatchDefinitionsLinkDescriptionList = v.InferOutput<
  typeof PayoutBatchDefinitionsLinkDescriptionListSchema
>

export const PayoutBatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_items: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15000)),
          v.description('The total number of items in the full result list.'),
        ),
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          v.description('The total number of pages.'),
        ),
        batch_header: v.pipe(
          PayoutBatchHeaderSchema,
          v.description('A payout header. Includes the generated payout status.'),
        ),
        items: PayoutBatchItemsListSchema,
        links: PayoutBatchDefinitionsLinkDescriptionListSchema,
      }),
    ),
    v.description('The PayPal-generated batch status.'),
  ),
  v.metadata({ ref: 'payout_batch' }),
)

export type PayoutBatch = v.InferOutput<typeof PayoutBatchSchema>

export const PayoutItemDefinitionsLinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(0), v.maxLength(15000)),
    v.description(
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'payout_item_definitions-link_description_list' }),
)

export type PayoutItemDefinitionsLinkDescriptionList = v.InferOutput<
  typeof PayoutItemDefinitionsLinkDescriptionListSchema
>

export const PayoutItemSchema = v.pipe(
  v.pipe(
    v.object({
      payout_item_id: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(30)),
        v.description('The ID for the payout item. Visible when you show details for a payout.'),
      ),
      transaction_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(30)),
          v.description('The PayPal-generated ID for the transaction.'),
        ),
      ),
      activity_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(30)),
          v.description(
            'The unique PayPal-generated common ID that links the sender- and receiver-side transactions. Used for tracking.',
          ),
        ),
      ),
      transaction_status: v.optional(TransactionEnumSchema),
      payout_item_fee: v.optional(
        v.pipe(
          CurrencySchema,
          v.description(
            'The estimate for the payout fee. Initially, the fee is `0`. The fee is populated after the item moves to the `PENDING` state',
          ),
        ),
      ),
      payout_batch_id: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(30)),
        v.description('The PayPal-generated ID for the payout batch.'),
      ),
      sender_batch_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description(
            'A sender-specified ID. Tracks the payout in an accounting system. Should be unique within 30 days.',
          ),
        ),
      ),
      payout_item: v.pipe(
        PayoutItemDetailSchema,
        v.description('The sender-provided information for the payout item.'),
      ),
      currency_conversion: v.optional(
        v.pipe(
          PayoutCurrencyConversionSchema,
          v.description('The currency conversion applicable for this payout item.'),
        ),
      ),
      time_processed: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(100),
          ),
          v.description(
            'The date and time when this item was last processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
      ),
      errors: v.optional(v.pipe(ErrorSchema, v.description('The error details.'))),
      links: v.optional(PayoutItemDefinitionsLinkDescriptionListSchema),
    }),
    v.description(
      'The payout item status and other details. A <code>payout_item_id</code> helps you identify denied payments. If a payment is denied, you can use the <code>payout_item_id</code> to identify the payment even if it lacks a <code>transaction_id</code>.',
    ),
  ),
  v.metadata({ ref: 'payout_item' }),
)

export type PayoutItem = v.InferOutput<typeof PayoutItemSchema>

export const PaypalRequestIdParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
)
export const IdParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
)
export const FieldsParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
)
export const PageParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      '1',
    ),
    v.metadata({ default: 1 }),
  ),
)
export const PageSizeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
    v.maxValue(1000),
  ),
)
export const TotalRequiredParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const PayoutItemIdParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(32)),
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
