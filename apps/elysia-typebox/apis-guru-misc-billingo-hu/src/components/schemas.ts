import { t } from 'elysia'

export const CountrySchema = t.UnionEnum(
  [
    '',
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
    'BL',
    'BM',
    'BN',
    'BO',
    'BQ',
    'BR',
    'BS',
    'BT',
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
    'CU',
    'CV',
    'CW',
    'CX',
    'CY',
    'CZ',
    'DE',
    'DG',
    'DJ',
    'DK',
    'DM',
    'DO',
    'DZ',
    'EA',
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
    'HN',
    'HR',
    'HT',
    'HU',
    'IC',
    'ID',
    'IE',
    'IL',
    'IM',
    'IN',
    'IO',
    'IQ',
    'IR',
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
    'KP',
    'KR',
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
    'MF',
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
    'SD',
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
    'SS',
    'ST',
    'SV',
    'SX',
    'SY',
    'SZ',
    'TA',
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
    'XA',
    'XB',
    'XK',
    'YE',
    'YT',
    'ZA',
    'ZM',
    'ZW',
  ],
  { default: undefined },
)

export const AddressSchema = t.Object({
  address: t.String(),
  city: t.String(),
  country_code: CountrySchema,
  post_code: t.String(),
})

export const CurrencySchema = t.UnionEnum(
  [
    'AUD',
    'BGN',
    'BRL',
    'CAD',
    'CHF',
    'CNY',
    'CZK',
    'DKK',
    'EUR',
    'GBP',
    'HKD',
    'HRK',
    'HUF',
    'IDR',
    'ILS',
    'INR',
    'ISK',
    'JPY',
    'KRW',
    'LTL',
    'LVL',
    'MXN',
    'MYR',
    'NOK',
    'NZD',
    'PHP',
    'PLN',
    'RON',
    'RSD',
    'RUB',
    'SEK',
    'SGD',
    'THB',
    'TRY',
    'UAH',
    'USD',
    'ZAR',
  ],
  { default: undefined },
)

export const BankAccountSchema = t.Object({
  account_number: t.String(),
  account_number_iban: t.Optional(t.String()),
  currency: CurrencySchema,
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  name: t.String(),
  need_qr: t.Optional(t.Boolean({ default: 'false' })),
  swift: t.Optional(t.String()),
})

export const BankAccountListSchema = t.Object(
  {
    current_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(t.Array(BankAccountSchema)),
    last_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_page_url: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    prev_page_url: t.Optional(t.String()),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    description:
      'A object with a data property that contains an array of up to limit bank accounts. Each entry in the array is a separate bank account object. If no more bank accounts are available, the resulting array will be empty.',
  },
)

export const ClientErrorSchema = t.Object({ message: t.Optional(t.String()) })

export const ClientErrorResponseSchema = t.Object(
  { error: t.Optional(ClientErrorSchema) },
  {
    example: {
      error: { message: 'Authorization information (Header: %s) is missing or invalid.' },
    },
  },
)

export const ConversationRateSchema = t.Object({
  conversation_rate: t.Optional(t.Number({ format: 'float' })),
  from_currency: t.Optional(CurrencySchema),
  to_currency: t.Optional(CurrencySchema),
})

export const VatSchema = t.UnionEnum(
  [
    '0%',
    '1%',
    '10%',
    '11%',
    '12%',
    '13%',
    '14%',
    '15%',
    '16%',
    '17%',
    '18%',
    '19%',
    '2%',
    '20%',
    '21%',
    '22%',
    '23%',
    '24%',
    '25%',
    '26%',
    '27%',
    '3%',
    '4%',
    '5%',
    '6%',
    '7%',
    '8%',
    '9%',
    'AAM',
    'AM',
    'EU',
    'EUK',
    'F.AFA',
    'FAD',
    'K.AFA',
    'MAA',
    'TAM',
    'ÁKK',
    'ÁTHK',
  ],
  { default: undefined },
)

