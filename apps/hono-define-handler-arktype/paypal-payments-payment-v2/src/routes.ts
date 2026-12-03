import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StandardHeaderSchemaSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16000 || ctx.mustBe('at most 16000 characters'))
  .describe(
    'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
  )

export type StandardHeaderSchema = typeof StandardHeaderSchemaSchema.infer

export const EmailAddressSchema = type('string')
  .and(
    /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .describe(
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  )

export type EmailAddress = typeof EmailAddressSchema.infer

export const CardBrandSchema = type
  .enumerated(
    'VISA',
    'MASTERCARD',
    'DISCOVER',
    'AMEX',
    'SOLO',
    'JCB',
    'STAR',
    'DELTA',
    'SWITCH',
    'MAESTRO',
    'CB_NATIONALE',
    'CONFIGOGA',
    'CONFIDIS',
    'ELECTRON',
    'CETELEM',
    'CHINA_UNION_PAY',
    'DINERS',
    'ELO',
    'HIPER',
    'HIPERCARD',
    'RUPAY',
    'GE',
    'SYNCHRONY',
    'EFTPOS',
    'CARTE_BANCAIRE',
    'STAR_ACCESS',
    'PULSE',
    'NYCE',
    'ACCEL',
    'UNKNOWN',
  )
  .describe('The card network or brand. Applies to credit, debit, gift, and payment cards.')

export type CardBrand = typeof CardBrandSchema.infer

export const EmailSchema = type('string')
  .and(
    /^.*(?:[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+)*|(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\]).*$/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .describe(
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  )

export type Email = typeof EmailSchema.infer

export const NetworkTransactionSchema = type({
  'id?': type('string')
    .and(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/)
    .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
    ),
  'date?': type('string')
    .and(/^[0-9]+$/)
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe(
      'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date". For some specific networks, such as MasterCard and Discover, this date field is mandatory when the `previous_network_transaction_reference_id` is passed.',
    ),
  'network?': type(CardBrandSchema).and(
    type('unknown').describe('Name of the card network through which the transaction was routed.'),
  ),
  'acquirer_reference_number?': type('string')
    .and(/^[a-zA-Z0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
    ),
}).describe('Reference values used by the card network to identify a transaction.')

export type NetworkTransaction = typeof NetworkTransactionSchema.infer

export const CurrencyCodeSchema = type('string')
  .and(/^[\S\s]*$/)
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe(
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
  )

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const MoneySchema = type({
  currency_code: CurrencyCodeSchema,
  value: type('string')
    .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
    ),
}).describe(
  'The currency and amount for a financial transaction, such as a balance or payment due.',
)

export type Money = typeof MoneySchema.infer

export const DateTimeSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  )

export type DateTime = typeof DateTimeSchema.infer

export const CountryCode2Schema = type('string')
  .and(/^([A-Z]{2}|C2)$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  )

export type CountryCode2 = typeof CountryCode2Schema.infer

export const Phone2Schema = type({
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

export type Phone2 = typeof Phone2Schema.infer

export const DiscountWithBreakdownSchema = type(MoneySchema)
  .and(type({}))
  .describe(
    'The discount amount and currency code. For list of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
  )

export type DiscountWithBreakdown = typeof DiscountWithBreakdownSchema.infer

export const AmountBreakdownSchema = type({
  'item_total?': type(MoneySchema).and(
    type('unknown').describe(
      'The subtotal for all items. Required if the request includes `purchase_units[].items[].unit_amount`. Must equal the sum of `(items[].unit_amount * items[].quantity)` for all items. <code>item_total.value</code> can not be a negative number.',
    ),
  ),
  'shipping?': type(MoneySchema).and(
    type('unknown').describe(
      'The shipping fee for all items within a given `purchase_unit`. <code>shipping.value</code> can not be a negative number.',
    ),
  ),
  'handling?': type(MoneySchema).and(
    type('unknown').describe(
      'The handling fee for all items within a given `purchase_unit`. <code>handling.value</code> can not be a negative number.',
    ),
  ),
  'tax_total?': type(MoneySchema).and(
    type('unknown').describe(
      'The total tax for all items. Required if the request includes `purchase_units.items.tax`. Must equal the sum of `(items[].tax * items[].quantity)` for all items. <code>tax_total.value</code> can not be a negative number.',
    ),
  ),
  'insurance?': type(MoneySchema).and(
    type('unknown').describe(
      'The insurance fee for all items within a given `purchase_unit`. <code>insurance.value</code> can not be a negative number.',
    ),
  ),
  'shipping_discount?': type(MoneySchema).and(
    type('unknown').describe(
      'The shipping discount for all items within a given `purchase_unit`. <code>shipping_discount.value</code> can not be a negative number.',
    ),
  ),
  'discount?': type(DiscountWithBreakdownSchema).and(
    type('unknown').describe(
      'The discount for all items within a given `purchase_unit`. <code>discount.value</code> can not be a negative number.',
    ),
  ),
}).describe(
  'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.',
)

export type AmountBreakdown = typeof AmountBreakdownSchema.infer

export const AmountWithBreakdownSchema = type(MoneySchema)
  .and(type({ 'breakdown?': AmountBreakdownSchema }))
  .describe(
    'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. For listed of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
  )

export type AmountWithBreakdown = typeof AmountWithBreakdownSchema.infer

export const AccountId2Schema = type('string')
  .and(/^[2-9A-HJ-NP-Z]{13}$/)
  .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
  .describe('The account identifier for a PayPal account.')

export type AccountId2 = typeof AccountId2Schema.infer

export const PayeeBaseSchema = type({
  'email_address?': type(EmailSchema).and(
    type('unknown').describe('The email address of merchant.'),
  ),
  'merchant_id?': type(AccountId2Schema).and(
    type('unknown').describe('The encrypted PayPal account ID of the merchant.'),
  ),
}).describe(
  'The details for the merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
)

export type PayeeBase = typeof PayeeBaseSchema.infer

export const PayeeSchema = type(PayeeBaseSchema)
  .and(type({}))
  .describe(
    'The merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
  )

export type Payee = typeof PayeeSchema.infer

export const LinkSchemaSchema = type({
  'additionalItems?': type({}).describe('Any additional items.'),
  'dependencies?': type({}).describe('The dependencies.'),
  'items?': type({}).describe('An item.'),
  'definitions?': type({}).describe('Definitions.'),
  'patternProperties?': type({}).describe('The pattern properties.'),
  'properties?': type({}).describe('The properties.'),
  'allOf?': type(
    type(type({}).describe('A sub-schema against which the data must validate.')).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of sub-schemas. The data must validate against all sub-schemas.'),
  'anyOf?': type(
    type(type({}).describe('A sub-schema against which the data must validate.')).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of sub-schemas. The data must validate against one or more sub-schemas.'),
  'oneOf?': type(
    type(type({}).describe('A sub-schema against which the data must validate.')).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of sub-schemas. The data must validate against one sub-schema.'),
  'not?': type({}).describe('Not.'),
  'links?': type(type(type({}).describe('A link.')).array())
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of links.'),
  'fragmentResolution?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The fragment resolution.'),
  'media?': type({
    'type?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      )
      .describe(
        'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
      ),
    'binaryEncoding?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      )
      .describe(
        'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
      ),
  }).describe('The media type and context-encoding scheme.'),
  'pathStart?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe("To apply this schema to the instances' URIs, start the URIs with this value."),
}).describe('The request data or link target.')

export type LinkSchema = typeof LinkSchemaSchema.infer

export const LinkDescriptionSchema = type({
  href: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    ),
  rel: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    ),
  'method?': type(
    "'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'PATCH'",
  ).describe('The HTTP method required to make the related call.'),
  'title?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The link title.'),
  'mediaType?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
    ),
  'encType?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The media type in which to submit the request data.'),
  'schema?': type(LinkSchemaSchema).and(
    type('unknown').describe('The schema that describes the request data.'),
  ),
  'targetSchema?': type(LinkSchemaSchema).and(
    type('unknown').describe('The schema that describes the link target.'),
  ),
}).describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')

export type LinkDescription = typeof LinkDescriptionSchema.infer

export const ErrorDetailsSchema = type({
  'field?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    ),
  'value?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The value of the field that caused the error.'),
  'location?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    ),
  issue: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The unique, fine-grained application-level error code.'),
  'links?': type(type(type(LinkDescriptionSchema).and('unknown')).array())
    .and(type('1 <= unknown[] <= 4'))
    .describe(
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
    ),
  'description?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
    ),
}).describe('The error details. Required for client-side `4XX` errors.')

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const ErrorSchema = type({
  name: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The human-readable, unique name of the error.'),
  message: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The message that describes the error.'),
  debug_id: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The PayPal internal ID. Used for correlation purposes.'),
  'details?': type(type(type(ErrorDetailsSchema).and('unknown')).array())
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of additional details about the error.'),
  'links?': type(type(type(LinkDescriptionSchema).and('unknown')).array())
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).'),
}).describe('The error details.')

export type Error = typeof ErrorSchema.infer

export const AuthorizationStatusDetailsSchema = type({
  'reason?': type("'PENDING_REVIEW' | 'DECLINED_BY_RISK_FRAUD_FILTERS'").describe(
    'The reason why the authorized status is `PENDING`.',
  ),
}).describe('The details of the authorized payment status.')

