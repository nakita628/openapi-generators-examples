import { t } from 'elysia'

export const AccountIdSchema = t.String({
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
  description:
    'The PayPal payer ID, which is a masked version of the PayPal account number intended for use with third parties. The account number is reversibly encrypted and a proprietary variant of Base32 is used to encode the result.',
})

export const CountryCodeSchema = t.String({
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/docs/integration/direct/rest/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export const AddressSchema = t.Object(
  {
    line1: t.String({
      description: 'The first line of the address. For example, number or street.',
    }),
    line2: t.Optional(
      t.String({
        description: 'The second line of the address. For example, suite or apartment number.',
      }),
    ),
    city: t.String({ description: 'The city name.' }),
    state: t.Optional(
      t.String({
        description:
          'The [code](/docs/api/reference/state-codes/) for a US state or the equivalent for other countries. Required for transactions if the address is in one of these countries: [Argentina](/docs/api/reference/state-codes/#argentina), [Brazil](/docs/api/reference/state-codes/#brazil), [Canada](/docs/api/reference/state-codes/#canada), [China](/docs/api/reference/state-codes/#china), [India](/docs/api/reference/state-codes/#india), [Italy](/docs/api/reference/state-codes/#italy), [Japan](/docs/api/reference/state-codes/#japan), [Mexico](/docs/api/reference/state-codes/#mexico), [Thailand](/docs/api/reference/state-codes/#thailand), or [United States](/docs/api/reference/state-codes/#usa). Maximum length is 40 single-byte characters.',
      }),
    ),
    country_code: CountryCodeSchema,
    postal_code: t.Optional(
      t.String({
        description:
          'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      }),
    ),
  },
  {
    title: 'Simple Postal Address (Coarse-Grained)',
    description:
      'A simple postal address with coarse-grained fields. Do not use for an international address. Use for backward compatibility only. Does not contain phone.',
  },
)

export const DateTimeSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export const AuctionInfoSchema = t.Object(
  {
    auction_site: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 200,
        description: 'The name of the auction site.',
      }),
    ),
    auction_item_site: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 4000,
        description: 'The auction site URL.',
      }),
    ),
    auction_buyer_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 500,
        description:
          'The ID of the buyer who makes the purchase in the auction. This ID might be different from the payer ID provided for the payment.',
      }),
    ),
    auction_closing_date: t.Optional(DateTimeSchema),
  },
  { title: 'Auction Information', description: 'The auction information.' },
)

export const CurrencyCodeSchema = t.String({
  minLength: 3,
  maxLength: 3,
  description:
    'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
})

export const MoneySchema = t.Object(
  {
    currency_code: CurrencyCodeSchema,
    value: t.String({
      pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
      maxLength: 32,
      description:
        'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
    }),
  },
  {
    title: 'Money',
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  },
)

export const BalanceDetailSchema = t.Object(
  {
    currency: CurrencyCodeSchema,
    primary: t.Optional(
      t.Boolean({
        description: 'Optional field representing if the currency is primary currency or not.',
      }),
    ),
    total_balance: MoneySchema,
    available_balance: t.Optional(MoneySchema),
    withheld_balance: t.Optional(MoneySchema),
  },
  { title: 'Balance Information', description: 'The Balance information.' },
)

export const BalanceDetailListSchema = t.Array(BalanceDetailSchema, {
  minItems: 0,
  maxItems: 200,
  description: 'An array of balance detail objects.',
})

export const BalancesResponseSchema = t.Object(
  {
    balances: t.Optional(BalanceDetailListSchema),
    account_id: t.Optional(AccountIdSchema),
    as_of_time: t.Optional(DateTimeSchema),
    last_refresh_time: t.Optional(DateTimeSchema),
  },
  { title: 'Balances Response', description: 'The balances response information.' },
)

export const PercentageSchema = t.String({
  pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
  description:
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
})

export const ItemDetailTaxAmountSchema = t.Object(
  { tax_amount: t.Optional(MoneySchema) },
  {
    title: 'Tax Amount',
    description: 'The tax levied by a government on the purchase of goods or services.',
  },
)

export const ItemDetailTaxAmountListSchema = t.Array(ItemDetailTaxAmountSchema, {
  minItems: 1,
  maxItems: 32767,
  description:
    'An array of tax amounts levied by a government on the purchase of goods or services.',
})

