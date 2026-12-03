import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CountrySchema = Type.Union(
  [
    Type.Literal(''),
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
    Type.Literal('BL'),
    Type.Literal('BM'),
    Type.Literal('BN'),
    Type.Literal('BO'),
    Type.Literal('BQ'),
    Type.Literal('BR'),
    Type.Literal('BS'),
    Type.Literal('BT'),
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
    Type.Literal('CU'),
    Type.Literal('CV'),
    Type.Literal('CW'),
    Type.Literal('CX'),
    Type.Literal('CY'),
    Type.Literal('CZ'),
    Type.Literal('DE'),
    Type.Literal('DG'),
    Type.Literal('DJ'),
    Type.Literal('DK'),
    Type.Literal('DM'),
    Type.Literal('DO'),
    Type.Literal('DZ'),
    Type.Literal('EA'),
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
    Type.Literal('HN'),
    Type.Literal('HR'),
    Type.Literal('HT'),
    Type.Literal('HU'),
    Type.Literal('IC'),
    Type.Literal('ID'),
    Type.Literal('IE'),
    Type.Literal('IL'),
    Type.Literal('IM'),
    Type.Literal('IN'),
    Type.Literal('IO'),
    Type.Literal('IQ'),
    Type.Literal('IR'),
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
    Type.Literal('KP'),
    Type.Literal('KR'),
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
    Type.Literal('MF'),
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
    Type.Literal('SD'),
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
    Type.Literal('SS'),
    Type.Literal('ST'),
    Type.Literal('SV'),
    Type.Literal('SX'),
    Type.Literal('SY'),
    Type.Literal('SZ'),
    Type.Literal('TA'),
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
    Type.Literal('XA'),
    Type.Literal('XB'),
    Type.Literal('XK'),
    Type.Literal('YE'),
    Type.Literal('YT'),
    Type.Literal('ZA'),
    Type.Literal('ZM'),
    Type.Literal('ZW'),
  ],
  { ref: 'Country' },
)

export type Country = Static<typeof CountrySchema>

