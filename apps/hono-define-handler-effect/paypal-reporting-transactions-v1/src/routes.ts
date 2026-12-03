import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountIdSchema = Schema.String.check(
  Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
  Schema.makeFilter((input) => [...input].length === 13, { expected: 'a string of 13 characters' }),
).annotate({
  description:
    'The PayPal payer ID, which is a masked version of the PayPal account number intended for use with third parties. The account number is reversibly encrypted and a proprietary variant of Base32 is used to encode the result.',
})

export type AccountId = Schema.Schema.Type<typeof AccountIdSchema>

export const CountryCodeSchema = Schema.String.check(
  Schema.isPattern(/^([A-Z]{2}|C2)$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
).annotate({
  description:
    'The [two-character ISO 3166-1 code](/docs/integration/direct/rest/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const AddressSchema = Schema.Struct({
  line1: Schema.String.annotate({
    description: 'The first line of the address. For example, number or street.',
  }),
  line2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second line of the address. For example, suite or apartment number.',
    }),
  ),
  city: Schema.String.annotate({ description: 'The city name.' }),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [code](/docs/api/reference/state-codes/) for a US state or the equivalent for other countries. Required for transactions if the address is in one of these countries: [Argentina](/docs/api/reference/state-codes/#argentina), [Brazil](/docs/api/reference/state-codes/#brazil), [Canada](/docs/api/reference/state-codes/#canada), [China](/docs/api/reference/state-codes/#china), [India](/docs/api/reference/state-codes/#india), [Italy](/docs/api/reference/state-codes/#italy), [Japan](/docs/api/reference/state-codes/#japan), [Mexico](/docs/api/reference/state-codes/#mexico), [Thailand](/docs/api/reference/state-codes/#thailand), or [United States](/docs/api/reference/state-codes/#usa). Maximum length is 40 single-byte characters.',
    }),
  ),
  country_code: CountryCodeSchema,
  postal_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
    }),
  ),
}).annotate({
  description:
    'A simple postal address with coarse-grained fields. Do not use for an international address. Use for backward compatibility only. Does not contain phone.',
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const DateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 20, {
    expected: 'a string of at least 20 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const AuctionInfoSchema = Schema.Struct({
  auction_site: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The name of the auction site.' }),
  ),
  auction_item_site: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: 'The auction site URL.' }),
  ),
  auction_buyer_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'The ID of the buyer who makes the purchase in the auction. This ID might be different from the payer ID provided for the payment.',
    }),
  ),
  auction_closing_date: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the auction closes, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
}).annotate({ description: 'The auction information.' })

export type AuctionInfo = Schema.Schema.Type<typeof AuctionInfoSchema>

export const CurrencyCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({
  description:
    'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
})

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const MoneySchema = Schema.Struct({
  currency_code: CurrencyCodeSchema,
  value: Schema.String.check(
    Schema.isPattern(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({
    description:
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
  }),
}).annotate({
  description:
    'The currency and amount for a financial transaction, such as a balance or payment due.',
})

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const BalanceDetailSchema = Schema.Struct({
  currency: CurrencyCodeSchema.annotate({ description: 'Currency Code of the balances listed.' }),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional field representing if the currency is primary currency or not.',
    }),
  ),
  total_balance: MoneySchema.annotate({
    description: 'The total amount in PayPal account. It is the sum of all the other balances.',
  }),
  available_balance: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        "The amount of cash in an Account which is at the customer's disposal. This amount is captured at settlement cutoff time in the user's time zone as defined for the user.",
    }),
  ),
  withheld_balance: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        "Balance withheld in the account. The portion of funds that PayPal holds for the customer that is not currently at the customer's disposal.",
    }),
  ),
}).annotate({ description: 'The Balance information.' })

export type BalanceDetail = Schema.Schema.Type<typeof BalanceDetailSchema>

export const BalanceDetailListSchema = Schema.Array(BalanceDetailSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(200))
  .annotate({ description: 'An array of balance detail objects.' })

export type BalanceDetailList = Schema.Schema.Type<typeof BalanceDetailListSchema>