export const CheckoutOptionSchema = t.Object(
  {
    checkout_option_name: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 200,
        description: 'The checkout option name, such as `color` or `texture`.',
      }),
    ),
    checkout_option_value: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 200,
        description:
          'The checkout option value. For example, the checkout option `color` might be `blue` or `red` while the checkout option `texture` might be `smooth` or `rippled`.',
      }),
    ),
  },
  { title: 'Checkout Option', description: 'A checkout option as a name-and-value pair.' },
)

export const CheckoutOptionListSchema = t.Array(CheckoutOptionSchema, {
  minItems: 1,
  maxItems: 32767,
  description: 'An array of checkout options. Each option has a name and value.',
})

export const ItemDetailSchema = t.Object(
  {
    item_code: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 1000,
        description: "An item code that identifies a merchant's goods or service.",
      }),
    ),
    item_name: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 200,
        description: 'The item name.',
      }),
    ),
    item_description: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 2000,
        description: 'The item description.',
      }),
    ),
    item_options: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 4000,
        description:
          'The item options. Describes option choices on the purchase of the item in some detail.',
      }),
    ),
    item_quantity: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 4000,
        description: 'The number of purchased units of goods or a service.',
      }),
    ),
    item_unit_price: t.Optional(MoneySchema),
    item_amount: t.Optional(MoneySchema),
    discount_amount: t.Optional(MoneySchema),
    adjustment_amount: t.Optional(MoneySchema),
    gift_wrap_amount: t.Optional(MoneySchema),
    tax_percentage: t.Optional(PercentageSchema),
    tax_amounts: t.Optional(ItemDetailTaxAmountListSchema),
    basic_shipping_amount: t.Optional(MoneySchema),
    extra_shipping_amount: t.Optional(MoneySchema),
    handling_amount: t.Optional(MoneySchema),
    insurance_amount: t.Optional(MoneySchema),
    total_item_amount: t.Optional(MoneySchema),
    invoice_number: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 200,
        description:
          'The invoice number. An alphanumeric string that identifies a billing for a merchant.',
      }),
    ),
    checkout_options: t.Optional(CheckoutOptionListSchema),
  },
  { title: 'Item Details', description: 'The item details.' },
)

export const ItemDetailListSchema = t.Array(ItemDetailSchema, {
  minItems: 1,
  maxItems: 32767,
  description: 'An array of item details.',
})

export const CartInfoSchema = t.Object(
  {
    item_details: t.Optional(ItemDetailListSchema),
    tax_inclusive: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the item amount or the shipping amount already includes tax.',
        default: false,
      }),
    ),
    paypal_invoice_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 127,
        description: 'The ID of the invoice. Appears for only PayPal-generated invoices.',
      }),
    ),
  },
  { title: 'Cart Information', description: 'The cart information.' },
)

export const EmailAddressSchema = t.String({
  pattern: '^.+@[^"\\-].+$',
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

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

export const IncentiveDetailSchema = t.Object(
  {
    incentive_type: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 500,
        description: 'The type of incentive, such as a special offer or coupon.',
      }),
    ),
    incentive_code: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 200,
        description: 'The code that identifies an incentive, such as a coupon.',
      }),
    ),
    incentive_amount: t.Optional(MoneySchema),
    incentive_program_code: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 100,
        description:
          'The incentive program code that identifies a merchant loyalty or incentive program.',
      }),
    ),
  },
  { title: 'Incentive Details', description: 'The incentive details.' },
)

export const IncentiveDetailListSchema = t.Array(IncentiveDetailSchema, {
  minItems: 1,
  maxItems: 32767,
  description: 'An array of incentive details.',
})

