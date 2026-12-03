import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[2-9A-HJ-NP-Z]{13}$/), v.codePoints(13)),
    v.description(
      'The PayPal payer ID, which is a masked version of the PayPal account number intended for use with third parties. The account number is reversibly encrypted and a proprietary variant of Base32 is used to encode the result.',
    ),
  ),
  v.metadata({ ref: 'account_id' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^([A-Z]{2}|C2)$/), v.codePoints(2)),
    v.description(
      'The [two-character ISO 3166-1 code](/docs/integration/direct/rest/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'country_code' }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const AddressSchema = v.pipe(
  v.pipe(
    v.object({
      line1: v.pipe(
        v.string(),
        v.description('The first line of the address. For example, number or street.'),
      ),
      line2: v.optional(
        v.pipe(
          v.string(),
          v.description('The second line of the address. For example, suite or apartment number.'),
        ),
      ),
      city: v.pipe(v.string(), v.description('The city name.')),
      state: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The [code](/docs/api/reference/state-codes/) for a US state or the equivalent for other countries. Required for transactions if the address is in one of these countries: [Argentina](/docs/api/reference/state-codes/#argentina), [Brazil](/docs/api/reference/state-codes/#brazil), [Canada](/docs/api/reference/state-codes/#canada), [China](/docs/api/reference/state-codes/#china), [India](/docs/api/reference/state-codes/#india), [Italy](/docs/api/reference/state-codes/#italy), [Japan](/docs/api/reference/state-codes/#japan), [Mexico](/docs/api/reference/state-codes/#mexico), [Thailand](/docs/api/reference/state-codes/#thailand), or [United States](/docs/api/reference/state-codes/#usa). Maximum length is 40 single-byte characters.',
          ),
        ),
      ),
      country_code: CountryCodeSchema,
      postal_code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
          ),
        ),
      ),
    }),
    v.description(
      'A simple postal address with coarse-grained fields. Do not use for an international address. Use for backward compatibility only. Does not contain phone.',
    ),
  ),
  v.metadata({ ref: 'address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      ),
      v.minCodePoints(20),
      v.maxCodePoints(64),
    ),
    v.description(
      'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'date_time' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const AuctionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        auction_site: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(200),
          ),
          v.description('The name of the auction site.'),
        ),
        auction_item_site: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(4000),
          ),
          v.description('The auction site URL.'),
        ),
        auction_buyer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(500),
          ),
          v.description(
            'The ID of the buyer who makes the purchase in the auction. This ID might be different from the payer ID provided for the payment.',
          ),
        ),
        auction_closing_date: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the auction closes, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
      }),
    ),
    v.description('The auction information.'),
  ),
  v.metadata({ ref: 'auction_info' }),
)

export type AuctionInfo = v.InferOutput<typeof AuctionInfoSchema>

export const CurrencyCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
    v.description(
      'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
    ),
  ),
  v.metadata({ ref: 'currency_code' }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const MoneySchema = v.pipe(
  v.pipe(
    v.object({
      currency_code: CurrencyCodeSchema,
      value: v.pipe(
        v.pipe(v.string(), v.regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/), v.maxCodePoints(32)),
        v.description(
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
        ),
      ),
    }),
    v.description(
      'The currency and amount for a financial transaction, such as a balance or payment due.',
    ),
  ),
  v.metadata({ ref: 'money' }),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const BalanceDetailSchema = v.pipe(
  v.pipe(
    v.object({
      currency: v.pipe(CurrencyCodeSchema, v.description('Currency Code of the balances listed.')),
      primary: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Optional field representing if the currency is primary currency or not.'),
        ),
      ),
      total_balance: v.pipe(
        MoneySchema,
        v.description(
          'The total amount in PayPal account. It is the sum of all the other balances.',
        ),
      ),
      available_balance: v.optional(
        v.pipe(
          MoneySchema,
          v.description(
            "The amount of cash in an Account which is at the customer's disposal. This amount is captured at settlement cutoff time in the user's time zone as defined for the user.",
          ),
        ),
      ),
      withheld_balance: v.optional(
        v.pipe(
          MoneySchema,
          v.description(
            "Balance withheld in the account. The portion of funds that PayPal holds for the customer that is not currently at the customer's disposal.",
          ),
        ),
      ),
    }),
    v.description('The Balance information.'),
  ),
  v.metadata({ ref: 'balance_detail' }),
)