export type AuthorizationStatusDetails = typeof AuthorizationStatusDetailsSchema.infer

export const AuthorizationStatusSchema = type({
  'status?': type(
    "'CREATED' | 'CAPTURED' | 'DENIED' | 'PARTIALLY_CAPTURED' | 'VOIDED' | 'PENDING'",
  ).describe('The status for the authorized payment.'),
  'status_details?': type(AuthorizationStatusDetailsSchema).and(
    type('unknown').describe('The details of the authorized order pending status.'),
  ),
}).describe('The status fields and status details for an authorized payment.')

export type AuthorizationStatus = typeof AuthorizationStatusSchema.infer

export const SellerProtectionSchema = type({
  'status?': type("'ELIGIBLE' | 'PARTIALLY_ELIGIBLE' | 'NOT_ELIGIBLE'").describe(
    'Indicates whether the transaction is eligible for seller protection. For information, see [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
  ),
  'dispute_categories?': type(
    type(
      type("'ITEM_NOT_RECEIVED' | 'UNAUTHORIZED_TRANSACTION'").describe(
        'The condition that is covered for the transaction.',
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of conditions that are covered for the transaction.'),
}).describe(
  'The level of protection offered as defined by [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
)

export type SellerProtection = typeof SellerProtectionSchema.infer

export const LinkSchema2Schema = type({
  'additionalItems?': type({}).describe('Any additional items.'),
  'dependencies?': type({}).describe('Any Dependencies.'),
  'items?': type({}).describe('An item.'),
  'definitions?': type({}).describe('Definitions.'),
  'patternProperties?': type({}).describe('The pattern properties.'),
  'properties?': type({}).describe('Properties.'),
  'allOf?': type(
    type(type({}).describe('A sub-schema against which the data must validate.')).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of sub-schemas. The data must validate against all sub-schemas.'),
  'anyOf?': type(
    type(type({}).describe('A sub-schema against which the data must validate.')).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of sub-schemas. The data must validate against one or more sub-schemas.'),
  'oneOf?': type(
    type(type({}).describe('A sub-schema against which the data must validate.')).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of sub-schemas. The data must validate against one sub-schema.'),
  'not?': type({}).describe('Not.'),
  'links?': type(type(type({}).describe('A link.')).array())
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of links.'),
  'fragmentResolution?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The fragment resolution.'),
  'media?': type({
    'type?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      )
      .describe(
        'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
      ),
    'binaryEncoding?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      )
      .describe(
        'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
      ),
  }).describe('The media type and context-encoding scheme.'),
  'pathStart?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe("To apply this schema to the instances' URIs, start the URIs with this value."),
}).describe('The request data or link target.')

export type LinkSchema2 = typeof LinkSchema2Schema.infer

export const LinkDescription2Schema = type({
  href: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    ),
  rel: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    ),
  'method?': type(
    "'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'PATCH'",
  ).describe('The HTTP method required to make the related call.'),
  'title?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The link title.'),
  'mediaType?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
    ),
  'encType?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The media type in which to submit the request data.'),
  'schema?': type(LinkSchema2Schema).and(
    type('unknown').describe('The schema that describes the request data.'),
  ),
  'targetSchema?': type(LinkSchema2Schema).and(
    type('unknown').describe('The schema that describes the link target.'),
  ),
}).describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')

export type LinkDescription2 = typeof LinkDescription2Schema.infer

export const ActivityTimestampsSchema = type({
  'create_time?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the transaction occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  ),
  'update_time?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the transaction was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  ),
}).describe(
  'The date and time stamps that are common to authorized payment, captured payment, and refund transactions.',
)

export type ActivityTimestamps = typeof ActivityTimestampsSchema.infer

export const AuthorizationSchema = type(
  type(AuthorizationStatusSchema).and(
    type({
      'id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe('The PayPal-generated ID for the authorized payment.'),
      'amount?': type(AmountWithBreakdownSchema).and(
        type('unknown').describe('The amount for this authorized payment.'),
      ),
      'invoice_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe(
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        ),
      'custom_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        ),
      'network_transaction_reference?': NetworkTransactionSchema,
      'seller_protection?': type(SellerProtectionSchema).and('unknown'),
      'expiration_time?': type(DateTimeSchema).and(
        type('unknown').describe(
          'The date and time when the authorized payment expires, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
      ),
      'links?': type(type(type(LinkDescription2Schema).and('unknown')).array())
        .and(type('0 <= unknown[] <= 32767'))
        .describe(
          'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
        ),
    }),
  ),
)
  .and(ActivityTimestampsSchema)
  .describe('The authorized payment transaction.')

export type Authorization = typeof AuthorizationSchema.infer