export const DocumentItemSchema = t.Object({
  gross_amount: t.Optional(t.Number({ format: 'float' })),
  name: t.Optional(t.String()),
  net_amount: t.Optional(t.Number({ format: 'float' })),
  net_unit_amount: t.Optional(t.Number({ format: 'float' })),
  product_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  quantity: t.Optional(t.Number({ format: 'float' })),
  vat: t.Optional(VatSchema),
  vat_amount: t.Optional(t.Number({ format: 'float' })),
})

export const DocumentLanguageSchema = t.UnionEnum(
  ['de', 'en', 'fr', 'hr', 'hu', 'it', 'ro', 'sk'],
  { default: undefined },
)

export const DocumentNotificationStatusSchema = t.UnionEnum(
  ['closed', 'downloaded', 'failed', 'none', 'opened', 'readed'],
  { default: undefined },
)

export const DocumentBankAccountSchema = t.Object({
  account_number: t.String(),
  account_number_iban: t.Optional(t.String()),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  name: t.String(),
  swift: t.Optional(t.String()),
})

export const DocumentOrganizationSchema = t.Object({
  address: t.Optional(AddressSchema),
  bank_account: t.Optional(DocumentBankAccountSchema),
  cash_settled: t.Optional(t.Boolean()),
  eu_tax_number: t.Optional(t.String()),
  ev_number: t.Optional(t.String()),
  name: t.Optional(t.String()),
  small_taxpayer: t.Optional(t.Boolean()),
  tax_number: t.Optional(t.String()),
})

export const PartnerUpsertSchema = t.Object({
  account_number: t.Optional(t.String()),
  address: AddressSchema,
  emails: t.Optional(t.Array(t.String())),
  general_ledger_number: t.Optional(t.String()),
  iban: t.Optional(t.String()),
  name: t.String(),
  phone: t.Optional(t.String()),
  swift: t.Optional(t.String()),
  taxcode: t.Optional(t.String()),
})

