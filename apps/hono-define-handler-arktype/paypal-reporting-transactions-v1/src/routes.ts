import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountIdSchema = type('string')
  .and(/^[2-9A-HJ-NP-Z]{13}$/)
  .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
  .describe(
    'The PayPal payer ID, which is a masked version of the PayPal account number intended for use with third parties. The account number is reversibly encrypted and a proprietary variant of Base32 is used to encode the result.',
  )

export type AccountId = typeof AccountIdSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^([A-Z]{2}|C2)$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    'The [two-character ISO 3166-1 code](/docs/integration/direct/rest/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  )

export type CountryCode = typeof CountryCodeSchema.infer

export const AddressSchema = type({
  line1: type('string').describe('The first line of the address. For example, number or street.'),
  'line2?': type('string').describe(
    'The second line of the address. For example, suite or apartment number.',
  ),
  city: type('string').describe('The city name.'),
  'state?': type('string').describe(
    'The [code](/docs/api/reference/state-codes/) for a US state or the equivalent for other countries. Required for transactions if the address is in one of these countries: [Argentina](/docs/api/reference/state-codes/#argentina), [Brazil](/docs/api/reference/state-codes/#brazil), [Canada](/docs/api/reference/state-codes/#canada), [China](/docs/api/reference/state-codes/#china), [India](/docs/api/reference/state-codes/#india), [Italy](/docs/api/reference/state-codes/#italy), [Japan](/docs/api/reference/state-codes/#japan), [Mexico](/docs/api/reference/state-codes/#mexico), [Thailand](/docs/api/reference/state-codes/#thailand), or [United States](/docs/api/reference/state-codes/#usa). Maximum length is 40 single-byte characters.',
  ),
  country_code: CountryCodeSchema,
  'postal_code?': type('string').describe(
    'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
  ),
}).describe(
  'A simple postal address with coarse-grained fields. Do not use for an international address. Use for backward compatibility only. Does not contain phone.',
)

export type Address = typeof AddressSchema.infer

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

export const AuctionInfoSchema = type({
  'auction_site?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the auction site.'),
  'auction_item_site?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The auction site URL.'),
  'auction_buyer_id?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'The ID of the buyer who makes the purchase in the auction. This ID might be different from the payer ID provided for the payment.',
    ),
  'auction_closing_date?': DateTimeSchema.describe(
    'The date and time when the auction closes, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
}).describe('The auction information.')

export type AuctionInfo = typeof AuctionInfoSchema.infer

export const CurrencyCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe(
    'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
  )

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const MoneySchema = type({
  currency_code: CurrencyCodeSchema,
  value: type('string')
    .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
    ),
}).describe(
  'The currency and amount for a financial transaction, such as a balance or payment due.',
)

export type Money = typeof MoneySchema.infer

export const BalanceDetailSchema = type({
  currency: CurrencyCodeSchema.describe('Currency Code of the balances listed.'),
  'primary?': type('boolean').describe(
    'Optional field representing if the currency is primary currency or not.',
  ),
  total_balance: MoneySchema.describe(
    'The total amount in PayPal account. It is the sum of all the other balances.',
  ),
  'available_balance?': MoneySchema.describe(
    "The amount of cash in an Account which is at the customer's disposal. This amount is captured at settlement cutoff time in the user's time zone as defined for the user.",
  ),
  'withheld_balance?': MoneySchema.describe(
    "Balance withheld in the account. The portion of funds that PayPal holds for the customer that is not currently at the customer's disposal.",
  ),
}).describe('The Balance information.')

export type BalanceDetail = typeof BalanceDetailSchema.infer

export const BalanceDetailListSchema = type(type(BalanceDetailSchema).array())
  .and(type('0 <= unknown[] <= 200'))
  .describe('An array of balance detail objects.')

export type BalanceDetailList = typeof BalanceDetailListSchema.infer