export const RelatedIdsSchema = type({
  'order_id?': type('string')
    .and(/^[A-Z0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Order ID related to the resource.'),
  'authorization_id?': type('string')
    .and(/^[A-Z0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Authorization ID related to the resource.'),
  'capture_id?': type('string')
    .and(/^[A-Z0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Capture ID related to the resource.'),
}).describe('Identifiers related to a specific resource.')

export type RelatedIds = typeof RelatedIdsSchema.infer

export const SupplementaryDataSchema = type({
  'related_ids?': type(RelatedIdsSchema).and('unknown'),
}).describe('The supplementary data.')

export type SupplementaryData = typeof SupplementaryDataSchema.infer

export const Authorization2Schema = type(AuthorizationSchema)
  .and(
    type({
      'supplementary_data?': type(SupplementaryDataSchema).and('unknown'),
      'payee?': type(PayeeBaseSchema).and('unknown'),
    }),
  )
  .describe('The authorized payment transaction.')

export type Authorization2 = typeof Authorization2Schema.infer

export const SupplementaryPurchaseDataSchema = type({
  'invoice_id?': type('string')
    .and(/^.{1,127}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
    ),
  'note_to_payer?': type('string')
    .and(/^.{1,255}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "An informational note about this settlement. Appears in both the payer's transaction history and the emails that the payer receives.",
    ),
}).describe(
  'The capture identification-related fields. Includes the invoice ID, custom ID, note to payer, and soft descriptor.',
)

export type SupplementaryPurchaseData = typeof SupplementaryPurchaseDataSchema.infer

export const PlatformFeeSchema = type({
  amount: type(MoneySchema).and(type('unknown').describe('The fee for this transaction.')),
  'payee?': type(PayeeBaseSchema).and(
    type('unknown').describe('The recipient of the fee for this transaction.'),
  ),
}).describe(
  'The platform or partner fee, commission, or brokerage fee that is associated with the transaction. Not a separate or isolated transaction leg from the external perspective. The platform fee is limited in scope and is always associated with the original payment for the purchase unit.',
)

export type PlatformFee = typeof PlatformFeeSchema.infer

export const DisbursementModeSchema = type("'INSTANT' | 'DELAYED'").describe(
  'The funds that are held on behalf of the merchant.',
)

export type DisbursementMode = typeof DisbursementModeSchema.infer

export const PaymentInstructionSchema = type({
  'platform_fees?': type(type(type(PlatformFeeSchema).and('unknown')).array())
    .and(type('0 <= unknown[] <= 1'))
    .describe(
      'An array of various fees, commissions, tips, or donations. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
    ),
  'disbursement_mode?': type(DisbursementModeSchema).and(
    type('unknown').describe(
      'The funds that are held payee by the marketplace/platform. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
    ),
  ),
  'payee_pricing_tier_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      "This field is only enabled for selected merchants/partners to use and provides the ability to trigger a specific pricing rate/plan for a payment transaction. The list of eligible 'payee_pricing_tier_id' would be provided to you by your Account Manager. Specifying values other than the one provided to you by your account manager would result in an error.",
    ),
  'payee_receivable_fx_rate_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe(
      'FX identifier generated returned by PayPal to be used for payment processing in order to honor FX rate (for eligible integrations) to be used when amount is settled/received into the payee account.',
    ),
}).describe(
  'Any additional payment instructions to be consider during payment processing. This processing instruction is applicable for Capturing an order or Authorizing an Order.',
)

export type PaymentInstruction = typeof PaymentInstructionSchema.infer

export const CaptureRequestSchema = type(SupplementaryPurchaseDataSchema)
  .and(
    type({
      'amount?': type(MoneySchema).and(
        type('unknown').describe(
          'The amount to capture. To capture a portion of the full authorized amount, specify an amount. If amount is not specified, the full authorized amount is captured. The amount must be a positive number and in the same currency as the authorization against which the payment is being captured.',
        ),
      ),
      'invoice_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe(
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        ),
      'final_capture?': type('boolean').describe(
        'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
      ),
      'payment_instruction?': type(PaymentInstructionSchema).and('unknown'),
      'note_to_payer?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          "An informational note about this settlement. Appears in both the payer's transaction history and the emails that the payer receives.",
        ),
      'soft_descriptor?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
        .describe("The payment descriptor on the payer's account statement."),
    }),
  )
  .describe('Captures either a portion or the full authorized amount of an authorized payment.')

export type CaptureRequest = typeof CaptureRequestSchema.infer

export const CaptureStatusDetailsSchema = type({
  'reason?': type(
    "'BUYER_COMPLAINT' | 'CHARGEBACK' | 'ECHECK' | 'INTERNATIONAL_WITHDRAWAL' | 'OTHER' | 'PENDING_REVIEW' | 'RECEIVING_PREFERENCE_MANDATES_MANUAL_ACTION' | 'REFUNDED' | 'TRANSACTION_APPROVED_AWAITING_FUNDING' | 'UNILATERAL' | 'VERIFICATION_REQUIRED' | 'DECLINED_BY_RISK_FRAUD_FILTERS'",
  ).describe('The reason why the captured payment status is `PENDING` or `DENIED`.'),
}).describe('The details of the captured payment status.')

export type CaptureStatusDetails = typeof CaptureStatusDetailsSchema.infer

export const CaptureStatusSchema = type({
  'status?': type(
    "'COMPLETED' | 'DECLINED' | 'PARTIALLY_REFUNDED' | 'PENDING' | 'REFUNDED' | 'FAILED'",
  ).describe('The status of the captured payment.'),
  'status_details?': type(CaptureStatusDetailsSchema).and(
    type('unknown').describe('The details of the captured payment status.'),
  ),
}).describe('The status and status details of a captured payment.')

export type CaptureStatus = typeof CaptureStatusSchema.infer

export const ExchangeRateSchema = type({
  'source_currency?': type(CurrencyCodeSchema).and(
    type('unknown').describe('The source currency from which to convert an amount.'),
  ),
  'target_currency?': type(CurrencyCodeSchema).and(
    type('unknown').describe('The target currency to which to convert an amount.'),
  ),
  'value?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The target currency amount. Equivalent to one unit of the source currency. Formatted as integer or decimal value with one to 15 digits to the right of the decimal point.',
    ),
}).describe(
  'The exchange rate that determines the amount to convert from one currency to another currency.',
)

export type ExchangeRate = typeof ExchangeRateSchema.infer

export const SellerReceivableBreakdownSchema = type({
  gross_amount: type(MoneySchema).and(
    type('unknown').describe(
      'The amount for this captured payment in the currency of the transaction.',
    ),
  ),
  'paypal_fee?': type(MoneySchema).and(
    type('unknown').describe(
      'The applicable fee for this captured payment in the currency of the transaction.',
    ),
  ),
  'paypal_fee_in_receivable_currency?': type(MoneySchema).and(
    type('unknown').describe(
      "The applicable fee for this captured payment in the receivable currency. Returned only in cases the fee is charged in the receivable currency. Example 'CNY'.",
    ),
  ),
  'net_amount?': type(MoneySchema).and(
    type('unknown').describe(
      'The net amount that the payee receives for this captured payment in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code> minus the <code>platform_fees</code>.',
    ),
  ),
  'receivable_amount?': type(MoneySchema).and(
    type('unknown').describe(
      "The net amount that is credited to the payee's PayPal account. Returned only when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds. The amount is computed as <code>net_amount</code> times <code>exchange_rate</code>.",
    ),
  ),
  'exchange_rate?': type(ExchangeRateSchema).and(
    type('unknown').describe(
      "The exchange rate that determines the amount that is credited to the payee's PayPal account. Returned when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds.",
    ),
  ),
  'platform_fees?': type(type(type(PlatformFeeSchema).and('unknown')).array())
    .and(type('0 <= unknown[] <= 1'))
    .describe(
      'An array of platform or partner fees, commissions, or brokerage fees that associated with the captured payment.',
    ),
}).describe(
  'The detailed breakdown of the capture activity. This is not available for transactions that are in pending state.',
)

export type SellerReceivableBreakdown = typeof SellerReceivableBreakdownSchema.infer

export const ProcessorResponseSchema = type({
  'avs_code?': type
    .enumerated(
      'A',
      'B',
      'C',
      'D',
      'E',
      'F',
      'G',
      'I',
      'M',
      'N',
      'P',
      'R',
      'S',
      'U',
      'W',
      'X',
      'Y',
      'Z',
      'Null',
      '0',
      '1',
      '2',
      '3',
      '4',
    )
    .describe(
      'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
    ),
  'cvv_code?': type(
    "'E' | 'I' | 'M' | 'N' | 'P' | 'S' | 'U' | 'X' | 'All others' | '0' | '1' | '2' | '3' | '4'",
  ).describe(
    'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
  ),
  'response_code?': type
    .enumerated(
      '0000',
      '00N7',
      '0100',
      '0390',
      '0500',
      '0580',
      '0800',
      '0880',
      '0890',
      '0960',
      '0R00',
      '1000',
      '10BR',
      '1300',
      '1310',
      '1312',
      '1317',
      '1320',
      '1330',
      '1335',
      '1340',
      '1350',
      '1352',
      '1360',
      '1370',
      '1380',
      '1382',
      '1384',
      '1390',
      '1393',
      '5100',
      '5110',
      '5120',
      '5130',
      '5135',
      '5140',
      '5150',
      '5160',
      '5170',
      '5180',
      '5190',
      '5200',
      '5210',
      '5400',
      '5500',
      '5650',
      '5700',
      '5710',
      '5800',
      '5900',
      '5910',
      '5920',
      '5930',
      '5950',
      '6300',
      '7600',
      '7700',
      '7710',
      '7800',
      '7900',
      '8000',
      '8010',
      '8020',
      '8030',
      '8100',
      '8110',
      '8220',
      '9100',
      '9500',
      '9510',
      '9520',
      '9530',
      '9540',
      '9600',
      'PCNR',
      'PCVV',
      'PP06',
      'PPRN',
      'PPAD',
      'PPAB',
      'PPAE',
      'PPAG',
      'PPAI',
      'PPAR',
      'PPAU',
      'PPAV',
      'PPAX',
      'PPBG',
      'PPC2',
      'PPCE',
      'PPCO',
      'PPCR',
      'PPCT',
      'PPCU',
      'PPD3',
      'PPDC',
      'PPDI',
      'PPDV',
      'PPDT',
      'PPEF',
      'PPEL',
      'PPER',
      'PPEX',
      'PPFE',
      'PPFI',
      'PPFR',
      'PPFV',
      'PPGR',
      'PPH1',
      'PPIF',
      'PPII',
      'PPIM',
      'PPIT',
      'PPLR',
      'PPLS',
      'PPMB',
      'PPMC',
      'PPMD',
      'PPNC',
      'PPNL',
      'PPNM',
      'PPNT',
      'PPPH',
      'PPPI',
      'PPPM',
      'PPQC',
      'PPRE',
      'PPRF',
      'PPRR',
      'PPS0',
      'PPS1',
      'PPS2',
      'PPS3',
      'PPS4',
      'PPS5',
      'PPS6',
      'PPSC',
      'PPSD',
      'PPSE',
      'PPTE',
      'PPTF',
      'PPTI',
      'PPTR',
      'PPTT',
      'PPTV',
      'PPUA',
      'PPUC',
      'PPUE',
      'PPUI',
      'PPUP',
      'PPUR',
      'PPVC',
      'PPVE',
      'PPVT',
    )
    .describe('Processor response code for the non-PayPal payment processor errors.'),
  'payment_advice_code?': type(
    "'01' | '02' | '03' | '04' | '21' | '22' | '24' | '25' | '26' | '27' | '28' | '29' | '30' | '40' | '43'",
  ).describe(
    'The declined payment transactions might have payment advice codes. The card networks, like Visa and Mastercard, return payment advice codes.',
  ),
}).describe(
  'The processor response information for payment requests, such as direct credit card transactions.',
)

export type ProcessorResponse = typeof ProcessorResponseSchema.infer

export const CaptureSchema = type(
  type(CaptureStatusSchema).and(
    type({
      'id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe('The PayPal-generated ID for the captured payment.'),
      'amount?': type(AmountWithBreakdownSchema).and(
        type('unknown').describe('The amount for this captured payment.'),
      ),
      'invoice_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe(
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        ),
      'custom_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        ),
      'network_transaction_reference?': NetworkTransactionSchema,
      'seller_protection?': type(SellerProtectionSchema).and('unknown'),
      'final_capture?': type('boolean').describe(
        'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
      ),
      'seller_receivable_breakdown?': type(SellerReceivableBreakdownSchema).and('unknown'),
      'disbursement_mode?': DisbursementModeSchema,
      'links?': type(type(type(LinkDescription2Schema).and('unknown')).array())
        .and(type('0 <= unknown[] <= 32767'))
        .describe(
          'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
        ),
      'processor_response?': type(ProcessorResponseSchema).and(
        type('unknown').describe(
          'An object that provides additional processor information for a direct credit card transaction.',
        ),
      ),
    }),
  ),
)
  .and(ActivityTimestampsSchema)
  .describe('A captured payment.')

export type Capture = typeof CaptureSchema.infer

export const Capture2Schema = type(CaptureSchema)
  .and(
    type({
      'supplementary_data?': type(SupplementaryDataSchema).and(
        type('unknown').describe(
          'An object that provides supplementary/additional data related to a payment transaction.',
        ),
      ),
      'payee?': type(PayeeBaseSchema).and('unknown'),
    }),
  )
  .describe('A captured payment.')

export type Capture2 = typeof Capture2Schema.infer

