import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddressSchema = Schema.Struct({
  address1: Schema.String,
  address2: Schema.optionalKey(Schema.String),
  city: Schema.String,
  country: Schema.Literals([
    'AC',
    'AD',
    'AE',
    'AF',
    'AG',
    'AI',
    'AL',
    'AM',
    'AO',
    'AQ',
    'AR',
    'AS',
    'AT',
    'AU',
    'AW',
    'AX',
    'AZ',
    'BA',
    'BB',
    'BD',
    'BE',
    'BF',
    'BG',
    'BH',
    'BI',
    'BJ',
    'BM',
    'BN',
    'BO',
    'BQ',
    'BR',
    'BS',
    'BT',
    'BV',
    'BW',
    'BY',
    'BZ',
    'CA',
    'CC',
    'CD',
    'CF',
    'CG',
    'CH',
    'CI',
    'CK',
    'CL',
    'CM',
    'CN',
    'CO',
    'CR',
    'CV',
    'CW',
    'CX',
    'CY',
    'CZ',
    'DE',
    'DJ',
    'DK',
    'DM',
    'DO',
    'DZ',
    'EC',
    'EE',
    'EG',
    'EH',
    'ER',
    'ES',
    'ET',
    'FI',
    'FJ',
    'FK',
    'FM',
    'FO',
    'FR',
    'GA',
    'GB',
    'GD',
    'GE',
    'GF',
    'GG',
    'GH',
    'GI',
    'GL',
    'GM',
    'GN',
    'GP',
    'GQ',
    'GR',
    'GS',
    'GT',
    'GU',
    'GW',
    'GY',
    'HK',
    'HM',
    'HN',
    'HR',
    'HT',
    'HU',
    'ID',
    'IE',
    'IL',
    'IM',
    'IN',
    'IO',
    'IQ',
    'IS',
    'IT',
    'JE',
    'JM',
    'JO',
    'JP',
    'KE',
    'KG',
    'KH',
    'KI',
    'KM',
    'KN',
    'KR',
    'KV',
    'KW',
    'KY',
    'KZ',
    'LA',
    'LB',
    'LC',
    'LI',
    'LK',
    'LR',
    'LS',
    'LT',
    'LU',
    'LV',
    'LY',
    'MA',
    'MC',
    'MD',
    'ME',
    'MG',
    'MH',
    'MK',
    'ML',
    'MM',
    'MN',
    'MO',
    'MP',
    'MQ',
    'MR',
    'MS',
    'MT',
    'MU',
    'MV',
    'MW',
    'MX',
    'MY',
    'MZ',
    'NA',
    'NC',
    'NE',
    'NF',
    'NG',
    'NI',
    'NL',
    'NO',
    'NP',
    'NR',
    'NU',
    'NZ',
    'OM',
    'PA',
    'PE',
    'PF',
    'PG',
    'PH',
    'PK',
    'PL',
    'PM',
    'PN',
    'PR',
    'PS',
    'PT',
    'PW',
    'PY',
    'QA',
    'RE',
    'RO',
    'RS',
    'RU',
    'RW',
    'SA',
    'SB',
    'SC',
    'SE',
    'SG',
    'SH',
    'SI',
    'SJ',
    'SK',
    'SL',
    'SM',
    'SN',
    'SO',
    'SR',
    'ST',
    'SV',
    'SX',
    'SZ',
    'TC',
    'TD',
    'TF',
    'TG',
    'TH',
    'TJ',
    'TK',
    'TL',
    'TM',
    'TN',
    'TO',
    'TP',
    'TR',
    'TT',
    'TV',
    'TW',
    'TZ',
    'UA',
    'UG',
    'UM',
    'US',
    'UY',
    'UZ',
    'VA',
    'VC',
    'VE',
    'VG',
    'VI',
    'VN',
    'VU',
    'WF',
    'WS',
    'YE',
    'YT',
    'ZA',
    'ZM',
    'ZW',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('US')))
    .annotate({
      description:
        "Two-letter ISO country code to be used as a hint for target region<br/><br/>\nNOTE: These are sample values, there are many\n<a href='http://www.iso.org/iso/country_codes.htm'>more</a>",
    }),
  postalCode: Schema.String.annotate({ description: 'Postal or zip code' }),
  state: Schema.String.annotate({ description: 'State or province or territory' }),
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const ContactSchema = Schema.Struct({
  addressMailing: AddressSchema,
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  fax: Schema.optionalKey(Schema.String),
  jobTitle: Schema.optionalKey(Schema.String),
  nameFirst: Schema.String,
  nameLast: Schema.String,
  nameMiddle: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(Schema.String),
  phone: Schema.String,
})

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const BillToSchema = Schema.Struct({
  contact: ContactSchema,
  taxId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Tax id used for calculating the tax the customer is required to pay',
    }),
  ),
})

