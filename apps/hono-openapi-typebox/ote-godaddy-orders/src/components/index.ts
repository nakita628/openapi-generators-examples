import { Type, type Static } from 'typebox'

export const AddressSchema = Type.Object(
  {
    address1: Type.String(),
    address2: Type.Optional(Type.String()),
    city: Type.String(),
    country: Type.Optional(
      Type.Union(
        [
          Type.Literal('AC'),
          Type.Literal('AD'),
          Type.Literal('AE'),
          Type.Literal('AF'),
          Type.Literal('AG'),
          Type.Literal('AI'),
          Type.Literal('AL'),
          Type.Literal('AM'),
          Type.Literal('AO'),
          Type.Literal('AQ'),
          Type.Literal('AR'),
          Type.Literal('AS'),
          Type.Literal('AT'),
          Type.Literal('AU'),
          Type.Literal('AW'),
          Type.Literal('AX'),
          Type.Literal('AZ'),
          Type.Literal('BA'),
          Type.Literal('BB'),
          Type.Literal('BD'),
          Type.Literal('BE'),
          Type.Literal('BF'),
          Type.Literal('BG'),
          Type.Literal('BH'),
          Type.Literal('BI'),
          Type.Literal('BJ'),
          Type.Literal('BM'),
          Type.Literal('BN'),
          Type.Literal('BO'),
          Type.Literal('BQ'),
          Type.Literal('BR'),
          Type.Literal('BS'),
          Type.Literal('BT'),
          Type.Literal('BV'),
          Type.Literal('BW'),
          Type.Literal('BY'),
          Type.Literal('BZ'),
          Type.Literal('CA'),
          Type.Literal('CC'),
          Type.Literal('CD'),
          Type.Literal('CF'),
          Type.Literal('CG'),
          Type.Literal('CH'),
          Type.Literal('CI'),
          Type.Literal('CK'),
          Type.Literal('CL'),
          Type.Literal('CM'),
          Type.Literal('CN'),
          Type.Literal('CO'),
          Type.Literal('CR'),
          Type.Literal('CV'),
          Type.Literal('CW'),
          Type.Literal('CX'),
          Type.Literal('CY'),
          Type.Literal('CZ'),
          Type.Literal('DE'),
          Type.Literal('DJ'),
          Type.Literal('DK'),
          Type.Literal('DM'),
          Type.Literal('DO'),
          Type.Literal('DZ'),
          Type.Literal('EC'),
          Type.Literal('EE'),
          Type.Literal('EG'),
          Type.Literal('EH'),
          Type.Literal('ER'),
          Type.Literal('ES'),
          Type.Literal('ET'),
          Type.Literal('FI'),
          Type.Literal('FJ'),
          Type.Literal('FK'),
          Type.Literal('FM'),
          Type.Literal('FO'),
          Type.Literal('FR'),
          Type.Literal('GA'),
          Type.Literal('GB'),
          Type.Literal('GD'),
          Type.Literal('GE'),
          Type.Literal('GF'),
          Type.Literal('GG'),
          Type.Literal('GH'),
          Type.Literal('GI'),
          Type.Literal('GL'),
          Type.Literal('GM'),
          Type.Literal('GN'),
          Type.Literal('GP'),
          Type.Literal('GQ'),
          Type.Literal('GR'),
          Type.Literal('GS'),
          Type.Literal('GT'),
          Type.Literal('GU'),
          Type.Literal('GW'),
          Type.Literal('GY'),
          Type.Literal('HK'),
          Type.Literal('HM'),
          Type.Literal('HN'),
          Type.Literal('HR'),
          Type.Literal('HT'),
          Type.Literal('HU'),
          Type.Literal('ID'),
          Type.Literal('IE'),
          Type.Literal('IL'),
          Type.Literal('IM'),
          Type.Literal('IN'),
          Type.Literal('IO'),
          Type.Literal('IQ'),
          Type.Literal('IS'),
          Type.Literal('IT'),
          Type.Literal('JE'),
          Type.Literal('JM'),
          Type.Literal('JO'),
          Type.Literal('JP'),
          Type.Literal('KE'),
          Type.Literal('KG'),
          Type.Literal('KH'),
          Type.Literal('KI'),
          Type.Literal('KM'),
          Type.Literal('KN'),
          Type.Literal('KR'),
          Type.Literal('KV'),
          Type.Literal('KW'),
          Type.Literal('KY'),
          Type.Literal('KZ'),
          Type.Literal('LA'),
          Type.Literal('LB'),
          Type.Literal('LC'),
          Type.Literal('LI'),
          Type.Literal('LK'),
          Type.Literal('LR'),
          Type.Literal('LS'),
          Type.Literal('LT'),
          Type.Literal('LU'),
          Type.Literal('LV'),
          Type.Literal('LY'),
          Type.Literal('MA'),
          Type.Literal('MC'),
          Type.Literal('MD'),
          Type.Literal('ME'),
          Type.Literal('MG'),
          Type.Literal('MH'),
          Type.Literal('MK'),
          Type.Literal('ML'),
          Type.Literal('MM'),
          Type.Literal('MN'),
          Type.Literal('MO'),
          Type.Literal('MP'),
          Type.Literal('MQ'),
          Type.Literal('MR'),
          Type.Literal('MS'),
          Type.Literal('MT'),
          Type.Literal('MU'),
          Type.Literal('MV'),
          Type.Literal('MW'),
          Type.Literal('MX'),
          Type.Literal('MY'),
          Type.Literal('MZ'),
          Type.Literal('NA'),
          Type.Literal('NC'),
          Type.Literal('NE'),
          Type.Literal('NF'),
          Type.Literal('NG'),
          Type.Literal('NI'),
          Type.Literal('NL'),
          Type.Literal('NO'),
          Type.Literal('NP'),
          Type.Literal('NR'),
          Type.Literal('NU'),
          Type.Literal('NZ'),
          Type.Literal('OM'),
          Type.Literal('PA'),
          Type.Literal('PE'),
          Type.Literal('PF'),
          Type.Literal('PG'),
          Type.Literal('PH'),
          Type.Literal('PK'),
          Type.Literal('PL'),
          Type.Literal('PM'),
          Type.Literal('PN'),
          Type.Literal('PR'),
          Type.Literal('PS'),
          Type.Literal('PT'),
          Type.Literal('PW'),
          Type.Literal('PY'),
          Type.Literal('QA'),
          Type.Literal('RE'),
          Type.Literal('RO'),
          Type.Literal('RS'),
          Type.Literal('RU'),
          Type.Literal('RW'),
          Type.Literal('SA'),
          Type.Literal('SB'),
          Type.Literal('SC'),
          Type.Literal('SE'),
          Type.Literal('SG'),
          Type.Literal('SH'),
          Type.Literal('SI'),
          Type.Literal('SJ'),
          Type.Literal('SK'),
          Type.Literal('SL'),
          Type.Literal('SM'),
          Type.Literal('SN'),
          Type.Literal('SO'),
          Type.Literal('SR'),
          Type.Literal('ST'),
          Type.Literal('SV'),
          Type.Literal('SX'),
          Type.Literal('SZ'),
          Type.Literal('TC'),
          Type.Literal('TD'),
          Type.Literal('TF'),
          Type.Literal('TG'),
          Type.Literal('TH'),
          Type.Literal('TJ'),
          Type.Literal('TK'),
          Type.Literal('TL'),
          Type.Literal('TM'),
          Type.Literal('TN'),
          Type.Literal('TO'),
          Type.Literal('TP'),
          Type.Literal('TR'),
          Type.Literal('TT'),
          Type.Literal('TV'),
          Type.Literal('TW'),
          Type.Literal('TZ'),
          Type.Literal('UA'),
          Type.Literal('UG'),
          Type.Literal('UM'),
          Type.Literal('US'),
          Type.Literal('UY'),
          Type.Literal('UZ'),
          Type.Literal('VA'),
          Type.Literal('VC'),
          Type.Literal('VE'),
          Type.Literal('VG'),
          Type.Literal('VI'),
          Type.Literal('VN'),
          Type.Literal('VU'),
          Type.Literal('WF'),
          Type.Literal('WS'),
          Type.Literal('YE'),
          Type.Literal('YT'),
          Type.Literal('ZA'),
          Type.Literal('ZM'),
          Type.Literal('ZW'),
        ],
        {
          description:
            "Two-letter ISO country code to be used as a hint for target region<br/><br/>\nNOTE: These are sample values, there are many\n<a href='http://www.iso.org/iso/country_codes.htm'>more</a>",
          default: 'US',
        },
      ),
    ),
    postalCode: Type.String({ description: 'Postal or zip code' }),
    state: Type.String({ description: 'State or province or territory' }),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const ContactSchema = Type.Object(
  {
    addressMailing: AddressSchema,
    email: Type.String({ format: 'email' }),
    fax: Type.Optional(Type.String()),
    jobTitle: Type.Optional(Type.String()),
    nameFirst: Type.String(),
    nameLast: Type.String(),
    nameMiddle: Type.Optional(Type.String()),
    organization: Type.Optional(Type.String()),
    phone: Type.String(),
  },
  { ref: 'Contact' },
)

export type Contact = Static<typeof ContactSchema>

export const BillToSchema = Type.Object(
  {
    contact: ContactSchema,
    taxId: Type.Optional(
      Type.String({
        description: 'Tax id used for calculating the tax the customer is required to pay',
      }),
    ),
  },
  { ref: 'BillTo' },
)

export type BillTo = Static<typeof BillToSchema>

export const ErrorFieldSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    message: Type.Optional(
      Type.String({
        description:
          'Human-readable, English description of the problem with the contents of the field',
      }),
    ),
    path: Type.String({
      description:
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    }),
    pathRelated: Type.Optional(
      Type.String({
        description:
          'JSONPath referring to a field containing an error, which is referenced by `path`',
      }),
    ),
  },
  { ref: 'ErrorField' },
)

