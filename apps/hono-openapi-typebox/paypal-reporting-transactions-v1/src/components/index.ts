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

export const AccountIdSchema = Type.String({
  ref: 'account_id',
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
  description:
    'The PayPal payer ID, which is a masked version of the PayPal account number intended for use with third parties. The account number is reversibly encrypted and a proprietary variant of Base32 is used to encode the result.',
})

export type AccountId = Static<typeof AccountIdSchema>

export const CountryCodeSchema = Type.String({
  ref: 'country_code',
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/docs/integration/direct/rest/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const AddressSchema = Type.Object(
  {
    line1: Type.String({
      description: 'The first line of the address. For example, number or street.',
    }),
    line2: Type.Optional(
      Type.String({
        description: 'The second line of the address. For example, suite or apartment number.',
      }),
    ),
    city: Type.String({ description: 'The city name.' }),
    state: Type.Optional(
      Type.String({
        description:
          'The [code](/docs/api/reference/state-codes/) for a US state or the equivalent for other countries. Required for transactions if the address is in one of these countries: [Argentina](/docs/api/reference/state-codes/#argentina), [Brazil](/docs/api/reference/state-codes/#brazil), [Canada](/docs/api/reference/state-codes/#canada), [China](/docs/api/reference/state-codes/#china), [India](/docs/api/reference/state-codes/#india), [Italy](/docs/api/reference/state-codes/#italy), [Japan](/docs/api/reference/state-codes/#japan), [Mexico](/docs/api/reference/state-codes/#mexico), [Thailand](/docs/api/reference/state-codes/#thailand), or [United States](/docs/api/reference/state-codes/#usa). Maximum length is 40 single-byte characters.',
      }),
    ),
    country_code: CountryCodeSchema,
    postal_code: Type.Optional(
      Type.String({
        description:
          'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      }),
    ),
  },
  {
    ref: 'address',
    description:
      'A simple postal address with coarse-grained fields. Do not use for an international address. Use for backward compatibility only. Does not contain phone.',
  },
)

export type Address = Static<typeof AddressSchema>

export const DateTimeSchema = Type.String({
  ref: 'date_time',
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export type DateTime = Static<typeof DateTimeSchema>

export const AuctionInfoSchema = Type.Object(
  {
    auction_site: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 200,
        description: 'The name of the auction site.',
      }),
    ),
    auction_item_site: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 4000,
        description: 'The auction site URL.',
      }),
    ),
    auction_buyer_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 500,
        description:
          'The ID of the buyer who makes the purchase in the auction. This ID might be different from the payer ID provided for the payment.',
      }),
    ),
    auction_closing_date: Type.Optional(DateTimeSchema),
  },
  { ref: 'auction_info', description: 'The auction information.' },
)

export type AuctionInfo = Static<typeof AuctionInfoSchema>

export const CurrencyCodeSchema = Type.String({
  ref: 'currency_code',
  minLength: 3,
  maxLength: 3,
  description:
    'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
})

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const MoneySchema = Type.Object(
  {
    currency_code: CurrencyCodeSchema,
    value: Type.String({
      pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
      maxLength: 32,
      description:
        'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
    }),
  },
  {
    ref: 'money',
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  },
)

export type Money = Static<typeof MoneySchema>

export const BalanceDetailSchema = Type.Object(
  {
    currency: CurrencyCodeSchema,
    primary: Type.Optional(
      Type.Boolean({
        description: 'Optional field representing if the currency is primary currency or not.',
      }),
    ),
    total_balance: MoneySchema,
    available_balance: Type.Optional(MoneySchema),
    withheld_balance: Type.Optional(MoneySchema),
  },
  { ref: 'balance_detail', description: 'The Balance information.' },
)

export type BalanceDetail = Static<typeof BalanceDetailSchema>

export const BalanceDetailListSchema = Type.Array(BalanceDetailSchema, {
  ref: 'balance_detail_list',
  minItems: 0,
  maxItems: 200,
  description: 'An array of balance detail objects.',
})

export type BalanceDetailList = Static<typeof BalanceDetailListSchema>

