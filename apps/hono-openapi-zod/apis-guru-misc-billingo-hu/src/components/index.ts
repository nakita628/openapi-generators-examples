import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CountrySchema = z
  .enum([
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
  .meta({ ref: 'Country' })

export type Country = z.infer<typeof CountrySchema>

export const AddressSchema = z
  .object({
    address: z.string(),
    city: z.string(),
    country_code: CountrySchema,
    post_code: z.string(),
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const CurrencySchema = z
  .enum([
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
  .meta({ ref: 'Currency' })

export type Currency = z.infer<typeof CurrencySchema>

export const BankAccountSchema = z
  .object({
    account_number: z.string(),
    account_number_iban: z.string().exactOptional(),
    currency: CurrencySchema,
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    need_qr: z.boolean().default(false).exactOptional(),
    swift: z.string().exactOptional(),
  })
  .meta({ ref: 'BankAccount' })

export type BankAccount = z.infer<typeof BankAccountSchema>

export const BankAccountListSchema = z
  .object({
    current_page: z.int().exactOptional(),
    data: z.array(BankAccountSchema).exactOptional(),
    last_page: z.int().exactOptional(),
    next_page_url: z.string().exactOptional(),
    per_page: z.int().exactOptional(),
    prev_page_url: z.string().exactOptional(),
    total: z.int().exactOptional(),
  })
  .meta({
    description:
      'A object with a data property that contains an array of up to limit bank accounts. Each entry in the array is a separate bank account object. If no more bank accounts are available, the resulting array will be empty.',
  })
  .meta({ ref: 'BankAccountList' })

export type BankAccountList = z.infer<typeof BankAccountListSchema>

export const ClientErrorSchema = z
  .object({ message: z.string().exactOptional() })
  .meta({ ref: 'ClientError' })

export type ClientError = z.infer<typeof ClientErrorSchema>

export const ClientErrorResponseSchema = z
  .object({ error: ClientErrorSchema.exactOptional() })
  .meta({
    examples: [
      { error: { message: 'Authorization information (Header: %s) is missing or invalid.' } },
    ],
  })
  .meta({ ref: 'ClientErrorResponse' })

export type ClientErrorResponse = z.infer<typeof ClientErrorResponseSchema>

export const ConversationRateSchema = z
  .object({
    conversation_rate: z.float32().exactOptional(),
    from_currency: CurrencySchema.exactOptional(),
    to_currency: CurrencySchema.exactOptional(),
  })
  .meta({ ref: 'ConversationRate' })

export type ConversationRate = z.infer<typeof ConversationRateSchema>

export const VatSchema = z
  .enum([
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
  .meta({ ref: 'Vat' })

export type Vat = z.infer<typeof VatSchema>

export const DocumentItemSchema = z
  .object({
    gross_amount: z.float32().exactOptional(),
    name: z.string().exactOptional(),
    net_amount: z.float32().exactOptional(),
    net_unit_amount: z.float32().exactOptional(),
    product_id: z.int().exactOptional(),
    quantity: z.float32().exactOptional(),
    vat: VatSchema.exactOptional(),
    vat_amount: z.float32().exactOptional(),
  })
  .meta({ ref: 'DocumentItem' })

export type DocumentItem = z.infer<typeof DocumentItemSchema>

export const DocumentLanguageSchema = z
  .enum(['de', 'en', 'fr', 'hr', 'hu', 'it', 'ro', 'sk'])
  .meta({ ref: 'DocumentLanguage' })

export type DocumentLanguage = z.infer<typeof DocumentLanguageSchema>

export const DocumentNotificationStatusSchema = z
  .enum(['closed', 'downloaded', 'failed', 'none', 'opened', 'readed'])
  .meta({ ref: 'DocumentNotificationStatus' })

export type DocumentNotificationStatus = z.infer<typeof DocumentNotificationStatusSchema>

export const DocumentBankAccountSchema = z
  .object({
    account_number: z.string(),
    account_number_iban: z.string().exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    swift: z.string().exactOptional(),
  })
  .meta({ ref: 'DocumentBankAccount' })

export type DocumentBankAccount = z.infer<typeof DocumentBankAccountSchema>

export const DocumentOrganizationSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    bank_account: DocumentBankAccountSchema.exactOptional(),
    cash_settled: z.boolean().exactOptional(),
    eu_tax_number: z.string().exactOptional(),
    ev_number: z.string().exactOptional(),
    name: z.string().exactOptional(),
    small_taxpayer: z.boolean().exactOptional(),
    tax_number: z.string().exactOptional(),
  })
  .meta({ ref: 'DocumentOrganization' })

export type DocumentOrganization = z.infer<typeof DocumentOrganizationSchema>

export const PartnerUpsertSchema = z
  .object({
    account_number: z.string().exactOptional(),
    address: AddressSchema,
    emails: z.array(z.string()).exactOptional(),
    general_ledger_number: z.string().exactOptional(),
    iban: z.string().exactOptional(),
    name: z.string(),
    phone: z.string().exactOptional(),
    swift: z.string().exactOptional(),
    taxcode: z.string().exactOptional(),
  })
  .meta({ ref: 'PartnerUpsert' })

export type PartnerUpsert = z.infer<typeof PartnerUpsertSchema>

export const PartnerSchema = z
  .intersection(PartnerUpsertSchema, z.object({ id: z.int().exactOptional() }))
  .meta({ ref: 'Partner' })

export type Partner = z.infer<typeof PartnerSchema>

export const PaymentMethodSchema = z
  .enum([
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
  .meta({ ref: 'PaymentMethod' })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const PaymentStatusSchema = z
  .enum(['expired', 'none', 'outstanding', 'paid', 'partially_paid'])
  .meta({ ref: 'PaymentStatus' })

export type PaymentStatus = z.infer<typeof PaymentStatusSchema>

export const OnlinePaymentSchema = z
  .enum(['', 'Barion', 'SimplePay', 'no'])
  .meta({ ref: 'OnlinePayment' })

export type OnlinePayment = z.infer<typeof OnlinePaymentSchema>

export const RoundSchema = z.enum(['five', 'none', 'one', 'ten']).meta({ ref: 'Round' })

export type Round = z.infer<typeof RoundSchema>

export const DocumentSettingsSchema = z
  .object({
    mediated_service: z.boolean().default(false).exactOptional(),
    online_payment: OnlinePaymentSchema.exactOptional(),
    place_id: z.int().exactOptional(),
    round: RoundSchema.exactOptional(),
    without_financial_fulfillment: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'DocumentSettings' })

export type DocumentSettings = z.infer<typeof DocumentSettingsSchema>

export const DocumentVatRateSummarySchema = z
  .object({
    vat_name: z.string().exactOptional(),
    vat_percentage: z.float32().exactOptional(),
    vat_rate_gross_amount: z.float32().exactOptional(),
    vat_rate_net_amount: z.float32().exactOptional(),
    vat_rate_vat_amount: z.float32().exactOptional(),
    vat_rate_vat_amount_local: z.float32().exactOptional(),
  })
  .meta({ ref: 'DocumentVatRateSummary' })

export type DocumentVatRateSummary = z.infer<typeof DocumentVatRateSummarySchema>

export const DocumentSummarySchema = z
  .object({
    gross_amount_local: z.float32().exactOptional(),
    net_amount: z.float32().exactOptional(),
    net_amount_local: z.float32().exactOptional(),
    vat_amount: z.float32().exactOptional(),
    vat_amount_local: z.float32().exactOptional(),
    vat_rate_summary: z.array(DocumentVatRateSummarySchema).exactOptional(),
  })
  .meta({ ref: 'DocumentSummary' })

export type DocumentSummary = z.infer<typeof DocumentSummarySchema>

export const DocumentTypeSchema = z
  .enum(['advance', 'canceled', 'cancellation', 'draft', 'invoice', 'proforma'])
  .meta({ ref: 'DocumentType' })

export type DocumentType = z.infer<typeof DocumentTypeSchema>

export const DocumentSchema = z
  .object({
    block_id: z.int().meta({ description: "DocumentBlock's identifier." }).exactOptional(),
    cancelled: z.boolean().exactOptional(),
    comment: z.string().exactOptional(),
    conversion_rate: z.float32().exactOptional(),
    currency: CurrencySchema.exactOptional(),
    due_date: z.iso.date().exactOptional(),
    electronic: z.boolean().exactOptional(),
    fulfillment_date: z.iso.date().exactOptional(),
    gross_total: z
      .float32()
      .meta({ description: "The document's gross total price." })
      .exactOptional(),
    id: z.int().meta({ description: "The document's unique identifier." }).exactOptional(),
    invoice_date: z.iso.date().exactOptional(),
    invoice_number: z
      .string()
      .meta({ description: "The document's invoice number.", examples: ['PREFIX / 2020-000001'] })
      .exactOptional(),
    items: z.array(DocumentItemSchema).exactOptional(),
    language: DocumentLanguageSchema.exactOptional(),
    notification_status: DocumentNotificationStatusSchema.exactOptional(),
    organization: DocumentOrganizationSchema.exactOptional(),
    paid_date: z.iso.date().exactOptional(),
    partner: PartnerSchema.exactOptional(),
    payment_method: PaymentMethodSchema.exactOptional(),
    payment_status: PaymentStatusSchema.exactOptional(),
    settings: DocumentSettingsSchema.exactOptional(),
    summary: DocumentSummarySchema.exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    type: DocumentTypeSchema.exactOptional(),
  })
  .meta({ description: 'Document object representing your invoice.' })
  .meta({ ref: 'Document' })

export type Document = z.infer<typeof DocumentSchema>

export const DocumentBlockSchema = z
  .object({
    custom_field1: z.string().exactOptional(),
    custom_field2: z.string().exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
    prefix: z.string().exactOptional(),
  })
  .meta({ ref: 'DocumentBlock' })

export type DocumentBlock = z.infer<typeof DocumentBlockSchema>

export const DocumentBlockListSchema = z
  .object({
    current_page: z.int().exactOptional(),
    data: z.array(DocumentBlockSchema).exactOptional(),
    last_page: z.int().exactOptional(),
    next_page_url: z.string().exactOptional(),
    per_page: z.int().exactOptional(),
    prev_page_url: z.string().exactOptional(),
    total: z.int().exactOptional(),
  })
  .meta({
    description:
      'A object with a data property that contains an array of up to limit document blocks. Each entry in the array is a separate document block object. If no more document block are available, the resulting array will be empty.',
  })
  .meta({ ref: 'DocumentBlockList' })

export type DocumentBlockList = z.infer<typeof DocumentBlockListSchema>

export const DocumentItemDataSchema = z
  .object({ product_id: z.int(), quantity: z.float32() })
  .meta({ ref: 'DocumentItemData' })

export type DocumentItemData = z.infer<typeof DocumentItemDataSchema>

export const UnitPriceTypeSchema = z.enum(['gross', 'net']).meta({ ref: 'UnitPriceType' })

export type UnitPriceType = z.infer<typeof UnitPriceTypeSchema>

export const DocumentProductDataSchema = z
  .object({
    comment: z.string().exactOptional(),
    name: z.string(),
    quantity: z.float32(),
    unit: z.string(),
    unit_price: z.float32(),
    unit_price_type: UnitPriceTypeSchema,
    vat: VatSchema,
  })
  .meta({ ref: 'DocumentProductData' })

export type DocumentProductData = z.infer<typeof DocumentProductDataSchema>

export const DocumentInsertTypeSchema = z
  .enum(['advance', 'draft', 'invoice', 'proforma'])
  .meta({ ref: 'DocumentInsertType' })

export type DocumentInsertType = z.infer<typeof DocumentInsertTypeSchema>

export const DocumentInsertSchema = z
  .object({
    bank_account_id: z.int().exactOptional(),
    block_id: z.int(),
    comment: z.string().exactOptional(),
    conversion_rate: z.float32().default(1).exactOptional(),
    currency: CurrencySchema,
    due_date: z.iso.date(),
    electronic: z.boolean().default(false).exactOptional(),
    fulfillment_date: z.iso.date(),
    items: z.array(z.xor([DocumentItemDataSchema, DocumentProductDataSchema])).exactOptional(),
    language: DocumentLanguageSchema,
    paid: z.boolean().default(false).exactOptional(),
    partner_id: z.int(),
    payment_method: PaymentMethodSchema,
    settings: DocumentSettingsSchema.exactOptional(),
    type: DocumentInsertTypeSchema,
    vendor_id: z.string().exactOptional(),
  })
  .meta({ ref: 'DocumentInsert' })

export type DocumentInsert = z.infer<typeof DocumentInsertSchema>

export const DocumentListSchema = z
  .object({
    current_page: z.int().exactOptional(),
    data: z.array(DocumentSchema).exactOptional(),
    last_page: z.int().exactOptional(),
    next_page_url: z.string().exactOptional(),
    per_page: z.int().exactOptional(),
    prev_page_url: z.string().exactOptional(),
    total: z.int().exactOptional(),
  })
  .meta({
    description:
      'A object with a data property that contains an array of up to limit documents. Each entry in the array is a separate document object. If no more documents are available, the resulting array will be empty.',
  })
  .meta({ ref: 'DocumentList' })

export type DocumentList = z.infer<typeof DocumentListSchema>

export const DocumentPublicUrlSchema = z
  .object({ public_url: z.string().exactOptional() })
  .meta({ ref: 'DocumentPublicUrl' })

export type DocumentPublicUrl = z.infer<typeof DocumentPublicUrlSchema>

export const IdSchema = z
  .object({ id: z.int().exactOptional(), legacy_id: z.int().exactOptional() })
  .meta({ ref: 'Id' })

export type Id = z.infer<typeof IdSchema>

export const OnlineSzamlaStatusMessageSchema = z
  .object({
    human_readable_message: z.string().exactOptional(),
    validation_error_code: z.string().exactOptional(),
    validation_result_code: z.string().exactOptional(),
  })
  .meta({ ref: 'OnlineSzamlaStatusMessage' })

export type OnlineSzamlaStatusMessage = z.infer<typeof OnlineSzamlaStatusMessageSchema>

export const OnlineSzamlaStatusSchema = z
  .object({
    messages: z.array(OnlineSzamlaStatusMessageSchema).exactOptional(),
    status: z.string().exactOptional(),
    transaction_id: z.string().exactOptional(),
  })
  .meta({ ref: 'OnlineSzamlaStatus' })

export type OnlineSzamlaStatus = z.infer<typeof OnlineSzamlaStatusSchema>

export const OrganizationDataSchema = z
  .object({ tax_code: z.string().exactOptional() })
  .meta({ ref: 'OrganizationData' })

export type OrganizationData = z.infer<typeof OrganizationDataSchema>

export const PartnerListSchema = z
  .object({
    current_page: z.int().exactOptional(),
    data: z.array(PartnerSchema).exactOptional(),
    last_page: z.int().exactOptional(),
    next_page_url: z.string().exactOptional(),
    per_page: z.int().exactOptional(),
    prev_page_url: z.string().exactOptional(),
    total: z.int().exactOptional(),
  })
  .meta({
    description:
      'A object with a data property that contains an array of up to limit partners. Each entry in the array is a separate partner object. If no more partners are available, the resulting array will be empty.',
  })
  .meta({ ref: 'PartnerList' })

export type PartnerList = z.infer<typeof PartnerListSchema>

export const PaymentHistorySchema = z
  .object({
    conversion_rate: z.float32().exactOptional(),
    date: z.iso.date(),
    payment_method: PaymentMethodSchema,
    price: z.float32(),
    voucher_number: z.string().exactOptional(),
  })
  .meta({ ref: 'PaymentHistory' })

export type PaymentHistory = z.infer<typeof PaymentHistorySchema>

export const ProductSchema = z
  .object({
    comment: z.string().exactOptional(),
    currency: CurrencySchema,
    general_ledger_number: z.string().exactOptional(),
    general_ledger_taxcode: z.string().exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string(),
    net_unit_price: z.float32().exactOptional(),
    unit: z.string(),
    vat: VatSchema,
  })
  .meta({ ref: 'Product' })

export type Product = z.infer<typeof ProductSchema>

export const ProductListSchema = z
  .object({
    current_page: z.int().exactOptional(),
    data: z.array(ProductSchema).exactOptional(),
    last_page: z.int().exactOptional(),
    next_page_url: z.string().exactOptional(),
    per_page: z.int().exactOptional(),
    prev_page_url: z.string().exactOptional(),
    total: z.int().exactOptional(),
  })
  .meta({
    description:
      'A object with a data property that contains an array of up to limit products. Each entry in the array is a separate product object. If no more products are available, the resulting array will be empty.',
  })
  .meta({ ref: 'ProductList' })

export type ProductList = z.infer<typeof ProductListSchema>

export const SendDocumentSchema = z
  .object({ emails: z.array(z.string()).exactOptional() })
  .meta({ ref: 'SendDocument' })

export type SendDocument = z.infer<typeof SendDocumentSchema>

export const ServerErrorSchema = z
  .object({
    message: z.string().exactOptional(),
    trace_id: z
      .string()
      .meta({ description: 'You should send us this ID to investigate the issue.' })
      .exactOptional(),
  })
  .meta({ ref: 'ServerError' })

export type ServerError = z.infer<typeof ServerErrorSchema>

export const ServerErrorResponseSchema = z
  .object({ error: ServerErrorSchema.exactOptional() })
  .meta({
    examples: [
      {
        error: { message: 'Internal Server Error.', trace_id: '664b218f93954a3480cb0ddb8f919c3f' },
      },
    ],
  })
  .meta({ ref: 'ServerErrorResponse' })

export type ServerErrorResponse = z.infer<typeof ServerErrorResponseSchema>

export const ValidationErrorSchema = z
  .object({ field: z.string().exactOptional(), message: z.string().exactOptional() })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const ValidationErrorResponseSchema = z
  .object({
    errors: z.array(ValidationErrorSchema).exactOptional(),
    message: z.string().exactOptional(),
  })
  .meta({ ref: 'ValidationErrorResponse' })

export type ValidationErrorResponse = z.infer<typeof ValidationErrorResponseSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-KEY', type: 'apiKey' }

export const BadRequestResponse = {
  content: { 'application/json': { schema: resolver(ClientErrorResponseSchema) } },
  description: 'The request is malformed.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(z.int32()),
    },
    'X-RateLimit-Limit': { description: 'Request limit per minute.', schema: resolver(z.int32()) },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(z.int32()),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(z.int32()),
    },
  },
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: resolver(ClientErrorResponseSchema) } },
  description: "Authenticated user doesn't have access to the resource.",
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(z.int32()),
    },
    'X-RateLimit-Limit': { description: 'Request limit per minute.', schema: resolver(z.int32()) },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(z.int32()),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(z.int32()),
    },
  },
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(ClientErrorResponseSchema) } },
  description: 'Non-existent resource is requested.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(z.int32()),
    },
    'X-RateLimit-Limit': { description: 'Request limit per minute.', schema: resolver(z.int32()) },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(z.int32()),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(z.int32()),
    },
  },
}
export const ServerErrorResponse = {
  content: { 'application/json': { schema: resolver(ServerErrorResponseSchema) } },
  description: 'Internal server error.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(z.int32()),
    },
    'X-RateLimit-Limit': { description: 'Request limit per minute.', schema: resolver(z.int32()) },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(z.int32()),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(z.int32()),
    },
  },
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: resolver(ClientErrorResponseSchema) } },
  description: 'Authorization information is missing or invalid.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(z.int32()),
    },
    'X-RateLimit-Limit': { description: 'Request limit per minute.', schema: resolver(z.int32()) },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(z.int32()),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(z.int32()),
    },
  },
}
export const UnprocessableEntityResponse = {
  content: { 'application/json': { schema: resolver(ValidationErrorResponseSchema) } },
  description: 'Validation errors occured.',
  headers: {
    'Retry-After': {
      description: 'How many seconds you have to wait before making new request.',
      schema: resolver(z.int32()),
    },
    'X-RateLimit-Limit': { description: 'Request limit per minute.', schema: resolver(z.int32()) },
    'X-RateLimit-Remaining': {
      description: 'The number of requests left for the time window.',
      schema: resolver(z.int32()),
    },
    'X-RateLimit-Reset': {
      description: 'The timestamp at which the current rate limit window resets.',
      schema: resolver(z.int32()),
    },
  },
}