export type BalanceDetail = v.InferOutput<typeof BalanceDetailSchema>

export const BalanceDetailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(BalanceDetailSchema), v.minLength(0), v.maxLength(200)),
    v.description('An array of balance detail objects.'),
  ),
  v.metadata({ ref: 'balance_detail_list' }),
)

export type BalanceDetailList = v.InferOutput<typeof BalanceDetailListSchema>

export const BalancesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        balances: BalanceDetailListSchema,
        account_id: AccountIdSchema,
        as_of_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The requested date and time or the last date and time when the balances can be served, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        last_refresh_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the balances was last refreshed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
      }),
    ),
    v.description('The balances response information.'),
  ),
  v.metadata({ ref: 'balances_response' }),
)

export type BalancesResponse = v.InferOutput<typeof BalancesResponseSchema>

export const PercentageSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)),
    v.description(
      'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
    ),
  ),
  v.metadata({ ref: 'percentage' }),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const ItemDetailTaxAmountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tax_amount: v.pipe(
          MoneySchema,
          v.description('The tax levied by a government on the purchase of goods or services.'),
        ),
      }),
    ),
    v.description('The tax levied by a government on the purchase of goods or services.'),
  ),
  v.metadata({ ref: 'item_detail_tax_amount' }),
)

export type ItemDetailTaxAmount = v.InferOutput<typeof ItemDetailTaxAmountSchema>

export const ItemDetailTaxAmountListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ItemDetailTaxAmountSchema), v.minLength(1), v.maxLength(32767)),
    v.description(
      'An array of tax amounts levied by a government on the purchase of goods or services.',
    ),
  ),
  v.metadata({ ref: 'item_detail_tax_amount_list' }),
)

export type ItemDetailTaxAmountList = v.InferOutput<typeof ItemDetailTaxAmountListSchema>

export const CheckoutOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        checkout_option_name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(200),
          ),
          v.description('The checkout option name, such as `color` or `texture`.'),
        ),
        checkout_option_value: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(200),
          ),
          v.description(
            'The checkout option value. For example, the checkout option `color` might be `blue` or `red` while the checkout option `texture` might be `smooth` or `rippled`.',
          ),
        ),
      }),
    ),
    v.description('A checkout option as a name-and-value pair.'),
  ),
  v.metadata({ ref: 'checkout_option' }),
)

export type CheckoutOption = v.InferOutput<typeof CheckoutOptionSchema>

export const CheckoutOptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(CheckoutOptionSchema), v.minLength(1), v.maxLength(32767)),
    v.description('An array of checkout options. Each option has a name and value.'),
  ),
  v.metadata({ ref: 'checkout_option_list' }),
)

export type CheckoutOptionList = v.InferOutput<typeof CheckoutOptionListSchema>

export const ItemDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        item_code: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
          v.description("An item code that identifies a merchant's goods or service."),
        ),
        item_name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(200),
          ),
          v.description('The item name.'),
        ),
        item_description: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(2000),
          ),
          v.description('The item description.'),
        ),
        item_options: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(4000),
          ),
          v.description(
            'The item options. Describes option choices on the purchase of the item in some detail.',
          ),
        ),
        item_quantity: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(4000),
          ),
          v.description('The number of purchased units of goods or a service.'),
        ),
        item_unit_price: v.pipe(
          MoneySchema,
          v.description('The cost for each instance of goods or a service.'),
        ),
        item_amount: v.pipe(MoneySchema, v.description('The amount of the payment for the item.')),
        discount_amount: v.pipe(
          MoneySchema,
          v.description('The reduction in price associated with goods or a service.'),
        ),
        adjustment_amount: v.pipe(
          MoneySchema,
          v.description('An increment or decrement to a purchase amount.'),
        ),
        gift_wrap_amount: v.pipe(
          MoneySchema,
          v.description('The amount of money charged for gift wrapping an item.'),
        ),
        tax_percentage: v.pipe(
          PercentageSchema,
          v.description(
            'A rate, expressed in hundreds, that is used to calculate a levy for the purchase of goods or services.',
          ),
        ),
        tax_amounts: ItemDetailTaxAmountListSchema,
        basic_shipping_amount: v.pipe(MoneySchema, v.description('The delivery cost.')),
        extra_shipping_amount: v.pipe(
          MoneySchema,
          v.description('The cost for expedited delivery of the goods.'),
        ),
        handling_amount: v.pipe(
          MoneySchema,
          v.description('A charge for processing the purchase of goods or services.'),
        ),
        insurance_amount: v.pipe(
          MoneySchema,
          v.description(
            'A charge for guaranteeing the quality of a product or delivery of a product.',
          ),
        ),
        total_item_amount: v.pipe(
          MoneySchema,
          v.description(
            'The sum of all factors, item cost, discounts, tax, shipping, and so on, that goes into the cost of an item.',
          ),
        ),
        invoice_number: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(200),
          ),
          v.description(
            'The invoice number. An alphanumeric string that identifies a billing for a merchant.',
          ),
        ),
        checkout_options: CheckoutOptionListSchema,
      }),
    ),
    v.description('The item details.'),
  ),
  v.metadata({ ref: 'item_detail' }),
)