export const BalancesResponseSchema = Type.Object(
  {
    balances: Type.Optional(BalanceDetailListSchema),
    account_id: Type.Optional(AccountIdSchema),
    as_of_time: Type.Optional(DateTimeSchema),
    last_refresh_time: Type.Optional(DateTimeSchema),
  },
  { ref: 'balances_response', description: 'The balances response information.' },
)

export type BalancesResponse = Static<typeof BalancesResponseSchema>

export const PercentageSchema = Type.String({
  ref: 'percentage',
  pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
  description:
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
})

export type Percentage = Static<typeof PercentageSchema>

export const ItemDetailTaxAmountSchema = Type.Object(
  { tax_amount: Type.Optional(MoneySchema) },
  {
    ref: 'item_detail_tax_amount',
    description: 'The tax levied by a government on the purchase of goods or services.',
  },
)

export type ItemDetailTaxAmount = Static<typeof ItemDetailTaxAmountSchema>

export const ItemDetailTaxAmountListSchema = Type.Array(ItemDetailTaxAmountSchema, {
  ref: 'item_detail_tax_amount_list',
  minItems: 1,
  maxItems: 32767,
  description:
    'An array of tax amounts levied by a government on the purchase of goods or services.',
})

export type ItemDetailTaxAmountList = Static<typeof ItemDetailTaxAmountListSchema>

export const CheckoutOptionSchema = Type.Object(
  {
    checkout_option_name: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 200,
        description: 'The checkout option name, such as `color` or `texture`.',
      }),
    ),
    checkout_option_value: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 200,
        description:
          'The checkout option value. For example, the checkout option `color` might be `blue` or `red` while the checkout option `texture` might be `smooth` or `rippled`.',
      }),
    ),
  },
  { ref: 'checkout_option', description: 'A checkout option as a name-and-value pair.' },
)

export type CheckoutOption = Static<typeof CheckoutOptionSchema>

export const CheckoutOptionListSchema = Type.Array(CheckoutOptionSchema, {
  ref: 'checkout_option_list',
  minItems: 1,
  maxItems: 32767,
  description: 'An array of checkout options. Each option has a name and value.',
})

export type CheckoutOptionList = Static<typeof CheckoutOptionListSchema>

export const ItemDetailSchema = Type.Object(
  {
    item_code: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 1000,
        description: "An item code that identifies a merchant's goods or service.",
      }),
    ),
    item_name: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 200,
        description: 'The item name.',
      }),
    ),
    item_description: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 2000,
        description: 'The item description.',
      }),
    ),
    item_options: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 4000,
        description:
          'The item options. Describes option choices on the purchase of the item in some detail.',
      }),
    ),
    item_quantity: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 4000,
        description: 'The number of purchased units of goods or a service.',
      }),
    ),
    item_unit_price: Type.Optional(MoneySchema),
    item_amount: Type.Optional(MoneySchema),
    discount_amount: Type.Optional(MoneySchema),
    adjustment_amount: Type.Optional(MoneySchema),
    gift_wrap_amount: Type.Optional(MoneySchema),
    tax_percentage: Type.Optional(PercentageSchema),
    tax_amounts: Type.Optional(ItemDetailTaxAmountListSchema),
    basic_shipping_amount: Type.Optional(MoneySchema),
    extra_shipping_amount: Type.Optional(MoneySchema),
    handling_amount: Type.Optional(MoneySchema),
    insurance_amount: Type.Optional(MoneySchema),
    total_item_amount: Type.Optional(MoneySchema),
    invoice_number: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 200,
        description:
          'The invoice number. An alphanumeric string that identifies a billing for a merchant.',
      }),
    ),
    checkout_options: Type.Optional(CheckoutOptionListSchema),
  },
  { ref: 'item_detail', description: 'The item details.' },
)

export type ItemDetail = Static<typeof ItemDetailSchema>

export const ItemDetailListSchema = Type.Array(ItemDetailSchema, {
  ref: 'item_detail_list',
  minItems: 1,
  maxItems: 32767,
  description: 'An array of item details.',
})

export type ItemDetailList = Static<typeof ItemDetailListSchema>