export const BalancesResponseSchema = Schema.Struct({
  balances: Schema.optionalKey(BalanceDetailListSchema),
  account_id: Schema.optionalKey(AccountIdSchema),
  as_of_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The requested date and time or the last date and time when the balances can be served, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  last_refresh_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the balances was last refreshed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
}).annotate({ description: 'The balances response information.' })

export type BalancesResponse = Schema.Schema.Type<typeof BalancesResponseSchema>

export const PercentageSchema = Schema.String.check(
  Schema.isPattern(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/),
).annotate({
  description:
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
})

export type Percentage = Schema.Schema.Type<typeof PercentageSchema>

export const ItemDetailTaxAmountSchema = Schema.Struct({
  tax_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The tax levied by a government on the purchase of goods or services.',
    }),
  ),
}).annotate({ description: 'The tax levied by a government on the purchase of goods or services.' })

export type ItemDetailTaxAmount = Schema.Schema.Type<typeof ItemDetailTaxAmountSchema>

export const ItemDetailTaxAmountListSchema = Schema.Array(ItemDetailTaxAmountSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32767))
  .annotate({
    description:
      'An array of tax amounts levied by a government on the purchase of goods or services.',
  })

export type ItemDetailTaxAmountList = Schema.Schema.Type<typeof ItemDetailTaxAmountListSchema>

export const CheckoutOptionSchema = Schema.Struct({
  checkout_option_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The checkout option name, such as `color` or `texture`.' }),
  ),
  checkout_option_value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The checkout option value. For example, the checkout option `color` might be `blue` or `red` while the checkout option `texture` might be `smooth` or `rippled`.',
    }),
  ),
}).annotate({ description: 'A checkout option as a name-and-value pair.' })

export type CheckoutOption = Schema.Schema.Type<typeof CheckoutOptionSchema>

export const CheckoutOptionListSchema = Schema.Array(CheckoutOptionSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32767))
  .annotate({ description: 'An array of checkout options. Each option has a name and value.' })

export type CheckoutOptionList = Schema.Schema.Type<typeof CheckoutOptionListSchema>

export const ItemDetailSchema = Schema.Struct({
  item_code: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: "An item code that identifies a merchant's goods or service." }),
  ),
  item_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The item name.' }),
  ),
  item_description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: 'The item description.' }),
  ),
  item_options: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'The item options. Describes option choices on the purchase of the item in some detail.',
    }),
  ),
  item_quantity: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: 'The number of purchased units of goods or a service.' }),
  ),
  item_unit_price: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The cost for each instance of goods or a service.' }),
  ),
  item_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The amount of the payment for the item.' }),
  ),
  discount_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The reduction in price associated with goods or a service.',
    }),
  ),
  adjustment_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'An increment or decrement to a purchase amount.' }),
  ),
  gift_wrap_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The amount of money charged for gift wrapping an item.' }),
  ),
  tax_percentage: Schema.optionalKey(
    PercentageSchema.annotate({
      description:
        'A rate, expressed in hundreds, that is used to calculate a levy for the purchase of goods or services.',
    }),
  ),
  tax_amounts: Schema.optionalKey(ItemDetailTaxAmountListSchema),
  basic_shipping_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The delivery cost.' }),
  ),
  extra_shipping_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The cost for expedited delivery of the goods.' }),
  ),
  handling_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'A charge for processing the purchase of goods or services.',
    }),
  ),
  insurance_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'A charge for guaranteeing the quality of a product or delivery of a product.',
    }),
  ),
  total_item_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The sum of all factors, item cost, discounts, tax, shipping, and so on, that goes into the cost of an item.',
    }),
  ),
  invoice_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The invoice number. An alphanumeric string that identifies a billing for a merchant.',
    }),
  ),
  checkout_options: Schema.optionalKey(CheckoutOptionListSchema),
}).annotate({ description: 'The item details.' })

export type ItemDetail = Schema.Schema.Type<typeof ItemDetailSchema>

export const ItemDetailListSchema = Schema.Array(ItemDetailSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32767))
  .annotate({ description: 'An array of item details.' })

export type ItemDetailList = Schema.Schema.Type<typeof ItemDetailListSchema>