export const AddressSchema = Type.Object(
  {
    address: Type.String(),
    city: Type.String(),
    country_code: CountrySchema,
    post_code: Type.String(),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const CurrencySchema = Type.Union(
  [
    Type.Literal('AUD'),
    Type.Literal('BGN'),
    Type.Literal('BRL'),
    Type.Literal('CAD'),
    Type.Literal('CHF'),
    Type.Literal('CNY'),
    Type.Literal('CZK'),
    Type.Literal('DKK'),
    Type.Literal('EUR'),
    Type.Literal('GBP'),
    Type.Literal('HKD'),
    Type.Literal('HRK'),
    Type.Literal('HUF'),
    Type.Literal('IDR'),
    Type.Literal('ILS'),
    Type.Literal('INR'),
    Type.Literal('ISK'),
    Type.Literal('JPY'),
    Type.Literal('KRW'),
    Type.Literal('LTL'),
    Type.Literal('LVL'),
    Type.Literal('MXN'),
    Type.Literal('MYR'),
    Type.Literal('NOK'),
    Type.Literal('NZD'),
    Type.Literal('PHP'),
    Type.Literal('PLN'),
    Type.Literal('RON'),
    Type.Literal('RSD'),
    Type.Literal('RUB'),
    Type.Literal('SEK'),
    Type.Literal('SGD'),
    Type.Literal('THB'),
    Type.Literal('TRY'),
    Type.Literal('UAH'),
    Type.Literal('USD'),
    Type.Literal('ZAR'),
  ],
  { ref: 'Currency' },
)

export type Currency = Static<typeof CurrencySchema>

export const BankAccountSchema = Type.Object(
  {
    account_number: Type.String(),
    account_number_iban: Type.Optional(Type.String()),
    currency: CurrencySchema,
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String(),
    need_qr: Type.Optional(Type.Boolean({ default: false })),
    swift: Type.Optional(Type.String()),
  },
  { ref: 'BankAccount' },
)

export type BankAccount = Static<typeof BankAccountSchema>

export const BankAccountListSchema = Type.Object(
  {
    current_page: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Array(BankAccountSchema)),
    last_page: Type.Optional(Type.Integer()),
    next_page_url: Type.Optional(Type.String()),
    per_page: Type.Optional(Type.Integer()),
    prev_page_url: Type.Optional(Type.String()),
    total: Type.Optional(Type.Integer()),
  },
  {
    ref: 'BankAccountList',
    description:
      'A object with a data property that contains an array of up to limit bank accounts. Each entry in the array is a separate bank account object. If no more bank accounts are available, the resulting array will be empty.',
  },
)

export type BankAccountList = Static<typeof BankAccountListSchema>

export const ClientErrorSchema = Type.Object(
  { message: Type.Optional(Type.String()) },
  { ref: 'ClientError' },
)

export type ClientError = Static<typeof ClientErrorSchema>

export const ClientErrorResponseSchema = Type.Object(
  { error: Type.Optional(ClientErrorSchema) },
  {
    ref: 'ClientErrorResponse',
    examples: [
      { error: { message: 'Authorization information (Header: %s) is missing or invalid.' } },
    ],
  },
)

export type ClientErrorResponse = Static<typeof ClientErrorResponseSchema>

export const ConversationRateSchema = Type.Object(
  {
    conversation_rate: Type.Optional(Type.Number()),
    from_currency: Type.Optional(CurrencySchema),
    to_currency: Type.Optional(CurrencySchema),
  },
  { ref: 'ConversationRate' },
)

export type ConversationRate = Static<typeof ConversationRateSchema>

export const VatSchema = Type.Union(
  [
    Type.Literal('0%'),
    Type.Literal('1%'),
    Type.Literal('10%'),
    Type.Literal('11%'),
    Type.Literal('12%'),
    Type.Literal('13%'),
    Type.Literal('14%'),
    Type.Literal('15%'),
    Type.Literal('16%'),
    Type.Literal('17%'),
    Type.Literal('18%'),
    Type.Literal('19%'),
    Type.Literal('2%'),
    Type.Literal('20%'),
    Type.Literal('21%'),
    Type.Literal('22%'),
    Type.Literal('23%'),
    Type.Literal('24%'),
    Type.Literal('25%'),
    Type.Literal('26%'),
    Type.Literal('27%'),
    Type.Literal('3%'),
    Type.Literal('4%'),
    Type.Literal('5%'),
    Type.Literal('6%'),
    Type.Literal('7%'),
    Type.Literal('8%'),
    Type.Literal('9%'),
    Type.Literal('AAM'),
    Type.Literal('AM'),
    Type.Literal('EU'),
    Type.Literal('EUK'),
    Type.Literal('F.AFA'),
    Type.Literal('FAD'),
    Type.Literal('K.AFA'),
    Type.Literal('MAA'),
    Type.Literal('TAM'),
    Type.Literal('ÁKK'),
    Type.Literal('ÁTHK'),
  ],
  { ref: 'Vat' },
)

export type Vat = Static<typeof VatSchema>

export const DocumentItemSchema = Type.Object(
  {
    gross_amount: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    net_amount: Type.Optional(Type.Number()),
    net_unit_amount: Type.Optional(Type.Number()),
    product_id: Type.Optional(Type.Integer()),
    quantity: Type.Optional(Type.Number()),
    vat: Type.Optional(VatSchema),
    vat_amount: Type.Optional(Type.Number()),
  },
  { ref: 'DocumentItem' },
)

export type DocumentItem = Static<typeof DocumentItemSchema>

export const DocumentLanguageSchema = Type.Union(
  [
    Type.Literal('de'),
    Type.Literal('en'),
    Type.Literal('fr'),
    Type.Literal('hr'),
    Type.Literal('hu'),
    Type.Literal('it'),
    Type.Literal('ro'),
    Type.Literal('sk'),
  ],
  { ref: 'DocumentLanguage' },
)

export type DocumentLanguage = Static<typeof DocumentLanguageSchema>

export const DocumentNotificationStatusSchema = Type.Union(
  [
    Type.Literal('closed'),
    Type.Literal('downloaded'),
    Type.Literal('failed'),
    Type.Literal('none'),
    Type.Literal('opened'),
    Type.Literal('readed'),
  ],
  { ref: 'DocumentNotificationStatus' },
)

export type DocumentNotificationStatus = Static<typeof DocumentNotificationStatusSchema>

export const DocumentBankAccountSchema = Type.Object(
  {
    account_number: Type.String(),
    account_number_iban: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String(),
    swift: Type.Optional(Type.String()),
  },
  { ref: 'DocumentBankAccount' },
)

export type DocumentBankAccount = Static<typeof DocumentBankAccountSchema>

export const DocumentOrganizationSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    bank_account: Type.Optional(DocumentBankAccountSchema),
    cash_settled: Type.Optional(Type.Boolean()),
    eu_tax_number: Type.Optional(Type.String()),
    ev_number: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    small_taxpayer: Type.Optional(Type.Boolean()),
    tax_number: Type.Optional(Type.String()),
  },
  { ref: 'DocumentOrganization' },
)

