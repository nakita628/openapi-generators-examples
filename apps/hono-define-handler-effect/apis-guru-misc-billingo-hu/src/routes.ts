import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CountrySchema = Schema.Literals([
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
])

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const AddressSchema = Schema.Struct({
  address: Schema.String,
  city: Schema.String,
  country_code: CountrySchema,
  post_code: Schema.String,
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const CurrencySchema = Schema.Literals([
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
])

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const BankAccountSchema = Schema.Struct({
  account_number: Schema.String,
  account_number_iban: Schema.optionalKey(Schema.String),
  currency: CurrencySchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String,
  need_qr: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  swift: Schema.optionalKey(Schema.String),
})

export type BankAccount = Schema.Schema.Type<typeof BankAccountSchema>

export const BankAccountListSchema = Schema.Struct({
  current_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  data: Schema.optionalKey(Schema.Array(BankAccountSchema)),
  last_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  next_page_url: Schema.optionalKey(Schema.String),
  per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  prev_page_url: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description:
    'A object with a data property that contains an array of up to limit bank accounts. Each entry in the array is a separate bank account object. If no more bank accounts are available, the resulting array will be empty.',
})

export type BankAccountList = Schema.Schema.Type<typeof BankAccountListSchema>

export const ClientErrorSchema = Schema.Struct({ message: Schema.optionalKey(Schema.String) })

export type ClientError = Schema.Schema.Type<typeof ClientErrorSchema>

export const ClientErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(ClientErrorSchema),
}).annotate({
  jsonSchemaExamples: [
    { error: { message: 'Authorization information (Header: %s) is missing or invalid.' } },
  ],
})

export type ClientErrorResponse = Schema.Schema.Type<typeof ClientErrorResponseSchema>

export const ConversationRateSchema = Schema.Struct({
  conversation_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  from_currency: Schema.optionalKey(CurrencySchema),
  to_currency: Schema.optionalKey(CurrencySchema),
})

export type ConversationRate = Schema.Schema.Type<typeof ConversationRateSchema>

export const VatSchema = Schema.Literals([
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
])

export type Vat = Schema.Schema.Type<typeof VatSchema>

export const DocumentItemSchema = Schema.Struct({
  gross_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  name: Schema.optionalKey(Schema.String),
  net_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  net_unit_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  product_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  quantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  vat: Schema.optionalKey(VatSchema),
  vat_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type DocumentItem = Schema.Schema.Type<typeof DocumentItemSchema>

export const DocumentLanguageSchema = Schema.Literals([
  'de',
  'en',
  'fr',
  'hr',
  'hu',
  'it',
  'ro',
  'sk',
])

export type DocumentLanguage = Schema.Schema.Type<typeof DocumentLanguageSchema>

export const DocumentNotificationStatusSchema = Schema.Literals([
  'closed',
  'downloaded',
  'failed',
  'none',
  'opened',
  'readed',
])

export type DocumentNotificationStatus = Schema.Schema.Type<typeof DocumentNotificationStatusSchema>

export const DocumentBankAccountSchema = Schema.Struct({
  account_number: Schema.String,
  account_number_iban: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String,
  swift: Schema.optionalKey(Schema.String),
})

export type DocumentBankAccount = Schema.Schema.Type<typeof DocumentBankAccountSchema>

export const DocumentOrganizationSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  bank_account: Schema.optionalKey(DocumentBankAccountSchema),
  cash_settled: Schema.optionalKey(Schema.Boolean),
  eu_tax_number: Schema.optionalKey(Schema.String),
  ev_number: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  small_taxpayer: Schema.optionalKey(Schema.Boolean),
  tax_number: Schema.optionalKey(Schema.String),
})

export type DocumentOrganization = Schema.Schema.Type<typeof DocumentOrganizationSchema>

export const PartnerUpsertSchema = Schema.Struct({
  account_number: Schema.optionalKey(Schema.String),
  address: AddressSchema,
  emails: Schema.optionalKey(Schema.Array(Schema.String)),
  general_ledger_number: Schema.optionalKey(Schema.String),
  iban: Schema.optionalKey(Schema.String),
  name: Schema.String,
  phone: Schema.optionalKey(Schema.String),
  swift: Schema.optionalKey(Schema.String),
  taxcode: Schema.optionalKey(Schema.String),
})

export type PartnerUpsert = Schema.Schema.Type<typeof PartnerUpsertSchema>