export const CartInfoSchema = Schema.Struct({
  item_details: Schema.optionalKey(ItemDetailListSchema),
  tax_inclusive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Indicates whether the item amount or the shipping amount already includes tax.',
  }),
  paypal_invoice_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description: 'The ID of the invoice. Appears for only PayPal-generated invoices.',
    }),
  ),
}).annotate({ description: 'The cart information.' })

export type CartInfo = Schema.Schema.Type<typeof CartInfoSchema>

export const EmailAddressSchema = Schema.String.check(
  Schema.isPattern(/^.+@[^"\-].+$/),
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 254, {
    expected: 'a string of at most 254 characters',
  }),
).annotate({
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export type EmailAddress = Schema.Schema.Type<typeof EmailAddressSchema>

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

export const ErrorDefaultSchema = Schema.Union([
  Error400Schema,
  Error401Schema,
  Error403Schema,
  Error404Schema,
  Error409Schema,
  Error415Schema,
  Error422Schema,
  Error500Schema,
  Error503Schema,
]).annotate({ description: 'The default error response.' })

export type ErrorDefault = Schema.Schema.Type<typeof ErrorDefaultSchema>

export const IncentiveDetailSchema = Schema.Struct({
  incentive_type: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'The type of incentive, such as a special offer or coupon.' }),
  ),
  incentive_code: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The code that identifies an incentive, such as a coupon.' }),
  ),
  incentive_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The incentive amount.' }),
  ),
  incentive_program_code: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The incentive program code that identifies a merchant loyalty or incentive program.',
    }),
  ),
}).annotate({ description: 'The incentive details.' })

export type IncentiveDetail = Schema.Schema.Type<typeof IncentiveDetailSchema>

export const IncentiveDetailListSchema = Schema.Array(IncentiveDetailSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32767))
  .annotate({ description: 'An array of incentive details.' })

export type IncentiveDetailList = Schema.Schema.Type<typeof IncentiveDetailListSchema>

export const IncentiveInfoSchema = Schema.Struct({
  incentive_details: Schema.optionalKey(IncentiveDetailListSchema),
}).annotate({ description: 'The incentive details.' })

export type IncentiveInfo = Schema.Schema.Type<typeof IncentiveInfoSchema>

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

export const LinkDescriptionListSchema = Schema.Array(LinkDescriptionSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32767))
  .annotate({
    description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    readOnly: true,
  })

export type LinkDescriptionList = Schema.Schema.Type<typeof LinkDescriptionListSchema>

export const NameSchema = Schema.Struct({
  prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "The prefix, or title, to the party's name." }),
  ),
  given_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "When the party is a person, the party's given, or first, name." }),
  ),
  surname: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description:
        "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
    }),
  ),
  middle_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description:
        "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
    }),
  ),
  suffix: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "The suffix for the party's name." }),
  ),
  alternate_full_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description:
        "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
    }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: "When the party is a person, the party's full name." }),
  ),
}).annotate({ description: 'The name of the party.' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const PhoneSchema = Schema.Struct({
  country_code: Schema.String.check(
    Schema.isPattern(/^[0-9]{1,3}?$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 3, {
      expected: 'a string of at most 3 characters',
    }),
  ).annotate({
    description:
      'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
  }),
  national_number: Schema.String.check(
    Schema.isPattern(/^[0-9]{1,14}?$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 14, {
      expected: 'a string of at most 14 characters',
    }),
  ).annotate({
    description:
      'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
  }),
  extension_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{1,15}?$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({ description: 'The extension number.' }),
  ),
}).annotate({
  description:
    'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
})

export type Phone = Schema.Schema.Type<typeof PhoneSchema>

export const PayerInfoSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 13, {
        expected: 'a string of at most 13 characters',
      }),
    ).annotate({ description: 'The PayPal` customer account ID.' }),
  ),
  email_address: Schema.optionalKey(
    EmailAddressSchema.annotate({ description: 'The email address of the payer.' }),
  ),
  phone_number: Schema.optionalKey(
    PhoneSchema.annotate({ description: 'The primary phone number of the payer.' }),
  ),
  address_status: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[N|Y]$/),
      Schema.makeFilter((input) => [...input].length === 1, {
        expected: 'a string of 1 character',
      }),
    ).annotate({
      description:
        'The address status of the payer. Value is either:<ul><li><code>Y</code>. Verified.</li><li><code>N</code>. Not verified.</li></ul>',
    }),
  ),
  payer_status: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[N|Y]$/),
      Schema.makeFilter((input) => [...input].length === 1, {
        expected: 'a string of 1 character',
      }),
    ).annotate({ description: 'The status of the payer. Value is `Y` or `N`.' }),
  ),
  payer_name: Schema.optionalKey(NameSchema.annotate({ description: 'The payer name.' })),
  country_code: Schema.optionalKey(
    CountryCodeSchema.annotate({
      description:
        'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region of the payer.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
    }),
  ),
  address: Schema.optionalKey(AddressSchema.annotate({ description: 'The payer address.' })),
}).annotate({ description: 'The payer information.' })