export const PartnerSchema = t.Intersect([
  PartnerUpsertSchema,
  t.Object({ id: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
])

export const PaymentMethodSchema = t.UnionEnum(
  [
    'aruhitel',
    'bankcard',
    'barion',
    'barter',
    'cash',
    'cash_on_delivery',
    'coupon',
    'elore_utalas',
    'ep_kartya',
    'kompenzacio',
    'levonas',
    'online_bankcard',
    'payoneer',
    'paypal',
    'paypal_utolag',
    'payu',
    'pick_pack_pont',
    'postai_csekk',
    'postautalvany',
    'skrill',
    'szep_card',
    'transferwise',
    'upwork',
    'utalvany',
    'valto',
    'wire_transfer',
  ],
  { default: undefined },
)

export const PaymentStatusSchema = t.UnionEnum(
  ['expired', 'none', 'outstanding', 'paid', 'partially_paid'],
  { default: undefined },
)

export const OnlinePaymentSchema = t.UnionEnum(['', 'Barion', 'SimplePay', 'no'], {
  default: undefined,
})

export const RoundSchema = t.UnionEnum(['five', 'none', 'one', 'ten'], { default: undefined })

export const DocumentSettingsSchema = t.Object({
  mediated_service: t.Optional(t.Boolean({ default: false })),
  online_payment: t.Optional(OnlinePaymentSchema),
  place_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  round: t.Optional(RoundSchema),
  without_financial_fulfillment: t.Optional(t.Boolean({ default: false })),
})

export const DocumentVatRateSummarySchema = t.Object({
  vat_name: t.Optional(t.String()),
  vat_percentage: t.Optional(t.Number({ format: 'float' })),
  vat_rate_gross_amount: t.Optional(t.Number({ format: 'float' })),
  vat_rate_net_amount: t.Optional(t.Number({ format: 'float' })),
  vat_rate_vat_amount: t.Optional(t.Number({ format: 'float' })),
  vat_rate_vat_amount_local: t.Optional(t.Number({ format: 'float' })),
})

export const DocumentSummarySchema = t.Object({
  gross_amount_local: t.Optional(t.Number({ format: 'float' })),
  net_amount: t.Optional(t.Number({ format: 'float' })),
  net_amount_local: t.Optional(t.Number({ format: 'float' })),
  vat_amount: t.Optional(t.Number({ format: 'float' })),
  vat_amount_local: t.Optional(t.Number({ format: 'float' })),
  vat_rate_summary: t.Optional(t.Array(DocumentVatRateSummarySchema)),
})

export const DocumentTypeSchema = t.UnionEnum(
  ['advance', 'canceled', 'cancellation', 'draft', 'invoice', 'proforma'],
  { default: undefined },
)

export const DocumentSchema = t.Object(
  {
    block_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "DocumentBlock's identifier." }),
    ),
    cancelled: t.Optional(t.Boolean()),
    comment: t.Optional(t.String()),
    conversion_rate: t.Optional(t.Number({ format: 'float' })),
    currency: t.Optional(CurrencySchema),
    due_date: t.Optional(t.Date()),
    electronic: t.Optional(t.Boolean()),
    fulfillment_date: t.Optional(t.Date()),
    gross_total: t.Optional(
      t.Number({ format: 'float', description: "The document's gross total price." }),
    ),
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "The document's unique identifier." }),
    ),
    invoice_date: t.Optional(t.Date()),
    invoice_number: t.Optional(
      t.String({ example: 'PREFIX / 2020-000001', description: "The document's invoice number." }),
    ),
    items: t.Optional(t.Array(DocumentItemSchema)),
    language: t.Optional(DocumentLanguageSchema),
    notification_status: t.Optional(DocumentNotificationStatusSchema),
    organization: t.Optional(DocumentOrganizationSchema),
    paid_date: t.Optional(t.Date()),
    partner: t.Optional(PartnerSchema),
    payment_method: t.Optional(PaymentMethodSchema),
    payment_status: t.Optional(PaymentStatusSchema),
    settings: t.Optional(DocumentSettingsSchema),
    summary: t.Optional(DocumentSummarySchema),
    tags: t.Optional(t.Array(t.String())),
    type: t.Optional(DocumentTypeSchema),
  },
  { description: 'Document object representing your invoice.' },
)

export const DocumentBlockSchema = t.Object({
  custom_field1: t.Optional(t.String()),
  custom_field2: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  prefix: t.Optional(t.String()),
})

export const DocumentBlockListSchema = t.Object(
  {
    current_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(t.Array(DocumentBlockSchema)),
    last_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_page_url: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    prev_page_url: t.Optional(t.String()),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    description:
      'A object with a data property that contains an array of up to limit document blocks. Each entry in the array is a separate document block object. If no more document block are available, the resulting array will be empty.',
  },
)

export const DocumentItemDataSchema = t.Object({
  product_id: t.Integer({ maximum: 9007199254740991 }),
  quantity: t.Number({ format: 'float' }),
})

export const UnitPriceTypeSchema = t.UnionEnum(['gross', 'net'], { default: undefined })

export const DocumentProductDataSchema = t.Object({
  comment: t.Optional(t.String()),
  name: t.String(),
  quantity: t.Number({ format: 'float' }),
  unit: t.String(),
  unit_price: t.Number({ format: 'float' }),
  unit_price_type: UnitPriceTypeSchema,
  vat: VatSchema,
})

export const DocumentInsertTypeSchema = t.UnionEnum(['advance', 'draft', 'invoice', 'proforma'], {
  default: undefined,
})