export type DocumentOrganization = Static<typeof DocumentOrganizationSchema>

export const PartnerUpsertSchema = Type.Object(
  {
    account_number: Type.Optional(Type.String()),
    address: AddressSchema,
    emails: Type.Optional(Type.Array(Type.String())),
    general_ledger_number: Type.Optional(Type.String()),
    iban: Type.Optional(Type.String()),
    name: Type.String(),
    phone: Type.Optional(Type.String()),
    swift: Type.Optional(Type.String()),
    taxcode: Type.Optional(Type.String()),
  },
  { ref: 'PartnerUpsert' },
)

export type PartnerUpsert = Static<typeof PartnerUpsertSchema>

export const PartnerSchema = Type.Intersect(
  [PartnerUpsertSchema, Type.Object({ id: Type.Optional(Type.Integer()) })],
  { ref: 'Partner' },
)

export type Partner = Static<typeof PartnerSchema>

export const PaymentMethodSchema = Type.Union(
  [
    Type.Literal('aruhitel'),
    Type.Literal('bankcard'),
    Type.Literal('barion'),
    Type.Literal('barter'),
    Type.Literal('cash'),
    Type.Literal('cash_on_delivery'),
    Type.Literal('coupon'),
    Type.Literal('elore_utalas'),
    Type.Literal('ep_kartya'),
    Type.Literal('kompenzacio'),
    Type.Literal('levonas'),
    Type.Literal('online_bankcard'),
    Type.Literal('payoneer'),
    Type.Literal('paypal'),
    Type.Literal('paypal_utolag'),
    Type.Literal('payu'),
    Type.Literal('pick_pack_pont'),
    Type.Literal('postai_csekk'),
    Type.Literal('postautalvany'),
    Type.Literal('skrill'),
    Type.Literal('szep_card'),
    Type.Literal('transferwise'),
    Type.Literal('upwork'),
    Type.Literal('utalvany'),
    Type.Literal('valto'),
    Type.Literal('wire_transfer'),
  ],
  { ref: 'PaymentMethod' },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const PaymentStatusSchema = Type.Union(
  [
    Type.Literal('expired'),
    Type.Literal('none'),
    Type.Literal('outstanding'),
    Type.Literal('paid'),
    Type.Literal('partially_paid'),
  ],
  { ref: 'PaymentStatus' },
)

export type PaymentStatus = Static<typeof PaymentStatusSchema>

export const OnlinePaymentSchema = Type.Union(
  [Type.Literal(''), Type.Literal('Barion'), Type.Literal('SimplePay'), Type.Literal('no')],
  { ref: 'OnlinePayment' },
)

export type OnlinePayment = Static<typeof OnlinePaymentSchema>

export const RoundSchema = Type.Union(
  [Type.Literal('five'), Type.Literal('none'), Type.Literal('one'), Type.Literal('ten')],
  { ref: 'Round' },
)

export type Round = Static<typeof RoundSchema>

export const DocumentSettingsSchema = Type.Object(
  {
    mediated_service: Type.Optional(Type.Boolean({ default: false })),
    online_payment: Type.Optional(OnlinePaymentSchema),
    place_id: Type.Optional(Type.Integer()),
    round: Type.Optional(RoundSchema),
    without_financial_fulfillment: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'DocumentSettings' },
)

export type DocumentSettings = Static<typeof DocumentSettingsSchema>

export const DocumentVatRateSummarySchema = Type.Object(
  {
    vat_name: Type.Optional(Type.String()),
    vat_percentage: Type.Optional(Type.Number()),
    vat_rate_gross_amount: Type.Optional(Type.Number()),
    vat_rate_net_amount: Type.Optional(Type.Number()),
    vat_rate_vat_amount: Type.Optional(Type.Number()),
    vat_rate_vat_amount_local: Type.Optional(Type.Number()),
  },
  { ref: 'DocumentVatRateSummary' },
)

export type DocumentVatRateSummary = Static<typeof DocumentVatRateSummarySchema>

export const DocumentSummarySchema = Type.Object(
  {
    gross_amount_local: Type.Optional(Type.Number()),
    net_amount: Type.Optional(Type.Number()),
    net_amount_local: Type.Optional(Type.Number()),
    vat_amount: Type.Optional(Type.Number()),
    vat_amount_local: Type.Optional(Type.Number()),
    vat_rate_summary: Type.Optional(Type.Array(DocumentVatRateSummarySchema)),
  },
  { ref: 'DocumentSummary' },
)

export type DocumentSummary = Static<typeof DocumentSummarySchema>

export const DocumentTypeSchema = Type.Union(
  [
    Type.Literal('advance'),
    Type.Literal('canceled'),
    Type.Literal('cancellation'),
    Type.Literal('draft'),
    Type.Literal('invoice'),
    Type.Literal('proforma'),
  ],
  { ref: 'DocumentType' },
)

export type DocumentType = Static<typeof DocumentTypeSchema>

export const DocumentSchema = Type.Object(
  {
    block_id: Type.Optional(Type.Integer({ description: "DocumentBlock's identifier." })),
    cancelled: Type.Optional(Type.Boolean()),
    comment: Type.Optional(Type.String()),
    conversion_rate: Type.Optional(Type.Number()),
    currency: Type.Optional(CurrencySchema),
    due_date: Type.Optional(Type.String({ format: 'date' })),
    electronic: Type.Optional(Type.Boolean()),
    fulfillment_date: Type.Optional(Type.String({ format: 'date' })),
    gross_total: Type.Optional(Type.Number({ description: "The document's gross total price." })),
    id: Type.Optional(Type.Integer({ description: "The document's unique identifier." })),
    invoice_date: Type.Optional(Type.String({ format: 'date' })),
    invoice_number: Type.Optional(
      Type.String({
        description: "The document's invoice number.",
        examples: ['PREFIX / 2020-000001'],
      }),
    ),
    items: Type.Optional(Type.Array(DocumentItemSchema)),
    language: Type.Optional(DocumentLanguageSchema),
    notification_status: Type.Optional(DocumentNotificationStatusSchema),
    organization: Type.Optional(DocumentOrganizationSchema),
    paid_date: Type.Optional(Type.String({ format: 'date' })),
    partner: Type.Optional(PartnerSchema),
    payment_method: Type.Optional(PaymentMethodSchema),
    payment_status: Type.Optional(PaymentStatusSchema),
    settings: Type.Optional(DocumentSettingsSchema),
    summary: Type.Optional(DocumentSummarySchema),
    tags: Type.Optional(Type.Array(Type.String())),
    type: Type.Optional(DocumentTypeSchema),
  },
  { ref: 'Document', description: 'Document object representing your invoice.' },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentBlockSchema = Type.Object(
  {
    custom_field1: Type.Optional(Type.String()),
    custom_field2: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    prefix: Type.Optional(Type.String()),
  },
  { ref: 'DocumentBlock' },
)

export type DocumentBlock = Static<typeof DocumentBlockSchema>

export const DocumentBlockListSchema = Type.Object(
  {
    current_page: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Array(DocumentBlockSchema)),
    last_page: Type.Optional(Type.Integer()),
    next_page_url: Type.Optional(Type.String()),
    per_page: Type.Optional(Type.Integer()),
    prev_page_url: Type.Optional(Type.String()),
    total: Type.Optional(Type.Integer()),
  },
  {
    ref: 'DocumentBlockList',
    description:
      'A object with a data property that contains an array of up to limit document blocks. Each entry in the array is a separate document block object. If no more document block are available, the resulting array will be empty.',
  },
)

export type DocumentBlockList = Static<typeof DocumentBlockListSchema>

export const DocumentItemDataSchema = Type.Object(
  { product_id: Type.Integer(), quantity: Type.Number() },
  { ref: 'DocumentItemData' },
)

export type DocumentItemData = Static<typeof DocumentItemDataSchema>

export const UnitPriceTypeSchema = Type.Union([Type.Literal('gross'), Type.Literal('net')], {
  ref: 'UnitPriceType',
})

export type UnitPriceType = Static<typeof UnitPriceTypeSchema>

export const DocumentProductDataSchema = Type.Object(
  {
    comment: Type.Optional(Type.String()),
    name: Type.String(),
    quantity: Type.Number(),
    unit: Type.String(),
    unit_price: Type.Number(),
    unit_price_type: UnitPriceTypeSchema,
    vat: VatSchema,
  },
  { ref: 'DocumentProductData' },
)

export type DocumentProductData = Static<typeof DocumentProductDataSchema>

export const DocumentInsertTypeSchema = Type.Union(
  [
    Type.Literal('advance'),
    Type.Literal('draft'),
    Type.Literal('invoice'),
    Type.Literal('proforma'),
  ],
  { ref: 'DocumentInsertType' },
)

export type DocumentInsertType = Static<typeof DocumentInsertTypeSchema>

export const DocumentInsertSchema = Type.Object(
  {
    bank_account_id: Type.Optional(Type.Integer()),
    block_id: Type.Integer(),
    comment: Type.Optional(Type.String()),
    conversion_rate: Type.Optional(Type.Number({ default: 1 })),
    currency: CurrencySchema,
    due_date: Type.String({ format: 'date' }),
    electronic: Type.Optional(Type.Boolean({ default: false })),
    fulfillment_date: Type.String({ format: 'date' }),
    items: Type.Optional(
      Type.Array(Type.Union([DocumentItemDataSchema, DocumentProductDataSchema])),
    ),
    language: DocumentLanguageSchema,
    paid: Type.Optional(Type.Boolean({ default: false })),
    partner_id: Type.Integer(),
    payment_method: PaymentMethodSchema,
    settings: Type.Optional(DocumentSettingsSchema),
    type: DocumentInsertTypeSchema,
    vendor_id: Type.Optional(Type.String()),
  },
  { ref: 'DocumentInsert' },
)

export type DocumentInsert = Static<typeof DocumentInsertSchema>

export const DocumentListSchema = Type.Object(
  {
    current_page: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Array(DocumentSchema)),
    last_page: Type.Optional(Type.Integer()),
    next_page_url: Type.Optional(Type.String()),
    per_page: Type.Optional(Type.Integer()),
    prev_page_url: Type.Optional(Type.String()),
    total: Type.Optional(Type.Integer()),
  },
  {
    ref: 'DocumentList',
    description:
      'A object with a data property that contains an array of up to limit documents. Each entry in the array is a separate document object. If no more documents are available, the resulting array will be empty.',
  },
)

