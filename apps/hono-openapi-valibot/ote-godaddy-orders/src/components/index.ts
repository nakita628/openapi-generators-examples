import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.object({
    address1: v.string(),
    address2: v.optional(v.string()),
    city: v.string(),
    country: v.pipe(
      v.optional(
        v.picklist([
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
        ]),
        'US',
      ),
      v.description(
        "Two-letter ISO country code to be used as a hint for target region<br/><br/>\nNOTE: These are sample values, there are many\n<a href='http://www.iso.org/iso/country_codes.htm'>more</a>",
      ),
    ),
    postalCode: v.pipe(v.string(), v.description('Postal or zip code')),
    state: v.pipe(v.string(), v.description('State or province or territory')),
  }),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const ContactSchema = v.pipe(
  v.object({
    addressMailing: AddressSchema,
    email: v.pipe(v.string(), v.email()),
    fax: v.optional(v.string()),
    jobTitle: v.optional(v.string()),
    nameFirst: v.string(),
    nameLast: v.string(),
    nameMiddle: v.optional(v.string()),
    organization: v.optional(v.string()),
    phone: v.string(),
  }),
  v.metadata({ ref: 'Contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const BillToSchema = v.pipe(
  v.object({
    contact: ContactSchema,
    taxId: v.optional(
      v.pipe(
        v.string(),
        v.description('Tax id used for calculating the tax the customer is required to pay'),
      ),
    ),
  }),
  v.metadata({ ref: 'BillTo' }),
)

export type BillTo = v.InferOutput<typeof BillToSchema>

export const ErrorFieldSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Human-readable, English description of the problem with the contents of the field',
        ),
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
      ),
    ),
    pathRelated: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'JSONPath referring to a field containing an error, which is referenced by `path`',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ErrorField' }),
)

export type ErrorField = v.InferOutput<typeof ErrorFieldSchema>

export const ErrorSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(ErrorFieldSchema),
        v.description('List of the specific fields, and the errors found with their contents'),
      ),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('Human-readable, English description of the error')),
    ),
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorLimitSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(ErrorFieldSchema),
        v.description('List of the specific fields, and the errors found with their contents'),
      ),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('Human-readable, English description of the error')),
    ),
    retryAfterSec: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of seconds to wait before attempting a similar request'),
    ),
  }),
  v.metadata({ ref: 'ErrorLimit' }),
)

export type ErrorLimit = v.InferOutput<typeof ErrorLimitSchema>

export const OrderFeeSchema = v.pipe(
  v.object({
    icann: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Domain registration transaction fee charged by ICANN'),
      ),
    ),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Sum of all fees')),
  }),
  v.metadata({ ref: 'OrderFee' }),
)

export type OrderFee = v.InferOutput<typeof OrderFeeSchema>

export const LineItemPricingSchema = v.pipe(
  v.object({
    discount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Discount off of sale price for given `quantity` and `period` <pre>`discount` = `sale` - `subtotal`</pre>',
      ),
    ),
    fees: OrderFeeSchema,
    list: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('List price for given `quantity` and `period`'),
    ),
    sale: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Actual price for the current product'),
    ),
    savings: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Savings off of list price for given `quantity` and `period` <pre>`savings` = `list` - `subtotal`</pre>',
      ),
    ),
    subtotal: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Price with any discounts and without taxes or fees for given `quantity` and `period`',
      ),
    ),
    taxes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Taxes for given `quantity` and `period`'),
    ),
    unit: v.pipe(v.object({}), v.description('Pricing for a single unit of the given item')),
  }),
  v.metadata({ ref: 'LineItemPricing' }),
)

export type LineItemPricing = v.InferOutput<typeof LineItemPricingSchema>

export const LineItemTaxCollectorSchema = v.pipe(
  v.object({
    taxCollectorId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unique identifier for the company'),
    ),
  }),
  v.metadata({ ref: 'LineItemTaxCollector' }),
)

export type LineItemTaxCollector = v.InferOutput<typeof LineItemTaxCollectorSchema>

export const LineItemSchema = v.pipe(
  v.object({
    domains: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A collection of domain names purchased if the current product is domain'),
      ),
    ),
    label: v.pipe(v.string(), v.description('Human readable description of the current product')),
    period: v.optional(v.number(), 1),
    periodUnit: v.pipe(
      v.optional(v.picklist(['MONTH', 'QUARTER', 'SEMI_ANNUAL', 'YEAR', 'ONE_TIME']), 'MONTH'),
      v.description('The unit of time that periodCount is measured in'),
    ),
    pfid: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier of the current product'),
      ),
    ),
    pricing: LineItemPricingSchema,
    quantity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of the current product included in the specified order'),
    ),
    taxCollector: v.optional(LineItemTaxCollectorSchema),
  }),
  v.metadata({ ref: 'LineItem' }),
)

export type LineItem = v.InferOutput<typeof LineItemSchema>

export const LineItemPricingTaxDetailSchema = v.pipe(
  v.pipe(
    v.looseObject({
      amount: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Tax amount'))),
      rate: v.optional(v.number()),
    }),
    v.check((input) => [''].every((key) => key in input)),
  ),
  v.metadata({ ref: 'LineItemPricingTaxDetail' }),
)

export type LineItemPricingTaxDetail = v.InferOutput<typeof LineItemPricingTaxDetailSchema>