export type PayerInfo = Schema.Schema.Type<typeof PayerInfoSchema>

export const TransactionInfoSchema = Schema.Struct({
  paypal_account_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 24, {
        expected: 'a string of at most 24 characters',
      }),
    ).annotate({ description: 'The ID of the PayPal account of the counterparty.' }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 24, {
        expected: 'a string of at most 24 characters',
      }),
    ).annotate({ description: 'The PayPal-generated transaction ID.', readOnly: true }),
  ),
  paypal_reference_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 24, {
        expected: 'a string of at most 24 characters',
      }),
    ).annotate({
      description:
        'The PayPal-generated base ID. PayPal exclusive. Cannot be altered. Defined as a related, pre-existing transaction or event.',
    }),
  ),
  paypal_reference_id_type: Schema.optionalKey(
    Schema.Literals(['ODR', 'TXN', 'SUB', 'PAP']).annotate({
      description: 'The PayPal reference ID type.',
    }),
  ),
  transaction_event_code: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 5, {
        expected: 'a string of at most 5 characters',
      }),
    ).annotate({
      description:
        'A five-digit transaction event code that classifies the transaction type based on money movement and debit or credit. For example, <code>T0001</code>. See [Transaction event codes](/docs/integration/direct/transaction-search/transaction-event-codes/).',
    }),
  ),
  transaction_initiation_date: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when work on a transaction began in the PayPal system, as expressed in the time zone of the account on this side of the payment. Specify the value in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  transaction_updated_date: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the transaction was last changed, as expressed in the time zone of the account on this side of the payment. Specify the value in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  transaction_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The all-inclusive gross transaction amount that was transferred between the sender and receiver through PayPal.',
    }),
  ),
  fee_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The PayPal fee amount. All transaction fees are included in this amount, which is the record of fee associated with the transaction.<blockquote><strong>Note:</strong> This field contains a value only when a transaction fee is applied and processed for this transaction.</blockquote>',
    }),
  ),
  discount_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The reduction in price offered for goods or services purchased.<blockquote><strong>Note:</strong> This discount is for a price reduction that is offered for other than that at a individual item level.</blockquote>',
    }),
  ),
  insurance_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'An insurance charge. Guarantees the quality or delivery of a product.',
    }),
  ),
  sales_tax_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The PayPal- or merchant-reported sales tax amount for the transaction.',
    }),
  ),
  shipping_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The PayPal- or merchant-reported shipping amount for the transaction.',
    }),
  ),
  shipping_discount_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The discount on the shipping amount.' }),
  ),
  shipping_tax_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The tax on the shipping service.' }),
  ),
  other_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The special amount that is added to the transaction.' }),
  ),
  tip_amount: Schema.optionalKey(MoneySchema.annotate({ description: 'The tip.' })),
  transaction_status: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length === 1, {
        expected: 'a string of 1 character',
      }),
    ).annotate({
      description:
        'A code that indicates the transaction status. Value is:<table><thead><tr><th>Status&nbsp;code</th><th>Description</th></tr></thead><tbody><tr><td><code>D</code></td><td>PayPal or merchant rules denied the transaction.</td></tr><tr><td><code>P</code></td><td>The transaction is pending. The transaction was created but waits for another payment process to complete, such as an ACH transaction, before the status changes to <code>S</code>.</td></tr><tr><td><code>S</code></td><td>The transaction successfully completed without a denial and after any pending statuses.</td></tr><tr><td><code>V</code></td><td>A successful transaction was fully reversed and funds were refunded to the original sender.</td></tr></tbody></table>',
    }),
  ),
  transaction_subject: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'The subject of payment. The payer passes this value to the payee. The payer controls this data through the interface through which he or she sends the data.',
    }),
  ),
  transaction_note: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'A special note that the payer passes to the payee. Might contain special customer requests, such as shipping instructions.',
    }),
  ),
  payment_tracking_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        'The payment tracking ID, which is a unique ID that partners specify to either get information about a payment or request a refund.',
    }),
  ),
  bank_reference_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description: 'The bank reference ID. The bank provides this value for an ACH transaction.',
    }),
  ),
  ending_balance: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The ending balance.<blockquote><strong>Note:</strong> If you specify one or more optional query parameters, the <code>ending_balance</code> response field is empty.</blockquote>',
    }),
  ),
  available_balance: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The available amount of transaction currency during the completion of this transaction.',
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        'The invoice ID that is sent by the merchant with the transaction.<blockquote><strong>Note:</strong> If an invoice ID was sent with the capture request, the value is reported. Otherwise, the invoice ID of the authorizing transaction is reported.</blockquote>',
    }),
  ),
  custom_field: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        'The merchant-provided custom text.<blockquote><strong>Note:</strong> Usually, this field includes the unique ID for payments made with MassPay type transaction.</blockquote>',
    }),
  ),
  protection_eligibility: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ).annotate({
      description:
        'Indicates whether the transaction is eligible for protection. Value is:<ul><li><code>01</code>. Eligible.</li><li><code>02</code>. Not eligible</li><li><code>03</code>. Partially eligible.</li></ul>',
    }),
  ),
  credit_term: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9.]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ).annotate({
      description:
        'The credit term. The time span covered by the installment payments as expressed in the term length plus the length time unit code.',
    }),
  ),
  credit_transactional_fee: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The overall amount of the credit transaction fee.' }),
  ),
  credit_promotional_fee: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The overall amount of the credit promotional fee.' }),
  ),
  annual_percentage_rate: Schema.optionalKey(
    PercentageSchema.annotate({
      description:
        'The annual percentage rate (APR). Determines the amount of interest a consumer pays to finance a purchase at a merchant.',
    }),
  ),
  payment_method_type: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9-]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        'The payment method that was used for a transaction. Value is <code>PUI</code>, <code>installment</code>, or <code>mEFT</code>.<blockquote><strong>Note:</strong> Appears only for pay upon invoice (PUI), installment, and mEFT transactions. Merchants and partners in the EMEA region can use this attribute to note transactions that attract turn-over tax.</blockquote>',
    }),
  ),
  instrument_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'A high-level classification of the type of financial instrument that was used to fund a payment. The pattern is not provided because the value is defined by an external party. E.g. PAYPAL, CREDIT_CARD, DEBIT_CARD, APPLE_PAY, BANK , VENMO ,Pay Upon Invoice, Pay Later  or <a href="https://developer.paypal.com/docs/checkout/integration-features/alternative-payment-methods/" title="Link to available APM list">Alternative Payment Methods (APM)</a>.',
    }),
  ),
  instrument_sub_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'A finer-grained classification of the financial instrument that was used to fund a payment. For example, `Visa card` or a `Mastercard` for a credit card, BANKCARD ,DISCOVER etc. The pattern is not provided because the value is defined by an external party.',
    }),
  ),
}).annotate({ description: 'The transaction information.' })

