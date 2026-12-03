import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CountrySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const AddressSchema = v.pipe(
  v.object({
    address: v.string(),
    city: v.string(),
    country_code: CountrySchema,
    post_code: v.string(),
  }),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const CurrencySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'Currency' }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const BankAccountSchema = v.pipe(
  v.object({
    account_number: v.string(),
    account_number_iban: v.optional(v.string()),
    currency: CurrencySchema,
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.string(),
    need_qr: v.optional(v.boolean(), false),
    swift: v.optional(v.string()),
  }),
  v.metadata({ ref: 'BankAccount' }),
)

export type BankAccount = v.InferOutput<typeof BankAccountSchema>

export const BankAccountListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current_page: v.pipe(v.number(), v.integer()),
        data: v.array(BankAccountSchema),
        last_page: v.pipe(v.number(), v.integer()),
        next_page_url: v.string(),
        per_page: v.pipe(v.number(), v.integer()),
        prev_page_url: v.string(),
        total: v.pipe(v.number(), v.integer()),
      }),
    ),
    v.description(
      'A object with a data property that contains an array of up to limit bank accounts. Each entry in the array is a separate bank account object. If no more bank accounts are available, the resulting array will be empty.',
    ),
  ),
  v.metadata({ ref: 'BankAccountList' }),
)

export type BankAccountList = v.InferOutput<typeof BankAccountListSchema>

export const ClientErrorSchema = v.pipe(
  v.partial(v.object({ message: v.string() })),
  v.metadata({ ref: 'ClientError' }),
)

export type ClientError = v.InferOutput<typeof ClientErrorSchema>

export const ClientErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ error: ClientErrorSchema })),
    v.metadata({
      examples: [
        { error: { message: 'Authorization information (Header: %s) is missing or invalid.' } },
      ],
    }),
  ),
  v.metadata({ ref: 'ClientErrorResponse' }),
)

export type ClientErrorResponse = v.InferOutput<typeof ClientErrorResponseSchema>

export const ConversationRateSchema = v.pipe(
  v.partial(
    v.object({
      conversation_rate: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      from_currency: CurrencySchema,
      to_currency: CurrencySchema,
    }),
  ),
  v.metadata({ ref: 'ConversationRate' }),
)

export type ConversationRate = v.InferOutput<typeof ConversationRateSchema>

export const VatSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'Vat' }),
)

export type Vat = v.InferOutput<typeof VatSchema>

export const DocumentItemSchema = v.pipe(
  v.partial(
    v.object({
      gross_amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      name: v.string(),
      net_amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      net_unit_amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      product_id: v.pipe(v.number(), v.integer()),
      quantity: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      vat: VatSchema,
      vat_amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  v.metadata({ ref: 'DocumentItem' }),
)

export type DocumentItem = v.InferOutput<typeof DocumentItemSchema>

export const DocumentLanguageSchema = v.pipe(
  v.picklist(['de', 'en', 'fr', 'hr', 'hu', 'it', 'ro', 'sk']),
  v.metadata({ ref: 'DocumentLanguage' }),
)

export type DocumentLanguage = v.InferOutput<typeof DocumentLanguageSchema>

export const DocumentNotificationStatusSchema = v.pipe(
  v.picklist(['closed', 'downloaded', 'failed', 'none', 'opened', 'readed']),
  v.metadata({ ref: 'DocumentNotificationStatus' }),
)

export type DocumentNotificationStatus = v.InferOutput<typeof DocumentNotificationStatusSchema>

export const DocumentBankAccountSchema = v.pipe(
  v.object({
    account_number: v.string(),
    account_number_iban: v.optional(v.string()),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.string(),
    swift: v.optional(v.string()),
  }),
  v.metadata({ ref: 'DocumentBankAccount' }),
)

export type DocumentBankAccount = v.InferOutput<typeof DocumentBankAccountSchema>

export const DocumentOrganizationSchema = v.pipe(
  v.partial(
    v.object({
      address: AddressSchema,
      bank_account: DocumentBankAccountSchema,
      cash_settled: v.boolean(),
      eu_tax_number: v.string(),
      ev_number: v.string(),
      name: v.string(),
      small_taxpayer: v.boolean(),
      tax_number: v.string(),
    }),
  ),
  v.metadata({ ref: 'DocumentOrganization' }),
)

export type DocumentOrganization = v.InferOutput<typeof DocumentOrganizationSchema>

export const PartnerUpsertSchema = v.pipe(
  v.object({
    account_number: v.optional(v.string()),
    address: AddressSchema,
    emails: v.optional(v.array(v.string())),
    general_ledger_number: v.optional(v.string()),
    iban: v.optional(v.string()),
    name: v.string(),
    phone: v.optional(v.string()),
    swift: v.optional(v.string()),
    taxcode: v.optional(v.string()),
  }),
  v.metadata({ ref: 'PartnerUpsert' }),
)

export type PartnerUpsert = v.InferOutput<typeof PartnerUpsertSchema>

export const PartnerSchema = v.pipe(
  v.intersect([PartnerUpsertSchema, v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))]),
  v.metadata({ ref: 'Partner' }),
)

export type Partner = v.InferOutput<typeof PartnerSchema>

export const PaymentMethodSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'PaymentMethod' }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const PaymentStatusSchema = v.pipe(
  v.picklist(['expired', 'none', 'outstanding', 'paid', 'partially_paid']),
  v.metadata({ ref: 'PaymentStatus' }),
)