export const LineItemSummarySchema = v.pipe(
  v.object({ label: v.pipe(v.string(), v.description('Product label of the current line item')) }),
  v.metadata({ ref: 'LineItemSummary' }),
)

export type LineItemSummary = v.InferOutput<typeof LineItemSummarySchema>

export const LineItemUnitPricingSchema = v.pipe(
  v.object({
    discount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Discount without consideration of `quantity` and `period`'),
    ),
    fees: OrderFeeSchema,
    list: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('List price without consideration of `quantity` and `period`'),
    ),
    sale: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Sale price without consideration of `quantity` and `period`'),
    ),
    savings: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Savings without consideration of `quantity` and `period`'),
    ),
    taxes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Taxes without consideration of `quantity` and `period`'),
    ),
  }),
  v.metadata({ ref: 'LineItemUnitPricing' }),
)

export type LineItemUnitPricing = v.InferOutput<typeof LineItemUnitPricingSchema>

export const PaymentSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Amount paid by the current payment'),
    ),
    category: v.pipe(
      v.picklist(['CREDIT_CARD', 'PAYPAL', 'ACH', 'GIFT_CARD', 'IN_STORE_CREDIT', 'PREPAID']),
      v.description(
        'The category of payment method used at the time of purchase.\nMost common values are listed in the enum.',
      ),
    ),
    paymentProfileId: v.pipe(
      v.string(),
      v.description('Unique identifier of the payment profile used by current payment'),
    ),
    subcategory: v.optional(
      v.pipe(
        v.picklist([
          'CHECKING_PERSONAL',
          'CHECKING_BUSINESS',
          'VISA',
          'MASTER_CARD',
          'AMEX',
          'JCB',
          'UNIONPAY',
        ]),
        v.description(
          'The subcategory of payment method used at the time of purchase.\n This field is only set for certain payment categories, such as ACH and CREDIT_CARD.\nMost common values are listed in the enum.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Payment' }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

export const OrderPricingSchema = v.pipe(
  v.object({
    discount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Discount from promotional pricing'),
    ),
    fees: OrderFeeSchema,
    id: v.optional(v.number()),
    list: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Sum of list prices for the entire cart'),
    ),
    savings: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Savings off of list price <pre>`savings` = `list` - `subtotal`</pre>'),
    ),
    subtotal: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Price with `discount` and without taxes or fees'),
    ),
    taxDetails: v.optional(
      v.pipe(
        v.array(LineItemPricingTaxDetailSchema),
        v.description('A collection of line item tax details'),
      ),
    ),
    taxes: v.pipe(v.pipe(v.number(), v.integer()), v.description('Taxes for the entire cart')),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Price the customer pays <pre>`total` = `subtotal` + `taxes` + `fees.total`</pre>',
      ),
    ),
  }),
  v.metadata({ ref: 'OrderPricing' }),
)

export type OrderPricing = v.InferOutput<typeof OrderPricingSchema>

export const OrderSchema = v.pipe(
  v.object({
    billTo: BillToSchema,
    createdAt: v.pipe(
      v.string(),
      v.description('Date and time when the current order is created on'),
    ),
    currency: v.pipe(v.string(), v.description('Currency in which the order has been placed')),
    items: v.array(LineItemSchema),
    orderId: v.pipe(v.string(), v.description('Unique identifier of current order')),
    parentOrderId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Unique identifier of the parent order. All refund/chargeback orders are tied to the original order.\nThe orginal order's `orderId` is the `parentOrderId` of refund/chargeback orders",
        ),
      ),
    ),
    payments: v.array(PaymentSchema),
    pricing: OrderPricingSchema,
  }),
  v.metadata({ ref: 'Order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const OrderSummaryPricingSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.string(),
      v.description(
        'Total amount charged for the current order. Negative for Refund and Chargeback',
      ),
    ),
  }),
  v.metadata({ ref: 'OrderSummaryPricing' }),
)

export type OrderSummaryPricing = v.InferOutput<typeof OrderSummaryPricingSchema>

export const OrderSummarySchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.description('Date and time when the current order was created'),
    ),
    currency: v.pipe(v.string(), v.description('Currency in which the order was placed')),
    items: v.pipe(
      v.array(LineItemSummarySchema),
      v.description('Sets of two or more line items in current order'),
    ),
    orderId: v.pipe(v.string(), v.description('Unique identifier of the current order')),
    parentOrderId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Unique identifier of the parent order. All refund/chargeback orders are tied to the original order.\nThe orginal order's `orderId` is the `parentOrderId` of refund/chargeback orders",
        ),
      ),
    ),
    pricing: OrderSummaryPricingSchema,
  }),
  v.metadata({ ref: 'OrderSummary' }),
)

export type OrderSummary = v.InferOutput<typeof OrderSummarySchema>

export const PaginationSchema = v.pipe(
  v.partial(
    v.object({
      first: v.pipe(v.string(), v.description('URI to access the first page')),
      last: v.pipe(v.string(), v.description('URI to access the last page')),
      next: v.pipe(v.string(), v.description('URI to access the next page')),
      previous: v.pipe(v.string(), v.description('URI to access the previous page')),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of records available')),
    }),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const OrderListSchema = v.pipe(
  v.object({
    orders: v.pipe(v.array(OrderSummarySchema), v.description('A collection of orders')),
    pagination: PaginationSchema,
  }),
  v.metadata({ ref: 'OrderList' }),
)

export type OrderList = v.InferOutput<typeof OrderListSchema>