export const CartInfoSchema = Type.Object(
  {
    item_details: Type.Optional(ItemDetailListSchema),
    tax_inclusive: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the item amount or the shipping amount already includes tax.',
        default: false,
      }),
    ),
    paypal_invoice_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 127,
        description: 'The ID of the invoice. Appears for only PayPal-generated invoices.',
      }),
    ),
  },
  { ref: 'cart_info', description: 'The cart information.' },
)

export type CartInfo = Static<typeof CartInfoSchema>

export const EmailAddressSchema = Type.String({
  ref: 'email_address',
  pattern: '^.+@[^"\\-].+$',
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export type EmailAddress = Static<typeof EmailAddressSchema>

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

export const IncentiveDetailSchema = Type.Object(
  {
    incentive_type: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 500,
        description: 'The type of incentive, such as a special offer or coupon.',
      }),
    ),
    incentive_code: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 200,
        description: 'The code that identifies an incentive, such as a coupon.',
      }),
    ),
    incentive_amount: Type.Optional(MoneySchema),
    incentive_program_code: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 100,
        description:
          'The incentive program code that identifies a merchant loyalty or incentive program.',
      }),
    ),
  },
  { ref: 'incentive_detail', description: 'The incentive details.' },
)

export type IncentiveDetail = Static<typeof IncentiveDetailSchema>

export const IncentiveDetailListSchema = Type.Array(IncentiveDetailSchema, {
  ref: 'incentive_detail_list',
  minItems: 1,
  maxItems: 32767,
  description: 'An array of incentive details.',
})

export type IncentiveDetailList = Static<typeof IncentiveDetailListSchema>

export const IncentiveInfoSchema = Type.Object(
  { incentive_details: Type.Optional(IncentiveDetailListSchema) },
  { ref: 'incentive_info', description: 'The incentive details.' },
)

export type IncentiveInfo = Static<typeof IncentiveInfoSchema>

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
  minItems: 1,
  maxItems: 32767,
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export type LinkDescriptionList = Static<typeof LinkDescriptionListSchema>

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
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export type Phone = Static<typeof PhoneSchema>

export const PayerInfoSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 13,
        description: 'The PayPal` customer account ID.',
      }),
    ),
    email_address: Type.Optional(EmailAddressSchema),
    phone_number: Type.Optional(PhoneSchema),
    address_status: Type.Optional(
      Type.String({
        pattern: '^[N|Y]$',
        minLength: 1,
        maxLength: 1,
        description:
          'The address status of the payer. Value is either:<ul><li><code>Y</code>. Verified.</li><li><code>N</code>. Not verified.</li></ul>',
      }),
    ),
    payer_status: Type.Optional(
      Type.String({
        pattern: '^[N|Y]$',
        minLength: 1,
        maxLength: 1,
        description: 'The status of the payer. Value is `Y` or `N`.',
      }),
    ),
    payer_name: Type.Optional(NameSchema),
    country_code: Type.Optional(CountryCodeSchema),
    address: Type.Optional(AddressSchema),
  },
  { ref: 'payer_info', description: 'The payer information.' },
)

export type PayerInfo = Static<typeof PayerInfoSchema>