export type ItemDetail = v.InferOutput<typeof ItemDetailSchema>

export const ItemDetailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ItemDetailSchema), v.minLength(1), v.maxLength(32767)),
    v.description('An array of item details.'),
  ),
  v.metadata({ ref: 'item_detail_list' }),
)

export type ItemDetailList = v.InferOutput<typeof ItemDetailListSchema>

export const CartInfoSchema = v.pipe(
  v.pipe(
    v.object({
      item_details: v.optional(ItemDetailListSchema),
      tax_inclusive: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Indicates whether the item amount or the shipping amount already includes tax.',
        ),
      ),
      paypal_invoice_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(127),
          ),
          v.description('The ID of the invoice. Appears for only PayPal-generated invoices.'),
        ),
      ),
    }),
    v.description('The cart information.'),
  ),
  v.metadata({ ref: 'cart_info' }),
)

export type CartInfo = v.InferOutput<typeof CartInfoSchema>

export const EmailAddressSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^.+@[^"\-].+$/), v.minCodePoints(3), v.maxCodePoints(254)),
    v.description(
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'email_address' }),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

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

export const IncentiveDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        incentive_type: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(500),
          ),
          v.description('The type of incentive, such as a special offer or coupon.'),
        ),
        incentive_code: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(200),
          ),
          v.description('The code that identifies an incentive, such as a coupon.'),
        ),
        incentive_amount: v.pipe(MoneySchema, v.description('The incentive amount.')),
        incentive_program_code: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(100),
          ),
          v.description(
            'The incentive program code that identifies a merchant loyalty or incentive program.',
          ),
        ),
      }),
    ),
    v.description('The incentive details.'),
  ),
  v.metadata({ ref: 'incentive_detail' }),
)

export type IncentiveDetail = v.InferOutput<typeof IncentiveDetailSchema>

export const IncentiveDetailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(IncentiveDetailSchema), v.minLength(1), v.maxLength(32767)),
    v.description('An array of incentive details.'),
  ),
  v.metadata({ ref: 'incentive_detail_list' }),
)

export type IncentiveDetailList = v.InferOutput<typeof IncentiveDetailListSchema>

export const IncentiveInfoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ incentive_details: IncentiveDetailListSchema })),
    v.description('The incentive details.'),
  ),
  v.metadata({ ref: 'incentive_info' }),
)

export type IncentiveInfo = v.InferOutput<typeof IncentiveInfoSchema>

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

export const LinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(1), v.maxLength(32767)),
    v.description(
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'link_description_list' }),
)