export const PartnerSchema = (() => {
  const M0 = PartnerUpsertSchema
  const M1 = Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Partner = Schema.Schema.Type<typeof PartnerSchema>

export const PaymentMethodSchema = Schema.Literals([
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
])

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const PaymentStatusSchema = Schema.Literals([
  'expired',
  'none',
  'outstanding',
  'paid',
  'partially_paid',
])

export type PaymentStatus = Schema.Schema.Type<typeof PaymentStatusSchema>

export const OnlinePaymentSchema = Schema.Literals(['', 'Barion', 'SimplePay', 'no'])

export type OnlinePayment = Schema.Schema.Type<typeof OnlinePaymentSchema>

export const RoundSchema = Schema.Literals(['five', 'none', 'one', 'ten'])

export type Round = Schema.Schema.Type<typeof RoundSchema>

export const DocumentSettingsSchema = Schema.Struct({
  mediated_service: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  online_payment: Schema.optionalKey(OnlinePaymentSchema),
  place_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  round: Schema.optionalKey(RoundSchema),
  without_financial_fulfillment: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
})

export type DocumentSettings = Schema.Schema.Type<typeof DocumentSettingsSchema>

export const DocumentVatRateSummarySchema = Schema.Struct({
  vat_name: Schema.optionalKey(Schema.String),
  vat_percentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  vat_rate_gross_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  vat_rate_net_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  vat_rate_vat_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  vat_rate_vat_amount_local: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type DocumentVatRateSummary = Schema.Schema.Type<typeof DocumentVatRateSummarySchema>

export const DocumentSummarySchema = Schema.Struct({
  gross_amount_local: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  net_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  net_amount_local: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  vat_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  vat_amount_local: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  vat_rate_summary: Schema.optionalKey(Schema.Array(DocumentVatRateSummarySchema)),
})

export type DocumentSummary = Schema.Schema.Type<typeof DocumentSummarySchema>

export const DocumentTypeSchema = Schema.Literals([
  'advance',
  'canceled',
  'cancellation',
  'draft',
  'invoice',
  'proforma',
])

export type DocumentType = Schema.Schema.Type<typeof DocumentTypeSchema>

export const DocumentSchema = Schema.Struct({
  block_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "DocumentBlock's identifier." }),
  ),
  cancelled: Schema.optionalKey(Schema.Boolean),
  comment: Schema.optionalKey(Schema.String),
  conversion_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  currency: Schema.optionalKey(CurrencySchema),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  electronic: Schema.optionalKey(Schema.Boolean),
  fulfillment_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  gross_total: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: "The document's gross total price." }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The document's unique identifier.",
    }),
  ),
  invoice_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  invoice_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The document's invoice number.",
      jsonSchemaExamples: ['PREFIX / 2020-000001'],
    }),
  ),
  items: Schema.optionalKey(Schema.Array(DocumentItemSchema)),
  language: Schema.optionalKey(DocumentLanguageSchema),
  notification_status: Schema.optionalKey(DocumentNotificationStatusSchema),
  organization: Schema.optionalKey(DocumentOrganizationSchema),
  paid_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  partner: Schema.optionalKey(PartnerSchema),
  payment_method: Schema.optionalKey(PaymentMethodSchema),
  payment_status: Schema.optionalKey(PaymentStatusSchema),
  settings: Schema.optionalKey(DocumentSettingsSchema),
  summary: Schema.optionalKey(DocumentSummarySchema),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(DocumentTypeSchema),
}).annotate({ description: 'Document object representing your invoice.' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentBlockSchema = Schema.Struct({
  custom_field1: Schema.optionalKey(Schema.String),
  custom_field2: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  prefix: Schema.optionalKey(Schema.String),
})

export type DocumentBlock = Schema.Schema.Type<typeof DocumentBlockSchema>

export const DocumentBlockListSchema = Schema.Struct({
  current_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  data: Schema.optionalKey(Schema.Array(DocumentBlockSchema)),
  last_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  next_page_url: Schema.optionalKey(Schema.String),
  per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  prev_page_url: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description:
    'A object with a data property that contains an array of up to limit document blocks. Each entry in the array is a separate document block object. If no more document block are available, the resulting array will be empty.',
})

export type DocumentBlockList = Schema.Schema.Type<typeof DocumentBlockListSchema>

export const DocumentItemDataSchema = Schema.Struct({
  product_id: Schema.Number.check(Schema.isInt()),
  quantity: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
})

export type DocumentItemData = Schema.Schema.Type<typeof DocumentItemDataSchema>

export const UnitPriceTypeSchema = Schema.Literals(['gross', 'net'])

export type UnitPriceType = Schema.Schema.Type<typeof UnitPriceTypeSchema>

export const DocumentProductDataSchema = Schema.Struct({
  comment: Schema.optionalKey(Schema.String),
  name: Schema.String,
  quantity: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  unit: Schema.String,
  unit_price: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  unit_price_type: UnitPriceTypeSchema,
  vat: VatSchema,
})

export type DocumentProductData = Schema.Schema.Type<typeof DocumentProductDataSchema>

export const DocumentInsertTypeSchema = Schema.Literals(['advance', 'draft', 'invoice', 'proforma'])

export type DocumentInsertType = Schema.Schema.Type<typeof DocumentInsertTypeSchema>

export const DocumentInsertSchema = Schema.Struct({
  bank_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  block_id: Schema.Number.check(Schema.isInt()),
  comment: Schema.optionalKey(Schema.String),
  conversion_rate: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  currency: CurrencySchema,
  due_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  electronic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  fulfillment_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  items: Schema.optionalKey(
    Schema.Array(Schema.Union([DocumentItemDataSchema, DocumentProductDataSchema])),
  ),
  language: DocumentLanguageSchema,
  paid: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  partner_id: Schema.Number.check(Schema.isInt()),
  payment_method: PaymentMethodSchema,
  settings: Schema.optionalKey(DocumentSettingsSchema),
  type: DocumentInsertTypeSchema,
  vendor_id: Schema.optionalKey(Schema.String),
})

export type DocumentInsert = Schema.Schema.Type<typeof DocumentInsertSchema>

export const DocumentListSchema = Schema.Struct({
  current_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  data: Schema.optionalKey(Schema.Array(DocumentSchema)),
  last_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  next_page_url: Schema.optionalKey(Schema.String),
  per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  prev_page_url: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description:
    'A object with a data property that contains an array of up to limit documents. Each entry in the array is a separate document object. If no more documents are available, the resulting array will be empty.',
})

export type DocumentList = Schema.Schema.Type<typeof DocumentListSchema>

export const DocumentPublicUrlSchema = Schema.Struct({
  public_url: Schema.optionalKey(Schema.String),
})

export type DocumentPublicUrl = Schema.Schema.Type<typeof DocumentPublicUrlSchema>

export const IdSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  legacy_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Id = Schema.Schema.Type<typeof IdSchema>

export const OnlineSzamlaStatusMessageSchema = Schema.Struct({
  human_readable_message: Schema.optionalKey(Schema.String),
  validation_error_code: Schema.optionalKey(Schema.String),
  validation_result_code: Schema.optionalKey(Schema.String),
})

export type OnlineSzamlaStatusMessage = Schema.Schema.Type<typeof OnlineSzamlaStatusMessageSchema>

export const OnlineSzamlaStatusSchema = Schema.Struct({
  messages: Schema.optionalKey(Schema.Array(OnlineSzamlaStatusMessageSchema)),
  status: Schema.optionalKey(Schema.String),
  transaction_id: Schema.optionalKey(Schema.String),
})

export type OnlineSzamlaStatus = Schema.Schema.Type<typeof OnlineSzamlaStatusSchema>

export const OrganizationDataSchema = Schema.Struct({ tax_code: Schema.optionalKey(Schema.String) })

export type OrganizationData = Schema.Schema.Type<typeof OrganizationDataSchema>

export const PartnerListSchema = Schema.Struct({
  current_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  data: Schema.optionalKey(Schema.Array(PartnerSchema)),
  last_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  next_page_url: Schema.optionalKey(Schema.String),
  per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  prev_page_url: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description:
    'A object with a data property that contains an array of up to limit partners. Each entry in the array is a separate partner object. If no more partners are available, the resulting array will be empty.',
})

export type PartnerList = Schema.Schema.Type<typeof PartnerListSchema>

export const PaymentHistorySchema = Schema.Struct({
  conversion_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  payment_method: PaymentMethodSchema,
  price: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  voucher_number: Schema.optionalKey(Schema.String),
})

export type PaymentHistory = Schema.Schema.Type<typeof PaymentHistorySchema>

export const ProductSchema = Schema.Struct({
  comment: Schema.optionalKey(Schema.String),
  currency: CurrencySchema,
  general_ledger_number: Schema.optionalKey(Schema.String),
  general_ledger_taxcode: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String,
  net_unit_price: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  unit: Schema.String,
  vat: VatSchema,
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductListSchema = Schema.Struct({
  current_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  data: Schema.optionalKey(Schema.Array(ProductSchema)),
  last_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  next_page_url: Schema.optionalKey(Schema.String),
  per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  prev_page_url: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description:
    'A object with a data property that contains an array of up to limit products. Each entry in the array is a separate product object. If no more products are available, the resulting array will be empty.',
})

export type ProductList = Schema.Schema.Type<typeof ProductListSchema>

export const SendDocumentSchema = Schema.Struct({
  emails: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type SendDocument = Schema.Schema.Type<typeof SendDocumentSchema>

export const ServerErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  trace_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'You should send us this ID to investigate the issue.' }),
  ),
})

export type ServerError = Schema.Schema.Type<typeof ServerErrorSchema>

export const ServerErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(ServerErrorSchema),
}).annotate({
  jsonSchemaExamples: [
    { error: { message: 'Internal Server Error.', trace_id: '664b218f93954a3480cb0ddb8f919c3f' } },
  ],
})