export const TransactionInfoSchema = Type.Object(
  {
    paypal_account_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 24,
        description: 'The ID of the PayPal account of the counterparty.',
      }),
    ),
    transaction_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 24,
        description: 'The PayPal-generated transaction ID.',
        readOnly: true,
      }),
    ),
    paypal_reference_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 24,
        description:
          'The PayPal-generated base ID. PayPal exclusive. Cannot be altered. Defined as a related, pre-existing transaction or event.',
      }),
    ),
    paypal_reference_id_type: Type.Optional(
      Type.Union(
        [Type.Literal('ODR'), Type.Literal('TXN'), Type.Literal('SUB'), Type.Literal('PAP')],
        { description: 'The PayPal reference ID type.' },
      ),
    ),
    transaction_event_code: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 5,
        description:
          'A five-digit transaction event code that classifies the transaction type based on money movement and debit or credit. For example, <code>T0001</code>. See [Transaction event codes](/docs/integration/direct/transaction-search/transaction-event-codes/).',
      }),
    ),
    transaction_initiation_date: Type.Optional(DateTimeSchema),
    transaction_updated_date: Type.Optional(DateTimeSchema),
    transaction_amount: Type.Optional(MoneySchema),
    fee_amount: Type.Optional(MoneySchema),
    discount_amount: Type.Optional(MoneySchema),
    insurance_amount: Type.Optional(MoneySchema),
    sales_tax_amount: Type.Optional(MoneySchema),
    shipping_amount: Type.Optional(MoneySchema),
    shipping_discount_amount: Type.Optional(MoneySchema),
    shipping_tax_amount: Type.Optional(MoneySchema),
    other_amount: Type.Optional(MoneySchema),
    tip_amount: Type.Optional(MoneySchema),
    transaction_status: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 1,
        description:
          'A code that indicates the transaction status. Value is:<table><thead><tr><th>Status&nbsp;code</th><th>Description</th></tr></thead><tbody><tr><td><code>D</code></td><td>PayPal or merchant rules denied the transaction.</td></tr><tr><td><code>P</code></td><td>The transaction is pending. The transaction was created but waits for another payment process to complete, such as an ACH transaction, before the status changes to <code>S</code>.</td></tr><tr><td><code>S</code></td><td>The transaction successfully completed without a denial and after any pending statuses.</td></tr><tr><td><code>V</code></td><td>A successful transaction was fully reversed and funds were refunded to the original sender.</td></tr></tbody></table>',
      }),
    ),
    transaction_subject: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 256,
        description:
          'The subject of payment. The payer passes this value to the payee. The payer controls this data through the interface through which he or she sends the data.',
      }),
    ),
    transaction_note: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 4000,
        description:
          'A special note that the payer passes to the payee. Might contain special customer requests, such as shipping instructions.',
      }),
    ),
    payment_tracking_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The payment tracking ID, which is a unique ID that partners specify to either get information about a payment or request a refund.',
      }),
    ),
    bank_reference_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 127,
        description: 'The bank reference ID. The bank provides this value for an ACH transaction.',
      }),
    ),
    ending_balance: Type.Optional(MoneySchema),
    available_balance: Type.Optional(MoneySchema),
    invoice_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The invoice ID that is sent by the merchant with the transaction.<blockquote><strong>Note:</strong> If an invoice ID was sent with the capture request, the value is reported. Otherwise, the invoice ID of the authorizing transaction is reported.</blockquote>',
      }),
    ),
    custom_field: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The merchant-provided custom text.<blockquote><strong>Note:</strong> Usually, this field includes the unique ID for payments made with MassPay type transaction.</blockquote>',
      }),
    ),
    protection_eligibility: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 2,
        description:
          'Indicates whether the transaction is eligible for protection. Value is:<ul><li><code>01</code>. Eligible.</li><li><code>02</code>. Not eligible</li><li><code>03</code>. Partially eligible.</li></ul>',
      }),
    ),
    credit_term: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9.]*$',
        minLength: 1,
        maxLength: 25,
        description:
          'The credit term. The time span covered by the installment payments as expressed in the term length plus the length time unit code.',
      }),
    ),
    credit_transactional_fee: Type.Optional(MoneySchema),
    credit_promotional_fee: Type.Optional(MoneySchema),
    annual_percentage_rate: Type.Optional(PercentageSchema),
    payment_method_type: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9-]*$',
        minLength: 1,
        maxLength: 20,
        description:
          'The payment method that was used for a transaction. Value is <code>PUI</code>, <code>installment</code>, or <code>mEFT</code>.<blockquote><strong>Note:</strong> Appears only for pay upon invoice (PUI), installment, and mEFT transactions. Merchants and partners in the EMEA region can use this attribute to note transactions that attract turn-over tax.</blockquote>',
      }),
    ),
    instrument_type: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description:
          'A high-level classification of the type of financial instrument that was used to fund a payment. The pattern is not provided because the value is defined by an external party. E.g. PAYPAL, CREDIT_CARD, DEBIT_CARD, APPLE_PAY, BANK , VENMO ,Pay Upon Invoice, Pay Later  or <a href="https://developer.paypal.com/docs/checkout/integration-features/alternative-payment-methods/" title="Link to available APM list">Alternative Payment Methods (APM)</a>.',
      }),
    ),
    instrument_sub_type: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description:
          'A finer-grained classification of the financial instrument that was used to fund a payment. For example, `Visa card` or a `Mastercard` for a credit card, BANKCARD ,DISCOVER etc. The pattern is not provided because the value is defined by an external party.',
      }),
    ),
  },
  { ref: 'transaction_info', description: 'The transaction information.' },
)