export const ReauthorizeRequestSchema = type({
  'amount?': type(MoneySchema).and(
    type('unknown').describe('The amount to reauthorize for an authorized payment.'),
  ),
}).describe(
  'Reauthorizes an authorized PayPal account payment, by ID. To ensure that funds are still available, reauthorize a payment after its initial three-day honor period expires. You can reauthorize a payment only once from days four to 29.<br/><br/>If 30 days have transpired since the date of the original authorization, you must create an authorized payment instead of reauthorizing the original authorized payment.<br/><br/>A reauthorized payment itself has a new honor period of three days.<br/><br/>You can reauthorize an authorized payment once. The allowed amount depends on context and geography, for example in US it is up to 115% of the original authorized amount, not to exceed an increase of $75 USD.<br/><br/>Supports only the `amount` request parameter.',
)

export type ReauthorizeRequest = typeof ReauthorizeRequestSchema.infer

export const PaymentInstruction2Schema = type({
  'platform_fees?': type(type(type(PlatformFeeSchema).and('unknown')).array())
    .and(type('0 <= unknown[] <= 1'))
    .describe(
      'Specifies the amount that the API caller will contribute to the refund being processed. The amount needs to be lower than platform_fees amount originally captured or the amount that is remaining if multiple refunds have been processed. This field is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
    ),
}).describe(
  'Any additional payments instructions during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
)

export type PaymentInstruction2 = typeof PaymentInstruction2Schema.infer

export const RefundRequestSchema = type({
  'amount?': type(MoneySchema).and(
    type('unknown').describe(
      'The amount to refund. To refund a portion of the captured amount, specify an amount. If amount is not specified, an amount equal to <code>captured amount - previous refunds</code> is refunded. The amount must be a positive number and in the same currency as the one in which the payment was captured.',
    ),
  ),
  'custom_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports. The pattern is defined by an external party and supports Unicode.',
    ),
  'invoice_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The API caller-provided external invoice ID for this order. The pattern is defined by an external party and supports Unicode.',
    ),
  'note_to_payer?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives. The pattern is defined by an external party and supports Unicode.",
    ),
  'payment_instruction?': type(PaymentInstruction2Schema).and(
    type('unknown').describe(
      'Any additional refund instructions to be set during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
    ),
  ),
}).describe(
  'Refunds a captured payment, by ID. For a full refund, include an empty request body. For a partial refund, include an <code>amount</code> object in the request body.',
)

export type RefundRequest = typeof RefundRequestSchema.infer

export const RefundStatusDetailsSchema = type({
  'reason?': type("'ECHECK'").describe(
    'The reason why the refund has the `PENDING` or `FAILED` status.',
  ),
}).describe('The details of the refund status.')

export type RefundStatusDetails = typeof RefundStatusDetailsSchema.infer

export const RefundStatusSchema = type({
  'status?': type("'CANCELLED' | 'FAILED' | 'PENDING' | 'COMPLETED'").describe(
    'The status of the refund.',
  ),
  'status_details?': type(RefundStatusDetailsSchema).and(
    type('unknown').describe('The details of the refund status.'),
  ),
}).describe('The refund status with details.')

export type RefundStatus = typeof RefundStatusSchema.infer

export const NetAmountBreakdownItemSchema = type({
  'payable_amount?': type(MoneySchema).and(
    type('unknown').describe("The net amount debited from the merchant's PayPal account."),
  ),
  'converted_amount?': type(MoneySchema).and(
    type('unknown').describe('The converted payable amount.'),
  ),
  'exchange_rate?': type(ExchangeRateSchema).and(
    type('unknown').describe(
      "The exchange rate that determines the amount that was debited from the merchant's PayPal account.",
    ),
  ),
}).describe(
  'The net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the merchant holds their funds.',
)

export type NetAmountBreakdownItem = typeof NetAmountBreakdownItemSchema.infer

export const RefundSchema = type(
  type(RefundStatusSchema).and(
    type({
      'id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe('The PayPal-generated ID for the refund.'),
      'amount?': type(MoneySchema).and(
        type('unknown').describe('The amount that the payee refunded to the payer.'),
      ),
      'invoice_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe(
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        ),
      'custom_id?': type('string')
        .and(/^[A-Za-z0-9-_.,]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        ),
      'acquirer_reference_number?': type('string')
        .and(/^[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe(
          'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
        ),
      'note_to_payer?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe(
          "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives.",
        ),
      'seller_payable_breakdown?': type({
        'gross_amount?': type(MoneySchema).and(
          type('unknown').describe('The amount that the payee refunded to the payer.'),
        ),
        'paypal_fee?': type(MoneySchema).and(
          type('unknown').describe(
            'The PayPal fee that was refunded to the payer in the currency of the transaction. This fee might not match the PayPal fee that the payee paid when the payment was captured.',
          ),
        ),
        'paypal_fee_in_receivable_currency?': type(MoneySchema).and(
          type('unknown').describe(
            "The PayPal fee that was refunded to the payer in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
          ),
        ),
        'net_amount?': type(MoneySchema).and(
          type('unknown').describe(
            "The net amount that the payee's account is debited in the transaction currency. The net amount is calculated as <code>gross_amount</code> minus <code>paypal_fee</code> minus <code>platform_fees</code>.",
          ),
        ),
        'net_amount_in_receivable_currency?': type(MoneySchema).and(
          type('unknown').describe(
            "The net amount that the payee's account is debited in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
          ),
        ),
        'platform_fees?': type(type(type(PlatformFeeSchema).and('unknown')).array())
          .and(type('0 <= unknown[] <= 1'))
          .describe(
            'An array of platform or partner fees, commissions, or brokerage fees for the refund.',
          ),
        'net_amount_breakdown?': type(
          type(type(NetAmountBreakdownItemSchema).and('unknown')).array(),
        )
          .and(type('0 <= unknown[] <= 32767'))
          .describe(
            'An array of breakdown values for the net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the payee holds their funds.',
          ),
        'total_refunded_amount?': type(MoneySchema).and(
          type('unknown').describe(
            'The total amount refunded from the original capture to date. For example, if a payer makes a $100 purchase and was refunded $20 a week ago and was refunded $30 in this refund, the `gross_amount` is $30 for this refund and the `total_refunded_amount` is $50.',
          ),
        ),
      }).describe('The breakdown of the refund.'),
      'payer?': type(PayeeBaseSchema).and(
        type('unknown').describe('The details associated with the merchant for this transaction.'),
      ),
      'links?': type(type(type(LinkDescription2Schema).and('unknown')).array())
        .and(type('0 <= unknown[] <= 32767'))
        .describe(
          'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
        ),
    }).describe(
      'The detailed properties of the refund transaction, including identifiers, amounts, breakdowns, and associated metadata.',
    ),
  ),
)
  .and(ActivityTimestampsSchema)
  .describe('The refund information.')

export type Refund = typeof RefundSchema.infer

export const GuidSchema = type('string')
  .and(/^[A-Za-z0-9-{}(),]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 68 || ctx.mustBe('at most 68 characters'))
  .describe('A Globally Unique Identifier (GUID) value.')

export type Guid = typeof GuidSchema.infer

