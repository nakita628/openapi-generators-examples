import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountIdSchema = z
  .string()
  .regex(/^[2-9A-HJ-NP-Z]{13}$/)
  .length(13)
  .meta({
    description:
      'The PayPal payer ID, which is a masked version of the PayPal account number intended for use with third parties. The account number is reversibly encrypted and a proprietary variant of Base32 is used to encode the result.',
  })

export type AccountId = z.infer<typeof AccountIdSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^([A-Z]{2}|C2)$/)
  .length(2)
  .meta({
    description:
      'The [two-character ISO 3166-1 code](/docs/integration/direct/rest/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const AddressSchema = z
  .object({
    line1: z
      .string()
      .meta({ description: 'The first line of the address. For example, number or street.' }),
    line2: z
      .string()
      .meta({
        description: 'The second line of the address. For example, suite or apartment number.',
      })
      .exactOptional(),
    city: z.string().meta({ description: 'The city name.' }),
    state: z
      .string()
      .meta({
        description:
          'The [code](/docs/api/reference/state-codes/) for a US state or the equivalent for other countries. Required for transactions if the address is in one of these countries: [Argentina](/docs/api/reference/state-codes/#argentina), [Brazil](/docs/api/reference/state-codes/#brazil), [Canada](/docs/api/reference/state-codes/#canada), [China](/docs/api/reference/state-codes/#china), [India](/docs/api/reference/state-codes/#india), [Italy](/docs/api/reference/state-codes/#italy), [Japan](/docs/api/reference/state-codes/#japan), [Mexico](/docs/api/reference/state-codes/#mexico), [Thailand](/docs/api/reference/state-codes/#thailand), or [United States](/docs/api/reference/state-codes/#usa). Maximum length is 40 single-byte characters.',
      })
      .exactOptional(),
    country_code: CountryCodeSchema,
    postal_code: z
      .string()
      .meta({
        description:
          'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A simple postal address with coarse-grained fields. Do not use for an international address. Use for backward compatibility only. Does not contain phone.',
  })

export type Address = z.infer<typeof AddressSchema>

export const DateTimeSchema = z
  .string()
  .regex(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .min(20)
  .max(64)
  .meta({
    description:
      'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  })

export type DateTime = z.infer<typeof DateTimeSchema>

export const AuctionInfoSchema = z
  .object({
    auction_site: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(200)
      .meta({ description: 'The name of the auction site.' })
      .exactOptional(),
    auction_item_site: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(4000)
      .meta({ description: 'The auction site URL.' })
      .exactOptional(),
    auction_buyer_id: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(500)
      .meta({
        description:
          'The ID of the buyer who makes the purchase in the auction. This ID might be different from the payer ID provided for the payment.',
      })
      .exactOptional(),
    auction_closing_date: DateTimeSchema.meta({
      description:
        'The date and time when the auction closes, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
  })
  .meta({ description: 'The auction information.' })

export type AuctionInfo = z.infer<typeof AuctionInfoSchema>

export const CurrencyCodeSchema = z
  .string()
  .length(3)
  .meta({
    description:
      'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
  })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const MoneySchema = z
  .object({
    currency_code: CurrencyCodeSchema,
    value: z
      .string()
      .regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
      .max(32)
      .meta({
        description:
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
      }),
  })
  .meta({
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  })

export type Money = z.infer<typeof MoneySchema>

export const BalanceDetailSchema = z
  .object({
    currency: CurrencyCodeSchema.meta({ description: 'Currency Code of the balances listed.' }),
    primary: z
      .boolean()
      .meta({
        description: 'Optional field representing if the currency is primary currency or not.',
      })
      .exactOptional(),
    total_balance: MoneySchema.meta({
      description: 'The total amount in PayPal account. It is the sum of all the other balances.',
    }),
    available_balance: MoneySchema.meta({
      description:
        "The amount of cash in an Account which is at the customer's disposal. This amount is captured at settlement cutoff time in the user's time zone as defined for the user.",
    }).exactOptional(),
    withheld_balance: MoneySchema.meta({
      description:
        "Balance withheld in the account. The portion of funds that PayPal holds for the customer that is not currently at the customer's disposal.",
    }).exactOptional(),
  })
  .meta({ description: 'The Balance information.' })

export type BalanceDetail = z.infer<typeof BalanceDetailSchema>

export const BalanceDetailListSchema = z
  .array(BalanceDetailSchema)
  .min(0)
  .max(200)
  .meta({ description: 'An array of balance detail objects.' })

export type BalanceDetailList = z.infer<typeof BalanceDetailListSchema>

export const BalancesResponseSchema = z
  .object({
    balances: BalanceDetailListSchema.exactOptional(),
    account_id: AccountIdSchema.exactOptional(),
    as_of_time: DateTimeSchema.meta({
      description:
        'The requested date and time or the last date and time when the balances can be served, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    last_refresh_time: DateTimeSchema.meta({
      description:
        'The date and time when the balances was last refreshed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
  })
  .meta({ description: 'The balances response information.' })

export type BalancesResponse = z.infer<typeof BalancesResponseSchema>

export const PercentageSchema = z
  .string()
  .regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
  .meta({
    description:
      'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
  })

export type Percentage = z.infer<typeof PercentageSchema>

export const ItemDetailTaxAmountSchema = z
  .object({
    tax_amount: MoneySchema.meta({
      description: 'The tax levied by a government on the purchase of goods or services.',
    }).exactOptional(),
  })
  .meta({ description: 'The tax levied by a government on the purchase of goods or services.' })

export type ItemDetailTaxAmount = z.infer<typeof ItemDetailTaxAmountSchema>

export const ItemDetailTaxAmountListSchema = z
  .array(ItemDetailTaxAmountSchema)
  .min(1)
  .max(32767)
  .meta({
    description:
      'An array of tax amounts levied by a government on the purchase of goods or services.',
  })

export type ItemDetailTaxAmountList = z.infer<typeof ItemDetailTaxAmountListSchema>

export const CheckoutOptionSchema = z
  .object({
    checkout_option_name: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(200)
      .meta({ description: 'The checkout option name, such as `color` or `texture`.' })
      .exactOptional(),
    checkout_option_value: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(200)
      .meta({
        description:
          'The checkout option value. For example, the checkout option `color` might be `blue` or `red` while the checkout option `texture` might be `smooth` or `rippled`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A checkout option as a name-and-value pair.' })

export type CheckoutOption = z.infer<typeof CheckoutOptionSchema>

export const CheckoutOptionListSchema = z
  .array(CheckoutOptionSchema)
  .min(1)
  .max(32767)
  .meta({ description: 'An array of checkout options. Each option has a name and value.' })

export type CheckoutOptionList = z.infer<typeof CheckoutOptionListSchema>

export const ItemDetailSchema = z
  .object({
    item_code: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(1000)
      .meta({ description: "An item code that identifies a merchant's goods or service." })
      .exactOptional(),
    item_name: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(200)
      .meta({ description: 'The item name.' })
      .exactOptional(),
    item_description: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'The item description.' })
      .exactOptional(),
    item_options: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(4000)
      .meta({
        description:
          'The item options. Describes option choices on the purchase of the item in some detail.',
      })
      .exactOptional(),
    item_quantity: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(4000)
      .meta({ description: 'The number of purchased units of goods or a service.' })
      .exactOptional(),
    item_unit_price: MoneySchema.meta({
      description: 'The cost for each instance of goods or a service.',
    }).exactOptional(),
    item_amount: MoneySchema.meta({
      description: 'The amount of the payment for the item.',
    }).exactOptional(),
    discount_amount: MoneySchema.meta({
      description: 'The reduction in price associated with goods or a service.',
    }).exactOptional(),
    adjustment_amount: MoneySchema.meta({
      description: 'An increment or decrement to a purchase amount.',
    }).exactOptional(),
    gift_wrap_amount: MoneySchema.meta({
      description: 'The amount of money charged for gift wrapping an item.',
    }).exactOptional(),
    tax_percentage: PercentageSchema.meta({
      description:
        'A rate, expressed in hundreds, that is used to calculate a levy for the purchase of goods or services.',
    }).exactOptional(),
    tax_amounts: ItemDetailTaxAmountListSchema.exactOptional(),
    basic_shipping_amount: MoneySchema.meta({ description: 'The delivery cost.' }).exactOptional(),
    extra_shipping_amount: MoneySchema.meta({
      description: 'The cost for expedited delivery of the goods.',
    }).exactOptional(),
    handling_amount: MoneySchema.meta({
      description: 'A charge for processing the purchase of goods or services.',
    }).exactOptional(),
    insurance_amount: MoneySchema.meta({
      description: 'A charge for guaranteeing the quality of a product or delivery of a product.',
    }).exactOptional(),
    total_item_amount: MoneySchema.meta({
      description:
        'The sum of all factors, item cost, discounts, tax, shipping, and so on, that goes into the cost of an item.',
    }).exactOptional(),
    invoice_number: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(200)
      .meta({
        description:
          'The invoice number. An alphanumeric string that identifies a billing for a merchant.',
      })
      .exactOptional(),
    checkout_options: CheckoutOptionListSchema.exactOptional(),
  })
  .meta({ description: 'The item details.' })

export type ItemDetail = z.infer<typeof ItemDetailSchema>

export const ItemDetailListSchema = z
  .array(ItemDetailSchema)
  .min(1)
  .max(32767)
  .meta({ description: 'An array of item details.' })

export type ItemDetailList = z.infer<typeof ItemDetailListSchema>

export const CartInfoSchema = z
  .object({
    item_details: ItemDetailListSchema.exactOptional(),
    tax_inclusive: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates whether the item amount or the shipping amount already includes tax.',
      })
      .exactOptional(),
    paypal_invoice_id: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(127)
      .meta({ description: 'The ID of the invoice. Appears for only PayPal-generated invoices.' })
      .exactOptional(),
  })
  .meta({ description: 'The cart information.' })

export type CartInfo = z.infer<typeof CartInfoSchema>

export const EmailAddressSchema = z
  .string()
  .regex(/^.+@[^"\-].+$/)
  .min(3)
  .max(254)
  .meta({
    description:
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const ErrorLocationSchema = z
  .enum(['body', 'path', 'query'])
  .default('body')
  .meta({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })

export type ErrorLocation = z.infer<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the field that caused the error.' })
      .exactOptional(),
    location: ErrorLocationSchema.exactOptional(),
    issue: z
      .string()
      .meta({ description: 'The unique, fine-grained application-level error code.' }),
    description: z
      .string()
      .meta({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = z
  .object({
    href: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(20000)
      .meta({
        description:
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      }),
    rel: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(100)
      .meta({
        description:
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      }),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
      .meta({ description: 'The HTTP method required to make the related call.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  })

export type ErrorLinkDescription = z.infer<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = z
  .object({
    name: z.literal('INVALID_REQUEST').exactOptional(),
    message: z
      .literal('Request is not well-formed, syntactically incorrect, or violates schema.')
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request is not well-formed, syntactically incorrect, or violates schema.' })

export type Error400 = z.infer<typeof Error400Schema>

export const Error401Schema = z
  .object({
    name: z.literal('AUTHENTICATION_FAILURE').exactOptional(),
    message: z
      .literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      )
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  })

export type Error401 = z.infer<typeof Error401Schema>

export const Error403Schema = z
  .object({
    name: z.literal('NOT_AUTHORIZED').exactOptional(),
    message: z.literal('Authorization failed due to insufficient permissions.').exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  })

export type Error403 = z.infer<typeof Error403Schema>

export const Error404Schema = z
  .object({
    name: z.literal('RESOURCE_NOT_FOUND').exactOptional(),
    message: z.literal('The specified resource does not exist.').exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  })

export type Error404 = z.infer<typeof Error404Schema>

export const Error409Schema = z
  .object({
    name: z.literal('RESOURCE_CONFLICT').exactOptional(),
    message: z
      .literal('The server has detected a conflict while processing this request.')
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The server has detected a conflict while processing this request.' })

export type Error409 = z.infer<typeof Error409Schema>

export const Error415Schema = z
  .object({
    name: z.literal('UNSUPPORTED_MEDIA_TYPE').exactOptional(),
    message: z
      .literal("The server does not support the request payload's media type.")
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: "The server does not support the request payload's media type." })

export type Error415 = z.infer<typeof Error415Schema>

export const Error422Schema = z
  .object({
    name: z.literal('UNPROCESSABLE_ENTITY').exactOptional(),
    message: z
      .literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      )
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  })

export type Error422 = z.infer<typeof Error422Schema>

export const Error500Schema = z
  .object({
    name: z.literal('INTERNAL_SERVER_ERROR').exactOptional(),
    message: z.literal('An internal server error occurred.').exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error500 = z.infer<typeof Error500Schema>

export const Error503Schema = z
  .object({
    name: z.literal('SERVICE_UNAVAILABLE').exactOptional(),
    message: z.literal('Service Unavailable.').exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error503 = z.infer<typeof Error503Schema>

export const ErrorDefaultSchema = z
  .xor([
    Error400Schema,
    Error401Schema,
    Error403Schema,
    Error404Schema,
    Error409Schema,
    Error415Schema,
    Error422Schema,
    Error500Schema,
    Error503Schema,
  ])
  .meta({ description: 'The default error response.' })

export type ErrorDefault = z.infer<typeof ErrorDefaultSchema>

export const IncentiveDetailSchema = z
  .object({
    incentive_type: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(500)
      .meta({ description: 'The type of incentive, such as a special offer or coupon.' })
      .exactOptional(),
    incentive_code: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(200)
      .meta({ description: 'The code that identifies an incentive, such as a coupon.' })
      .exactOptional(),
    incentive_amount: MoneySchema.meta({ description: 'The incentive amount.' }).exactOptional(),
    incentive_program_code: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(100)
      .meta({
        description:
          'The incentive program code that identifies a merchant loyalty or incentive program.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The incentive details.' })

export type IncentiveDetail = z.infer<typeof IncentiveDetailSchema>

export const IncentiveDetailListSchema = z
  .array(IncentiveDetailSchema)
  .min(1)
  .max(32767)
  .meta({ description: 'An array of incentive details.' })

export type IncentiveDetailList = z.infer<typeof IncentiveDetailListSchema>

export const IncentiveInfoSchema = z
  .object({ incentive_details: IncentiveDetailListSchema.exactOptional() })
  .meta({ description: 'The incentive details.' })

export type IncentiveInfo = z.infer<typeof IncentiveInfoSchema>

export const LinkDescriptionSchema = z
  .object({
    href: z
      .string()
      .meta({
        description:
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      }),
    rel: z
      .string()
      .meta({
        description:
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      }),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'])
      .meta({ description: 'The HTTP method required to make the related call.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
  })

export type LinkDescription = z.infer<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(1)
  .max(32767)
  .meta({
    description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    readOnly: true,
  })

export type LinkDescriptionList = z.infer<typeof LinkDescriptionListSchema>

export const NameSchema = z
  .object({
    prefix: z
      .string()
      .max(140)
      .meta({ description: "The prefix, or title, to the party's name." })
      .exactOptional(),
    given_name: z
      .string()
      .max(140)
      .meta({ description: "When the party is a person, the party's given, or first, name." })
      .exactOptional(),
    surname: z
      .string()
      .max(140)
      .meta({
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      })
      .exactOptional(),
    middle_name: z
      .string()
      .max(140)
      .meta({
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      })
      .exactOptional(),
    suffix: z
      .string()
      .max(140)
      .meta({ description: "The suffix for the party's name." })
      .exactOptional(),
    alternate_full_name: z
      .string()
      .max(300)
      .meta({
        description:
          "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
      })
      .exactOptional(),
    full_name: z
      .string()
      .max(300)
      .meta({ description: "When the party is a person, the party's full name." })
      .exactOptional(),
  })
  .meta({ description: 'The name of the party.' })

export type Name = z.infer<typeof NameSchema>

export const PhoneSchema = z
  .object({
    country_code: z
      .string()
      .regex(/^[0-9]{1,3}?$/)
      .min(1)
      .max(3)
      .meta({
        description:
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
    national_number: z
      .string()
      .regex(/^[0-9]{1,14}?$/)
      .min(1)
      .max(14)
      .meta({
        description:
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
    extension_number: z
      .string()
      .regex(/^[0-9]{1,15}?$/)
      .min(1)
      .max(15)
      .meta({ description: 'The extension number.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  })

export type Phone = z.infer<typeof PhoneSchema>

export const PayerInfoSchema = z
  .object({
    account_id: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .min(1)
      .max(13)
      .meta({ description: 'The PayPal` customer account ID.' })
      .exactOptional(),
    email_address: EmailAddressSchema.meta({
      description: 'The email address of the payer.',
    }).exactOptional(),
    phone_number: PhoneSchema.meta({
      description: 'The primary phone number of the payer.',
    }).exactOptional(),
    address_status: z
      .string()
      .regex(/^[N|Y]$/)
      .length(1)
      .meta({
        description:
          'The address status of the payer. Value is either:<ul><li><code>Y</code>. Verified.</li><li><code>N</code>. Not verified.</li></ul>',
      })
      .exactOptional(),
    payer_status: z
      .string()
      .regex(/^[N|Y]$/)
      .length(1)
      .meta({ description: 'The status of the payer. Value is `Y` or `N`.' })
      .exactOptional(),
    payer_name: NameSchema.meta({ description: 'The payer name.' }).exactOptional(),
    country_code: CountryCodeSchema.meta({
      description:
        'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region of the payer.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
    }).exactOptional(),
    address: AddressSchema.meta({ description: 'The payer address.' }).exactOptional(),
  })
  .meta({ description: 'The payer information.' })

export type PayerInfo = z.infer<typeof PayerInfoSchema>

export const TransactionInfoSchema = z
  .object({
    paypal_account_id: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .min(1)
      .max(24)
      .meta({ description: 'The ID of the PayPal account of the counterparty.' })
      .exactOptional(),
    transaction_id: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .min(1)
      .max(24)
      .meta({ description: 'The PayPal-generated transaction ID.', readOnly: true })
      .exactOptional(),
    paypal_reference_id: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .min(1)
      .max(24)
      .meta({
        description:
          'The PayPal-generated base ID. PayPal exclusive. Cannot be altered. Defined as a related, pre-existing transaction or event.',
      })
      .exactOptional(),
    paypal_reference_id_type: z
      .enum(['ODR', 'TXN', 'SUB', 'PAP'])
      .meta({ description: 'The PayPal reference ID type.' })
      .exactOptional(),
    transaction_event_code: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .min(1)
      .max(5)
      .meta({
        description:
          'A five-digit transaction event code that classifies the transaction type based on money movement and debit or credit. For example, <code>T0001</code>. See [Transaction event codes](/docs/integration/direct/transaction-search/transaction-event-codes/).',
      })
      .exactOptional(),
    transaction_initiation_date: DateTimeSchema.meta({
      description:
        'The date and time when work on a transaction began in the PayPal system, as expressed in the time zone of the account on this side of the payment. Specify the value in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    transaction_updated_date: DateTimeSchema.meta({
      description:
        'The date and time when the transaction was last changed, as expressed in the time zone of the account on this side of the payment. Specify the value in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    transaction_amount: MoneySchema.meta({
      description:
        'The all-inclusive gross transaction amount that was transferred between the sender and receiver through PayPal.',
    }).exactOptional(),
    fee_amount: MoneySchema.meta({
      description:
        'The PayPal fee amount. All transaction fees are included in this amount, which is the record of fee associated with the transaction.<blockquote><strong>Note:</strong> This field contains a value only when a transaction fee is applied and processed for this transaction.</blockquote>',
    }).exactOptional(),
    discount_amount: MoneySchema.meta({
      description:
        'The reduction in price offered for goods or services purchased.<blockquote><strong>Note:</strong> This discount is for a price reduction that is offered for other than that at a individual item level.</blockquote>',
    }).exactOptional(),
    insurance_amount: MoneySchema.meta({
      description: 'An insurance charge. Guarantees the quality or delivery of a product.',
    }).exactOptional(),
    sales_tax_amount: MoneySchema.meta({
      description: 'The PayPal- or merchant-reported sales tax amount for the transaction.',
    }).exactOptional(),
    shipping_amount: MoneySchema.meta({
      description: 'The PayPal- or merchant-reported shipping amount for the transaction.',
    }).exactOptional(),
    shipping_discount_amount: MoneySchema.meta({
      description: 'The discount on the shipping amount.',
    }).exactOptional(),
    shipping_tax_amount: MoneySchema.meta({
      description: 'The tax on the shipping service.',
    }).exactOptional(),
    other_amount: MoneySchema.meta({
      description: 'The special amount that is added to the transaction.',
    }).exactOptional(),
    tip_amount: MoneySchema.meta({ description: 'The tip.' }).exactOptional(),
    transaction_status: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .length(1)
      .meta({
        description:
          'A code that indicates the transaction status. Value is:<table><thead><tr><th>Status&nbsp;code</th><th>Description</th></tr></thead><tbody><tr><td><code>D</code></td><td>PayPal or merchant rules denied the transaction.</td></tr><tr><td><code>P</code></td><td>The transaction is pending. The transaction was created but waits for another payment process to complete, such as an ACH transaction, before the status changes to <code>S</code>.</td></tr><tr><td><code>S</code></td><td>The transaction successfully completed without a denial and after any pending statuses.</td></tr><tr><td><code>V</code></td><td>A successful transaction was fully reversed and funds were refunded to the original sender.</td></tr></tbody></table>',
      })
      .exactOptional(),
    transaction_subject: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The subject of payment. The payer passes this value to the payee. The payer controls this data through the interface through which he or she sends the data.',
      })
      .exactOptional(),
    transaction_note: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(4000)
      .meta({
        description:
          'A special note that the payer passes to the payee. Might contain special customer requests, such as shipping instructions.',
      })
      .exactOptional(),
    payment_tracking_id: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'The payment tracking ID, which is a unique ID that partners specify to either get information about a payment or request a refund.',
      })
      .exactOptional(),
    bank_reference_id: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .min(1)
      .max(127)
      .meta({
        description: 'The bank reference ID. The bank provides this value for an ACH transaction.',
      })
      .exactOptional(),
    ending_balance: MoneySchema.meta({
      description:
        'The ending balance.<blockquote><strong>Note:</strong> If you specify one or more optional query parameters, the <code>ending_balance</code> response field is empty.</blockquote>',
    }).exactOptional(),
    available_balance: MoneySchema.meta({
      description:
        'The available amount of transaction currency during the completion of this transaction.',
    }).exactOptional(),
    invoice_id: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'The invoice ID that is sent by the merchant with the transaction.<blockquote><strong>Note:</strong> If an invoice ID was sent with the capture request, the value is reported. Otherwise, the invoice ID of the authorizing transaction is reported.</blockquote>',
      })
      .exactOptional(),
    custom_field: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'The merchant-provided custom text.<blockquote><strong>Note:</strong> Usually, this field includes the unique ID for payments made with MassPay type transaction.</blockquote>',
      })
      .exactOptional(),
    protection_eligibility: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .min(1)
      .max(2)
      .meta({
        description:
          'Indicates whether the transaction is eligible for protection. Value is:<ul><li><code>01</code>. Eligible.</li><li><code>02</code>. Not eligible</li><li><code>03</code>. Partially eligible.</li></ul>',
      })
      .exactOptional(),
    credit_term: z
      .string()
      .regex(/^[a-zA-Z0-9.]*$/)
      .min(1)
      .max(25)
      .meta({
        description:
          'The credit term. The time span covered by the installment payments as expressed in the term length plus the length time unit code.',
      })
      .exactOptional(),
    credit_transactional_fee: MoneySchema.meta({
      description: 'The overall amount of the credit transaction fee.',
    }).exactOptional(),
    credit_promotional_fee: MoneySchema.meta({
      description: 'The overall amount of the credit promotional fee.',
    }).exactOptional(),
    annual_percentage_rate: PercentageSchema.meta({
      description:
        'The annual percentage rate (APR). Determines the amount of interest a consumer pays to finance a purchase at a merchant.',
    }).exactOptional(),
    payment_method_type: z
      .string()
      .regex(/^[a-zA-Z0-9-]*$/)
      .min(1)
      .max(20)
      .meta({
        description:
          'The payment method that was used for a transaction. Value is <code>PUI</code>, <code>installment</code>, or <code>mEFT</code>.<blockquote><strong>Note:</strong> Appears only for pay upon invoice (PUI), installment, and mEFT transactions. Merchants and partners in the EMEA region can use this attribute to note transactions that attract turn-over tax.</blockquote>',
      })
      .exactOptional(),
    instrument_type: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          'A high-level classification of the type of financial instrument that was used to fund a payment. The pattern is not provided because the value is defined by an external party. E.g. PAYPAL, CREDIT_CARD, DEBIT_CARD, APPLE_PAY, BANK , VENMO ,Pay Upon Invoice, Pay Later  or <a href="https://developer.paypal.com/docs/checkout/integration-features/alternative-payment-methods/" title="Link to available APM list">Alternative Payment Methods (APM)</a>.',
      })
      .exactOptional(),
    instrument_sub_type: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          'A finer-grained classification of the financial instrument that was used to fund a payment. For example, `Visa card` or a `Mastercard` for a credit card, BANKCARD ,DISCOVER etc. The pattern is not provided because the value is defined by an external party.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The transaction information.' })

export type TransactionInfo = z.infer<typeof TransactionInfoSchema>

export const ShippingInfoSchema = z
  .object({
    name: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(500)
      .meta({ description: "The recipient's name." })
      .exactOptional(),
    method: z
      .string()
      .regex(/^[a-zA-Z0-9_'\-., ":;\!?]*$/)
      .min(1)
      .max(500)
      .meta({ description: 'The shipping method that is associated with this order.' })
      .exactOptional(),
    address: AddressSchema.meta({
      description: 'The shipping address that is associated with this order.',
    }).exactOptional(),
    secondary_shipping_address: AddressSchema.meta({
      description: 'The secondary shipping address that is associated with this order.',
    }).exactOptional(),
  })
  .meta({ description: 'The shipping information.' })

export type ShippingInfo = z.infer<typeof ShippingInfoSchema>

export const StoreInfoSchema = z
  .object({
    store_id: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .min(1)
      .max(100)
      .meta({ description: 'The ID of a store for a merchant in the system of record.' })
      .exactOptional(),
    terminal_id: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .min(1)
      .max(60)
      .meta({ description: 'The terminal ID for the checkout stand in a merchant store.' })
      .exactOptional(),
  })
  .meta({ description: 'The store information.' })

export type StoreInfo = z.infer<typeof StoreInfoSchema>

export const TransactionDetailSchema = z
  .object({
    transaction_info: TransactionInfoSchema.meta({
      description: 'The transaction information.',
    }).exactOptional(),
    payer_info: PayerInfoSchema.meta({ description: 'The payer information.' }).exactOptional(),
    shipping_info: ShippingInfoSchema.meta({
      description: 'The shipping information.',
    }).exactOptional(),
    cart_info: CartInfoSchema.meta({ description: 'The cart information.' }).exactOptional(),
    store_info: StoreInfoSchema.meta({ description: 'The store information.' }).exactOptional(),
    auction_info: AuctionInfoSchema.meta({
      description: 'The auction information.',
    }).exactOptional(),
    incentive_info: IncentiveInfoSchema.meta({
      description: 'The incentive information.',
    }).exactOptional(),
  })
  .meta({ description: 'The transaction details.' })

export type TransactionDetail = z.infer<typeof TransactionDetailSchema>

export const TransactionDetailListSchema = z
  .array(TransactionDetailSchema)
  .min(1)
  .max(2147483647)
  .meta({ description: 'An array of transaction detail objects.' })

export type TransactionDetailList = z.infer<typeof TransactionDetailListSchema>

export const SearchResponseSchema = z
  .object({
    transaction_details: TransactionDetailListSchema.exactOptional(),
    account_number: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .min(1)
      .max(255)
      .meta({ description: 'The merchant account number.' })
      .exactOptional(),
    start_date: DateTimeSchema.meta({
      description:
        'The start date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    end_date: DateTimeSchema.meta({
      description:
        'The end date and time or the last date when the data can be served, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    last_refreshed_datetime: DateTimeSchema.meta({
      description:
        'The date and time when the data was last refreshed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    page: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'A zero-relative index of transactions.' })
      .exactOptional(),
    total_items: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The total number of transactions as an integer beginning with the specified `page` in the full result and not just in this response.',
      })
      .exactOptional(),
    total_pages: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The total number of pages, as an `integer`, when the `total_items` is divided into pages of the specified `page_size`.',
      })
      .exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The search response information.' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const TransactionIdParamsSchema = z.string().min(17).max(19)
export const TransactionTypeParamsSchema = z.string()
export const TransactionStatusParamsSchema = z.string()
export const TransactionAmountParamsSchema = z.string()
export const TransactionCurrencyParamsSchema = z.string()
export const StartDateParamsSchema = z
  .string()
  .regex(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .min(20)
  .max(64)
export const EndDateParamsSchema = z
  .string()
  .regex(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .min(20)
  .max(64)
export const PaymentInstrumentTypeParamsSchema = z.string()
export const StoreIdParamsSchema = z.string()
export const TerminalIdParamsSchema = z.string()
export const FieldsParamsSchema = z.string().default('transaction_info')
export const BalanceAffectingRecordsOnlyParamsSchema = z.string().default('Y')
export const PageSizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(500),
  )
  .default(100)
export const PageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(2147483647),
  )
  .default(1)
export const AsOfTimeParamsSchema = z
  .string()
  .regex(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .min(20)
  .max(64)
export const CurrencyCodeParamsSchema = z.string().length(3)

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
  query: z.object({
    transaction_id: z.string().min(17).max(19).exactOptional(),
    transaction_type: z.string().exactOptional(),
    transaction_status: z.string().exactOptional(),
    transaction_amount: z.string().exactOptional(),
    transaction_currency: z.string().exactOptional(),
    start_date: z
      .string()
      .regex(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      )
      .min(20)
      .max(64),
    end_date: z
      .string()
      .regex(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      )
      .min(20)
      .max(64),
    payment_instrument_type: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    terminal_id: z.string().exactOptional(),
    fields: z.string().default('transaction_info').exactOptional(),
    balance_affecting_records_only: z.string().default('Y').exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .default(1)
      .exactOptional(),
  }),
  response: SearchResponseSchema,
})

export const getV1ReportingBalancesHandler = defineHandler({
  query: z.object({
    as_of_time: z
      .string()
      .regex(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      )
      .min(20)
      .max(64)
      .exactOptional(),
    currency_code: z.string().length(3).exactOptional(),
  }),
  response: BalancesResponseSchema,
})