export const BalancesResponseSchema = type({
  'balances?': BalanceDetailListSchema,
  'account_id?': AccountIdSchema,
  'as_of_time?': DateTimeSchema.describe(
    'The requested date and time or the last date and time when the balances can be served, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'last_refresh_time?': DateTimeSchema.describe(
    'The date and time when the balances was last refreshed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
}).describe('The balances response information.')

export type BalancesResponse = typeof BalancesResponseSchema.infer

export const PercentageSchema = type('string')
  .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
  .describe(
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
  )

export type Percentage = typeof PercentageSchema.infer

export const ItemDetailTaxAmountSchema = type({
  'tax_amount?': MoneySchema.describe(
    'The tax levied by a government on the purchase of goods or services.',
  ),
}).describe('The tax levied by a government on the purchase of goods or services.')

export type ItemDetailTaxAmount = typeof ItemDetailTaxAmountSchema.infer

export const ItemDetailTaxAmountListSchema = type(type(ItemDetailTaxAmountSchema).array())
  .and(type('1 <= unknown[] <= 32767'))
  .describe('An array of tax amounts levied by a government on the purchase of goods or services.')

export type ItemDetailTaxAmountList = typeof ItemDetailTaxAmountListSchema.infer

export const CheckoutOptionSchema = type({
  'checkout_option_name?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The checkout option name, such as `color` or `texture`.'),
  'checkout_option_value?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The checkout option value. For example, the checkout option `color` might be `blue` or `red` while the checkout option `texture` might be `smooth` or `rippled`.',
    ),
}).describe('A checkout option as a name-and-value pair.')

export type CheckoutOption = typeof CheckoutOptionSchema.infer

export const CheckoutOptionListSchema = type(type(CheckoutOptionSchema).array())
  .and(type('1 <= unknown[] <= 32767'))
  .describe('An array of checkout options. Each option has a name and value.')

export type CheckoutOptionList = typeof CheckoutOptionListSchema.infer

export const ItemDetailSchema = type({
  'item_code?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe("An item code that identifies a merchant's goods or service."),
  'item_name?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The item name.'),
  'item_description?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The item description.'),
  'item_options?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe(
      'The item options. Describes option choices on the purchase of the item in some detail.',
    ),
  'item_quantity?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The number of purchased units of goods or a service.'),
  'item_unit_price?': MoneySchema.describe('The cost for each instance of goods or a service.'),
  'item_amount?': MoneySchema.describe('The amount of the payment for the item.'),
  'discount_amount?': MoneySchema.describe(
    'The reduction in price associated with goods or a service.',
  ),
  'adjustment_amount?': MoneySchema.describe('An increment or decrement to a purchase amount.'),
  'gift_wrap_amount?': MoneySchema.describe(
    'The amount of money charged for gift wrapping an item.',
  ),
  'tax_percentage?': PercentageSchema.describe(
    'A rate, expressed in hundreds, that is used to calculate a levy for the purchase of goods or services.',
  ),
  'tax_amounts?': ItemDetailTaxAmountListSchema,
  'basic_shipping_amount?': MoneySchema.describe('The delivery cost.'),
  'extra_shipping_amount?': MoneySchema.describe('The cost for expedited delivery of the goods.'),
  'handling_amount?': MoneySchema.describe(
    'A charge for processing the purchase of goods or services.',
  ),
  'insurance_amount?': MoneySchema.describe(
    'A charge for guaranteeing the quality of a product or delivery of a product.',
  ),
  'total_item_amount?': MoneySchema.describe(
    'The sum of all factors, item cost, discounts, tax, shipping, and so on, that goes into the cost of an item.',
  ),
  'invoice_number?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The invoice number. An alphanumeric string that identifies a billing for a merchant.',
    ),
  'checkout_options?': CheckoutOptionListSchema,
}).describe('The item details.')

export type ItemDetail = typeof ItemDetailSchema.infer

export const ItemDetailListSchema = type(type(ItemDetailSchema).array())
  .and(type('1 <= unknown[] <= 32767'))
  .describe('An array of item details.')

export type ItemDetailList = typeof ItemDetailListSchema.infer

export const CartInfoSchema = type({
  'item_details?': ItemDetailListSchema,
  'tax_inclusive?': type('boolean').describe(
    'Indicates whether the item amount or the shipping amount already includes tax.',
  ),
  'paypal_invoice_id?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The ID of the invoice. Appears for only PayPal-generated invoices.'),
}).describe('The cart information.')

export type CartInfo = typeof CartInfoSchema.infer

export const EmailAddressSchema = type('string')
  .and(/^.+@[^"\-].+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .describe(
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  )

export type EmailAddress = typeof EmailAddressSchema.infer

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

export const IncentiveDetailSchema = type({
  'incentive_type?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('The type of incentive, such as a special offer or coupon.'),
  'incentive_code?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The code that identifies an incentive, such as a coupon.'),
  'incentive_amount?': MoneySchema.describe('The incentive amount.'),
  'incentive_program_code?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The incentive program code that identifies a merchant loyalty or incentive program.',
    ),
}).describe('The incentive details.')