export const FindEligibleMethodsRequestCustomerChannelSchema = type({
  'browser_type?': type('string')
    .and(/^[0-9a-zA-Z_,. -]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The browser used by the customer. Example: Safari, Chrome, etc.'),
  'client_os?': type('string')
    .and(/^[0-9a-zA-Z_,. -]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe(
      'The operating system on the device used by the customer. Example: iOS 16.5, Android 30, etc.',
    ),
  'device_type?': type('string')
    .and(/^[0-9a-zA-Z_,. -]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The type of device used by the customer. Example: Mobile, Desktop, Tablet, etc.'),
}).describe('Channel through which the request is being posted.')

export type FindEligibleMethodsRequestCustomerChannel =
  typeof FindEligibleMethodsRequestCustomerChannelSchema.infer

export const FindEligibleMethodsRequestCustomerSchema = type({
  'country_code?': type(CountryCode2Schema).and(
    type('unknown').describe(
      'Country from which the customer is purchasing products/services from the merchant/partner. Result will factor in local payment methods that are available in the country mentioned. Value should be in the 2-character ISO 3166-1 code format.',
    ),
  ),
  'channel?': type(FindEligibleMethodsRequestCustomerChannelSchema).and(
    type('unknown').describe(
      'Channel through which the request is being posted. This object intends to collect information such as browser, operating system, device of the buyer. If both channel and User-Agent header are passed, data passed in the channel object takes precedence and User-Agent header will be used for information not provided in channel object.',
    ),
  ),
  'id?': type('string')
    .and(/^[0-9a-zA-Z_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe("The unique ID for a customer in merchant's or partner's system of records."),
  'email?': EmailAddressSchema,
  'phone?': type(Phone2Schema).and('unknown'),
}).describe('Customer who is making a purchase from the merchant/partner.')

export type FindEligibleMethodsRequestCustomer =
  typeof FindEligibleMethodsRequestCustomerSchema.infer

export const EligibilityPurchaseUnitRequestSchema = type({
  'amount?': AmountWithBreakdownSchema,
  'payee?': PayeeSchema,
}).describe('Purchase unit for payment eligibility.')

export type EligibilityPurchaseUnitRequest = typeof EligibilityPurchaseUnitRequestSchema.infer

export const PaymentMethodSchema = type(
  "'PAYPAL' | 'VENMO' | 'PAYPAL_CREDIT' | 'PAYPAL_PAY_LATER'",
).describe('Set of unique payment methods.')

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const FindEligibleMethodsRequestPreferencesSchema = type({
  'payment_flow?': type(
    "'ONE_TIME_PAYMENT' | 'RECURRING_PAYMENT' | 'VAULT_WITH_PAYMENT' | 'VAULT_WITHOUT_PAYMENT'",
  ).describe(
    'This field specifies the payment flow, expected to provide a hint about which payment action the customer is intending to perform.',
  ),
  'include_account_details?': type('boolean').describe(
    'If this value is set to true, response will include confirmation if the customer has PayPal and/or Venmo accounts if they are eligible payment methods. Value defaults to false.',
  ),
  'include_vault_tokens?': type('boolean').describe(
    'If this value is set to true, response will include vaulted token information if the eligible funding source has any instrument vaulted for the customer. Value defaults to false.',
  ),
  'payment_source_constraint?': type({
    constraint_type: type("'INCLUDE' | 'EXCLUDE'").describe(
      'Constraint type defines whether given payment sources needs to be included or excluded.',
    ),
    payment_sources: type(type(PaymentMethodSchema).array())
      .and(type('1 <= unknown[] <= 75'))
      .describe(
        'Set of unique payment methods that will be included/excluded for eligibility assessment.',
      ),
  }).describe(
    'Payment source constraint defines the payment methods that needs to be included/excluded for eligibility assessment. If not passed, all payment methods will be assessed for eligibility.',
  ),
}).describe('Preferences of merchant/partner consuming the API.')

export type FindEligibleMethodsRequestPreferences =
  typeof FindEligibleMethodsRequestPreferencesSchema.infer

export const FindEligibleMethodsRequestSchema = type({
  'customer?': FindEligibleMethodsRequestCustomerSchema,
  'purchase_units?': type(type(EligibilityPurchaseUnitRequestSchema).array())
    .and(type('1 <= unknown[] <= 10'))
    .describe('Array of purchase units.'),
  'preferences?': FindEligibleMethodsRequestPreferencesSchema,
}).describe('Request to get list of eligible payment methods.')

export type FindEligibleMethodsRequest = typeof FindEligibleMethodsRequestSchema.infer

export const CreditProductButtonCodeSchema = type(
  "'CREDIT' | 'PAYLATER' | 'PAY_IN_3' | 'PAY_IN_4'",
).describe(
  'The button code corresponding to a particular product or set of products. The values followed are defined by the SDK team.',
)

export type CreditProductButtonCode = typeof CreditProductButtonCodeSchema.infer

export const PaymentMethodCommonSchema = type({
  'can_be_vaulted?': type('boolean').describe(
    'Indicates if the payment method can be vaulted or not. A true value indicates the payment method can be vaulted using our vaults product. If false, vaulting is not currently supported for this payment method.',
  ),
  'country_code?': type(CountryCode2Schema).and(
    type('unknown').describe("Returns a country_code which is derived from the buyer's country."),
  ),
  'product_code?': type(CreditProductButtonCodeSchema).and(
    type('unknown').describe('Returns a product code.'),
  ),
}).describe('Common response fields for all payment methods.')

export type PaymentMethodCommon = typeof PaymentMethodCommonSchema.infer

export const PaymentMethodEligibleInPaypalNetworkSchema = type('boolean').describe(
  'Flag that indicates if the customer is in the PayPal network. This value will be included in the response if the include_account_details flag is set to "true" in the API request.',
)

export type PaymentMethodEligibleInPaypalNetwork =
  typeof PaymentMethodEligibleInPaypalNetworkSchema.infer

export const PaypalSchema = type(PaymentMethodCommonSchema)
  .and(
    type({
      'eligible_in_paypal_network?': PaymentMethodEligibleInPaypalNetworkSchema,
      'recommended?': type('boolean').describe(
        'Indicates if the payment method is recommended or not. A true value indicates the customer is payment ready and this payment method may be presented upfront.',
      ),
      'recommended_priority?': type('number.integer >= 1 & number.integer <= 3').describe(
        'This value is included in the response when recommended is true for a payment method. It indicates the priority of recommendation for payment readiness of eligible payment methods with lowest number taking the highest precedence.',
      ),
    }),
  )
  .describe('Response for PayPal.')

export type Paypal = typeof PaypalSchema.infer

export const VenmoSchema = type(PaymentMethodCommonSchema)
  .and(
    type({
      'eligible_in_paypal_network?': PaymentMethodEligibleInPaypalNetworkSchema,
      'recommended?': type('boolean').describe(
        'Indicates if the payment method is recommended or not. A true value indicates the customer is payment ready and this payment method may be presented upfront.',
      ),
      'recommended_priority?': type('number.integer >= 1 & number.integer <= 3').describe(
        'This value is included in the response when recommended is true for a payment method. It indicates the priority of recommendation for payment readiness of eligible payment methods with lowest number taking the highest precedence.',
      ),
    }),
  )
  .describe('Response for Venmo.')

export type Venmo = typeof VenmoSchema.infer

export const PaymentMethodsSchema = type({
  'paypal?': type(PaypalSchema).and(type('unknown').describe('PayPal payment method.')),
  'venmo?': type(VenmoSchema).and(type('unknown').describe('Venmo payment method.')),
  'paypal_credit?': type(PaymentMethodCommonSchema).and(
    type('unknown').describe('PayPal Credit payment method.'),
  ),
  'paypal_pay_later?': type(PaymentMethodCommonSchema).and(
    type('unknown').describe('PayPal Pay Later payment method.'),
  ),
}).describe('List of payment methods.')

export type PaymentMethods = typeof PaymentMethodsSchema.infer

export const PayerBaseSchema = type({
  'email_address?': type(EmailSchema).and(
    type('unknown').describe('The email address of the payer.'),
  ),
  'payer_id?': type(AccountId2Schema).and(
    type('unknown').describe('The PayPal-assigned ID for the payer.'),
  ),
}).describe(
  'The customer who approves and pays for the order. The customer is also known as the payer.',
)

export type PayerBase = typeof PayerBaseSchema.infer

export const VenmoPaymentTokenInfoSchema = type({
  'user_name?': type('string')
    .and(/^[-a-zA-Z0-9_]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The Venmo username, as chosen by the user.'),
}).describe('Payment Token info for Venmo payment source.')

export type VenmoPaymentTokenInfo = typeof VenmoPaymentTokenInfoSchema.infer

export const PaymentTokenSchema = type({
  'id?': type('string')
    .and(/^[0-9a-zA-Z_-]+$/)
    .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe('The PayPal-generated ID for the vault token.'),
  'payment_source?': type({
    'paypal?': type(PayerBaseSchema).and('unknown'),
    'venmo?': VenmoPaymentTokenInfoSchema,
  }).describe('The vaulted payment method details.'),
  'links?': type(type(LinkDescriptionSchema).array())
    .and(type('1 <= unknown[] <= 32'))
    .describe('An array of related [HATEOAS links](/api/rest/responses/#hateoas).'),
}).describe('Vaulted instrument for a payment-method.')

export type PaymentToken = typeof PaymentTokenSchema.infer

export const FindEligibleMethodsResponseSchema = type({
  'eligible_methods?': type(PaymentMethodsSchema).and(
    type('unknown').describe('List of payment methods that are eligible.'),
  ),
  'payment_tokens?': type(
    type(type(PaymentTokenSchema).and(type('unknown').describe('Payment Token.'))).array(),
  )
    .and(type('1 <= unknown[] <= 64'))
    .describe(
      'Payment tokens for vaulted instruments, if available. This object will be included only if include_vault_tokens is set to true in the request.',
    ),
}).describe('Eligible payment methods along with applicable vault tokens, if requested.')

export type FindEligibleMethodsResponse = typeof FindEligibleMethodsResponseSchema.infer

export const PaypalRequestIdParamsSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .describe('A unique ID identifying the request header for idempotency purposes.')
export const AuthorizationParamsSchema = StandardHeaderSchemaSchema
export const PaypalAuthAssertionParamsSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .describe(
    'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
  )
export const UserAgentParamsSchema = StandardHeaderSchemaSchema
export const PaypalClientMetadataIdParamsSchema = GuidSchema

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'OAuth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: 'https://api-m.paypal.com/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/payments/payment/authcapture':
          'Permission to do non-real time payments like capture on authorization',
        'https://uri.paypal.com/services/payments/refund':
          'Permission to initiate a refund on a capture transaction',
        'https://uri.paypal.com/services/payments/non-referenced-credit':
          'Permission to initiate non referenced credit',
        'https://uri.paypal.com/services/payments/realtimepayment':
          'Permission to do any real time payment, with support for sale/authorize/order intents',
        'https://uri.paypal.com/services/payments/reversepayment':
          'Permission to do any reverse payment',
        'https://uri.paypal.com/services/payments/payments-ready':
          'Permission to get information about payment readiness.',
        'Braintree:PaymentsReady': 'Permission to call PaymentsReady via BrainTree SDK.',
        'https://uri.paypal.com/services/payments/client-payments-eligibility':
          "Permission to get information about merchant's eligible payment methods.",
      },
    },
  },
}

export const DefaultResponseResponse = {
  description: 'Default response.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        generic: {
          summary: 'Default response.',
          description: 'Example catch all response, should not be encountered in practice.',
          value: {
            name: 'INTERNAL_SERVER_ERROR',
            debug_id: 'b1d1f06c7246c',
            message: 'An internal server error has occurred.',
          },
        },
      },
    },
  },
}
export const _401ErrorResponseResponse = {
  description: 'Unauthorized.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        generic: {
          summary: "Generic 'Unauthorized' error.",
          description: 'Example response for unauthorized request.',
          value: {
            name: 'AUTHENTICATION_FAILURE',
            debug_id: 'b1d1f06c7246c',
            message:
              'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
          },
        },
      },
    },
  },
}
export const _403ErrorResponseResponse = {
  description: 'Forbidden.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        generic: {
          summary: "Generic 'Forbidden' error.",
          description: 'Example response for a forbidden request.',
          value: {
            name: 'NOT_AUTHORIZED',
            debug_id: 'b1d1f06c7246c',
            message: 'Authorization failed due to insufficient permissions.',
          },
        },
      },
    },
  },
}
export const _404ErrorResponseResponse = {
  description: 'Not Found.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        generic: {
          summary: "Generic 'Not Found' error.",
          description: 'Example response for a request to a resource that does not exist.',
          value: {
            name: 'RESOURCE_NOT_FOUND',
            debug_id: 'b1d1f06c7246c',
            message: 'The specified resource does not exist.',
          },
        },
      },
    },
  },
}
export const _500ErrorResponseResponse = {
  description: 'Internal Server Error.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        generic: {
          summary: 'Generic internal server error.',
          description:
            'Example response for a request that fails for reasons internal to the server.',
          value: {
            name: 'INTERNAL_SERVER_ERROR',
            debug_id: 'b1d1f06c7246c',
            message: 'An internal server error has occurred.',
          },
        },
      },
    },
  },
}
export const _204ResponseResponse = { description: 'No Content.' }

