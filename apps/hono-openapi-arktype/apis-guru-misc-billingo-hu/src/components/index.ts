import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CountrySchema = type
  .enumerated(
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
  )
  .configure({ ref: 'Country' })

export type Country = typeof CountrySchema.infer

export const AddressSchema = type({
  address: 'string',
  city: 'string',
  country_code: CountrySchema,
  post_code: 'string',
}).configure({ ref: 'Address' })

export type Address = typeof AddressSchema.infer

export const CurrencySchema = type
  .enumerated(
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
  )
  .configure({ ref: 'Currency' })

export type Currency = typeof CurrencySchema.infer

export const BankAccountSchema = type({
  account_number: 'string',
  'account_number_iban?': 'string',
  currency: CurrencySchema,
  'id?': 'number.integer',
  name: 'string',
  'need_qr?': 'boolean',
  'swift?': 'string',
}).configure({ ref: 'BankAccount' })

export type BankAccount = typeof BankAccountSchema.infer

export const BankAccountListSchema = type({
  'current_page?': 'number.integer',
  'data?': type(BankAccountSchema).array(),
  'last_page?': 'number.integer',
  'next_page_url?': 'string',
  'per_page?': 'number.integer',
  'prev_page_url?': 'string',
  'total?': 'number.integer',
})
  .describe(
    'A object with a data property that contains an array of up to limit bank accounts. Each entry in the array is a separate bank account object. If no more bank accounts are available, the resulting array will be empty.',
  )
  .configure({ ref: 'BankAccountList' })

export type BankAccountList = typeof BankAccountListSchema.infer

export const ClientErrorSchema = type({ 'message?': 'string' }).configure({ ref: 'ClientError' })

export type ClientError = typeof ClientErrorSchema.infer

export const ClientErrorResponseSchema = type({ 'error?': ClientErrorSchema }).configure({
  ref: 'ClientErrorResponse',
})

export type ClientErrorResponse = typeof ClientErrorResponseSchema.infer

export const ConversationRateSchema = type({
  'conversation_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'from_currency?': CurrencySchema,
  'to_currency?': CurrencySchema,
}).configure({ ref: 'ConversationRate' })

export type ConversationRate = typeof ConversationRateSchema.infer

export const VatSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'Vat' })

export type Vat = typeof VatSchema.infer

export const DocumentItemSchema = type({
  'gross_amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'name?': 'string',
  'net_amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'net_unit_amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'product_id?': 'number.integer',
  'quantity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'vat?': VatSchema,
  'vat_amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'DocumentItem' })

export type DocumentItem = typeof DocumentItemSchema.infer

export const DocumentLanguageSchema = type(
  "'de' | 'en' | 'fr' | 'hr' | 'hu' | 'it' | 'ro' | 'sk'",
).configure({ ref: 'DocumentLanguage' })

export type DocumentLanguage = typeof DocumentLanguageSchema.infer

export const DocumentNotificationStatusSchema = type(
  "'closed' | 'downloaded' | 'failed' | 'none' | 'opened' | 'readed'",
).configure({ ref: 'DocumentNotificationStatus' })

export type DocumentNotificationStatus = typeof DocumentNotificationStatusSchema.infer

export const DocumentBankAccountSchema = type({
  account_number: 'string',
  'account_number_iban?': 'string',
  'id?': 'number.integer',
  name: 'string',
  'swift?': 'string',
}).configure({ ref: 'DocumentBankAccount' })

export type DocumentBankAccount = typeof DocumentBankAccountSchema.infer

export const DocumentOrganizationSchema = type({
  'address?': AddressSchema,
  'bank_account?': DocumentBankAccountSchema,
  'cash_settled?': 'boolean',
  'eu_tax_number?': 'string',
  'ev_number?': 'string',
  'name?': 'string',
  'small_taxpayer?': 'boolean',
  'tax_number?': 'string',
}).configure({ ref: 'DocumentOrganization' })

export type DocumentOrganization = typeof DocumentOrganizationSchema.infer

export const PartnerUpsertSchema = type({
  'account_number?': 'string',
  address: AddressSchema,
  'emails?': 'string[]',
  'general_ledger_number?': 'string',
  'iban?': 'string',
  name: 'string',
  'phone?': 'string',
  'swift?': 'string',
  'taxcode?': 'string',
}).configure({ ref: 'PartnerUpsert' })

export type PartnerUpsert = typeof PartnerUpsertSchema.infer

export const PartnerSchema = type(PartnerUpsertSchema)
  .and(type({ 'id?': 'number.integer' }))
  .configure({ ref: 'Partner' })

export type Partner = typeof PartnerSchema.infer

export const PaymentMethodSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'PaymentMethod' })

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const PaymentStatusSchema = type(
  "'expired' | 'none' | 'outstanding' | 'paid' | 'partially_paid'",
).configure({ ref: 'PaymentStatus' })