export type BillTo = Schema.Schema.Type<typeof BillToSchema>

export const ErrorFieldSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: Schema.String.annotate({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  pathRelated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    }),
  ),
})

export type ErrorField = Schema.Schema.Type<typeof ErrorFieldSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorLimitSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of seconds to wait before attempting a similar request',
  }),
})

export type ErrorLimit = Schema.Schema.Type<typeof ErrorLimitSchema>

export const OrderFeeSchema = Schema.Struct({
  icann: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Domain registration transaction fee charged by ICANN',
    }),
  ),
  total: Schema.Number.check(Schema.isInt()).annotate({ description: 'Sum of all fees' }),
})

export type OrderFee = Schema.Schema.Type<typeof OrderFeeSchema>

export const LineItemPricingSchema = Schema.Struct({
  discount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Discount off of sale price for given `quantity` and `period` <pre>`discount` = `sale` - `subtotal`</pre>',
  }),
  fees: OrderFeeSchema,
  list: Schema.Number.check(Schema.isInt()).annotate({
    description: 'List price for given `quantity` and `period`',
  }),
  sale: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Actual price for the current product',
  }),
  savings: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Savings off of list price for given `quantity` and `period` <pre>`savings` = `list` - `subtotal`</pre>',
  }),
  subtotal: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Price with any discounts and without taxes or fees for given `quantity` and `period`',
  }),
  taxes: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Taxes for given `quantity` and `period`',
  }),
  unit: Schema.Struct({}).annotate({ description: 'Pricing for a single unit of the given item' }),
})

export type LineItemPricing = Schema.Schema.Type<typeof LineItemPricingSchema>

export const LineItemTaxCollectorSchema = Schema.Struct({
  taxCollectorId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unique identifier for the company',
  }),
})

export type LineItemTaxCollector = Schema.Schema.Type<typeof LineItemTaxCollectorSchema>

export const LineItemSchema = Schema.Struct({
  domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A collection of domain names purchased if the current product is domain',
    }),
  ),
  label: Schema.String.annotate({
    description: 'Human readable description of the current product',
  }),
  period: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  periodUnit: Schema.Literals(['MONTH', 'QUARTER', 'SEMI_ANNUAL', 'YEAR', 'ONE_TIME'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('MONTH')))
    .annotate({ description: 'The unit of time that periodCount is measured in' }),
  pfid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier of the current product',
    }),
  ),
  pricing: LineItemPricingSchema,
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of the current product included in the specified order',
  }),
  taxCollector: Schema.optionalKey(LineItemTaxCollectorSchema),
})

export type LineItem = Schema.Schema.Type<typeof LineItemSchema>

export const LineItemPricingTaxDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax amount' }),
    ),
    rate: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => [''].every((key) => key in input)))

export type LineItemPricingTaxDetail = Schema.Schema.Type<typeof LineItemPricingTaxDetailSchema>

export const LineItemSummarySchema = Schema.Struct({
  label: Schema.String.annotate({ description: 'Product label of the current line item' }),
})

export type LineItemSummary = Schema.Schema.Type<typeof LineItemSummarySchema>

export const LineItemUnitPricingSchema = Schema.Struct({
  discount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Discount without consideration of `quantity` and `period`',
  }),
  fees: OrderFeeSchema,
  list: Schema.Number.check(Schema.isInt()).annotate({
    description: 'List price without consideration of `quantity` and `period`',
  }),
  sale: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Sale price without consideration of `quantity` and `period`',
  }),
  savings: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Savings without consideration of `quantity` and `period`',
  }),
  taxes: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Taxes without consideration of `quantity` and `period`',
  }),
})

export type LineItemUnitPricing = Schema.Schema.Type<typeof LineItemUnitPricingSchema>