export type IncentiveDetail = typeof IncentiveDetailSchema.infer

export const IncentiveDetailListSchema = type(type(IncentiveDetailSchema).array())
  .and(type('1 <= unknown[] <= 32767'))
  .describe('An array of incentive details.')

export type IncentiveDetailList = typeof IncentiveDetailListSchema.infer

export const IncentiveInfoSchema = type({
  'incentive_details?': IncentiveDetailListSchema,
}).describe('The incentive details.')

export type IncentiveInfo = typeof IncentiveInfoSchema.infer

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

export const LinkDescriptionListSchema = type(type(LinkDescriptionSchema).array())
  .and(type('1 <= unknown[] <= 32767'))
  .describe('An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).')

export type LinkDescriptionList = typeof LinkDescriptionListSchema.infer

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
  'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
)

export type Phone = typeof PhoneSchema.infer

export const PayerInfoSchema = type({
  'account_id?': type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 13 || ctx.mustBe('at most 13 characters'))
    .describe('The PayPal` customer account ID.'),
  'email_address?': EmailAddressSchema.describe('The email address of the payer.'),
  'phone_number?': PhoneSchema.describe('The primary phone number of the payer.'),
  'address_status?': type('string')
    .and(/^[N|Y]$/)
    .narrow((data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'))
    .describe(
      'The address status of the payer. Value is either:<ul><li><code>Y</code>. Verified.</li><li><code>N</code>. Not verified.</li></ul>',
    ),
  'payer_status?': type('string')
    .and(/^[N|Y]$/)
    .narrow((data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'))
    .describe('The status of the payer. Value is `Y` or `N`.'),
  'payer_name?': NameSchema.describe('The payer name.'),
  'country_code?': CountryCodeSchema.describe(
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region of the payer.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  ),
  'address?': AddressSchema.describe('The payer address.'),
}).describe('The payer information.')

export type PayerInfo = typeof PayerInfoSchema.infer

export const TransactionInfoSchema = type({
  'paypal_account_id?': type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
    .describe('The ID of the PayPal account of the counterparty.'),
  'transaction_id?': type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
    .describe('The PayPal-generated transaction ID.'),
  'paypal_reference_id?': type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
    .describe(
      'The PayPal-generated base ID. PayPal exclusive. Cannot be altered. Defined as a related, pre-existing transaction or event.',
    ),
  'paypal_reference_id_type?': type("'ODR' | 'TXN' | 'SUB' | 'PAP'").describe(
    'The PayPal reference ID type.',
  ),
  'transaction_event_code?': type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
    .describe(
      'A five-digit transaction event code that classifies the transaction type based on money movement and debit or credit. For example, <code>T0001</code>. See [Transaction event codes](/docs/integration/direct/transaction-search/transaction-event-codes/).',
    ),
  'transaction_initiation_date?': DateTimeSchema.describe(
    'The date and time when work on a transaction began in the PayPal system, as expressed in the time zone of the account on this side of the payment. Specify the value in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'transaction_updated_date?': DateTimeSchema.describe(
    'The date and time when the transaction was last changed, as expressed in the time zone of the account on this side of the payment. Specify the value in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'transaction_amount?': MoneySchema.describe(
    'The all-inclusive gross transaction amount that was transferred between the sender and receiver through PayPal.',
  ),
  'fee_amount?': MoneySchema.describe(
    'The PayPal fee amount. All transaction fees are included in this amount, which is the record of fee associated with the transaction.<blockquote><strong>Note:</strong> This field contains a value only when a transaction fee is applied and processed for this transaction.</blockquote>',
  ),
  'discount_amount?': MoneySchema.describe(
    'The reduction in price offered for goods or services purchased.<blockquote><strong>Note:</strong> This discount is for a price reduction that is offered for other than that at a individual item level.</blockquote>',
  ),
  'insurance_amount?': MoneySchema.describe(
    'An insurance charge. Guarantees the quality or delivery of a product.',
  ),
  'sales_tax_amount?': MoneySchema.describe(
    'The PayPal- or merchant-reported sales tax amount for the transaction.',
  ),
  'shipping_amount?': MoneySchema.describe(
    'The PayPal- or merchant-reported shipping amount for the transaction.',
  ),
  'shipping_discount_amount?': MoneySchema.describe('The discount on the shipping amount.'),
  'shipping_tax_amount?': MoneySchema.describe('The tax on the shipping service.'),
  'other_amount?': MoneySchema.describe('The special amount that is added to the transaction.'),
  'tip_amount?': MoneySchema.describe('The tip.'),
  'transaction_status?': type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'))
    .describe(
      'A code that indicates the transaction status. Value is:<table><thead><tr><th>Status&nbsp;code</th><th>Description</th></tr></thead><tbody><tr><td><code>D</code></td><td>PayPal or merchant rules denied the transaction.</td></tr><tr><td><code>P</code></td><td>The transaction is pending. The transaction was created but waits for another payment process to complete, such as an ACH transaction, before the status changes to <code>S</code>.</td></tr><tr><td><code>S</code></td><td>The transaction successfully completed without a denial and after any pending statuses.</td></tr><tr><td><code>V</code></td><td>A successful transaction was fully reversed and funds were refunded to the original sender.</td></tr></tbody></table>',
    ),
  'transaction_subject?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The subject of payment. The payer passes this value to the payee. The payer controls this data through the interface through which he or she sends the data.',
    ),
  'transaction_note?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe(
      'A special note that the payer passes to the payee. Might contain special customer requests, such as shipping instructions.',
    ),
  'payment_tracking_id?': type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The payment tracking ID, which is a unique ID that partners specify to either get information about a payment or request a refund.',
    ),
  'bank_reference_id?': type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The bank reference ID. The bank provides this value for an ACH transaction.'),
  'ending_balance?': MoneySchema.describe(
    'The ending balance.<blockquote><strong>Note:</strong> If you specify one or more optional query parameters, the <code>ending_balance</code> response field is empty.</blockquote>',
  ),
  'available_balance?': MoneySchema.describe(
    'The available amount of transaction currency during the completion of this transaction.',
  ),
  'invoice_id?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The invoice ID that is sent by the merchant with the transaction.<blockquote><strong>Note:</strong> If an invoice ID was sent with the capture request, the value is reported. Otherwise, the invoice ID of the authorizing transaction is reported.</blockquote>',
    ),
  'custom_field?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The merchant-provided custom text.<blockquote><strong>Note:</strong> Usually, this field includes the unique ID for payments made with MassPay type transaction.</blockquote>',
    ),
  'protection_eligibility?': type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe(
      'Indicates whether the transaction is eligible for protection. Value is:<ul><li><code>01</code>. Eligible.</li><li><code>02</code>. Not eligible</li><li><code>03</code>. Partially eligible.</li></ul>',
    ),
  'credit_term?': type('string')
    .and(/^[a-zA-Z0-9.]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe(
      'The credit term. The time span covered by the installment payments as expressed in the term length plus the length time unit code.',
    ),
  'credit_transactional_fee?': MoneySchema.describe(
    'The overall amount of the credit transaction fee.',
  ),
  'credit_promotional_fee?': MoneySchema.describe(
    'The overall amount of the credit promotional fee.',
  ),
  'annual_percentage_rate?': PercentageSchema.describe(
    'The annual percentage rate (APR). Determines the amount of interest a consumer pays to finance a purchase at a merchant.',
  ),
  'payment_method_type?': type('string')
    .and(/^[a-zA-Z0-9-]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'The payment method that was used for a transaction. Value is <code>PUI</code>, <code>installment</code>, or <code>mEFT</code>.<blockquote><strong>Note:</strong> Appears only for pay upon invoice (PUI), installment, and mEFT transactions. Merchants and partners in the EMEA region can use this attribute to note transactions that attract turn-over tax.</blockquote>',
    ),
  'instrument_type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'A high-level classification of the type of financial instrument that was used to fund a payment. The pattern is not provided because the value is defined by an external party. E.g. PAYPAL, CREDIT_CARD, DEBIT_CARD, APPLE_PAY, BANK , VENMO ,Pay Upon Invoice, Pay Later  or <a href="https://developer.paypal.com/docs/checkout/integration-features/alternative-payment-methods/" title="Link to available APM list">Alternative Payment Methods (APM)</a>.',
    ),
  'instrument_sub_type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'A finer-grained classification of the financial instrument that was used to fund a payment. For example, `Visa card` or a `Mastercard` for a credit card, BANKCARD ,DISCOVER etc. The pattern is not provided because the value is defined by an external party.',
    ),
}).describe('The transaction information.')

