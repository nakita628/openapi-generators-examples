import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressSchema = type({
  address1: 'string',
  'address2?': 'string',
  city: 'string',
  country: type
    .enumerated(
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
    )
    .describe(
      "Two-letter ISO country code to be used as a hint for target region<br/><br/>\nNOTE: These are sample values, there are many\n<a href='http://www.iso.org/iso/country_codes.htm'>more</a>",
    ),
  postalCode: type('string').describe('Postal or zip code'),
  state: type('string').describe('State or province or territory'),
})

export type Address = typeof AddressSchema.infer

export const ContactSchema = type({
  addressMailing: AddressSchema,
  email: 'string.email',
  'fax?': 'string',
  'jobTitle?': 'string',
  nameFirst: 'string',
  nameLast: 'string',
  'nameMiddle?': 'string',
  'organization?': 'string',
  phone: 'string',
})

export type Contact = typeof ContactSchema.infer

export const BillToSchema = type({
  contact: ContactSchema,
  'taxId?': type('string').describe(
    'Tax id used for calculating the tax the customer is required to pay',
  ),
})

export type BillTo = typeof BillToSchema.infer

export const ErrorFieldSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'message?': type('string').describe(
    'Human-readable, English description of the problem with the contents of the field',
  ),
  path: type('string').describe(
    "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  ),
  'pathRelated?': type('string').describe(
    'JSONPath referring to a field containing an error, which is referenced by `path`',
  ),
})

export type ErrorField = typeof ErrorFieldSchema.infer

export const ErrorSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
})

export type Error = typeof ErrorSchema.infer

export const ErrorLimitSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
  retryAfterSec: type('number.integer').describe(
    'Number of seconds to wait before attempting a similar request',
  ),
})

export type ErrorLimit = typeof ErrorLimitSchema.infer

export const OrderFeeSchema = type({
  'icann?': type('number.integer').describe('Domain registration transaction fee charged by ICANN'),
  total: type('number.integer').describe('Sum of all fees'),
})

export type OrderFee = typeof OrderFeeSchema.infer

export const LineItemPricingSchema = type({
  discount: type('number.integer').describe(
    'Discount off of sale price for given `quantity` and `period` <pre>`discount` = `sale` - `subtotal`</pre>',
  ),
  fees: OrderFeeSchema,
  list: type('number.integer').describe('List price for given `quantity` and `period`'),
  sale: type('number.integer').describe('Actual price for the current product'),
  savings: type('number.integer').describe(
    'Savings off of list price for given `quantity` and `period` <pre>`savings` = `list` - `subtotal`</pre>',
  ),
  subtotal: type('number.integer').describe(
    'Price with any discounts and without taxes or fees for given `quantity` and `period`',
  ),
  taxes: type('number.integer').describe('Taxes for given `quantity` and `period`'),
  unit: type({}).describe('Pricing for a single unit of the given item'),
})

export type LineItemPricing = typeof LineItemPricingSchema.infer

export const LineItemTaxCollectorSchema = type({
  taxCollectorId: type('number.integer').describe('Unique identifier for the company'),
})

export type LineItemTaxCollector = typeof LineItemTaxCollectorSchema.infer

export const LineItemSchema = type({
  'domains?': type('string[]').describe(
    'A collection of domain names purchased if the current product is domain',
  ),
  label: type('string').describe('Human readable description of the current product'),
  'period?': 'number',
  'periodUnit?': type("'MONTH' | 'QUARTER' | 'SEMI_ANNUAL' | 'YEAR' | 'ONE_TIME'").describe(
    'The unit of time that periodCount is measured in',
  ),
  'pfid?': type('number.integer').describe('Unique identifier of the current product'),
  pricing: LineItemPricingSchema,
  quantity: type('number.integer').describe(
    'Number of the current product included in the specified order',
  ),
  'taxCollector?': LineItemTaxCollectorSchema,
})

export type LineItem = typeof LineItemSchema.infer

export const LineItemPricingTaxDetailSchema = type({
  'amount?': type('number.integer').describe('Tax amount'),
  'rate?': 'number',
  '': 'unknown',
})

export type LineItemPricingTaxDetail = typeof LineItemPricingTaxDetailSchema.infer

export const LineItemSummarySchema = type({
  label: type('string').describe('Product label of the current line item'),
})

export type LineItemSummary = typeof LineItemSummarySchema.infer

export const LineItemUnitPricingSchema = type({
  discount: type('number.integer').describe(
    'Discount without consideration of `quantity` and `period`',
  ),
  fees: OrderFeeSchema,
  list: type('number.integer').describe(
    'List price without consideration of `quantity` and `period`',
  ),
  sale: type('number.integer').describe(
    'Sale price without consideration of `quantity` and `period`',
  ),
  savings: type('number.integer').describe(
    'Savings without consideration of `quantity` and `period`',
  ),
  taxes: type('number.integer').describe('Taxes without consideration of `quantity` and `period`'),
})