export type DocumentList = Static<typeof DocumentListSchema>

export const DocumentPublicUrlSchema = Type.Object(
  { public_url: Type.Optional(Type.String()) },
  { ref: 'DocumentPublicUrl' },
)

export type DocumentPublicUrl = Static<typeof DocumentPublicUrlSchema>

export const IdSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), legacy_id: Type.Optional(Type.Integer()) },
  { ref: 'Id' },
)

export type Id = Static<typeof IdSchema>

export const OnlineSzamlaStatusMessageSchema = Type.Object(
  {
    human_readable_message: Type.Optional(Type.String()),
    validation_error_code: Type.Optional(Type.String()),
    validation_result_code: Type.Optional(Type.String()),
  },
  { ref: 'OnlineSzamlaStatusMessage' },
)

export type OnlineSzamlaStatusMessage = Static<typeof OnlineSzamlaStatusMessageSchema>

export const OnlineSzamlaStatusSchema = Type.Object(
  {
    messages: Type.Optional(Type.Array(OnlineSzamlaStatusMessageSchema)),
    status: Type.Optional(Type.String()),
    transaction_id: Type.Optional(Type.String()),
  },
  { ref: 'OnlineSzamlaStatus' },
)

export type OnlineSzamlaStatus = Static<typeof OnlineSzamlaStatusSchema>