export type ErrorField = Static<typeof ErrorFieldSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorLimitSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
    retryAfterSec: Type.Integer({
      description: 'Number of seconds to wait before attempting a similar request',
    }),
  },
  { ref: 'ErrorLimit' },
)

export type ErrorLimit = Static<typeof ErrorLimitSchema>

export const OrderFeeSchema = Type.Object(
  {
    icann: Type.Optional(
      Type.Integer({ description: 'Domain registration transaction fee charged by ICANN' }),
    ),
    total: Type.Integer({ description: 'Sum of all fees' }),
  },
  { ref: 'OrderFee' },
)

export type OrderFee = Static<typeof OrderFeeSchema>

export const LineItemPricingSchema = Type.Object(
  {
    discount: Type.Integer({
      description:
        'Discount off of sale price for given `quantity` and `period` <pre>`discount` = `sale` - `subtotal`</pre>',
    }),
    fees: OrderFeeSchema,
    list: Type.Integer({ description: 'List price for given `quantity` and `period`' }),
    sale: Type.Integer({ description: 'Actual price for the current product' }),
    savings: Type.Integer({
      description:
        'Savings off of list price for given `quantity` and `period` <pre>`savings` = `list` - `subtotal`</pre>',
    }),
    subtotal: Type.Integer({
      description:
        'Price with any discounts and without taxes or fees for given `quantity` and `period`',
    }),
    taxes: Type.Integer({ description: 'Taxes for given `quantity` and `period`' }),
    unit: Type.Object({}, { description: 'Pricing for a single unit of the given item' }),
  },
  { ref: 'LineItemPricing' },
)