export const IncentiveInfoSchema = t.Object(
  { incentive_details: t.Optional(IncentiveDetailListSchema) },
  { title: 'Incentive Information', description: 'The incentive details.' },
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

export const LinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  minItems: 1,
  maxItems: 32767,
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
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
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export const PayerInfoSchema = t.Object(
  {
    account_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 13,
        description: 'The PayPal` customer account ID.',
      }),
    ),
    email_address: t.Optional(EmailAddressSchema),
    phone_number: t.Optional(PhoneSchema),
    address_status: t.Optional(
      t.String({
        pattern: '^[N|Y]$',
        minLength: 1,
        maxLength: 1,
        description:
          'The address status of the payer. Value is either:<ul><li><code>Y</code>. Verified.</li><li><code>N</code>. Not verified.</li></ul>',
      }),
    ),
    payer_status: t.Optional(
      t.String({
        pattern: '^[N|Y]$',
        minLength: 1,
        maxLength: 1,
        description: 'The status of the payer. Value is `Y` or `N`.',
      }),
    ),
    payer_name: t.Optional(NameSchema),
    country_code: t.Optional(CountryCodeSchema),
    address: t.Optional(AddressSchema),
  },
  { title: 'Payer Information', description: 'The payer information.' },
)

export const TransactionInfoSchema = t.Object(
  {
    paypal_account_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 24,
        description: 'The ID of the PayPal account of the counterparty.',
      }),
    ),
    transaction_id: t.ReadonlyOptional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 24,
        description: 'The PayPal-generated transaction ID.',
        readOnly: true,
      }),
    ),
    paypal_reference_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 24,
        description:
          'The PayPal-generated base ID. PayPal exclusive. Cannot be altered. Defined as a related, pre-existing transaction or event.',
      }),
    ),
    paypal_reference_id_type: t.Optional(
      t.UnionEnum(['ODR', 'TXN', 'SUB', 'PAP'], {
        description: 'The PayPal reference ID type.',
        default: undefined,
      }),
    ),
    transaction_event_code: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 5,
        description:
          'A five-digit transaction event code that classifies the transaction type based on money movement and debit or credit. For example, <code>T0001</code>. See [Transaction event codes](/docs/integration/direct/transaction-search/transaction-event-codes/).',
      }),
    ),
    transaction_initiation_date: t.Optional(DateTimeSchema),
    transaction_updated_date: t.Optional(DateTimeSchema),
    transaction_amount: t.Optional(MoneySchema),
    fee_amount: t.Optional(MoneySchema),
    discount_amount: t.Optional(MoneySchema),
    insurance_amount: t.Optional(MoneySchema),
    sales_tax_amount: t.Optional(MoneySchema),
    shipping_amount: t.Optional(MoneySchema),
    shipping_discount_amount: t.Optional(MoneySchema),
    shipping_tax_amount: t.Optional(MoneySchema),
    other_amount: t.Optional(MoneySchema),
    tip_amount: t.Optional(MoneySchema),
    transaction_status: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 1,
        description:
          'A code that indicates the transaction status. Value is:<table><thead><tr><th>Status&nbsp;code</th><th>Description</th></tr></thead><tbody><tr><td><code>D</code></td><td>PayPal or merchant rules denied the transaction.</td></tr><tr><td><code>P</code></td><td>The transaction is pending. The transaction was created but waits for another payment process to complete, such as an ACH transaction, before the status changes to <code>S</code>.</td></tr><tr><td><code>S</code></td><td>The transaction successfully completed without a denial and after any pending statuses.</td></tr><tr><td><code>V</code></td><td>A successful transaction was fully reversed and funds were refunded to the original sender.</td></tr></tbody></table>',
      }),
    ),
    transaction_subject: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 256,
        description:
          'The subject of payment. The payer passes this value to the payee. The payer controls this data through the interface through which he or she sends the data.',
      }),
    ),
    transaction_note: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 4000,
        description:
          'A special note that the payer passes to the payee. Might contain special customer requests, such as shipping instructions.',
      }),
    ),
    payment_tracking_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The payment tracking ID, which is a unique ID that partners specify to either get information about a payment or request a refund.',
      }),
    ),
    bank_reference_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 127,
        description: 'The bank reference ID. The bank provides this value for an ACH transaction.',
      }),
    ),
    ending_balance: t.Optional(MoneySchema),
    available_balance: t.Optional(MoneySchema),
    invoice_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The invoice ID that is sent by the merchant with the transaction.<blockquote><strong>Note:</strong> If an invoice ID was sent with the capture request, the value is reported. Otherwise, the invoice ID of the authorizing transaction is reported.</blockquote>',
      }),
    ),
    custom_field: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The merchant-provided custom text.<blockquote><strong>Note:</strong> Usually, this field includes the unique ID for payments made with MassPay type transaction.</blockquote>',
      }),
    ),
    protection_eligibility: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 2,
        description:
          'Indicates whether the transaction is eligible for protection. Value is:<ul><li><code>01</code>. Eligible.</li><li><code>02</code>. Not eligible</li><li><code>03</code>. Partially eligible.</li></ul>',
      }),
    ),
    credit_term: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9.]*$',
        minLength: 1,
        maxLength: 25,
        description:
          'The credit term. The time span covered by the installment payments as expressed in the term length plus the length time unit code.',
      }),
    ),
    credit_transactional_fee: t.Optional(MoneySchema),
    credit_promotional_fee: t.Optional(MoneySchema),
    annual_percentage_rate: t.Optional(PercentageSchema),
    payment_method_type: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]*$',
        minLength: 1,
        maxLength: 20,
        description:
          'The payment method that was used for a transaction. Value is <code>PUI</code>, <code>installment</code>, or <code>mEFT</code>.<blockquote><strong>Note:</strong> Appears only for pay upon invoice (PUI), installment, and mEFT transactions. Merchants and partners in the EMEA region can use this attribute to note transactions that attract turn-over tax.</blockquote>',
      }),
    ),
    instrument_type: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description:
          'A high-level classification of the type of financial instrument that was used to fund a payment. The pattern is not provided because the value is defined by an external party. E.g. PAYPAL, CREDIT_CARD, DEBIT_CARD, APPLE_PAY, BANK , VENMO ,Pay Upon Invoice, Pay Later  or <a href="https://developer.paypal.com/docs/checkout/integration-features/alternative-payment-methods/" title="Link to available APM list">Alternative Payment Methods (APM)</a>.',
      }),
    ),
    instrument_sub_type: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description:
          'A finer-grained classification of the financial instrument that was used to fund a payment. For example, `Visa card` or a `Mastercard` for a credit card, BANKCARD ,DISCOVER etc. The pattern is not provided because the value is defined by an external party.',
      }),
    ),
  },
  { title: 'Transaction Information', description: 'The transaction information.' },
)