export type PaymentStatus = v.InferOutput<typeof PaymentStatusSchema>

export const OnlinePaymentSchema = v.pipe(
  v.picklist(['', 'Barion', 'SimplePay', 'no']),
  v.metadata({ ref: 'OnlinePayment' }),
)

export type OnlinePayment = v.InferOutput<typeof OnlinePaymentSchema>

export const RoundSchema = v.pipe(
  v.picklist(['five', 'none', 'one', 'ten']),
  v.metadata({ ref: 'Round' }),
)

export type Round = v.InferOutput<typeof RoundSchema>

export const DocumentSettingsSchema = v.pipe(
  v.object({
    mediated_service: v.optional(v.boolean(), false),
    online_payment: v.optional(OnlinePaymentSchema),
    place_id: v.optional(v.pipe(v.number(), v.integer())),
    round: v.optional(RoundSchema),
    without_financial_fulfillment: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'DocumentSettings' }),
)

export type DocumentSettings = v.InferOutput<typeof DocumentSettingsSchema>

export const DocumentVatRateSummarySchema = v.pipe(
  v.partial(
    v.object({
      vat_name: v.string(),
      vat_percentage: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      vat_rate_gross_amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      vat_rate_net_amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      vat_rate_vat_amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      vat_rate_vat_amount_local: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  v.metadata({ ref: 'DocumentVatRateSummary' }),
)

export type DocumentVatRateSummary = v.InferOutput<typeof DocumentVatRateSummarySchema>

export const DocumentSummarySchema = v.pipe(
  v.partial(
    v.object({
      gross_amount_local: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      net_amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      net_amount_local: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      vat_amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      vat_amount_local: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      vat_rate_summary: v.array(DocumentVatRateSummarySchema),
    }),
  ),
  v.metadata({ ref: 'DocumentSummary' }),
)

export type DocumentSummary = v.InferOutput<typeof DocumentSummarySchema>

export const DocumentTypeSchema = v.pipe(
  v.picklist(['advance', 'canceled', 'cancellation', 'draft', 'invoice', 'proforma']),
  v.metadata({ ref: 'DocumentType' }),
)

export type DocumentType = v.InferOutput<typeof DocumentTypeSchema>

export const DocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        block_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("DocumentBlock's identifier."),
        ),
        cancelled: v.boolean(),
        comment: v.string(),
        conversion_rate: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        currency: CurrencySchema,
        due_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        electronic: v.boolean(),
        fulfillment_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        gross_total: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description("The document's gross total price."),
        ),
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("The document's unique identifier."),
        ),
        invoice_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        invoice_number: v.pipe(
          v.string(),
          v.description("The document's invoice number."),
          v.metadata({ examples: ['PREFIX / 2020-000001'] }),
        ),
        items: v.array(DocumentItemSchema),
        language: DocumentLanguageSchema,
        notification_status: DocumentNotificationStatusSchema,
        organization: DocumentOrganizationSchema,
        paid_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        partner: PartnerSchema,
        payment_method: PaymentMethodSchema,
        payment_status: PaymentStatusSchema,
        settings: DocumentSettingsSchema,
        summary: DocumentSummarySchema,
        tags: v.array(v.string()),
        type: DocumentTypeSchema,
      }),
    ),
    v.description('Document object representing your invoice.'),
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentBlockSchema = v.pipe(
  v.partial(
    v.object({
      custom_field1: v.string(),
      custom_field2: v.string(),
      id: v.pipe(v.number(), v.integer()),
      name: v.string(),
      prefix: v.string(),
    }),
  ),
  v.metadata({ ref: 'DocumentBlock' }),
)

export type DocumentBlock = v.InferOutput<typeof DocumentBlockSchema>