export type PaymentStatus = typeof PaymentStatusSchema.infer

export const OnlinePaymentSchema = type("'' | 'Barion' | 'SimplePay' | 'no'").configure({
  ref: 'OnlinePayment',
})

export type OnlinePayment = typeof OnlinePaymentSchema.infer

export const RoundSchema = type("'five' | 'none' | 'one' | 'ten'").configure({ ref: 'Round' })

export type Round = typeof RoundSchema.infer

export const DocumentSettingsSchema = type({
  'mediated_service?': 'boolean',
  'online_payment?': OnlinePaymentSchema,
  'place_id?': 'number.integer',
  'round?': RoundSchema,
  'without_financial_fulfillment?': 'boolean',
}).configure({ ref: 'DocumentSettings' })

export type DocumentSettings = typeof DocumentSettingsSchema.infer

export const DocumentVatRateSummarySchema = type({
  'vat_name?': 'string',
  'vat_percentage?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'vat_rate_gross_amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'vat_rate_net_amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'vat_rate_vat_amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'vat_rate_vat_amount_local?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
}).configure({ ref: 'DocumentVatRateSummary' })

export type DocumentVatRateSummary = typeof DocumentVatRateSummarySchema.infer

export const DocumentSummarySchema = type({
  'gross_amount_local?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'net_amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'net_amount_local?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'vat_amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'vat_amount_local?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'vat_rate_summary?': type(DocumentVatRateSummarySchema).array(),
}).configure({ ref: 'DocumentSummary' })

export type DocumentSummary = typeof DocumentSummarySchema.infer

export const DocumentTypeSchema = type(
  "'advance' | 'canceled' | 'cancellation' | 'draft' | 'invoice' | 'proforma'",
).configure({ ref: 'DocumentType' })

export type DocumentType = typeof DocumentTypeSchema.infer

export const DocumentSchema = type({
  'block_id?': type('number.integer').describe("DocumentBlock's identifier."),
  'cancelled?': 'boolean',
  'comment?': 'string',
  'conversion_rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'currency?': CurrencySchema,
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'electronic?': 'boolean',
  'fulfillment_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'gross_total?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe("The document's gross total price."),
  'id?': type('number.integer').describe("The document's unique identifier."),
  'invoice_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'invoice_number?': type('string').describe("The document's invoice number."),
  'items?': type(DocumentItemSchema).array(),
  'language?': DocumentLanguageSchema,
  'notification_status?': DocumentNotificationStatusSchema,
  'organization?': DocumentOrganizationSchema,
  'paid_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'partner?': PartnerSchema,
  'payment_method?': PaymentMethodSchema,
  'payment_status?': PaymentStatusSchema,
  'settings?': DocumentSettingsSchema,
  'summary?': DocumentSummarySchema,
  'tags?': 'string[]',
  'type?': DocumentTypeSchema,
})
  .describe('Document object representing your invoice.')
  .configure({ ref: 'Document' })

export type Document = typeof DocumentSchema.infer

export const DocumentBlockSchema = type({
  'custom_field1?': 'string',
  'custom_field2?': 'string',
  'id?': 'number.integer',
  'name?': 'string',
  'prefix?': 'string',
}).configure({ ref: 'DocumentBlock' })