export type TransactionInfo = typeof TransactionInfoSchema.infer

export const ShippingInfoSchema = type({
  'name?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe("The recipient's name."),
  'method?': type('string')
    .and(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('The shipping method that is associated with this order.'),
  'address?': AddressSchema.describe('The shipping address that is associated with this order.'),
  'secondary_shipping_address?': AddressSchema.describe(
    'The secondary shipping address that is associated with this order.',
  ),
}).describe('The shipping information.')

export type ShippingInfo = typeof ShippingInfoSchema.infer

export const StoreInfoSchema = type({
  'store_id?': type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The ID of a store for a merchant in the system of record.'),
  'terminal_id?': type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The terminal ID for the checkout stand in a merchant store.'),
}).describe('The store information.')

export type StoreInfo = typeof StoreInfoSchema.infer

export const TransactionDetailSchema = type({
  'transaction_info?': TransactionInfoSchema.describe('The transaction information.'),
  'payer_info?': PayerInfoSchema.describe('The payer information.'),
  'shipping_info?': ShippingInfoSchema.describe('The shipping information.'),
  'cart_info?': CartInfoSchema.describe('The cart information.'),
  'store_info?': StoreInfoSchema.describe('The store information.'),
  'auction_info?': AuctionInfoSchema.describe('The auction information.'),
  'incentive_info?': IncentiveInfoSchema.describe('The incentive information.'),
}).describe('The transaction details.')

export type TransactionDetail = typeof TransactionDetailSchema.infer

export const TransactionDetailListSchema = type(type(TransactionDetailSchema).array())
  .and(type('1 <= unknown[] <= 2147483647'))
  .describe('An array of transaction detail objects.')

export type TransactionDetailList = typeof TransactionDetailListSchema.infer

export const SearchResponseSchema = type({
  'transaction_details?': TransactionDetailListSchema,
  'account_number?': type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The merchant account number.'),
  'start_date?': DateTimeSchema.describe(
    'The start date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'end_date?': DateTimeSchema.describe(
    'The end date and time or the last date when the data can be served, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'last_refreshed_datetime?': DateTimeSchema.describe(
    'The date and time when the data was last refreshed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'page?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'A zero-relative index of transactions.',
  ),
  'total_items?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The total number of transactions as an integer beginning with the specified `page` in the full result and not just in this response.',
  ),
  'total_pages?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The total number of pages, as an `integer`, when the `total_items` is divided into pages of the specified `page_size`.',
  ),
  'links?': LinkDescriptionListSchema,
}).describe('The search response information.')