export type LinkDescriptionList = v.InferOutput<typeof LinkDescriptionListSchema>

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
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    ),
  ),
  v.metadata({ ref: 'phone' }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const PayerInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        account_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(13)),
          v.description('The PayPal` customer account ID.'),
        ),
        email_address: v.pipe(EmailAddressSchema, v.description('The email address of the payer.')),
        phone_number: v.pipe(PhoneSchema, v.description('The primary phone number of the payer.')),
        address_status: v.pipe(
          v.pipe(v.string(), v.regex(/^[N|Y]$/), v.codePoints(1)),
          v.description(
            'The address status of the payer. Value is either:<ul><li><code>Y</code>. Verified.</li><li><code>N</code>. Not verified.</li></ul>',
          ),
        ),
        payer_status: v.pipe(
          v.pipe(v.string(), v.regex(/^[N|Y]$/), v.codePoints(1)),
          v.description('The status of the payer. Value is `Y` or `N`.'),
        ),
        payer_name: v.pipe(NameSchema, v.description('The payer name.')),
        country_code: v.pipe(
          CountryCodeSchema,
          v.description(
            'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region of the payer.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
          ),
        ),
        address: v.pipe(AddressSchema, v.description('The payer address.')),
      }),
    ),
    v.description('The payer information.'),
  ),
  v.metadata({ ref: 'payer_info' }),
)

export type PayerInfo = v.InferOutput<typeof PayerInfoSchema>