export type TransactionInfo = Schema.Schema.Type<typeof TransactionInfoSchema>

export const ShippingInfoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: "The recipient's name." }),
  ),
  method: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'The shipping method that is associated with this order.' }),
  ),
  address: Schema.optionalKey(
    AddressSchema.annotate({
      description: 'The shipping address that is associated with this order.',
    }),
  ),
  secondary_shipping_address: Schema.optionalKey(
    AddressSchema.annotate({
      description: 'The secondary shipping address that is associated with this order.',
    }),
  ),
}).annotate({ description: 'The shipping information.' })

export type ShippingInfo = Schema.Schema.Type<typeof ShippingInfoSchema>

export const StoreInfoSchema = Schema.Struct({
  store_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'The ID of a store for a merchant in the system of record.' }),
  ),
  terminal_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({ description: 'The terminal ID for the checkout stand in a merchant store.' }),
  ),
}).annotate({ description: 'The store information.' })

export type StoreInfo = Schema.Schema.Type<typeof StoreInfoSchema>

export const TransactionDetailSchema = Schema.Struct({
  transaction_info: Schema.optionalKey(
    TransactionInfoSchema.annotate({ description: 'The transaction information.' }),
  ),
  payer_info: Schema.optionalKey(
    PayerInfoSchema.annotate({ description: 'The payer information.' }),
  ),
  shipping_info: Schema.optionalKey(
    ShippingInfoSchema.annotate({ description: 'The shipping information.' }),
  ),
  cart_info: Schema.optionalKey(CartInfoSchema.annotate({ description: 'The cart information.' })),
  store_info: Schema.optionalKey(
    StoreInfoSchema.annotate({ description: 'The store information.' }),
  ),
  auction_info: Schema.optionalKey(
    AuctionInfoSchema.annotate({ description: 'The auction information.' }),
  ),
  incentive_info: Schema.optionalKey(
    IncentiveInfoSchema.annotate({ description: 'The incentive information.' }),
  ),
}).annotate({ description: 'The transaction details.' })