export const DocumentInsertSchema = t.Object({
  bank_account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  block_id: t.Integer({ maximum: 9007199254740991 }),
  comment: t.Optional(t.String()),
  conversion_rate: t.Optional(t.Number({ format: 'float', default: '1' })),
  currency: CurrencySchema,
  due_date: t.Date(),
  electronic: t.Optional(t.Boolean({ default: false })),
  fulfillment_date: t.Date(),
  items: t.Optional(t.Array(t.Union([DocumentItemDataSchema, DocumentProductDataSchema]))),
  language: DocumentLanguageSchema,
  paid: t.Optional(t.Boolean({ default: false })),
  partner_id: t.Integer({ maximum: 9007199254740991 }),
  payment_method: PaymentMethodSchema,
  settings: t.Optional(DocumentSettingsSchema),
  type: DocumentInsertTypeSchema,
  vendor_id: t.Optional(t.String()),
})

export const DocumentListSchema = t.Object(
  {
    current_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(t.Array(DocumentSchema)),
    last_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_page_url: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    prev_page_url: t.Optional(t.String()),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    description:
      'A object with a data property that contains an array of up to limit documents. Each entry in the array is a separate document object. If no more documents are available, the resulting array will be empty.',
  },
)

export const DocumentPublicUrlSchema = t.Object({ public_url: t.Optional(t.String()) })

export const IdSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  legacy_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const OnlineSzamlaStatusMessageSchema = t.Object({
  human_readable_message: t.Optional(t.String()),
  validation_error_code: t.Optional(t.String()),
  validation_result_code: t.Optional(t.String()),
})

export const OnlineSzamlaStatusSchema = t.Object({
  messages: t.Optional(t.Array(OnlineSzamlaStatusMessageSchema)),
  status: t.Optional(t.String()),
  transaction_id: t.Optional(t.String()),
})

export const OrganizationDataSchema = t.Object({ tax_code: t.Optional(t.String()) })

export const PartnerListSchema = t.Object(
  {
    current_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(t.Array(PartnerSchema)),
    last_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_page_url: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    prev_page_url: t.Optional(t.String()),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    description:
      'A object with a data property that contains an array of up to limit partners. Each entry in the array is a separate partner object. If no more partners are available, the resulting array will be empty.',
  },
)

export const PaymentHistorySchema = t.Object({
  conversion_rate: t.Optional(t.Number({ format: 'float' })),
  date: t.Date(),
  payment_method: PaymentMethodSchema,
  price: t.Number({ format: 'float' }),
  voucher_number: t.Optional(t.String()),
})

export const ProductSchema = t.Object({
  comment: t.Optional(t.String()),
  currency: CurrencySchema,
  general_ledger_number: t.Optional(t.String()),
  general_ledger_taxcode: t.Optional(t.String()),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  name: t.String(),
  net_unit_price: t.Optional(t.Number({ format: 'float' })),
  unit: t.String(),
  vat: VatSchema,
})

export const ProductListSchema = t.Object(
  {
    current_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(t.Array(ProductSchema)),
    last_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_page_url: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    prev_page_url: t.Optional(t.String()),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    description:
      'A object with a data property that contains an array of up to limit products. Each entry in the array is a separate product object. If no more products are available, the resulting array will be empty.',
  },
)

export const SendDocumentSchema = t.Object({ emails: t.Optional(t.Array(t.String())) })

export const ServerErrorSchema = t.Object({
  message: t.Optional(t.String()),
  trace_id: t.Optional(
    t.String({ description: 'You should send us this ID to investigate the issue.' }),
  ),
})

export const ServerErrorResponseSchema = t.Object(
  { error: t.Optional(ServerErrorSchema) },
  {
    example: {
      error: { message: 'Internal Server Error.', trace_id: '664b218f93954a3480cb0ddb8f919c3f' },
    },
  },
)

export const ValidationErrorSchema = t.Object({
  field: t.Optional(t.String()),
  message: t.Optional(t.String()),
})

export const ValidationErrorResponseSchema = t.Object({
  errors: t.Optional(t.Array(ValidationErrorSchema)),
  message: t.Optional(t.String()),
})