export const DocumentBlockListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current_page: v.pipe(v.number(), v.integer()),
        data: v.array(DocumentBlockSchema),
        last_page: v.pipe(v.number(), v.integer()),
        next_page_url: v.string(),
        per_page: v.pipe(v.number(), v.integer()),
        prev_page_url: v.string(),
        total: v.pipe(v.number(), v.integer()),
      }),
    ),
    v.description(
      'A object with a data property that contains an array of up to limit document blocks. Each entry in the array is a separate document block object. If no more document block are available, the resulting array will be empty.',
    ),
  ),
  v.metadata({ ref: 'DocumentBlockList' }),
)

export type DocumentBlockList = v.InferOutput<typeof DocumentBlockListSchema>

export const DocumentItemDataSchema = v.pipe(
  v.object({
    product_id: v.pipe(v.number(), v.integer()),
    quantity: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  v.metadata({ ref: 'DocumentItemData' }),
)

export type DocumentItemData = v.InferOutput<typeof DocumentItemDataSchema>

export const UnitPriceTypeSchema = v.pipe(
  v.picklist(['gross', 'net']),
  v.metadata({ ref: 'UnitPriceType' }),
)

export type UnitPriceType = v.InferOutput<typeof UnitPriceTypeSchema>

export const DocumentProductDataSchema = v.pipe(
  v.object({
    comment: v.optional(v.string()),
    name: v.string(),
    quantity: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    unit: v.string(),
    unit_price: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    unit_price_type: UnitPriceTypeSchema,
    vat: VatSchema,
  }),
  v.metadata({ ref: 'DocumentProductData' }),
)

export type DocumentProductData = v.InferOutput<typeof DocumentProductDataSchema>

export const DocumentInsertTypeSchema = v.pipe(
  v.picklist(['advance', 'draft', 'invoice', 'proforma']),
  v.metadata({ ref: 'DocumentInsertType' }),
)

export type DocumentInsertType = v.InferOutput<typeof DocumentInsertTypeSchema>

export const DocumentInsertSchema = v.pipe(
  v.object({
    bank_account_id: v.optional(v.pipe(v.number(), v.integer())),
    block_id: v.pipe(v.number(), v.integer()),
    comment: v.optional(v.string()),
    conversion_rate: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      1,
    ),
    currency: CurrencySchema,
    due_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    electronic: v.optional(v.boolean(), false),
    fulfillment_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    items: v.optional(v.array(v.union([DocumentItemDataSchema, DocumentProductDataSchema]))),
    language: DocumentLanguageSchema,
    paid: v.optional(v.boolean(), false),
    partner_id: v.pipe(v.number(), v.integer()),
    payment_method: PaymentMethodSchema,
    settings: v.optional(DocumentSettingsSchema),
    type: DocumentInsertTypeSchema,
    vendor_id: v.optional(v.string()),
  }),
  v.metadata({ ref: 'DocumentInsert' }),
)

export type DocumentInsert = v.InferOutput<typeof DocumentInsertSchema>

export const DocumentListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current_page: v.pipe(v.number(), v.integer()),
        data: v.array(DocumentSchema),
        last_page: v.pipe(v.number(), v.integer()),
        next_page_url: v.string(),
        per_page: v.pipe(v.number(), v.integer()),
        prev_page_url: v.string(),
        total: v.pipe(v.number(), v.integer()),
      }),
    ),
    v.description(
      'A object with a data property that contains an array of up to limit documents. Each entry in the array is a separate document object. If no more documents are available, the resulting array will be empty.',
    ),
  ),
  v.metadata({ ref: 'DocumentList' }),
)

export type DocumentList = v.InferOutput<typeof DocumentListSchema>

export const DocumentPublicUrlSchema = v.pipe(
  v.partial(v.object({ public_url: v.string() })),
  v.metadata({ ref: 'DocumentPublicUrl' }),
)

export type DocumentPublicUrl = v.InferOutput<typeof DocumentPublicUrlSchema>