export const PaymentSchema = Schema.Struct({
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Amount paid by the current payment',
  }),
  category: Schema.Literals([
    'CREDIT_CARD',
    'PAYPAL',
    'ACH',
    'GIFT_CARD',
    'IN_STORE_CREDIT',
    'PREPAID',
  ]).annotate({
    description:
      'The category of payment method used at the time of purchase.\nMost common values are listed in the enum.',
  }),
  paymentProfileId: Schema.String.annotate({
    description: 'Unique identifier of the payment profile used by current payment',
  }),
  subcategory: Schema.optionalKey(
    Schema.Literals([
      'CHECKING_PERSONAL',
      'CHECKING_BUSINESS',
      'VISA',
      'MASTER_CARD',
      'AMEX',
      'JCB',
      'UNIONPAY',
    ]).annotate({
      description:
        'The subcategory of payment method used at the time of purchase.\n This field is only set for certain payment categories, such as ACH and CREDIT_CARD.\nMost common values are listed in the enum.',
    }),
  ),
})

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const OrderPricingSchema = Schema.Struct({
  discount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Discount from promotional pricing',
  }),
  fees: OrderFeeSchema,
  id: Schema.optionalKey(Schema.Number),
  list: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Sum of list prices for the entire cart',
  }),
  savings: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Savings off of list price <pre>`savings` = `list` - `subtotal`</pre>',
  }),
  subtotal: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Price with `discount` and without taxes or fees',
  }),
  taxDetails: Schema.optionalKey(
    Schema.Array(LineItemPricingTaxDetailSchema).annotate({
      description: 'A collection of line item tax details',
    }),
  ),
  taxes: Schema.Number.check(Schema.isInt()).annotate({ description: 'Taxes for the entire cart' }),
  total: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Price the customer pays <pre>`total` = `subtotal` + `taxes` + `fees.total`</pre>',
  }),
})

export type OrderPricing = Schema.Schema.Type<typeof OrderPricingSchema>

export const OrderSchema = Schema.Struct({
  billTo: BillToSchema,
  createdAt: Schema.String.annotate({
    description: 'Date and time when the current order is created on',
  }),
  currency: Schema.String.annotate({ description: 'Currency in which the order has been placed' }),
  items: Schema.Array(LineItemSchema),
  orderId: Schema.String.annotate({ description: 'Unique identifier of current order' }),
  parentOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Unique identifier of the parent order. All refund/chargeback orders are tied to the original order.\nThe orginal order's `orderId` is the `parentOrderId` of refund/chargeback orders",
    }),
  ),
  payments: Schema.Array(PaymentSchema),
  pricing: OrderPricingSchema,
})

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const OrderSummaryPricingSchema = Schema.Struct({
  total: Schema.String.annotate({
    description: 'Total amount charged for the current order. Negative for Refund and Chargeback',
  }),
})

export type OrderSummaryPricing = Schema.Schema.Type<typeof OrderSummaryPricingSchema>

export const OrderSummarySchema = Schema.Struct({
  createdAt: Schema.String.annotate({
    description: 'Date and time when the current order was created',
  }),
  currency: Schema.String.annotate({ description: 'Currency in which the order was placed' }),
  items: Schema.Array(LineItemSummarySchema).annotate({
    description: 'Sets of two or more line items in current order',
  }),
  orderId: Schema.String.annotate({ description: 'Unique identifier of the current order' }),
  parentOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Unique identifier of the parent order. All refund/chargeback orders are tied to the original order.\nThe orginal order's `orderId` is the `parentOrderId` of refund/chargeback orders",
    }),
  ),
  pricing: OrderSummaryPricingSchema,
})

export type OrderSummary = Schema.Schema.Type<typeof OrderSummarySchema>

export const PaginationSchema = Schema.Struct({
  first: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI to access the first page' }),
  ),
  last: Schema.optionalKey(Schema.String.annotate({ description: 'URI to access the last page' })),
  next: Schema.optionalKey(Schema.String.annotate({ description: 'URI to access the next page' })),
  previous: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI to access the previous page' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of records available' }),
  ),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const OrderListSchema = Schema.Struct({
  orders: Schema.Array(OrderSummarySchema).annotate({ description: 'A collection of orders' }),
  pagination: PaginationSchema,
})

export type OrderList = Schema.Schema.Type<typeof OrderListSchema>

export const getV1OrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      periodStart: Schema.optionalKey(Schema.String),
      periodEnd: Schema.optionalKey(Schema.String),
      domain: Schema.optionalKey(Schema.String),
      productGroupId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      paymentProfileId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      parentOrderId: Schema.optionalKey(Schema.String),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.Literals([
        'createdAt',
        '-createdAt',
        'orderId',
        '-orderId',
        'pricing.total',
        '-pricing.total',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('-createdAt'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-shopper-id': Schema.optionalKey(Schema.String),
      'x-market-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en-US'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderListSchema),
})

export const getV1OrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-shopper-id': Schema.optionalKey(Schema.String),
      'x-market-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en-US'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderSchema),
})