export type ServerErrorResponse = Schema.Schema.Type<typeof ServerErrorResponseSchema>

export const ValidationErrorSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const ValidationErrorResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
  message: Schema.optionalKey(Schema.String),
})

export type ValidationErrorResponse = Schema.Schema.Type<typeof ValidationErrorResponseSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-KEY', type: 'apiKey' }

export const BadRequestResponse = {
  content: { 'application/json': { schema: ClientErrorResponseSchema } },
  description: 'The request is malformed.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
  },
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: ClientErrorResponseSchema } },
  description: "Authenticated user doesn't have access to the resource.",
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
  },
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: ClientErrorResponseSchema } },
  description: 'Non-existent resource is requested.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
  },
}
export const ServerErrorResponse = {
  content: { 'application/json': { schema: ServerErrorResponseSchema } },
  description: 'Internal server error.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
  },
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: ClientErrorResponseSchema } },
  description: 'Authorization information is missing or invalid.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
  },
}
export const UnprocessableEntityResponse = {
  content: { 'application/json': { schema: ValidationErrorResponseSchema } },
  description: 'Validation errors occured.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: Schema.Number.check(Schema.isInt32()),
    },
  },
}

export const getBankAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(BankAccountListSchema),
})

export const postBankAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BankAccountSchema),
  response: Schema.toStandardSchemaV1(BankAccountSchema),
})