export type LineItemPricing = Static<typeof LineItemPricingSchema>

export const LineItemTaxCollectorSchema = Type.Object(
  { taxCollectorId: Type.Integer({ description: 'Unique identifier for the company' }) },
  { ref: 'LineItemTaxCollector' },
)

export type LineItemTaxCollector = Static<typeof LineItemTaxCollectorSchema>

export const LineItemSchema = Type.Object(
  {
    domains: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A collection of domain names purchased if the current product is domain',
      }),
    ),
    label: Type.String({ description: 'Human readable description of the current product' }),
    period: Type.Optional(Type.Number({ default: 1 })),
    periodUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('MONTH'),
          Type.Literal('QUARTER'),
          Type.Literal('SEMI_ANNUAL'),
          Type.Literal('YEAR'),
          Type.Literal('ONE_TIME'),
        ],
        { description: 'The unit of time that periodCount is measured in', default: 'MONTH' },
      ),
    ),
    pfid: Type.Optional(Type.Integer({ description: 'Unique identifier of the current product' })),
    pricing: LineItemPricingSchema,
    quantity: Type.Integer({
      description: 'Number of the current product included in the specified order',
    }),
    taxCollector: Type.Optional(LineItemTaxCollectorSchema),
  },
  { ref: 'LineItem' },
)

