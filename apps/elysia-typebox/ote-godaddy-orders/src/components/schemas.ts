import { t } from 'elysia'

export const AddressSchema = t.Object({
  address1: t.String(),
  address2: t.Optional(t.String()),
  city: t.String(),
  country: t.UnionEnum(
    [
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
    ],
    {
      description:
        "Two-letter ISO country code to be used as a hint for target region<br/><br/>\nNOTE: These are sample values, there are many\n<a href='http://www.iso.org/iso/country_codes.htm'>more</a>",
      default: 'US',
    },
  ),
  postalCode: t.String({ description: 'Postal or zip code' }),
  state: t.String({ description: 'State or province or territory' }),
})

export const ContactSchema = t.Object({
  addressMailing: AddressSchema,
  email: t.String({ format: 'email' }),
  fax: t.Optional(t.String()),
  jobTitle: t.Optional(t.String()),
  nameFirst: t.String(),
  nameLast: t.String(),
  nameMiddle: t.Optional(t.String()),
  organization: t.Optional(t.String()),
  phone: t.String(),
})

export const BillToSchema = t.Object({
  contact: ContactSchema,
  taxId: t.Optional(
    t.String({
      description: 'Tax id used for calculating the tax the customer is required to pay',
    }),
  ),
})

export const ErrorFieldSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: t.Optional(
    t.String({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: t.String({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  pathRelated: t.Optional(
    t.String({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    }),
  ),
})

export const ErrorSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
})

export const ErrorLimitSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: t.Integer({
    format: 'integer-positive',
    maximum: 9007199254740991,
    description: 'Number of seconds to wait before attempting a similar request',
  }),
})

export const OrderFeeSchema = t.Object({
  icann: t.Optional(
    t.Integer({
      format: 'currency-micro-unit',
      maximum: 9007199254740991,
      description: 'Domain registration transaction fee charged by ICANN',
    }),
  ),
  total: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Sum of all fees',
  }),
})

export const LineItemPricingSchema = t.Object({
  discount: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description:
      'Discount off of sale price for given `quantity` and `period` <pre>`discount` = `sale` - `subtotal`</pre>',
  }),
  fees: OrderFeeSchema,
  list: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'List price for given `quantity` and `period`',
  }),
  sale: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Actual price for the current product',
  }),
  savings: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description:
      'Savings off of list price for given `quantity` and `period` <pre>`savings` = `list` - `subtotal`</pre>',
  }),
  subtotal: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description:
      'Price with any discounts and without taxes or fees for given `quantity` and `period`',
  }),
  taxes: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Taxes for given `quantity` and `period`',
  }),
  unit: t.Object({}, { description: 'Pricing for a single unit of the given item' }),
})

export const LineItemTaxCollectorSchema = t.Object({
  taxCollectorId: t.Integer({
    format: 'integer-positive',
    maximum: 9007199254740991,
    description: 'Unique identifier for the company',
  }),
})

export const LineItemSchema = t.Object({
  domains: t.Optional(
    t.Array(t.String(), {
      description: 'A collection of domain names purchased if the current product is domain',
    }),
  ),
  label: t.String({ description: 'Human readable description of the current product' }),
  period: t.Optional(t.Number({ format: 'double', default: 1 })),
  periodUnit: t.Optional(
    t.UnionEnum(['MONTH', 'QUARTER', 'SEMI_ANNUAL', 'YEAR', 'ONE_TIME'], {
      description: 'The unit of time that periodCount is measured in',
      default: 'MONTH',
    }),
  ),
  pfid: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Unique identifier of the current product',
    }),
  ),
  pricing: LineItemPricingSchema,
  quantity: t.Integer({
    format: 'integer-positive',
    maximum: 9007199254740991,
    description: 'Number of the current product included in the specified order',
  }),
  taxCollector: t.Optional(LineItemTaxCollectorSchema),
})

export const LineItemPricingTaxDetailSchema = t.Object({
  amount: t.Optional(
    t.Integer({
      format: 'currency-micro-unit',
      maximum: 9007199254740991,
      description: 'Tax amount',
    }),
  ),
  rate: t.Optional(t.Number({ format: 'double' })),
})

export const LineItemSummarySchema = t.Object({
  label: t.String({ description: 'Product label of the current line item' }),
})