export const getBankAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(BankAccountSchema),
})

export const putBankAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(BankAccountSchema),
  response: Schema.toStandardSchemaV1(BankAccountSchema),
})

export const deleteBankAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getCurrenciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ from: CurrencySchema, to: CurrencySchema })),
  response: Schema.toStandardSchemaV1(ConversationRateSchema),
})

export const getDocumentBlocksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentBlockListSchema),
})

export const getDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      block_id: Schema.optionalKey(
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
      partner_id: Schema.optionalKey(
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
      payment_method: Schema.optionalKey(PaymentMethodSchema),
      payment_status: Schema.optionalKey(PaymentStatusSchema),
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      start_number: Schema.optionalKey(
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
      end_number: Schema.optionalKey(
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
      start_year: Schema.optionalKey(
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
      end_year: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentListSchema),
})

export const postDocumentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DocumentInsertSchema),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const getDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const postDocumentsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const postDocumentsIdCreateFromProformaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const getDocumentsIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ClientErrorSchema),
})

export const getDocumentsIdOnlineSzamlaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OnlineSzamlaStatusSchema),
})

export const getDocumentsIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PaymentHistorySchema)),
})

export const putDocumentsIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(PaymentHistorySchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(PaymentHistorySchema)),
})

export const deleteDocumentsIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PaymentHistorySchema)),
})

export const getDocumentsIdPublicUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentPublicUrlSchema),
})

export const postDocumentsIdSendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(SendDocumentSchema),
  response: Schema.toStandardSchemaV1(SendDocumentSchema),
})

export const getOrganizationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OrganizationDataSchema),
})

export const getPartnersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PartnerListSchema),
})

export const postPartnersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PartnerUpsertSchema),
  response: Schema.toStandardSchemaV1(PartnerSchema),
})

export const getPartnersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PartnerSchema),
})

export const putPartnersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(PartnerUpsertSchema),
  response: Schema.toStandardSchemaV1(PartnerSchema),
})

export const deletePartnersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductListSchema),
})

export const postProductsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProductSchema),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const getProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const putProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ProductSchema),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const deleteProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getUtilsConvertLegacyIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(IdSchema),
})