export type TransactionInfo = Static<typeof TransactionInfoSchema>

export const ShippingInfoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 500,
        description: "The recipient's name.",
      }),
    ),
    method: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 500,
        description: 'The shipping method that is associated with this order.',
      }),
    ),
    address: Type.Optional(AddressSchema),
    secondary_shipping_address: Type.Optional(AddressSchema),
  },
  { ref: 'shipping_info', description: 'The shipping information.' },
)

export type ShippingInfo = Static<typeof ShippingInfoSchema>

export const StoreInfoSchema = Type.Object(
  {
    store_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 100,
        description: 'The ID of a store for a merchant in the system of record.',
      }),
    ),
    terminal_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 60,
        description: 'The terminal ID for the checkout stand in a merchant store.',
      }),
    ),
  },
  { ref: 'store_info', description: 'The store information.' },
)

export type StoreInfo = Static<typeof StoreInfoSchema>

export const TransactionDetailSchema = Type.Object(
  {
    transaction_info: Type.Optional(TransactionInfoSchema),
    payer_info: Type.Optional(PayerInfoSchema),
    shipping_info: Type.Optional(ShippingInfoSchema),
    cart_info: Type.Optional(CartInfoSchema),
    store_info: Type.Optional(StoreInfoSchema),
    auction_info: Type.Optional(AuctionInfoSchema),
    incentive_info: Type.Optional(IncentiveInfoSchema),
  },
  { ref: 'transaction_detail', description: 'The transaction details.' },
)

export type TransactionDetail = Static<typeof TransactionDetailSchema>

export const TransactionDetailListSchema = Type.Array(TransactionDetailSchema, {
  ref: 'transaction_detail_list',
  minItems: 1,
  maxItems: 2147483647,
  description: 'An array of transaction detail objects.',
})

export type TransactionDetailList = Static<typeof TransactionDetailListSchema>

export const SearchResponseSchema = Type.Object(
  {
    transaction_details: Type.Optional(TransactionDetailListSchema),
    account_number: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 255,
        description: 'The merchant account number.',
      }),
    ),
    start_date: Type.Optional(DateTimeSchema),
    end_date: Type.Optional(DateTimeSchema),
    last_refreshed_datetime: Type.Optional(DateTimeSchema),
    page: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'A zero-relative index of transactions.',
      }),
    ),
    total_items: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The total number of transactions as an integer beginning with the specified `page` in the full result and not just in this response.',
      }),
    ),
    total_pages: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The total number of pages, as an `integer`, when the `total_items` is divided into pages of the specified `page_size`.',
      }),
    ),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'search_response', description: 'The search response information.' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const TransactionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ minLength: 17, maxLength: 19 })),
)
export const TransactionTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TransactionStatusParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TransactionAmountParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TransactionCurrencyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StartDateParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern:
        '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
      minLength: 20,
      maxLength: 64,
    }),
  ),
)
export const EndDateParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern:
        '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
      minLength: 20,
      maxLength: 64,
    }),
  ),
)
export const PaymentInstrumentTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StoreIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TerminalIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'transaction_info' }))),
)
export const BalanceAffectingRecordsOnlyParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'Y' }))),
)
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 500,
          () => 'must be <= 500',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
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
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 2147483647,
          () => 'must be <= 2147483647',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const AsOfTimeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern:
        '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
      minLength: 20,
      maxLength: 64,
    }),
  ),
)
export const CurrencyCodeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ minLength: 3, maxLength: 3 })),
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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorDefaultSchema)) } },
}