export type DocumentBlock = typeof DocumentBlockSchema.infer

export const DocumentBlockListSchema = type({
  'current_page?': 'number.integer',
  'data?': type(DocumentBlockSchema).array(),
  'last_page?': 'number.integer',
  'next_page_url?': 'string',
  'per_page?': 'number.integer',
  'prev_page_url?': 'string',
  'total?': 'number.integer',
})
  .describe(
    'A object with a data property that contains an array of up to limit document blocks. Each entry in the array is a separate document block object. If no more document block are available, the resulting array will be empty.',
  )
  .configure({ ref: 'DocumentBlockList' })

export type DocumentBlockList = typeof DocumentBlockListSchema.infer

export const DocumentItemDataSchema = type({
  product_id: 'number.integer',
  quantity: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'DocumentItemData' })

export type DocumentItemData = typeof DocumentItemDataSchema.infer

export const UnitPriceTypeSchema = type("'gross' | 'net'").configure({ ref: 'UnitPriceType' })

export type UnitPriceType = typeof UnitPriceTypeSchema.infer

export const DocumentProductDataSchema = type({
  'comment?': 'string',
  name: 'string',
  quantity: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  unit: 'string',
  unit_price: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  unit_price_type: UnitPriceTypeSchema,
  vat: VatSchema,
}).configure({ ref: 'DocumentProductData' })

export type DocumentProductData = typeof DocumentProductDataSchema.infer

export const DocumentInsertTypeSchema = type(
  "'advance' | 'draft' | 'invoice' | 'proforma'",
).configure({ ref: 'DocumentInsertType' })

export type DocumentInsertType = typeof DocumentInsertTypeSchema.infer

export const DocumentInsertSchema = type({
  'bank_account_id?': 'number.integer',
  block_id: 'number.integer',
  'comment?': 'string',
  'conversion_rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  currency: CurrencySchema,
  due_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'electronic?': 'boolean',
  fulfillment_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'items?': type(type(DocumentItemDataSchema).or(DocumentProductDataSchema)).array(),
  language: DocumentLanguageSchema,
  'paid?': 'boolean',
  partner_id: 'number.integer',
  payment_method: PaymentMethodSchema,
  'settings?': DocumentSettingsSchema,
  type: DocumentInsertTypeSchema,
  'vendor_id?': 'string',
}).configure({ ref: 'DocumentInsert' })

export type DocumentInsert = typeof DocumentInsertSchema.infer

export const DocumentListSchema = type({
  'current_page?': 'number.integer',
  'data?': type(DocumentSchema).array(),
  'last_page?': 'number.integer',
  'next_page_url?': 'string',
  'per_page?': 'number.integer',
  'prev_page_url?': 'string',
  'total?': 'number.integer',
})
  .describe(
    'A object with a data property that contains an array of up to limit documents. Each entry in the array is a separate document object. If no more documents are available, the resulting array will be empty.',
  )
  .configure({ ref: 'DocumentList' })

export type DocumentList = typeof DocumentListSchema.infer

export const DocumentPublicUrlSchema = type({ 'public_url?': 'string' }).configure({
  ref: 'DocumentPublicUrl',
})

export type DocumentPublicUrl = typeof DocumentPublicUrlSchema.infer

export const IdSchema = type({ 'id?': 'number.integer', 'legacy_id?': 'number.integer' }).configure(
  { ref: 'Id' },
)

export type Id = typeof IdSchema.infer

export const OnlineSzamlaStatusMessageSchema = type({
  'human_readable_message?': 'string',
  'validation_error_code?': 'string',
  'validation_result_code?': 'string',
}).configure({ ref: 'OnlineSzamlaStatusMessage' })

export type OnlineSzamlaStatusMessage = typeof OnlineSzamlaStatusMessageSchema.infer

export const OnlineSzamlaStatusSchema = type({
  'messages?': type(OnlineSzamlaStatusMessageSchema).array(),
  'status?': 'string',
  'transaction_id?': 'string',
}).configure({ ref: 'OnlineSzamlaStatus' })