export const AuthorizationCreatedCallback = {
  'authorizations/{$request.path.authorization_id}': {
    post: {
      summary: 'Authorization created notification',
      description: 'Notification sent when the authorization is created.',
      operationId: 'authorizations.created.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: type({
              'id?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The ID of the webhook event notification.'),
              'event_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the event.'),
              'create_time?': DateTimeSchema.describe(
                'The date and time when the webhook event notification was created.',
              ),
              'resource_type?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The name of the resource related to the webhook notification event.'),
              'resource_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the resource.'),
              'event_type?': type("'PAYMENT.AUTHORIZATION.CREATED'").describe(
                'The event that triggered the webhook event notification.',
              ),
              'summary?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
                )
                .describe('A summary description for the event notification.'),
              'resource?': Authorization2Schema,
              'links?': type(type(LinkDescription2Schema).array())
                .and(type('1 <= unknown[] <= 10'))
                .describe('An array of request-related HATEOAS links.'),
            }).describe('Webhook event notification for authorization created.'),
            examples: {
              authorization_created: {
                summary: 'Authorization created event',
                description: 'Webhook notification when the authorization is created.',
                value: {
                  id: 'WH-5VE77420C3914002P-5G649181HP975980P',
                  event_version: '1.0',
                  create_time: '2022-10-27T22:00:21.590Z',
                  resource_type: 'authorization',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.AUTHORIZATION.CREATED',
                  summary: 'A successful payment authorization was created for $ 10.0 USD',
                  resource: {
                    amount: { value: '10.00', currency_code: 'USD' },
                    seller_protection: {
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                      status: 'ELIGIBLE',
                    },
                    supplementary_data: { related_ids: { order_id: '91A92299SF4077927' } },
                    update_time: '2022-10-27T22:00:17Z',
                    create_time: '2022-10-27T22:00:17Z',
                    expiration_time: '2022-11-25T22:00:17Z',
                    links: [
                      {
                        method: 'GET',
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823',
                      },
                      {
                        method: 'POST',
                        rel: 'capture',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823/capture',
                      },
                      {
                        method: 'POST',
                        rel: 'void',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823/void',
                      },
                      {
                        method: 'POST',
                        rel: 'reauthorize',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823/reauthorize',
                      },
                    ],
                    id: '91T13242G72341823',
                    status: 'CREATED',
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-5VE77420C3914002P-5G649181HP975980P',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-5VE77420C3914002P-5G649181HP975980P/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const CaptureCompletedCallback = {
  'captures/{$request.path.capture_id}': {
    post: {
      summary: 'Capture completed notification',
      description: 'Notification sent when the capture is completed.',
      operationId: 'captures.completed.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: type({
              'id?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The ID of the webhook event notification.'),
              'event_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the event.'),
              'create_time?': DateTimeSchema.describe(
                'The date and time when the webhook event notification was created.',
              ),
              'resource_type?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The name of the resource related to the webhook notification event.'),
              'resource_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the resource.'),
              'event_type?': type("'PAYMENT.CAPTURE.COMPLETED'").describe(
                'The event that triggered the webhook event notification.',
              ),
              'summary?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
                )
                .describe('A summary description for the event notification.'),
              'resource?': Capture2Schema,
              'links?': type(type(LinkDescription2Schema).array())
                .and(type('1 <= unknown[] <= 10'))
                .describe('An array of request-related HATEOAS links.'),
            }).describe('Webhook event notification for capture completed.'),
            examples: {
              capture_completed: {
                summary: 'Capture completed event',
                description: 'Webhook notification when the capture is completed.',
                value: {
                  id: 'WH-152442318H6474839-1HN0997948621344U',
                  event_version: '1.0',
                  create_time: '2022-10-27T22:32:49.870Z',
                  resource_type: 'capture',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.CAPTURE.COMPLETED',
                  summary: 'Payment completed for $ 10.0 USD',
                  resource: {
                    amount: { value: '10.00', currency_code: 'USD' },
                    seller_protection: {
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                      status: 'ELIGIBLE',
                    },
                    supplementary_data: { related_ids: { order_id: '28U14622MW998902M' } },
                    update_time: '2022-10-27T22:32:45Z',
                    create_time: '2022-10-27T22:32:45Z',
                    final_capture: true,
                    seller_receivable_breakdown: {
                      paypal_fee: { value: '0.84', currency_code: 'USD' },
                      gross_amount: { value: '10.00', currency_code: 'USD' },
                      net_amount: { value: '9.16', currency_code: 'USD' },
                    },
                    links: [
                      {
                        method: 'GET',
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v2/payments/captures/27C890397M291943E',
                      },
                      {
                        method: 'POST',
                        rel: 'refund',
                        href: 'https://api-m.paypal.com/v2/payments/captures/27C890397M291943E/refund',
                      },
                      {
                        method: 'GET',
                        rel: 'up',
                        href: 'https://api-m.paypal.com/v2/checkout/orders/28U14622MW998902M',
                      },
                    ],
                    id: '27C890397M291943E',
                    status: 'COMPLETED',
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-152442318H6474839-1HN0997948621344U',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-152442318H6474839-1HN0997948621344U/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const CaptureDeclinedCallback = {
  'captures/{$request.path.capture_id}/declined': {
    post: {
      summary: 'Capture declined notification',
      description: 'Notification sent when capture for authorization is declined.',
      operationId: 'captures.declined.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: type({
              'id?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The ID of the webhook event notification.'),
              'event_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the event.'),
              'create_time?': DateTimeSchema.describe(
                'The date and time when the webhook event notification was created.',
              ),
              'resource_type?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The name of the resource related to the webhook notification event.'),
              'resource_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the resource.'),
              'event_type?': type("'PAYMENT.CAPTURE.DECLINED'").describe(
                'The event that triggered the webhook event notification.',
              ),
              'summary?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
                )
                .describe('A summary description for the event notification.'),
              'resource?': Capture2Schema,
              'links?': type(type(LinkDescription2Schema).array())
                .and(type('1 <= unknown[] <= 10'))
                .describe('An array of request-related HATEOAS links.'),
            }).describe('Webhook event notification for capture declined.'),
            examples: {
              capture_declined: {
                summary: 'Capture declined event',
                description: 'Webhook notification when capture for authorization is declined.',
                value: {
                  id: 'WH-30Y09481LL7353048-6K675100AV972021E',
                  create_time: '2022-09-21T18:41:07.071Z',
                  event_type: 'PAYMENT.CAPTURE.DECLINED',
                  event_version: '1.0',
                  resource_type: 'capture',
                  resource_version: '2.0',
                  summary: 'A payment capture for $ 50.0 USD was declined.',
                  resource: {
                    id: '40222075YX552741V',
                    status: 'DECLINED',
                    amount: { currency_code: 'USD', value: '50.00' },
                    final_capture: false,
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    disbursement_mode: 'INSTANT',
                    seller_receivable_breakdown: {
                      gross_amount: { currency_code: 'USD', value: '50.00' },
                      paypal_fee: { currency_code: 'USD', value: '2.24' },
                      net_amount: { currency_code: 'USD', value: '47.76' },
                    },
                    invoice_id: '1663785654',
                    supplementary_data: {
                      related_ids: {
                        order_id: '6AY135578D653613P',
                        authorization_id: '3U5721406T774122W',
                      },
                    },
                    create_time: '2022-09-21T18:40:22Z',
                    update_time: '2022-09-21T18:41:03Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/40222075YX552741V',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/3U5721406T774122W',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972021E',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972021E/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const CapturePendingKycIncompleteCallback = {
  'captures/{$request.path.capture_id}/pending': {
    post: {
      summary: 'Capture pending KYC incomplete notification',
      description:
        'Notification sent when capture a sale order for a merchant with incomplete KYC status, and the partner is enabled for Progressive Onboarding.',
      operationId: 'captures.pending.kyc_incomplete.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: type({
              'id?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The ID of the webhook event notification.'),
              'event_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the event.'),
              'create_time?': DateTimeSchema.describe(
                'The date and time when the webhook event notification was created.',
              ),
              'resource_type?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The name of the resource related to the webhook notification event.'),
              'resource_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the resource.'),
              'event_type?': type("'PAYMENT.CAPTURE.PENDING'").describe(
                'The event that triggered the webhook event notification.',
              ),
              'summary?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
                )
                .describe('A summary description for the event notification.'),
              'resource?': Capture2Schema,
              'links?': type(type(LinkDescription2Schema).array())
                .and(type('1 <= unknown[] <= 10'))
                .describe('An array of request-related HATEOAS links.'),
            }).describe('Webhook event notification for capture pending due to incomplete KYC.'),
            examples: {
              capture_pending_kyc_incomplete: {
                summary: 'Capture pending KYC incomplete event',
                description:
                  'Webhook notification when capture a sale order for a merchant with incomplete KYC status.',
                value: {
                  id: 'WH-36845715LW9646800-7FJ097926K9003132',
                  event_version: '1.0',
                  create_time: '2025-07-08T22:07:56.096Z',
                  resource_type: 'capture',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.CAPTURE.PENDING',
                  summary: 'Payment pending for $ 80.0 USD',
                  resource: {
                    id: '30N459334R4656637',
                    amount: { currency_code: 'USD', value: '80.00' },
                    final_capture: true,
                    seller_protection: { status: 'NOT_ELIGIBLE' },
                    disbursement_mode: 'INSTANT',
                    status: 'PENDING',
                    status_details: { reason: 'KYC_HOLD' },
                    processor_response: { avs_code: 'A', cvv_code: 'S', response_code: '0000' },
                    supplementary_data: { related_ids: { order_id: '9XF68199B43440616' } },
                    payee: { merchant_id: '972Y8QJUSCK3W' },
                    create_time: '2025-07-08T22:07:50Z',
                    update_time: '2025-07-08T22:07:50Z',
                    links: [
                      {
                        href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:25137/v2/payments/captures/30N459334R4656637',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:25137/v2/payments/captures/30N459334R4656637/refund',
                        rel: 'refund',
                        method: 'POST',
                      },
                      {
                        href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:25137/v2/checkout/orders/9XF68199B43440616',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                    network_transaction_reference: { id: '752835256460198', network: 'VISA' },
                  },
                  links: [
                    {
                      href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:14084/v1/notifications/webhooks-events/WH-36845715LW9646800-7FJ097926K9003132',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:14084/v1/notifications/webhooks-events/WH-36845715LW9646800-7FJ097926K9003132/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const AuthorizationVoidedCallback = {
  'authorizations/{$request.path.authorization_id}/void': {
    post: {
      summary: 'Authorization voided notification',
      description: 'Notification sent when the authorization is voided.',
      operationId: 'authorizations.voided.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: type({
              'id?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The ID of the webhook event notification.'),
              'event_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the event.'),
              'create_time?': DateTimeSchema.describe(
                'The date and time when the webhook event notification was created.',
              ),
              'resource_type?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The name of the resource related to the webhook notification event.'),
              'resource_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the resource.'),
              'event_type?': type("'PAYMENT.AUTHORIZATION.VOIDED'").describe(
                'The event that triggered the webhook event notification.',
              ),
              'summary?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
                )
                .describe('A summary description for the event notification.'),
              'resource?': Authorization2Schema,
              'links?': type(type(LinkDescription2Schema).array())
                .and(type('1 <= unknown[] <= 10'))
                .describe('An array of request-related HATEOAS links.'),
            }).describe('Webhook event notification for authorization voided.'),
            examples: {
              authorization_voided: {
                summary: 'Authorization voided event',
                description: 'Webhook notification when the authorization is voided.',
                value: {
                  id: 'WH-30Y09481LL7353048-6K675100AV972020E',
                  create_time: '2022-09-21T18:41:07.071Z',
                  event_type: 'PAYMENT.AUTHORIZATION.VOIDED',
                  event_version: '1.0',
                  resource_type: 'authorization',
                  resource_version: '2.0',
                  summary: 'A payment authorization was voided',
                  resource: {
                    id: '3C679366HH908993F',
                    status: 'VOIDED',
                    amount: { currency_code: 'USD', value: '100.00' },
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    supplementary_data: { related_ids: { order_id: '6AY135578D653613P' } },
                    expiration_time: '2022-10-20T18:40:22Z',
                    create_time: '2022-09-21T18:40:22Z',
                    update_time: '2022-09-21T18:41:03Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/3C679366HH908993F',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const AuthorizationVoidedExpiredCallback = {
  'authorizations/{$request.path.authorization_id}/void-expired': {
    post: {
      summary: 'Authorization voided due to expiry notification',
      description: 'Notification sent when the authorization is voided due to expiry.',
      operationId: 'authorizations.voided.expired.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: type({
              'id?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The ID of the webhook event notification.'),
              'event_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the event.'),
              'create_time?': DateTimeSchema.describe(
                'The date and time when the webhook event notification was created.',
              ),
              'resource_type?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The name of the resource related to the webhook notification event.'),
              'resource_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the resource.'),
              'event_type?': type("'PAYMENT.AUTHORIZATION.VOIDED'").describe(
                'The event that triggered the webhook event notification.',
              ),
              'summary?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
                )
                .describe('A summary description for the event notification.'),
              'resource?': Authorization2Schema,
              'links?': type(type(LinkDescription2Schema).array())
                .and(type('1 <= unknown[] <= 10'))
                .describe('An array of request-related HATEOAS links.'),
            }).describe('Webhook event notification for authorization voided due to expiry.'),
            examples: {
              authorization_voided_expired: {
                summary: 'Authorization voided due to expiry event',
                description: 'Webhook notification when the authorization is voided due to expiry.',
                value: {
                  id: 'WH-30Y09481LL7353048-6K675100AV972020E',
                  create_time: '2022-09-21T18:41:07.071Z',
                  event_type: 'PAYMENT.AUTHORIZATION.VOIDED',
                  event_version: '1.0',
                  resource_type: 'authorization',
                  resource_version: '2.0',
                  summary: 'A payment authorization was expired',
                  resource: {
                    id: '3C679366HH908993F',
                    status: 'VOIDED',
                    amount: { currency_code: 'USD', value: '100.00' },
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    supplementary_data: { related_ids: { order_id: '6AY135578D653613P' } },
                    expiration_time: '2022-10-20T18:40:22Z',
                    create_time: '2022-09-21T18:40:22Z',
                    update_time: '2022-09-21T18:41:03Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/3C679366HH908993F',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const CaptureRefundedCallback = {
  'captures/{$request.path.capture_id}/refunds': {
    post: {
      summary: 'Capture refunded notification',
      description: 'Notification sent when a capture is refunded.',
      operationId: 'captures.refunded.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: type({
              'id?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The ID of the webhook event notification.'),
              'event_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the event.'),
              'create_time?': DateTimeSchema.describe(
                'The date and time when the webhook event notification was created.',
              ),
              'resource_type?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The name of the resource related to the webhook notification event.'),
              'resource_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the resource.'),
              'event_type?': type("'PAYMENT.CAPTURE.REFUNDED'").describe(
                'The event that triggered the webhook event notification.',
              ),
              'summary?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
                )
                .describe('A summary description for the event notification.'),
              'resource?': RefundSchema,
              'links?': type(type(LinkDescription2Schema).array())
                .and(type('1 <= unknown[] <= 10'))
                .describe('An array of request-related HATEOAS links.'),
            }).describe('Webhook event notification for capture refunded.'),
            examples: {
              capture_refunded: {
                summary: 'Capture refunded event',
                description: 'Webhook notification when a capture is refunded.',
                value: {
                  id: 'WH-3UE850097C805102A-18305212AB1299210',
                  event_version: '1.0',
                  create_time: '2022-10-27T22:34:27.088Z',
                  resource_type: 'refund',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.CAPTURE.REFUNDED',
                  summary: 'A $ 5.0 USD capture payment was refunded',
                  resource: {
                    seller_payable_breakdown: {
                      total_refunded_amount: { value: '5.00', currency_code: 'USD' },
                      paypal_fee: { value: '0.00', currency_code: 'USD' },
                      gross_amount: { value: '5.00', currency_code: 'USD' },
                      net_amount: { value: '5.00', currency_code: 'USD' },
                    },
                    amount: { value: '5.00', currency_code: 'USD' },
                    update_time: '2022-10-27T15:34:22-07:00',
                    create_time: '2022-10-27T15:34:22-07:00',
                    invoice_id: '1666910062',
                    links: [
                      {
                        method: 'GET',
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v2/payments/refunds/3NG36268BJ600681V',
                      },
                      {
                        method: 'GET',
                        rel: 'up',
                        href: 'https://api-m.paypal.com/v2/payments/captures/27C890397M291943E',
                      },
                    ],
                    id: '3NG36268BJ600681V',
                    note_to_payer: 'Defective product',
                    status: 'COMPLETED',
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-3UE850097C805102A-18305212AB1299210',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-3UE850097C805102A-18305212AB1299210/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const RefundCompletedCallback = {
  'refunds/{$request.path.refund_id}': {
    post: {
      summary: 'Refund completed notification',
      description: 'Notification sent when non referenced credit request have been processed.',
      operationId: 'refunds.completed.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: type({
              'id?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The ID of the webhook event notification.'),
              'event_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the event.'),
              'create_time?': DateTimeSchema.describe(
                'The date and time when the webhook event notification was created.',
              ),
              'resource_type?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The name of the resource related to the webhook notification event.'),
              'resource_version?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('The version of the resource.'),
              'event_type?': type("'PAYMENT.REFUND.COMPLETED'").describe(
                'The event that triggered the webhook event notification.',
              ),
              'summary?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
                )
                .describe('A summary description for the event notification.'),
              'resource?': RefundSchema,
              'links?': type(type(LinkDescription2Schema).array())
                .and(type('1 <= unknown[] <= 10'))
                .describe('An array of request-related HATEOAS links.'),
            }).describe('Webhook event notification for refund completed.'),
            examples: {
              refund_completed: {
                summary: 'Refund completed event',
                description:
                  'Webhook notification when non referenced credit request have been processed.',
                value: {
                  id: 'WH-COC11055RA711503B-4YM959094A144403T',
                  create_time: '2019-12-05T21:21:49.000Z',
                  event_type: 'PAYMENT.REFUND.COMPLETED',
                  resource_type: 'refund',
                  resource_version: '2.0',
                  summary: 'Non Referenced Credit Completed',
                  resource: {
                    id: '1JU08902781691411',
                    amount: { value: '10.99', currency_code: 'USD' },
                    status: 'COMPLETED',
                    note_to_payer: 'Defective product',
                    seller_payable_breakdown: {
                      gross_amount: { value: '10.99', currency_code: 'USD' },
                      paypal_fee: { value: '0', currency_code: 'USD' },
                      net_amount: { value: '10.99', currency_code: 'USD' },
                      total_refunded_amount: { value: '10.99', currency_code: 'USD' },
                    },
                    create_time: '2019-11-18T11:24:19Z',
                    update_time: '2018-11-18T11:24:19Z',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api.paypal.com/v2/payments/refunds/1JU08902781691411',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api.paypal.com/v1/notifications/webhooks-events/WH-COC11055RA711503B-4YM959094A144403T',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api.paypal.com/v1/notifications/webhooks-events/WH-COC11055RA711503B-4YM959094A144403T/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                  event_version: '1.0',
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const VerificationVerifiedCallback = {
  'verifications/{$request.path.id}': {
    post: {
      summary: 'Payment verification verified notification',
      description: 'Notification sent when payment verification has been verified.',
      operationId: 'verifications.verified.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: type({
              'context_id?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The context ID for the payment verification.'),
              'idempotent?': type('boolean').describe('Indicates if the operation is idempotent.'),
            }).describe('Webhook event notification for payment verification verified.'),
            examples: {
              verification_verified: {
                summary: 'Payment verification verified event',
                description: 'Webhook notification when payment verification has been verified.',
                value: {
                  context_id: '50K38686VU458603L',
                  payment: {
                    payment_id: '50K38686VU458603L',
                    status: 'COMPLETED',
                    intent: 'VERIFICATION',
                    payment_source: {
                      card: {
                        name: '**********',
                        expiry: '2029-02',
                        last_digits: '9107',
                        type: 'DEBIT',
                        bin_details: {
                          bin: '41252417',
                          issuing_bank: 'BPCE',
                          bin_country_code: 'FR',
                          products: [
                            'ELECTRONIC',
                            'GOLD',
                            'CONSUMER',
                            'NON_ELECTRONIC',
                            'CASH_WITHDRAWAL',
                          ],
                        },
                        available_networks: ['VISA'],
                        billing_address: {
                          address_line_1: '**********',
                          admin_area_2: '**********',
                          postal_code: '**********',
                          country_code: 'FR',
                        },
                      },
                    },
                    verification: {
                      verification_status: 'VERIFIED',
                      verification_id: '8P908649EK0538737',
                      network_transaction_reference: { id: '385195638562731', network: 'VISA' },
                    },
                    amount: { currency_code: 'EUR', value: '0.00' },
                    transaction_context: {},
                    links: [
                      {
                        href: 'https://api.paypal.com/v2/payments/payment/50K38686VU458603L',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api.paypal.com/v2/payments/verification/8P908649EK0538737',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  idempotent: false,
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/payment',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const VerificationFailedCallback = {
  'verifications/{$request.path.id}/failed': {
    post: {
      summary: 'Payment verification failed notification',
      description: 'Notification sent when payment verification has failed.',
      operationId: 'verifications.failed.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: type({
              'context_id?': type('string')
                .and(/^.*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The context ID for the payment verification.'),
              'idempotent?': type('boolean').describe('Indicates if the operation is idempotent.'),
            }).describe('Webhook event notification for payment verification failed.'),
            examples: {
              verification_failed: {
                summary: 'Payment verification failed event',
                description: 'Webhook notification when payment verification has failed.',
                value: {
                  context_id: '3DT72694M7836131K',
                  payment: {
                    payment_id: '3DT72694M7836131K',
                    status: 'COMPLETED',
                    intent: 'VERIFICATION',
                    payment_source: {
                      card: {
                        name: '**********',
                        expiry: '2029-02',
                        last_digits: '6514',
                        type: 'DEBIT',
                        bin_details: {
                          bin: '47666427',
                          issuing_bank: 'CAIXABANK SA',
                          bin_country_code: 'ES',
                          products: ['CONSUMER'],
                        },
                        available_networks: ['VISA'],
                        billing_address: {
                          address_line_1: '**********',
                          admin_area_2: '**********',
                          postal_code: '**********',
                          country_code: 'FR',
                        },
                      },
                    },
                    verification: {
                      verification_status: 'FAILED',
                      verification_id: '3Y969738N8657733W',
                    },
                    amount: { currency_code: 'EUR', value: '0.00' },
                    transaction_context: {},
                    links: [
                      {
                        href: 'https://api.paypal.com/v2/payments/payment/3DT72694M7836131K',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api.paypal.com/v2/payments/verification/3Y969738N8657733W',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  idempotent: false,
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/payment',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}

export const getV2PaymentsAuthorizationsAuthorizationIdHandler = defineHandler({
  param: {
    '~standard': type({
      authorization_id: type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
    })['~standard'],
  },
  response: { '~standard': Authorization2Schema['~standard'] },
})

export const postV2PaymentsAuthorizationsAuthorizationIdCaptureHandler = defineHandler({
  param: {
    '~standard': type({
      authorization_id: type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'paypal-request-id?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('A unique ID identifying the request header for idempotency purposes.'),
      'prefer?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
    })['~standard'],
  },
  json: { '~standard': CaptureRequestSchema['~standard'] },
  response: { '~standard': Capture2Schema['~standard'] },
})

export const postV2PaymentsAuthorizationsAuthorizationIdReauthorizeHandler = defineHandler({
  param: {
    '~standard': type({
      authorization_id: type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'paypal-request-id?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('A unique ID identifying the request header for idempotency purposes.'),
      'prefer?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
    })['~standard'],
  },
  json: { '~standard': ReauthorizeRequestSchema['~standard'] },
  response: { '~standard': Authorization2Schema['~standard'] },
})

export const postV2PaymentsAuthorizationsAuthorizationIdVoidHandler = defineHandler({
  param: {
    '~standard': type({
      authorization_id: type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
      'paypal-request-id?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('A unique ID identifying the request header for idempotency purposes.'),
      'prefer?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  response: { '~standard': Authorization2Schema['~standard'] },
})

export const getV2PaymentsCapturesCaptureIdHandler = defineHandler({
  param: {
    '~standard': type({
      capture_id: type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'authorization?': StandardHeaderSchemaSchema })['~standard'] },
  response: { '~standard': Capture2Schema['~standard'] },
})

export const postV2PaymentsCapturesCaptureIdRefundHandler = defineHandler({
  param: {
    '~standard': type({
      capture_id: type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'paypal-request-id?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('A unique ID identifying the request header for idempotency purposes.'),
      'prefer?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
    })['~standard'],
  },
  json: { '~standard': RefundRequestSchema['~standard'] },
  response: { '~standard': RefundSchema['~standard'] },
})

export const postV2PaymentsFindEligibleMethodsHandler = defineHandler({
  header: {
    '~standard': type({
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
      'user-agent?': StandardHeaderSchemaSchema,
      'paypal-client-metadata-id?': GuidSchema,
    })['~standard'],
  },
  json: { '~standard': FindEligibleMethodsRequestSchema['~standard'] },
  response: { '~standard': FindEligibleMethodsResponseSchema['~standard'] },
})

export const getV2PaymentsRefundsRefundIdHandler = defineHandler({
  param: {
    '~standard': type({
      refund_id: type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
    })['~standard'],
  },
  response: { '~standard': RefundSchema['~standard'] },
})