export const OrganizationDataSchema = Type.Object(
  { tax_code: Type.Optional(Type.String()) },
  { ref: 'OrganizationData' },
)

export type OrganizationData = Static<typeof OrganizationDataSchema>

export const PartnerListSchema = Type.Object(
  {
    current_page: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Array(PartnerSchema)),
    last_page: Type.Optional(Type.Integer()),
    next_page_url: Type.Optional(Type.String()),
    per_page: Type.Optional(Type.Integer()),
    prev_page_url: Type.Optional(Type.String()),
    total: Type.Optional(Type.Integer()),
  },
  {
    ref: 'PartnerList',
    description:
      'A object with a data property that contains an array of up to limit partners. Each entry in the array is a separate partner object. If no more partners are available, the resulting array will be empty.',
  },
)

export type PartnerList = Static<typeof PartnerListSchema>

export const PaymentHistorySchema = Type.Object(
  {
    conversion_rate: Type.Optional(Type.Number()),
    date: Type.String({ format: 'date' }),
    payment_method: PaymentMethodSchema,
    price: Type.Number(),
    voucher_number: Type.Optional(Type.String()),
  },
  { ref: 'PaymentHistory' },
)

export type PaymentHistory = Static<typeof PaymentHistorySchema>

export const ProductSchema = Type.Object(
  {
    comment: Type.Optional(Type.String()),
    currency: CurrencySchema,
    general_ledger_number: Type.Optional(Type.String()),
    general_ledger_taxcode: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.String(),
    net_unit_price: Type.Optional(Type.Number()),
    unit: Type.String(),
    vat: VatSchema,
  },
  { ref: 'Product' },
)