export const ShippingInfoSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 500,
        description: "The recipient's name.",
      }),
    ),
    method: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_\'\\-., ":;\\!?]*$',
        minLength: 1,
        maxLength: 500,
        description: 'The shipping method that is associated with this order.',
      }),
    ),
    address: t.Optional(AddressSchema),
    secondary_shipping_address: t.Optional(AddressSchema),
  },
  { title: 'Shipping Information', description: 'The shipping information.' },
)

export const StoreInfoSchema = t.Object(
  {
    store_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 100,
        description: 'The ID of a store for a merchant in the system of record.',
      }),
    ),
    terminal_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 60,
        description: 'The terminal ID for the checkout stand in a merchant store.',
      }),
    ),
  },
  { title: 'Store Information', description: 'The store information.' },
)

export const TransactionDetailSchema = t.Object(
  {
    transaction_info: t.Optional(TransactionInfoSchema),
    payer_info: t.Optional(PayerInfoSchema),
    shipping_info: t.Optional(ShippingInfoSchema),
    cart_info: t.Optional(CartInfoSchema),
    store_info: t.Optional(StoreInfoSchema),
    auction_info: t.Optional(AuctionInfoSchema),
    incentive_info: t.Optional(IncentiveInfoSchema),
  },
  { title: 'Transaction Details', description: 'The transaction details.' },
)

export const TransactionDetailListSchema = t.Array(TransactionDetailSchema, {
  minItems: 1,
  maxItems: 2147483647,
  description: 'An array of transaction detail objects.',
})

export const SearchResponseSchema = t.Object(
  {
    transaction_details: t.Optional(TransactionDetailListSchema),
    account_number: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 255,
        description: 'The merchant account number.',
      }),
    ),
    start_date: t.Optional(DateTimeSchema),
    end_date: t.Optional(DateTimeSchema),
    last_refreshed_datetime: t.Optional(DateTimeSchema),
    page: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'A zero-relative index of transactions.',
      }),
    ),
    total_items: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The total number of transactions as an integer beginning with the specified `page` in the full result and not just in this response.',
      }),
    ),
    total_pages: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The total number of pages, as an `integer`, when the `total_items` is divided into pages of the specified `page_size`.',
      }),
    ),
    links: t.Optional(LinkDescriptionListSchema),
  },
  { title: 'Search Response', description: 'The search response information.' },
)