export type SearchResponse = typeof SearchResponseSchema.infer

export const TransactionIdParamsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
  .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
export const TransactionTypeParamsSchema = type('string')
export const TransactionStatusParamsSchema = type('string')
export const TransactionAmountParamsSchema = type('string')
export const TransactionCurrencyParamsSchema = type('string')
export const StartDateParamsSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
export const EndDateParamsSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
export const PaymentInstrumentTypeParamsSchema = type('string')
export const StoreIdParamsSchema = type('string')
export const TerminalIdParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const BalanceAffectingRecordsOnlyParamsSchema = type('string')
export const PageSizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 500')
export const PageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 2147483647')
export const AsOfTimeParamsSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
export const CurrencyCodeParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
)

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/reporting/search/read': 'Transactions Search',
        'https://uri.paypal.com/services/reporting/balances/read': 'List Balances',
      },
    },
  },
}

export const DefaultResponse = {
  description: 'The default response.',
  content: { 'application/json': { schema: ErrorDefaultSchema } },
}

export const getV1ReportingTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'transaction_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
        .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      'transaction_type?': 'string',
      'transaction_status?': 'string',
      'transaction_amount?': 'string',
      'transaction_currency?': 'string',
      start_date: type('string')
        .and(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      end_date: type('string')
        .and(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'payment_instrument_type?': 'string',
      'store_id?': 'string',
      'terminal_id?': 'string',
      'fields?': 'string',
      'balance_affecting_records_only?': 'string',
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const getV1ReportingBalancesHandler = defineHandler({
  query: {
    '~standard': type({
      'as_of_time?': type('string')
        .and(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'currency_code?': type('string').narrow(
        (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
      ),
    })['~standard'],
  },
  response: { '~standard': BalancesResponseSchema['~standard'] },
})