export type TransactionDetail = Schema.Schema.Type<typeof TransactionDetailSchema>

export const TransactionDetailListSchema = Schema.Array(TransactionDetailSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(2147483647))
  .annotate({ description: 'An array of transaction detail objects.' })

export type TransactionDetailList = Schema.Schema.Type<typeof TransactionDetailListSchema>

export const SearchResponseSchema = Schema.Struct({
  transaction_details: Schema.optionalKey(TransactionDetailListSchema),
  account_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The merchant account number.' }),
  ),
  start_date: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The start date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  end_date: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The end date and time or the last date when the data can be served, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  last_refreshed_datetime: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the data was last refreshed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: 'A zero-relative index of transactions.' }),
  ),
  total_items: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        'The total number of transactions as an integer beginning with the specified `page` in the full result and not just in this response.',
    }),
  ),
  total_pages: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        'The total number of pages, as an `integer`, when the `total_items` is divided into pages of the specified `page_size`.',
    }),
  ),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({ description: 'The search response information.' })

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const TransactionIdParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 17, {
    expected: 'a string of at least 17 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 19, {
    expected: 'a string of at most 19 characters',
  }),
)
export const TransactionTypeParamsSchema = Schema.String
export const TransactionStatusParamsSchema = Schema.String
export const TransactionAmountParamsSchema = Schema.String
export const TransactionCurrencyParamsSchema = Schema.String
export const StartDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 20, {
    expected: 'a string of at least 20 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)
export const EndDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 20, {
    expected: 'a string of at least 20 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)
export const PaymentInstrumentTypeParamsSchema = Schema.String
export const StoreIdParamsSchema = Schema.String
export const TerminalIdParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('transaction_info')),
)
export const BalanceAffectingRecordsOnlyParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('Y')),
)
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
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const PageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(2147483647))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
export const AsOfTimeParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 20, {
    expected: 'a string of at least 20 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)
export const CurrencyCodeParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      transaction_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 17, {
            expected: 'a string of at least 17 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 19, {
            expected: 'a string of at most 19 characters',
          }),
        ),
      ),
      transaction_type: Schema.optionalKey(Schema.String),
      transaction_status: Schema.optionalKey(Schema.String),
      transaction_amount: Schema.optionalKey(Schema.String),
      transaction_currency: Schema.optionalKey(Schema.String),
      start_date: Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 20, {
          expected: 'a string of at least 20 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
      end_date: Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 20, {
          expected: 'a string of at least 20 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
      payment_instrument_type: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      terminal_id: Schema.optionalKey(Schema.String),
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('transaction_info')),
      ),
      balance_affecting_records_only: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Y')),
      ),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchResponseSchema),
})

export const getV1ReportingBalancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      as_of_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          ),
          Schema.makeFilter((input) => [...input].length >= 20, {
            expected: 'a string of at least 20 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      ),
      currency_code: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 3, {
            expected: 'a string of 3 characters',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BalancesResponseSchema),
})