export const LineItemUnitPricingSchema = t.Object({
  discount: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Discount without consideration of `quantity` and `period`',
  }),
  fees: OrderFeeSchema,
  list: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'List price without consideration of `quantity` and `period`',
  }),
  sale: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Sale price without consideration of `quantity` and `period`',
  }),
  savings: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Savings without consideration of `quantity` and `period`',
  }),
  taxes: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Taxes without consideration of `quantity` and `period`',
  }),
})

export const PaymentSchema = t.Object({
  amount: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Amount paid by the current payment',
  }),
  category: t.UnionEnum(
    ['CREDIT_CARD', 'PAYPAL', 'ACH', 'GIFT_CARD', 'IN_STORE_CREDIT', 'PREPAID'],
    {
      description:
        'The category of payment method used at the time of purchase.\nMost common values are listed in the enum.',
      default: undefined,
    },
  ),
  paymentProfileId: t.String({
    description: 'Unique identifier of the payment profile used by current payment',
  }),
  subcategory: t.Optional(
    t.UnionEnum(
      ['CHECKING_PERSONAL', 'CHECKING_BUSINESS', 'VISA', 'MASTER_CARD', 'AMEX', 'JCB', 'UNIONPAY'],
      {
        description:
          'The subcategory of payment method used at the time of purchase.\n This field is only set for certain payment categories, such as ACH and CREDIT_CARD.\nMost common values are listed in the enum.',
        default: undefined,
      },
    ),
  ),
})

export const OrderPricingSchema = t.Object({
  discount: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Discount from promotional pricing',
  }),
  fees: OrderFeeSchema,
  id: t.Optional(t.Number({ format: 'double' })),
  list: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Sum of list prices for the entire cart',
  }),
  savings: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Savings off of list price <pre>`savings` = `list` - `subtotal`</pre>',
  }),
  subtotal: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Price with `discount` and without taxes or fees',
  }),
  taxDetails: t.Optional(
    t.Array(LineItemPricingTaxDetailSchema, {
      description: 'A collection of line item tax details',
    }),
  ),
  taxes: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Taxes for the entire cart',
  }),
  total: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Price the customer pays <pre>`total` = `subtotal` + `taxes` + `fees.total`</pre>',
  }),
})

export const OrderSchema = t.Object({
  billTo: BillToSchema,
  createdAt: t.String({ description: 'Date and time when the current order is created on' }),
  currency: t.String({ description: 'Currency in which the order has been placed' }),
  items: t.Array(LineItemSchema),
  orderId: t.String({ description: 'Unique identifier of current order' }),
  parentOrderId: t.Optional(
    t.String({
      description:
        "Unique identifier of the parent order. All refund/chargeback orders are tied to the original order.\nThe orginal order's `orderId` is the `parentOrderId` of refund/chargeback orders",
    }),
  ),
  payments: t.Array(PaymentSchema),
  pricing: OrderPricingSchema,
})

export const OrderSummaryPricingSchema = t.Object({
  total: t.String({
    description: 'Total amount charged for the current order. Negative for Refund and Chargeback',
  }),
})

export const OrderSummarySchema = t.Object({
  createdAt: t.String({ description: 'Date and time when the current order was created' }),
  currency: t.String({ description: 'Currency in which the order was placed' }),
  items: t.Array(LineItemSummarySchema, {
    description: 'Sets of two or more line items in current order',
  }),
  orderId: t.String({ description: 'Unique identifier of the current order' }),
  parentOrderId: t.Optional(
    t.String({
      description:
        "Unique identifier of the parent order. All refund/chargeback orders are tied to the original order.\nThe orginal order's `orderId` is the `parentOrderId` of refund/chargeback orders",
    }),
  ),
  pricing: OrderSummaryPricingSchema,
})

export const PaginationSchema = t.Object({
  first: t.Optional(t.String({ description: 'URI to access the first page' })),
  last: t.Optional(t.String({ description: 'URI to access the last page' })),
  next: t.Optional(t.String({ description: 'URI to access the next page' })),
  previous: t.Optional(t.String({ description: 'URI to access the previous page' })),
  total: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of records available' }),
  ),
})

export const OrderListSchema = t.Object({
  orders: t.Array(OrderSummarySchema, { description: 'A collection of orders' }),
  pagination: PaginationSchema,
})