export type LineItem = Static<typeof LineItemSchema>

export const LineItemPricingTaxDetailSchema = Type.Object(
  {
    amount: Type.Optional(Type.Integer({ description: 'Tax amount' })),
    rate: Type.Optional(Type.Number()),
    '': Type.Unknown(),
  },
  { ref: 'LineItemPricingTaxDetail' },
)

export type LineItemPricingTaxDetail = Static<typeof LineItemPricingTaxDetailSchema>

export const LineItemSummarySchema = Type.Object(
  { label: Type.String({ description: 'Product label of the current line item' }) },
  { ref: 'LineItemSummary' },
)

export type LineItemSummary = Static<typeof LineItemSummarySchema>

export const LineItemUnitPricingSchema = Type.Object(
  {
    discount: Type.Integer({
      description: 'Discount without consideration of `quantity` and `period`',
    }),
    fees: OrderFeeSchema,
    list: Type.Integer({
      description: 'List price without consideration of `quantity` and `period`',
    }),
    sale: Type.Integer({
      description: 'Sale price without consideration of `quantity` and `period`',
    }),
    savings: Type.Integer({
      description: 'Savings without consideration of `quantity` and `period`',
    }),
    taxes: Type.Integer({ description: 'Taxes without consideration of `quantity` and `period`' }),
  },
  { ref: 'LineItemUnitPricing' },
)

export type LineItemUnitPricing = Static<typeof LineItemUnitPricingSchema>

export const PaymentSchema = Type.Object(
  {
    amount: Type.Integer({ description: 'Amount paid by the current payment' }),
    category: Type.Union(
      [
        Type.Literal('CREDIT_CARD'),
        Type.Literal('PAYPAL'),
        Type.Literal('ACH'),
        Type.Literal('GIFT_CARD'),
        Type.Literal('IN_STORE_CREDIT'),
        Type.Literal('PREPAID'),
      ],
      {
        description:
          'The category of payment method used at the time of purchase.\nMost common values are listed in the enum.',
      },
    ),
    paymentProfileId: Type.String({
      description: 'Unique identifier of the payment profile used by current payment',
    }),
    subcategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHECKING_PERSONAL'),
          Type.Literal('CHECKING_BUSINESS'),
          Type.Literal('VISA'),
          Type.Literal('MASTER_CARD'),
          Type.Literal('AMEX'),
          Type.Literal('JCB'),
          Type.Literal('UNIONPAY'),
        ],
        {
          description:
            'The subcategory of payment method used at the time of purchase.\n This field is only set for certain payment categories, such as ACH and CREDIT_CARD.\nMost common values are listed in the enum.',
        },
      ),
    ),
  },
  { ref: 'Payment' },
)