export const TransactionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        paypal_account_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(24)),
          v.description('The ID of the PayPal account of the counterparty.'),
        ),
        transaction_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(24)),
          v.description('The PayPal-generated transaction ID.'),
          v.metadata({ readOnly: true }),
        ),
        paypal_reference_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(24)),
          v.description(
            'The PayPal-generated base ID. PayPal exclusive. Cannot be altered. Defined as a related, pre-existing transaction or event.',
          ),
        ),
        paypal_reference_id_type: v.pipe(
          v.picklist(['ODR', 'TXN', 'SUB', 'PAP']),
          v.description('The PayPal reference ID type.'),
        ),
        transaction_event_code: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(5)),
          v.description(
            'A five-digit transaction event code that classifies the transaction type based on money movement and debit or credit. For example, <code>T0001</code>. See [Transaction event codes](/docs/integration/direct/transaction-search/transaction-event-codes/).',
          ),
        ),
        transaction_initiation_date: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when work on a transaction began in the PayPal system, as expressed in the time zone of the account on this side of the payment. Specify the value in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        transaction_updated_date: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the transaction was last changed, as expressed in the time zone of the account on this side of the payment. Specify the value in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        transaction_amount: v.pipe(
          MoneySchema,
          v.description(
            'The all-inclusive gross transaction amount that was transferred between the sender and receiver through PayPal.',
          ),
        ),
        fee_amount: v.pipe(
          MoneySchema,
          v.description(
            'The PayPal fee amount. All transaction fees are included in this amount, which is the record of fee associated with the transaction.<blockquote><strong>Note:</strong> This field contains a value only when a transaction fee is applied and processed for this transaction.</blockquote>',
          ),
        ),
        discount_amount: v.pipe(
          MoneySchema,
          v.description(
            'The reduction in price offered for goods or services purchased.<blockquote><strong>Note:</strong> This discount is for a price reduction that is offered for other than that at a individual item level.</blockquote>',
          ),
        ),
        insurance_amount: v.pipe(
          MoneySchema,
          v.description('An insurance charge. Guarantees the quality or delivery of a product.'),
        ),
        sales_tax_amount: v.pipe(
          MoneySchema,
          v.description('The PayPal- or merchant-reported sales tax amount for the transaction.'),
        ),
        shipping_amount: v.pipe(
          MoneySchema,
          v.description('The PayPal- or merchant-reported shipping amount for the transaction.'),
        ),
        shipping_discount_amount: v.pipe(
          MoneySchema,
          v.description('The discount on the shipping amount.'),
        ),
        shipping_tax_amount: v.pipe(MoneySchema, v.description('The tax on the shipping service.')),
        other_amount: v.pipe(
          MoneySchema,
          v.description('The special amount that is added to the transaction.'),
        ),
        tip_amount: v.pipe(MoneySchema, v.description('The tip.')),
        transaction_status: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.codePoints(1)),
          v.description(
            'A code that indicates the transaction status. Value is:<table><thead><tr><th>Status&nbsp;code</th><th>Description</th></tr></thead><tbody><tr><td><code>D</code></td><td>PayPal or merchant rules denied the transaction.</td></tr><tr><td><code>P</code></td><td>The transaction is pending. The transaction was created but waits for another payment process to complete, such as an ACH transaction, before the status changes to <code>S</code>.</td></tr><tr><td><code>S</code></td><td>The transaction successfully completed without a denial and after any pending statuses.</td></tr><tr><td><code>V</code></td><td>A successful transaction was fully reversed and funds were refunded to the original sender.</td></tr></tbody></table>',
          ),
        ),
        transaction_subject: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description(
            'The subject of payment. The payer passes this value to the payee. The payer controls this data through the interface through which he or she sends the data.',
          ),
        ),
        transaction_note: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(4000),
          ),
          v.description(
            'A special note that the payer passes to the payee. Might contain special customer requests, such as shipping instructions.',
          ),
        ),
        payment_tracking_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'The payment tracking ID, which is a unique ID that partners specify to either get information about a payment or request a refund.',
          ),
        ),
        bank_reference_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'The bank reference ID. The bank provides this value for an ACH transaction.',
          ),
        ),
        ending_balance: v.pipe(
          MoneySchema,
          v.description(
            'The ending balance.<blockquote><strong>Note:</strong> If you specify one or more optional query parameters, the <code>ending_balance</code> response field is empty.</blockquote>',
          ),
        ),
        available_balance: v.pipe(
          MoneySchema,
          v.description(
            'The available amount of transaction currency during the completion of this transaction.',
          ),
        ),
        invoice_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(127),
          ),
          v.description(
            'The invoice ID that is sent by the merchant with the transaction.<blockquote><strong>Note:</strong> If an invoice ID was sent with the capture request, the value is reported. Otherwise, the invoice ID of the authorizing transaction is reported.</blockquote>',
          ),
        ),
        custom_field: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(127),
          ),
          v.description(
            'The merchant-provided custom text.<blockquote><strong>Note:</strong> Usually, this field includes the unique ID for payments made with MassPay type transaction.</blockquote>',
          ),
        ),
        protection_eligibility: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(2)),
          v.description(
            'Indicates whether the transaction is eligible for protection. Value is:<ul><li><code>01</code>. Eligible.</li><li><code>02</code>. Not eligible</li><li><code>03</code>. Partially eligible.</li></ul>',
          ),
        ),
        credit_term: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9.]*$/), v.minCodePoints(1), v.maxCodePoints(25)),
          v.description(
            'The credit term. The time span covered by the installment payments as expressed in the term length plus the length time unit code.',
          ),
        ),
        credit_transactional_fee: v.pipe(
          MoneySchema,
          v.description('The overall amount of the credit transaction fee.'),
        ),
        credit_promotional_fee: v.pipe(
          MoneySchema,
          v.description('The overall amount of the credit promotional fee.'),
        ),
        annual_percentage_rate: v.pipe(
          PercentageSchema,
          v.description(
            'The annual percentage rate (APR). Determines the amount of interest a consumer pays to finance a purchase at a merchant.',
          ),
        ),
        payment_method_type: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]*$/), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description(
            'The payment method that was used for a transaction. Value is <code>PUI</code>, <code>installment</code>, or <code>mEFT</code>.<blockquote><strong>Note:</strong> Appears only for pay upon invoice (PUI), installment, and mEFT transactions. Merchants and partners in the EMEA region can use this attribute to note transactions that attract turn-over tax.</blockquote>',
          ),
        ),
        instrument_type: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'A high-level classification of the type of financial instrument that was used to fund a payment. The pattern is not provided because the value is defined by an external party. E.g. PAYPAL, CREDIT_CARD, DEBIT_CARD, APPLE_PAY, BANK , VENMO ,Pay Upon Invoice, Pay Later  or <a href="https://developer.paypal.com/docs/checkout/integration-features/alternative-payment-methods/" title="Link to available APM list">Alternative Payment Methods (APM)</a>.',
          ),
        ),
        instrument_sub_type: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'A finer-grained classification of the financial instrument that was used to fund a payment. For example, `Visa card` or a `Mastercard` for a credit card, BANKCARD ,DISCOVER etc. The pattern is not provided because the value is defined by an external party.',
          ),
        ),
      }),
    ),
    v.description('The transaction information.'),
  ),
  v.metadata({ ref: 'transaction_info' }),
)

export type TransactionInfo = v.InferOutput<typeof TransactionInfoSchema>

