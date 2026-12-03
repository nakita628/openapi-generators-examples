import * as z from 'zod'

export const AddressSchema = z
  .object({
    address1: z.string(),
    address2: z.string().exactOptional(),
    city: z.string(),
    country: z
      .enum([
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
      .default('US')
      .meta({
        description:
          "Two-letter ISO country code to be used as a hint for target region<br/><br/>\nNOTE: These are sample values, there are many\n<a href='http://www.iso.org/iso/country_codes.htm'>more</a>",
      }),
    postalCode: z.string().meta({ description: 'Postal or zip code' }),
    state: z.string().meta({ description: 'State or province or territory' }),
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const ContactSchema = z
  .object({
    addressMailing: AddressSchema,
    email: z.email(),
    fax: z.string().exactOptional(),
    jobTitle: z.string().exactOptional(),
    nameFirst: z.string(),
    nameLast: z.string(),
    nameMiddle: z.string().exactOptional(),
    organization: z.string().exactOptional(),
    phone: z.string(),
  })
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

export const BillToSchema = z
  .object({
    contact: ContactSchema,
    taxId: z
      .string()
      .meta({ description: 'Tax id used for calculating the tax the customer is required to pay' })
      .exactOptional(),
  })
  .meta({ ref: 'BillTo' })

export type BillTo = z.infer<typeof BillToSchema>

export const ErrorFieldSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'Short identifier for the error, suitable for indicating the specific error within client code',
      }),
    message: z
      .string()
      .meta({
        description:
          'Human-readable, English description of the problem with the contents of the field',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
      }),
    pathRelated: z
      .string()
      .meta({
        description:
          'JSONPath referring to a field containing an error, which is referenced by `path`',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorField' })

export type ErrorField = z.infer<typeof ErrorFieldSchema>

export const ErrorSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'Short identifier for the error, suitable for indicating the specific error within client code',
      }),
    fields: z
      .array(ErrorFieldSchema)
      .meta({
        description: 'List of the specific fields, and the errors found with their contents',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Human-readable, English description of the error' })
      .exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorLimitSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'Short identifier for the error, suitable for indicating the specific error within client code',
      }),
    fields: z
      .array(ErrorFieldSchema)
      .meta({
        description: 'List of the specific fields, and the errors found with their contents',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Human-readable, English description of the error' })
      .exactOptional(),
    retryAfterSec: z
      .int()
      .meta({ description: 'Number of seconds to wait before attempting a similar request' }),
  })
  .meta({ ref: 'ErrorLimit' })

export type ErrorLimit = z.infer<typeof ErrorLimitSchema>

export const OrderFeeSchema = z
  .object({
    icann: z
      .int()
      .meta({ description: 'Domain registration transaction fee charged by ICANN' })
      .exactOptional(),
    total: z.int().meta({ description: 'Sum of all fees' }),
  })
  .meta({ ref: 'OrderFee' })

export type OrderFee = z.infer<typeof OrderFeeSchema>

export const LineItemPricingSchema = z
  .object({
    discount: z
      .int()
      .meta({
        description:
          'Discount off of sale price for given `quantity` and `period` <pre>`discount` = `sale` - `subtotal`</pre>',
      }),
    fees: OrderFeeSchema,
    list: z.int().meta({ description: 'List price for given `quantity` and `period`' }),
    sale: z.int().meta({ description: 'Actual price for the current product' }),
    savings: z
      .int()
      .meta({
        description:
          'Savings off of list price for given `quantity` and `period` <pre>`savings` = `list` - `subtotal`</pre>',
      }),
    subtotal: z
      .int()
      .meta({
        description:
          'Price with any discounts and without taxes or fees for given `quantity` and `period`',
      }),
    taxes: z.int().meta({ description: 'Taxes for given `quantity` and `period`' }),
    unit: z.object({}).meta({ description: 'Pricing for a single unit of the given item' }),
  })
  .meta({ ref: 'LineItemPricing' })

export type LineItemPricing = z.infer<typeof LineItemPricingSchema>

export const LineItemTaxCollectorSchema = z
  .object({ taxCollectorId: z.int().meta({ description: 'Unique identifier for the company' }) })
  .meta({ ref: 'LineItemTaxCollector' })

export type LineItemTaxCollector = z.infer<typeof LineItemTaxCollectorSchema>

export const LineItemSchema = z
  .object({
    domains: z
      .array(z.string())
      .meta({
        description: 'A collection of domain names purchased if the current product is domain',
      })
      .exactOptional(),
    label: z.string().meta({ description: 'Human readable description of the current product' }),
    period: z.number().default(1).exactOptional(),
    periodUnit: z
      .enum(['MONTH', 'QUARTER', 'SEMI_ANNUAL', 'YEAR', 'ONE_TIME'])
      .default('MONTH')
      .meta({ description: 'The unit of time that periodCount is measured in' })
      .exactOptional(),
    pfid: z.int().meta({ description: 'Unique identifier of the current product' }).exactOptional(),
    pricing: LineItemPricingSchema,
    quantity: z
      .int()
      .meta({ description: 'Number of the current product included in the specified order' }),
    taxCollector: LineItemTaxCollectorSchema.exactOptional(),
  })
  .meta({ ref: 'LineItem' })

export type LineItem = z.infer<typeof LineItemSchema>

export const LineItemPricingTaxDetailSchema = z
  .looseObject({
    amount: z.int().meta({ description: 'Tax amount' }).exactOptional(),
    rate: z.number().exactOptional(),
  })
  .refine((val) => [''].every((key) => key in val))
  .meta({ ref: 'LineItemPricingTaxDetail' })

export type LineItemPricingTaxDetail = z.infer<typeof LineItemPricingTaxDetailSchema>

export const LineItemSummarySchema = z
  .object({ label: z.string().meta({ description: 'Product label of the current line item' }) })
  .meta({ ref: 'LineItemSummary' })

export type LineItemSummary = z.infer<typeof LineItemSummarySchema>

export const LineItemUnitPricingSchema = z
  .object({
    discount: z
      .int()
      .meta({ description: 'Discount without consideration of `quantity` and `period`' }),
    fees: OrderFeeSchema,
    list: z
      .int()
      .meta({ description: 'List price without consideration of `quantity` and `period`' }),
    sale: z
      .int()
      .meta({ description: 'Sale price without consideration of `quantity` and `period`' }),
    savings: z
      .int()
      .meta({ description: 'Savings without consideration of `quantity` and `period`' }),
    taxes: z.int().meta({ description: 'Taxes without consideration of `quantity` and `period`' }),
  })
  .meta({ ref: 'LineItemUnitPricing' })

export type LineItemUnitPricing = z.infer<typeof LineItemUnitPricingSchema>

export const PaymentSchema = z
  .object({
    amount: z.int().meta({ description: 'Amount paid by the current payment' }),
    category: z
      .enum(['CREDIT_CARD', 'PAYPAL', 'ACH', 'GIFT_CARD', 'IN_STORE_CREDIT', 'PREPAID'])
      .meta({
        description:
          'The category of payment method used at the time of purchase.\nMost common values are listed in the enum.',
      }),
    paymentProfileId: z
      .string()
      .meta({ description: 'Unique identifier of the payment profile used by current payment' }),
    subcategory: z
      .enum([
        'CHECKING_PERSONAL',
        'CHECKING_BUSINESS',
        'VISA',
        'MASTER_CARD',
        'AMEX',
        'JCB',
        'UNIONPAY',
      ])
      .meta({
        description:
          'The subcategory of payment method used at the time of purchase.\n This field is only set for certain payment categories, such as ACH and CREDIT_CARD.\nMost common values are listed in the enum.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Payment' })

export type Payment = z.infer<typeof PaymentSchema>

export const OrderPricingSchema = z
  .object({
    discount: z.int().meta({ description: 'Discount from promotional pricing' }),
    fees: OrderFeeSchema,
    id: z.number().exactOptional(),
    list: z.int().meta({ description: 'Sum of list prices for the entire cart' }),
    savings: z
      .int()
      .meta({
        description: 'Savings off of list price <pre>`savings` = `list` - `subtotal`</pre>',
      }),
    subtotal: z.int().meta({ description: 'Price with `discount` and without taxes or fees' }),
    taxDetails: z
      .array(LineItemPricingTaxDetailSchema)
      .meta({ description: 'A collection of line item tax details' })
      .exactOptional(),
    taxes: z.int().meta({ description: 'Taxes for the entire cart' }),
    total: z
      .int()
      .meta({
        description:
          'Price the customer pays <pre>`total` = `subtotal` + `taxes` + `fees.total`</pre>',
      }),
  })
  .meta({ ref: 'OrderPricing' })

export type OrderPricing = z.infer<typeof OrderPricingSchema>

export const OrderSchema = z
  .object({
    billTo: BillToSchema,
    createdAt: z
      .string()
      .meta({ description: 'Date and time when the current order is created on' }),
    currency: z.string().meta({ description: 'Currency in which the order has been placed' }),
    items: z.array(LineItemSchema),
    orderId: z.string().meta({ description: 'Unique identifier of current order' }),
    parentOrderId: z
      .string()
      .meta({
        description:
          "Unique identifier of the parent order. All refund/chargeback orders are tied to the original order.\nThe orginal order's `orderId` is the `parentOrderId` of refund/chargeback orders",
      })
      .exactOptional(),
    payments: z.array(PaymentSchema),
    pricing: OrderPricingSchema,
  })
  .meta({ ref: 'Order' })

export type Order = z.infer<typeof OrderSchema>

export const OrderSummaryPricingSchema = z
  .object({
    total: z
      .string()
      .meta({
        description:
          'Total amount charged for the current order. Negative for Refund and Chargeback',
      }),
  })
  .meta({ ref: 'OrderSummaryPricing' })

export type OrderSummaryPricing = z.infer<typeof OrderSummaryPricingSchema>

export const OrderSummarySchema = z
  .object({
    createdAt: z.string().meta({ description: 'Date and time when the current order was created' }),
    currency: z.string().meta({ description: 'Currency in which the order was placed' }),
    items: z
      .array(LineItemSummarySchema)
      .meta({ description: 'Sets of two or more line items in current order' }),
    orderId: z.string().meta({ description: 'Unique identifier of the current order' }),
    parentOrderId: z
      .string()
      .meta({
        description:
          "Unique identifier of the parent order. All refund/chargeback orders are tied to the original order.\nThe orginal order's `orderId` is the `parentOrderId` of refund/chargeback orders",
      })
      .exactOptional(),
    pricing: OrderSummaryPricingSchema,
  })
  .meta({ ref: 'OrderSummary' })

export type OrderSummary = z.infer<typeof OrderSummarySchema>

export const PaginationSchema = z
  .object({
    first: z.string().meta({ description: 'URI to access the first page' }).exactOptional(),
    last: z.string().meta({ description: 'URI to access the last page' }).exactOptional(),
    next: z.string().meta({ description: 'URI to access the next page' }).exactOptional(),
    previous: z.string().meta({ description: 'URI to access the previous page' }).exactOptional(),
    total: z.int().meta({ description: 'Number of records available' }).exactOptional(),
  })
  .meta({ ref: 'Pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const OrderListSchema = z
  .object({
    orders: z.array(OrderSummarySchema).meta({ description: 'A collection of orders' }),
    pagination: PaginationSchema,
  })
  .meta({ ref: 'OrderList' })

export type OrderList = z.infer<typeof OrderListSchema>