export const IdSchema = v.pipe(
  v.partial(
    v.object({ id: v.pipe(v.number(), v.integer()), legacy_id: v.pipe(v.number(), v.integer()) }),
  ),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const OnlineSzamlaStatusMessageSchema = v.pipe(
  v.partial(
    v.object({
      human_readable_message: v.string(),
      validation_error_code: v.string(),
      validation_result_code: v.string(),
    }),
  ),
  v.metadata({ ref: 'OnlineSzamlaStatusMessage' }),
)

export type OnlineSzamlaStatusMessage = v.InferOutput<typeof OnlineSzamlaStatusMessageSchema>

export const OnlineSzamlaStatusSchema = v.pipe(
  v.partial(
    v.object({
      messages: v.array(OnlineSzamlaStatusMessageSchema),
      status: v.string(),
      transaction_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'OnlineSzamlaStatus' }),
)

export type OnlineSzamlaStatus = v.InferOutput<typeof OnlineSzamlaStatusSchema>

export const OrganizationDataSchema = v.pipe(
  v.partial(v.object({ tax_code: v.string() })),
  v.metadata({ ref: 'OrganizationData' }),
)

export type OrganizationData = v.InferOutput<typeof OrganizationDataSchema>

export const PartnerListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current_page: v.pipe(v.number(), v.integer()),
        data: v.array(PartnerSchema),
        last_page: v.pipe(v.number(), v.integer()),
        next_page_url: v.string(),
        per_page: v.pipe(v.number(), v.integer()),
        prev_page_url: v.string(),
        total: v.pipe(v.number(), v.integer()),
      }),
    ),
    v.description(
      'A object with a data property that contains an array of up to limit partners. Each entry in the array is a separate partner object. If no more partners are available, the resulting array will be empty.',
    ),
  ),
  v.metadata({ ref: 'PartnerList' }),
)

export type PartnerList = v.InferOutput<typeof PartnerListSchema>

export const PaymentHistorySchema = v.pipe(
  v.object({
    conversion_rate: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    payment_method: PaymentMethodSchema,
    price: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    voucher_number: v.optional(v.string()),
  }),
  v.metadata({ ref: 'PaymentHistory' }),
)

export type PaymentHistory = v.InferOutput<typeof PaymentHistorySchema>

export const ProductSchema = v.pipe(
  v.object({
    comment: v.optional(v.string()),
    currency: CurrencySchema,
    general_ledger_number: v.optional(v.string()),
    general_ledger_taxcode: v.optional(v.string()),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    name: v.string(),
    net_unit_price: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    unit: v.string(),
    vat: VatSchema,
  }),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current_page: v.pipe(v.number(), v.integer()),
        data: v.array(ProductSchema),
        last_page: v.pipe(v.number(), v.integer()),
        next_page_url: v.string(),
        per_page: v.pipe(v.number(), v.integer()),
        prev_page_url: v.string(),
        total: v.pipe(v.number(), v.integer()),
      }),
    ),
    v.description(
      'A object with a data property that contains an array of up to limit products. Each entry in the array is a separate product object. If no more products are available, the resulting array will be empty.',
    ),
  ),
  v.metadata({ ref: 'ProductList' }),
)

export type ProductList = v.InferOutput<typeof ProductListSchema>

export const SendDocumentSchema = v.pipe(
  v.partial(v.object({ emails: v.array(v.string()) })),
  v.metadata({ ref: 'SendDocument' }),
)

export type SendDocument = v.InferOutput<typeof SendDocumentSchema>

export const ServerErrorSchema = v.pipe(
  v.partial(
    v.object({
      message: v.string(),
      trace_id: v.pipe(
        v.string(),
        v.description('You should send us this ID to investigate the issue.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ServerError' }),
)

export type ServerError = v.InferOutput<typeof ServerErrorSchema>

export const ServerErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ error: ServerErrorSchema })),
    v.metadata({
      examples: [
        {
          error: {
            message: 'Internal Server Error.',
            trace_id: '664b218f93954a3480cb0ddb8f919c3f',
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ServerErrorResponse' }),
)

export type ServerErrorResponse = v.InferOutput<typeof ServerErrorResponseSchema>

export const ValidationErrorSchema = v.pipe(
  v.partial(v.object({ field: v.string(), message: v.string() })),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const ValidationErrorResponseSchema = v.pipe(
  v.partial(v.object({ errors: v.array(ValidationErrorSchema), message: v.string() })),
  v.metadata({ ref: 'ValidationErrorResponse' }),
)

export type ValidationErrorResponse = v.InferOutput<typeof ValidationErrorResponseSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-KEY', type: 'apiKey' }

export const BadRequestResponse = {
  content: { 'application/json': { schema: resolver(ClientErrorResponseSchema) } },
  description: 'The request is malformed.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
  },
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: resolver(ClientErrorResponseSchema) } },
  description: "Authenticated user doesn't have access to the resource.",
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
  },
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(ClientErrorResponseSchema) } },
  description: 'Non-existent resource is requested.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
  },
}
export const ServerErrorResponse = {
  content: { 'application/json': { schema: resolver(ServerErrorResponseSchema) } },
  description: 'Internal server error.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
  },
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: resolver(ClientErrorResponseSchema) } },
  description: 'Authorization information is missing or invalid.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
  },
}
export const UnprocessableEntityResponse = {
  content: { 'application/json': { schema: resolver(ValidationErrorResponseSchema) } },
  description: 'Validation errors occured.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    },
  },
}