export const ShippingInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(500),
          ),
          v.description("The recipient's name."),
        ),
        method: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(500),
          ),
          v.description('The shipping method that is associated with this order.'),
        ),
        address: v.pipe(
          AddressSchema,
          v.description('The shipping address that is associated with this order.'),
        ),
        secondary_shipping_address: v.pipe(
          AddressSchema,
          v.description('The secondary shipping address that is associated with this order.'),
        ),
      }),
    ),
    v.description('The shipping information.'),
  ),
  v.metadata({ ref: 'shipping_info' }),
)

export type ShippingInfo = v.InferOutput<typeof ShippingInfoSchema>

export const StoreInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        store_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The ID of a store for a merchant in the system of record.'),
        ),
        terminal_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(60)),
          v.description('The terminal ID for the checkout stand in a merchant store.'),
        ),
      }),
    ),
    v.description('The store information.'),
  ),
  v.metadata({ ref: 'store_info' }),
)

export type StoreInfo = v.InferOutput<typeof StoreInfoSchema>

export const TransactionDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transaction_info: v.pipe(
          TransactionInfoSchema,
          v.description('The transaction information.'),
        ),
        payer_info: v.pipe(PayerInfoSchema, v.description('The payer information.')),
        shipping_info: v.pipe(ShippingInfoSchema, v.description('The shipping information.')),
        cart_info: v.pipe(CartInfoSchema, v.description('The cart information.')),
        store_info: v.pipe(StoreInfoSchema, v.description('The store information.')),
        auction_info: v.pipe(AuctionInfoSchema, v.description('The auction information.')),
        incentive_info: v.pipe(IncentiveInfoSchema, v.description('The incentive information.')),
      }),
    ),
    v.description('The transaction details.'),
  ),
  v.metadata({ ref: 'transaction_detail' }),
)

export type TransactionDetail = v.InferOutput<typeof TransactionDetailSchema>

export const TransactionDetailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(TransactionDetailSchema), v.minLength(1), v.maxLength(2147483647)),
    v.description('An array of transaction detail objects.'),
  ),
  v.metadata({ ref: 'transaction_detail_list' }),
)

export type TransactionDetailList = v.InferOutput<typeof TransactionDetailListSchema>

export const SearchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transaction_details: TransactionDetailListSchema,
        account_number: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The merchant account number.'),
        ),
        start_date: v.pipe(
          DateTimeSchema,
          v.description(
            'The start date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        end_date: v.pipe(
          DateTimeSchema,
          v.description(
            'The end date and time or the last date when the data can be served, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        last_refreshed_datetime: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the data was last refreshed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('A zero-relative index of transactions.'),
        ),
        total_items: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            'The total number of transactions as an integer beginning with the specified `page` in the full result and not just in this response.',
          ),
        ),
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            'The total number of pages, as an `integer`, when the `total_items` is divided into pages of the specified `page_size`.',
          ),
        ),
        links: LinkDescriptionListSchema,
      }),
    ),
    v.description('The search response information.'),
  ),
  v.metadata({ ref: 'search_response' }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const TransactionIdParamsSchema = resolver(
  v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(19)),
)
export const TransactionTypeParamsSchema = resolver(v.string())
export const TransactionStatusParamsSchema = resolver(v.string())
export const TransactionAmountParamsSchema = resolver(v.string())
export const TransactionCurrencyParamsSchema = resolver(v.string())
export const StartDateParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(64),
  ),
)
export const EndDateParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(64),
  ),
)
export const PaymentInstrumentTypeParamsSchema = resolver(v.string())
export const StoreIdParamsSchema = resolver(v.string())
export const TerminalIdParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.optional(v.string(), 'transaction_info'))
export const BalanceAffectingRecordsOnlyParamsSchema = resolver(v.optional(v.string(), 'Y'))
export const PageSizeParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
      '100',
    ),
    v.metadata({ default: 100 }),
  ),
)
export const PageParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      '1',
    ),
    v.metadata({ default: 1 }),
  ),
)
export const AsOfTimeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(64),
  ),
)
export const CurrencyCodeParamsSchema = resolver(v.pipe(v.string(), v.codePoints(3)))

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
  content: { 'application/json': { schema: resolver(ErrorDefaultSchema) } },
}