export type LineItemUnitPricing = typeof LineItemUnitPricingSchema.infer

export const PaymentSchema = type({
  amount: type('number.integer').describe('Amount paid by the current payment'),
  category: type(
    "'CREDIT_CARD' | 'PAYPAL' | 'ACH' | 'GIFT_CARD' | 'IN_STORE_CREDIT' | 'PREPAID'",
  ).describe(
    'The category of payment method used at the time of purchase.\nMost common values are listed in the enum.',
  ),
  paymentProfileId: type('string').describe(
    'Unique identifier of the payment profile used by current payment',
  ),
  'subcategory?': type(
    "'CHECKING_PERSONAL' | 'CHECKING_BUSINESS' | 'VISA' | 'MASTER_CARD' | 'AMEX' | 'JCB' | 'UNIONPAY'",
  ).describe(
    'The subcategory of payment method used at the time of purchase.\n This field is only set for certain payment categories, such as ACH and CREDIT_CARD.\nMost common values are listed in the enum.',
  ),
})

export type Payment = typeof PaymentSchema.infer

export const OrderPricingSchema = type({
  discount: type('number.integer').describe('Discount from promotional pricing'),
  fees: OrderFeeSchema,
  'id?': 'number',
  list: type('number.integer').describe('Sum of list prices for the entire cart'),
  savings: type('number.integer').describe(
    'Savings off of list price <pre>`savings` = `list` - `subtotal`</pre>',
  ),
  subtotal: type('number.integer').describe('Price with `discount` and without taxes or fees'),
  'taxDetails?': type(LineItemPricingTaxDetailSchema)
    .array()
    .describe('A collection of line item tax details'),
  taxes: type('number.integer').describe('Taxes for the entire cart'),
  total: type('number.integer').describe(
    'Price the customer pays <pre>`total` = `subtotal` + `taxes` + `fees.total`</pre>',
  ),
})

export type OrderPricing = typeof OrderPricingSchema.infer

export const OrderSchema = type({
  billTo: BillToSchema,
  createdAt: type('string').describe('Date and time when the current order is created on'),
  currency: type('string').describe('Currency in which the order has been placed'),
  items: type(LineItemSchema).array(),
  orderId: type('string').describe('Unique identifier of current order'),
  'parentOrderId?': type('string').describe(
    "Unique identifier of the parent order. All refund/chargeback orders are tied to the original order.\nThe orginal order's `orderId` is the `parentOrderId` of refund/chargeback orders",
  ),
  payments: type(PaymentSchema).array(),
  pricing: OrderPricingSchema,
})

export type Order = typeof OrderSchema.infer

export const OrderSummaryPricingSchema = type({
  total: type('string').describe(
    'Total amount charged for the current order. Negative for Refund and Chargeback',
  ),
})

export type OrderSummaryPricing = typeof OrderSummaryPricingSchema.infer

export const OrderSummarySchema = type({
  createdAt: type('string').describe('Date and time when the current order was created'),
  currency: type('string').describe('Currency in which the order was placed'),
  items: type(LineItemSummarySchema)
    .array()
    .describe('Sets of two or more line items in current order'),
  orderId: type('string').describe('Unique identifier of the current order'),
  'parentOrderId?': type('string').describe(
    "Unique identifier of the parent order. All refund/chargeback orders are tied to the original order.\nThe orginal order's `orderId` is the `parentOrderId` of refund/chargeback orders",
  ),
  pricing: OrderSummaryPricingSchema,
})

export type OrderSummary = typeof OrderSummarySchema.infer

export const PaginationSchema = type({
  'first?': type('string').describe('URI to access the first page'),
  'last?': type('string').describe('URI to access the last page'),
  'next?': type('string').describe('URI to access the next page'),
  'previous?': type('string').describe('URI to access the previous page'),
  'total?': type('number.integer').describe('Number of records available'),
})

export type Pagination = typeof PaginationSchema.infer

export const OrderListSchema = type({
  orders: type(OrderSummarySchema).array().describe('A collection of orders'),
  pagination: PaginationSchema,
})

export type OrderList = typeof OrderListSchema.infer

export const getV1OrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'periodStart?': 'string',
      'periodEnd?': 'string',
      'domain?': 'string',
      'productGroupId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'paymentProfileId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parentOrderId?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'sort?':
        "'createdAt' | '-createdAt' | 'orderId' | '-orderId' | 'pricing.total' | '-pricing.total'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-shopper-id?': 'string', 'x-market-id?': 'string' })['~standard'],
  },
  response: { '~standard': OrderListSchema['~standard'] },
})

export const getV1OrdersOrderIdHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-shopper-id?': 'string', 'x-market-id?': 'string' })['~standard'],
  },
  response: { '~standard': OrderSchema['~standard'] },
})