export type Product = Static<typeof ProductSchema>

export const ProductListSchema = Type.Object(
  {
    current_page: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Array(ProductSchema)),
    last_page: Type.Optional(Type.Integer()),
    next_page_url: Type.Optional(Type.String()),
    per_page: Type.Optional(Type.Integer()),
    prev_page_url: Type.Optional(Type.String()),
    total: Type.Optional(Type.Integer()),
  },
  {
    ref: 'ProductList',
    description:
      'A object with a data property that contains an array of up to limit products. Each entry in the array is a separate product object. If no more products are available, the resulting array will be empty.',
  },
)

export type ProductList = Static<typeof ProductListSchema>

export const SendDocumentSchema = Type.Object(
  { emails: Type.Optional(Type.Array(Type.String())) },
  { ref: 'SendDocument' },
)

export type SendDocument = Static<typeof SendDocumentSchema>

export const ServerErrorSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    trace_id: Type.Optional(
      Type.String({ description: 'You should send us this ID to investigate the issue.' }),
    ),
  },
  { ref: 'ServerError' },
)

export type ServerError = Static<typeof ServerErrorSchema>

export const ServerErrorResponseSchema = Type.Object(
  { error: Type.Optional(ServerErrorSchema) },
  {
    ref: 'ServerErrorResponse',
    examples: [
      {
        error: { message: 'Internal Server Error.', trace_id: '664b218f93954a3480cb0ddb8f919c3f' },
      },
    ],
  },
)

export type ServerErrorResponse = Static<typeof ServerErrorResponseSchema>

export const ValidationErrorSchema = Type.Object(
  { field: Type.Optional(Type.String()), message: Type.Optional(Type.String()) },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const ValidationErrorResponseSchema = Type.Object(
  {
    errors: Type.Optional(Type.Array(ValidationErrorSchema)),
    message: Type.Optional(Type.String()),
  },
  { ref: 'ValidationErrorResponse' },
)

export type ValidationErrorResponse = Static<typeof ValidationErrorResponseSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-KEY', type: 'apiKey' }

export const BadRequestResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorResponseSchema)) },
  },
  description: 'The request is malformed.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const ForbiddenResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorResponseSchema)) },
  },
  description: "Authenticated user doesn't have access to the resource.",
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const NotFoundResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorResponseSchema)) },
  },
  description: 'Non-existent resource is requested.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const ServerErrorResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ServerErrorResponseSchema)) },
  },
  description: 'Internal server error.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const UnauthorizedResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorResponseSchema)) },
  },
  description: 'Authorization information is missing or invalid.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const UnprocessableEntityResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ValidationErrorResponseSchema)) },
  },
  description: 'Validation errors occured.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Limit': {
      description: 'Request limit per minute.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