export type Payment = Static<typeof PaymentSchema>

export const OrderPricingSchema = Type.Object(
  {
    discount: Type.Integer({ description: 'Discount from promotional pricing' }),
    fees: OrderFeeSchema,
    id: Type.Optional(Type.Number()),
    list: Type.Integer({ description: 'Sum of list prices for the entire cart' }),
    savings: Type.Integer({
      description: 'Savings off of list price <pre>`savings` = `list` - `subtotal`</pre>',
    }),
    subtotal: Type.Integer({ description: 'Price with `discount` and without taxes or fees' }),
    taxDetails: Type.Optional(
      Type.Array(LineItemPricingTaxDetailSchema, {
        description: 'A collection of line item tax details',
      }),
    ),
    taxes: Type.Integer({ description: 'Taxes for the entire cart' }),
    total: Type.Integer({
      description:
        'Price the customer pays <pre>`total` = `subtotal` + `taxes` + `fees.total`</pre>',
    }),
  },
  { ref: 'OrderPricing' },
)

export type OrderPricing = Static<typeof OrderPricingSchema>

export const OrderSchema = Type.Object(
  {
    billTo: BillToSchema,
    createdAt: Type.String({ description: 'Date and time when the current order is created on' }),
    currency: Type.String({ description: 'Currency in which the order has been placed' }),
    items: Type.Array(LineItemSchema),
    orderId: Type.String({ description: 'Unique identifier of current order' }),
    parentOrderId: Type.Optional(
      Type.String({
        description:
          "Unique identifier of the parent order. All refund/chargeback orders are tied to the original order.\nThe orginal order's `orderId` is the `parentOrderId` of refund/chargeback orders",
      }),
    ),
    payments: Type.Array(PaymentSchema),
    pricing: OrderPricingSchema,
  },
  { ref: 'Order' },
)

export type Order = Static<typeof OrderSchema>

export const OrderSummaryPricingSchema = Type.Object(
  {
    total: Type.String({
      description: 'Total amount charged for the current order. Negative for Refund and Chargeback',
    }),
  },
  { ref: 'OrderSummaryPricing' },
)

export type OrderSummaryPricing = Static<typeof OrderSummaryPricingSchema>

export const OrderSummarySchema = Type.Object(
  {
    createdAt: Type.String({ description: 'Date and time when the current order was created' }),
    currency: Type.String({ description: 'Currency in which the order was placed' }),
    items: Type.Array(LineItemSummarySchema, {
      description: 'Sets of two or more line items in current order',
    }),
    orderId: Type.String({ description: 'Unique identifier of the current order' }),
    parentOrderId: Type.Optional(
      Type.String({
        description:
          "Unique identifier of the parent order. All refund/chargeback orders are tied to the original order.\nThe orginal order's `orderId` is the `parentOrderId` of refund/chargeback orders",
      }),
    ),
    pricing: OrderSummaryPricingSchema,
  },
  { ref: 'OrderSummary' },
)

export type OrderSummary = Static<typeof OrderSummarySchema>

export const PaginationSchema = Type.Object(
  {
    first: Type.Optional(Type.String({ description: 'URI to access the first page' })),
    last: Type.Optional(Type.String({ description: 'URI to access the last page' })),
    next: Type.Optional(Type.String({ description: 'URI to access the next page' })),
    previous: Type.Optional(Type.String({ description: 'URI to access the previous page' })),
    total: Type.Optional(Type.Integer({ description: 'Number of records available' })),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const OrderListSchema = Type.Object(
  {
    orders: Type.Array(OrderSummarySchema, { description: 'A collection of orders' }),
    pagination: PaginationSchema,
  },
  { ref: 'OrderList' },
)

export type OrderList = Static<typeof OrderListSchema>