export type OnlineSzamlaStatus = typeof OnlineSzamlaStatusSchema.infer

export const OrganizationDataSchema = type({ 'tax_code?': 'string' }).configure({
  ref: 'OrganizationData',
})

export type OrganizationData = typeof OrganizationDataSchema.infer

export const PartnerListSchema = type({
  'current_page?': 'number.integer',
  'data?': type(PartnerSchema).array(),
  'last_page?': 'number.integer',
  'next_page_url?': 'string',
  'per_page?': 'number.integer',
  'prev_page_url?': 'string',
  'total?': 'number.integer',
})
  .describe(
    'A object with a data property that contains an array of up to limit partners. Each entry in the array is a separate partner object. If no more partners are available, the resulting array will be empty.',
  )
  .configure({ ref: 'PartnerList' })

export type PartnerList = typeof PartnerListSchema.infer

export const PaymentHistorySchema = type({
  'conversion_rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  payment_method: PaymentMethodSchema,
  price: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'voucher_number?': 'string',
}).configure({ ref: 'PaymentHistory' })

export type PaymentHistory = typeof PaymentHistorySchema.infer

export const ProductSchema = type({
  'comment?': 'string',
  currency: CurrencySchema,
  'general_ledger_number?': 'string',
  'general_ledger_taxcode?': 'string',
  'id?': 'number.integer',
  name: 'string',
  'net_unit_price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  unit: 'string',
  vat: VatSchema,
}).configure({ ref: 'Product' })

export type Product = typeof ProductSchema.infer

export const ProductListSchema = type({
  'current_page?': 'number.integer',
  'data?': type(ProductSchema).array(),
  'last_page?': 'number.integer',
  'next_page_url?': 'string',
  'per_page?': 'number.integer',
  'prev_page_url?': 'string',
  'total?': 'number.integer',
})
  .describe(
    'A object with a data property that contains an array of up to limit products. Each entry in the array is a separate product object. If no more products are available, the resulting array will be empty.',
  )
  .configure({ ref: 'ProductList' })

export type ProductList = typeof ProductListSchema.infer

export const SendDocumentSchema = type({ 'emails?': 'string[]' }).configure({ ref: 'SendDocument' })

export type SendDocument = typeof SendDocumentSchema.infer

export const ServerErrorSchema = type({
  'message?': 'string',
  'trace_id?': type('string').describe('You should send us this ID to investigate the issue.'),
}).configure({ ref: 'ServerError' })

export type ServerError = typeof ServerErrorSchema.infer

export const ServerErrorResponseSchema = type({ 'error?': ServerErrorSchema }).configure({
  ref: 'ServerErrorResponse',
})

export type ServerErrorResponse = typeof ServerErrorResponseSchema.infer

export const ValidationErrorSchema = type({ 'field?': 'string', 'message?': 'string' }).configure({
  ref: 'ValidationError',
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const ValidationErrorResponseSchema = type({
  'errors?': type(ValidationErrorSchema).array(),
  'message?': 'string',
}).configure({ ref: 'ValidationErrorResponse' })

export type ValidationErrorResponse = typeof ValidationErrorResponseSchema.infer

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-KEY', type: 'apiKey' }

export const BadRequestResponse = {
  content: { 'application/json': { schema: resolver(ClientErrorResponseSchema) } },
  description: 'The request is malformed.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
  },
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: resolver(ClientErrorResponseSchema) } },
  description: "Authenticated user doesn't have access to the resource.",
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
  },
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(ClientErrorResponseSchema) } },
  description: 'Non-existent resource is requested.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
  },
}
export const ServerErrorResponse = {
  content: { 'application/json': { schema: resolver(ServerErrorResponseSchema) } },
  description: 'Internal server error.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
  },
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: resolver(ClientErrorResponseSchema) } },
  description: 'Authorization information is missing or invalid.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
  },
}
export const UnprocessableEntityResponse = {
  content: { 'application/json': { schema: resolver(ValidationErrorResponseSchema) } },
  description: 'Validation errors occured.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    },
  },
}
