import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RequestIdSchema = type('string').describe(
  'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
)

export type RequestId = typeof RequestIdSchema.infer

export const AccountIdSchema = type('string')
  .and(/^slr_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this account, prefixed with `slr_`.')

export type AccountId = typeof AccountIdSchema.infer

export const EmailSchema = type('string.email')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
  .describe('Email address for this entity.')

export type Email = typeof EmailSchema.infer

export const AccountDetailsSchema = type({
  id: AccountIdSchema.describe('Unique Paddle ID for this account, prefixed with `slr_`.'),
  legacy_id: type('string | null').describe(
    'Numeric ID for this account. Include this value when contacting Paddle support. Use `id` to identify this account programmatically.',
  ),
  legal_name: type('string | null').describe(
    'Registered legal name of the business that operates this account. Shown at checkout. Only Paddle can change this, so contact Paddle support to update it.',
  ),
  display_name: type('string | null').describe(
    'Name shown to customers on invoices, receipts, and in the Paddle customer portal. Only Paddle can change this, so contact Paddle support to update it.',
  ),
  website: type('string | null').describe(
    'Website for the product or service sold through this account. Only Paddle can change this, so contact Paddle support to update it.',
  ),
  email: type(EmailSchema)
    .or('null')
    .describe(
      'Contact email address for this account. Paddle uses it for account and payout correspondence, and it may be shown to customers as a support contact.',
    ),
}).describe('Represents the business identity of an account.')

export type AccountDetails = typeof AccountDetailsSchema.infer

export const MetaSchema = type({
  request_id: type('string').describe(
    'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
  ),
}).describe('Information about this response.')

export type Meta = typeof MetaSchema.infer

export const ErrorResponseTypeSchema = type("'request_error' | 'api_error'").describe(
  'Represents an error.',
)

export type ErrorResponseType = typeof ErrorResponseTypeSchema.infer

export const ErrorItemSchema = type({
  field: type('string').describe('Field where validation error occurred.'),
  message: type('string').describe('Information about how the field failed validation.'),
  '+': 'reject',
})

export type ErrorItem = typeof ErrorItemSchema.infer

export const ApiErrorSchema = type({
  type: ErrorResponseTypeSchema.describe('Type of error encountered.'),
  code: type('string').describe(
    'Short snake case string that describes this error. Use to search the error reference.',
  ),
  detail: type('string').describe(
    'Some information about what went wrong as a human-readable string.',
  ),
  documentation_url: type('string.url').describe(
    'Link to a page in the error reference for this specific error.',
  ),
  'errors?': type(ErrorItemSchema)
    .array()
    .describe("List of validation errors. Only returned when there's a validation error."),
  '+': 'reject',
}).describe('Represents an error.')

export type ApiError = typeof ApiErrorSchema.infer

export const ErrorResponseSchema = type({
  error: ApiErrorSchema.describe('Represents an error.'),
  meta: MetaSchema,
}).describe(
  'An error occurred. Check the `type`, `code`, and `detail` in the returned error object for more information.\n\nValidation errors include an array of `errors` with information about which fields failed validation.',
)

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const AccountDetailsUpdateSchema = type({
  'email?': EmailSchema.describe(
    "Contact email address for this account. Must be unique across Paddle accounts, so a value already in use returns an `account_email_conflict` error. You can't clear it, because Paddle uses it for account and payout correspondence.",
  ),
  '+': 'reject',
}).describe('Represents the business identity of your account when updating it.')

export type AccountDetailsUpdate = typeof AccountDetailsUpdateSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.')

export type CreatedAt = typeof CreatedAtSchema.infer

export const UpdatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.')

export type UpdatedAt = typeof UpdatedAtSchema.infer

export const CountryCodeSupportedSchema = type
  .enumerated(
    'AD',
    'AE',
    'AG',
    'AI',
    'AL',
    'AM',
    'AO',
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
    'BV',
    'BW',
    'BZ',
    'CA',
    'CC',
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
    'MA',
    'MC',
    'MD',
    'ME',
    'MF',
    'MG',
    'MH',
    'MK',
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
    'VG',
    'VI',
    'VN',
    'VU',
    'WF',
    'WS',
    'XK',
    'YT',
    'ZA',
    'ZM',
  )
  .describe(
    "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  )

export type CountryCodeSupported = typeof CountryCodeSupportedSchema.infer

export const CountryCodeNonSupportedSchema = type
  .enumerated(
    'AF',
    'AQ',
    'AN',
    'BY',
    'CD',
    'CF',
    'CU',
    'CS',
    'HT',
    'IR',
    'KP',
    'LY',
    'ML',
    'MM',
    'NI',
    'RU',
    'SO',
    'SS',
    'SD',
    'SY',
    'VE',
    'YE',
    'ZW',
  )
  .describe(
    "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  )

export type CountryCodeNonSupported = typeof CountryCodeNonSupportedSchema.infer

export const CountryCodeSchema = type(CountryCodeSupportedSchema).or(CountryCodeNonSupportedSchema)

export type CountryCode = typeof CountryCodeSchema.infer

export const NameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('Full name.')

export type Name = typeof NameSchema.infer

export const AddressIdSchema = type('string')
  .and(/^add_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this address entity, prefixed with `add_`.')

export type AddressId = typeof AddressIdSchema.infer

export const CustomDataSchema = type({})
  .narrow((data) => Object.values(data).every((value) => type('unknown').allows(value)))
  .describe('Your own structured key-value data.')

export type CustomData = typeof CustomDataSchema.infer

export const ExternalIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .describe('Reference or identifier for this entity from the provider where it was imported from.')

export type ExternalId = typeof ExternalIdSchema.infer

export const ImportMetaSchema = type({
  'external_id?': type(ExternalIdSchema).or('null'),
  imported_from: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Name of the platform or provider where this entity was imported from.'),
}).describe('Import information for this entity. `null` if this entity is not imported.')

export type ImportMeta = typeof ImportMetaSchema.infer

export const AddressCreateSchema = type({
  'id?': AddressIdSchema,
  'description?': type('string | null').describe('Memorable description for this address.'),
  'first_line?': type('string | null').describe('First line of this address.'),
  'second_line?': type('string | null').describe('Second line of this address.'),
  'city?': type('string | null').describe('City of this address.'),
  'postal_code?': type('string | null').describe(
    'ZIP or postal code of this address. Required for some countries.',
  ),
  'region?': type('string | null').describe('State, county, or region of this address.'),
  country_code: CountryCodeSchema.describe(
    'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
  ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'import_meta?': type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  '+': 'reject',
}).describe('Represents an address entity when creating addresses.')

export type AddressCreate = typeof AddressCreateSchema.infer

export const CustomerIdSchema = type('string')
  .and(/^ctm_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this customer entity, prefixed with `ctm_`.')

export type CustomerId = typeof CustomerIdSchema.infer

export const AddressDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('Memorable description for this address.')

export type AddressDescription = typeof AddressDescriptionSchema.infer

export const AddressFirstLineSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('First line of this address.')

export type AddressFirstLine = typeof AddressFirstLineSchema.infer

export const AddressSecondLineSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('Second line of this address.')

export type AddressSecondLine = typeof AddressSecondLineSchema.infer

export const AddressCitySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .describe('City of this address.')

export type AddressCity = typeof AddressCitySchema.infer

export const AddressPostalCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .describe('ZIP or postal code of this address. Required for some countries.')

export type AddressPostalCode = typeof AddressPostalCodeSchema.infer

export const AddressRegionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .describe('State, county, or region of this address.')

export type AddressRegion = typeof AddressRegionSchema.infer

export const StatusSchema = type("'active' | 'archived'").describe(
  'Whether this entity can be used in Paddle.',
)

export type Status = typeof StatusSchema.infer

export const AddressSchema = type({
  id: AddressIdSchema,
  customer_id: CustomerIdSchema.describe(
    'Paddle ID for the customer related to this address, prefixed with `ctm_`.',
  ),
  description: type(AddressDescriptionSchema).or('null'),
  first_line: type(AddressFirstLineSchema).or('null'),
  second_line: type(AddressSecondLineSchema).or('null'),
  city: type(AddressCitySchema).or('null'),
  postal_code: type(AddressPostalCodeSchema).or('null'),
  region: type(AddressRegionSchema).or('null'),
  country_code: CountryCodeSchema.describe(
    'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
  ),
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  status: StatusSchema,
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  import_meta: type(ImportMetaSchema).or('null'),
}).describe('Represents an address entity.')

export type Address = typeof AddressSchema.infer

export const StatusQuerySchema = type("'active' | 'archived'").describe(
  'Whether this entity can be used in Paddle.',
)

export type StatusQuery = typeof StatusQuerySchema.infer

export const PaginationSchema = type({
  per_page: type('number.integer').describe(
    'Number of entities per page for this response. May differ from the number requested if the requested number is greater than the maximum.',
  ),
  next: type('string.url').describe(
    'URL containing the query parameters of the original request, along with the `after` parameter that marks the starting point of the next page. Always returned, even if `has_more` is `false`.',
  ),
  has_more: type('boolean').describe('Whether this response has another page.'),
  'estimated_total?': type('number.integer').describe(
    "Estimated number of entities for this response.\n\nFor datasets with 100,000 or fewer matches, returns the exact count. For datasets with more than 100,000 matches, returns `100001` to indicate that more than 100,000 entities match. Returns `-1` when counting is skipped or couldn't be calculated.\n\nUse `has_more` and `next` to page through all results rather than relying on `estimated_total` for an exact count.",
  ),
}).describe('Keys used for working with paginated results.')

export type Pagination = typeof PaginationSchema.infer

export const PaginatedMetaSchema = type({
  request_id: type('string').describe(
    'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
  ),
  pagination: PaginationSchema,
}).describe('Information about this response.')

export type PaginatedMeta = typeof PaginatedMetaSchema.infer

export const AddressUpdateSchema = type({
  'description?': type('string | null').describe('Memorable description for this address.'),
  'first_line?': type('string | null').describe('First line of this address.'),
  'second_line?': type('string | null').describe('Second line of this address.'),
  'city?': type('string | null').describe('City of this address.'),
  'postal_code?': type('string | null').describe(
    'ZIP or postal code of this address. Required for some countries.',
  ),
  'region?': type('string | null').describe('State, county, or region of this address.'),
  'country_code?': CountryCodeSchema.describe(
    'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
  ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'status?': StatusSchema,
  '+': 'reject',
}).describe('Represents an address entity when updating addresses.')

export type AddressUpdate = typeof AddressUpdateSchema.infer

export const AdjustmentIdSchema = type('string')
  .and(/^adj_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this adjustment entity, prefixed with `adj_`.')

export type AdjustmentId = typeof AdjustmentIdSchema.infer

export const AdjustmentActionSchema = type(
  "'credit' | 'refund' | 'chargeback' | 'chargeback_reverse' | 'chargeback_warning' | 'chargeback_warning_reverse' | 'credit_reverse'",
).describe('How this adjustment impacts the related transaction.')

export type AdjustmentAction = typeof AdjustmentActionSchema.infer

export const AdjustmentTypeSchema = type("'full' | 'partial'").describe(
  'Type of adjustment. Use `full` to adjust the grand total for the related transaction. Include an `items` array when creating a `partial` adjustment. If omitted, defaults to `partial`.',
)

export type AdjustmentType = typeof AdjustmentTypeSchema.infer

export const TransactionIdSchema = type('string')
  .and(/^txn_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this transaction entity, prefixed with `txn_`.')

export type TransactionId = typeof TransactionIdSchema.infer

export const SubscriptionIdSchema = type('string')
  .and(/^sub_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this subscription entity, prefixed with `sub_`.')

export type SubscriptionId = typeof SubscriptionIdSchema.infer

export const CurrencyCodeSchema = type
  .enumerated(
    'USD',
    'EUR',
    'GBP',
    'JPY',
    'AUD',
    'CAD',
    'CHF',
    'HKD',
    'SGD',
    'SEK',
    'ARS',
    'BRL',
    'CLP',
    'CNY',
    'COP',
    'CZK',
    'DKK',
    'HUF',
    'ILS',
    'INR',
    'KRW',
    'MXN',
    'NOK',
    'NZD',
    'PEN',
    'PLN',
    'RUB',
    'THB',
    'TRY',
    'TWD',
    'UAH',
    'VND',
    'ZAR',
  )
  .describe('Supported three-letter ISO 4217 currency code.')

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const AdjustmentStatusSchema = type(
  "'pending_approval' | 'approved' | 'rejected' | 'reversed'",
).describe(
  "Status of this adjustment. Set automatically by Paddle.\n\nMost refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but some are automatically approved. For sandbox accounts, Paddle automatically approves refunds every ten minutes.\n\nCredit adjustments don't require approval from Paddle, so they're created as `approved`.",
)

export type AdjustmentStatus = typeof AdjustmentStatusSchema.infer

export const AdjustmentItemIdSchema = type('string')
  .and(/^adjitm_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.')

export type AdjustmentItemId = typeof AdjustmentItemIdSchema.infer

export const TransactionItemIdSchema = type('string')
  .and(/^txnitm_[a-z\d]{26}$/)
  .describe(
    'Unique Paddle ID for this transaction item, prefixed with `txnitm_`. Used when working with [adjustments](https://developer.paddle.com/build/transactions/create-transaction-adjustments).',
  )

export type TransactionItemId = typeof TransactionItemIdSchema.infer

export const AdjustmentItemTypeSchema = type("'full' | 'partial' | 'tax' | 'proration'").describe(
  'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
)

export type AdjustmentItemType = typeof AdjustmentItemTypeSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('RFC 3339 datetime string.')

export type Timestamp = typeof TimestampSchema.infer

export const TimePeriodSchema = type({
  starts_at: TimestampSchema.describe('RFC 3339 datetime string of when this period starts.'),
  ends_at: TimestampSchema.describe('RFC 3339 datetime string of when this period ends.'),
})

export type TimePeriod = typeof TimePeriodSchema.infer

export const TransactionItemProrationSchema = type({
  rate: type('string').describe('Rate used to calculate proration.'),
  billing_period: TimePeriodSchema.describe('Billing period that proration is based on.'),
}).describe(
  'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
)

export type TransactionItemProration = typeof TransactionItemProrationSchema.infer

export const AdjustmentItemTotalsSchema = type({
  subtotal: type('string').describe('Amount multiplied by quantity.'),
  tax: type('string').describe('Total tax on the subtotal.'),
  total: type('string').describe('Total after tax.'),
}).describe('Breakdown of the total for an adjustment item.')

export type AdjustmentItemTotals = typeof AdjustmentItemTotalsSchema.infer

export const AdjustmentTotalsSchema = type({
  subtotal: type('string').describe('Total before tax. For tax adjustments, the value is 0.'),
  tax: type('string').describe('Total tax on the subtotal.'),
  total: type('string').describe('Total after tax.'),
  fee: type('string').describe('Total fee taken by Paddle for this adjustment.'),
  'retained_fee?': type('string').describe('Paddle fees retained for this adjustment.'),
  earnings: type('string').describe(
    'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.',
  ),
  currency_code: CurrencyCodeSchema.describe(
    'Three-letter ISO 4217 currency code used for this adjustment.',
  ),
}).describe('Breakdown of the total for an adjustment.')

export type AdjustmentTotals = typeof AdjustmentTotalsSchema.infer

export const CurrencyCodeChargebackSchema = type("'AUD' | 'CAD' | 'EUR' | 'GBP' | 'USD'").describe(
  'Three-letter ISO 4217 currency code for chargeback fees.',
)

export type CurrencyCodeChargeback = typeof CurrencyCodeChargebackSchema.infer

export const AdjustmentPayoutTotalsChargebackFeeOriginalSchema = type({
  amount: type('string').describe('Fee amount for this chargeback in the original currency.'),
  currency_code: CurrencyCodeChargebackSchema.describe(
    'Three-letter ISO 4217 currency code for the original chargeback fee.',
  ),
})

export type AdjustmentPayoutTotalsChargebackFeeOriginal =
  typeof AdjustmentPayoutTotalsChargebackFeeOriginalSchema.infer

export const AdjustmentPayoutTotalsChargebackFeeSchema = type({
  amount: type('string').describe('Chargeback fee converted into the payout currency.'),
  original: type(AdjustmentPayoutTotalsChargebackFeeOriginalSchema)
    .or('null')
    .describe(
      'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
    ),
})

export type AdjustmentPayoutTotalsChargebackFee =
  typeof AdjustmentPayoutTotalsChargebackFeeSchema.infer

export const CurrencyCodePayoutSchema = type(
  "'AUD' | 'CAD' | 'CHF' | 'CNY' | 'CZK' | 'DKK' | 'EUR' | 'GBP' | 'HUF' | 'PLN' | 'SEK' | 'USD' | 'ZAR'",
).describe('Supported three-letter ISO 4217 currency code for payouts from Paddle.')

export type CurrencyCodePayout = typeof CurrencyCodePayoutSchema.infer

export const AdjustmentPayoutTotalsSchema = type({
  subtotal: type('string').describe('Adjustment total before tax and fees.'),
  tax: type('string').describe('Total tax on the adjustment subtotal.'),
  total: type('string').describe('Adjustment total after tax.'),
  fee: type('string').describe('Adjusted Paddle fee.'),
  retained_fee: type('string').describe('Paddle fees retained for this adjustment.'),
  'chargeback_fee?': AdjustmentPayoutTotalsChargebackFeeSchema.describe(
    'Chargeback fees incurred for this adjustment. Only returned when the adjustment `action` is `chargeback` or `chargeback_warning`.',
  ),
  earnings: type('string').describe(
    'Adjusted payout earnings. This is the adjustment total plus adjusted fees.',
  ),
  currency_code: CurrencyCodePayoutSchema.describe(
    'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
  ),
}).describe('Breakdown of how this adjustment affects your payout balance.')

export type AdjustmentPayoutTotals = typeof AdjustmentPayoutTotalsSchema.infer

export const AdjustmentTaxRatesUsedItemTotalsSchema = type({
  subtotal: type('string').describe('Total before tax. For tax adjustments, the value is 0.'),
  tax: type('string').describe('Total tax on the subtotal.'),
  total: type('string').describe('Total after tax.'),
}).describe('Calculated totals for the tax applied to this adjustment.')

export type AdjustmentTaxRatesUsedItemTotals = typeof AdjustmentTaxRatesUsedItemTotalsSchema.infer

export const AdjustmentTaxRatesUsedSchema = type({
  tax_rate: type('string').describe('Rate used to calculate tax for this adjustment.'),
  totals: AdjustmentTaxRatesUsedItemTotalsSchema.describe(
    'Calculated totals for the tax applied to this adjustment.',
  ),
}).describe('List of tax rates applied for this adjustment.')

export type AdjustmentTaxRatesUsed = typeof AdjustmentTaxRatesUsedSchema.infer

export const AdjustmentSchema = type({
  id: AdjustmentIdSchema,
  action: AdjustmentActionSchema,
  type: AdjustmentTypeSchema,
  transaction_id: TransactionIdSchema.describe(
    'Paddle ID of the transaction that this adjustment is for, prefixed with `txn_`.',
  ),
  subscription_id: type(SubscriptionIdSchema)
    .or('null')
    .describe(
      'Paddle ID for the subscription related to this adjustment, prefixed with `sub_`.\nSet automatically by Paddle based on the `subscription_id` of the related transaction.',
    ),
  customer_id: CustomerIdSchema.describe(
    'Paddle ID for the customer related to this adjustment, prefixed with `ctm_`.\nSet automatically by Paddle based on the `customer_id` of the related transaction.',
  ),
  reason: type('string').describe(
    'Why this adjustment was created. Appears in the Paddle dashboard. Retained for record-keeping purposes.',
  ),
  'credit_applied_to_balance?': type('boolean | null').describe(
    "Whether this adjustment was applied to the related customer's credit balance. Only returned for `credit` adjustments.",
  ),
  currency_code: CurrencyCodeSchema.describe(
    'Three-letter ISO 4217 currency code for this adjustment. Set automatically by Paddle based on the `currency_code` of the related transaction.',
  ),
  status: AdjustmentStatusSchema,
  items: type(
    type(
      type({
        id: AdjustmentItemIdSchema.describe(
          'Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.',
        ),
        item_id: TransactionItemIdSchema.describe(
          'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
        ),
        type: AdjustmentItemTypeSchema.describe(
          'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
        ),
        amount: type('string | null').describe(
          'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
        ),
        proration: type(TransactionItemProrationSchema)
          .or('null')
          .describe('How proration was calculated for this adjustment item.'),
        totals: AdjustmentItemTotalsSchema,
      }),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'List of items on this adjustment. Required if `type` is not populated or set to `partial`.',
    ),
  totals: AdjustmentTotalsSchema,
  payout_totals: type(AdjustmentPayoutTotalsSchema)
    .or('null')
    .describe('Breakdown of how this adjustment affects your payout balance.'),
  tax_rates_used: type(AdjustmentTaxRatesUsedSchema).array(),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
}).describe('Represents an adjustment entity.')

export type Adjustment = typeof AdjustmentSchema.infer

export const AdjustmentItemSchema = type({
  item_id: TransactionItemIdSchema.describe(
    'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
  ),
  type: AdjustmentItemTypeSchema.describe(
    'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
  ),
  amount: type('string | null').describe(
    'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
  ),
  proration: type(TransactionItemProrationSchema)
    .or('null')
    .describe('How proration was calculated for this adjustment item.'),
  totals: AdjustmentItemTotalsSchema,
})

export type AdjustmentItem = typeof AdjustmentItemSchema.infer

export const AdjustmentActionQuerySchema = type(
  "'credit' | 'refund' | 'chargeback' | 'chargeback_reverse' | 'chargeback_warning' | 'chargeback_warning_reverse' | 'credit_reverse'",
).describe('How this adjustment impacts the related transaction.')

export type AdjustmentActionQuery = typeof AdjustmentActionQuerySchema.infer

export const AdjustmentStatusQuerySchema = type(
  "'pending_approval' | 'approved' | 'rejected' | 'reversed'",
).describe(
  'Return entities that match the specified status. Use a comma-separated list to specify multiple status values.',
)

export type AdjustmentStatusQuery = typeof AdjustmentStatusQuerySchema.infer

export const AdjustmentTaxModeSchema = type("'external' | 'internal'").describe(
  'Whether the amounts to be adjusted are inclusive or exclusive of tax. If `internal`, adjusted amounts are considered to be inclusive of tax. If `external`, Paddle calculates the tax and adds it to the amounts provided.\n\nOnly valid for adjustments where the `type` is `partial`.\n\nIf omitted, defaults to `internal`.',
)

export type AdjustmentTaxMode = typeof AdjustmentTaxModeSchema.infer

export const AdjustmentItemCreateSchema = type({
  item_id: TransactionItemIdSchema.describe(
    'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
  ),
  type: AdjustmentItemTypeSchema.describe(
    'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
  ),
  'amount?': type('string | null').describe(
    'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
  ),
})

export type AdjustmentItemCreate = typeof AdjustmentItemCreateSchema.infer

export const AdjustmentCreateSchema = type({
  action: AdjustmentActionSchema,
  'type?': AdjustmentTypeSchema,
  'tax_mode?': AdjustmentTaxModeSchema,
  transaction_id: TransactionIdSchema.describe(
    "Paddle ID of the transaction that this adjustment is for, prefixed with `txn_`.\n\nAutomatically-collected transactions must be `completed`; manually-collected transactions must have a status of `billed` or `past_due`\n\nYou can't create an adjustment for a transaction that has a refund that's pending approval.",
  ),
  reason: type('string')
    .and(/.*\S.*/)
    .describe(
      'Why this adjustment was created. Appears in the Paddle dashboard. Retained for recordkeeping purposes.',
    ),
  'items?': type(type(AdjustmentItemCreateSchema).array())
    .or('null')
    .describe(
      'List of transaction items to adjust. Required if `type` is not populated or set to `partial`.',
    ),
}).describe('Represents an adjustment entity when creating adjustments.')

export type AdjustmentCreate = typeof AdjustmentCreateSchema.infer

export const DispositionSchema = type("'attachment' | 'inline'")

export type Disposition = typeof DispositionSchema.infer

export const AdjustmentCreditNotePdfSchema = type({
  url: type('string').describe('URL of the requested resource.'),
})

export type AdjustmentCreditNotePdf = typeof AdjustmentCreditNotePdfSchema.infer

export const ImageUrlSchema = type('string.url')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('A URL to an image.')

export type ImageUrl = typeof ImageUrlSchema.infer

export const BalanceCurrencyCodeSchema = type("'AUD' | 'CAD' | 'EUR' | 'GBP' | 'USD'").describe(
  'Supported three-letter ISO 4217 currency code for balance currencies.',
)

export type BalanceCurrencyCode = typeof BalanceCurrencyCodeSchema.infer

export const BalanceCurrencySchema = type({
  primary: BalanceCurrencyCodeSchema.describe(
    "Currency that your Paddle balance is currently held in and paid out from. Set by Paddle. When you change `preferred`, Paddle updates this to match. That's immediately if more than one currency is in `enabled` or your balance is zero, otherwise after your next payout.",
  ),
  preferred: BalanceCurrencyCodeSchema.describe(
    "Currency that you'd like your Paddle balance to be held in and paid out from.",
  ),
  enabled: type(BalanceCurrencyCodeSchema)
    .array()
    .describe('Currencies that are enabled to hold a balance for this account. Set by Paddle.'),
}).describe('Represents the balance currency settings for your account.')

export type BalanceCurrency = typeof BalanceCurrencySchema.infer

export const BalanceCurrencyUpdateSchema = type({
  'preferred?': BalanceCurrencyCodeSchema.describe(
    "Currency that you'd like your Paddle balance to be held in and paid out from. If more than one currency is in `enabled`, it must be one of them.",
  ),
  '+': 'reject',
}).describe('Represents the balance currency settings for your account when updating them.')

export type BalanceCurrencyUpdate = typeof BalanceCurrencyUpdateSchema.infer

export const CheckoutDomainHostSchema = type(
  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
).describe('Checkout domain name.')

export type CheckoutDomainHost = typeof CheckoutDomainHostSchema.infer

export const BusinessIdSchema = type('string')
  .and(/^biz_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this business entity, prefixed with `biz_`.')

export type BusinessId = typeof BusinessIdSchema.infer

export const ContactsCreateSchema = type({
  'name?': NameSchema.describe('Full name of this contact.'),
  email: EmailSchema.describe('Email address for this contact.'),
})

export type ContactsCreate = typeof ContactsCreateSchema.infer

export const BusinessCreateSchema = type({
  'id?': BusinessIdSchema,
  name: NameSchema.describe('Name of this business.'),
  'company_number?': type('string | null').describe('Company number for this business.'),
  'tax_identifier?': type('string | null').describe('Tax or VAT Number for this business.'),
  'contacts?': type(type(ContactsCreateSchema).array())
    .or('null')
    .describe('List of contacts related to this business, typically used for sending invoices.'),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'import_meta?': type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  '+': 'reject',
}).describe('Represents a business entity when creating businesses.')

export type BusinessCreate = typeof BusinessCreateSchema.infer

export const BusinessContactsItemSchema = type({
  name: NameSchema.describe('Full name of this contact.'),
  email: EmailSchema.describe('Email address for this contact.'),
})

export type BusinessContactsItem = typeof BusinessContactsItemSchema.infer

export const BusinessSchema = type({
  id: BusinessIdSchema,
  customer_id: CustomerIdSchema.describe(
    'Paddle ID for the customer related to this business, prefixed with `ctm_`.',
  ),
  name: NameSchema.describe('Name of this business.'),
  company_number: type('string | null').describe('Company number for this business.'),
  tax_identifier: type('string | null').describe('Tax or VAT Number for this business.'),
  status: StatusSchema,
  contacts: type(type(BusinessContactsItemSchema).array())
    .and(type('unknown[] <= 100'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of contacts related to this business, typically used for sending invoices.'),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
}).describe('Represents a business entity.')

export type Business = typeof BusinessSchema.infer

export const BusinessUpdateSchema = type({
  'name?': NameSchema.describe('Name of this business.'),
  'company_number?': type('string | null').describe('Company number for this business.'),
  'tax_identifier?': type('string | null').describe('Tax or VAT Number for this business.'),
  'status?': StatusSchema,
  'contacts?': type(type(ContactsCreateSchema).array())
    .or('null')
    .describe('List of contacts related to this business, typically used for sending invoices.'),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  '+': 'reject',
}).describe('Represents a business entity when updating businesses.')

export type BusinessUpdate = typeof BusinessUpdateSchema.infer

export const PriceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
  .describe(
    'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
  )

export type PriceName = typeof PriceNameSchema.infer

export const EventIdSchema = type('string')
  .and(/^evt_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this event, prefixed with `evt_`.')

export type EventId = typeof EventIdSchema.infer

export const PaymentMethodIdSchema = type('string')
  .and(/^paymtd_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this payment method entity, prefixed with `paymtd_`.')

export type PaymentMethodId = typeof PaymentMethodIdSchema.infer

export const ClientTokenIdSchema = type('string')
  .and(/^ctkn_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`.')

export type ClientTokenId = typeof ClientTokenIdSchema.infer

export const ClientTokenTokenSchema = type('string').describe(
  'A client-side token, prefixed with `test` or `live` depending on the environment of your account.  Pass as the `token` parameter when initializing Paddle.js to authenticate.',
)

export type ClientTokenToken = typeof ClientTokenTokenSchema.infer

export const ClientTokenNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
  .describe('Short name of this client-side token. Typically unique and human-identifiable.')

export type ClientTokenName = typeof ClientTokenNameSchema.infer

export const ClientTokenDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe(
    "Short description of this client-side token. Typically gives details about what the token is used for and where it's used.",
  )

export type ClientTokenDescription = typeof ClientTokenDescriptionSchema.infer

export const ClientTokenStatusSchema = type("'active' | 'revoked'").describe(
  'Status of this client-side token.',
)

export type ClientTokenStatus = typeof ClientTokenStatusSchema.infer

export const TaxCategorySchema = type(
  "'digital-goods' | 'ebooks' | 'implementation-services' | 'professional-services' | 'saas' | 'software-programming-services' | 'standard' | 'training-services' | 'website-hosting'",
).describe(
  'Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.',
)

export type TaxCategory = typeof TaxCategorySchema.infer

export const DiscountIdSchema = type('string')
  .and(/^dsc_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this discount, prefixed with `dsc_`.')

export type DiscountId = typeof DiscountIdSchema.infer

export const DiscountStatusSchema = type("'active' | 'archived'").describe(
  'Whether this entity can be used in Paddle.',
)

export type DiscountStatus = typeof DiscountStatusSchema.infer

export const DiscountCodeSchema = type('string')
  .and(/^[a-zA-Z0-9]{1,32}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .describe(
    'Unique code that customers can use to apply this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.',
  )

export type DiscountCode = typeof DiscountCodeSchema.infer

export const DiscountTypeSchema = type("'flat' | 'flat_per_seat' | 'percentage'").describe(
  'Type of discount. Determines how this discount impacts the checkout or transaction total.',
)

export type DiscountType = typeof DiscountTypeSchema.infer

export const DiscountRestrictToSchema = type('string').and(/^(pri|pro)_[a-z\d]{26}$/)

export type DiscountRestrictTo = typeof DiscountRestrictToSchema.infer

export const DiscountModeSchema = type("'standard' | 'custom'").describe(
  'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
)

export type DiscountMode = typeof DiscountModeSchema.infer

export const DiscountGroupIdSchema = type('string')
  .and(/^dsg_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this discount group, prefixed with `dsg_`.')

export type DiscountGroupId = typeof DiscountGroupIdSchema.infer

export const PublicTransactionOriginSchema = type(
  "'api' | 'subscription_charge' | 'subscription_payment_method_change' | 'subscription_recurring' | 'subscription_update' | 'web'",
)

export type PublicTransactionOrigin = typeof PublicTransactionOriginSchema.infer

export const TransactionOriginSchema = PublicTransactionOriginSchema

export type TransactionOrigin = typeof TransactionOriginSchema.infer

export const CollectionModeSchema = type("'automatic' | 'manual'").describe(
  'How payment is collected. `automatic` for checkout, `manual` for invoices.',
)

export type CollectionMode = typeof CollectionModeSchema.infer

export const DurationIntervalSchema = type("'day' | 'week' | 'month' | 'year'")

export type DurationInterval = typeof DurationIntervalSchema.infer

export const DurationSchema = type({
  interval: DurationIntervalSchema.describe('Unit of time.'),
  frequency: type('number.integer >= 1').describe('Amount of time.'),
})

export type Duration = typeof DurationSchema.infer

export const BillingDetailsSchema = type({
  enable_checkout: type('boolean').describe(
    'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
  ),
  purchase_order_number: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Customer purchase order number. Appears on invoice documents.'),
  additional_information: type('string | null').describe(
    'Notes or other information to include on this invoice. Appears on invoice documents.',
  ),
  payment_terms: DurationSchema.describe(
    'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
  ),
}).describe('Details for invoicing. Required if `collection_mode` is `manual`.')

export type BillingDetails = typeof BillingDetailsSchema.infer

export const PriceIdSchema = type('string')
  .and(/^pri_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this price, prefixed with `pri_`.')

export type PriceId = typeof PriceIdSchema.infer

export const ProductIdSchema = type('string')
  .and(/^pro_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this product, prefixed with `pro_`.')

export type ProductId = typeof ProductIdSchema.infer

export const CatalogTypeSchema = type("'custom' | 'standard'").describe(
  'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
)

export type CatalogType = typeof CatalogTypeSchema.infer

export const PriceRequiresPaymentMethodSchema = type('boolean').describe(
  'Whether this price requires a payment method (`true`) or not (`false`) when trialing. If `false`, customers can sign up for subscription without entering their payment details, often referred to as a "cardless trial."',
)

export type PriceRequiresPaymentMethod = typeof PriceRequiresPaymentMethodSchema.infer

export const MoneyOptionalCurrencySchema = type({
  amount: type('string').describe(
    'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
  ),
  'currency_code?': CurrencyCodeSchema,
}).describe(
  'A representation of monetary value unformatted in the lowest denomination with optional currency code.',
)

export type MoneyOptionalCurrency = typeof MoneyOptionalCurrencySchema.infer

export const PriceTrialUnitPriceOverrideSchema = type({
  country_codes: type(type(CountryCodeSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
    ),
  unit_price: MoneyOptionalCurrencySchema.describe(
    'Override price. This price applies to customers located in the countries for this unit price override.',
  ),
  '+': 'reject',
}).describe(
  'Override price for the trial period. Customers located in the listed countries are charged the override price during the trial.',
)

export type PriceTrialUnitPriceOverride = typeof PriceTrialUnitPriceOverrideSchema.infer

export const PriceTrialDurationSchema = type({
  interval: DurationIntervalSchema.describe('Unit of time.'),
  frequency: type('number.integer >= 1').describe('Amount of time.'),
  requires_payment_method: PriceRequiresPaymentMethodSchema,
  'unit_price?': type(MoneyOptionalCurrencySchema)
    .or('null')
    .describe(
      'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
    ),
  'unit_price_overrides?': type(type(PriceTrialUnitPriceOverrideSchema).array())
    .and(type('unknown[] <= 250'))
    .describe(
      'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
    ),
})

export type PriceTrialDuration = typeof PriceTrialDurationSchema.infer

export const TaxModeSchema = type(
  "'account_setting' | 'external' | 'internal' | 'location'",
).describe('How tax is calculated for this price.')

export type TaxMode = typeof TaxModeSchema.infer

export const MoneySchema = type({
  amount: type('string').describe(
    'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
  ),
  currency_code: CurrencyCodeSchema,
}).describe(
  'A base representation of monetary value unformatted in the lowest denomination with currency code.',
)

export type Money = typeof MoneySchema.infer

export const UnitPriceOverrideSchema = type({
  country_codes: type(type(CountryCodeSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
    ),
  unit_price: MoneySchema.describe(
    'Override price. This price applies to customers located in the countries for this unit price override.',
  ),
  '+': 'reject',
})

export type UnitPriceOverride = typeof UnitPriceOverrideSchema.infer

export const PriceQuantitySchema = type({
  minimum: type('number.integer >= 1 & number.integer <= 999999999').describe(
    'Minimum quantity of the product related to this price that can be bought. Required if `maximum` set.',
  ),
  maximum: type('number.integer >= 1 & number.integer <= 999999999').describe(
    'Maximum quantity of the product related to this price that can be bought. Required if `minimum` set. Must be greater than or equal to the `minimum` value.',
  ),
})

export type PriceQuantity = typeof PriceQuantitySchema.infer

export const TotalsSchema = type({
  subtotal: type('string').describe(
    'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
  ),
  discount: type('string').describe(
    'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
  ),
  tax: type('string').describe('Total tax on the subtotal.'),
  total: type('string').describe('Total after discount and tax.'),
}).describe('Breakdown of a charge in the lowest denomination of a currency (e.g. cents for USD).')

export type Totals = typeof TotalsSchema.infer

export const TransactionDetailsTaxRatesUsedItemSchema = type({
  tax_rate: type('string').describe('Rate used to calculate tax for this transaction.'),
  totals: TotalsSchema.describe('Calculated totals for the tax applied to this transaction.'),
})

export type TransactionDetailsTaxRatesUsedItem =
  typeof TransactionDetailsTaxRatesUsedItemSchema.infer

export const TransactionTotalsSchema = type({
  subtotal: type('string').describe(
    'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
  ),
  discount: type('string').describe(
    'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
  ),
  tax: type('string').describe('Total tax on the subtotal.'),
  total: type('string').describe('Total after discount and tax.'),
  credit: type('string').describe(
    "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
  ),
  credit_to_balance: type('string').describe(
    'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
  ),
  balance: type('string').describe('Total due on a transaction after credits and any payments.'),
  grand_total: type('string').describe(
    'Total due on a transaction after credits but before any payments.',
  ),
  grand_total_tax: type('string').describe(
    'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
  ),
  fee: type('string | null').describe(
    'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
  ),
  earnings: type('string | null').describe(
    'Total earnings for this transaction. This is the total minus the Paddle fee. `null` until the transaction is `completed` and the fee is processed.',
  ),
  currency_code: CurrencyCodeSchema.describe(
    'Three-letter ISO 4217 currency code of the currency used for this transaction.',
  ),
}).describe(
  'Breakdown of the total for a transaction. These numbers can be negative when dealing with subscription updates that result in credit.',
)

export type TransactionTotals = typeof TransactionTotalsSchema.infer

export const TransactionTotalsAdjustedSchema = type({
  subtotal: type('string').describe(
    'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
  ),
  tax: type('string').describe('Total tax on the subtotal.'),
  total: type('string').describe('Total after tax.'),
  grand_total: type('string').describe('Total due after credits but before any payments.'),
  grand_total_tax: type('string').describe(
    'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
  ),
  fee: type('string | null').describe(
    'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
  ),
  retained_fee: type('string').describe('Total Paddle fees retained for this adjustment.'),
  earnings: type('string | null').describe(
    'Total earnings for this transaction. This is the total minus the fee.\n`null` until the transaction is `completed` and the fee is processed.',
  ),
  currency_code: CurrencyCodeSchema.describe(
    'Three-letter ISO 4217 currency code of the currency used for this transaction.',
  ),
}).describe('Breakdown of the totals for a transaction after adjustments.')

export type TransactionTotalsAdjusted = typeof TransactionTotalsAdjustedSchema.infer

export const CurrencyExchangeRateSchema = type('string').describe(
  'Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.',
)

export type CurrencyExchangeRate = typeof CurrencyExchangeRateSchema.infer

export const TransactionPayoutTotalsSchema = type({
  subtotal: type('string').describe('Total before tax and fees.'),
  discount: type('string').describe(
    'Total discount as a result of any discounts applied.\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
  ),
  tax: type('string').describe('Total tax on the subtotal.'),
  total: type('string').describe('Total after tax.'),
  credit: type('string').describe(
    "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
  ),
  credit_to_balance: type('string').describe(
    'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
  ),
  balance: type('string').describe('Total due on a transaction after credits and any payments.'),
  grand_total: type('string').describe(
    'Total due on a transaction after credits but before any payments.',
  ),
  grand_total_tax: type('string').describe(
    'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
  ),
  fee: type('string').describe('Total fee taken by Paddle for this payout.'),
  earnings: type('string').describe(
    'Total earnings for this payout. This is the subtotal minus the Paddle fee.',
  ),
  currency_code: CurrencyCodePayoutSchema.describe(
    'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
  ),
  exchange_rate: CurrencyExchangeRateSchema,
  fee_rate: type('string').describe('Paddle fee rate that was applied to this transaction.'),
}).describe(
  'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
)

export type TransactionPayoutTotals = typeof TransactionPayoutTotalsSchema.infer

export const TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema = type({
  amount: type('string').describe('Fee amount for this chargeback in the original currency.'),
  currency_code: CurrencyCodeChargebackSchema.describe(
    'Three-letter ISO 4217 currency code for the original chargeback fee.',
  ),
}).describe(
  'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
)

export type TransactionPayoutTotalsAdjustedChargebackFeeOriginal =
  typeof TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema.infer

export const TransactionPayoutTotalsAdjustedChargebackFeeSchema = type({
  amount: type('string').describe('Chargeback fee converted into the payout currency.'),
  original: type(TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema)
    .or('null')
    .describe(
      'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
    ),
}).describe('Details of any chargeback fees incurred for this transaction.')

export type TransactionPayoutTotalsAdjustedChargebackFee =
  typeof TransactionPayoutTotalsAdjustedChargebackFeeSchema.infer

export const TransactionPayoutTotalsAdjustedSchema = type({
  subtotal: type('string').describe('Total before tax and fees.'),
  tax: type('string').describe('Total tax on the subtotal.'),
  total: type('string').describe('Total after tax.'),
  fee: type('string').describe('Total fee taken by Paddle for this payout.'),
  retained_fee: type('string').describe('Paddle fees retained for this adjustment.'),
  chargeback_fee: TransactionPayoutTotalsAdjustedChargebackFeeSchema.describe(
    'Details of any chargeback fees incurred for this transaction.',
  ),
  earnings: type('string').describe(
    'Total earnings for this payout. This is the subtotal minus the fee.',
  ),
  currency_code: CurrencyCodePayoutSchema.describe(
    'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
  ),
  exchange_rate: CurrencyExchangeRateSchema,
}).describe(
  'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
)

export type TransactionPayoutTotalsAdjusted = typeof TransactionPayoutTotalsAdjustedSchema.infer

export const ProductNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .describe('Name of this product.')

export type ProductName = typeof ProductNameSchema.infer

export const EmptyStringSchema = type('string').narrow(
  (data, ctx) => [...data].length === 0 || ctx.mustBe('exactly 0 characters'),
)

export type EmptyString = typeof EmptyStringSchema.infer

export const ProductSchema = type({
  id: ProductIdSchema,
  name: ProductNameSchema,
  description: type('string | null').describe('Short description for this product.'),
  type: CatalogTypeSchema,
  tax_category: TaxCategorySchema,
  image_url: type(type(ImageUrlSchema).or('null'))
    .or(EmptyStringSchema)
    .describe('Image for this product. Included in the checkout and on some customer documents.'),
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  status: StatusSchema,
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
}).describe('Represents a product entity.')

export type Product = typeof ProductSchema.infer

export const PaymentAttemptStatusSchema = type(
  "'authorized' | 'authorized_flagged' | 'canceled' | 'captured' | 'error' | 'action_required' | 'pending_no_action_required' | 'created' | 'unknown' | 'dropped'",
).describe('Status of this payment attempt.')

export type PaymentAttemptStatus = typeof PaymentAttemptStatusSchema.infer

export const ErrorCodeSchema = type
  .enumerated(
    'already_canceled',
    'already_refunded',
    'authentication_failed',
    'blocked_by_policy',
    'blocked_card',
    'canceled',
    'declined',
    'declined_not_retryable',
    'expired_card',
    'fraud',
    'invalid_amount',
    'invalid_payment_details',
    'issuer_unavailable',
    'not_enough_balance',
    'preferred_network_not_supported',
    'prepaid_card_not_supported',
    'psp_error',
    'redacted_payment_method',
    'system_error',
    'transaction_not_permitted',
    'unknown',
  )
  .describe('Reason why a payment attempt failed. Returns `null` if payment captured successfully.')

export type ErrorCode = typeof ErrorCodeSchema.infer

export const TransactionPaymentMethodTypeSchema = type
  .enumerated(
    'alipay',
    'apple_pay',
    'bancontact',
    'blik',
    'card',
    'google_pay',
    'ideal',
    'kakao_pay',
    'korea_local',
    'south_korea_local_card',
    'mb_way',
    'naver_pay',
    'offline',
    'payco',
    'paypal',
    'pix',
    'samsung_pay',
    'unknown',
    'upi',
    'wechat_pay',
    'wire_transfer',
  )
  .describe('Type of payment method used for this payment attempt.')

export type TransactionPaymentMethodType = typeof TransactionPaymentMethodTypeSchema.infer

export const KoreaLocalUnderlyingPaymentMethodTypeSchema = type
  .enumerated(
    'bc',
    'citi',
    'hana',
    'hyundai',
    'jeju',
    'jeonbuk',
    'kakaobank',
    'kakaopay',
    'kbank',
    'kdbbank',
    'kookmin',
    'kwangju',
    'lotte',
    'mg',
    'naverpaycard',
    'naverpaypoint',
    'nh',
    'payco',
    'post',
    'samsung',
    'samsungpay',
    'savingsbank',
    'shinhan',
    'shinhyup',
    'suhyup',
    'tossbank',
    'unknown',
    'woori',
  )
  .describe(
    'Type of Korean payment method used to pay. Deprecated - use top-level type objects instead.',
  )

export type KoreaLocalUnderlyingPaymentMethodType =
  typeof KoreaLocalUnderlyingPaymentMethodTypeSchema.infer

export const KoreaLocalUnderlyingDetailsSchema = type({
  type: KoreaLocalUnderlyingPaymentMethodTypeSchema,
}).describe(
  'Information about the Korean payment method used to pay. `null` unless the type is `korea_local`. Deprecated - use top-level type objects instead.',
)

export type KoreaLocalUnderlyingDetails = typeof KoreaLocalUnderlyingDetailsSchema.infer

export const UnderlyingDetailsSchema = type({
  korea_local: type(KoreaLocalUnderlyingDetailsSchema).or('null'),
}).describe(
  'Information about the underlying payment method used to pay. Populated for payment methods that offer multiple payment options, like `korea_local`. Deprecated - use top-level type objects instead.',
)

export type UnderlyingDetails = typeof UnderlyingDetailsSchema.infer

export const SouthKoreaLocalCardTypeSchema = type
  .enumerated(
    'bc',
    'citi',
    'hana',
    'hyundai',
    'jeju',
    'jeonbuk',
    'kakaobank',
    'kbank',
    'kdbbank',
    'kookmin',
    'kwangju',
    'lotte',
    'mg',
    'nh',
    'post',
    'samsung',
    'savingsbank',
    'shinhan',
    'shinhyup',
    'suhyup',
    'tossbank',
    'unknown',
    'woori',
  )
  .describe('Type of Korean credit or debit card used to pay.')

export type SouthKoreaLocalCardType = typeof SouthKoreaLocalCardTypeSchema.infer

export const CardLast4Schema = type('string').describe('Last four digits of the card used to pay.')

export type CardLast4 = typeof CardLast4Schema.infer

export const SouthKoreaLocalCardSchema = type({
  'type?': SouthKoreaLocalCardTypeSchema,
  'last4?': CardLast4Schema,
}).describe('Information about the Korean credit or debit card used to pay.')

export type SouthKoreaLocalCard = typeof SouthKoreaLocalCardSchema.infer

export const CardTypeSchema = type(
  "'american_express' | 'diners_club' | 'discover' | 'jcb' | 'mada' | 'maestro' | 'mastercard' | 'union_pay' | 'unknown' | 'visa'",
).describe('Type of credit or debit card used to pay.')

export type CardType = typeof CardTypeSchema.infer

export const CardExpiryMonthSchema = type('number.integer').describe(
  'Month of the expiry date of the card used to pay.',
)

export type CardExpiryMonth = typeof CardExpiryMonthSchema.infer

export const CardExpiryYearSchema = type('number.integer').describe(
  'Year of the expiry date of the card used to pay.',
)

export type CardExpiryYear = typeof CardExpiryYearSchema.infer

export const CardCardholderNameSchema = type('string').describe('The name on the card used to pay.')

export type CardCardholderName = typeof CardCardholderNameSchema.infer

export const CardSchema = type({
  type: CardTypeSchema,
  last4: CardLast4Schema,
  expiry_month: CardExpiryMonthSchema,
  expiry_year: CardExpiryYearSchema,
  cardholder_name: CardCardholderNameSchema,
}).describe('Card metadata')

export type Card = typeof CardSchema.infer

export const TransactionPaypalSchema = type({
  email: type('string').describe('Email address associated with the PayPal account.'),
  reference: type('string | null').describe(
    'PayPal billing agreement identifier. Only populated for subscription payments where a billing agreement was created between the customer and PayPal. `null` for one-off PayPal payments.',
  ),
}).describe('PayPal payment attempt metadata')

export type TransactionPaypal = typeof TransactionPaypalSchema.infer

export const MethodDetailsSchema = type({
  type: TransactionPaymentMethodTypeSchema,
  underlying_details: type(UnderlyingDetailsSchema).or('null'),
  south_korea_local_card: type(SouthKoreaLocalCardSchema)
    .or('null')
    .describe(
      'Information about the Korean credit or debit card used to pay. `null` unless `type` is `south_korea_local_card`.',
    ),
  card: type(CardSchema)
    .or('null')
    .describe(
      'Information about the credit or debit card used to pay. `null` unless `type` is `card`.',
    ),
  paypal: type(TransactionPaypalSchema)
    .or('null')
    .describe(
      'Information about the PayPal account used to pay. `null` unless `type` is `paypal`.',
    ),
}).describe('Information about the payment method used for a payment attempt.')

export type MethodDetails = typeof MethodDetailsSchema.infer

export const TransactionPaymentAttemptSchema = type({
  payment_attempt_id: type('string').describe('UUID for this payment attempt.'),
  stored_payment_method_id: type('string').describe(
    'UUID for the stored payment method used for this payment attempt. Deprecated - use `payment_method_id` instead.',
  ),
  payment_method_id: type(PaymentMethodIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the payment method used for this payment attempt, prefixed with `paymtd_`.',
    ),
  amount: type('string').describe(
    'Amount for collection in the lowest denomination of a currency (e.g. cents for USD).',
  ),
  status: PaymentAttemptStatusSchema,
  error_code: type(ErrorCodeSchema)
    .or('null')
    .describe(
      'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
    ),
  method_details: MethodDetailsSchema,
  created_at: CreatedAtSchema,
  captured_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this payment was captured. `null` if `status` is not `captured`.',
    ),
})

export type TransactionPaymentAttempt = typeof TransactionPaymentAttemptSchema.infer

export const TransactionCheckoutSchema = type({
  url: type('string | null').describe(
    'Paddle Checkout URL for this transaction, composed of the URL passed in the request or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
  ),
}).describe(
  'Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.',
)

export type TransactionCheckout = typeof TransactionCheckoutSchema.infer

export const CustomerPaymentMethodTypeSchema = type(
  "'alipay' | 'apple_pay' | 'blik' | 'card' | 'google_pay' | 'kakao_pay' | 'korea_local' | 'south_korea_local_card' | 'mb_way' | 'naver_pay' | 'payco' | 'paypal' | 'pix' | 'samsung_pay' | 'upi' | 'wechat_pay'",
).describe('Type of payment method saved.')

export type CustomerPaymentMethodType = typeof CustomerPaymentMethodTypeSchema.infer

export const CustomerPaymentMethodOriginSchema = type(
  "'saved_during_purchase' | 'subscription' | 'subscription_saved_during_purchase'",
).describe('Describes how this payment method was saved.')

export type CustomerPaymentMethodOrigin = typeof CustomerPaymentMethodOriginSchema.infer

export const SavedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('RFC 3339 datetime string of when this entity was saved. Set automatically by Paddle.')

export type SavedAt = typeof SavedAtSchema.infer

export const PaddleIdSchema = type('string')
  .and(/^[a-z]{3,10}_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this entity.')

export type PaddleId = typeof PaddleIdSchema.infer

export const ReportStatusSchema = type("'pending' | 'ready' | 'failed' | 'expired'").describe(
  "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
)

export type ReportStatus = typeof ReportStatusSchema.infer

export const VerificationTypeSchema =
  type("'onboarding' | 'domain'").describe('Type of verification.')

export type VerificationType = typeof VerificationTypeSchema.infer

export const SubscriptionDiscountTypeSchema = type("'recurring' | 'one-off'").describe(
  'Whether this discount applies for multiple billing periods.',
)

export type SubscriptionDiscountType = typeof SubscriptionDiscountTypeSchema.infer

export const SubscriptionDiscountSchema = type({
  id: DiscountIdSchema,
  starts_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this discount was first applied. `null` for canceled subscriptions where a discount was redeemed but never applied to a transaction.',
    ),
  ends_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this discount no longer applies. Where a discount has `maximum_recurring_intervals`, this is the date of the last billing period where this discount applies. `null` where a discount recurs forever.',
    ),
  type: SubscriptionDiscountTypeSchema,
}).describe('Details of the discount applied to this subscription.')

export type SubscriptionDiscount = typeof SubscriptionDiscountSchema.infer

export const SubscriptionScheduledChangeActionSchema = type(
  "'cancel' | 'pause' | 'resume'",
).describe("Kind of change that's scheduled to be applied to this subscription.")

export type SubscriptionScheduledChangeAction = typeof SubscriptionScheduledChangeActionSchema.infer

export const PriceSchema = type({
  id: PriceIdSchema,
  product_id: ProductIdSchema.describe(
    'Paddle ID for the product that this price is for, prefixed with `pro_`.',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Internal description for this price, not shown to customers. Typically notes for your team.',
    ),
  type: CatalogTypeSchema,
  name: type(PriceNameSchema).or('null'),
  billing_cycle: type(DurationSchema)
    .or('null')
    .describe(
      'How often this price should be charged. `null` if price is non-recurring (one-time).',
    ),
  trial_period: type(PriceTrialDurationSchema)
    .or('null')
    .describe(
      'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    ),
  tax_mode: TaxModeSchema,
  unit_price: MoneySchema.describe(
    'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  ),
  unit_price_overrides: type(type(UnitPriceOverrideSchema).array())
    .and(type('unknown[] <= 250'))
    .describe(
      'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    ),
  quantity: PriceQuantitySchema.describe(
    'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
  ),
  status: StatusSchema,
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
}).describe('Represents a price entity.')

export type Price = typeof PriceSchema.infer

export const SubscriptionScheduledChangeSchema = type({
  action: SubscriptionScheduledChangeActionSchema.describe(
    "Kind of change that's scheduled to be applied to this subscription.",
  ),
  effective_at: TimestampSchema.describe(
    'RFC 3339 datetime string of when this scheduled change takes effect.',
  ),
  resume_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when a paused subscription should resume. Only used for `pause` scheduled changes.',
    ),
}).describe(
  "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
)

export type SubscriptionScheduledChange = typeof SubscriptionScheduledChangeSchema.infer

export const SubscriptionManagementUrlsSchema = type({
  update_payment_method: type('string | null').describe(
    'Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details. `null` for manually-collected subscriptions.',
  ),
  cancel: type('string.url').describe(
    'Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.',
  ),
  view_subscription: type('string.url').describe(
    'Link to the page for this subscription in the customer portal, with no form pre-opened. Use to let customers manage the subscription themselves rather than sending them into one specific action.',
  ),
}).describe(
  "Customer portal deep links for this subscription.\n\nAuthenticated links are only returned when your API key has Customer portal session (Write) permission. For security, the `token` appended to authenticated links is temporary. You shouldn't store them.",
)

export type SubscriptionManagementUrls = typeof SubscriptionManagementUrlsSchema.infer

export const ItemSubscriptionStatusSchema = type("'active' | 'inactive' | 'trialing'").describe(
  'Status of this subscription item. Set automatically by Paddle.',
)

export type ItemSubscriptionStatus = typeof ItemSubscriptionStatusSchema.infer

export const ItemSubscriptionSchema = type({
  status: ItemSubscriptionStatusSchema.describe(
    'Status of this subscription item. Set automatically by Paddle.',
  ),
  quantity: type('number >= 1').describe('Quantity of this item on the subscription.'),
  recurring: type('boolean').describe('Whether this is a recurring item. `false` if one-time.'),
  created_at: CreatedAtSchema.describe(
    'RFC 3339 datetime string of when this item was added to this subscription.',
  ),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of when this item was last updated on this subscription.',
  ),
  previously_billed_at: type(TimestampSchema)
    .or('null')
    .describe('RFC 3339 datetime string of when this item was last billed.'),
  next_billed_at: type(TimestampSchema)
    .or('null')
    .describe('RFC 3339 datetime string of when this item is next scheduled to be billed.'),
  trial_dates: type(TimePeriodSchema).or('null').describe('Trial dates for this item.'),
  price: PriceSchema.describe(
    'Related price entity for this item. This reflects the price entity at the time it was added to the subscription.',
  ),
  product: ProductSchema.describe(
    'Related product entity for this item. This reflects the product entity at the time it was added to the subscription.',
  ),
}).describe('Represents a subscription item.')

export type ItemSubscription = typeof ItemSubscriptionSchema.infer

export const TransactionPreviewDetailsTaxRatesUsedItemSchema = type({
  tax_rate: type('string').describe('Rate used to calculate tax for this transaction preview.'),
  totals: TotalsSchema.describe(
    'Calculated totals for the tax applied to this transaction preview.',
  ),
})

export type TransactionPreviewDetailsTaxRatesUsedItem =
  typeof TransactionPreviewDetailsTaxRatesUsedItemSchema.infer

export const ProductPreviewSchema = type({
  id: type(ProductIdSchema)
    .or('null')
    .describe(
      'Unique Paddle ID for this product, prefixed with `pro_`.\nThe value is null for custom products being previewed.',
    ),
  name: ProductNameSchema,
  description: type('string | null').describe('Short description for this product.'),
  type: CatalogTypeSchema,
  tax_category: TaxCategorySchema,
  image_url: type(type(ImageUrlSchema).or('null'))
    .or(EmptyStringSchema)
    .describe('Image for this product. Included in the checkout and on some customer documents.'),
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  status: StatusSchema,
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
}).describe('Represents a product (preview) entity.')

export type ProductPreview = typeof ProductPreviewSchema.infer

export const TransactionPreviewLineItemSchema = type({
  price_id: type(PriceIdSchema)
    .or('null')
    .describe(
      'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.\nThe value is null for custom prices being previewed.',
    ),
  quantity: type('number.integer').describe('Quantity of this transaction line item.'),
  tax_rate: type('string').describe('Rate used to calculate tax for this transaction line item.'),
  unit_totals: TotalsSchema.describe(
    'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
  ),
  totals: TotalsSchema,
  product: ProductPreviewSchema.describe(
    'Related product entity for this transaction line item price.',
  ),
  proration: type(TransactionItemProrationSchema)
    .or('null')
    .describe('How proration was calculated for this item.'),
}).describe(
  'Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
)

export type TransactionPreviewLineItem = typeof TransactionPreviewLineItemSchema.infer

export const TransactionPreviewDetailsSchema = type({
  tax_rates_used: type(TransactionPreviewDetailsTaxRatesUsedItemSchema)
    .array()
    .describe('List of tax rates applied to this transaction preview.'),
  totals: TransactionTotalsSchema.describe(
    'Breakdown of the total for a transaction preview. `fee` and `earnings` always return `null` for transaction previews.',
  ),
  line_items: type(TransactionPreviewLineItemSchema)
    .array()
    .describe(
      'Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
    ),
}).describe(
  'Calculated totals for a transaction preview, including discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction preview.',
)

export type TransactionPreviewDetails = typeof TransactionPreviewDetailsSchema.infer

export const AdjustmentPreviewSchema = type({
  transaction_id: TransactionIdSchema.describe(
    'Paddle ID for this transaction entity that this adjustment relates to, prefixed with `txn_`.',
  ),
  items: type(type(AdjustmentItemSchema).array())
    .and(type('unknown[] <= 100'))
    .describe('List of transaction items that this adjustment is for.'),
  totals: AdjustmentTotalsSchema.describe('Calculated totals for this adjustment.'),
}).describe('Represents an adjustment entity when previewing adjustments.')

export type AdjustmentPreview = typeof AdjustmentPreviewSchema.infer

export const SubscriptionNextTransactionSchema = type({
  billing_period: TimePeriodSchema.describe('Billing period for the next transaction.'),
  details: TransactionPreviewDetailsSchema,
  adjustments: type(AdjustmentPreviewSchema)
    .array()
    .describe('Preview of adjustments for the next transaction.'),
}).describe(
  "Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. `null` if the subscription is scheduled to cancel or pause.",
)

export type SubscriptionNextTransaction = typeof SubscriptionNextTransactionSchema.infer

export const ImportMetaSubscriptionSchema = type({
  'external_id?': type(ExternalIdSchema).or('null'),
  imported_from: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Name of the platform or provider where this entity was imported from.'),
}).describe(
  'Import information for the subscription entity. `null` if this entity is not imported.',
)

export type ImportMetaSubscription = typeof ImportMetaSubscriptionSchema.infer

export const SubscriptionConsentRequirementIdSchema = type('string')
  .and(/^subconreq_[a-z\d]{26}$/)
  .describe(
    'Unique Paddle ID for this subscription consent requirement entity, prefixed with `subconreq_`.',
  )

export type SubscriptionConsentRequirementId = typeof SubscriptionConsentRequirementIdSchema.infer

export const SubscriptionConsentRequirementTypeSchema = type(
  "'trial_ending' | 'introductory_discount_ending'",
).describe('Type of consent required for successful renewal.')

export type SubscriptionConsentRequirementType =
  typeof SubscriptionConsentRequirementTypeSchema.infer

export const SubscriptionConsentRequirementStatusSchema = type(
  "'pending' | 'granted' | 'voided'",
).describe('Status of this consent requirement.')

export type SubscriptionConsentRequirementStatus =
  typeof SubscriptionConsentRequirementStatusSchema.infer

export const SubscriptionConsentRequirementSchema = type({
  id: SubscriptionConsentRequirementIdSchema,
  requirement: SubscriptionConsentRequirementTypeSchema.describe(
    'Type of consent required for successful renewal.',
  ),
  status: SubscriptionConsentRequirementStatusSchema.describe(
    'Status of this consent requirement.',
  ),
  created_at: CreatedAtSchema,
  consent_period: type(TimePeriodSchema)
    .or('null')
    .describe(
      'Period during which consent for this subscription can be granted. `null` if there is no `next_billed_at` or the consent requirement does not apply to the current billing period.',
    ),
  granted_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when the customer granted their consent. `null` if not yet granted.',
    ),
  voided_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when consent was voided or no longer required. `null` if not voided.',
    ),
}).describe(
  'Represents a specific condition under which explicit customer consent is, or was, mandated for a subscription renewal.',
)

export type SubscriptionConsentRequirement = typeof SubscriptionConsentRequirementSchema.infer

export const CountryCodeIso3SupportedSchema = type
  .enumerated(
    'ABW',
    'AGO',
    'AIA',
    'ALA',
    'ALB',
    'AND',
    'ARE',
    'ARG',
    'ARM',
    'ASM',
    'ATF',
    'ATG',
    'AUS',
    'AUT',
    'AZE',
    'BDI',
    'BEL',
    'BEN',
    'BES',
    'BFA',
    'BGD',
    'BGR',
    'BHR',
    'BHS',
    'BIH',
    'BLM',
    'BLZ',
    'BMU',
    'BOL',
    'BRA',
    'BRB',
    'BRN',
    'BTN',
    'BVT',
    'BWA',
    'CAN',
    'CCK',
    'CHE',
    'CHL',
    'CHN',
    'CIV',
    'CMR',
    'COG',
    'COK',
    'COL',
    'COM',
    'CPV',
    'CRI',
    'CUW',
    'CXR',
    'CYM',
    'CYP',
    'CZE',
    'DEU',
    'DJI',
    'DMA',
    'DNK',
    'DOM',
    'DZA',
    'ECU',
    'EGY',
    'ERI',
    'ESH',
    'ESP',
    'EST',
    'ETH',
    'FIN',
    'FJI',
    'FLK',
    'FRA',
    'FRO',
    'FSM',
    'GAB',
    'GBR',
    'GEO',
    'GGY',
    'GHA',
    'GIB',
    'GIN',
    'GLP',
    'GMB',
    'GNB',
    'GNQ',
    'GRC',
    'GRD',
    'GRL',
    'GTM',
    'GUF',
    'GUM',
    'GUY',
    'HKG',
    'HMD',
    'HND',
    'HRV',
    'HUN',
    'IDN',
    'IMN',
    'IND',
    'IOT',
    'IRL',
    'IRQ',
    'ISL',
    'ISR',
    'ITA',
    'JAM',
    'JEY',
    'JOR',
    'JPN',
    'KAZ',
    'KEN',
    'KGZ',
    'KHM',
    'KIR',
    'KNA',
    'KOR',
    'KWT',
    'LAO',
    'LBN',
    'LBR',
    'LCA',
    'LIE',
    'LKA',
    'LSO',
    'LTU',
    'LUX',
    'LVA',
    'MAC',
    'MAF',
    'MAR',
    'MCO',
    'MDA',
    'MDG',
    'MDV',
    'MEX',
    'MHL',
    'MKD',
    'MLT',
    'MNE',
    'MNG',
    'MNP',
    'MOZ',
    'MRT',
    'MSR',
    'MTQ',
    'MUS',
    'MWI',
    'MYS',
    'MYT',
    'NAM',
    'NCL',
    'NER',
    'NFK',
    'NGA',
    'NIU',
    'NLD',
    'NOR',
    'NPL',
    'NRU',
    'NZL',
    'OMN',
    'PAK',
    'PAN',
    'PCN',
    'PER',
    'PHL',
    'PLW',
    'PNG',
    'POL',
    'PRI',
    'PRT',
    'PRY',
    'PSE',
    'PYF',
    'QAT',
    'REU',
    'ROM',
    'RWA',
    'SAU',
    'SEN',
    'SGP',
    'SGS',
    'SHN',
    'SJM',
    'SLB',
    'SLE',
    'SLV',
    'SMR',
    'SPM',
    'SRB',
    'STP',
    'SUR',
    'SVK',
    'SVN',
    'SWE',
    'SWZ',
    'SXM',
    'SYC',
    'TCA',
    'TCD',
    'TGO',
    'THA',
    'TJK',
    'TKL',
    'TKM',
    'TLS',
    'TON',
    'TTO',
    'TUN',
    'TUR',
    'TUV',
    'TWN',
    'TZA',
    'UGA',
    'UKR',
    'UMI',
    'URY',
    'USA',
    'UZB',
    'VAT',
    'VCT',
    'VGB',
    'VIR',
    'VNM',
    'VUT',
    'WLF',
    'WSM',
    'XXK',
    'ZAF',
    'ZMB',
  )
  .describe(
    "Three-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  )

export type CountryCodeIso3Supported = typeof CountryCodeIso3SupportedSchema.infer

export const CountryCodeIso3NonSupportedSchema = type
  .enumerated(
    'AFG',
    'ANT',
    'ATA',
    'BLR',
    'CAF',
    'COD',
    'CUB',
    'HTI',
    'IRN',
    'LBY',
    'MLI',
    'MMR',
    'NIC',
    'PRK',
    'RUS',
    'SCG',
    'SDN',
    'SOM',
    'SSD',
    'SYR',
    'VEN',
    'YEM',
    'ZWE',
  )
  .describe(
    "Three-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  )

export type CountryCodeIso3NonSupported = typeof CountryCodeIso3NonSupportedSchema.infer

export const CountryCodeIso3Schema = type(CountryCodeIso3SupportedSchema)
  .or(CountryCodeIso3NonSupportedSchema)
  .describe(
    "Three-letter code for the country. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  )

export type CountryCodeIso3 = typeof CountryCodeIso3Schema.infer

export const CheckoutDomainApprovalStatusQuerySchema = type(
  "'pending_review' | 'approved' | 'rejected' | 'in_review' | 'action_required'",
).describe('Status filter for listing checkout domains.')

export type CheckoutDomainApprovalStatusQuery = typeof CheckoutDomainApprovalStatusQuerySchema.infer

export const CheckoutDomainIdSchema = type('string')
  .and(/^chedom_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this checkout domain entity, prefixed with `chedom_`.')

export type CheckoutDomainId = typeof CheckoutDomainIdSchema.infer

export const CheckoutDomainApprovalStatusSchema = type(
  "'pending_review' | 'approved' | 'rejected' | 'in_review' | 'action_required'",
).describe(
  'Approval status of this checkout domain. Checkout domains are created as `pending_review`. It can be `pending_review`, `approved`, `rejected`, `in_review`, or `action_required`.',
)

export type CheckoutDomainApprovalStatus = typeof CheckoutDomainApprovalStatusSchema.infer

export const CheckoutDomainPaymentMethodVerificationStatusSchema = type(
  "'verified' | 'unverified'",
).describe('Payment method verification status for this checkout domain.')

export type CheckoutDomainPaymentMethodVerificationStatus =
  typeof CheckoutDomainPaymentMethodVerificationStatusSchema.infer

export const CheckoutDomainApplePayVerificationSchema = type({
  status: CheckoutDomainPaymentMethodVerificationStatusSchema,
}).describe('Apple Pay verification status for this checkout domain.')

export type CheckoutDomainApplePayVerification =
  typeof CheckoutDomainApplePayVerificationSchema.infer

export const CheckoutDomainPaymentMethodVerificationSchema = type({
  apple_pay: CheckoutDomainApplePayVerificationSchema,
}).describe('Payment method verification status for this checkout domain.')

export type CheckoutDomainPaymentMethodVerification =
  typeof CheckoutDomainPaymentMethodVerificationSchema.infer

export const CheckoutDomainSchema = type({
  id: CheckoutDomainIdSchema,
  domain: CheckoutDomainHostSchema,
  status: CheckoutDomainApprovalStatusSchema,
  payment_method_verification: CheckoutDomainPaymentMethodVerificationSchema,
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
}).describe('Represents a checkout domain entity.')

export type CheckoutDomain = typeof CheckoutDomainSchema.infer

export const CheckoutDomainPaymentMethodSchema = type("'apple_pay'").describe(
  'Payment method to verify. Currently only apple_pay is supported.',
)

export type CheckoutDomainPaymentMethod = typeof CheckoutDomainPaymentMethodSchema.infer

export const CheckoutDomainVerifyPaymentMethodSchema = type({
  payment_method: CheckoutDomainPaymentMethodSchema,
  '+': 'reject',
}).describe('Represents a request to verify a payment method for a checkout domain.')

export type CheckoutDomainVerifyPaymentMethod = typeof CheckoutDomainVerifyPaymentMethodSchema.infer

export const AudienceOptInSchema = type("'never' | 'choice'").describe(
  'Whether the marketing consent checkbox is shown at checkout.',
)

export type AudienceOptIn = typeof AudienceOptInSchema.infer

export const CheckoutFeaturesSchema = type({
  discounts_enabled: type('boolean').describe(
    'Whether customers can enter discount codes at checkout.',
  ),
  audience_opt_in: AudienceOptInSchema.describe(
    'Whether the marketing consent checkbox is shown at checkout.',
  ),
  saved_payment_methods_enabled: type('boolean').describe(
    'Whether customers can save payment methods at checkout for future purchases.',
  ),
}).describe('Represents the checkout feature settings for your account.')

export type CheckoutFeatures = typeof CheckoutFeaturesSchema.infer

export const CheckoutFeaturesUpdateSchema = type({
  'discounts_enabled?': type('boolean').describe(
    'Whether customers can enter discount codes at checkout.',
  ),
  'audience_opt_in?': AudienceOptInSchema.describe(
    'Whether the marketing consent checkbox is shown at checkout.',
  ),
  'saved_payment_methods_enabled?': type('boolean').describe(
    'Whether customers can save payment methods at checkout for future purchases.',
  ),
  '+': 'reject',
}).describe('Represents the checkout feature settings for your account when updating them.')

export type CheckoutFeaturesUpdate = typeof CheckoutFeaturesUpdateSchema.infer

export const CheckoutPaymentMethodSettingSchema = type({
  enabled: type('boolean').describe(
    'Whether this payment method is enabled for checkout. A payment method is offered at checkout only when `enabled` and `available` are both `true`. The stored preference is returned even while `available` is `false`.',
  ),
  available: type('boolean').describe(
    'Whether Paddle offers this payment method on your account. Set by Paddle.',
  ),
}).describe('Settings for an individual payment method at checkout.')

export type CheckoutPaymentMethodSetting = typeof CheckoutPaymentMethodSettingSchema.infer

export const CheckoutPaymentMethodsSchema = type({
  alipay: CheckoutPaymentMethodSettingSchema.describe('Settings for the Alipay payment method.'),
  apple_pay: CheckoutPaymentMethodSettingSchema.describe(
    'Settings for the Apple Pay payment method.',
  ),
  bancontact: CheckoutPaymentMethodSettingSchema.describe(
    'Settings for the Bancontact payment method.',
  ),
  blik: CheckoutPaymentMethodSettingSchema.describe('Settings for the BLIK payment method.'),
  card: CheckoutPaymentMethodSettingSchema.describe('Settings for the card payment method.'),
  google_pay: CheckoutPaymentMethodSettingSchema.describe(
    'Settings for the Google Pay payment method.',
  ),
  ideal: CheckoutPaymentMethodSettingSchema.describe('Settings for the iDEAL payment method.'),
  kakao_pay: CheckoutPaymentMethodSettingSchema.describe(
    'Settings for the KakaoPay payment method.',
  ),
  mb_way: CheckoutPaymentMethodSettingSchema.describe('Settings for the MB WAY payment method.'),
  naver_pay: CheckoutPaymentMethodSettingSchema.describe(
    'Settings for the Naver Pay payment method.',
  ),
  payco: CheckoutPaymentMethodSettingSchema.describe('Settings for the Payco payment method.'),
  paypal: CheckoutPaymentMethodSettingSchema.describe('Settings for the PayPal payment method.'),
  pix: CheckoutPaymentMethodSettingSchema.describe('Settings for the Pix payment method.'),
  samsung_pay: CheckoutPaymentMethodSettingSchema.describe(
    'Settings for the Samsung Pay payment method.',
  ),
  south_korea_local_card: CheckoutPaymentMethodSettingSchema.describe(
    'Settings for the South Korea local card payment method.',
  ),
  upi: CheckoutPaymentMethodSettingSchema.describe('Settings for the UPI payment method.'),
  wechat_pay: CheckoutPaymentMethodSettingSchema.describe(
    'Settings for the WeChat Pay payment method.',
  ),
}).describe(
  'Settings for each supported payment method. Every supported payment method is always present; new payment methods appear as new keys when Paddle adds them.',
)

export type CheckoutPaymentMethods = typeof CheckoutPaymentMethodsSchema.infer

export const CheckoutPaymentMethodSettingsSchema = type({
  payment_methods: CheckoutPaymentMethodsSchema.describe(
    'Settings for each payment method available at checkout, keyed by payment method. Every supported payment method is always present.',
  ),
}).describe('Represents the checkout payment method settings for your account.')

export type CheckoutPaymentMethodSettings = typeof CheckoutPaymentMethodSettingsSchema.infer

export const CheckoutPaymentMethodSettingUpdateSchema = type({
  enabled: type('boolean').describe('Whether this payment method is enabled for checkout.'),
  '+': 'reject',
}).describe('Settings to update for an individual payment method at checkout.')

export type CheckoutPaymentMethodSettingUpdate =
  typeof CheckoutPaymentMethodSettingUpdateSchema.infer

export const CheckoutPaymentMethodsUpdateSchema = type({
  'alipay?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the Alipay payment method.',
  ),
  'apple_pay?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the Apple Pay payment method.',
  ),
  'bancontact?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the Bancontact payment method.',
  ),
  'blik?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the BLIK payment method.',
  ),
  'card?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the card payment method.',
  ),
  'google_pay?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the Google Pay payment method.',
  ),
  'ideal?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the iDEAL payment method.',
  ),
  'kakao_pay?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the KakaoPay payment method.',
  ),
  'mb_way?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the MB WAY payment method.',
  ),
  'naver_pay?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the Naver Pay payment method.',
  ),
  'payco?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the Payco payment method.',
  ),
  'paypal?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the PayPal payment method.',
  ),
  'pix?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the Pix payment method.',
  ),
  'samsung_pay?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the Samsung Pay payment method.',
  ),
  'south_korea_local_card?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the South Korea local card payment method.',
  ),
  'upi?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the UPI payment method.',
  ),
  'wechat_pay?': CheckoutPaymentMethodSettingUpdateSchema.describe(
    'Settings to update for the WeChat Pay payment method.',
  ),
}).describe(
  'Payment methods to update, keyed by payment method. Send only the payment methods that you want to change. Payment methods that you omit keep their current value.',
)

export type CheckoutPaymentMethodsUpdate = typeof CheckoutPaymentMethodsUpdateSchema.infer

export const CheckoutPaymentMethodSettingsUpdateSchema = type({
  payment_methods: CheckoutPaymentMethodsUpdateSchema.describe(
    'Settings to update for each payment method, keyed by payment method. Send only the payment methods that you want to change.',
  ),
  '+': 'reject',
}).describe('Represents the checkout payment method settings for your account when updating them.')

export type CheckoutPaymentMethodSettingsUpdate =
  typeof CheckoutPaymentMethodSettingsUpdateSchema.infer

export const CheckoutRecoveryDiscountTypeSchema = type("'percentage'").describe(
  'Kind of discount offered in a checkout recovery email.',
)

export type CheckoutRecoveryDiscountType = typeof CheckoutRecoveryDiscountTypeSchema.infer

export const CheckoutRecoveryDiscountSchema = type({
  type: CheckoutRecoveryDiscountTypeSchema.describe(
    'Kind of discount. `percentage` is the only kind.',
  ),
  amount: type('string')
    .and(/^(100|[1-9][0-9]?)$/)
    .describe(
      'Percentage taken off the transaction total, as a string containing a whole number from `1` to `100`.\n\n`"10"` means 10%.',
    ),
  '+': 'reject',
}).describe('Discount offered in a checkout recovery email.')

export type CheckoutRecoveryDiscount = typeof CheckoutRecoveryDiscountSchema.infer

export const CheckoutRecoverySchema = type({
  enabled: type('boolean').describe('Whether Paddle emails customers who abandon a checkout.'),
  discount: type(CheckoutRecoveryDiscountSchema)
    .or('null')
    .describe('Discount offered in the recovery email, or `null` when no discount is offered.'),
  '+': 'reject',
}).describe('Represents the checkout recovery settings for your account.')

export type CheckoutRecovery = typeof CheckoutRecoverySchema.infer

export const CheckoutRecoveryDiscountUpdateSchema = type({
  type: CheckoutRecoveryDiscountTypeSchema.describe(
    'Kind of discount. `percentage` is the only kind.',
  ),
  amount: type('string')
    .and(/^(100|[1-9][0-9]?)$/)
    .describe(
      'Percentage taken off the transaction total, as a string containing a whole number from `1` to `100`.\n\n`"10"` means 10%.',
    ),
  '+': 'reject',
}).describe('Discount to offer in a checkout recovery email.')

export type CheckoutRecoveryDiscountUpdate = typeof CheckoutRecoveryDiscountUpdateSchema.infer

export const CheckoutRecoveryUpdateSchema = type({
  'enabled?': type('boolean').describe('Whether Paddle emails customers who abandon a checkout.'),
  'discount?': type(CheckoutRecoveryDiscountUpdateSchema)
    .or('null')
    .describe('Discount offered in the recovery email. Pass `null` to stop offering one.'),
  '+': 'reject',
}).describe('Represents the checkout recovery settings for your account when updating them.')

export type CheckoutRecoveryUpdate = typeof CheckoutRecoveryUpdateSchema.infer

export const CheckoutStylesOverlaySchema = type({
  primary_checkout_color: type('string | null').describe(
    'Brand color for overlay checkout, as a six-digit hex code including the leading `#`.\n\n`null` when no brand color is set, in which case the default checkout color applies.',
  ),
}).describe('Represents the overlay checkout style settings for your account.')

export type CheckoutStylesOverlay = typeof CheckoutStylesOverlaySchema.infer

export const CheckoutStylesOverlayUpdateSchema = type({
  'primary_checkout_color?': type('string | null').describe(
    'Brand color for overlay checkout, as a six-digit hex code including the leading `#`.\n\nPass `null` to clear the brand color and fall back to the default checkout color.',
  ),
  '+': 'reject',
}).describe('Represents the overlay checkout style settings for your account when updating them.')

export type CheckoutStylesOverlayUpdate = typeof CheckoutStylesOverlayUpdateSchema.infer

export const CheckoutUrlSchema = type({
  default_url: type('string | null').describe(
    'URL that Paddle opens when a checkout is created without a URL of its own. `null` until set.\n\nMust use `https`. In live accounts, its domain must also be an approved checkout domain for your account.\n\nPaddle appends `?_ptxn=` and the transaction ID to this URL. The page must have Paddle.js set up to read it and open the checkout.',
  ),
}).describe('Represents the checkout URL settings for your account.')

export type CheckoutUrl = typeof CheckoutUrlSchema.infer

export const CheckoutUrlUpdateSchema = type({
  'default_url?': type('string | null').describe(
    'URL that Paddle opens when a checkout is created without a URL of its own. Pass `null` to clear it.\n\nMust use `https`. In live accounts, its domain must also be an approved checkout domain for your account.\n\nPaddle appends `?_ptxn=` and the transaction ID to this URL. The page must have Paddle.js set up to read it and open the checkout.',
  ),
  '+': 'reject',
}).describe('Represents the checkout URL settings for your account when updating them.')

export type CheckoutUrlUpdate = typeof CheckoutUrlUpdateSchema.infer

export const ClientTokensStatusQuerySchema = type("'active' | 'revoked'")

export type ClientTokensStatusQuery = typeof ClientTokensStatusQuerySchema.infer

export const ClientTokenSchema = type({
  id: ClientTokenIdSchema.describe(
    'Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`. Not used for Paddle.js authentication; use `token` for authentication.',
  ),
  token: ClientTokenTokenSchema,
  name: ClientTokenNameSchema,
  description: type(ClientTokenDescriptionSchema).or('null'),
  status: ClientTokenStatusSchema,
  revoked_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this client-side token was revoked. `null` if not revoked.',
    ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  '+': 'reject',
}).describe('Represents a client-side token entity.')

export type ClientToken = typeof ClientTokenSchema.infer

export const ClientTokenCreateSchema = type({
  name: ClientTokenNameSchema,
  'description?': type(ClientTokenDescriptionSchema).or('null'),
  '+': 'reject',
}).describe('Represents a client-side token entity.')

export type ClientTokenCreate = typeof ClientTokenCreateSchema.infer

export const ClientTokenUpdateSchema = type({
  status: ClientTokenStatusSchema,
  '+': 'reject',
}).describe('Represents a client-side token entity.')

export type ClientTokenUpdate = typeof ClientTokenUpdateSchema.infer

export const CountryDefinitionTaxModeSchema = type("'internal' | 'external'").describe(
  'How tax is presented for prices to customers in this country by default.',
)

export type CountryDefinitionTaxMode = typeof CountryDefinitionTaxModeSchema.infer

export const CountryDefinitionSchema = type({
  iso: CountryCodeSchema.describe(
    "Two-letter code for the country. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  ),
  iso3: CountryCodeIso3Schema.describe(
    "Three-letter code for the country. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  ),
  name: type('string').describe(
    'Formal English name of the country, in uppercase ASCII characters only. Typically the ISO 3166-1 name. Use `printable_name` for display.',
  ),
  printable_name: type('string').describe(
    'Common English name of the country, formatted for display.',
  ),
  uses_postal_code: type('boolean').describe(
    'Whether Paddle requires a postal code as part of addresses in this country.',
  ),
  transaction_currency: CurrencyCodeSchema.describe(
    'Currency used for automatic price conversion when the customer is in this country.',
  ),
  payout_currency: CurrencyCodePayoutSchema.describe(
    'Default payout currency for this country. You can set your payout currency in the dashboard, so it may differ from this default.',
  ),
  allow_sales: type('boolean').describe(
    "Whether Paddle supports sales to customers in this country. `false` means sales aren't permitted. This typically means a country is restricted by sanctions or policy, uses a withdrawn ISO 3166-1 code, or has no commercial applicability. Other risk and compliance checks may still prevent an individual sale.",
  ),
  has_regions: type('boolean').describe(
    'Whether Paddle holds region data for this country. Regions are only defined where sales are restricted below country level.',
  ),
  tax_mode: CountryDefinitionTaxModeSchema.describe(
    'How tax is presented for prices to customers in this country by default.',
  ),
}).describe('Metadata about a country that Paddle knows about.')

export type CountryDefinition = typeof CountryDefinitionSchema.infer

export const CurrencyDefinitionSchema = type({
  code: CurrencyCodeSchema.describe('Three-letter ISO 4217 code for the currency.'),
  name: type('string').describe('Full name of the currency.'),
  decimal_places: type('number.integer').describe(
    'The number of decimal places in the common notation of the currency.',
  ),
  can_be_balance: type('boolean').describe(
    'Whether you can hold your balance in this currency. You can set your balance currency in the dashboard.',
  ),
  applicable_countries: type(CountryCodeSupportedSchema)
    .array()
    .describe(
      'Countries where this currency is used for automatic price conversion. Only includes countries that Paddle supports sales to. You can set up automatic currency conversion in the dashboard.',
    ),
  minimum_payment_amount: type('string').describe(
    "Minimum charge for this currency in the lowest denomination for this currency, for example 10 USD = 1000 (cents). Payment can't be attempted for a transaction or checkout below this amount.",
  ),
}).describe('Metadata about a currency that Paddle supports.')

export type CurrencyDefinition = typeof CurrencyDefinitionSchema.infer

export const CurrencyConversionSchema = type({
  enabled: type('boolean').describe(
    "Whether Paddle automatically converts prices into this currency for a customer whose local currency it is. It doesn't control which currencies you can price in, and it isn't a charge permission.",
  ),
}).describe('Conversion settings for one currency.')

export type CurrencyConversion = typeof CurrencyConversionSchema.infer

export const CurrencyConversionsSchema = type({ '[string]': CurrencyConversionSchema }).describe(
  'Represents the currency conversion settings for your account, keyed by currency code. Includes every currency that Paddle supports.',
)

export type CurrencyConversions = typeof CurrencyConversionsSchema.infer

export const CurrencyConversionUpdateSchema = type({
  enabled: type('boolean').describe(
    "Whether Paddle automatically converts prices into this currency for a customer whose local currency it is. It doesn't control which currencies you can price in, and it isn't a charge permission.",
  ),
  '+': 'reject',
}).describe('Conversion settings to change for one currency.')

export type CurrencyConversionUpdate = typeof CurrencyConversionUpdateSchema.infer

export const CurrencyConversionsUpdateSchema = type({
  '[string]': CurrencyConversionUpdateSchema,
}).describe(
  'Represents the currency conversion settings for your account when updating them, keyed by currency code. Send only the currency codes that you want to change. Currency codes that you omit keep their current value.',
)

export type CurrencyConversionsUpdate = typeof CurrencyConversionsUpdateSchema.infer

export const CustomerCreateSchema = type({
  'id?': CustomerIdSchema,
  'name?': type(NameSchema)
    .or('null')
    .describe(
      'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
    ),
  email: EmailSchema.describe('Email address for this customer.'),
  'marketing_consent?': type('boolean').describe(
    'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
  ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'locale?': type('string').describe(
    'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
  ),
  'import_meta?': type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  '+': 'reject',
}).describe('Represents a customer entity when creating customers.')

export type CustomerCreate = typeof CustomerCreateSchema.infer

export const CustomerSchema = type({
  id: CustomerIdSchema,
  name: type(NameSchema)
    .or('null')
    .describe(
      'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
    ),
  email: EmailSchema.describe('Email address for this customer.'),
  marketing_consent: type('boolean').describe(
    'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
  ),
  status: StatusSchema,
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  locale: type('string').describe(
    'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
  ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
}).describe('Represents a customer entity.')

export type Customer = typeof CustomerSchema.infer

export const TransactionStatusSchema = type(
  "'draft' | 'ready' | 'billed' | 'paid' | 'completed' | 'canceled' | 'past_due'",
).describe(
  'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
)

export type TransactionStatus = typeof TransactionStatusSchema.infer

export const DocumentNumberSchema = type('string').describe(
  'Document number that is automatically generated by Paddle.',
)

export type DocumentNumber = typeof DocumentNumberSchema.infer

export const TransactionItemSchema = type({
  price: PriceSchema,
  quantity: type('number.integer').describe('Quantity of this item on the transaction.'),
  proration: type(TransactionItemProrationSchema)
    .or('null')
    .describe(
      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
    ),
})

export type TransactionItem = typeof TransactionItemSchema.infer

export const TransactionDetailsLineItemSchema = type({
  price_id: PriceIdSchema.describe(
    'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.',
  ),
  quantity: type('number.integer').describe('Quantity of this transaction line item.'),
  proration: type(TransactionItemProrationSchema)
    .or('null')
    .describe(
      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
    ),
  tax_rate: type('string').describe('Rate used to calculate tax for this transaction line item.'),
  unit_totals: TotalsSchema.describe(
    'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
  ),
  totals: TotalsSchema,
  product: ProductSchema.describe(
    'Related product entity for this transaction line item price. Reflects the entity at the time it was added to the transaction.',
  ),
  id: TransactionItemIdSchema,
})

export type TransactionDetailsLineItem = typeof TransactionDetailsLineItemSchema.infer

export const TransactionDetailsSchema = type({
  tax_rates_used: type(TransactionDetailsTaxRatesUsedItemSchema)
    .array()
    .describe('List of tax rates applied for this transaction.'),
  totals: TransactionTotalsSchema,
  adjusted_totals: TransactionTotalsAdjustedSchema,
  payout_totals: type(TransactionPayoutTotalsSchema)
    .or('null')
    .describe(
      'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
    ),
  adjusted_payout_totals: type(TransactionPayoutTotalsAdjustedSchema)
    .or('null')
    .describe(
      'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
    ),
  line_items: type(TransactionDetailsLineItemSchema)
    .array()
    .describe(
      'Information about line items for this transaction. Different from transaction `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
    ),
}).describe(
  'Calculated totals for a transaction, including proration, discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction.',
)

export type TransactionDetails = typeof TransactionDetailsSchema.infer

export const TransactionSchema = type({
  id: TransactionIdSchema,
  status: TransactionStatusSchema,
  customer_id: type(CustomerIdSchema)
    .or('null')
    .describe('Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.'),
  address_id: type(AddressIdSchema)
    .or('null')
    .describe('Paddle ID of the address that this transaction is for, prefixed with `add_`.'),
  business_id: type(BusinessIdSchema)
    .or('null')
    .describe('Paddle ID of the business that this transaction is for, prefixed with `biz_`.'),
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  currency_code: CurrencyCodeSchema.describe(
    'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
  ),
  origin: PublicTransactionOriginSchema.describe('Describes how this transaction was created.'),
  subscription_id: type(SubscriptionIdSchema)
    .or('null')
    .describe('Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.'),
  invoice_id: type('string | null').describe(
    'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
  ),
  invoice_number: type(DocumentNumberSchema)
    .or('null')
    .describe(
      'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
    ),
  collection_mode: CollectionModeSchema.describe(
    'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
  ),
  discount_id: type(DiscountIdSchema)
    .or('null')
    .describe('Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.'),
  billing_details: type(BillingDetailsSchema)
    .or('null')
    .describe('Details for invoicing. Required if `collection_mode` is `manual`.'),
  billing_period: type(TimePeriodSchema)
    .or('null')
    .describe(
      'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    ),
  items: type(type(TransactionItemSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'List of items on this transaction. For calculated totals, use `details.line_items`.',
    ),
  details: TransactionDetailsSchema,
  payments: type(TransactionPaymentAttemptSchema)
    .array()
    .describe(
      'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
    ),
  checkout: type(TransactionCheckoutSchema).or('null'),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  billed_at: type(TimestampSchema)
    .or('null')
    .describe(
      "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
    ),
  revised_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
    ),
}).describe('Represents a transaction entity.')

export type Transaction = typeof TransactionSchema.infer

export const CustomerIncludesSchema = type({
  id: CustomerIdSchema,
  name: type(NameSchema)
    .or('null')
    .describe(
      'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
    ),
  email: EmailSchema.describe('Email address for this customer.'),
  marketing_consent: type('boolean').describe(
    'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
  ),
  status: StatusSchema,
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  locale: type('string').describe(
    'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
  ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
}).describe('Represents a customer entity with included entities.')

export type CustomerIncludes = typeof CustomerIncludesSchema.infer

export const CustomerUpdateSchema = type({
  'name?': type(NameSchema)
    .or('null')
    .describe(
      'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
    ),
  'email?': EmailSchema.describe('Email address for this customer.'),
  'marketing_consent?': type('boolean').describe(
    'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
  ),
  'status?': StatusSchema,
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'locale?': type('string').describe('Valid IETF BCP 47 short form locale tag.'),
  'import_meta?': type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  '+': 'reject',
}).describe('Represents a customer entity when updating customers.')

export type CustomerUpdate = typeof CustomerUpdateSchema.infer

export const CustomerBalanceSchema = type({
  available: type('string').describe('Total amount of credit available to use.'),
  reserved: type('string').describe(
    'Total amount of credit temporarily reserved for `billed` transactions.',
  ),
  used: type('string').describe('Total amount of credit used.'),
})

export type CustomerBalance = typeof CustomerBalanceSchema.infer

export const CreditBalanceSchema = type({
  customer_id: CustomerIdSchema.describe(
    'Paddle ID of the customer that this credit balance is for, prefixed with `ctm_`.',
  ),
  currency_code: CurrencyCodeSchema.describe(
    'Three-letter ISO 4217 currency code for this credit balance.',
  ),
  balance: CustomerBalanceSchema.describe(
    'Totals for this credit balance. Where a customer has more than one subscription in this currency with a credit balance, includes totals for all subscriptions.',
  ),
}).describe('Represents a credit balance for a customer.')

export type CreditBalance = typeof CreditBalanceSchema.infer

export const CustomerAuthTokenSchema = type('string').describe(
  'Authentication token generated by Paddle for this customer. Pass to Paddle.js when opening a checkout to let customers work with saved payment methods.',
)

export type CustomerAuthToken = typeof CustomerAuthTokenSchema.infer

export const CustomerAuthenticationTokenSchema = type({
  customer_auth_token: CustomerAuthTokenSchema,
  expires_at: TimestampSchema.describe(
    'RFC 3339 datetime string of when this customer authentication token expires. The token is no longer valid after this date.',
  ),
}).describe('Represents a customer authentication token.')

export type CustomerAuthenticationToken = typeof CustomerAuthenticationTokenSchema.infer

export const CustomerPortalSessionIdSchema = type('string')
  .and(/^cpls_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this customer portal session entity, prefixed with `cpls_`.')

export type CustomerPortalSessionId = typeof CustomerPortalSessionIdSchema.infer

export const CustomerPortalSessionUrlsGeneralSchema = type({
  overview: type('string').describe('Link to the overview page in the customer portal.'),
  '+': 'reject',
}).describe(
  "Authenticated customer portal deep links that aren't associated with a specific entity.",
)

export type CustomerPortalSessionUrlsGeneral = typeof CustomerPortalSessionUrlsGeneralSchema.infer

export const CustomerPortalSessionUrlsSubscriptionsItemSchema = type({
  id: SubscriptionIdSchema.describe(
    'Paddle ID of the subscription that the authenticated customer portal deep links are for.',
  ),
  cancel_subscription: type('string').describe(
    'Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.',
  ),
  update_subscription_payment_method: type('string').describe(
    'Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details.\n\nIf a manually-collected subscription, opens the overview page for this subscription.',
  ),
  view_subscription: type('string').describe(
    'Link to the page for this subscription in the customer portal, with no form pre-opened. Use to let customers manage the subscription themselves rather than sending them into one specific action.',
  ),
  '+': 'reject',
})

export type CustomerPortalSessionUrlsSubscriptionsItem =
  typeof CustomerPortalSessionUrlsSubscriptionsItemSchema.infer

export const CustomerPortalSessionUrlsSchema = type({
  general: CustomerPortalSessionUrlsGeneralSchema.describe(
    "Authenticated customer portal deep links that aren't associated with a specific entity.",
  ),
  'subscriptions?': type(type(CustomerPortalSessionUrlsSubscriptionsItemSchema).array())
    .and(type('unknown[] <= 25'))
    .describe(
      'List of generated authenticated customer portal deep links for the subscriptions passed in the `subscription_ids` array in the request.\n\nIf subscriptions are paused or canceled, links open the overview page for a subscription.\n\nEmpty if no subscriptions passed in the request.',
    ),
  '+': 'reject',
}).describe(
  "Authenticated customer portal deep links. For security, the `token` appended to each link is temporary. You shouldn't store these links.",
)

export type CustomerPortalSessionUrls = typeof CustomerPortalSessionUrlsSchema.infer

export const CustomerPortalSessionSchema = type({
  id: CustomerPortalSessionIdSchema,
  customer_id: CustomerIdSchema.describe(
    'Paddle ID of the customer that this customer portal sessions is for, prefixed with `ctm_`.',
  ),
  urls: CustomerPortalSessionUrlsSchema.describe(
    "Authenticated customer portal deep links. For security, the `token` appended to each link is temporary. You shouldn't store these links.",
  ),
  created_at: TimestampSchema.describe(
    'RFC 3339 datetime string of when this customer portal session was created.',
  ),
  '+': 'reject',
}).describe('Represents a customer portal session.')

export type CustomerPortalSession = typeof CustomerPortalSessionSchema.infer

export const CustomerPortalSessionCreateSchema = type({
  'subscription_ids?': type(type(SubscriptionIdSchema).array())
    .and(type('unknown[] <= 25'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of subscriptions to create authenticated customer portal deep links for.'),
  '+': 'reject',
}).describe('Represents a customer portal session creation request.')

export type CustomerPortalSessionCreate = typeof CustomerPortalSessionCreateSchema.infer

export const DiscountGroupSchema = type({
  id: DiscountGroupIdSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Unique name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
    ),
  status: StatusSchema,
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
}).describe('Represents a discount group entity.')

export type DiscountGroup = typeof DiscountGroupSchema.infer

export const DiscountGroupCreateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
    ),
  '+': 'reject',
}).describe('Represents a discount group entity when creating discount groups.')

export type DiscountGroupCreate = typeof DiscountGroupCreateSchema.infer

export const DiscountGroupUpdateSchema = type({
  'status?': StatusSchema,
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
    ),
  '+': 'reject',
}).describe('Represents a discount group entity when updating discount groups.')

export type DiscountGroupUpdate = typeof DiscountGroupUpdateSchema.infer

export const DiscountCreateSchema = type({
  'id?': DiscountIdSchema,
  'status?': DiscountStatusSchema,
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Short description for this discount for your reference. Not shown to customers.'),
  'enabled_for_checkout?': type('boolean').describe(
    'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
  ),
  'code?': type(DiscountCodeSchema)
    .or('null')
    .describe(
      'Unique code that customers can use to redeem this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.\n\nIf omitted and `enabled_for_checkout` is `true`, Paddle generates a random 10-character code.',
    ),
  type: DiscountTypeSchema.describe(
    'Type of discount. Determines how this discount impacts the checkout or transaction total.',
  ),
  'mode?': DiscountModeSchema.describe(
    'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
  ),
  amount: type('string').describe(
    'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
  ),
  'currency_code?': type(CurrencyCodeSchema)
    .or('null')
    .describe(
      'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
    ),
  'recur?': type('boolean').describe(
    'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.',
  ),
  'maximum_recurring_intervals?': type('number.integer | null').describe(
    "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
  ),
  'usage_limit?': type('number.integer | null').describe(
    "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
  ),
  'restrict_to?': type(type(DiscountRestrictToSchema).array())
    .or('null')
    .describe(
      'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
    ),
  'expires_at?': type(TimestampSchema)
    .or('null')
    .describe(
      "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
    ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'times_used?': type('number.integer').describe(
    "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
  ),
  'created_at?': CreatedAtSchema,
  'updated_at?': UpdatedAtSchema,
  'discount_group_id?': type(DiscountGroupIdSchema)
    .or('null')
    .describe(
      'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
    ),
  'import_meta?': type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  '+': 'reject',
}).describe('Represents a discount entity when creating discounts.')

export type DiscountCreate = typeof DiscountCreateSchema.infer

export const DiscountIncludeEnumSchema = type("'discount_group'")

export type DiscountIncludeEnum = typeof DiscountIncludeEnumSchema.infer

export const DiscountStatusQueryEnumSchema = type("'active' | 'archived'").describe(
  'Whether this entity can be used in Paddle.',
)

export type DiscountStatusQueryEnum = typeof DiscountStatusQueryEnumSchema.infer

export const DiscountModeQueryEnumSchema = type("'standard' | 'custom'")

export type DiscountModeQueryEnum = typeof DiscountModeQueryEnumSchema.infer

export const DiscountIncludesSchema = type({
  id: DiscountIdSchema,
  status: DiscountStatusSchema,
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Short description for this discount for your reference. Not shown to customers.'),
  enabled_for_checkout: type('boolean').describe(
    'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
  ),
  code: type(DiscountCodeSchema)
    .or('null')
    .describe(
      'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
    ),
  type: DiscountTypeSchema,
  mode: DiscountModeSchema,
  amount: type('string').describe(
    'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
  ),
  currency_code: type(CurrencyCodeSchema)
    .or('null')
    .describe(
      'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
    ),
  recur: type('boolean').describe(
    'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
  ),
  maximum_recurring_intervals: type('number.integer | null').describe(
    "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
  ),
  usage_limit: type('number.integer | null').describe(
    "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
  ),
  restrict_to: type(type(DiscountRestrictToSchema).array())
    .or('null')
    .describe(
      'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
    ),
  expires_at: type(TimestampSchema)
    .or('null')
    .describe(
      "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
    ),
  custom_data: type(CustomDataSchema).or('null'),
  times_used: type('number.integer').describe(
    "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
  ),
  discount_group_id: type(DiscountGroupIdSchema)
    .or('null')
    .describe(
      'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
    ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  'discount_group?': DiscountGroupSchema.describe(
    'Discount group for this discount. Returned when the `include` parameter is used with the `discount_group` value and the discount has a `discount_group_id`.',
  ),
}).describe('Represents a discount entity with included entities.')

export type DiscountIncludes = typeof DiscountIncludesSchema.infer

export const DiscountSchema = type({
  id: DiscountIdSchema,
  status: DiscountStatusSchema,
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Short description for this discount for your reference. Not shown to customers.'),
  enabled_for_checkout: type('boolean').describe(
    'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
  ),
  code: type(DiscountCodeSchema)
    .or('null')
    .describe(
      'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
    ),
  type: DiscountTypeSchema,
  mode: DiscountModeSchema,
  amount: type('string').describe(
    'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
  ),
  currency_code: type(CurrencyCodeSchema)
    .or('null')
    .describe(
      'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
    ),
  recur: type('boolean').describe(
    'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
  ),
  maximum_recurring_intervals: type('number.integer | null').describe(
    "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
  ),
  usage_limit: type('number.integer | null').describe(
    "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
  ),
  restrict_to: type(type(DiscountRestrictToSchema).array())
    .or('null')
    .describe(
      'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
    ),
  expires_at: type(TimestampSchema)
    .or('null')
    .describe(
      "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
    ),
  custom_data: type(CustomDataSchema).or('null'),
  times_used: type('number.integer').describe(
    "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
  ),
  discount_group_id: type(DiscountGroupIdSchema)
    .or('null')
    .describe(
      'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
    ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
}).describe('Represents a discount entity.')

export type Discount = typeof DiscountSchema.infer

export const DiscountUpdateSchema = type({
  'id?': DiscountIdSchema,
  'status?': DiscountStatusSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Short description for this discount for your reference. Not shown to customers.'),
  'enabled_for_checkout?': type('boolean').describe(
    'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
  ),
  'code?': type(DiscountCodeSchema)
    .or('null')
    .describe(
      'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
    ),
  'type?': DiscountTypeSchema.describe(
    'Type of discount. Determines how this discount impacts the checkout or transaction total.',
  ),
  'mode?': DiscountModeSchema.describe(
    'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
  ),
  'amount?': type('string').describe(
    'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
  ),
  'currency_code?': type(CurrencyCodeSchema)
    .or('null')
    .describe(
      'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
    ),
  'recur?': type('boolean').describe(
    'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
  ),
  'maximum_recurring_intervals?': type('number.integer | null').describe(
    "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
  ),
  'usage_limit?': type('number.integer | null').describe(
    "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
  ),
  'restrict_to?': type(type(DiscountRestrictToSchema).array())
    .or('null')
    .describe(
      'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
    ),
  'expires_at?': type(TimestampSchema)
    .or('null')
    .describe(
      "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
    ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'times_used?': type('number.integer').describe(
    "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
  ),
  'created_at?': CreatedAtSchema,
  'updated_at?': UpdatedAtSchema,
  'discount_group_id?': type(DiscountGroupIdSchema)
    .or('null')
    .describe(
      'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
    ),
  'import_meta?': type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  '+': 'reject',
}).describe('Represents a discount entity when updating discounts.')

export type DiscountUpdate = typeof DiscountUpdateSchema.infer

export const EventTypeNameSchema = type
  .enumerated(
    'address.created',
    'address.imported',
    'address.updated',
    'adjustment.created',
    'adjustment.updated',
    'api_key.created',
    'api_key.expired',
    'api_key.expiring',
    'api_key.revoked',
    'api_key.updated',
    'api_key_exposure.created',
    'business.created',
    'business.imported',
    'business.updated',
    'client_token.created',
    'client_token.revoked',
    'client_token.updated',
    'customer.created',
    'customer.imported',
    'customer.updated',
    'discount.created',
    'discount.imported',
    'discount.updated',
    'discount_group.created',
    'discount_group.updated',
    'payment_method.saved',
    'payment_method.deleted',
    'payout.created',
    'payout.paid',
    'price.created',
    'price.imported',
    'price.updated',
    'product.created',
    'product.imported',
    'product.updated',
    'report.created',
    'report.updated',
    'subscription.activated',
    'subscription.canceled',
    'subscription.created',
    'subscription.imported',
    'subscription.past_due',
    'subscription.paused',
    'subscription.resumed',
    'subscription.trialing',
    'subscription.updated',
    'transaction.billed',
    'transaction.canceled',
    'transaction.completed',
    'transaction.created',
    'transaction.paid',
    'transaction.past_due',
    'transaction.payment_failed',
    'transaction.ready',
    'transaction.revised',
    'transaction.updated',
  )
  .describe('Type of event sent by Paddle, in the format `entity.event_type`.')

export type EventTypeName = typeof EventTypeNameSchema.infer

export const EventTypeSchema = type({
  name: EventTypeNameSchema,
  description: type('string').describe('Short description of this event type.'),
  group: type('string').describe(
    'Group for this event type. Typically the entity that this event relates to.',
  ),
  available_versions: type('number.integer[]').describe(
    'List of API versions that this event type supports.',
  ),
}).describe('Represents an event type.')

export type EventType = typeof EventTypeSchema.infer

export const EventDataSchema = type({})
  .narrow((data) => Object.values(data).every((value) => type('unknown').allows(value)))
  .describe('New or changed entity.')

export type EventData = typeof EventDataSchema.infer

export const EventSchema = type({
  event_id: EventIdSchema,
  event_type: EventTypeNameSchema,
  occurred_at: TimestampSchema.describe('RFC 3339 datetime string of when this event occurred.'),
  data: EventDataSchema.describe('New or changed entity.'),
}).describe('Represents an event entity.')

export type Event = typeof EventSchema.infer

export const AddressPreviewSchema = type({
  postal_code: type('string | null').describe(
    'ZIP or postal code of this address. Include for more accurate tax calculations.',
  ),
  country_code: CountryCodeSchema.describe(
    'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
  ),
}).describe('Represents an address entity when previewing addresses.')

export type AddressPreview = typeof AddressPreviewSchema.infer

export const PriceTrialDurationCreateSchema = type({
  interval: DurationIntervalSchema.describe('Unit of time.'),
  frequency: type('number.integer >= 1').describe('Amount of time.'),
  'requires_payment_method?': PriceRequiresPaymentMethodSchema,
  'unit_price?': type(MoneyOptionalCurrencySchema)
    .or('null')
    .describe(
      'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
    ),
  'unit_price_overrides?': type(type(PriceTrialUnitPriceOverrideSchema).array())
    .and(type('unknown[] <= 250'))
    .describe(
      'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
    ),
})

export type PriceTrialDurationCreate = typeof PriceTrialDurationCreateSchema.infer

export const TransactionPriceCreateWithProductIdSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Internal description for this price, not shown to customers. Typically notes for your team.',
    ),
  'name?': type('string | null').describe(
    'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
  ),
  'billing_cycle?': type(DurationSchema)
    .or('null')
    .describe(
      'How often this price should be charged. `null` if price is non-recurring (one-time).',
    ),
  'trial_period?': type(PriceTrialDurationCreateSchema)
    .or('null')
    .describe(
      'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    ),
  'tax_mode?': TaxModeSchema,
  unit_price: MoneySchema.describe(
    'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  ),
  'unit_price_overrides?': type(type(UnitPriceOverrideSchema).array())
    .and(type('unknown[] <= 250'))
    .describe(
      'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    ),
  'quantity?': PriceQuantitySchema.describe(
    'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
  ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  product_id: ProductIdSchema.describe(
    'Paddle ID for the product that this price is for, prefixed with `pro_`.',
  ),
})

export type TransactionPriceCreateWithProductId =
  typeof TransactionPriceCreateWithProductIdSchema.infer

export const IpAddressResponseDataSchema = type({
  ipv4_cidrs: type('string[]').describe('List of Paddle IPv4 CIDRs.'),
})

export type IpAddressResponseData = typeof IpAddressResponseDataSchema.infer

export const IpAddressResponseSchema = type({ data: IpAddressResponseDataSchema, meta: MetaSchema })

export type IpAddressResponse = typeof IpAddressResponseSchema.infer

export const MetricEntitySchema = type(
  "'transactions.completed' | 'adjustments.refunds' | 'adjustments.chargebacks' | 'checkouts' | 'subscriptions'",
).describe(
  "Entity name for a queryable Explore metric. Pass it as the `entity` when you query.\n\n`subscriptions` isn't available in sandbox, where it's treated as `unknown_entity`.",
)

export type MetricEntity = typeof MetricEntitySchema.infer

export const MetricsBucketIntervalSchema = type("'day' | 'week' | 'month'").describe(
  'Interval that a metric query is bucketed by. Buckets are UTC, and weeks start on Monday.',
)

export type MetricsBucketInterval = typeof MetricsBucketIntervalSchema.infer

export const MetricEntityTimeDimensionSchema = type({
  intervals: type(MetricsBucketIntervalSchema)
    .array()
    .describe("Allowed grouping intervals for the metric's time dimension."),
  max_lookback_days: type('number.integer').describe(
    'Maximum supported look-back window, in days, when querying this metric.',
  ),
}).describe("The metric's time axis and the bucketing it allows when querying.")

export type MetricEntityTimeDimension = typeof MetricEntityTimeDimensionSchema.infer

export const MetricsFieldTypeSchema = type(
  "'string' | 'integer' | 'decimal' | 'currency'",
).describe(
  'Value type of a metrics field, whether a dimension or a measure. Numeric values are returned as strings to preserve precision.',
)

export type MetricsFieldType = typeof MetricsFieldTypeSchema.infer

export const MetricsFilterOperatorSchema = type("'in'").describe(
  "Filter operator for a metric query. Each entity lists the operators valid for each dimension, and an operator that isn't valid for a field returns `invalid_operator`. Only `in` is supported.",
)

export type MetricsFilterOperator = typeof MetricsFilterOperatorSchema.infer

export const MetricEntityDimensionSchema = type({
  name: type('string').describe('Dimension identifier.'),
  type: MetricsFieldTypeSchema.describe('Value type for the dimension.'),
  filter_ops: type(MetricsFilterOperatorSchema)
    .array()
    .describe('Filter operators supported for this dimension.'),
  'multi_valued?': type('boolean').describe(
    'Whether the dimension can hold more than one value per record. When `true`, a single record can appear under more than one value, so a breakdown on this dimension can total more than the figure with no breakdown applied. `false` if omitted.',
  ),
}).describe('A dimension field available to group and filter a metric by.')

export type MetricEntityDimension = typeof MetricEntityDimensionSchema.infer

export const MetricsAggregationSchema = type("'count' | 'count_distinct' | 'sum'").describe(
  "Aggregation applied to a measure field. Each entity defines which aggregations are allowed for each field. An aggregation that isn't allowed returns `invalid_aggregation`.",
)

export type MetricsAggregation = typeof MetricsAggregationSchema.infer

export const MetricEntityMeasureSchema = type({
  name: type('string').describe('Measure identifier.'),
  type: MetricsFieldTypeSchema.describe('Value type for the measure.'),
  aggs: type(type(MetricsAggregationSchema).array())
    .or('null')
    .describe(
      'Allowed aggregations for this measure. `null` means the field is returned as-is and cannot be aggregated.',
    ),
}).describe('A measure field you can select and aggregate when querying this entity.')

export type MetricEntityMeasure = typeof MetricEntityMeasureSchema.infer

export const MetricEntityDefinitionSchema = type({
  entity: MetricEntitySchema.describe(
    'Entity name for this metric. Pass it as the `entity` when you query.',
  ),
  time_dimension: MetricEntityTimeDimensionSchema.describe(
    "The metric's time axis and allowed bucketing.",
  ),
  dimensions: type(MetricEntityDimensionSchema)
    .array()
    .describe('Dimensions available to group and filter this metric by.'),
  measures: type(MetricEntityMeasureSchema)
    .array()
    .describe('Measures available to select and aggregate.'),
}).describe('Metadata describing a single queryable metric entity.')

export type MetricEntityDefinition = typeof MetricEntityDefinitionSchema.infer

export const MetricsExploreCursorSchema = type('string').describe(
  'Base64-encoded pagination cursor returned in `meta.pagination.next`. Send it back unchanged as the `after` query parameter, along with the same request body, to get the next page. A cursor is only valid for the query that produced it. It expires after an hour, extended each time you use it, up to a maximum of 24 hours.',
)

export type MetricsExploreCursor = typeof MetricsExploreCursorSchema.infer

export const MetricsExploreFieldDimensionSchema = type({
  name: type('string').describe(
    "Dimension identifier. Matches the keys in each series' `dimensions` map.",
  ),
  type: MetricsFieldTypeSchema.describe('Value type for the dimension.'),
}).describe('Describes one dimension field, in the same order as the request `dimensions`.')

export type MetricsExploreFieldDimension = typeof MetricsExploreFieldDimensionSchema.infer

export const MetricsExploreFieldMeasureSchema = type({
  name: type('string').describe(
    "Generated measure name: `{agg}_{field}` (e.g. `sum_gross_revenue`), or just `{field}` for derived measures (e.g. `mrr`, `checkout_conversion`). Matches the keys in each datapoint's `measures` map.",
  ),
  type: MetricsFieldTypeSchema.describe('Value type for the measure.'),
  'field?': type('string').describe(
    'Measure field this column was computed from. Omitted for derived measures.',
  ),
  'agg?': MetricsAggregationSchema.describe(
    "Aggregation applied. Omitted for derived measures (`aggs: null` in the entity's metadata).",
  ),
}).describe('Describes one measure field.')

export type MetricsExploreFieldMeasure = typeof MetricsExploreFieldMeasureSchema.infer

export const MetricsExploreFieldsSchema = type({
  dimensions: type(MetricsExploreFieldDimensionSchema)
    .array()
    .describe('One entry per requested dimension.'),
  measures: type(MetricsExploreFieldMeasureSchema)
    .array()
    .describe('One entry per requested measure.'),
}).describe(
  'Describes the dimension and measure fields in this result, so you can format and parse values without knowing the entity in advance.',
)

export type MetricsExploreFields = typeof MetricsExploreFieldsSchema.infer

export const MetricsExploreDataPointSchema = type({
  timestamp: type('string').describe(
    'RFC 3339 datetime string or `YYYY-MM-DD` date for the start of this time bucket, in UTC. The Monday for weekly intervals, and the 1st for monthly intervals.',
  ),
  measures: type({})
    .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
    .describe(
      'Measure values for this bucket, keyed by the measure `name` from `fields.measures`. Numeric values are strings to preserve precision.',
    ),
}).describe('A single point in a time series: one time bucket and its measure values.')

export type MetricsExploreDataPoint = typeof MetricsExploreDataPointSchema.infer

export const MetricsExploreSeriesSchema = type({
  dimensions: type({})
    .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
    .describe(
      'Dimension values for this segment, keyed by a subset of the requested dimensions. Empty for a result with no breakdown applied.',
    ),
  timeseries: type(MetricsExploreDataPointSchema)
    .array()
    .describe('Time series for this segment. One entry per time bucket, ordered chronologically.'),
}).describe(
  'One segment (dimension combination) and its full time series. `per_page` caps the number of series, never the number of datapoints within a series.',
)

export type MetricsExploreSeries = typeof MetricsExploreSeriesSchema.infer

export const MetricsExploreDataSchema = type({
  entity: MetricEntitySchema.describe('Entity name for the metric that was queried.'),
  interval: MetricsBucketIntervalSchema.describe('Time bucketing applied to the result.'),
  'currency_code?': CurrencyCodeSchema.describe(
    'Three-letter ISO 4217 currency code for values in the response. Derived from your balance currency. Omitted when the response has no currency values.',
  ),
  starts_at: TimestampSchema.describe(
    'RFC 3339 datetime string of the start of the queried range, in UTC. Matches the `from` in your request.',
  ),
  ends_at: TimestampSchema.describe(
    "RFC 3339 datetime string of the end of the queried range, in UTC. Matches the `to` in your request, clamped to the current time if it's in the future.",
  ),
  updated_at: TimestampSchema.describe(
    'RFC 3339 datetime string of when the data behind this metric was last refreshed, in UTC. Set automatically by Paddle.',
  ),
  fields: MetricsExploreFieldsSchema.describe(
    'Describes the dimension and measure fields in this result.',
  ),
  series: type(MetricsExploreSeriesSchema)
    .array()
    .describe(
      'One entry per segment (dimension combination), each carrying its full time series. Capped by `per_page`.',
    ),
}).describe(
  'Result set for an Explore query: a self-describing schema plus one timeseries per segment, with optional totals.',
)

export type MetricsExploreData = typeof MetricsExploreDataSchema.infer

export const MetricsExplorePaginationSchema = type({
  per_page: type('number.integer').describe(
    'Number of series per page for this response. May differ from the number requested if the requested number is greater than the maximum.',
  ),
  next: type('string.url').describe(
    'URL for the next page, including the `after` query parameter. Always returned, even when `has_more` is `false`. Re-POST the unchanged query body to this URL. Use `has_more` to decide whether another page exists.',
  ),
  has_more: type('boolean').describe('Whether this response has another page.'),
  estimated_total: type('number.integer').describe(
    "Total number of series for this response. Returns the exact count, even when the query's result set was truncated by its 1,000,000 row cap.",
  ),
}).describe(
  'Pagination state for the list of segments. Because this operation paginates with `POST`, `next` is a URL carrying an `after` query parameter. Send the same request body to it to get the next page.',
)

export type MetricsExplorePagination = typeof MetricsExplorePaginationSchema.infer

export const MetricsExplorePaginatedMetaSchema = type({
  request_id: type('string').describe(
    'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
  ),
  pagination: MetricsExplorePaginationSchema,
}).describe('Information about this response.')

export type MetricsExplorePaginatedMeta = typeof MetricsExplorePaginatedMetaSchema.infer

export const MetricsExploreResponseSchema = type({
  data: MetricsExploreDataSchema,
  meta: MetricsExplorePaginatedMetaSchema,
}).describe('A successful Explore query response: the result set plus pagination metadata.')

export type MetricsExploreResponse = typeof MetricsExploreResponseSchema.infer

export const MetricsExploreMeasureSchema = type({
  field: type('string').describe('Measure field. An unknown field returns `unknown_field`.'),
  'agg?': type(MetricsAggregationSchema)
    .or('null')
    .describe(
      'Aggregation to apply. Must be allowed for this field, otherwise `invalid_aggregation`. Omit for derived measures.',
    ),
}).describe(
  "A measure to compute: a measure `field`, optionally with the `agg` to apply. Each entity defines which aggregations are allowed for each field. Derived measures (`aggs: null` in the entity's metadata) omit `agg`. Paddle names the returned measure `{agg}_{field}`, or `{field}` for derived measures.",
)

export type MetricsExploreMeasure = typeof MetricsExploreMeasureSchema.infer

export const MetricsExploreFilterSchema = type({
  field: type('string').describe(
    'Dimension field to filter on. An unknown field returns `unknown_field`.',
  ),
  op: MetricsFilterOperatorSchema.describe(
    'Comparison operator. Must be valid for the field, otherwise `invalid_operator`. Only `in` is supported for now.',
  ),
  value: type('string[]').describe('The array of values to match for the `in` operator.'),
}).describe(
  'A filter applied to a dimensional field. With the `in` operator, `value` is the array of values to match.',
)

export type MetricsExploreFilter = typeof MetricsExploreFilterSchema.infer

export const MetricsSortDirectionSchema = type("'asc' | 'desc'").describe(
  'Sort direction for a metric ordering.',
)

export type MetricsSortDirection = typeof MetricsSortDirectionSchema.infer

export const MetricsExploreOrderBySchema = type({
  field: type('string').describe('Measure or dimension to order by.'),
  dir: MetricsSortDirectionSchema.describe('Sort direction.'),
}).describe('An `order_by` entry. Sorts by a measure or a dimension. No field may be repeated.')

export type MetricsExploreOrderBy = typeof MetricsExploreOrderBySchema.infer

export const MetricsExploreRequestSchema = type({
  entity: MetricEntitySchema.describe(
    'Entity name for the metric to query. One metric per request. An unknown value, including `subscriptions` in sandbox, returns `unknown_entity`.',
  ),
  from: type('string').describe(
    "RFC 3339 datetime string or `YYYY-MM-DD` date for the start of the range, interpreted at 00:00 UTC. Inclusive. Must be within the metric's `max_lookback_days`, otherwise Paddle returns `max_lookback_exceeded`.",
  ),
  to: type('string').describe(
    'RFC 3339 datetime string or `YYYY-MM-DD` date for the end of the range, interpreted at 00:00 UTC. Exclusive. Clamped to the current time if in the future.',
  ),
  measures: type(type(MetricsExploreMeasureSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('One or more measures to compute.'),
  'interval?': MetricsBucketIntervalSchema.describe(
    'Interval that results are bucketed by. Every query is bucketed, so each entry in `timeseries` carries a `timestamp`.',
  ),
  'dimensions?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "Dimensions to group results by. Each combination of values returns as a segment. `timestamp` is implied by `interval`, so don't include it here.",
    ),
  'filters?': type(MetricsExploreFilterSchema)
    .array()
    .describe(
      'Filters to narrow results by dimension. Multiple filters are combined, so results must match all of them.',
    ),
  'order_by?': type(MetricsExploreOrderBySchema)
    .array()
    .describe(
      'Ordering. Required when you pass `dimensions`, because it decides which segments land on the page. Omitting it on a query with dimensions returns `invalid_field`.',
    ),
  'per_page?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Number of segments returned per page, not datapoints. Each segment carries its complete timeseries. Paddle returns the maximum if you request more, so check `meta.pagination.per_page` to see how many came back. A page can hold at most 10,000 datapoints (`per_page` multiplied by the time buckets in your range), otherwise Paddle returns `too_many_datapoints`.\n\nDefault: `5`; Maximum: `50`.',
  ),
}).describe(
  'A JSON query against a single metric entity. Results are automatically scoped to your account.',
)

export type MetricsExploreRequest = typeof MetricsExploreRequestSchema.infer

export const MetricsIntervalSchema = type("'day'").describe('Time granularity for the datapoints.')

export type MetricsInterval = typeof MetricsIntervalSchema.infer

export const MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema = type({
  timestamp: TimestampSchema.describe('RFC 3339 datetime string for this datapoint.'),
  amount: type('string').describe(
    'Amount for this datapoint in the lowest denomination for a currency.',
  ),
}).describe(
  'A single datapoint in a monthly recurring revenue metrics timeseries. Used by both MRR and MRR change endpoints.',
)

export type MetricsTimeseriesMonthlyRecurringRevenueDatapoint =
  typeof MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema.infer

export const MetricsTimeseriesMonthlyRecurringRevenueSchema = type({
  currency_code: CurrencyCodeSchema.describe(
    'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the exchange rate at the time of each transaction. If your primary balance currency changes, amounts continue to be returned in the previous currency until the next payout period begins.',
  ),
  timeseries: type(MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema)
    .array()
    .describe('Array of datapoints. Empty if `to` and `from` are the same.'),
  starts_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  ),
  ends_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  ),
  interval: MetricsIntervalSchema.describe('Granularity for this timeseries.'),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of the last successful data refresh for this metric.',
  ),
}).describe('Monthly recurring revenue metrics timeseries with amount for each datapoint.')

export type MetricsTimeseriesMonthlyRecurringRevenue =
  typeof MetricsTimeseriesMonthlyRecurringRevenueSchema.infer

export const MetricsTimeseriesActiveSubscribersDatapointSchema = type({
  timestamp: TimestampSchema.describe('RFC 3339 datetime string for this datapoint.'),
  count: type('number.integer').describe('Number of active subscribers for this datapoint.'),
}).describe('A single datapoint in an active subscribers metrics timeseries.')

export type MetricsTimeseriesActiveSubscribersDatapoint =
  typeof MetricsTimeseriesActiveSubscribersDatapointSchema.infer

export const MetricsTimeseriesActiveSubscribersSchema = type({
  timeseries: type(MetricsTimeseriesActiveSubscribersDatapointSchema)
    .array()
    .describe('Array of datapoints. Empty if `to` and `from` are the same.'),
  starts_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  ),
  ends_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  ),
  interval: MetricsIntervalSchema.describe('Granularity for this timeseries.'),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of the last successful data refresh for this metric.',
  ),
}).describe('Active subscribers metrics timeseries with count for each datapoint.')

export type MetricsTimeseriesActiveSubscribers =
  typeof MetricsTimeseriesActiveSubscribersSchema.infer

export const MetricsTimeseriesMonthlyRecurringRevenueChangeSchema = type({
  currency_code: CurrencyCodeSchema.describe(
    'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the exchange rate at the time of each transaction. If your primary balance currency changes, amounts continue to be returned in the previous currency until the next payout period begins.',
  ),
  timeseries: type(MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema)
    .array()
    .describe('Array of datapoints. Empty if `to` and `from` are the same.'),
  starts_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  ),
  ends_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  ),
  interval: MetricsIntervalSchema.describe('Granularity for this timeseries.'),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of the last successful data refresh for this metric.',
  ),
}).describe('Monthly recurring revenue change metrics timeseries with amount for each datapoint.')

export type MetricsTimeseriesMonthlyRecurringRevenueChange =
  typeof MetricsTimeseriesMonthlyRecurringRevenueChangeSchema.infer

export const MetricsTimeseriesRevenueDatapointSchema = type({
  timestamp: TimestampSchema.describe('RFC 3339 datetime string for this datapoint.'),
  amount: type('string').describe(
    'Amount for this datapoint in the lowest denomination for a currency.',
  ),
  count: type('number.integer').describe('Number of transactions for this datapoint.'),
}).describe('A single datapoint in a revenue metrics timeseries.')

export type MetricsTimeseriesRevenueDatapoint = typeof MetricsTimeseriesRevenueDatapointSchema.infer

export const MetricsTimeseriesRevenueSchema = type({
  currency_code: CurrencyCodeSchema.describe(
    'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the current exchange rate.',
  ),
  timeseries: type(MetricsTimeseriesRevenueDatapointSchema)
    .array()
    .describe('Array of datapoints. Empty if `to` and `from` are the same.'),
  starts_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  ),
  ends_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  ),
  interval: MetricsIntervalSchema.describe('Granularity for this timeseries.'),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of the last successful data refresh for this metric.',
  ),
}).describe('Revenue metrics timeseries with amount and transaction count for each datapoint.')

export type MetricsTimeseriesRevenue = typeof MetricsTimeseriesRevenueSchema.infer

export const MetricsTimeseriesRefundsDatapointSchema = type({
  timestamp: TimestampSchema.describe('RFC 3339 datetime string for this datapoint.'),
  amount: type('string').describe(
    'Amount for this datapoint in the lowest denomination for a currency.',
  ),
}).describe('A single datapoint in a refund metrics timeseries.')

export type MetricsTimeseriesRefundsDatapoint = typeof MetricsTimeseriesRefundsDatapointSchema.infer

export const MetricsTimeseriesRefundsSchema = type({
  currency_code: CurrencyCodeSchema.describe(
    'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the current exchange rate.',
  ),
  timeseries: type(MetricsTimeseriesRefundsDatapointSchema)
    .array()
    .describe('Array of datapoints. Empty if `to` and `from` are the same.'),
  starts_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  ),
  ends_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  ),
  interval: MetricsIntervalSchema.describe('Granularity for this timeseries.'),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of the last successful data refresh for this metric.',
  ),
}).describe('Refund metrics timeseries with amount for each datapoint.')

export type MetricsTimeseriesRefunds = typeof MetricsTimeseriesRefundsSchema.infer

export const MetricsTimeseriesChargebacksDatapointSchema = type({
  timestamp: TimestampSchema.describe('RFC 3339 datetime string for this datapoint.'),
  count: type('number.integer').describe('Number of chargebacks for this datapoint.'),
}).describe('A single datapoint in a chargeback metrics timeseries.')

export type MetricsTimeseriesChargebacksDatapoint =
  typeof MetricsTimeseriesChargebacksDatapointSchema.infer

export const MetricsTimeseriesChargebacksSchema = type({
  timeseries: type(MetricsTimeseriesChargebacksDatapointSchema)
    .array()
    .describe('Array of datapoints. Empty if `to` and `from` are the same.'),
  starts_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  ),
  ends_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  ),
  interval: MetricsIntervalSchema.describe('Granularity for this timeseries.'),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of the last successful data refresh for this metric.',
  ),
}).describe('Chargeback metrics timeseries with count for each datapoint.')

export type MetricsTimeseriesChargebacks = typeof MetricsTimeseriesChargebacksSchema.infer

export const MetricsTimeseriesCheckoutConversionDatapointSchema = type({
  timestamp: TimestampSchema.describe('RFC 3339 datetime string for this datapoint.'),
  count: type('number.integer').describe('Total number of checkouts in this period.'),
  completed_count: type('number.integer').describe('Number of checkouts completed in this period.'),
  rate: type('string').describe(
    'Conversion rate for this period. Calculated by dividing `completed_count` by `count`.',
  ),
}).describe('A single datapoint in a checkout conversion metrics timeseries.')

export type MetricsTimeseriesCheckoutConversionDatapoint =
  typeof MetricsTimeseriesCheckoutConversionDatapointSchema.infer

export const MetricsTimeseriesCheckoutConversionSchema = type({
  timeseries: type(MetricsTimeseriesCheckoutConversionDatapointSchema)
    .array()
    .describe('Array of datapoints. Empty if `to` and `from` are the same.'),
  starts_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  ),
  ends_at: TimestampSchema.describe(
    'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  ),
  interval: MetricsIntervalSchema.describe('Granularity for this timeseries.'),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of the last successful data refresh for this metric.',
  ),
}).describe(
  'Checkout conversion metrics timeseries with count, completed count, and rate for each datapoint.',
)

export type MetricsTimeseriesCheckoutConversion =
  typeof MetricsTimeseriesCheckoutConversionSchema.infer

export const NotificationSettingTrafficSourceSchema = type(
  "'platform' | 'simulation' | 'all'",
).describe(
  'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
)

export type NotificationSettingTrafficSource = typeof NotificationSettingTrafficSourceSchema.infer

export const NotificationSettingIdSchema = type('string')
  .and(/^ntfset_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this notification setting, prefixed with `ntfset_`.')

export type NotificationSettingId = typeof NotificationSettingIdSchema.infer

export const NotificationSettingTypeSchema = type("'email' | 'url'").describe(
  'Where notifications should be sent for this destination.',
)

export type NotificationSettingType = typeof NotificationSettingTypeSchema.infer

export const NotificationSettingSchema = type({
  id: NotificationSettingIdSchema,
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Short description for this notification destination. Shown in the Paddle dashboard.',
    ),
  type: NotificationSettingTypeSchema.describe(
    'Where notifications should be sent for this destination.',
  ),
  destination: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Webhook endpoint URL or email address.'),
  active: type('boolean').describe(
    'Whether Paddle should try to deliver events to this notification destination.',
  ),
  api_version: type('number.integer >= 1').describe(
    "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default.",
  ),
  include_sensitive_fields: type('boolean').describe(
    'Whether potentially sensitive fields should be sent to this notification destination.',
  ),
  subscribed_events: type(EventTypeSchema)
    .array()
    .describe('Subscribed events for this notification destination.'),
  endpoint_secret_key: type('string')
    .and(/^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$/)
    .describe(
      'Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.',
    ),
  traffic_source: NotificationSettingTrafficSourceSchema.describe(
    'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
  ),
}).describe('Represents a notification destination.')

export type NotificationSetting = typeof NotificationSettingSchema.infer

export const NotificationSettingCreateSchema = type({
  'id?': NotificationSettingIdSchema,
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Short description for this notification destination. Shown in the Paddle Dashboard.',
    ),
  type: NotificationSettingTypeSchema.describe(
    'Where notifications should be sent for this destination.',
  ),
  destination: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Webhook endpoint URL or email address.'),
  'active?': type('boolean').describe(
    'Whether Paddle should try to deliver events to this notification destination.',
  ),
  'api_version?': type('number.integer >= 1').describe(
    "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. If omitted, defaults to your account default version.",
  ),
  'include_sensitive_fields?': type('boolean').describe(
    'Whether potentially sensitive fields should be sent to this notification destination. If omitted, defaults to `false`.',
  ),
  subscribed_events: type(EventTypeNameSchema)
    .array()
    .describe(
      'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
    ),
  'endpoint_secret_key?': type('string')
    .and(/^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$/)
    .describe(
      'Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.',
    ),
  'traffic_source?': NotificationSettingTrafficSourceSchema.describe(
    'Whether Paddle should deliver real platform events, simulation events or both to this notification destination. If omitted, defaults to `platform`.',
  ),
}).describe('Represents a notification destination when creating notification destinations.')

export type NotificationSettingCreate = typeof NotificationSettingCreateSchema.infer

export const NotificationSettingUpdateSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Short description for this notification destination. Shown in the Paddle Dashboard.',
    ),
  'destination?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Webhook endpoint URL or email address.'),
  'active?': type('boolean').describe(
    'Whether Paddle should try to deliver events to this notification destination.',
  ),
  'api_version?': type('number.integer >= 1').describe(
    "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. Defaults to your account default if omitted.",
  ),
  'include_sensitive_fields?': type('boolean').describe(
    'Whether potentially sensitive fields should be sent to this notification destination.',
  ),
  'subscribed_events?': type(EventTypeNameSchema)
    .array()
    .describe(
      'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
    ),
  'traffic_source?': NotificationSettingTrafficSourceSchema.describe(
    'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
  ),
}).describe('Represents a notification destination when updating notification destinations.')

export type NotificationSettingUpdate = typeof NotificationSettingUpdateSchema.infer

export const NotificationStatusQueryEnumSchema = type(
  "'delivered' | 'failed' | 'needs_retry' | 'not_attempted'",
)

export type NotificationStatusQueryEnum = typeof NotificationStatusQueryEnumSchema.infer

export const NotificationIdSchema = type('string')
  .and(/^ntf_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this notification, prefixed with `ntf_`.')

export type NotificationId = typeof NotificationIdSchema.infer

export const NotificationStatusSchema = type(
  "'not_attempted' | 'needs_retry' | 'delivered' | 'failed'",
).describe('Status of this notification.')

export type NotificationStatus = typeof NotificationStatusSchema.infer

export const NotificationPayloadSchema = type({
  event_id: EventIdSchema,
  event_type: EventTypeNameSchema,
  occurred_at: TimestampSchema.describe('RFC 3339 datetime string of when this event occurred.'),
  data: EventDataSchema.describe('New or changed entity.'),
  'notification_id?': NotificationIdSchema,
}).describe('Notification payload. Includes the new or changed event.')

export type NotificationPayload = typeof NotificationPayloadSchema.infer

export const NotificationOriginSchema = type("'event' | 'replay'").describe(
  'Describes how this notification was created.',
)

export type NotificationOrigin = typeof NotificationOriginSchema.infer

export const NotificationSchema = type({
  id: NotificationIdSchema,
  type: EventTypeNameSchema,
  status: NotificationStatusSchema,
  payload: NotificationPayloadSchema.describe(
    'Notification payload. Includes the new or changed event.',
  ),
  occurred_at: TimestampSchema.describe(
    'RFC 3339 datetime string of when this notification occurred.',
  ),
  delivered_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this notification was delivered. `null` if not yet delivered successfully.',
    ),
  replayed_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this notification was replayed. `null` if not replayed.',
    ),
  origin: NotificationOriginSchema,
  last_attempt_at: type(TimestampSchema)
    .or('null')
    .describe('RFC 3339 datetime string of when this notification was last attempted.'),
  retry_at: type(TimestampSchema)
    .or('null')
    .describe('RFC 3339 datetime string of when this notification is scheduled to be retried.'),
  times_attempted: type('number.integer').describe(
    'How many times delivery of this notification has been attempted. Automatically incremented by Paddle after an attempt.',
  ),
  notification_setting_id: NotificationSettingIdSchema,
}).describe('Represents a notification entity.')

export type Notification = typeof NotificationSchema.infer

export const NotificationLogIdSchema = type('string')
  .and(/^ntflog_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this notification log, prefixed with `ntflog_`.')

export type NotificationLogId = typeof NotificationLogIdSchema.infer

export const NotificationLogSchema = type({
  id: NotificationLogIdSchema,
  response_code: type('number.integer').describe('HTTP code sent by the responding server.'),
  response_content_type: type('string | null').describe(
    'Content-Type sent by the responding server.',
  ),
  response_body: type('string').describe(
    'Response body sent by the responding server. Typically empty for success responses.',
  ),
  attempted_at: TimestampSchema.describe(
    'RFC 3339 datetime string of when Paddle attempted to deliver the related notification.',
  ),
}).describe('Represents a notification log entity.')

export type NotificationLog = typeof NotificationLogSchema.infer

export const NotificationReplaySchema = type({ notification_id: NotificationIdSchema }).describe(
  'Represents a notification replay entity.',
)

export type NotificationReplay = typeof NotificationReplaySchema.infer

export const PaypalSchema = type({
  email: type('string').describe('Email address associated with the PayPal account.'),
  reference: type('string').describe('PayPal payment method identifier.'),
}).describe('PayPal metadata')

export type Paypal = typeof PaypalSchema.infer

export const CustomerPaymentMethodSchema = type({
  id: PaymentMethodIdSchema,
  customer_id: CustomerIdSchema.describe(
    'Paddle ID of the customer that this payment method is saved for, prefixed with `ctm_`.',
  ),
  address_id: AddressIdSchema.describe(
    'Paddle ID of the address for this payment method, prefixed with `add_`.',
  ),
  type: CustomerPaymentMethodTypeSchema.describe('Type of payment method saved.'),
  card: type(CardSchema)
    .or('null')
    .describe('Information about the credit or debit card saved. `null` unless `type` is `card`.'),
  paypal: type(PaypalSchema)
    .or('null')
    .describe(
      'Information about the PayPal payment method saved. `null` unless `type` is `paypal`.',
    ),
  'underlying_details?': type(UnderlyingDetailsSchema).or('null'),
  south_korea_local_card: type(SouthKoreaLocalCardSchema)
    .or('null')
    .describe(
      'Information about the Korean payment method used to pay. `null` unless `type` is `south_korea_local_card`.',
    ),
  origin: CustomerPaymentMethodOriginSchema.describe(
    'Describes how this payment method was saved.',
  ),
  saved_at: SavedAtSchema,
  updated_at: UpdatedAtSchema,
}).describe('Represents a customer payment method entity.')

export type CustomerPaymentMethod = typeof CustomerPaymentMethodSchema.infer

export const PriceCreateSchema = type({
  'id?': PriceIdSchema,
  description: type('string')
    .and(/.*\S.*/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Internal description for this price, not shown to customers. Typically notes for your team.',
    ),
  'type?': CatalogTypeSchema.describe(
    'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
  ),
  'name?': type(PriceNameSchema).or('null'),
  product_id: ProductIdSchema.describe(
    'Paddle ID for the product that this price is for, prefixed with `pro_`.',
  ),
  'billing_cycle?': type(DurationSchema)
    .or('null')
    .describe(
      'How often this price should be charged. `null` if price is non-recurring (one-time). If omitted, defaults to `null`.',
    ),
  'trial_period?': type(PriceTrialDurationCreateSchema)
    .or('null')
    .describe(
      'Trial period for the product related to this price. The billing cycle begins once the trial period is over.\n`null` for no trial period. Requires `billing_cycle`. If omitted, defaults to `null`.',
    ),
  'tax_mode?': TaxModeSchema.describe(
    'How tax is calculated for this price. If omitted, defaults to `account_setting`.',
  ),
  unit_price: MoneySchema.describe(
    'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  ),
  'unit_price_overrides?': type(type(UnitPriceOverrideSchema).array())
    .and(type('unknown[] <= 250'))
    .describe(
      'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    ),
  'quantity?': PriceQuantitySchema.describe(
    'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
  ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'import_meta?': type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  '+': 'reject',
}).describe('Represents a price entity when creating prices.')

export type PriceCreate = typeof PriceCreateSchema.infer

export const ProductCreateSchema = type({
  'id?': ProductIdSchema,
  name: type('string')
    .and(/.*\S.*/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Name of this product.'),
  'description?': type('string | null').describe('Short description for this product.'),
  'type?': CatalogTypeSchema.describe(
    'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
  ),
  tax_category: TaxCategorySchema,
  'image_url?': type(type(ImageUrlSchema).or('null'))
    .or(EmptyStringSchema)
    .describe('Image for this product. Included in the checkout and on some customer documents.'),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'import_meta?': type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  '+': 'reject',
}).describe('Represents a product entity when creating products.')

export type ProductCreate = typeof ProductCreateSchema.infer

export const PriceListIncludeEnumSchema = type("'product'")

export type PriceListIncludeEnum = typeof PriceListIncludeEnumSchema.infer

export const CatalogTypeQueryEnumSchema = type("'custom' | 'standard'").describe(
  'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
)

export type CatalogTypeQueryEnum = typeof CatalogTypeQueryEnumSchema.infer

export const PriceIncludesSchema = type({
  id: PriceIdSchema,
  product_id: ProductIdSchema.describe(
    'Paddle ID for the product that this price is for, prefixed with `pro_`.',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Internal description for this price, not shown to customers. Typically notes for your team.',
    ),
  type: CatalogTypeSchema,
  name: type(PriceNameSchema).or('null'),
  billing_cycle: type(DurationSchema)
    .or('null')
    .describe(
      'How often this price should be charged. `null` if price is non-recurring (one-time).',
    ),
  trial_period: type(PriceTrialDurationSchema)
    .or('null')
    .describe(
      'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    ),
  tax_mode: TaxModeSchema,
  unit_price: MoneySchema.describe(
    'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  ),
  unit_price_overrides: type(type(UnitPriceOverrideSchema).array())
    .and(type('unknown[] <= 250'))
    .describe(
      'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    ),
  quantity: PriceQuantitySchema.describe(
    'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
  ),
  status: StatusSchema,
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  'product?': ProductSchema.describe(
    'Related product for this price. Returned when the `include` parameter is used with the `product` value.',
  ),
}).describe('Represents a price entity with included entities.')

export type PriceIncludes = typeof PriceIncludesSchema.infer

export const PriceIncludeEnumSchema = type("'product'")

export type PriceIncludeEnum = typeof PriceIncludeEnumSchema.infer

export const PriceWithProductCollectionIncludesSchema = type({
  id: PriceIdSchema,
  product_id: ProductIdSchema.describe(
    'Paddle ID for the product that this price is for, prefixed with `pro_`.',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Internal description for this price, not shown to customers. Typically notes for your team.',
    ),
  type: CatalogTypeSchema,
  name: type(PriceNameSchema).or('null'),
  billing_cycle: type(DurationSchema)
    .or('null')
    .describe(
      'How often this price should be charged. `null` if price is non-recurring (one-time).',
    ),
  trial_period: type(PriceTrialDurationSchema)
    .or('null')
    .describe(
      'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    ),
  tax_mode: TaxModeSchema,
  unit_price: MoneySchema.describe(
    'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  ),
  unit_price_overrides: type(type(UnitPriceOverrideSchema).array())
    .and(type('unknown[] <= 250'))
    .describe(
      'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    ),
  quantity: PriceQuantitySchema.describe(
    'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
  ),
  status: StatusSchema,
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  'product?': ProductSchema.describe(
    'Related product for this price. Returned when the `include` parameter is used with the `product` value.',
  ),
}).describe('Represents a price entity with included entities, including product collections.')

export type PriceWithProductCollectionIncludes =
  typeof PriceWithProductCollectionIncludesSchema.infer

export const PriceTrialDurationUpdateSchema = type({
  'interval?': DurationIntervalSchema.describe('Unit of time.'),
  'frequency?': type('number.integer >= 1').describe('Amount of time.'),
  'requires_payment_method?': PriceRequiresPaymentMethodSchema,
  'unit_price?': type(MoneyOptionalCurrencySchema)
    .or('null')
    .describe(
      'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
    ),
  'unit_price_overrides?': type(type(PriceTrialUnitPriceOverrideSchema).array())
    .and(type('unknown[] <= 250'))
    .describe(
      'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
    ),
})

export type PriceTrialDurationUpdate = typeof PriceTrialDurationUpdateSchema.infer

export const PriceUpdateSchema = type({
  'description?': type('string')
    .and(/.*\S.*/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Internal description for this price, not shown to customers. Typically notes for your team.',
    ),
  'type?': CatalogTypeSchema,
  'name?': type(PriceNameSchema).or('null'),
  'billing_cycle?': type(DurationSchema)
    .or('null')
    .describe(
      'How often this price should be charged. `null` if price is non-recurring (one-time).',
    ),
  'trial_period?': type(PriceTrialDurationUpdateSchema)
    .or('null')
    .describe(
      'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    ),
  'tax_mode?': TaxModeSchema,
  'unit_price?': MoneySchema.describe(
    'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  ),
  'unit_price_overrides?': type(type(UnitPriceOverrideSchema).array())
    .and(type('unknown[] <= 250'))
    .describe(
      'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    ),
  'quantity?': PriceQuantitySchema.describe(
    'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
  ),
  'status?': StatusSchema,
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  '+': 'reject',
}).describe('Represents a price entity when updating prices.')

export type PriceUpdate = typeof PriceUpdateSchema.infer

export const TransactionPricingPreviewLineItemDiscountSchema = type({
  discount: DiscountSchema.describe('Related discount entity for this preview line item.'),
  total: type('string').describe('Total amount discounted as a result of this discount.'),
  formatted_total: type('string').describe(
    "Total amount discounted as a result of this discount in the format of a given currency. '",
  ),
}).describe('Array of discounts applied to this preview line item. Empty if no discounts applied.')

export type TransactionPricingPreviewLineItemDiscount =
  typeof TransactionPricingPreviewLineItemDiscountSchema.infer

export const TransactionPricingPreviewLineItemSchema = type({
  price: PriceSchema.describe('Related price entity for this preview line item.'),
  quantity: type('number.integer').describe('Quantity of this preview line item.'),
  tax_rate: type('string').describe('Rate used to calculate tax for this preview line item.'),
  unit_totals: TotalsSchema.describe(
    'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
  ),
  formatted_unit_totals: TotalsSchema.describe(
    'Breakdown of the charge for one unit in the format of a given currency.',
  ),
  totals: TotalsSchema,
  formatted_totals: TotalsSchema.describe(
    'The financial breakdown of a charge in the format of a given currency.',
  ),
  product: ProductSchema.describe('Related product entity for this preview line item price.'),
  discounts: type(TransactionPricingPreviewLineItemDiscountSchema).array(),
}).describe(
  'Information about line items for this preview. Includes totals calculated by Paddle. Considered the source of truth for line item totals.',
)

export type TransactionPricingPreviewLineItem = typeof TransactionPricingPreviewLineItemSchema.infer

export const TransactionPricingPreviewDetailsSchema = type({
  line_items: type(TransactionPricingPreviewLineItemSchema).array(),
}).describe(
  'Calculated totals for a price preview, including discounts, tax, and currency conversion.',
)

export type TransactionPricingPreviewDetails = typeof TransactionPricingPreviewDetailsSchema.infer

export const PaymentMethodTypeSchema = type
  .enumerated(
    'alipay',
    'apple_pay',
    'bancontact',
    'blik',
    'card',
    'google_pay',
    'ideal',
    'kakao_pay',
    'korea_local',
    'naver_pay',
    'payco',
    'samsung_pay',
    'south_korea_local_card',
    'mb_way',
    'paypal',
    'pix',
    'upi',
    'wechat_pay',
  )
  .describe('Type of payment method available for use in the checkout.')

export type PaymentMethodType = typeof PaymentMethodTypeSchema.infer

export const TransactionPricingPreviewResponseSchema = type({
  customer_id: type(CustomerIdSchema)
    .or('null')
    .describe('Paddle ID of the customer that this preview is for, prefixed with `ctm_`.'),
  address_id: type(AddressIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    ),
  business_id: type(BusinessIdSchema)
    .or('null')
    .describe('Paddle ID of the business that this preview is for, prefixed with `biz_`.'),
  currency_code: type(CurrencyCodeSchema)
    .or('null')
    .describe('Supported three-letter ISO 4217 currency code.'),
  discount_id: type(DiscountIdSchema)
    .or('null')
    .describe('Paddle ID of the discount applied to this preview, prefixed with `dsc_`.'),
  address: type(AddressPreviewSchema)
    .or('null')
    .describe(
      'Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    ),
  customer_ip_address: type('string | null').describe(
    'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
  ),
  details: TransactionPricingPreviewDetailsSchema,
  available_payment_methods: type(PaymentMethodTypeSchema).array(),
})

export type TransactionPricingPreviewResponse = typeof TransactionPricingPreviewResponseSchema.infer

export const AddressPreviewCreateSchema = type({
  'postal_code?': type('string | null').describe(
    'ZIP or postal code of this address. Include for more accurate tax calculations.',
  ),
  country_code: CountryCodeSchema.describe(
    'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
  ),
}).describe('Represents an address entity when previewing addresses.')

export type AddressPreviewCreate = typeof AddressPreviewCreateSchema.infer

export const TransactionPricingPreviewItemSchema = type({
  'price_id?': PriceIdSchema.describe(
    'Paddle ID for the price to add to this transaction, prefixed with `pri_`.',
  ),
  quantity: type('number.integer >= 1').describe('Quantity of the item to preview.'),
})

export type TransactionPricingPreviewItem = typeof TransactionPricingPreviewItemSchema.infer

export const TransactionPricingPreviewRequestSchema = type({
  'customer_id?': type(CustomerIdSchema)
    .or('null')
    .describe('Paddle ID of the customer that this preview is for, prefixed with `ctm_`.'),
  'address_id?': type(AddressIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    ),
  'business_id?': type(BusinessIdSchema)
    .or('null')
    .describe('Paddle ID of the business that this preview is for, prefixed with `biz_`.'),
  'currency_code?': type(CurrencyCodeSchema)
    .or('null')
    .describe('Supported three-letter ISO 4217 currency code.'),
  'discount_id?': type(DiscountIdSchema)
    .or('null')
    .describe('Paddle ID of the discount applied to this preview, prefixed with `dsc_`.'),
  'address?': type(AddressPreviewCreateSchema)
    .or('null')
    .describe(
      'Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    ),
  'customer_ip_address?': type('string | null').describe(
    'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
  ),
  items: type(type(TransactionPricingPreviewItemSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe('List of items to preview price calculations for.'),
})

export type TransactionPricingPreviewRequest = typeof TransactionPricingPreviewRequestSchema.infer

export const ProductIncludeEnumSchema = type("'prices'")

export type ProductIncludeEnum = typeof ProductIncludeEnumSchema.infer

export const TaxCategoryQueryEnumSchema = type(
  "'digital-goods' | 'ebooks' | 'implementation-services' | 'professional-services' | 'saas' | 'software-programming-services' | 'standard' | 'training-services' | 'website-hosting'",
)

export type TaxCategoryQueryEnum = typeof TaxCategoryQueryEnumSchema.infer

export const ProductIncludesSchema = type({
  id: ProductIdSchema,
  name: ProductNameSchema,
  description: type('string | null').describe('Short description for this product.'),
  type: CatalogTypeSchema,
  tax_category: TaxCategorySchema,
  image_url: type(type(ImageUrlSchema).or('null'))
    .or(EmptyStringSchema)
    .describe('Image for this product. Included in the checkout and on some customer documents.'),
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  status: StatusSchema,
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  'prices?': type(PriceSchema)
    .array()
    .describe(
      'Prices for this product. Returned when the `include` parameter is used with the `prices` value.',
    ),
}).describe('Represents a product entity with included entities.')

export type ProductIncludes = typeof ProductIncludesSchema.infer

export const ProductUpdateSchema = type({
  'name?': type('string')
    .and(/.*\S.*/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Name of this product.'),
  'description?': type('string | null').describe('Short description for this product.'),
  'type?': CatalogTypeSchema,
  'tax_category?': TaxCategorySchema,
  'image_url?': type(type(ImageUrlSchema).or('null'))
    .or(EmptyStringSchema)
    .describe('Image for this product. Included in the checkout and on some customer documents.'),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'status?': StatusSchema,
  '+': 'reject',
}).describe('Represents a product entity when updating products.')

export type ProductUpdate = typeof ProductUpdateSchema.infer

export const ReportStatusQueryEnumSchema = type("'pending' | 'ready' | 'failed' | 'expired'")

export type ReportStatusQueryEnum = typeof ReportStatusQueryEnumSchema.infer

export const ReportTypeAdjustmentsSchema = type("'adjustments' | 'adjustment_line_items'").describe(
  'Type of report.',
)

export type ReportTypeAdjustments = typeof ReportTypeAdjustmentsSchema.infer

export const ReportFilterAdjustmentsNameSchema = type(
  "'action' | 'currency_code' | 'status' | 'updated_at'",
)

export type ReportFilterAdjustmentsName = typeof ReportFilterAdjustmentsNameSchema.infer

export const OperatorSchema = type("'lt' | 'gte'").describe('Operator to use when filtering.')

export type Operator = typeof OperatorSchema.infer

export const ReportFilterAdjustmentsSchema = type({
  name: ReportFilterAdjustmentsNameSchema.describe('Field name to filter by.'),
  operator: type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    ),
  value: type(
    type(
      type(
        type(
          type(type(AdjustmentStatusSchema).array()).or(type(AdjustmentActionSchema).array()),
        ).or(TimestampSchema),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).or('string[]'),
  )
    .or('string')
    .describe(
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    ),
}).describe(
  'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
)

export type ReportFilterAdjustments = typeof ReportFilterAdjustmentsSchema.infer

export const ReportAdjustmentsModelSchema = type({
  id: PaddleIdSchema.describe('Unique Paddle ID for this report, prefixed with `rep_`'),
  status: ReportStatusSchema,
  rows: type('number.integer | null').describe(
    'Number of records in this report. `null` if the report is `pending`.',
  ),
  expires_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    ),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of when this report was last updated.',
  ),
  created_at: CreatedAtSchema.describe('RFC 3339 datetime string of when this report was created.'),
  type: ReportTypeAdjustmentsSchema.describe('Type of report to create.'),
  filters: type(type(ReportFilterAdjustmentsSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
}).describe('Entity when working with reports for adjustments or adjustment line items.')

export type ReportAdjustmentsModel = typeof ReportAdjustmentsModelSchema.infer

export const ReportTypeTransactionsSchema = type(
  "'transactions' | 'transaction_line_items'",
).describe('Type of report.')

export type ReportTypeTransactions = typeof ReportTypeTransactionsSchema.infer

export const ReportFilterTransactionsItemNameSchema = type(
  "'collection_mode' | 'currency_code' | 'origin' | 'status' | 'updated_at'",
).describe('Field name to filter by.')

export type ReportFilterTransactionsItemName = typeof ReportFilterTransactionsItemNameSchema.infer

export const ReportFilterTransactionsSchema = type({
  name: ReportFilterTransactionsItemNameSchema.describe('Field name to filter by.'),
  operator: type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    ),
  value: type('string[] | string').describe(
    'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  ),
})

export type ReportFilterTransactions = typeof ReportFilterTransactionsSchema.infer

export const ReportTransactionsModelSchema = type({
  id: PaddleIdSchema.describe('Unique Paddle ID for this report, prefixed with `rep_`'),
  status: ReportStatusSchema,
  rows: type('number.integer | null').describe(
    'Number of records in this report. `null` if the report is `pending`.',
  ),
  expires_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    ),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of when this report was last updated.',
  ),
  created_at: CreatedAtSchema.describe('RFC 3339 datetime string of when this report was created.'),
  type: ReportTypeTransactionsSchema.describe('Type of report to create.'),
  filters: type(type(ReportFilterTransactionsSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
}).describe('Entity when working with reports for transaction or transaction line items.')

export type ReportTransactionsModel = typeof ReportTransactionsModelSchema.infer

export const ReportTypeProductsPricesSchema = type("'products_prices'").describe('Type of report.')

export type ReportTypeProductsPrices = typeof ReportTypeProductsPricesSchema.infer

export const ReportFilterProductsPricesNameSchema = type(
  "'product_status' | 'price_status' | 'product_type' | 'price_type' | 'product_updated_at' | 'price_updated_at'",
).describe('Field name to filter by.')

export type ReportFilterProductsPricesName = typeof ReportFilterProductsPricesNameSchema.infer

export const ReportFilterProductsPricesSchema = type({
  name: ReportFilterProductsPricesNameSchema.describe('Field name to filter by.'),
  operator: type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    ),
  value: type('string[] | string').describe('Value to filter by.'),
}).describe('List of filters applied to this report.')

export type ReportFilterProductsPrices = typeof ReportFilterProductsPricesSchema.infer

export const ReportProductsPricesModelSchema = type({
  id: PaddleIdSchema.describe('Unique Paddle ID for this report, prefixed with `rep_`'),
  status: ReportStatusSchema,
  rows: type('number.integer | null').describe(
    'Number of records in this report. `null` if the report is `pending`.',
  ),
  expires_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    ),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of when this report was last updated.',
  ),
  created_at: CreatedAtSchema.describe('RFC 3339 datetime string of when this report was created.'),
  type: ReportTypeProductsPricesSchema.describe('Type of report to create.'),
  filters: type(type(ReportFilterProductsPricesSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
}).describe('Entity when working with a products and prices report.')

export type ReportProductsPricesModel = typeof ReportProductsPricesModelSchema.infer

export const ReportTypeDiscountsSchema = type("'discounts'").describe('Type of report.')

export type ReportTypeDiscounts = typeof ReportTypeDiscountsSchema.infer

export const ReportFilterDiscountsItemNameSchema = type(
  "'type' | 'status' | 'updated_at'",
).describe('Field name to filter by.')

export type ReportFilterDiscountsItemName = typeof ReportFilterDiscountsItemNameSchema.infer

export const ReportFilterDiscountsSchema = type({
  name: ReportFilterDiscountsItemNameSchema.describe('Field name to filter by.'),
  operator: type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    ),
  value: type('string[] | string').describe(
    'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  ),
}).describe('List of filters applied to this report.')

export type ReportFilterDiscounts = typeof ReportFilterDiscountsSchema.infer

export const ReportDiscountsModelSchema = type({
  id: PaddleIdSchema.describe('Unique Paddle ID for this report, prefixed with `rep_`'),
  status: ReportStatusSchema,
  rows: type('number.integer | null').describe(
    'Number of records in this report. `null` if the report is `pending`.',
  ),
  expires_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    ),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of when this report was last updated.',
  ),
  created_at: CreatedAtSchema.describe('RFC 3339 datetime string of when this report was created.'),
  type: ReportTypeDiscountsSchema.describe('Type of report to create.'),
  filters: type(type(ReportFilterDiscountsSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
}).describe('Entity when working with a discounts report.')

export type ReportDiscountsModel = typeof ReportDiscountsModelSchema.infer

export const ReportTypeBalanceSchema = type("'balance'").describe('Type of report.')

export type ReportTypeBalance = typeof ReportTypeBalanceSchema.infer

export const ReportFilterBalanceNameSchema = type("'updated_at'").describe(
  'Field name to filter by.',
)

export type ReportFilterBalanceName = typeof ReportFilterBalanceNameSchema.infer

export const ReportFilterBalanceSchema = type({
  name: ReportFilterBalanceNameSchema.describe('Field name to filter by.'),
  operator: type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    ),
  value: type('string[] | string').describe(
    'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  ),
}).describe('List of filters applied to this report.')

export type ReportFilterBalance = typeof ReportFilterBalanceSchema.infer

export const ReportBalanceModelSchema = type({
  id: PaddleIdSchema.describe('Unique Paddle ID for this report, prefixed with `rep_`'),
  status: ReportStatusSchema,
  rows: type('number.integer | null').describe(
    'Number of records in this report. `null` if the report is `pending`.',
  ),
  expires_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    ),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of when this report was last updated.',
  ),
  created_at: CreatedAtSchema.describe('RFC 3339 datetime string of when this report was created.'),
  type: ReportTypeBalanceSchema.describe('Type of report to create.'),
  filters: type(type(ReportFilterBalanceSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
}).describe('Entity when working with a balance report. Deprecated.')

export type ReportBalanceModel = typeof ReportBalanceModelSchema.infer

export const ReportTypePayoutReconciliationSchema =
  type("'payout_reconciliation'").describe('Type of report.')

export type ReportTypePayoutReconciliation = typeof ReportTypePayoutReconciliationSchema.infer

export const ReportFilterReconciliationNameSchema = type(
  "'remittance_reference' | 'transaction_updated_at' | 'balance_movement_date' | 'balance_movement_type'",
).describe('Field name to filter by.')

export type ReportFilterReconciliationName = typeof ReportFilterReconciliationNameSchema.infer

export const BalanceMovementTypeSchema = type(
  "'rebate' | 'swift_fee' | 'sale' | 'refund' | 'chargeback_warning' | 'chargeback_warning_reverse' | 'chargeback' | 'chargeback_reverse' | 'credit'",
).describe('Type of balance movement to filter by.')

export type BalanceMovementType = typeof BalanceMovementTypeSchema.infer

export const ReportFilterReconciliationSchema = type({
  name: ReportFilterReconciliationNameSchema.describe('Field name to filter by.'),
  operator: type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
    ),
  value: type(type('string[]').or('string'))
    .or(type(BalanceMovementTypeSchema).array())
    .describe(
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    ),
}).describe('List of filters applied to this report.')

export type ReportFilterReconciliation = typeof ReportFilterReconciliationSchema.infer

export const ReportPayoutReconciliationModelSchema = type({
  id: PaddleIdSchema.describe('Unique Paddle ID for this report, prefixed with `rep_`'),
  status: ReportStatusSchema,
  rows: type('number.integer | null').describe(
    'Number of records in this report. `null` if the report is `pending`.',
  ),
  expires_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    ),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of when this report was last updated.',
  ),
  created_at: CreatedAtSchema.describe('RFC 3339 datetime string of when this report was created.'),
  type: ReportTypePayoutReconciliationSchema.describe('Type of report to create.'),
  filters: type(type(ReportFilterReconciliationSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
}).describe('Entity when working with a reconciliation report.')

export type ReportPayoutReconciliationModel = typeof ReportPayoutReconciliationModelSchema.infer

export const ReportTypeCheckoutsSchema = type("'checkouts'").describe('Type of report.')

export type ReportTypeCheckouts = typeof ReportTypeCheckoutsSchema.infer

export const ReportFilterCheckoutsNameSchema = type(
  "'checkout_created_at' | 'customer_country_code'",
).describe('Field name to filter by.')

export type ReportFilterCheckoutsName = typeof ReportFilterCheckoutsNameSchema.infer

export const ReportFilterCheckoutsSchema = type({
  name: ReportFilterCheckoutsNameSchema.describe('Field name to filter by.'),
  operator: type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
    ),
  value: type('string[] | string').describe(
    'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  ),
}).describe('List of filters applied to this report.')

export type ReportFilterCheckouts = typeof ReportFilterCheckoutsSchema.infer

export const ReportCheckoutsModelSchema = type({
  id: PaddleIdSchema.describe('Unique Paddle ID for this report, prefixed with `rep_`'),
  status: ReportStatusSchema,
  rows: type('number.integer | null').describe(
    'Number of records in this report. `null` if the report is `pending`.',
  ),
  expires_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    ),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of when this report was last updated.',
  ),
  created_at: CreatedAtSchema.describe('RFC 3339 datetime string of when this report was created.'),
  type: ReportTypeCheckoutsSchema.describe('Type of report to create.'),
  filters: type(type(ReportFilterCheckoutsSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
    ),
}).describe('Entity when working with a checkouts report.')

export type ReportCheckoutsModel = typeof ReportCheckoutsModelSchema.infer

export const ReportTypeSubscriptionsSchema = type("'subscriptions'").describe('Type of report.')

export type ReportTypeSubscriptions = typeof ReportTypeSubscriptionsSchema.infer

export const ReportFilterSubscriptionsNameSchema = type(
  "'subscription_status' | 'subscription_created_at' | 'customer_country_code' | 'subscription_scheduled_change_action'",
).describe('Field name to filter by.')

export type ReportFilterSubscriptionsName = typeof ReportFilterSubscriptionsNameSchema.infer

export const SubscriptionStatusFilterSchema = type(
  "'active' | 'canceled' | 'past_due' | 'paused' | 'trialing'",
).describe('Subscription status to filter by.')

export type SubscriptionStatusFilter = typeof SubscriptionStatusFilterSchema.infer

export const SubscriptionScheduledChangeActionFilterSchema = type(
  "'cancel' | 'pause' | 'resume' | 'none'",
).describe('Scheduled change action to filter by.')

export type SubscriptionScheduledChangeActionFilter =
  typeof SubscriptionScheduledChangeActionFilterSchema.infer

export const ReportFilterSubscriptionsSchema = type({
  name: ReportFilterSubscriptionsNameSchema.describe('Field name to filter by.'),
  operator: type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
    ),
  value: type(type(type('string[]').or('string')).or(type(SubscriptionStatusFilterSchema).array()))
    .or(type(SubscriptionScheduledChangeActionFilterSchema).array())
    .describe(
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    ),
}).describe('List of filters applied to this report.')

export type ReportFilterSubscriptions = typeof ReportFilterSubscriptionsSchema.infer

export const ReportSubscriptionsModelSchema = type({
  id: PaddleIdSchema.describe('Unique Paddle ID for this report, prefixed with `rep_`'),
  status: ReportStatusSchema,
  rows: type('number.integer | null').describe(
    'Number of records in this report. `null` if the report is `pending`.',
  ),
  expires_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    ),
  updated_at: UpdatedAtSchema.describe(
    'RFC 3339 datetime string of when this report was last updated.',
  ),
  created_at: CreatedAtSchema.describe('RFC 3339 datetime string of when this report was created.'),
  type: ReportTypeSubscriptionsSchema.describe('Type of report to create.'),
  filters: type(type(ReportFilterSubscriptionsSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
    ),
}).describe('Entity when working with a subscriptions report.')

export type ReportSubscriptionsModel = typeof ReportSubscriptionsModelSchema.infer

export const ReportSchema = type(
  type(
    type(
      type(
        type(
          type(type(ReportAdjustmentsModelSchema).or(ReportTransactionsModelSchema)).or(
            ReportProductsPricesModelSchema,
          ),
        ).or(ReportDiscountsModelSchema),
      ).or(ReportBalanceModelSchema),
    ).or(ReportPayoutReconciliationModelSchema),
  ).or(ReportCheckoutsModelSchema),
)
  .or(ReportSubscriptionsModelSchema)
  .describe('Represents a report entity.')

export type Report = typeof ReportSchema.infer

export const ReportFilterAdjustmentsCreateSchema = type({
  'name?': ReportFilterAdjustmentsNameSchema.describe('Field name to filter by.'),
  'operator?': type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    ),
  'value?': type(
    type(
      type(
        type(
          type(type(AdjustmentStatusSchema).array()).or(type(AdjustmentActionSchema).array()),
        ).or(TimestampSchema),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).or('string[]'),
  )
    .or('string')
    .describe(
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    ),
}).describe(
  'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
)

export type ReportFilterAdjustmentsCreate = typeof ReportFilterAdjustmentsCreateSchema.infer

export const ReportAdjustmentsCreateModelSchema = type({
  type: ReportTypeAdjustmentsSchema.describe('Type of report to create.'),
  'filters?': type(type(ReportFilterAdjustmentsCreateSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
}).describe('Entity when working with reports for adjustments or adjustment line items.')

export type ReportAdjustmentsCreateModel = typeof ReportAdjustmentsCreateModelSchema.infer

export const ReportFilterTransactionsCreateSchema = type({
  'name?': ReportFilterTransactionsItemNameSchema.describe('Field name to filter by.'),
  'operator?': type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    ),
  'value?': type('string[] | string').describe(
    'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  ),
})

export type ReportFilterTransactionsCreate = typeof ReportFilterTransactionsCreateSchema.infer

export const ReportTransactionsCreateModelSchema = type({
  type: ReportTypeTransactionsSchema.describe('Type of report to create.'),
  'filters?': type(type(ReportFilterTransactionsCreateSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
}).describe('Entity when working with reports for transaction or transaction line items.')

export type ReportTransactionsCreateModel = typeof ReportTransactionsCreateModelSchema.infer

export const ReportFilterProductsPricesCreateSchema = type({
  'name?': ReportFilterProductsPricesNameSchema.describe('Field name to filter by.'),
  'operator?': type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    ),
  'value?': type('string[] | string').describe('Value to filter by.'),
}).describe('List of filters applied to this report.')

export type ReportFilterProductsPricesCreate = typeof ReportFilterProductsPricesCreateSchema.infer

export const ReportProductsPricesCreateModelSchema = type({
  type: ReportTypeProductsPricesSchema.describe('Type of report to create.'),
  'filters?': type(type(ReportFilterProductsPricesCreateSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
}).describe('Entity when working with a products and prices report.')

export type ReportProductsPricesCreateModel = typeof ReportProductsPricesCreateModelSchema.infer

export const ReportFilterDiscountsCreateSchema = type({
  'name?': ReportFilterDiscountsItemNameSchema.describe('Field name to filter by.'),
  'operator?': type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    ),
  'value?': type('string[] | string').describe(
    'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  ),
}).describe('List of filters applied to this report.')

export type ReportFilterDiscountsCreate = typeof ReportFilterDiscountsCreateSchema.infer

export const ReportDiscountsCreateModelSchema = type({
  type: ReportTypeDiscountsSchema.describe('Type of report to create.'),
  'filters?': type(type(ReportFilterDiscountsCreateSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
}).describe('Entity when working with a discounts report.')

export type ReportDiscountsCreateModel = typeof ReportDiscountsCreateModelSchema.infer

export const ReportFilterBalanceCreateSchema = type({
  'name?': ReportFilterBalanceNameSchema.describe('Field name to filter by.'),
  'operator?': type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    ),
  'value?': type('string[] | string').describe(
    'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  ),
}).describe('List of filters applied to this report.')

export type ReportFilterBalanceCreate = typeof ReportFilterBalanceCreateSchema.infer

export const ReportBalanceCreateModelSchema = type({
  type: ReportTypeBalanceSchema.describe('Type of report to create.'),
  'filters?': type(type(ReportFilterBalanceCreateSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
}).describe('Entity when working with a balance report. Deprecated.')

export type ReportBalanceCreateModel = typeof ReportBalanceCreateModelSchema.infer

export const ReportFilterReconciliationCreateSchema = type({
  'name?': ReportFilterReconciliationNameSchema.describe('Field name to filter by.'),
  'operator?': type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
    ),
  'value?': type(type('string[]').or('string'))
    .or(type(BalanceMovementTypeSchema).array())
    .describe(
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    ),
}).describe('List of filters applied to this report.')

export type ReportFilterReconciliationCreate = typeof ReportFilterReconciliationCreateSchema.infer

export const ReportPayoutReconciliationCreateModelSchema = type({
  type: ReportTypePayoutReconciliationSchema.describe('Type of report to create.'),
  'filters?': type(type(ReportFilterReconciliationCreateSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
}).describe('Entity when working with a reconciliation report.')

export type ReportPayoutReconciliationCreateModel =
  typeof ReportPayoutReconciliationCreateModelSchema.infer

export const ReportFilterCheckoutsCreateSchema = type({
  'name?': ReportFilterCheckoutsNameSchema.describe('Field name to filter by.'),
  'operator?': type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
    ),
  'value?': type('string[] | string').describe(
    'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  ),
}).describe('List of filters applied to this report.')

export type ReportFilterCheckoutsCreate = typeof ReportFilterCheckoutsCreateSchema.infer

export const ReportCheckoutsCreateModelSchema = type({
  type: ReportTypeCheckoutsSchema.describe('Type of report to create.'),
  'filters?': type(type(ReportFilterCheckoutsCreateSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
    ),
}).describe('Entity when working with a checkouts report.')

export type ReportCheckoutsCreateModel = typeof ReportCheckoutsCreateModelSchema.infer

export const ReportFilterSubscriptionsCreateSchema = type({
  'name?': ReportFilterSubscriptionsNameSchema.describe('Field name to filter by.'),
  'operator?': type(OperatorSchema)
    .or('null')
    .describe(
      'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
    ),
  'value?': type(
    type(type('string[]').or('string')).or(type(SubscriptionStatusFilterSchema).array()),
  )
    .or(type(SubscriptionScheduledChangeActionFilterSchema).array())
    .describe(
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    ),
}).describe('List of filters applied to this report.')

export type ReportFilterSubscriptionsCreate = typeof ReportFilterSubscriptionsCreateSchema.infer

export const ReportSubscriptionsCreateModelSchema = type({
  type: ReportTypeSubscriptionsSchema.describe('Type of report to create.'),
  'filters?': type(type(ReportFilterSubscriptionsCreateSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
    ),
}).describe('Entity when working with a subscriptions report.')

export type ReportSubscriptionsCreateModel = typeof ReportSubscriptionsCreateModelSchema.infer

export const ReportCreateSchema = type(
  type(
    type(
      type(
        type(
          type(type(ReportAdjustmentsCreateModelSchema).or(ReportTransactionsCreateModelSchema)).or(
            ReportProductsPricesCreateModelSchema,
          ),
        ).or(ReportDiscountsCreateModelSchema),
      ).or(ReportBalanceCreateModelSchema),
    ).or(ReportPayoutReconciliationCreateModelSchema),
  ).or(ReportCheckoutsCreateModelSchema),
)
  .or(ReportSubscriptionsCreateModelSchema)
  .describe('Represents a report entity.')

export type ReportCreate = typeof ReportCreateSchema.infer

export const GetReportCsvDataSchema = type({
  url: type('string').describe('URL of the requested resource.'),
})

export type GetReportCsvData = typeof GetReportCsvDataSchema.infer

export const GetReportCsvResponseSchema = type({ meta: MetaSchema, data: GetReportCsvDataSchema })

export type GetReportCsvResponse = typeof GetReportCsvResponseSchema.infer

export const RootEnvironmentSchema = type("'production' | 'sandbox'").describe(
  'Environment that the API is serving the request in.',
)

export type RootEnvironment = typeof RootEnvironmentSchema.infer

export const RootApiSchema = type({
  name: type('string').describe('Human-readable name of the API.'),
  version: type('string').describe('Version of the API serving this request.'),
  environment: RootEnvironmentSchema.describe(
    'Environment that the API is serving the request in.',
  ),
  documentation_url: type('string.url').describe('Link to the API reference documentation.'),
}).describe(
  'Information about the Paddle API serving this request. Always present, even for requests without valid credentials.',
)

export type RootApi = typeof RootApiSchema.infer

export const RootAuthTypeSchema = type("'api_key' | 'oauth' | 'client_token' | 'session'").describe(
  "Authentication method used for this request. `null` when the request doesn't have valid credentials.",
)

export type RootAuthType = typeof RootAuthTypeSchema.infer

export const RootCallerAccountSchema = type({
  id: type('string').describe('Unique Paddle ID for this account, prefixed with `slr_`.'),
  name: type('string').describe('Name of this account.'),
}).describe(
  "Account that the caller is authenticated against. `null` when the request doesn't have valid credentials.",
)

export type RootCallerAccount = typeof RootCallerAccountSchema.infer

export const RootCallerSchema = type({
  auth_type: type(RootAuthTypeSchema)
    .or('null')
    .describe(
      "Authentication method used for this request. `null` when the request doesn't have valid credentials.",
    ),
  account: type(RootCallerAccountSchema)
    .or('null')
    .describe(
      "Account that the caller is authenticated against. `null` when the request doesn't have valid credentials.",
    ),
  permissions: type('string[]').describe(
    "Names of the permissions granted to the caller, for example `transaction.read`. Empty when the request doesn't have valid credentials.",
  ),
}).describe('Information about the caller making this request.')

export type RootCaller = typeof RootCallerSchema.infer

export const RootContextSchema = type({
  api: RootApiSchema.describe('Information about the Paddle API serving this request.'),
  caller: RootCallerSchema.describe('Information about the caller making this request.'),
}).describe(
  'Represents the API root entity, with information about the Paddle API and the caller making the request.',
)

export type RootContext = typeof RootContextSchema.infer

export const DefaultTaxModeSchema = type("'exclusive' | 'inclusive' | 'location'").describe(
  'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
)

export type DefaultTaxMode = typeof DefaultTaxModeSchema.infer

export const StatementDescriptorNameSchema = type('string')
  .and(/^[A-Z\d ][A-Z\d. ]*[A-Z\d ]$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .describe(
    "Name that appears on the customer's bank or card statement. 2-10 characters. May contain uppercase letters, digits, spaces, and dots; must contain at least one letter; dots can't be the first or last character.",
  )

export type StatementDescriptorName = typeof StatementDescriptorNameSchema.infer

export const StatementDescriptorPreviewSchema = type({
  default: type('string').describe(
    'Descriptor shown for most payments: the Paddle prefix followed directly by `name`.',
  ),
  paypal: type('string').describe('Descriptor shown when the payment is made with PayPal.'),
  '+': 'reject',
}).describe('Descriptors a customer may see on their statement, composed by Paddle.')

export type StatementDescriptorPreview = typeof StatementDescriptorPreviewSchema.infer

export const StatementDescriptorSettingsSchema = type({
  name: StatementDescriptorNameSchema,
  preview: StatementDescriptorPreviewSchema.describe(
    "What a customer sees on their statement. Set automatically by Paddle based on `name`.\n\nWhich value applies depends on how the customer pays, which isn't something you choose.",
  ),
}).describe('Represents the statement descriptor settings for your account.')

export type StatementDescriptorSettings = typeof StatementDescriptorSettingsSchema.infer

export const SimulationKindSchema = type("'single_event' | 'scenario'").describe(
  'Type of simulation.',
)

export type SimulationKind = typeof SimulationKindSchema.infer

export const SimulationTypeSchema = type({
  name: type('string').describe(
    'Type of simulation sent by Paddle. Single event simulations are in the format `entity.event_type`; scenario simulations are in `snake_case`.',
  ),
  label: type('string').describe(
    'Descriptive label for this simulation type. Typically gives more context about a scenario. Single event simulations are in the format `entity.event_type`.',
  ),
  description: type('string').describe('Short description of this simulation type.'),
  group: type('string').describe(
    'Group for this simulation type. Typically the entity that this event relates to.',
  ),
  type: SimulationKindSchema.describe('Type of simulation.'),
  events: type(EventTypeNameSchema)
    .array()
    .describe('List of events that will be sent for this simulation type.'),
}).describe('Represents a simulation type.')

export type SimulationType = typeof SimulationTypeSchema.infer

export const SimulationIdSchema = type('string')
  .and(/^ntfsim_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this simulation, prefixed with `ntfsim_`.')

export type SimulationId = typeof SimulationIdSchema.infer

export const SimulationPayloadSchema = type({})
  .narrow((data) => Object.values(data).every((value) => type('unknown').allows(value)))
  .describe('Simulation payload. A JSON object that matches the schema for an event type.')

export type SimulationPayload = typeof SimulationPayloadSchema.infer

export const SimulationStandardEventsModelSchema = type({
  id: SimulationIdSchema,
  status: StatusSchema,
  notification_setting_id: NotificationSettingIdSchema.describe(
    'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
  ),
  name: type('string').describe('Name of this simulation.'),
  type: EventTypeNameSchema.describe(
    'Single event sent for this simulation, in the format `entity.event_type`.',
  ),
  payload: type(SimulationPayloadSchema).or('null').describe('Simulation payload.'),
  config: type('null').describe(
    'Configuration for scenario simulations. `null` for single events.',
  ),
  last_run_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.',
    ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
}).describe('Single event simulations play a single event.')

export type SimulationStandardEventsModel = typeof SimulationStandardEventsModelSchema.infer

export const SimulationScenarioEventsTypeSchema = type(
  "'subscription_creation' | 'subscription_renewal' | 'subscription_pause' | 'subscription_resume' | 'subscription_cancellation'",
).describe('Scenario for a simulation.')

export type SimulationScenarioEventsType = typeof SimulationScenarioEventsTypeSchema.infer

export const SimulationConfigSubscriptionCancellationEntitiesSchema = type({
  subscription_id: type(SubscriptionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.',
    ),
}).describe('Adds details of existing Paddle entities to webhook payloads sent in the simulation.')

export type SimulationConfigSubscriptionCancellationEntities =
  typeof SimulationConfigSubscriptionCancellationEntitiesSchema.infer

export const SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema = type(
  "'next_billing_period' | 'immediately'",
)

export type SimulationConfigSubscriptionCancellationOptionsEffectiveFrom =
  typeof SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema.infer

export const SimulationConfigSubscriptionCancellationOptionsSchema = type({
  effective_from: SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema.describe(
    'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
  ),
  has_past_due_transaction: type('boolean').describe(
    'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
  ),
}).describe('Options that determine which webhooks are sent as part of a simulation.')

export type SimulationConfigSubscriptionCancellationOptions =
  typeof SimulationConfigSubscriptionCancellationOptionsSchema.infer

export const SimulationConfigSubscriptionCancellationSchema = type({
  entities: SimulationConfigSubscriptionCancellationEntitiesSchema.describe(
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  ),
  options: SimulationConfigSubscriptionCancellationOptionsSchema.describe(
    'Options that determine which webhooks are sent as part of a simulation.',
  ),
}).describe('Configuration for subscription canceled simulations.')

export type SimulationConfigSubscriptionCancellation =
  typeof SimulationConfigSubscriptionCancellationSchema.infer

export const SubscriptionItemWithPriceIdSchema = type({
  quantity: type('number.integer >= 1').describe('Quantity to bill for.'),
  price_id: PriceIdSchema.describe('Paddle ID of an an existing catalog price to bill for.'),
})

export type SubscriptionItemWithPriceId = typeof SubscriptionItemWithPriceIdSchema.infer

export const SimulationConfigEntitiesSubscriptionCreationSchema = type({
  customer_id: type(CustomerIdSchema)
    .or('null')
    .describe('Paddle ID of a customer. Adds customer details to webhook payloads.'),
  address_id: type(AddressIdSchema)
    .or('null')
    .describe(
      'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
    ),
  business_id: type(BusinessIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
    ),
  payment_method_id: type(PaymentMethodIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
    ),
  discount_id: type(DiscountIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
    ),
  transaction_id: type(TransactionIdSchema)
    .or('null')
    .describe('Paddle ID of a transaction. Bases the subscription on the transaction.'),
  items: type(type(SubscriptionItemWithPriceIdSchema).array())
    .or('null')
    .describe(
      "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
    ),
}).describe('Configuration resources for subscription creation simulations')

export type SimulationConfigEntitiesSubscriptionCreation =
  typeof SimulationConfigEntitiesSubscriptionCreationSchema.infer

export const SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema = type(
  "'new' | 'existing_email_matched' | 'existing_details_prefilled'",
)

export type SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs =
  typeof SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema.infer

export const SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema = type(
  "'not_provided' | 'new' | 'existing_details_prefilled'",
)

export type SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs =
  typeof SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema.infer

export const SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema = type(
  "'not_provided' | 'prefilled' | 'entered_by_customer'",
)

export type SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs =
  typeof SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema.infer

export const SimulationConfigSubscriptionCreationOptionsSchema = type({
  customer_simulated_as:
    SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema.describe(
      "Determines which webhooks are sent based on whether a new or existing customer subscribes, and how their details are entered if they're an existing customer. If omitted, defaults to `new`.",
    ),
  business_simulated_as:
    SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema.describe(
      'Determines which webhooks are sent based on whether a new, existing, or no business was provided. If omitted, defaults to `not_provided`.',
    ),
  discount_simulated_as:
    SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema.describe(
      "Determines which webhooks are sent based on whether a discount is used and how it's entered. If omitted, defaults to `not_provided`.",
    ),
}).describe('Options to configure subscription creation simulations.')

export type SimulationConfigSubscriptionCreationOptions =
  typeof SimulationConfigSubscriptionCreationOptionsSchema.infer

export const SimulationConfigSubscriptionCreationSchema = type({
  entities: SimulationConfigEntitiesSubscriptionCreationSchema.describe(
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  ),
  options: SimulationConfigSubscriptionCreationOptionsSchema.describe(
    'Options that determine which webhooks are sent as part of a simulation.',
  ),
}).describe('Configuration for subscription creation simulations.')

export type SimulationConfigSubscriptionCreation =
  typeof SimulationConfigSubscriptionCreationSchema.infer

export const SimulationConfigSubscriptionPauseEntitiesSchema = type({
  subscription_id: type(SubscriptionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.',
    ),
}).describe('Adds details of existing Paddle entities to webhook payloads sent in the simulation.')

export type SimulationConfigSubscriptionPauseEntities =
  typeof SimulationConfigSubscriptionPauseEntitiesSchema.infer

export const SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema = type(
  "'next_billing_period' | 'immediately'",
)

export type SimulationConfigSubscriptionPauseOptionsEffectiveFrom =
  typeof SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema.infer

export const SimulationConfigSubscriptionPauseOptionsSchema = type({
  effective_from: SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema.describe(
    'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
  ),
  has_past_due_transaction: type('boolean').describe(
    'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
  ),
}).describe('Options that determine which webhooks are sent as part of a simulation.')

export type SimulationConfigSubscriptionPauseOptions =
  typeof SimulationConfigSubscriptionPauseOptionsSchema.infer

export const SimulationConfigSubscriptionPauseSchema = type({
  entities: SimulationConfigSubscriptionPauseEntitiesSchema.describe(
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  ),
  options: SimulationConfigSubscriptionPauseOptionsSchema.describe(
    'Options that determine which webhooks are sent as part of a simulation.',
  ),
}).describe('Configuration for subscription paused simulations.')

export type SimulationConfigSubscriptionPause = typeof SimulationConfigSubscriptionPauseSchema.infer

export const SimulationConfigSubscriptionRenewalEntitiesSchema = type({
  subscription_id: type(SubscriptionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.',
    ),
}).describe('Adds details of existing Paddle entities to webhook payloads sent in the simulation.')

export type SimulationConfigSubscriptionRenewalEntities =
  typeof SimulationConfigSubscriptionRenewalEntitiesSchema.infer

export const SimulationConfigOptionsPaymentPaymentOutcomeSchema = type(
  "'success' | 'recovered_existing_payment_method' | 'recovered_updated_payment_method' | 'failed'",
)

export type SimulationConfigOptionsPaymentPaymentOutcome =
  typeof SimulationConfigOptionsPaymentPaymentOutcomeSchema.infer

export const SimulationConfigOptionsPaymentDunningExhaustedActionSchema = type(
  "'subscription_paused' | 'subscription_canceled'",
)

export type SimulationConfigOptionsPaymentDunningExhaustedAction =
  typeof SimulationConfigOptionsPaymentDunningExhaustedActionSchema.infer

export const SimulationConfigOptionsPaymentSchema = type({
  payment_outcome: SimulationConfigOptionsPaymentPaymentOutcomeSchema.describe(
    'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
  ),
  dunning_exhausted_action: type(SimulationConfigOptionsPaymentDunningExhaustedActionSchema)
    .or('null')
    .describe(
      'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
    ),
}).describe('Options to configure simulations based on the payment outcome.')

export type SimulationConfigOptionsPayment = typeof SimulationConfigOptionsPaymentSchema.infer

export const SimulationConfigSubscriptionRenewalSchema = type({
  entities: SimulationConfigSubscriptionRenewalEntitiesSchema.describe(
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  ),
  options: SimulationConfigOptionsPaymentSchema.describe(
    'Options that determine which webhooks are sent as part of a simulation.',
  ),
}).describe('Configuration for subscription renewed simulations.')

export type SimulationConfigSubscriptionRenewal =
  typeof SimulationConfigSubscriptionRenewalSchema.infer

export const SimulationConfigSubscriptionResumeEntitiesSchema = type({
  subscription_id: type(SubscriptionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.',
    ),
}).describe('Adds details of existing Paddle entities to webhook payloads sent in the simulation.')

export type SimulationConfigSubscriptionResumeEntities =
  typeof SimulationConfigSubscriptionResumeEntitiesSchema.infer

export const SimulationConfigSubscriptionResumeSchema = type({
  entities: SimulationConfigSubscriptionResumeEntitiesSchema.describe(
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  ),
  options: SimulationConfigOptionsPaymentSchema.describe(
    'Options that determine which webhooks are sent as part of a simulation.',
  ),
}).describe('Configuration for subscription resumed simulations.')

export type SimulationConfigSubscriptionResume =
  typeof SimulationConfigSubscriptionResumeSchema.infer

export const SimulationScenarioConfigSchema = type({
  subscription_cancellation: type(SimulationConfigSubscriptionCancellationSchema).or('null'),
  subscription_creation: type(SimulationConfigSubscriptionCreationSchema).or('null'),
  subscription_pause: type(SimulationConfigSubscriptionPauseSchema).or('null'),
  subscription_renewal: type(SimulationConfigSubscriptionRenewalSchema).or('null'),
  subscription_resume: type(SimulationConfigSubscriptionResumeSchema).or('null'),
}).describe(
  'Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.',
)

export type SimulationScenarioConfig = typeof SimulationScenarioConfigSchema.infer

export const SimulationScenarioEventsModelSchema = type({
  id: SimulationIdSchema,
  status: StatusSchema,
  notification_setting_id: NotificationSettingIdSchema.describe(
    'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
  ),
  name: type('string').describe('Name of this simulation.'),
  type: SimulationScenarioEventsTypeSchema.describe(
    'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
  ),
  payload: type('null').describe('Simulation payload. `null` for scenarios.'),
  config: type(SimulationScenarioConfigSchema)
    .or('null')
    .describe(
      'Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.',
    ),
  last_run_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.',
    ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
}).describe('Scenario simulations play all events sent for a subscription lifecycle event.')

export type SimulationScenarioEventsModel = typeof SimulationScenarioEventsModelSchema.infer

export const SimulationSchema = type(SimulationStandardEventsModelSchema)
  .or(SimulationScenarioEventsModelSchema)
  .describe('Represents a simulation entity.')

export type Simulation = typeof SimulationSchema.infer

export const SimulationStandardEventsCreateSchema = type({
  notification_setting_id: NotificationSettingIdSchema.describe(
    'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
  ),
  name: type('string').describe('Name of this simulation.'),
  type: EventTypeNameSchema.describe(
    'Single event sent for this simulation, in the format `entity.event_type`.',
  ),
  'payload?': type(SimulationPayloadSchema)
    .or('null')
    .describe(
      'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. If omitted, Paddle populates with a demo example.',
    ),
  '+': 'reject',
}).describe('Represents a simulation entity for a single event when creating.')

export type SimulationStandardEventsCreate = typeof SimulationStandardEventsCreateSchema.infer

export const SimulationConfigSubscriptionCancellationEntitiesCreateSchema = type({
  'subscription_id?': type(SubscriptionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.',
    ),
  '+': 'reject',
}).describe('Adds details of existing Paddle entities to webhook payloads sent in the simulation.')

export type SimulationConfigSubscriptionCancellationEntitiesCreate =
  typeof SimulationConfigSubscriptionCancellationEntitiesCreateSchema.infer

export const SimulationConfigSubscriptionCancellationOptionsCreateSchema = type({
  'effective_from?': SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema.describe(
    'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
  ),
  'has_past_due_transaction?': type('boolean').describe(
    'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
  ),
  '+': 'reject',
}).describe('Options that determine which webhooks are sent as part of a simulation.')

export type SimulationConfigSubscriptionCancellationOptionsCreate =
  typeof SimulationConfigSubscriptionCancellationOptionsCreateSchema.infer

export const SimulationConfigSubscriptionCancellationConfigCreateSchema = type({
  'entities?': SimulationConfigSubscriptionCancellationEntitiesCreateSchema.describe(
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  ),
  'options?': SimulationConfigSubscriptionCancellationOptionsCreateSchema.describe(
    'Options that determine which webhooks are sent as part of a simulation.',
  ),
  '+': 'reject',
}).describe('Configuration for subscription canceled simulations.')

export type SimulationConfigSubscriptionCancellationConfigCreate =
  typeof SimulationConfigSubscriptionCancellationConfigCreateSchema.infer

export const SimulationConfigSubscriptionCancellationCreateSchema = type({
  'subscription_cancellation?': SimulationConfigSubscriptionCancellationConfigCreateSchema,
  'subscription_creation?': 'null',
  'subscription_pause?': 'null',
  'subscription_renewal?': 'null',
  'subscription_resume?': 'null',
  '+': 'reject',
}).describe('Configuration for subscription canceled simulations.')

export type SimulationConfigSubscriptionCancellationCreate =
  typeof SimulationConfigSubscriptionCancellationCreateSchema.infer

export const SimulationConfigEntitiesSubscriptionCreationNoPricesSchema = type({
  'customer_id?': type(CustomerIdSchema)
    .or('null')
    .describe('Paddle ID of a customer. Adds customer details to webhook payloads.'),
  'address_id?': type(AddressIdSchema)
    .or('null')
    .describe(
      'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
    ),
  'business_id?': type(BusinessIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
    ),
  'payment_method_id?': type(PaymentMethodIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
    ),
  'discount_id?': type(DiscountIdSchema)
    .or('null')
    .describe('Paddle ID of an existing discount to apply to the simulated subscription.'),
  'items?': type('null').describe(
    'Items for the simulated subscription. Only existing products and prices can be simulated. Non-catalog items are not supported',
  ),
  'transaction_id?': type('null').describe(
    'Paddle ID of an existing transaction. Simulates passing a transaction ID to Paddle.js.',
  ),
  '+': 'reject',
}).describe('Configuration resources for subscription creation simulations')

export type SimulationConfigEntitiesSubscriptionCreationNoPrices =
  typeof SimulationConfigEntitiesSubscriptionCreationNoPricesSchema.infer

export const SubscriptionItemCreateWithPriceIdSchema = type({
  quantity: type('number.integer >= 1').describe('Quantity to bill for.'),
  price_id: PriceIdSchema.describe('Paddle ID of an an existing catalog price to bill for.'),
})

export type SubscriptionItemCreateWithPriceId = typeof SubscriptionItemCreateWithPriceIdSchema.infer

export const SimulationConfigEntitiesSubscriptionCreationItemsSchema = type({
  'customer_id?': type(CustomerIdSchema)
    .or('null')
    .describe('Paddle ID of a customer. Adds customer details to webhook payloads.'),
  'address_id?': type(AddressIdSchema)
    .or('null')
    .describe(
      'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
    ),
  'business_id?': type(BusinessIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
    ),
  'payment_method_id?': type(PaymentMethodIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
    ),
  'discount_id?': type(DiscountIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
    ),
  'items?': type(type(SubscriptionItemCreateWithPriceIdSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
    ),
  'transaction_id?': type('null').describe(
    'Paddle ID of an existing transaction. Simulates passing a transaction ID to Paddle.js.',
  ),
  '+': 'reject',
}).describe('Configuration resources for subscription creation simulations with items')

export type SimulationConfigEntitiesSubscriptionCreationItems =
  typeof SimulationConfigEntitiesSubscriptionCreationItemsSchema.infer

export const SimulationConfigEntitiesSubscriptionCreationTransactionSchema = type({
  'customer_id?': type(CustomerIdSchema)
    .or('null')
    .describe('Paddle ID of a customer. Adds customer details to webhook payloads.'),
  'address_id?': type(AddressIdSchema)
    .or('null')
    .describe(
      'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
    ),
  'business_id?': type(BusinessIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
    ),
  'payment_method_id?': type(PaymentMethodIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
    ),
  'discount_id?': type(DiscountIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
    ),
  'transaction_id?': TransactionIdSchema.describe(
    'Paddle ID of a transaction. Bases the subscription from this transaction.',
  ),
  'items?': type('null').describe(
    "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
  ),
  '+': 'reject',
}).describe(
  'Configuration resources for subscription creation simulations with existing transaction',
)

export type SimulationConfigEntitiesSubscriptionCreationTransaction =
  typeof SimulationConfigEntitiesSubscriptionCreationTransactionSchema.infer

export const SimulationConfigSubscriptionCreationOptionsCreateSchema = type({
  'customer_simulated_as?':
    SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema.describe(
      "Determines which webhooks are sent based on whether a new or existing customer subscribes, and how their details are entered if they're an existing customer. If omitted, defaults to `new`.",
    ),
  'business_simulated_as?':
    SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema.describe(
      'Determines which webhooks are sent based on whether a new, existing, or no business was provided. If omitted, defaults to `not_provided`.',
    ),
  'discount_simulated_as?':
    SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema.describe(
      "Determines which webhooks are sent based on whether a discount is used and how it's entered. If omitted, defaults to `not_provided`.",
    ),
  '+': 'reject',
}).describe('Options to configure subscription creation simulations.')

export type SimulationConfigSubscriptionCreationOptionsCreate =
  typeof SimulationConfigSubscriptionCreationOptionsCreateSchema.infer

export const SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema = type({
  'entities?': type(
    type(SimulationConfigEntitiesSubscriptionCreationNoPricesSchema).or(
      SimulationConfigEntitiesSubscriptionCreationItemsSchema,
    ),
  )
    .or(SimulationConfigEntitiesSubscriptionCreationTransactionSchema)
    .describe(
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    ),
  'options?': SimulationConfigSubscriptionCreationOptionsCreateSchema.describe(
    'Options that determine which webhooks are sent as part of a simulation.',
  ),
  '+': 'reject',
}).describe('Configuration for subscription creation simulations.')

export type SimulationConfigSubscriptionCreationCreateSubscriptionCreation =
  typeof SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema.infer

export const SimulationConfigSubscriptionCreationCreateSchema = type({
  'subscription_creation?':
    SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema.describe(
      'Configuration for subscription creation simulations.',
    ),
  'subscription_cancellation?': 'null',
  'subscription_pause?': 'null',
  'subscription_renewal?': 'null',
  'subscription_resume?': 'null',
  '+': 'reject',
}).describe('Configuration for subscription creation simulations.')

export type SimulationConfigSubscriptionCreationCreate =
  typeof SimulationConfigSubscriptionCreationCreateSchema.infer

export const SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema = type({
  'subscription_id?': type(SubscriptionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.',
    ),
  '+': 'reject',
}).describe('Adds details of existing Paddle entities to webhook payloads sent in the simulation.')

export type SimulationConfigSubscriptionPauseEntitiesConfigCreate =
  typeof SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema.infer

export const SimulationConfigSubscriptionPauseOptionsConfigCreateSchema = type({
  'effective_from?': SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema.describe(
    'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
  ),
  'has_past_due_transaction?': type('boolean').describe(
    'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
  ),
  '+': 'reject',
}).describe('Options that determine which webhooks are sent as part of a simulation.')

export type SimulationConfigSubscriptionPauseOptionsConfigCreate =
  typeof SimulationConfigSubscriptionPauseOptionsConfigCreateSchema.infer

export const SimulationConfigSubscriptionPauseConfigCreateSchema = type({
  'entities?': SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema.describe(
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  ),
  'options?': SimulationConfigSubscriptionPauseOptionsConfigCreateSchema.describe(
    'Options that determine which webhooks are sent as part of a simulation.',
  ),
  '+': 'reject',
}).describe('Configuration for subscription paused simulations.')

export type SimulationConfigSubscriptionPauseConfigCreate =
  typeof SimulationConfigSubscriptionPauseConfigCreateSchema.infer

export const SimulationConfigSubscriptionPauseCreateSchema = type({
  'subscription_pause?': SimulationConfigSubscriptionPauseConfigCreateSchema,
  'subscription_cancellation?': 'null',
  'subscription_creation?': 'null',
  'subscription_renewal?': 'null',
  'subscription_resume?': 'null',
  '+': 'reject',
}).describe('Configuration for subscription paused simulations.')

export type SimulationConfigSubscriptionPauseCreate =
  typeof SimulationConfigSubscriptionPauseCreateSchema.infer

export const SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema = type({
  'subscription_id?': type(SubscriptionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.',
    ),
  '+': 'reject',
}).describe('Adds details of existing Paddle entities to webhook payloads sent in the simulation.')

export type SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntities =
  typeof SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema.infer

export const SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema = type("'success'")

export type SimulationConfigOptionsPaymentSuccessPaymentOutcome =
  typeof SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema.infer

export const SimulationConfigOptionsPaymentSuccessSchema = type({
  'payment_outcome?': SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema.describe(
    'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
  ),
  'dunning_exhausted_action?': type('null').describe(
    'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
  ),
  '+': 'reject',
}).describe('Options for when the payment outcome is successful.')

export type SimulationConfigOptionsPaymentSuccess =
  typeof SimulationConfigOptionsPaymentSuccessSchema.infer

export const SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema = type("'failed'")

export type SimulationConfigOptionsPaymentFailedPaymentOutcome =
  typeof SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema.infer

export const SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema = type(
  "'subscription_paused' | 'subscription_canceled'",
)

export type SimulationConfigOptionsPaymentFailedDunningExhaustedAction =
  typeof SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema.infer

export const SimulationConfigOptionsPaymentFailedSchema = type({
  'payment_outcome?': SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema.describe(
    'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
  ),
  'dunning_exhausted_action?':
    SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema.describe(
      'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. If omitted, defaults to `subscription_canceled`.',
    ),
  '+': 'reject',
}).describe('Options for when the payment outcome is failed.')

export type SimulationConfigOptionsPaymentFailed =
  typeof SimulationConfigOptionsPaymentFailedSchema.infer

export const SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema = type(
  "'recovered_existing_payment_method'",
)

export type SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcome =
  typeof SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema.infer

export const SimulationConfigOptionsPaymentRecoveredExistingSchema = type({
  'payment_outcome?': SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema.describe(
    'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
  ),
  'dunning_exhausted_action?': type('null').describe(
    'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
  ),
  '+': 'reject',
}).describe('Options for when the payment is recovered from an existing payment method.')

export type SimulationConfigOptionsPaymentRecoveredExisting =
  typeof SimulationConfigOptionsPaymentRecoveredExistingSchema.infer

export const SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema = type(
  "'recovered_updated_payment_method'",
)

export type SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcome =
  typeof SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema.infer

export const SimulationConfigOptionsPaymentRecoveredUpdatedSchema = type({
  'payment_outcome?': SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema.describe(
    'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
  ),
  'dunning_exhausted_action?': type('null').describe(
    'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
  ),
  '+': 'reject',
}).describe('Options for when the payment is recovered from an updated payment method.')

export type SimulationConfigOptionsPaymentRecoveredUpdated =
  typeof SimulationConfigOptionsPaymentRecoveredUpdatedSchema.infer

export const SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema = type({
  'entities?': SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema.describe(
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  ),
  'options?': type(
    type(
      type(SimulationConfigOptionsPaymentSuccessSchema).or(
        SimulationConfigOptionsPaymentFailedSchema,
      ),
    ).or(SimulationConfigOptionsPaymentRecoveredExistingSchema),
  )
    .or(SimulationConfigOptionsPaymentRecoveredUpdatedSchema)
    .describe('Options that determine which webhooks are sent as part of a simulation.'),
  '+': 'reject',
}).describe('Configuration for subscription renewed simulations.')

export type SimulationConfigSubscriptionRenewalCreateSubscriptionRenewal =
  typeof SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema.infer

export const SimulationConfigSubscriptionRenewalCreateSchema = type({
  'subscription_renewal?':
    SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema.describe(
      'Configuration for subscription renewed simulations.',
    ),
  'subscription_cancellation?': 'null',
  'subscription_creation?': 'null',
  'subscription_pause?': 'null',
  'subscription_resume?': 'null',
  '+': 'reject',
}).describe('Configuration for subscription renewed simulations.')

export type SimulationConfigSubscriptionRenewalCreate =
  typeof SimulationConfigSubscriptionRenewalCreateSchema.infer

export const SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema = type({
  'subscription_id?': type(SubscriptionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.',
    ),
  '+': 'reject',
}).describe('Adds details of existing Paddle entities to webhook payloads sent in the simulation.')

export type SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntities =
  typeof SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema.infer

export const SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema = type({
  'entities?': SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema.describe(
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  ),
  'options?': type(
    type(
      type(SimulationConfigOptionsPaymentSuccessSchema).or(
        SimulationConfigOptionsPaymentFailedSchema,
      ),
    ).or(SimulationConfigOptionsPaymentRecoveredExistingSchema),
  )
    .or(SimulationConfigOptionsPaymentRecoveredUpdatedSchema)
    .describe('Options that determine which webhooks are sent as part of a simulation.'),
  '+': 'reject',
}).describe('Configuration for subscription resumed simulations.')

export type SimulationConfigSubscriptionResumeCreateSubscriptionResume =
  typeof SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema.infer

export const SimulationConfigSubscriptionResumeCreateSchema = type({
  'subscription_resume?': SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema.describe(
    'Configuration for subscription resumed simulations.',
  ),
  'subscription_cancellation?': 'null',
  'subscription_creation?': 'null',
  'subscription_pause?': 'null',
  'subscription_renewal?': 'null',
  '+': 'reject',
}).describe('Configuration for subscription resumed simulations.')

export type SimulationConfigSubscriptionResumeCreate =
  typeof SimulationConfigSubscriptionResumeCreateSchema.infer

export const SimulationScenarioCreateConfigSchema = type(
  type(
    type(
      type(SimulationConfigSubscriptionCancellationCreateSchema).or(
        SimulationConfigSubscriptionCreationCreateSchema,
      ),
    ).or(SimulationConfigSubscriptionPauseCreateSchema),
  ).or(SimulationConfigSubscriptionRenewalCreateSchema),
)
  .or(SimulationConfigSubscriptionResumeCreateSchema)
  .describe(
    'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data.',
  )

export type SimulationScenarioCreateConfig = typeof SimulationScenarioCreateConfigSchema.infer

export const SimulationScenarioEventsCreateSchema = type({
  notification_setting_id: NotificationSettingIdSchema.describe(
    'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
  ),
  name: type('string').describe('Name of this simulation.'),
  type: SimulationScenarioEventsTypeSchema.describe(
    'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
  ),
  'config?': SimulationScenarioCreateConfigSchema.describe(
    'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data. If omitted, Paddle simulates the default scenario flow and populates payloads with demo examples.',
  ),
  '+': 'reject',
}).describe('Represents a simulation entity for a scenario when creating.')

export type SimulationScenarioEventsCreate = typeof SimulationScenarioEventsCreateSchema.infer

export const SimulationCreateSchema = type(SimulationStandardEventsCreateSchema)
  .or(SimulationScenarioEventsCreateSchema)
  .describe('Represents a simulation entity when creating.')

export type SimulationCreate = typeof SimulationCreateSchema.infer

export const SimulationStandardEventsUpdateSchema = type({
  'notification_setting_id?': NotificationSettingIdSchema.describe(
    'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
  ),
  'name?': type('string').describe('Name of this simulation.'),
  'status?': StatusSchema,
  'type?': EventTypeNameSchema.describe(
    'Single event sent for this simulation, in the format `entity.event_type`.',
  ),
  'payload?': type(SimulationPayloadSchema)
    .or('null')
    .describe(
      'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. Set to `null` to clear and populate with a demo example.',
    ),
  '+': 'reject',
}).describe('Represents a simulation entity for a single event when updating.')

export type SimulationStandardEventsUpdate = typeof SimulationStandardEventsUpdateSchema.infer

export const SimulationScenarioEventsUpdateSchema = type({
  'notification_setting_id?': NotificationSettingIdSchema.describe(
    'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
  ),
  'name?': type('string').describe('Name of this simulation.'),
  'status?': StatusSchema,
  'type?': SimulationScenarioEventsTypeSchema.describe(
    'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
  ),
  'config?': SimulationScenarioCreateConfigSchema.describe(
    'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data. If omitted, Paddle simulates the default scenario flow and populates payloads with demo examples.',
  ),
  '+': 'reject',
}).describe('Represents a simulation entity for a scenario when updating.')

export type SimulationScenarioEventsUpdate = typeof SimulationScenarioEventsUpdateSchema.infer

export const SimulationUpdateSchema = type(SimulationStandardEventsUpdateSchema)
  .or(SimulationScenarioEventsUpdateSchema)
  .describe('Represents a simulation entity when updating.')

export type SimulationUpdate = typeof SimulationUpdateSchema.infer

export const SimulationsRunIncludeEnumSchema = type("'events'")

export type SimulationsRunIncludeEnum = typeof SimulationsRunIncludeEnumSchema.infer

export const SimulationRunIdSchema = type('string')
  .and(/^ntfsimrun_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this simulation run, prefixed with `ntfsimrun_`.')

export type SimulationRunId = typeof SimulationRunIdSchema.infer

export const SimulationRunStatusSchema = type("'pending' | 'completed' | 'canceled'").describe(
  'Status of this simulation run.',
)

export type SimulationRunStatus = typeof SimulationRunStatusSchema.infer

export const SimulationEventIdSchema = type('string')
  .and(/^ntfsimevt_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this simulation event, prefixed with `ntfsimevt_`.')

export type SimulationEventId = typeof SimulationEventIdSchema.infer

export const SimulationEventStatusSchema = type(
  "'pending' | 'success' | 'failed' | 'aborted'",
).describe('Status of this simulation run log.')

export type SimulationEventStatus = typeof SimulationEventStatusSchema.infer

export const SimulationEventRequestSchema = type({
  body: type('string').describe('Request body sent by Paddle.'),
}).describe('Information about the request. Sent by Paddle as part of the simulation.')

export type SimulationEventRequest = typeof SimulationEventRequestSchema.infer

export const SimulationEventResponseSchema = type({
  body: type('string').describe(
    'Response body sent by the responding server. May be empty for success responses.',
  ),
  status_code: type('number').describe('HTTP status code sent by the responding server.'),
}).describe(
  'Information about the response. Sent by the responding server for the notification setting.',
)

export type SimulationEventResponse = typeof SimulationEventResponseSchema.infer

export const SimulationEventSchema = type({
  id: SimulationEventIdSchema,
  status: SimulationEventStatusSchema,
  event_type: EventTypeNameSchema,
  payload: SimulationPayloadSchema.describe(
    'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. If omitted, Paddle populates with a demo example.',
  ),
  request: type(SimulationEventRequestSchema)
    .or('null')
    .describe('Information about the request. Sent by Paddle as part of the simulation.'),
  response: type(SimulationEventResponseSchema)
    .or('null')
    .describe(
      'Information about the response. Sent by the responding server for the notification setting.',
    ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
}).describe('Represents a simulation event.')

export type SimulationEvent = typeof SimulationEventSchema.infer

export const SimulationRunSingleEventIncludesModelSchema = type({
  id: SimulationRunIdSchema,
  status: SimulationRunStatusSchema,
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  type: EventTypeNameSchema.describe(
    'Single event sent for this simulation, in the format `entity.event_type`.',
  ),
  'events?': type(SimulationEventSchema)
    .array()
    .describe(
      'Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the\n`include` parameter is used with the `events` value.',
    ),
}).describe('Single event simulations play a single event.')

export type SimulationRunSingleEventIncludesModel =
  typeof SimulationRunSingleEventIncludesModelSchema.infer

export const SimulationRunScenarioIncludesModelSchema = type({
  id: SimulationRunIdSchema,
  status: SimulationRunStatusSchema,
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  type: SimulationScenarioEventsTypeSchema.describe(
    'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
  ),
  'events?': type(SimulationEventSchema)
    .array()
    .describe(
      'Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the\n`include` parameter is used with the `events` value.',
    ),
}).describe('Scenario simulations play all events sent for a subscription lifecycle event.')

export type SimulationRunScenarioIncludesModel =
  typeof SimulationRunScenarioIncludesModelSchema.infer

export const SimulationRunIncludesSchema = type(SimulationRunSingleEventIncludesModelSchema)
  .or(SimulationRunScenarioIncludesModelSchema)
  .describe('Represents a simulation run entity.')

export type SimulationRunIncludes = typeof SimulationRunIncludesSchema.infer

export const SimulationRunSingleEventModelSchema = type({
  id: SimulationRunIdSchema,
  status: SimulationRunStatusSchema,
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  type: EventTypeNameSchema.describe(
    'Single event sent for this simulation, in the format `entity.event_type`.',
  ),
}).describe('Single event simulations play a single event.')

export type SimulationRunSingleEventModel = typeof SimulationRunSingleEventModelSchema.infer

export const SimulationRunScenarioModelSchema = type({
  id: SimulationRunIdSchema,
  status: SimulationRunStatusSchema,
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  type: SimulationScenarioEventsTypeSchema.describe(
    'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
  ),
}).describe('Scenario simulations play all events sent for a subscription lifecycle event.')

export type SimulationRunScenarioModel = typeof SimulationRunScenarioModelSchema.infer

export const SimulationRunSchema = type(SimulationRunSingleEventModelSchema)
  .or(SimulationRunScenarioModelSchema)
  .describe('Represents a simulation run entity.')

export type SimulationRun = typeof SimulationRunSchema.infer

export const StatementDescriptorSettingsUpdateSchema = type({
  'name?': StatementDescriptorNameSchema,
}).describe('Represents the statement descriptor settings for your account when updating them.')

export type StatementDescriptorSettingsUpdate = typeof StatementDescriptorSettingsUpdateSchema.infer

export const SubscriptionHistoryActionQuerySchema = type
  .enumerated(
    'subscription_activated',
    'subscription_address_updated',
    'subscription_billing_cycle_updated',
    'subscription_billing_date_updated',
    'subscription_billing_details_updated',
    'subscription_business_added',
    'subscription_business_removed',
    'subscription_business_updated',
    'subscription_canceled',
    'subscription_collection_mode_updated',
    'subscription_consent_requirement_granted',
    'subscription_created',
    'subscription_currency_updated',
    'subscription_custom_data_updated',
    'subscription_customer_updated',
    'subscription_discount_added',
    'subscription_discount_expired',
    'subscription_discount_removed',
    'subscription_item_added',
    'subscription_item_quantity_updated',
    'subscription_item_removed',
    'subscription_one_off_charge_applied',
    'subscription_past_due',
    'subscription_paused',
    'subscription_payment_attempted',
    'subscription_payment_method_added',
    'subscription_payment_method_removed',
    'subscription_payment_method_updated',
    'subscription_renewed',
    'subscription_resumed',
    'subscription_scheduled_change_added',
    'subscription_scheduled_change_removed',
    'subscription_scheduled_change_updated',
  )
  .describe('Used to filter subscription history entries by action type.')

export type SubscriptionHistoryActionQuery = typeof SubscriptionHistoryActionQuerySchema.infer

export const SubscriptionHistorySourceQuerySchema = type(
  "'system' | 'api' | 'dashboard' | 'customer_portal' | 'support_bot' | 'retain' | 'checkout' | 'external_provider' | 'paddle_classic' | 'unknown'",
)

export type SubscriptionHistorySourceQuery = typeof SubscriptionHistorySourceQuerySchema.infer

export const SubscriptionHistoryActorTypeQuerySchema = type(
  "'customer' | 'user' | 'api_key' | 'paddle_staff' | 'publisher' | 'system'",
)

export type SubscriptionHistoryActorTypeQuery = typeof SubscriptionHistoryActorTypeQuerySchema.infer

export const SubscriptionHistoryReasonQuerySchema = type(
  "'cardless_trial_ended' | 'import_issue' | 'missing_consent' | 'seller_request' | 'customer_request' | 'chargeback' | 'eu_withdrawal'",
)

export type SubscriptionHistoryReasonQuery = typeof SubscriptionHistoryReasonQuerySchema.infer

export const SubscriptionHistoryIdSchema = type('string')
  .and(/^subhis_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this subscription history entry, prefixed with `subhis_`.')

export type SubscriptionHistoryId = typeof SubscriptionHistoryIdSchema.infer

export const SubscriptionHistoryGroupIdSchema = type('string')
  .and(/^subhisgrp_[a-z\d]{26}$/)
  .describe(
    'Unique Paddle ID for this subscription history group. History entries that occurred at the same time, as part of the same request, share the same group ID. Prefixed with `subhisgrp_`.',
  )

export type SubscriptionHistoryGroupId = typeof SubscriptionHistoryGroupIdSchema.infer

export const ActionSourceSchema = type(
  "'system' | 'api' | 'dashboard' | 'customer_portal' | 'support_bot' | 'retain' | 'checkout' | 'external_provider' | 'paddle_classic' | 'unknown'",
).describe('Where the entry originated from.')

export type ActionSource = typeof ActionSourceSchema.infer

export const ActorTypeSchema = type(
  "'customer' | 'user' | 'api_key' | 'paddle_staff' | 'publisher' | 'system'",
).describe('The type of actor that performed this action.')

export type ActorType = typeof ActorTypeSchema.infer

export const ActorSchema = type({
  type: ActorTypeSchema.describe('The type of actor that performed this action.'),
  id: type('string | null').describe(
    "The ID of the actor in relation to the `type`. `null` where the type of actor doesn't have an ID.",
  ),
}).describe('Details about the actor that performed an action.')

export type Actor = typeof ActorSchema.infer

export const SubscriptionHistoryReasonEnumSchema = type(
  "'cardless_trial_ended' | 'import_issue' | 'missing_consent' | 'seller_request' | 'customer_request' | 'chargeback' | 'eu_withdrawal'",
).describe('Why the entry was created. Only applicable to certain actions.')

export type SubscriptionHistoryReasonEnum = typeof SubscriptionHistoryReasonEnumSchema.infer

export const SubscriptionHistoryReasonSchema = type(SubscriptionHistoryReasonEnumSchema)
  .or('null')
  .describe('Why the entry was created. Only applicable to certain actions; `null` otherwise.')

export type SubscriptionHistoryReason = typeof SubscriptionHistoryReasonSchema.infer

export const StatusSubscriptionSchema = type(
  "'active' | 'canceled' | 'past_due' | 'paused' | 'trialing'",
).describe(
  'Status of this subscription. Set automatically by Paddle. Use the pause subscription or cancel subscription operations to change.',
)

export type StatusSubscription = typeof StatusSubscriptionSchema.infer

export const SubscriptionHistoryDetailSubscriptionActivatedSchema = type({
  action: type("'subscription_activated'").describe('What happened on the subscription.'),
  status: StatusSubscriptionSchema.describe('Status of the subscription after activation.'),
  first_billed_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when the subscription was first billed. `null` when the subscription has never been billed — for example, an imported subscription recovering from `past_due`.',
    ),
  next_billed_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when the subscription was next scheduled to be billed at the time of activation. `null` when the subscription has no next billing date — for example, a recovered `past_due` subscription that is scheduled to cancel or pause.',
    ),
  current_billing_period: TimePeriodSchema.describe(
    'Billing period of the subscription at the time of activation.',
  ),
  transaction_id: TransactionIdSchema.describe(
    'Paddle ID of the transaction that activated the subscription, prefixed with `txn_`.',
  ),
}).describe('Details specific to `subscription_activated` actions.')

export type SubscriptionHistoryDetailSubscriptionActivated =
  typeof SubscriptionHistoryDetailSubscriptionActivatedSchema.infer

export const SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema = type({
  action: type("'subscription_address_updated'").describe('What happened on the subscription.'),
  address: AddressSchema.describe(
    'Updated address against the subscription. This is what the address was changed to.',
  ),
}).describe('Details specific to `subscription_address_updated` actions.')

export type SubscriptionHistoryDetailSubscriptionAddressUpdated =
  typeof SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema.infer

export const SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema = type({
  action: type("'subscription_billing_cycle_updated'").describe(
    'What happened on the subscription.',
  ),
  billing_cycle: DurationSchema.describe(
    'Updated billing cycle of the subscription. This is what the billing cycle was changed to.',
  ),
  current_billing_period: TimePeriodSchema.describe(
    'Billing period of the subscription after the billing cycle was updated.',
  ),
  next_billed_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when the subscription was next scheduled to be billed after the billing cycle was updated. `null` if the subscription has no next billing date (for example, paused without a scheduled resume).',
    ),
}).describe('Details specific to `subscription_billing_cycle_updated` actions.')

export type SubscriptionHistoryDetailSubscriptionBillingCycleUpdated =
  typeof SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema.infer

export const SubscriptionUpdateProrationBillingModeSchema = type(
  "'prorated_immediately' | 'prorated_next_billing_period' | 'full_immediately' | 'full_next_billing_period' | 'do_not_bill'",
).describe(
  'How Paddle should handle proration calculation for changes made to a subscription or its items. Required when making\nchanges that impact billing.\n\nFor automatically-collected subscriptions, responses may take longer than usual if a proration billing mode that\ncollects for payment immediately is used.',
)

export type SubscriptionUpdateProrationBillingMode =
  typeof SubscriptionUpdateProrationBillingModeSchema.infer

export const SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema = type({
  action: type("'subscription_billing_date_updated'").describe(
    'What happened on the subscription.',
  ),
  next_billed_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of the updated billing date. `null` when the subscription has no upcoming billing date, for example when a scheduled pause or cancellation means it will not be billed again.',
    ),
  current_billing_period: TimePeriodSchema.describe(
    'Billing period of the subscription after the billing date was updated.',
  ),
  transaction_id: type(TransactionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the transaction created as a result of the billing date change, prefixed with `txn_`. `null` if no transaction was created.',
    ),
  proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.describe(
    'How proration was calculated for this billing date change.',
  ),
}).describe('Details specific to `subscription_billing_date_updated` actions.')

export type SubscriptionHistoryDetailSubscriptionBillingDateUpdated =
  typeof SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema.infer

export const SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema = type({
  action: type("'subscription_billing_details_updated'").describe(
    'What happened on the subscription.',
  ),
  billing_details: BillingDetailsSchema.describe(
    'Updated billing details on the subscription. This is what the billing details were changed to.',
  ),
}).describe('Details specific to `subscription_billing_details_updated` actions.')

export type SubscriptionHistoryDetailSubscriptionBillingDetailsUpdated =
  typeof SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema.infer

export const SubscriptionHistoryDetailSubscriptionBusinessAddedSchema = type({
  action: type("'subscription_business_added'").describe('What happened on the subscription.'),
  business: BusinessSchema.describe('New business on the subscription.'),
}).describe('Details specific to `subscription_business_added` actions.')

export type SubscriptionHistoryDetailSubscriptionBusinessAdded =
  typeof SubscriptionHistoryDetailSubscriptionBusinessAddedSchema.infer

export const SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema = type({
  action: type("'subscription_business_removed'").describe('What happened on the subscription.'),
  business: BusinessSchema.describe('Business that was removed from the subscription.'),
}).describe('Details specific to `subscription_business_removed` actions.')

export type SubscriptionHistoryDetailSubscriptionBusinessRemoved =
  typeof SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema.infer

export const SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema = type({
  action: type("'subscription_business_updated'").describe('What happened on the subscription.'),
  business: BusinessSchema.describe(
    'Updated business on the subscription. This is what the business was changed to.',
  ),
}).describe('Details specific to `subscription_business_updated` actions.')

export type SubscriptionHistoryDetailSubscriptionBusinessUpdated =
  typeof SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema.infer

export const SubscriptionHistoryCanceledEffectiveFromSchema = type(
  "'immediately' | 'next_billing_period'",
).describe('When the subscription cancellation took effect.')

export type SubscriptionHistoryCanceledEffectiveFrom =
  typeof SubscriptionHistoryCanceledEffectiveFromSchema.infer

export const SubscriptionHistoryDetailSubscriptionCanceledSchema = type({
  action: type("'subscription_canceled'").describe('What happened on the subscription.'),
  effective_from: type(SubscriptionHistoryCanceledEffectiveFromSchema)
    .or('null')
    .describe('Whether the subscription was canceled immediately, or scheduled to cancel.'),
}).describe('Details specific to `subscription_canceled` actions.')

export type SubscriptionHistoryDetailSubscriptionCanceled =
  typeof SubscriptionHistoryDetailSubscriptionCanceledSchema.infer

export const SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema = type({
  action: type("'subscription_collection_mode_updated'").describe(
    'What happened on the subscription.',
  ),
  collection_mode: CollectionModeSchema.describe(
    'How payment is collected for this subscription. This is what the collection mode was changed to.',
  ),
}).describe('Details specific to `subscription_collection_mode_updated` actions.')

export type SubscriptionHistoryDetailSubscriptionCollectionModeUpdated =
  typeof SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema.infer

export const SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema = type({
  action: type("'subscription_consent_requirement_granted'").describe(
    'What happened on the subscription.',
  ),
  consent_requirement: SubscriptionConsentRequirementSchema.describe(
    'Details about the consent requirement that was granted.',
  ),
}).describe('Details specific to `subscription_consent_requirement_granted` actions.')

export type SubscriptionHistoryDetailSubscriptionConsentRequirementGranted =
  typeof SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema.infer

export const SubscriptionHistoryDetailItemSchema = type({
  price: PriceSchema.describe('Price on the subscription.'),
  quantity: type('number.integer').describe(
    'Quantity of the item on the subscription at the time of the history entry.',
  ),
}).describe('Represents a change to an item on the subscription at the time of a history entry.')

export type SubscriptionHistoryDetailItem = typeof SubscriptionHistoryDetailItemSchema.infer

export const SubscriptionHistoryDiscountTypeSchema =
  type("'recurring' | 'one-off'").describe('The type of discount.')

export type SubscriptionHistoryDiscountType = typeof SubscriptionHistoryDiscountTypeSchema.infer

export const SubscriptionHistoryDiscountSchema = type({
  discount: DiscountSchema.describe('Discount on the subscription.'),
  type: SubscriptionHistoryDiscountTypeSchema.describe('The type of discount.'),
  starts_at: TimestampSchema.describe(
    'RFC 3339 datetime string of when the discount is effective from on the subscription.',
  ),
  ends_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when the discount stops being effective on the subscription. `null` if the discount does not have an end date.',
    ),
}).describe('Details of a discount on a subscription at the time of a history entry.')

export type SubscriptionHistoryDiscount = typeof SubscriptionHistoryDiscountSchema.infer

export const SubscriptionHistoryDetailSubscriptionCreatedSchema = type({
  action: type("'subscription_created'").describe('What happened on the subscription.'),
  status: type(StatusSubscriptionSchema)
    .or('null')
    .describe(
      "Status of the subscription when it was created. `null` if created before history recording began and this couldn't be determined.",
    ),
  collection_mode: type(CollectionModeSchema)
    .or('null')
    .describe('The collection mode of the subscription when it was created.'),
  billing_details: type(BillingDetailsSchema)
    .or('null')
    .describe(
      'Details for invoicing. Only returned for manually-collected subscriptions (`collection_mode: manual`).',
    ),
  customer: type(CustomerSchema)
    .or('null')
    .describe('Customer for the subscription when it was created.'),
  address: type(AddressSchema)
    .or('null')
    .describe('Address for the subscription when it was created.'),
  business: type(BusinessSchema)
    .or('null')
    .describe('Business for the subscription when it was created.'),
  currency_code: type(CurrencyCodeSchema)
    .or('null')
    .describe(
      'Supported three-letter ISO 4217 currency code of the subscription when it was created.',
    ),
  current_billing_period: type(TimePeriodSchema)
    .or('null')
    .describe('Current billing period of the subscription when it was created.'),
  billing_cycle: type(DurationSchema)
    .or('null')
    .describe('Billing cycle of the subscription when it was created.'),
  items: type(type(SubscriptionHistoryDetailItemSchema).array())
    .or('null')
    .describe('Items on the subscription when it was created.'),
  custom_data: type(CustomDataSchema)
    .or('null')
    .describe('Custom data of the subscription when it was created.'),
  discount: type(SubscriptionHistoryDiscountSchema)
    .or('null')
    .describe('Discount attached to the subscription when it was created.'),
  has_payment_method: type('boolean | null').describe(
    "Whether the subscription had a payment method when it was created. `null` if this couldn't be determined.",
  ),
}).describe('Details specific to `subscription_created` actions.')

export type SubscriptionHistoryDetailSubscriptionCreated =
  typeof SubscriptionHistoryDetailSubscriptionCreatedSchema.infer

export const SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema = type({
  action: type("'subscription_currency_updated'").describe('What happened on the subscription.'),
  currency_code: CurrencyCodeSchema.describe(
    'Updated three-letter ISO 4217 currency code for the currency on this subscription. This is what the currency was changed to.',
  ),
}).describe('Details specific to `subscription_currency_updated` actions.')

export type SubscriptionHistoryDetailSubscriptionCurrencyUpdated =
  typeof SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema.infer

export const SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema = type({
  action: type("'subscription_custom_data_updated'").describe('What happened on the subscription.'),
  custom_data: type(CustomDataSchema)
    .or('null')
    .describe(
      'Updated custom data on the subscription. `null` if custom data was removed. This is what the custom data was changed to.',
    ),
}).describe('Details specific to `subscription_custom_data_updated` actions.')

export type SubscriptionHistoryDetailSubscriptionCustomDataUpdated =
  typeof SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema.infer

export const SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema = type({
  action: type("'subscription_customer_updated'").describe('What happened on the subscription.'),
  customer: CustomerSchema.describe(
    'Updated customer on the subscription. This is what the customer was changed to.',
  ),
}).describe('Details specific to `subscription_customer_updated` actions.')

export type SubscriptionHistoryDetailSubscriptionCustomerUpdated =
  typeof SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema.infer

export const SubscriptionHistoryDetailSubscriptionDiscountAddedSchema = type({
  action: type("'subscription_discount_added'").describe('What happened on the subscription.'),
  discount: SubscriptionHistoryDiscountSchema.describe('Discount added to the subscription.'),
}).describe('Details specific to `subscription_discount_added` actions.')

export type SubscriptionHistoryDetailSubscriptionDiscountAdded =
  typeof SubscriptionHistoryDetailSubscriptionDiscountAddedSchema.infer

export const SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema = type({
  action: type("'subscription_discount_expired'").describe('What happened on the subscription.'),
  discount: SubscriptionHistoryDiscountSchema.describe(
    'Discount that expired on the subscription. `ends_at` reflects when the discount stopped being effective on the subscription. This is the discount that was removed.',
  ),
}).describe(
  'Details specific to `subscription_discount_expired` actions. Recorded when a discount is no longer eligible — for example, when the maximum number of billing periods for the discount has been reached.',
)

export type SubscriptionHistoryDetailSubscriptionDiscountExpired =
  typeof SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema.infer

export const SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema = type({
  action: type("'subscription_discount_removed'").describe('What happened on the subscription.'),
  discount: SubscriptionHistoryDiscountSchema.describe('Discount removed from the subscription.'),
}).describe('Details specific to `subscription_discount_removed` actions.')

export type SubscriptionHistoryDetailSubscriptionDiscountRemoved =
  typeof SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema.infer

export const SubscriptionHistoryItemUpdateSummarySchema = type({
  quantity_delta: type('number.integer').describe(
    'Signed change in quantity. Positive when the quantity increased (or an item was added), negative when the quantity decreased (or an item was removed).',
  ),
}).describe(
  'Summary of a quantitative change to an item on a subscription, including the direction and magnitude of the change.',
)

export type SubscriptionHistoryItemUpdateSummary =
  typeof SubscriptionHistoryItemUpdateSummarySchema.infer

export const SubscriptionOnPaymentFailureSchema = type(
  "'prevent_change' | 'apply_change'",
).describe(
  'How Paddle should handle changes made to a subscription or its items if the payment fails during update. If omitted, defaults to `prevent_change`.',
)

export type SubscriptionOnPaymentFailure = typeof SubscriptionOnPaymentFailureSchema.infer

export const SubscriptionHistoryDetailSubscriptionItemAddedSchema = type({
  action: type("'subscription_item_added'").describe('What happened on the subscription.'),
  price: PriceSchema.describe('Price of the item that was added to the subscription.'),
  quantity: type('number.integer').describe(
    'Quantity of the item on the subscription after being added.',
  ),
  update_summary: SubscriptionHistoryItemUpdateSummarySchema.describe(
    'Summary of the quantity change. For a new item, `quantity_delta` matches the resulting `quantity` since the previous quantity was zero.',
  ),
  proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.describe(
    'How Paddle calculated proration for the item added.',
  ),
  on_payment_failure: SubscriptionOnPaymentFailureSchema.describe(
    'How Paddle handled payment failure for the operation.',
  ),
  transaction_id: type(TransactionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the transaction created as a result of the item being added, prefixed with `txn_`. `null` if no transaction was created.',
    ),
}).describe('Details specific to `subscription_item_added` actions.')

export type SubscriptionHistoryDetailSubscriptionItemAdded =
  typeof SubscriptionHistoryDetailSubscriptionItemAddedSchema.infer

export const SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema = type({
  action: type("'subscription_item_quantity_updated'").describe(
    'What happened on the subscription.',
  ),
  price: PriceSchema.describe('Price of the item where the quantity was updated.'),
  quantity: type('number.integer').describe(
    'Total quantity of the item on the subscription after the change.',
  ),
  update_summary: SubscriptionHistoryItemUpdateSummarySchema.describe(
    'Summary of the quantity change. `quantity_delta` is positive when the quantity increased, negative when it decreased.',
  ),
  proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.describe(
    'How Paddle calculated proration for the quantity change.',
  ),
  on_payment_failure: SubscriptionOnPaymentFailureSchema.describe(
    'How Paddle handled payment failure for the operation.',
  ),
  transaction_id: type(TransactionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the transaction created as a result of the quantity change, prefixed with `txn_`. `null` if no transaction was created.',
    ),
}).describe('Details specific to `subscription_item_quantity_updated` actions.')

export type SubscriptionHistoryDetailSubscriptionItemQuantityUpdated =
  typeof SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema.infer

export const SubscriptionHistoryDetailSubscriptionItemRemovedSchema = type({
  action: type("'subscription_item_removed'").describe('What happened on the subscription.'),
  price: PriceSchema.describe('Price of the item that was removed from the subscription.'),
  quantity: type('number.integer').describe(
    'Quantity of the item on the subscription after the removal. Always `0` since the item no longer exists on the subscription.',
  ),
  update_summary: SubscriptionHistoryItemUpdateSummarySchema.describe(
    'Summary of the quantity change. `quantity_delta` is negative, reflecting the amount removed.',
  ),
  proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.describe(
    'How Paddle calculated proration for the item removal.',
  ),
  on_payment_failure: SubscriptionOnPaymentFailureSchema.describe(
    'How Paddle handled payment failure for the operation.',
  ),
  transaction_id: type(TransactionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the transaction created as a result of the item being removed, prefixed with `txn_`. `null` if no transaction was created.',
    ),
}).describe('Details specific to `subscription_item_removed` actions.')

export type SubscriptionHistoryDetailSubscriptionItemRemoved =
  typeof SubscriptionHistoryDetailSubscriptionItemRemovedSchema.infer

export const SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema = type(
  "'immediately' | 'next_billing_period'",
).describe('When the customer was or will be billed for the one-off charge.')

export type SubscriptionHistoryOneOffChargeAppliedEffectiveFrom =
  typeof SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema.infer

export const SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema = type({
  action: type("'subscription_one_off_charge_applied'").describe(
    'What happened on the subscription.',
  ),
  effective_from: SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema.describe(
    'When the customer was billed for the one-off charge.',
  ),
  items: type(SubscriptionHistoryDetailItemSchema)
    .array()
    .describe('Items that were charged as part of the one-off charge.'),
  on_payment_failure: SubscriptionOnPaymentFailureSchema.describe(
    'How Paddle handled payment failure for the one-off charge.',
  ),
  transaction_id: type(TransactionIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the transaction created for the one-off charge, prefixed with `txn_`. `null` if no transaction was created.',
    ),
}).describe('Details specific to `subscription_one_off_charge_applied` actions.')

export type SubscriptionHistoryDetailSubscriptionOneOffChargeApplied =
  typeof SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema.infer

export const SubscriptionHistoryDetailSubscriptionPastDueSchema = type({
  action: type("'subscription_past_due'").describe('What happened on the subscription.'),
  status: StatusSubscriptionSchema.describe(
    'The status of the subscription after becoming past due.',
  ),
  transaction_id: TransactionIdSchema.describe(
    'Paddle ID of the failed transaction, prefixed with `txn_`.',
  ),
}).describe('Details specific to `subscription_past_due` actions.')

export type SubscriptionHistoryDetailSubscriptionPastDue =
  typeof SubscriptionHistoryDetailSubscriptionPastDueSchema.infer

export const SubscriptionHistoryPausedEffectiveFromSchema = type(
  "'immediately' | 'next_billing_period'",
).describe('When the subscription pause took effect.')

export type SubscriptionHistoryPausedEffectiveFrom =
  typeof SubscriptionHistoryPausedEffectiveFromSchema.infer

export const SubscriptionHistoryDetailSubscriptionPausedSchema = type({
  action: type("'subscription_paused'").describe('What happened on the subscription.'),
  effective_from: SubscriptionHistoryPausedEffectiveFromSchema.describe(
    'Whether the subscription was paused immediately, or scheduled to pause.',
  ),
  status: StatusSubscriptionSchema.describe('The status of the subscription after pausing.'),
}).describe('Details specific to `subscription_paused` actions.')

export type SubscriptionHistoryDetailSubscriptionPaused =
  typeof SubscriptionHistoryDetailSubscriptionPausedSchema.infer

export const SubscriptionHistoryPaymentAttemptedOperationSchema = type(
  "'subscription_update' | 'subscription_one_off_charge' | 'subscription_activate'",
).describe('The operation that triggered the failed payment attempt.')

export type SubscriptionHistoryPaymentAttemptedOperation =
  typeof SubscriptionHistoryPaymentAttemptedOperationSchema.infer

export const SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema = type({
  action: type("'subscription_payment_attempted'").describe('What happened on the subscription.'),
  operation: SubscriptionHistoryPaymentAttemptedOperationSchema.describe(
    'Operation that resulted in the failed payment attempt. Use the related transaction ID to get the full details of the attempted change.',
  ),
  transaction_id: TransactionIdSchema.describe(
    'Paddle ID of the failed transaction, prefixed with `txn_`.',
  ),
}).describe(
  'Details specific to `subscription_payment_attempted` actions. Recorded when a payment attempt fails for an operation that attempts a payment, like a subscription update or one-time charge. Successful payment outcomes are captured by the relevant action, like `subscription_item_added`, `subscription_one_off_charge_applied`, or `subscription_activated`.',
)

export type SubscriptionHistoryDetailSubscriptionPaymentAttempted =
  typeof SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema.infer

export const SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema = type({
  action: type("'subscription_payment_method_added'").describe(
    'What happened on the subscription.',
  ),
}).describe('Details specific to `subscription_payment_method_added` actions.')

export type SubscriptionHistoryDetailSubscriptionPaymentMethodAdded =
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema.infer

export const SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema = type({
  action: type("'subscription_payment_method_removed'").describe(
    'What happened on the subscription.',
  ),
}).describe('Details specific to `subscription_payment_method_removed` actions.')

export type SubscriptionHistoryDetailSubscriptionPaymentMethodRemoved =
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema.infer

export const SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema = type({
  action: type("'subscription_payment_method_updated'").describe(
    'What happened on the subscription.',
  ),
}).describe('Details specific to `subscription_payment_method_updated` actions.')

export type SubscriptionHistoryDetailSubscriptionPaymentMethodUpdated =
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema.infer

export const SubscriptionHistoryDetailSubscriptionRenewedSchema = type({
  action: type("'subscription_renewed'").describe('What happened on the subscription.'),
  next_billed_at: TimestampSchema.describe(
    'RFC 3339 datetime string of when the subscription was next scheduled to be billed after this renewal.',
  ),
  current_billing_period: TimePeriodSchema.describe(
    'Billing period of the subscription after renewal.',
  ),
  transaction_id: TransactionIdSchema.describe(
    'Paddle ID of the transaction created for this renewal, prefixed with `txn_`.',
  ),
}).describe('Details specific to `subscription_renewed` actions.')

export type SubscriptionHistoryDetailSubscriptionRenewed =
  typeof SubscriptionHistoryDetailSubscriptionRenewedSchema.infer

export const SubscriptionOnResumeSchema = type(
  "'continue_existing_billing_period' | 'start_new_billing_period'",
).describe(
  'How Paddle should set the billing period for the subscription when resuming. If omitted, defaults to `start_new_billing_period`.',
)

export type SubscriptionOnResume = typeof SubscriptionOnResumeSchema.infer

export const SubscriptionHistoryDetailSubscriptionResumedSchema = type({
  action: type("'subscription_resumed'").describe('What happened on the subscription.'),
  status: StatusSubscriptionSchema.describe('The status of the subscription after resuming.'),
  on_resume: SubscriptionOnResumeSchema.describe(
    'How the subscription was resumed. Indicates whether a new billing period was started or the existing one continued.',
  ),
}).describe('Details specific to `subscription_resumed` actions.')

export type SubscriptionHistoryDetailSubscriptionResumed =
  typeof SubscriptionHistoryDetailSubscriptionResumedSchema.infer

export const SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema = type({
  action: type("'subscription_scheduled_change_added'").describe(
    'What happened on the subscription.',
  ),
  scheduled_change: SubscriptionScheduledChangeSchema.describe(
    'Details of the scheduled change that was added to the subscription.',
  ),
}).describe('Details specific to `subscription_scheduled_change_added` actions.')

export type SubscriptionHistoryDetailSubscriptionScheduledChangeAdded =
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema.infer

export const SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema = type({
  action: type("'subscription_scheduled_change_removed'").describe(
    'What happened on the subscription.',
  ),
  scheduled_change: SubscriptionScheduledChangeSchema.describe(
    'Details of the scheduled change that was removed from the subscription.',
  ),
}).describe('Details specific to `subscription_scheduled_change_removed` actions.')

export type SubscriptionHistoryDetailSubscriptionScheduledChangeRemoved =
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema.infer

export const SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema = type({
  action: type("'subscription_scheduled_change_updated'").describe(
    'What happened on the subscription.',
  ),
  scheduled_change: SubscriptionScheduledChangeSchema.describe(
    'Details of the updated scheduled change on the subscription. This is what the scheduled change was changed to.',
  ),
}).describe('Details specific to `subscription_scheduled_change_updated` actions.')

export type SubscriptionHistoryDetailSubscriptionScheduledChangeUpdated =
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema.infer

export const SubscriptionHistoryDetailSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  SubscriptionHistoryDetailSubscriptionActivatedSchema,
                                                                ).and({
                                                                  action:
                                                                    "'subscription_activated'",
                                                                }),
                                                              ).or(
                                                                type(
                                                                  SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema,
                                                                ).and({
                                                                  action:
                                                                    "'subscription_address_updated'",
                                                                }),
                                                              ),
                                                            ).or(
                                                              type(
                                                                SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema,
                                                              ).and({
                                                                action:
                                                                  "'subscription_billing_cycle_updated'",
                                                              }),
                                                            ),
                                                          ).or(
                                                            type(
                                                              SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema,
                                                            ).and({
                                                              action:
                                                                "'subscription_billing_date_updated'",
                                                            }),
                                                          ),
                                                        ).or(
                                                          type(
                                                            SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema,
                                                          ).and({
                                                            action:
                                                              "'subscription_billing_details_updated'",
                                                          }),
                                                        ),
                                                      ).or(
                                                        type(
                                                          SubscriptionHistoryDetailSubscriptionBusinessAddedSchema,
                                                        ).and({
                                                          action: "'subscription_business_added'",
                                                        }),
                                                      ),
                                                    ).or(
                                                      type(
                                                        SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema,
                                                      ).and({
                                                        action: "'subscription_business_removed'",
                                                      }),
                                                    ),
                                                  ).or(
                                                    type(
                                                      SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema,
                                                    ).and({
                                                      action: "'subscription_business_updated'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type(
                                                    SubscriptionHistoryDetailSubscriptionCanceledSchema,
                                                  ).and({ action: "'subscription_canceled'" }),
                                                ),
                                              ).or(
                                                type(
                                                  SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema,
                                                ).and({
                                                  action: "'subscription_collection_mode_updated'",
                                                }),
                                              ),
                                            ).or(
                                              type(
                                                SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema,
                                              ).and({
                                                action:
                                                  "'subscription_consent_requirement_granted'",
                                              }),
                                            ),
                                          ).or(
                                            type(
                                              SubscriptionHistoryDetailSubscriptionCreatedSchema,
                                            ).and({ action: "'subscription_created'" }),
                                          ),
                                        ).or(
                                          type(
                                            SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema,
                                          ).and({ action: "'subscription_currency_updated'" }),
                                        ),
                                      ).or(
                                        type(
                                          SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema,
                                        ).and({ action: "'subscription_custom_data_updated'" }),
                                      ),
                                    ).or(
                                      type(
                                        SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema,
                                      ).and({ action: "'subscription_customer_updated'" }),
                                    ),
                                  ).or(
                                    type(
                                      SubscriptionHistoryDetailSubscriptionDiscountAddedSchema,
                                    ).and({ action: "'subscription_discount_added'" }),
                                  ),
                                ).or(
                                  type(
                                    SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema,
                                  ).and({ action: "'subscription_discount_expired'" }),
                                ),
                              ).or(
                                type(
                                  SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema,
                                ).and({ action: "'subscription_discount_removed'" }),
                              ),
                            ).or(
                              type(SubscriptionHistoryDetailSubscriptionItemAddedSchema).and({
                                action: "'subscription_item_added'",
                              }),
                            ),
                          ).or(
                            type(
                              SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema,
                            ).and({ action: "'subscription_item_quantity_updated'" }),
                          ),
                        ).or(
                          type(SubscriptionHistoryDetailSubscriptionItemRemovedSchema).and({
                            action: "'subscription_item_removed'",
                          }),
                        ),
                      ).or(
                        type(SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema).and({
                          action: "'subscription_one_off_charge_applied'",
                        }),
                      ),
                    ).or(
                      type(SubscriptionHistoryDetailSubscriptionPastDueSchema).and({
                        action: "'subscription_past_due'",
                      }),
                    ),
                  ).or(
                    type(SubscriptionHistoryDetailSubscriptionPausedSchema).and({
                      action: "'subscription_paused'",
                    }),
                  ),
                ).or(
                  type(SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema).and({
                    action: "'subscription_payment_attempted'",
                  }),
                ),
              ).or(
                type(SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema).and({
                  action: "'subscription_payment_method_added'",
                }),
              ),
            ).or(
              type(SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema).and({
                action: "'subscription_payment_method_removed'",
              }),
            ),
          ).or(
            type(SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema).and({
              action: "'subscription_payment_method_updated'",
            }),
          ),
        ).or(
          type(SubscriptionHistoryDetailSubscriptionRenewedSchema).and({
            action: "'subscription_renewed'",
          }),
        ),
      ).or(
        type(SubscriptionHistoryDetailSubscriptionResumedSchema).and({
          action: "'subscription_resumed'",
        }),
      ),
    ).or(
      type(SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema).and({
        action: "'subscription_scheduled_change_added'",
      }),
    ),
  ).or(
    type(SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema).and({
      action: "'subscription_scheduled_change_removed'",
    }),
  ),
).or(
  type(SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema).and({
    action: "'subscription_scheduled_change_updated'",
  }),
)

export type SubscriptionHistoryDetail = typeof SubscriptionHistoryDetailSchema.infer

export const SubscriptionHistorySchema = type({
  id: SubscriptionHistoryIdSchema.describe(
    'Unique Paddle ID for this subscription history entry, prefixed with `subhis_`.',
  ),
  group_id: SubscriptionHistoryGroupIdSchema.describe(
    'Unique Paddle ID for this subscription history group, prefixed with `subhisgrp_`. History entries that occurred as part of the same request share the same group ID.',
  ),
  subscription_id: SubscriptionIdSchema.describe(
    'Paddle ID of the subscription that this history entry relates to, prefixed with `sub_`.',
  ),
  occurred_at: TimestampSchema.describe('RFC 3339 datetime string of when the entry happened.'),
  source: ActionSourceSchema.describe('Where the entry originated from.'),
  actor: ActorSchema.describe(
    'Details about the actor that performed the action that created this entry.',
  ),
  reason: SubscriptionHistoryReasonSchema.describe(
    'Why the entry was created. Only applicable to certain actions; `null` otherwise.',
  ),
  detail: SubscriptionHistoryDetailSchema.describe(
    'Details specific to the action. The fields returned depend on the value of `action`.',
  ),
}).describe('Represents a subscription history entry.')

export type SubscriptionHistory = typeof SubscriptionHistorySchema.infer

export const SubscriptionIncludesSchema = type({
  id: SubscriptionIdSchema,
  status: StatusSubscriptionSchema,
  customer_id: CustomerIdSchema.describe(
    'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.',
  ),
  address_id: AddressIdSchema.describe(
    'Paddle ID of the address that this subscription is for, prefixed with `add_`.',
  ),
  business_id: type(BusinessIdSchema)
    .or('null')
    .describe('Paddle ID of the business that this subscription is for, prefixed with `biz_`.'),
  currency_code: CurrencyCodeSchema.describe(
    'Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
  ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  started_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
    ),
  first_billed_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
    ),
  next_billed_at: type(TimestampSchema)
    .or('null')
    .describe('RFC 3339 datetime string of when this subscription is next scheduled to be billed.'),
  paused_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
    ),
  canceled_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
    ),
  discount: type(SubscriptionDiscountSchema)
    .or('null')
    .describe('Details of the discount applied to this subscription.'),
  collection_mode: CollectionModeSchema.describe(
    'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
  ),
  billing_details: type(BillingDetailsSchema)
    .or('null')
    .describe('Details for invoicing. Required if `collection_mode` is `manual`.'),
  current_billing_period: type(TimePeriodSchema)
    .or('null')
    .describe(
      'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
    ),
  billing_cycle: DurationSchema.describe(
    'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
  ),
  scheduled_change: type(SubscriptionScheduledChangeSchema)
    .or('null')
    .describe(
      "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
    ),
  management_urls: SubscriptionManagementUrlsSchema,
  items: type(type(ItemSubscriptionSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe('List of items on this subscription. Only recurring items are returned.'),
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  import_meta: type(ImportMetaSubscriptionSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  consent_requirements: type(SubscriptionConsentRequirementSchema)
    .array()
    .describe("List of active consent requirements for the subscription's current billing period."),
  'next_transaction?': type(SubscriptionNextTransactionSchema)
    .or('null')
    .describe(
      "Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. Returned when the `include` parameter is used with the `next_transaction` value. `null` if the subscription is scheduled to cancel or pause.",
    ),
  'recurring_transaction_details?': TransactionPreviewDetailsSchema.describe(
    'Preview of the recurring transaction for this subscription. This is what the customer can expect to be billed when there are no prorated or one-time charges. Returned when the `include` parameter is used with the `recurring_transaction_details` value.',
  ),
}).describe('Represents a subscription entity with included entities.')

export type SubscriptionIncludes = typeof SubscriptionIncludesSchema.infer

export const SubscriptionSchema = type({
  id: SubscriptionIdSchema,
  status: StatusSubscriptionSchema,
  customer_id: CustomerIdSchema.describe(
    'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.',
  ),
  address_id: AddressIdSchema.describe(
    'Paddle ID of the address that this subscription is for, prefixed with `add_`.',
  ),
  business_id: type(BusinessIdSchema)
    .or('null')
    .describe('Paddle ID of the business that this subscription is for, prefixed with `biz_`.'),
  currency_code: CurrencyCodeSchema.describe(
    'Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
  ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  started_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
    ),
  first_billed_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
    ),
  next_billed_at: type(TimestampSchema)
    .or('null')
    .describe('RFC 3339 datetime string of when this subscription is next scheduled to be billed.'),
  paused_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
    ),
  canceled_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
    ),
  discount: type(SubscriptionDiscountSchema)
    .or('null')
    .describe('Details of the discount applied to this subscription.'),
  collection_mode: CollectionModeSchema.describe(
    'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
  ),
  billing_details: type(BillingDetailsSchema)
    .or('null')
    .describe('Details for invoicing. Required if `collection_mode` is `manual`.'),
  current_billing_period: type(TimePeriodSchema)
    .or('null')
    .describe(
      'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
    ),
  billing_cycle: DurationSchema.describe(
    'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
  ),
  scheduled_change: type(SubscriptionScheduledChangeSchema)
    .or('null')
    .describe(
      "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
    ),
  management_urls: SubscriptionManagementUrlsSchema,
  items: type(type(ItemSubscriptionSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe('List of items on this subscription. Only recurring items are returned.'),
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  import_meta: type(ImportMetaSubscriptionSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  consent_requirements: type(SubscriptionConsentRequirementSchema)
    .array()
    .describe("List of active consent requirements for the subscription's current billing period."),
}).describe('Represents a subscription entity.')

export type Subscription = typeof SubscriptionSchema.infer

export const BillingDetailsCreateSchema = type({
  'enable_checkout?': type('boolean').describe(
    'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
  ),
  'purchase_order_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Customer purchase order number. Appears on invoice documents.'),
  'additional_information?': type('string | null').describe(
    'Notes or other information to include on this invoice. Appears on invoice documents.',
  ),
  payment_terms: DurationSchema.describe(
    'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
  ),
}).describe('Details for invoicing. Required if `collection_mode` is `manual`.')

export type BillingDetailsCreate = typeof BillingDetailsCreateSchema.infer

export const CollectionModeQuerySchema = type("'automatic' | 'manual'")

export type CollectionModeQuery = typeof CollectionModeQuerySchema.infer

export const ScheduledChangeActionQuerySchema = type("'cancel' | 'pause' | 'resume' | 'none'")

export type ScheduledChangeActionQuery = typeof ScheduledChangeActionQuerySchema.infer

export const SubscriptionStatusQuerySchema = type(
  "'active' | 'canceled' | 'past_due' | 'paused' | 'trialing'",
)

export type SubscriptionStatusQuery = typeof SubscriptionStatusQuerySchema.infer

export const SubscriptionIncludeEnumSchema = type(
  "'next_transaction' | 'recurring_transaction_details'",
)

export type SubscriptionIncludeEnum = typeof SubscriptionIncludeEnumSchema.infer

export const EffectiveFromSchema = type("'next_billing_period' | 'immediately'").describe(
  'When this subscription change should take effect from. Defaults to `next_billing_period`, which creates a\n`scheduled_change` to apply the subscription change at the end of the billing period.',
)

export type EffectiveFrom = typeof EffectiveFromSchema.infer

export const SubscriptionUpdateDiscountSchema = type({
  id: DiscountIdSchema,
  effective_from: EffectiveFromSchema.describe('When this discount should take effect from.'),
}).describe(
  'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
)

export type SubscriptionUpdateDiscount = typeof SubscriptionUpdateDiscountSchema.infer

export const BillingDetailsUpdateSchema = type({
  'enable_checkout?': type('boolean').describe(
    'Whether the related transaction may be paid using Paddle Checkout.',
  ),
  'purchase_order_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Customer purchase order number. Appears on invoice documents.'),
  'additional_information?': type('string | null').describe(
    'Notes or other information to include on this invoice. Appears on invoice documents.',
  ),
  'payment_terms?': DurationSchema.describe(
    'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
  ),
}).describe('Details for invoicing. Required if `collection_mode` is `manual`.')

export type BillingDetailsUpdate = typeof BillingDetailsUpdateSchema.infer

export const SubscriptionUpdateItemSchema = type({
  price_id: PriceIdSchema.describe(
    'Paddle ID for the price to add to this subscription, prefixed with `pri_`.',
  ),
  'quantity?': type('number >= 1').describe(
    'Quantity of this item to add to the subscription. If updating an existing item and not changing the quantity, you may omit `quantity`.',
  ),
  '+': 'reject',
})

export type SubscriptionUpdateItem = typeof SubscriptionUpdateItemSchema.infer

export const SubscriptionItemCreateWithPriceSchema = type({
  quantity: type('number.integer >= 1').describe('Quantity to bill for.'),
  price: TransactionPriceCreateWithProductIdSchema.describe(
    'Price object for a non-catalog item to bill for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
  ),
})

export type SubscriptionItemCreateWithPrice = typeof SubscriptionItemCreateWithPriceSchema.infer

export const TransactionSubscriptionProductCreateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Name of this product.'),
  'description?': type('string | null').describe('Short description for this product.'),
  tax_category: TaxCategorySchema,
  'image_url?': type(type(ImageUrlSchema).or('null'))
    .or(EmptyStringSchema)
    .describe('Image for this product. Included in the checkout and on some customer documents.'),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  '+': 'reject',
})

export type TransactionSubscriptionProductCreate =
  typeof TransactionSubscriptionProductCreateSchema.infer

export const TransactionPriceCreateWithProductSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Internal description for this price, not shown to customers. Typically notes for your team.',
    ),
  'name?': type('string | null').describe(
    'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
  ),
  'billing_cycle?': type(DurationSchema)
    .or('null')
    .describe(
      'How often this price should be charged. `null` if price is non-recurring (one-time).',
    ),
  'trial_period?': type(PriceTrialDurationCreateSchema)
    .or('null')
    .describe(
      'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    ),
  'tax_mode?': TaxModeSchema,
  unit_price: MoneySchema.describe(
    'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  ),
  'unit_price_overrides?': type(type(UnitPriceOverrideSchema).array())
    .and(type('unknown[] <= 250'))
    .describe(
      'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    ),
  'quantity?': PriceQuantitySchema.describe(
    'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
  ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  product: TransactionSubscriptionProductCreateSchema.describe(
    'Product object for a non-catalog item to charge for.',
  ),
})

export type TransactionPriceCreateWithProduct = typeof TransactionPriceCreateWithProductSchema.infer

export const SubscriptionItemCreateWithPriceAndProductSchema = type({
  quantity: type('number.integer >= 1').describe('Quantity to bill for.'),
  price: TransactionPriceCreateWithProductSchema.describe(
    'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
  ),
})

export type SubscriptionItemCreateWithPriceAndProduct =
  typeof SubscriptionItemCreateWithPriceAndProductSchema.infer

export const SubscriptionUpdateItemsSchema = type(
  type(SubscriptionUpdateItemSchema).or(SubscriptionItemCreateWithPriceSchema),
).or(SubscriptionItemCreateWithPriceAndProductSchema)

export type SubscriptionUpdateItems = typeof SubscriptionUpdateItemsSchema.infer

export const SubscriptionUpdateSchema = type({
  'customer_id?': CustomerIdSchema.describe(
    'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
  ),
  'address_id?': AddressIdSchema.describe(
    'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
  ),
  'business_id?': type(BusinessIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
    ),
  'currency_code?': CurrencyCodeSchema.describe(
    'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
  ),
  'next_billed_at?': TimestampSchema.describe(
    'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
  ),
  'discount?': type(SubscriptionUpdateDiscountSchema)
    .or('null')
    .describe(
      'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
    ),
  'collection_mode?': CollectionModeSchema.describe(
    'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
  ),
  'billing_details?': type(BillingDetailsUpdateSchema)
    .or('null')
    .describe(
      'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
    ),
  'scheduled_change?': type('null').describe(
    "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
  ),
  'items?': type(type(SubscriptionUpdateItemsSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
    ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'proration_billing_mode?': SubscriptionUpdateProrationBillingModeSchema,
  'on_payment_failure?': SubscriptionOnPaymentFailureSchema,
}).describe('Represents a subscription entity when updating subscriptions.')

export type SubscriptionUpdate = typeof SubscriptionUpdateSchema.infer

export const UpdateSummaryResultActionSchema = type("'credit' | 'charge'").describe(
  'Whether the subscription change results in a prorated credit or a charge.',
)

export type UpdateSummaryResultAction = typeof UpdateSummaryResultActionSchema.infer

export const UpdateSummaryResultSchema = type({
  action: UpdateSummaryResultActionSchema.describe(
    'Whether the subscription change results in a prorated credit or a charge.',
  ),
  amount: type('string').describe(
    'Amount representing the result of this update, either a charge or a credit.',
  ),
  currency_code: CurrencyCodeSchema.describe(
    'Three-letter ISO 4217 currency code for the transaction or adjustment.',
  ),
}).describe(
  'Details of the result of credits and charges. Where the total of any credit adjustments is greater than the total charge, the result is a prorated credit; otherwise, the result is a prorated charge.',
)

export type UpdateSummaryResult = typeof UpdateSummaryResultSchema.infer

export const UpdateSummarySchema = type({
  credit: MoneySchema.describe(
    'Details of any credit adjustments created for this update. Paddle creates adjustments against existing transactions when prorating.',
  ),
  charge: MoneySchema.describe(
    'Details of the transaction to be created for this update. Paddle creates a transaction to bill for new charges.',
  ),
  result: UpdateSummaryResultSchema.describe(
    'Details of the result of credits and charges. Where the total of any credit adjustments is greater than the total charge, the result is a prorated credit; otherwise, the result is a prorated charge.',
  ),
}).describe(
  'Impact of this subscription change. Includes whether the change results in a charge or credit, and totals for prorated amounts.',
)

export type UpdateSummary = typeof UpdateSummarySchema.infer

export const SubscriptionPreviewSchema = type({
  status: StatusSubscriptionSchema,
  customer_id: CustomerIdSchema.describe(
    'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.',
  ),
  address_id: AddressIdSchema.describe(
    'Paddle ID of the address that this subscription is for, prefixed with `add_`.',
  ),
  business_id: type(BusinessIdSchema)
    .or('null')
    .describe('Paddle ID of the business that this subscription is for, prefixed with `biz_`.'),
  currency_code: CurrencyCodeSchema.describe(
    'Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
  ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  started_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
    ),
  first_billed_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
    ),
  next_billed_at: type(TimestampSchema)
    .or('null')
    .describe('RFC 3339 datetime string of when this subscription is next scheduled to be billed.'),
  paused_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
    ),
  canceled_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
    ),
  discount: type(SubscriptionDiscountSchema)
    .or('null')
    .describe('Details of the discount applied to this subscription.'),
  collection_mode: CollectionModeSchema.describe(
    'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
  ),
  billing_details: type(BillingDetailsSchema)
    .or('null')
    .describe('Details for invoicing. Required if `collection_mode` is `manual`.'),
  current_billing_period: type(TimePeriodSchema)
    .or('null')
    .describe(
      'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
    ),
  billing_cycle: DurationSchema.describe(
    'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
  ),
  scheduled_change: type(SubscriptionScheduledChangeSchema)
    .or('null')
    .describe(
      "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
    ),
  management_urls: SubscriptionManagementUrlsSchema,
  items: type(type(ItemSubscriptionSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe('List of items on this subscription. Only recurring items are returned.'),
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  immediate_transaction: type(SubscriptionNextTransactionSchema)
    .or('null')
    .describe(
      'Preview of the immediate transaction created as a result of changes to the subscription. Returns a complete object where `proration_billing_mode` is `prorated_immediately` or `full_immediately`; `null` otherwise.',
    ),
  next_transaction: type(SubscriptionNextTransactionSchema)
    .or('null')
    .describe(
      'Preview of the next transaction for this subscription. Includes charges created where `proration_billing_mode` is `prorated_next_billing_period` or `full_next_billing_period`, as well as one-time charges. `null` if the subscription is scheduled to cancel or pause.',
    ),
  recurring_transaction_details: TransactionPreviewDetailsSchema.describe(
    'Preview of the recurring transaction for this subscription. This is what the customer can expect to be billed when there are no prorated or one-time charges.',
  ),
  update_summary: type(UpdateSummarySchema).or('null'),
  import_meta: type(ImportMetaSubscriptionSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  consent_requirements: type(SubscriptionConsentRequirementSchema)
    .array()
    .describe("List of active consent requirements for the subscription's current billing period."),
}).describe('Represents a subscription preview when previewing a subscription.')

export type SubscriptionPreview = typeof SubscriptionPreviewSchema.infer

export const SubscriptionCancelSchema = type({
  'effective_from?': type(EffectiveFromSchema).or('null'),
})

export type SubscriptionCancel = typeof SubscriptionCancelSchema.infer

export const SubscriptionPauseSchema = type({
  'effective_from?': type(EffectiveFromSchema).or('null'),
  'resume_at?': type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when the paused subscription should resume. Omit to pause indefinitely until resumed.',
    ),
  'on_resume?': SubscriptionOnResumeSchema,
})

export type SubscriptionPause = typeof SubscriptionPauseSchema.infer

export const SubscriptionResumeOnDateSchema = type({
  effective_from: TimestampSchema.describe(
    'When this scheduled change should take effect from. RFC 3339 datetime string of when the subscription should resume.\n\nValid where subscriptions are `active` with a scheduled change to pause, or where they have the status of `paused`.',
  ),
  'on_resume?': SubscriptionOnResumeSchema,
})

export type SubscriptionResumeOnDate = typeof SubscriptionResumeOnDateSchema.infer

export const EffectiveFromImmediatelySchema = type("'immediately'")

export type EffectiveFromImmediately = typeof EffectiveFromImmediatelySchema.infer

export const SubscriptionResumeImmediatelySchema = type({
  effective_from: type(EffectiveFromImmediatelySchema)
    .or('null')
    .describe(
      'When this subscription change should take effect from. You can pass `immediately` to resume immediately.\n\nValid where subscriptions have the status of `paused`.\n\nDefaults to `immediately` if omitted.',
    ),
  'on_resume?': SubscriptionOnResumeSchema,
})

export type SubscriptionResumeImmediately = typeof SubscriptionResumeImmediatelySchema.infer

export const EmptyObjectSchema = type({ '+': 'reject' })

export type EmptyObject = typeof EmptyObjectSchema.infer

export const SubscriptionResumeSchema = type(
  type(type(SubscriptionResumeOnDateSchema).or(SubscriptionResumeImmediatelySchema)).or('null'),
).or(EmptyObjectSchema)

export type SubscriptionResume = typeof SubscriptionResumeSchema.infer

export const TransactionAdjustmentsTotalsIncludeBreakdownSchema = type({
  credit: type('string').describe('Total amount of credit adjustments.'),
  refund: type('string').describe('Total amount of refund adjustments.'),
  chargeback: type('string').describe('Total amount of chargeback adjustments.'),
}).describe('Breakdown of the total adjustments by adjustment action.')

export type TransactionAdjustmentsTotalsIncludeBreakdown =
  typeof TransactionAdjustmentsTotalsIncludeBreakdownSchema.infer

export const TransactionAdjustmentsTotalsIncludeSchema = type({
  subtotal: type('string').describe('Total before tax.'),
  tax: type('string').describe('Total tax on the subtotal.'),
  total: type('string').describe('Total after tax.'),
  fee: type('string').describe('Total fee taken by Paddle.'),
  retained_fee: type('string').describe('Total gateway fee retained by Paddle.'),
  earnings: type('string').describe(
    'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.\nAs a result, the earnings from all the adjustments performed could be either negative, positive or zero.',
  ),
  breakdown: TransactionAdjustmentsTotalsIncludeBreakdownSchema.describe(
    'Breakdown of the total adjustments by adjustment action.',
  ),
  currency_code: CurrencyCodeSchema.describe(
    'Three-letter ISO 4217 currency code used for adjustments for this transaction.',
  ),
}).describe(
  'Breakdown of all the adjustments made against a transaction in the transaction currency.',
)

export type TransactionAdjustmentsTotalsInclude =
  typeof TransactionAdjustmentsTotalsIncludeSchema.infer

export const SubscriptionTransactionIncludesSchema = type({
  id: TransactionIdSchema,
  status: TransactionStatusSchema,
  customer_id: type(CustomerIdSchema)
    .or('null')
    .describe('Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.'),
  address_id: type(AddressIdSchema)
    .or('null')
    .describe('Paddle ID of the address that this transaction is for, prefixed with `add_`.'),
  business_id: type(BusinessIdSchema)
    .or('null')
    .describe('Paddle ID of the business that this transaction is for, prefixed with `biz_`.'),
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  currency_code: CurrencyCodeSchema.describe(
    'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
  ),
  origin: PublicTransactionOriginSchema.describe('Describes how this transaction was created.'),
  subscription_id: type(SubscriptionIdSchema)
    .or('null')
    .describe('Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.'),
  invoice_id: type('string | null').describe(
    'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
  ),
  invoice_number: type(DocumentNumberSchema)
    .or('null')
    .describe(
      'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
    ),
  collection_mode: CollectionModeSchema.describe(
    'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
  ),
  discount_id: type(DiscountIdSchema)
    .or('null')
    .describe('Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.'),
  billing_details: type(BillingDetailsSchema)
    .or('null')
    .describe('Details for invoicing. Required if `collection_mode` is `manual`.'),
  billing_period: type(TimePeriodSchema)
    .or('null')
    .describe(
      'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    ),
  items: type(type(TransactionItemSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'List of items on this transaction. For calculated totals, use `details.line_items`.',
    ),
  details: TransactionDetailsSchema,
  payments: type(TransactionPaymentAttemptSchema)
    .array()
    .describe(
      'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
    ),
  checkout: type(TransactionCheckoutSchema).or('null'),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  billed_at: type(TimestampSchema)
    .or('null')
    .describe(
      "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
    ),
  revised_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
    ),
  'customer?': CustomerSchema.describe(
    'Related customer for this transaction. Only returned if the API key has a Customers (Read) permission.',
  ),
  'address?': AddressSchema.describe(
    'Related address for this transaction. Only returned if the API key has an Addresses (Read) permission.',
  ),
  'business?': BusinessSchema.describe(
    'Related business for this transaction. Only returned if a business exists for this transaction and the API key has a Businesses (Read) permission.',
  ),
  'discount?': DiscountSchema.describe(
    'Related discount for this transaction. Only returned if a discount exists for this transaction and the API key has a Discounts (Read) permission.',
  ),
  adjustments: type(AdjustmentSchema)
    .array()
    .describe(
      'Related adjustments for this transaction. Only returned if adjustments exist for this transaction and the API key has an Adjustments (Read) permission.',
    ),
  'adjustments_totals?': TransactionAdjustmentsTotalsIncludeSchema.describe(
    'Object containing totals for all adjustments on this transaction. Only returned if the API key has an Adjustments (Read) permission.',
  ),
  available_payment_methods: type(PaymentMethodTypeSchema)
    .array()
    .describe('List of payment methods available for this transaction.'),
})

export type SubscriptionTransactionIncludes = typeof SubscriptionTransactionIncludesSchema.infer

export const SubscriptionItemCreateWithPriceIdModelSchema = type({
  quantity: type('number.integer >= 1').describe('Quantity to bill for.'),
  price_id: PriceIdSchema.describe('Paddle ID of an an existing catalog price to bill for.'),
}).describe(
  "Add a catalog item to a subscription. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
)

export type SubscriptionItemCreateWithPriceIdModel =
  typeof SubscriptionItemCreateWithPriceIdModelSchema.infer

export const SubscriptionChargeCreateWithPriceInternalPriceModelSchema = type({
  product_id: ProductIdSchema.describe(
    'Paddle ID for the product that this price is for, prefixed with `pro_`.',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'Internal description for this price, not shown to customers. Typically notes for your team.',
    ),
  'name?': type('string | null').describe(
    'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
  ),
  'tax_mode?': TaxModeSchema,
  unit_price: MoneySchema.describe(
    'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  ),
  'unit_price_overrides?': type(UnitPriceOverrideSchema)
    .array()
    .describe(
      'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    ),
  'quantity?': PriceQuantitySchema.describe(
    'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
  ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
})

export type SubscriptionChargeCreateWithPriceInternalPriceModel =
  typeof SubscriptionChargeCreateWithPriceInternalPriceModelSchema.infer

export const SubscriptionChargeCreateWithPriceModelSchema = type({
  quantity: type('number.integer >= 1').describe('Quantity to bill for.'),
  price: SubscriptionChargeCreateWithPriceInternalPriceModelSchema.describe(
    'Price object for a non-catalog item to bill for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
  ),
}).describe(
  "Add a non-catalog price for an existing product in your catalog to a subscription. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
)

export type SubscriptionChargeCreateWithPriceModel =
  typeof SubscriptionChargeCreateWithPriceModelSchema.infer

export const SubscriptionChargeCreateWithPriceAndProductPriceSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'Internal description for this price, not shown to customers. Typically notes for your team.',
    ),
  'name?': type('string | null').describe(
    'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
  ),
  'tax_mode?': TaxModeSchema,
  unit_price: MoneySchema.describe(
    'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  ),
  'unit_price_overrides?': type(UnitPriceOverrideSchema)
    .array()
    .describe(
      'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    ),
  'quantity?': PriceQuantitySchema.describe(
    'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
  ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  product: TransactionSubscriptionProductCreateSchema.describe(
    'Product object for a non-catalog item to charge for.',
  ),
}).describe(
  'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
)

export type SubscriptionChargeCreateWithPriceAndProductPrice =
  typeof SubscriptionChargeCreateWithPriceAndProductPriceSchema.infer

export const SubscriptionChargeCreateWithPriceAndProductModelSchema = type({
  quantity: type('number.integer >= 1').describe('Quantity to bill for.'),
  price: SubscriptionChargeCreateWithPriceAndProductPriceSchema.describe(
    'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
  ),
}).describe(
  "Add a non-catalog price for a non-catalog product in your catalog to a subscription. In this case, the product and price that you're billing for are specific to this transaction.",
)

export type SubscriptionChargeCreateWithPriceAndProductModel =
  typeof SubscriptionChargeCreateWithPriceAndProductModelSchema.infer

export const SubscriptionChargeItemsSchema = type(
  type(SubscriptionItemCreateWithPriceIdModelSchema).or(
    SubscriptionChargeCreateWithPriceModelSchema,
  ),
).or(SubscriptionChargeCreateWithPriceAndProductModelSchema)

export type SubscriptionChargeItems = typeof SubscriptionChargeItemsSchema.infer

export const SubscriptionChargeSchema = type({
  effective_from: EffectiveFromSchema.describe('When one-time charges should be billed.'),
  items: type(type(SubscriptionChargeItemsSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
    ),
  'on_payment_failure?': SubscriptionOnPaymentFailureSchema,
  '+': 'reject',
}).describe('Represents a one-time charge for a subscription.')

export type SubscriptionCharge = typeof SubscriptionChargeSchema.infer

export const TaxSettingsSchema = type({
  default_tax_mode: DefaultTaxModeSchema.describe(
    'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
  ),
}).describe('Represents the tax settings for your account.')

export type TaxSettings = typeof TaxSettingsSchema.infer

export const TaxSettingsUpdateSchema = type({
  'default_tax_mode?': DefaultTaxModeSchema.describe(
    'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
  ),
  '+': 'reject',
}).describe('Represents the tax settings for your account when updating them.')

export type TaxSettingsUpdate = typeof TaxSettingsUpdateSchema.infer

export const TransactionIncludesSchema = type({
  id: TransactionIdSchema,
  status: TransactionStatusSchema,
  customer_id: type(CustomerIdSchema)
    .or('null')
    .describe('Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.'),
  address_id: type(AddressIdSchema)
    .or('null')
    .describe('Paddle ID of the address that this transaction is for, prefixed with `add_`.'),
  business_id: type(BusinessIdSchema)
    .or('null')
    .describe('Paddle ID of the business that this transaction is for, prefixed with `biz_`.'),
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  currency_code: CurrencyCodeSchema.describe(
    'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
  ),
  origin: PublicTransactionOriginSchema.describe('Describes how this transaction was created.'),
  subscription_id: type(SubscriptionIdSchema)
    .or('null')
    .describe('Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.'),
  invoice_id: type('string | null').describe(
    'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
  ),
  invoice_number: type(DocumentNumberSchema)
    .or('null')
    .describe(
      'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
    ),
  collection_mode: CollectionModeSchema.describe(
    'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
  ),
  discount_id: type(DiscountIdSchema)
    .or('null')
    .describe('Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.'),
  billing_details: type(BillingDetailsSchema)
    .or('null')
    .describe('Details for invoicing. Required if `collection_mode` is `manual`.'),
  billing_period: type(TimePeriodSchema)
    .or('null')
    .describe(
      'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    ),
  items: type(type(TransactionItemSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'List of items on this transaction. For calculated totals, use `details.line_items`.',
    ),
  details: TransactionDetailsSchema,
  payments: type(TransactionPaymentAttemptSchema)
    .array()
    .describe(
      'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
    ),
  checkout: type(TransactionCheckoutSchema).or('null'),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  billed_at: type(TimestampSchema)
    .or('null')
    .describe(
      "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
    ),
  revised_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
    ),
  'address?': AddressSchema.describe(
    'Address for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `address` value and the transaction has an `address_id`.',
  ),
  'adjustments?': type(AdjustmentSchema)
    .array()
    .describe(
      'List of adjustments for this transaction. Returned when the `include` parameter is used with the `adjustment` value and the transaction has adjustments.',
    ),
  'adjustments_totals?': TransactionAdjustmentsTotalsIncludeSchema.describe(
    'Object containing totals for all adjustments on a transaction. Returned when the `include` parameter is used with the `adjustments_totals` value.',
  ),
  'business?': BusinessSchema.describe(
    'Business for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `business` value and the transaction has a `business_id`.',
  ),
  'customer?': CustomerSchema.describe(
    'Customer for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `customer` value and the transaction has a `customer_id`.',
  ),
  'discount?': DiscountSchema.describe(
    'Discount for this transaction. Reflects the entity at the time it was added to the transaction. Returned when the `include` parameter is used with the `discount` value and the transaction has a `discount_id`.',
  ),
  'available_payment_methods?': type(PaymentMethodTypeSchema)
    .array()
    .describe(
      'List of available payment methods for this transaction. Returned when the `include` parameter is used with the `available_payment_methods` value.',
    ),
}).describe('Represents a transaction entity with included entities.')

export type TransactionIncludes = typeof TransactionIncludesSchema.infer

export const TransactionIncludeQuerySchema = type(
  "'address' | 'adjustments' | 'adjustments_totals' | 'available_payment_methods' | 'business' | 'customer' | 'discount'",
)

export type TransactionIncludeQuery = typeof TransactionIncludeQuerySchema.infer

export const TransactionOriginQuerySchema = type(
  "'api' | 'subscription_charge' | 'subscription_payment_method_change' | 'subscription_recurring' | 'subscription_update' | 'subscription_import' | 'web'",
)

export type TransactionOriginQuery = typeof TransactionOriginQuerySchema.infer

export const TransactionStatusQuerySchema = type(
  "'draft' | 'ready' | 'billed' | 'paid' | 'completed' | 'canceled' | 'past_due'",
)

export type TransactionStatusQuery = typeof TransactionStatusQuerySchema.infer

export const TransactionStatusCreateSchema = type(
  "'draft' | 'ready' | 'billed' | 'paid' | 'completed' | 'canceled' | 'past_due'",
).describe(
  'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
)

export type TransactionStatusCreate = typeof TransactionStatusCreateSchema.infer

export const DiscountCustomSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Short description for this discount for your reference. Not shown to customers.'),
  type: DiscountTypeSchema.describe(
    'Type of discount. Determines how this discount impacts the checkout or transaction total.',
  ),
  amount: type('string').describe(
    'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
  ),
  'recur?': type('boolean').describe(
    'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.',
  ),
  'maximum_recurring_intervals?': type('number.integer | null').describe(
    "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
  ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'restrict_to?': type('string[] | null').describe(
    'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
  ),
  '+': 'reject',
}).describe('Represents a discount entity for a custom, non-catalog discount.')

export type DiscountCustom = typeof DiscountCustomSchema.infer

export const TransactionItemCreateWithPriceIdSchema = type({
  quantity: type('number.integer >= 1').describe('Quantity of this item on the transaction.'),
  'proration?': type(TransactionItemProrationSchema)
    .or('null')
    .describe(
      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
    ),
  price_id: PriceIdSchema.describe(
    'Paddle ID of an existing catalog price to add to this transaction, prefixed with `pri_`.',
  ),
}).describe(
  "Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
)

export type TransactionItemCreateWithPriceId = typeof TransactionItemCreateWithPriceIdSchema.infer

export const TransactionItemCreateWithPriceSchema = type({
  quantity: type('number.integer >= 1').describe('Quantity of this item on the transaction.'),
  'proration?': type(TransactionItemProrationSchema)
    .or('null')
    .describe(
      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
    ),
  price: TransactionPriceCreateWithProductIdSchema.describe(
    'Price object for a non-catalog item to charge for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
  ),
}).describe(
  "Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
)

export type TransactionItemCreateWithPrice = typeof TransactionItemCreateWithPriceSchema.infer

export const TransactionItemCreateWithPriceAndProductSchema = type({
  quantity: type('number.integer >= 1').describe('Quantity of this item on the transaction.'),
  'proration?': type(TransactionItemProrationSchema)
    .or('null')
    .describe(
      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
    ),
  price: TransactionPriceCreateWithProductSchema.describe(
    'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
  ),
}).describe(
  "Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.",
)

export type TransactionItemCreateWithPriceAndProduct =
  typeof TransactionItemCreateWithPriceAndProductSchema.infer

export const TransactionItemCreateSchema = type(
  type(TransactionItemCreateWithPriceIdSchema).or(TransactionItemCreateWithPriceSchema),
).or(TransactionItemCreateWithPriceAndProductSchema)

export type TransactionItemCreate = typeof TransactionItemCreateSchema.infer

export const TransactionCheckoutCreateSchema = type({
  'url?': type('string | null').describe(
    'Checkout URL to use for the payment link for this transaction. Pass the URL for an approved domain, or `null` to set to your default payment URL.\n\nPaddle returns a unique payment link composed of the URL passed or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
  ),
}).describe(
  'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
)

export type TransactionCheckoutCreate = typeof TransactionCheckoutCreateSchema.infer

export const TransactionCreateSchema = type({
  'id?': TransactionIdSchema,
  'status?': TransactionStatusCreateSchema.describe(
    'Status of this transaction. You may set a transaction to `billed` when creating,\nor omit to let Paddle set the status. Transactions are created as `ready` if they have\nan `address_id`, `customer_id`, and `items`, otherwise they are created as `draft`.\n\nMarking as `billed` when creating is typically used when working with manually-collected\ntransactions as part of an invoicing workflow. Billed transactions cannot be updated, only canceled.',
  ),
  'customer_id?': type(CustomerIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`. If omitted, transaction status is `draft`.',
    ),
  'address_id?': type(AddressIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the address that this transaction is for, prefixed with `add_`. Requires `customer_id`. If omitted, transaction status is `draft`.',
    ),
  'business_id?': type(BusinessIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the business that this transaction is for, prefixed with `biz_`. Requires `customer_id`. ',
    ),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'currency_code?': type(CurrencyCodeSchema)
    .or('null')
    .describe(
      'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
    ),
  'origin?': PublicTransactionOriginSchema,
  'subscription_id?': type(SubscriptionIdSchema)
    .or('null')
    .describe('Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.'),
  'invoice_id?': type('string | null').describe(
    'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
  ),
  'invoice_number?': type('string | null').describe(
    'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
  ),
  'collection_mode?': CollectionModeSchema.describe(
    'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices. If omitted, defaults to `automatic`.',
  ),
  'discount_id?': type(DiscountIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
    ),
  'discount?': type(DiscountCustomSchema)
    .or('null')
    .describe(
      'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
    ),
  'billing_details?': type(BillingDetailsCreateSchema)
    .or('null')
    .describe('Details for invoicing. Required if `collection_mode` is `manual`.'),
  'billing_period?': type(TimePeriodSchema)
    .or('null')
    .describe(
      'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    ),
  items: type(type(TransactionItemCreateSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      "List of items to charge for. You can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
    ),
  'details?': TransactionDetailsSchema,
  'payments?': type(TransactionPaymentAttemptSchema)
    .array()
    .describe(
      'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
    ),
  'checkout?': type(TransactionCheckoutCreateSchema)
    .or('null')
    .describe(
      'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
    ),
  'created_at?': CreatedAtSchema,
  'updated_at?': UpdatedAtSchema,
  'billed_at?': type(TimestampSchema)
    .or('null')
    .describe(
      "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
    ),
}).describe('Represents a transaction entity when creating transactions.')

export type TransactionCreate = typeof TransactionCreateSchema.infer

export const TransactionItemUpdateSchema = type(
  type(TransactionItemCreateWithPriceIdSchema).or(TransactionItemCreateWithPriceSchema),
).or(TransactionItemCreateWithPriceAndProductSchema)

export type TransactionItemUpdate = typeof TransactionItemUpdateSchema.infer

export const UpdateTransactionSchema = type({
  'id?': TransactionIdSchema,
  'status?': TransactionStatusSchema.describe(
    'Status of this transaction. You may set a transaction to `billed` or `canceled`. Billed transactions cannot be updated, only canceled.\n\nFor manually-collected transactions, marking as `billed` is essentially issuing an invoice.\n\nYou can cancel transactions that are `draft`, `ready`, `billed`, or `past_due`, except transactions that Paddle created for a subscription and automatically-collected transactions that are `past_due`.',
  ),
  'customer_id?': type(CustomerIdSchema)
    .or('null')
    .describe('Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.'),
  'address_id?': type(AddressIdSchema)
    .or('null')
    .describe('Paddle ID of the address that this transaction is for, prefixed with `add_`.'),
  'business_id?': type(BusinessIdSchema)
    .or('null')
    .describe('Paddle ID of the business that this transaction is for, prefixed with `biz_`.'),
  'custom_data?': type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  'currency_code?': type(CurrencyCodeSchema)
    .or('null')
    .describe(
      'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
    ),
  'origin?': PublicTransactionOriginSchema,
  'subscription_id?': type(SubscriptionIdSchema)
    .or('null')
    .describe('Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.'),
  'invoice_id?': type('string | null').describe(
    'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
  ),
  'invoice_number?': type('string | null').describe(
    'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
  ),
  'collection_mode?': CollectionModeSchema.describe(
    'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
  ),
  'discount_id?': type(DiscountIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
    ),
  'discount?': type(DiscountCustomSchema)
    .or('null')
    .describe(
      'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
    ),
  'billing_details?': type(BillingDetailsUpdateSchema)
    .or('null')
    .describe('Details for invoicing. Required if `collection_mode` is `manual`.'),
  'billing_period?': type(TimePeriodSchema)
    .or('null')
    .describe(
      'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    ),
  'items?': type(type(TransactionItemUpdateSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'List of items on this transaction.\n\nWhen making a request, each object must contain either a `price_id` or a `price` object, and a `quantity`.\n\nInclude a `price_id` to charge for an existing catalog item, or a `price` object to charge for a non-catalog item.',
    ),
  'details?': TransactionDetailsSchema,
  'payments?': type(TransactionPaymentAttemptSchema)
    .array()
    .describe(
      'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
    ),
  'checkout?': type(TransactionCheckoutCreateSchema)
    .or('null')
    .describe(
      'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
    ),
  'created_at?': CreatedAtSchema,
  'updated_at?': UpdatedAtSchema,
  'billed_at?': type(TimestampSchema)
    .or('null')
    .describe(
      "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
    ),
}).describe('Represents a transaction entity when updating transactions.')

export type UpdateTransaction = typeof UpdateTransactionSchema.infer

export const PricePreviewSchema = type({
  id: type(PriceIdSchema)
    .or('null')
    .describe(
      'Unique Paddle ID for this price, prefixed with `pri_`.\nThe value is null for custom prices being previewed.',
    ),
  product_id: type(ProductIdSchema)
    .or('null')
    .describe(
      'Paddle ID for the product that this price is for, prefixed with `pro_`.\nThe value is null for custom products being previewed.',
    ),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Internal description for this price, not shown to customers. Typically notes for your team.',
    ),
  type: CatalogTypeSchema,
  name: type(PriceNameSchema).or('null'),
  billing_cycle: type(DurationSchema)
    .or('null')
    .describe(
      'How often this price should be charged. `null` if price is non-recurring (one-time).',
    ),
  trial_period: type(PriceTrialDurationSchema)
    .or('null')
    .describe(
      'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    ),
  tax_mode: TaxModeSchema,
  unit_price: MoneySchema.describe(
    'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  ),
  unit_price_overrides: type(type(UnitPriceOverrideSchema).array())
    .and(type('unknown[] <= 250'))
    .describe(
      'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    ),
  quantity: PriceQuantitySchema.describe(
    'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
  ),
  status: StatusSchema,
  custom_data: type(CustomDataSchema).or('null').describe('Your own structured key-value data.'),
  import_meta: type(ImportMetaSchema)
    .or('null')
    .describe('Import information for this entity. `null` if this entity is not imported.'),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
}).describe('Represents a price preview entity.')

export type PricePreview = typeof PricePreviewSchema.infer

export const TransactionPreviewItemSchema = type({
  quantity: type('number.integer').describe('Quantity of this item on the transaction.'),
  include_in_totals: type('boolean').describe(
    'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
  ),
  proration: type(TransactionItemProrationSchema)
    .or('null')
    .describe('How proration was calculated for this item. `null` for transaction previews.'),
  price: PricePreviewSchema,
})

export type TransactionPreviewItem = typeof TransactionPreviewItemSchema.infer

export const TransactionPreviewSchema = type({
  customer_id: type(CustomerIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
    ),
  address_id: type(AddressIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the address that this transaction preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    ),
  business_id: type(BusinessIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.',
    ),
  currency_code: CurrencyCodeSchema.describe('Supported three-letter ISO 4217 currency code.'),
  discount_id: type(DiscountIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the discount applied to this transaction preview, prefixed with `dsc_`.',
    ),
  customer_ip_address: type('string | null').describe(
    'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
  ),
  address: type(AddressPreviewSchema)
    .or('null')
    .describe(
      'Address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    ),
  ignore_trials: type('boolean').describe(
    'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
  ),
  items: type(type(TransactionPreviewItemSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe('List of items to preview transaction calculations for.'),
  details: TransactionPreviewDetailsSchema,
  available_payment_methods: type(PaymentMethodTypeSchema)
    .array()
    .describe(
      'List of available payment methods for Paddle Checkout given the price and location information passed.',
    ),
}).describe('Represents a transaction entity when previewing transactions.')

export type TransactionPreview = typeof TransactionPreviewSchema.infer

export const TransactionPreviewItemWithPriceIdRequestSchema = type({
  quantity: type('number.integer').describe('Quantity of this item on the transaction.'),
  'include_in_totals?': type('boolean').describe(
    'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
  ),
  'proration?': type(TransactionItemProrationSchema)
    .or('null')
    .describe('How proration was calculated for this item. `null` for transaction previews.'),
  price_id: PriceIdSchema.describe(
    'Paddle ID of an existing catalog price to preview charging for, prefixed with `pri_`.',
  ),
}).describe(
  "Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
)

export type TransactionPreviewItemWithPriceIdRequest =
  typeof TransactionPreviewItemWithPriceIdRequestSchema.infer

export const TransactionPreviewItemWithPriceRequestSchema = type({
  quantity: type('number.integer').describe('Quantity of this item on the transaction.'),
  'include_in_totals?': type('boolean').describe(
    'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
  ),
  'proration?': type(TransactionItemProrationSchema)
    .or('null')
    .describe('How proration was calculated for this item. `null` for transaction previews.'),
  price: TransactionPriceCreateWithProductIdSchema.describe(
    'Price object for a non-catalog item to preview charging for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
  ),
}).describe(
  "Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
)

export type TransactionPreviewItemWithPriceRequest =
  typeof TransactionPreviewItemWithPriceRequestSchema.infer

export const TransactionPreviewItemWithPriceAndProductRequestSchema = type({
  quantity: type('number.integer').describe('Quantity of this item on the transaction.'),
  'include_in_totals?': type('boolean').describe(
    'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
  ),
  'proration?': type(TransactionItemProrationSchema)
    .or('null')
    .describe('How proration was calculated for this item. `null` for transaction previews.'),
  price: TransactionPriceCreateWithProductSchema.describe(
    'Price object for a non-catalog item to preview charging for. Include a `product` object to create a non-catalog product for this non-catalog price.',
  ),
}).describe(
  "Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.",
)

export type TransactionPreviewItemWithPriceAndProductRequest =
  typeof TransactionPreviewItemWithPriceAndProductRequestSchema.infer

export const TransactionPreviewCreateItemsSchema = type(
  type(TransactionPreviewItemWithPriceIdRequestSchema).or(
    TransactionPreviewItemWithPriceRequestSchema,
  ),
).or(TransactionPreviewItemWithPriceAndProductRequestSchema)

export type TransactionPreviewCreateItems = typeof TransactionPreviewCreateItemsSchema.infer

export const TransactionPreviewCreateWithoutAddressSchema = type({
  'customer_id?': type(CustomerIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
    ),
  'currency_code?': type(CurrencyCodeSchema)
    .or('null')
    .describe('Supported three-letter ISO 4217 currency code.'),
  'discount_id?': type(DiscountIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
    ),
  'discount?': type(DiscountCustomSchema)
    .or('null')
    .describe(
      'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
    ),
  'ignore_trials?': type('boolean').describe(
    'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
  ),
  items: type(TransactionPreviewCreateItemsSchema)
    .array()
    .describe(
      "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
    ),
}).describe('Preview a transaction without using any address information.')

export type TransactionPreviewCreateWithoutAddress =
  typeof TransactionPreviewCreateWithoutAddressSchema.infer

export const TransactionPreviewCreateAddressSchema = type({
  'customer_id?': type(CustomerIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
    ),
  'currency_code?': type(CurrencyCodeSchema)
    .or('null')
    .describe('Supported three-letter ISO 4217 currency code.'),
  'discount_id?': type(DiscountIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
    ),
  'discount?': type(DiscountCustomSchema)
    .or('null')
    .describe(
      'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
    ),
  'ignore_trials?': type('boolean').describe(
    'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
  ),
  items: type(TransactionPreviewCreateItemsSchema)
    .array()
    .describe(
      "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
    ),
  address: AddressPreviewCreateSchema.describe('Address for this transaction preview.'),
}).describe('Paddle uses the country and ZIP code (where supplied) to calculate totals.')

export type TransactionPreviewCreateAddress = typeof TransactionPreviewCreateAddressSchema.infer

export const TransactionPreviewCreateIpAddressSchema = type({
  'customer_id?': type(CustomerIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
    ),
  'currency_code?': type(CurrencyCodeSchema)
    .or('null')
    .describe('Supported three-letter ISO 4217 currency code.'),
  'discount_id?': type(DiscountIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
    ),
  'discount?': type(DiscountCustomSchema)
    .or('null')
    .describe(
      'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
    ),
  'ignore_trials?': type('boolean').describe(
    'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
  ),
  items: type(TransactionPreviewCreateItemsSchema)
    .array()
    .describe(
      "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
    ),
  customer_ip_address: type('string').describe('IP address for this transaction preview.'),
}).describe('Paddle fetches location using the IP address to calculate totals.')

export type TransactionPreviewCreateIpAddress = typeof TransactionPreviewCreateIpAddressSchema.infer

export const TransactionPreviewCreatePaddleIdsSchema = type({
  'currency_code?': type(CurrencyCodeSchema)
    .or('null')
    .describe('Supported three-letter ISO 4217 currency code.'),
  'discount_id?': type(DiscountIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
    ),
  'discount?': type(DiscountCustomSchema)
    .or('null')
    .describe(
      'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
    ),
  'ignore_trials?': type('boolean').describe(
    'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
  ),
  items: type(TransactionPreviewCreateItemsSchema)
    .array()
    .describe(
      "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
    ),
  customer_id: CustomerIdSchema.describe(
    'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
  ),
  address_id: AddressIdSchema.describe(
    'Paddle ID of the address that this transaction preview is for, prefixed with `add_`. Requires `customer_id`.',
  ),
  'business_id?': type(BusinessIdSchema)
    .or('null')
    .describe(
      'Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.',
    ),
}).describe(
  'Paddle uses existing customer data to calculate totals. Typically used for logged-in customers.',
)

export type TransactionPreviewCreatePaddleIds = typeof TransactionPreviewCreatePaddleIdsSchema.infer

export const TransactionPreviewCreateSchema = type(
  type(
    type(TransactionPreviewCreateWithoutAddressSchema).or(TransactionPreviewCreateAddressSchema),
  ).or(TransactionPreviewCreateIpAddressSchema),
).or(TransactionPreviewCreatePaddleIdsSchema)

export type TransactionPreviewCreate = typeof TransactionPreviewCreateSchema.infer

export const TransactionReviseCustomerSchema = type({
  'name?': NameSchema.describe('Revised name of the customer for this transaction.'),
}).describe('Revised customer information for this transaction.')

export type TransactionReviseCustomer = typeof TransactionReviseCustomerSchema.infer

export const TransactionReviseBusinessSchema = type({
  'name?': NameSchema.describe('Revised name of the business for this transaction.'),
  'tax_identifier?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      "Revised tax or VAT number for this transaction. You can't remove a valid tax or VAT number, only replace it with another valid one. Paddle automatically creates an adjustment to refund any tax where applicable.",
    ),
}).describe('Revised business information for this transaction.')

export type TransactionReviseBusiness = typeof TransactionReviseBusinessSchema.infer

export const TransactionReviseAddressSchema = type({
  'first_line?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Revised first line of the address for this transaction.'),
  'second_line?': type('string | null').describe(
    'Revised second line of the address for this transaction.',
  ),
  'city?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Revised city of the address for this transaction.'),
  'region?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Revised state, county, or region of the address for this transaction.'),
}).describe('Revised address information for this transaction.')

export type TransactionReviseAddress = typeof TransactionReviseAddressSchema.infer

export const TransactionReviseSchema = type({
  'customer?': TransactionReviseCustomerSchema.describe(
    'Revised customer information for this transaction.',
  ),
  'business?': TransactionReviseBusinessSchema.describe(
    'Revised business information for this transaction.',
  ),
  'address?': TransactionReviseAddressSchema.describe(
    'Revised address information for this transaction.',
  ),
  '+': 'reject',
}).describe('Represents a customer information revision for a transaction.')

export type TransactionRevise = typeof TransactionReviseSchema.infer

export const GetInvoicePdfSchema = type({
  url: type('string').describe('URL of the requested resource.'),
})

export type GetInvoicePdf = typeof GetInvoicePdfSchema.infer

export const GetInvoicePdfResponseSchema = type({ meta: MetaSchema, data: GetInvoicePdfSchema })

export type GetInvoicePdfResponse = typeof GetInvoicePdfResponseSchema.infer

export const VerificationIdSchema = type('string')
  .and(/^slrvrf_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this verification entity, prefixed with `slrvrf_`.')

export type VerificationId = typeof VerificationIdSchema.infer

export const VerificationStatusSchema = type(
  "'pending' | 'in_progress' | 'in_review' | 'action_required' | 'completed' | 'failed' | 'canceled'",
).describe('Overall status of the verification, derived from the status of its steps.')

export type VerificationStatus = typeof VerificationStatusSchema.infer

export const VerificationStepIdSchema = type('string')
  .and(/^slrvrfstp_[a-z\d]{26}$/)
  .describe('Unique Paddle ID for this verification step entity, prefixed with `slrvrfstp_`.')

export type VerificationStepId = typeof VerificationStepIdSchema.infer

export const VerificationStepKeySchema = type(
  "'account_setup' | 'domain_review' | 'business_identification' | 'identity_verification' | 'final_review' | 'automated_review'",
).describe('Key of the verification step.')

export type VerificationStepKey = typeof VerificationStepKeySchema.infer

export const VerificationStepStatusSchema = type(
  "'pending' | 'in_progress' | 'in_review' | 'action_required' | 'failed' | 'completed' | 'canceled'",
).describe(
  'Status of the verification step.\n\nSteps are created as `pending` initially, then move through `in_progress` and `in_review` states as Paddle processes each step.',
)

export type VerificationStepStatus = typeof VerificationStepStatusSchema.infer

export const VerificationStepSchema = type({
  id: VerificationStepIdSchema,
  key: VerificationStepKeySchema,
  status: VerificationStepStatusSchema,
  expires_at: type(TimestampSchema)
    .or('null')
    .describe(
      'RFC 3339 datetime string of when this step expires. `null` if this step never expires.',
    ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  '+': 'reject',
}).describe('Represents a verification step entity.')

export type VerificationStep = typeof VerificationStepSchema.infer

export const VerificationSchema = type({
  id: VerificationIdSchema,
  status: VerificationStatusSchema.describe(
    'Overall status of the verification, derived from the status of its steps. `pending` until the first step exists.',
  ),
  verification_type: VerificationTypeSchema.describe(
    'Type of verification. An account has at most one `onboarding` verification.',
  ),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
  steps: type(VerificationStepSchema)
    .array()
    .describe('Verification steps that make up this verification.'),
  '+': 'reject',
}).describe('Represents a verification entity.')

export type Verification = typeof VerificationSchema.infer

export const FilterIdParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const PaginationParamsAfterParamsSchema = type('string')
export const PaginationParamsPerPageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer <= 200')
export const ListAddressesQueryParamsOrderByParamsSchema = type('string')
export const DefaultStatusQueryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(StatusQuerySchema).array(),
  ),
)
export const ListAddressesQueryParamsSearchParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)
export const CustomerIdPathParamParamsSchema = CustomerIdSchema
export const SkipCountHeaderParamsSchema = type('string')
export const AddressIdPathParamParamsSchema = type('string')
export const ListAdjustmentsQueryParamsActionParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(AdjustmentActionQuerySchema).array(),
  ),
)
export const ListAdjustmentsQueryParamsCustomerIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListAdjustmentsQueryParamsOrderByParamsSchema = type('string')
export const ListAdjustmentsQueryParamsPerPageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer <= 50')
export const ListAdjustmentsQueryParamsStatusParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(AdjustmentStatusQuerySchema).array(),
  ),
)
export const ListAdjustmentsQueryParamsSubscriptionIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListAdjustmentsQueryParamsTransactionIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const AdjustmentIdPathParamParamsSchema = type('string')
export const GetCreditNoteParamsParamsSchema = DispositionSchema
export const ListBusinessesQueryParamsOrderByParamsSchema = type('string')
export const ListBusinessesQueryParamsSearchParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)
export const BusinessIdPathParamParamsSchema = type('string')
export const ListCheckoutDomainsQueryParamsDomainParamsSchema = type('string')
export const ListCheckoutDomainsQueryParamsOrderByParamsSchema = type('string')
export const ListCheckoutDomainsQueryParamsStatusParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(CheckoutDomainApprovalStatusQuerySchema).array(),
  ),
)
export const DomainIdPathParamParamsSchema = type('string')
export const ListClientTokensQueryParamsOrderByParamsSchema = type('string')
export const ListClientTokensQueryParamsStatusParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(ClientTokensStatusQuerySchema).array(),
  ),
)
export const ClientTokenIdPathParamParamsSchema = type('string')
export const ListCustomersQueryParamsEmailParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').and(type('unknown[] <= 100')),
  ),
)
export const ListCustomersQueryParamsOrderByParamsSchema = type('string')
export const ListCustomersQueryParamsSearchParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)
export const ListCreditBalancesQueryParamsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListDiscountGroupsQueryParamsOrderByParamsSchema = type('string')
export const DiscountGroupIdPathParamParamsSchema = type('string').and(/^dsg_[a-z\d]{26}$/)
export const DiscountIncludeQueryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(DiscountIncludeEnumSchema).array(),
  ),
)
export const ListDiscountsQueryParamsCodeParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListDiscountsQueryParamsOrderByParamsSchema = type('string')
export const DiscountStatusQueryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(DiscountStatusQueryEnumSchema).array(),
  ),
)
export const DiscountModeQueryParamsSchema = DiscountModeQueryEnumSchema
export const ListDiscountsQueryParamsDiscountGroupIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const DiscountIdPathParamParamsSchema = type('string').and(/^dsc_[a-z\d]{26}$/)
export const ListEventsQueryParamsOrderByParamsSchema = type('string')
export const ListEventsQueryParamsEventTypeParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(EventTypeNameSchema).array(),
  ),
)
export const ListEventsQueryParamsFilterParamsSchema = type('string')
export const ListEventsQueryParamsToParamsSchema = type('string')
export const ListEventsQueryParamsFromParamsSchema = type('string')
export const MetricsExploreEntitiesQueryParamsParamsSchema = MetricEntitySchema
export const MetricsExploreQueryParamsParamsSchema = MetricsExploreCursorSchema
export const MetricsQueryParamsFromParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
export const MetricsQueryParamsToParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
export const ListNotificationSettingsQueryParamsPerPageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer <= 200')
export const ListNotificationSettingsQueryParamsOrderByParamsSchema = type('string')
export const ListNotificationSettingsQueryParamsActiveParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ListNotificationSettingsQueryParamsTrafficSourceParamsSchema =
  NotificationSettingTrafficSourceSchema
export const NotificationSettingIdPathParamParamsSchema = type('string')
export const ListNotificationsQueryParamsNotificationSettingIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListNotificationsQueryParamsOrderByParamsSchema = type('string')
export const ListNotificationsQueryParamsSearchParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)
export const NotificationStatusQueryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(NotificationStatusQueryEnumSchema).array(),
  ),
)
export const ListNotificationsQueryParamsFilterParamsSchema = type('string')
export const ListNotificationsQueryParamsToParamsSchema = type('string')
export const ListNotificationsQueryParamsFromParamsSchema = type('string')
export const NotificationIdPathParamParamsSchema = type('string')
export const ListCustomerPaymentMethodsQueryParamsAddressIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListCustomerPaymentMethodsQueryParamsOrderByParamsSchema = type('string')
export const ListCustomerPaymentMethodsQueryParamsSupportsCheckoutParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const PaymentMethodIdPathParamParamsSchema = type('string')
export const PriceListIncludeQueryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(PriceListIncludeEnumSchema).array(),
  ),
)
export const ListPricesQueryParamsOrderByParamsSchema = type('string')
export const ListPricesQueryParamsProductIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListPricesQueryParamsRecurringParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ListPricesQueryParamsPriceBillingCycleIntervalParamsSchema = DurationIntervalSchema
export const ListPricesQueryParamsPriceBillingCycleFrequencyParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1')
export const CatalogTypeQueryParamsSchema = CatalogTypeQueryEnumSchema
export const PriceIncludeQueryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(PriceIncludeEnumSchema).array(),
  ),
)
export const PriceIdPathParamParamsSchema = type('string')
export const ProductIncludeQueryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(ProductIncludeEnumSchema).array(),
  ),
)
export const ListProductsQueryParamsOrderByParamsSchema = type('string')
export const TaxCategoryQueryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(TaxCategoryQueryEnumSchema).array(),
  ),
)
export const ProductIdPathParamParamsSchema = type('string')
export const ListReportsQueryParamsOrderByParamsSchema = type('string')
export const ReportStatusQueryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(ReportStatusQueryEnumSchema).array(),
  ),
)
export const ReportIdPathParamParamsSchema = type('string')
export const ListSimulationsQueryParamsNotificationSettingIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListSimulationsQueryParamsOrderByParamsSchema = type('string')
export const SimulationIdPathParamParamsSchema = type('string')
export const SimulationsRunIncludeQueryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(SimulationsRunIncludeEnumSchema).array(),
  ),
)
export const ListSimulationRunsQueryParamsOrderByParamsSchema = type('string')
export const SimulationRunIdPathParamParamsSchema = type('string')
export const ListSimulationEventsQueryParamsOrderByParamsSchema = type('string')
export const SimulationEventIdPathParamParamsSchema = type('string')
export const ListSubscriptionHistoryQueryParamsActionParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(SubscriptionHistoryActionQuerySchema).array(),
  ),
)
export const ListSubscriptionHistoryQueryParamsSourceParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(SubscriptionHistorySourceQuerySchema).array(),
  ),
)
export const ListSubscriptionHistoryQueryParamsActorTypeParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(SubscriptionHistoryActorTypeQuerySchema).array(),
  ),
)
export const ListSubscriptionHistoryQueryParamsActorIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListSubscriptionHistoryQueryParamsReasonParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(SubscriptionHistoryReasonQuerySchema).array(),
  ),
)
export const ListSubscriptionHistoryQueryParamsOccurredAtParamsSchema = type('string')
export const ListSubscriptionHistoryQueryParamsOrderByParamsSchema = type('string')
export const ListSubscriptionsQueryParamsAddressIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListSubscriptionsQueryParamsCollectionModeParamsSchema = CollectionModeQuerySchema
export const ListSubscriptionsQueryParamsCustomerIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListSubscriptionsQueryParamsOrderByParamsSchema = type('string')
export const ListSubscriptionsQueryParamsPriceIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListSubscriptionsQueryParamsScheduledChangeActionParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(ScheduledChangeActionQuerySchema).array(),
  ),
)
export const ListSubscriptionsQueryParamsNextBilledAtParamsSchema = type('unknown').pipe(
  (data) => (data === 'null' ? null : data),
  type(
    type('unknown').pipe((data, ctx) => {
      for (const branch of [
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        type('unknown')
          .pipe((data) => (data === 'null' ? null : data))
          .to('null'),
      ]) {
        const out = branch(data)
        if (!(out instanceof type.errors)) return out
      }
      return ctx.error('one of the members')
    }),
  ).or('null'),
)
export const ListSubscriptionsQueryParamsStatusParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(SubscriptionStatusQuerySchema).array(),
  ),
)
export const SubscriptionIncludeQueryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(SubscriptionIncludeEnumSchema).array(),
  ),
)
export const SubscriptionIdPathParamParamsSchema = type('string')
export const TransactionIdPathParamParamsSchema = type('string')
export const BaseTransactionParamsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(TransactionIncludeQuerySchema).array(),
  ),
)
export const ListTransactionsQueryParamsBilledAtParamsSchema = type('string')
export const ListTransactionsQueryParamsCollectionModeParamsSchema = CollectionModeSchema
export const ListTransactionsQueryParamsCreatedAtParamsSchema = type('string')
export const ListTransactionsQueryParamsCustomerIdParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListTransactionsQueryParamsInvoiceNumberParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ListTransactionsQueryParamsOriginParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(TransactionOriginQuerySchema).array(),
  ),
)
export const ListTransactionsQueryParamsOrderByParamsSchema = type('string')
export const ListTransactionsQueryParamsStatusParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(TransactionStatusQuerySchema).array(),
  ),
)
export const ListTransactionsQueryParamsSubscriptionIdParamsSchema = type('unknown').pipe(
  (data) => (data === 'null' ? null : data),
  type(
    type('unknown').pipe((data, ctx) => {
      for (const branch of [
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        type('unknown')
          .pipe((data) => (data === 'null' ? null : data))
          .to('null'),
      ]) {
        const out = branch(data)
        if (!(out instanceof type.errors)) return out
      }
      return ctx.error('one of the members')
    }),
  ).or('null'),
)
export const ListTransactionsQueryParamsPerPageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer <= 30')
export const ListTransactionsQueryParamsUpdatedAtParamsSchema = type('string')
export const GetInvoicePdfParamsParamsSchema = DispositionSchema
export const ListVerificationsQueryParamsVerificationTypeParamsSchema = VerificationTypeSchema
export const ListVerificationsQueryParamsOrderByParamsSchema = type('string')
export const PaddleSignatureHeaderParamsSchema = type('string')

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description:
    'Requests are authenticated with API keys. Provide your API key as a Bearer token in the Authorization header.\n\nAPI keys are assigned permissions, granting them access to entities and operations.\nEach endpoint may require one or more permissions, defined with the `x-permissions` extension.\nValues for include parameters may require specific permissions as defined in the `x-enum-permissions` extension.\nSee all available permissions in the apikey-permission schema or [documentation](https://developer.paddle.com/api-reference/about/permissions).\n\nGet an API key and select the permissions you need from the Paddle dashboard under [Paddle > My account > Settings > Authentication](https://vendors.paddle.com/settings/authentication).',
}

export const getAccountHandler = defineHandler({
  response: { '~standard': type({ data: AccountDetailsSchema, meta: MetaSchema })['~standard'] },
})

export const patchAccountHandler = defineHandler({
  json: { '~standard': AccountDetailsUpdateSchema['~standard'] },
  response: { '~standard': type({ data: AccountDetailsSchema, meta: MetaSchema })['~standard'] },
})

export const getCustomersCustomerIdAddressesHandler = defineHandler({
  param: { '~standard': type({ customer_id: CustomerIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusQuerySchema).array(),
      ),
      'search?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(AddressSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postCustomersCustomerIdAddressesHandler = defineHandler({
  param: { '~standard': type({ customer_id: CustomerIdSchema })['~standard'] },
  json: { '~standard': AddressCreateSchema['~standard'] },
  response: { '~standard': type({ data: AddressSchema, meta: MetaSchema })['~standard'] },
})

export const getCustomersCustomerIdAddressesAddressIdHandler = defineHandler({
  param: {
    '~standard': type({ address_id: 'string', customer_id: CustomerIdSchema })['~standard'],
  },
  response: { '~standard': type({ data: AddressSchema, meta: MetaSchema })['~standard'] },
})

export const patchCustomersCustomerIdAddressesAddressIdHandler = defineHandler({
  param: {
    '~standard': type({ address_id: 'string', customer_id: CustomerIdSchema })['~standard'],
  },
  json: { '~standard': AddressUpdateSchema['~standard'] },
  response: { '~standard': type({ data: AddressSchema, meta: MetaSchema })['~standard'] },
})

export const getCustomersCustomerIdBusinessesHandler = defineHandler({
  param: { '~standard': type({ customer_id: CustomerIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusQuerySchema).array(),
      ),
      'search?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(BusinessSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postCustomersCustomerIdBusinessesHandler = defineHandler({
  param: { '~standard': type({ customer_id: CustomerIdSchema })['~standard'] },
  json: { '~standard': BusinessCreateSchema['~standard'] },
  response: { '~standard': type({ data: BusinessSchema, meta: MetaSchema })['~standard'] },
})

export const getCustomersCustomerIdBusinessesBusinessIdHandler = defineHandler({
  param: {
    '~standard': type({ business_id: 'string', customer_id: CustomerIdSchema })['~standard'],
  },
  response: { '~standard': type({ data: BusinessSchema, meta: MetaSchema })['~standard'] },
})

export const patchCustomersCustomerIdBusinessesBusinessIdHandler = defineHandler({
  param: {
    '~standard': type({ business_id: 'string', customer_id: CustomerIdSchema })['~standard'],
  },
  json: { '~standard': BusinessUpdateSchema['~standard'] },
  response: { '~standard': type({ data: BusinessSchema, meta: MetaSchema })['~standard'] },
})

export const getCustomersHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'email?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 100')),
      ),
      'order_by?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusQuerySchema).array(),
      ),
      'search?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(CustomerSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postCustomersHandler = defineHandler({
  json: { '~standard': CustomerCreateSchema['~standard'] },
  response: { '~standard': type({ data: CustomerSchema, meta: MetaSchema })['~standard'] },
})

export const getCustomersCustomerIdHandler = defineHandler({
  param: { '~standard': type({ customer_id: CustomerIdSchema })['~standard'] },
  response: { '~standard': type({ data: CustomerIncludesSchema, meta: MetaSchema })['~standard'] },
})

export const patchCustomersCustomerIdHandler = defineHandler({
  param: { '~standard': type({ customer_id: CustomerIdSchema })['~standard'] },
  json: { '~standard': CustomerUpdateSchema['~standard'] },
  response: { '~standard': type({ data: CustomerSchema, meta: MetaSchema })['~standard'] },
})

export const getCustomersCustomerIdCreditBalancesHandler = defineHandler({
  param: { '~standard': type({ customer_id: CustomerIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'currency_code?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({ data: type(CreditBalanceSchema).array(), meta: MetaSchema })['~standard'],
  },
})

export const postCustomersCustomerIdAuthTokenHandler = defineHandler({
  param: { '~standard': type({ customer_id: CustomerIdSchema })['~standard'] },
  response: {
    '~standard': type({ data: CustomerAuthenticationTokenSchema, meta: MetaSchema })['~standard'],
  },
})

export const postCustomersCustomerIdPortalSessionsHandler = defineHandler({
  param: { '~standard': type({ customer_id: CustomerIdSchema })['~standard'] },
  json: { '~standard': CustomerPortalSessionCreateSchema['~standard'] },
  response: {
    '~standard': type({ data: CustomerPortalSessionSchema, meta: MetaSchema })['~standard'],
  },
})

export const getCustomersCustomerIdPaymentMethodsHandler = defineHandler({
  param: { '~standard': type({ customer_id: CustomerIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'address_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': 'string',
      'supports_checkout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      data: type(CustomerPaymentMethodSchema).array(),
      meta: PaginatedMetaSchema,
    })['~standard'],
  },
})

export const getCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: {
    '~standard': type({ customer_id: CustomerIdSchema, payment_method_id: 'string' })['~standard'],
  },
  response: {
    '~standard': type({ data: CustomerPaymentMethodSchema, meta: MetaSchema })['~standard'],
  },
})

export const deleteCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: {
    '~standard': type({ customer_id: CustomerIdSchema, payment_method_id: 'string' })['~standard'],
  },
})

export const getAdjustmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'action?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AdjustmentActionQuerySchema).array(),
      ),
      'customer_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AdjustmentStatusQuerySchema).array(),
      ),
      'subscription_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'transaction_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(AdjustmentSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postAdjustmentsHandler = defineHandler({
  json: { '~standard': AdjustmentCreateSchema['~standard'] },
  response: { '~standard': type({ data: AdjustmentSchema, meta: MetaSchema })['~standard'] },
})

export const getAdjustmentsAdjustmentIdCreditNoteHandler = defineHandler({
  param: { '~standard': type({ adjustment_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'disposition?': DispositionSchema })['~standard'] },
  response: {
    '~standard': type({ data: AdjustmentCreditNotePdfSchema, meta: MetaSchema })['~standard'],
  },
})

export const getSettingsBalanceCurrencyHandler = defineHandler({
  response: { '~standard': type({ data: BalanceCurrencySchema, meta: MetaSchema })['~standard'] },
})

export const patchSettingsBalanceCurrencyHandler = defineHandler({
  json: { '~standard': BalanceCurrencyUpdateSchema['~standard'] },
  response: { '~standard': type({ data: BalanceCurrencySchema, meta: MetaSchema })['~standard'] },
})

export const getSettingsCheckoutFeaturesHandler = defineHandler({
  response: { '~standard': type({ data: CheckoutFeaturesSchema, meta: MetaSchema })['~standard'] },
})

export const patchSettingsCheckoutFeaturesHandler = defineHandler({
  json: { '~standard': CheckoutFeaturesUpdateSchema['~standard'] },
  response: { '~standard': type({ data: CheckoutFeaturesSchema, meta: MetaSchema })['~standard'] },
})

export const getSettingsCheckoutPaymentMethodsHandler = defineHandler({
  response: {
    '~standard': type({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema })['~standard'],
  },
})

export const patchSettingsCheckoutPaymentMethodsHandler = defineHandler({
  json: { '~standard': CheckoutPaymentMethodSettingsUpdateSchema['~standard'] },
  response: {
    '~standard': type({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema })['~standard'],
  },
})

export const getSettingsCheckoutRecoveryHandler = defineHandler({
  response: { '~standard': type({ data: CheckoutRecoverySchema, meta: MetaSchema })['~standard'] },
})

export const patchSettingsCheckoutRecoveryHandler = defineHandler({
  json: { '~standard': CheckoutRecoveryUpdateSchema['~standard'] },
  response: { '~standard': type({ data: CheckoutRecoverySchema, meta: MetaSchema })['~standard'] },
})

export const getSettingsCheckoutStylesOverlayHandler = defineHandler({
  response: {
    '~standard': type({ data: CheckoutStylesOverlaySchema, meta: MetaSchema })['~standard'],
  },
})

export const patchSettingsCheckoutStylesOverlayHandler = defineHandler({
  json: { '~standard': CheckoutStylesOverlayUpdateSchema['~standard'] },
  response: {
    '~standard': type({ data: CheckoutStylesOverlaySchema, meta: MetaSchema })['~standard'],
  },
})

export const getSettingsCheckoutUrlHandler = defineHandler({
  response: { '~standard': type({ data: CheckoutUrlSchema, meta: MetaSchema })['~standard'] },
})

export const patchSettingsCheckoutUrlHandler = defineHandler({
  json: { '~standard': CheckoutUrlUpdateSchema['~standard'] },
  response: { '~standard': type({ data: CheckoutUrlSchema, meta: MetaSchema })['~standard'] },
})

export const getSettingsCurrencyConversionsHandler = defineHandler({
  response: {
    '~standard': type({ data: CurrencyConversionsSchema, meta: MetaSchema })['~standard'],
  },
})

export const patchSettingsCurrencyConversionsHandler = defineHandler({
  json: { '~standard': CurrencyConversionsUpdateSchema['~standard'] },
  response: {
    '~standard': type({ data: CurrencyConversionsSchema, meta: MetaSchema })['~standard'],
  },
})

export const getSettingsStatementDescriptorHandler = defineHandler({
  response: {
    '~standard': type({ data: StatementDescriptorSettingsSchema, meta: MetaSchema })['~standard'],
  },
})

export const patchSettingsStatementDescriptorHandler = defineHandler({
  json: { '~standard': StatementDescriptorSettingsUpdateSchema['~standard'] },
  response: {
    '~standard': type({ data: StatementDescriptorSettingsSchema, meta: MetaSchema })['~standard'],
  },
})

export const getSettingsTaxHandler = defineHandler({
  response: { '~standard': type({ data: TaxSettingsSchema, meta: MetaSchema })['~standard'] },
})

export const patchSettingsTaxHandler = defineHandler({
  json: { '~standard': TaxSettingsUpdateSchema['~standard'] },
  response: { '~standard': type({ data: TaxSettingsSchema, meta: MetaSchema })['~standard'] },
})

export const getCheckoutDomainsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'domain?': 'string',
      'order_by?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CheckoutDomainApprovalStatusQuerySchema).array(),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(CheckoutDomainSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const getCheckoutDomainsDomainIdHandler = defineHandler({
  param: { '~standard': type({ domain_id: 'string' })['~standard'] },
  response: { '~standard': type({ data: CheckoutDomainSchema, meta: MetaSchema })['~standard'] },
})

export const deleteCheckoutDomainsDomainIdHandler = defineHandler({
  param: { '~standard': type({ domain_id: 'string' })['~standard'] },
})

export const postCheckoutDomainsDomainIdVerifyPaymentMethodHandler = defineHandler({
  param: { '~standard': type({ domain_id: 'string' })['~standard'] },
  json: { '~standard': CheckoutDomainVerifyPaymentMethodSchema['~standard'] },
  response: { '~standard': type({ data: CheckoutDomainSchema, meta: MetaSchema })['~standard'] },
})

export const getClientTokensHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ClientTokensStatusQuerySchema).array(),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(ClientTokenSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postClientTokensHandler = defineHandler({
  json: { '~standard': ClientTokenCreateSchema['~standard'] },
  response: { '~standard': type({ data: ClientTokenSchema, meta: MetaSchema })['~standard'] },
})

export const getClientTokensClientTokenIdHandler = defineHandler({
  param: { '~standard': type({ client_token_id: 'string' })['~standard'] },
  response: { '~standard': type({ data: ClientTokenSchema, meta: MetaSchema })['~standard'] },
})

export const patchClientTokensClientTokenIdHandler = defineHandler({
  param: { '~standard': type({ client_token_id: 'string' })['~standard'] },
  json: { '~standard': ClientTokenUpdateSchema['~standard'] },
  response: { '~standard': type({ data: ClientTokenSchema, meta: MetaSchema })['~standard'] },
})

export const getCountriesHandler = defineHandler({
  response: {
    '~standard': type({ data: type(CountryDefinitionSchema).array(), meta: MetaSchema })[
      '~standard'
    ],
  },
})

export const getCurrenciesHandler = defineHandler({
  response: {
    '~standard': type({ data: type(CurrencyDefinitionSchema).array(), meta: MetaSchema })[
      '~standard'
    ],
  },
})

export const getDiscountGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(DiscountGroupSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postDiscountGroupsHandler = defineHandler({
  json: { '~standard': DiscountGroupCreateSchema['~standard'] },
  response: { '~standard': type({ data: DiscountGroupSchema, meta: MetaSchema })['~standard'] },
})

export const getDiscountGroupsDiscountGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ discount_group_id: type('string').and(/^dsg_[a-z\d]{26}$/) })['~standard'],
  },
  response: { '~standard': type({ data: DiscountGroupSchema, meta: MetaSchema })['~standard'] },
})

export const patchDiscountGroupsDiscountGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ discount_group_id: type('string').and(/^dsg_[a-z\d]{26}$/) })['~standard'],
  },
  json: { '~standard': DiscountGroupUpdateSchema['~standard'] },
  response: { '~standard': type({ data: DiscountGroupSchema, meta: MetaSchema })['~standard'] },
})

export const getDiscountsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DiscountIncludeEnumSchema).array(),
      ),
      'code?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DiscountStatusQueryEnumSchema).array(),
      ),
      'mode?': DiscountModeQueryEnumSchema,
      'discount_group_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(DiscountIncludesSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postDiscountsHandler = defineHandler({
  json: { '~standard': DiscountCreateSchema['~standard'] },
  response: { '~standard': type({ data: DiscountSchema, meta: MetaSchema })['~standard'] },
})

export const getDiscountsDiscountIdHandler = defineHandler({
  param: {
    '~standard': type({ discount_id: type('string').and(/^dsc_[a-z\d]{26}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DiscountIncludeEnumSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ data: DiscountIncludesSchema, meta: MetaSchema })['~standard'] },
})

export const patchDiscountsDiscountIdHandler = defineHandler({
  param: {
    '~standard': type({ discount_id: type('string').and(/^dsc_[a-z\d]{26}$/) })['~standard'],
  },
  json: { '~standard': DiscountUpdateSchema['~standard'] },
  response: { '~standard': type({ data: DiscountSchema, meta: MetaSchema })['~standard'] },
})

export const getEventTypesHandler = defineHandler({
  response: {
    '~standard': type({ data: type(EventTypeSchema).array(), meta: MetaSchema })['~standard'],
  },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': 'string',
      'event_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EventTypeNameSchema).array(),
      ),
      'filter?': 'string',
      'to?': 'string',
      'from?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(EventSchema).array(), meta: PaginatedMetaSchema })['~standard'],
  },
})

export const getIpsHandler = defineHandler({
  response: { '~standard': IpAddressResponseSchema['~standard'] },
})

export const getMetricsExploreEntitiesHandler = defineHandler({
  query: { '~standard': type({ 'entity?': MetricEntitySchema })['~standard'] },
  response: {
    '~standard': type({ data: type(MetricEntityDefinitionSchema).array(), meta: MetaSchema })[
      '~standard'
    ],
  },
})

export const postMetricsExploreHandler = defineHandler({
  query: { '~standard': type({ 'after?': MetricsExploreCursorSchema })['~standard'] },
  json: { '~standard': MetricsExploreRequestSchema['~standard'] },
  response: { '~standard': MetricsExploreResponseSchema['~standard'] },
})

export const getMetricsMonthlyRecurringRevenueHandler = defineHandler({
  query: {
    '~standard': type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ data: MetricsTimeseriesMonthlyRecurringRevenueSchema, meta: MetaSchema })[
      '~standard'
    ],
  },
})

export const getMetricsActiveSubscribersHandler = defineHandler({
  query: {
    '~standard': type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ data: MetricsTimeseriesActiveSubscribersSchema, meta: MetaSchema })[
      '~standard'
    ],
  },
})

export const getMetricsMonthlyRecurringRevenueChangeHandler = defineHandler({
  query: {
    '~standard': type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: MetricsTimeseriesMonthlyRecurringRevenueChangeSchema,
      meta: MetaSchema,
    })['~standard'],
  },
})

export const getMetricsRevenueHandler = defineHandler({
  query: {
    '~standard': type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ data: MetricsTimeseriesRevenueSchema, meta: MetaSchema })['~standard'],
  },
})

export const getMetricsRefundsHandler = defineHandler({
  query: {
    '~standard': type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ data: MetricsTimeseriesRefundsSchema, meta: MetaSchema })['~standard'],
  },
})

export const getMetricsChargebacksHandler = defineHandler({
  query: {
    '~standard': type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ data: MetricsTimeseriesChargebacksSchema, meta: MetaSchema })['~standard'],
  },
})

export const getMetricsCheckoutConversionHandler = defineHandler({
  query: {
    '~standard': type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ data: MetricsTimeseriesCheckoutConversionSchema, meta: MetaSchema })[
      '~standard'
    ],
  },
})

export const getNotificationSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'traffic_source?': NotificationSettingTrafficSourceSchema,
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(NotificationSettingSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postNotificationSettingsHandler = defineHandler({
  json: { '~standard': NotificationSettingCreateSchema['~standard'] },
  response: {
    '~standard': type({ data: NotificationSettingSchema, meta: MetaSchema })['~standard'],
  },
})

export const getNotificationSettingsNotificationSettingIdHandler = defineHandler({
  param: { '~standard': type({ notification_setting_id: 'string' })['~standard'] },
  response: {
    '~standard': type({ data: NotificationSettingSchema, meta: MetaSchema })['~standard'],
  },
})

export const deleteNotificationSettingsNotificationSettingIdHandler = defineHandler({
  param: { '~standard': type({ notification_setting_id: 'string' })['~standard'] },
})

export const patchNotificationSettingsNotificationSettingIdHandler = defineHandler({
  param: { '~standard': type({ notification_setting_id: 'string' })['~standard'] },
  json: { '~standard': NotificationSettingUpdateSchema['~standard'] },
  response: {
    '~standard': type({ data: NotificationSettingSchema, meta: MetaSchema })['~standard'],
  },
})

export const getNotificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'notification_setting_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': 'string',
      'search?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(NotificationStatusQueryEnumSchema).array(),
      ),
      'filter?': 'string',
      'to?': 'string',
      'from?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(NotificationSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const getNotificationsNotificationIdHandler = defineHandler({
  param: { '~standard': type({ notification_id: 'string' })['~standard'] },
  response: { '~standard': type({ data: NotificationSchema, meta: MetaSchema })['~standard'] },
})

export const getNotificationsNotificationIdLogsHandler = defineHandler({
  param: { '~standard': type({ notification_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(NotificationLogSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postNotificationsNotificationIdReplayHandler = defineHandler({
  param: { '~standard': type({ notification_id: 'string' })['~standard'] },
  response: {
    '~standard': type({ data: NotificationReplaySchema, meta: MetaSchema })['~standard'],
  },
})

export const getPricesHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PriceListIncludeEnumSchema).array(),
      ),
      'order_by?': 'string',
      'product_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusQuerySchema).array(),
      ),
      'recurring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'billing_cycle.interval?': DurationIntervalSchema,
      'billing_cycle.frequency?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'type?': CatalogTypeQueryEnumSchema,
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(PriceIncludesSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postPricesHandler = defineHandler({
  json: { '~standard': PriceCreateSchema['~standard'] },
  response: { '~standard': type({ data: PriceSchema, meta: MetaSchema })['~standard'] },
})

export const getPricesPriceIdHandler = defineHandler({
  param: { '~standard': type({ price_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PriceIncludeEnumSchema).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ data: PriceWithProductCollectionIncludesSchema, meta: MetaSchema })[
      '~standard'
    ],
  },
})

export const patchPricesPriceIdHandler = defineHandler({
  param: { '~standard': type({ price_id: 'string' })['~standard'] },
  json: { '~standard': PriceUpdateSchema['~standard'] },
  response: { '~standard': type({ data: PriceSchema, meta: MetaSchema })['~standard'] },
})

export const postPricingPreviewHandler = defineHandler({
  json: { '~standard': TransactionPricingPreviewRequestSchema['~standard'] },
  response: {
    '~standard': type({ data: TransactionPricingPreviewResponseSchema, meta: MetaSchema })[
      '~standard'
    ],
  },
})

export const getProductsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ProductIncludeEnumSchema).array(),
      ),
      'order_by?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusQuerySchema).array(),
      ),
      'tax_category?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TaxCategoryQueryEnumSchema).array(),
      ),
      'type?': CatalogTypeQueryEnumSchema,
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(ProductIncludesSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postProductsHandler = defineHandler({
  json: { '~standard': ProductCreateSchema['~standard'] },
  response: { '~standard': type({ data: ProductSchema, meta: MetaSchema })['~standard'] },
})

export const getProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ product_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ProductIncludeEnumSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ data: ProductIncludesSchema, meta: MetaSchema })['~standard'] },
})

export const patchProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ product_id: 'string' })['~standard'] },
  json: { '~standard': ProductUpdateSchema['~standard'] },
  response: { '~standard': type({ data: ProductSchema, meta: MetaSchema })['~standard'] },
})

export const getReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ReportStatusQueryEnumSchema).array(),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(ReportSchema).array(), meta: PaginatedMetaSchema })['~standard'],
  },
})

export const postReportsHandler = defineHandler({
  json: { '~standard': ReportCreateSchema['~standard'] },
  response: { '~standard': type({ data: ReportSchema, meta: MetaSchema })['~standard'] },
})

export const getReportsReportIdHandler = defineHandler({
  param: { '~standard': type({ report_id: 'string' })['~standard'] },
  response: { '~standard': type({ data: ReportSchema, meta: MetaSchema })['~standard'] },
})

export const getReportsReportIdDownloadUrlHandler = defineHandler({
  param: { '~standard': type({ report_id: 'string' })['~standard'] },
  response: { '~standard': GetReportCsvResponseSchema['~standard'] },
})

export const getHandler = defineHandler({
  response: { '~standard': type({ data: RootContextSchema, meta: MetaSchema })['~standard'] },
})

export const getSimulationTypesHandler = defineHandler({
  response: {
    '~standard': type({ data: type(SimulationTypeSchema).array(), meta: MetaSchema })['~standard'],
  },
})

export const getSimulationsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'notification_setting_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusQuerySchema).array(),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(SimulationSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postSimulationsHandler = defineHandler({
  json: { '~standard': SimulationCreateSchema['~standard'] },
  response: { '~standard': type({ data: SimulationSchema, meta: MetaSchema })['~standard'] },
})

export const getSimulationsSimulationIdHandler = defineHandler({
  param: { '~standard': type({ simulation_id: 'string' })['~standard'] },
  response: { '~standard': type({ data: SimulationSchema, meta: MetaSchema })['~standard'] },
})

export const patchSimulationsSimulationIdHandler = defineHandler({
  param: { '~standard': type({ simulation_id: 'string' })['~standard'] },
  json: { '~standard': SimulationUpdateSchema['~standard'] },
  response: { '~standard': type({ data: SimulationSchema, meta: MetaSchema })['~standard'] },
})

export const getSimulationsSimulationIdRunsHandler = defineHandler({
  param: { '~standard': type({ simulation_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SimulationsRunIncludeEnumSchema).array(),
      ),
      'order_by?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      data: type(SimulationRunIncludesSchema).array(),
      meta: PaginatedMetaSchema,
    })['~standard'],
  },
})

export const postSimulationsSimulationIdRunsHandler = defineHandler({
  param: { '~standard': type({ simulation_id: 'string' })['~standard'] },
  response: { '~standard': type({ data: SimulationRunSchema, meta: MetaSchema })['~standard'] },
})

export const getSimulationsSimulationIdRunsSimulationRunIdHandler = defineHandler({
  param: {
    '~standard': type({ simulation_id: 'string', simulation_run_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SimulationsRunIncludeEnumSchema).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ data: SimulationRunIncludesSchema, meta: MetaSchema })['~standard'],
  },
})

export const getSimulationsSimulationIdRunsSimulationRunIdEventsHandler = defineHandler({
  param: {
    '~standard': type({ simulation_id: 'string', simulation_run_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(SimulationEventSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        simulation_id: 'string',
        simulation_run_id: 'string',
        simulation_event_id: 'string',
      })['~standard'],
    },
    response: { '~standard': type({ data: SimulationEventSchema, meta: MetaSchema })['~standard'] },
  })

export const postSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplayHandler =
  defineHandler({
    param: {
      '~standard': type({
        simulation_id: 'string',
        simulation_run_id: 'string',
        simulation_event_id: 'string',
      })['~standard'],
    },
    response: { '~standard': type({ data: SimulationEventSchema, meta: MetaSchema })['~standard'] },
  })

export const getSubscriptionsSubscriptionIdHistoryHandler = defineHandler({
  param: { '~standard': type({ subscription_id: SubscriptionIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'action?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubscriptionHistoryActionQuerySchema).array(),
      ),
      'source?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubscriptionHistorySourceQuerySchema).array(),
      ),
      'actor_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubscriptionHistoryActorTypeQuerySchema).array(),
      ),
      'actor_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'reason?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubscriptionHistoryReasonQuerySchema).array(),
      ),
      'occurred_at?': 'string',
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(SubscriptionHistorySchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const getSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'address_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'collection_mode?': CollectionModeQuerySchema,
      'customer_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': 'string',
      'price_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'scheduled_change_action?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ScheduledChangeActionQuerySchema).array(),
      ),
      'next_billed_at?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubscriptionStatusQuerySchema).array(),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(SubscriptionSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscription_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubscriptionIncludeEnumSchema).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ data: SubscriptionIncludesSchema, meta: MetaSchema })['~standard'],
  },
})

export const patchSubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscription_id: 'string' })['~standard'] },
  json: { '~standard': SubscriptionUpdateSchema['~standard'] },
  response: { '~standard': type({ data: SubscriptionSchema, meta: MetaSchema })['~standard'] },
})

export const postSubscriptionsSubscriptionIdCancelHandler = defineHandler({
  param: { '~standard': type({ subscription_id: 'string' })['~standard'] },
  json: { '~standard': SubscriptionCancelSchema['~standard'] },
  response: { '~standard': type({ data: SubscriptionSchema, meta: MetaSchema })['~standard'] },
})

export const postSubscriptionsSubscriptionIdPauseHandler = defineHandler({
  param: { '~standard': type({ subscription_id: 'string' })['~standard'] },
  json: { '~standard': SubscriptionPauseSchema['~standard'] },
  response: { '~standard': type({ data: SubscriptionSchema, meta: MetaSchema })['~standard'] },
})

export const postSubscriptionsSubscriptionIdResumeHandler = defineHandler({
  param: { '~standard': type({ subscription_id: 'string' })['~standard'] },
  json: { '~standard': SubscriptionResumeSchema['~standard'] },
  response: { '~standard': type({ data: SubscriptionSchema, meta: MetaSchema })['~standard'] },
})

export const postSubscriptionsSubscriptionIdActivateHandler = defineHandler({
  param: { '~standard': type({ subscription_id: 'string' })['~standard'] },
  response: { '~standard': type({ data: SubscriptionSchema, meta: MetaSchema })['~standard'] },
})

export const getSubscriptionsSubscriptionIdUpdatePaymentMethodTransactionHandler = defineHandler({
  param: { '~standard': type({ subscription_id: 'string' })['~standard'] },
  response: {
    '~standard': type({ data: SubscriptionTransactionIncludesSchema, meta: MetaSchema })[
      '~standard'
    ],
  },
})

export const patchSubscriptionsSubscriptionIdPreviewHandler = defineHandler({
  param: { '~standard': type({ subscription_id: 'string' })['~standard'] },
  json: { '~standard': SubscriptionUpdateSchema['~standard'] },
  response: {
    '~standard': type({ data: SubscriptionPreviewSchema, meta: MetaSchema })['~standard'],
  },
})

export const postSubscriptionsSubscriptionIdChargeHandler = defineHandler({
  param: { '~standard': type({ subscription_id: 'string' })['~standard'] },
  json: { '~standard': SubscriptionChargeSchema['~standard'] },
  response: { '~standard': type({ data: SubscriptionSchema, meta: MetaSchema })['~standard'] },
})

export const postSubscriptionsSubscriptionIdChargePreviewHandler = defineHandler({
  param: { '~standard': type({ subscription_id: 'string' })['~standard'] },
  json: { '~standard': SubscriptionChargeSchema['~standard'] },
  response: {
    '~standard': type({ data: SubscriptionPreviewSchema, meta: MetaSchema })['~standard'],
  },
})

export const getTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TransactionIncludeQuerySchema).array(),
      ),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'billed_at?': 'string',
      'collection_mode?': CollectionModeSchema,
      'created_at?': 'string',
      'customer_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'invoice_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'origin?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TransactionOriginQuerySchema).array(),
      ),
      'order_by?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TransactionStatusQuerySchema).array(),
      ),
      'subscription_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 30'),
      'updated_at?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(TransactionIncludesSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const postTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TransactionIncludeQuerySchema).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': TransactionCreateSchema['~standard'] },
  response: {
    '~standard': type({ data: TransactionIncludesSchema, meta: MetaSchema })['~standard'],
  },
})

export const getTransactionsTransactionIdHandler = defineHandler({
  param: { '~standard': type({ transaction_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TransactionIncludeQuerySchema).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ data: TransactionIncludesSchema, meta: MetaSchema })['~standard'],
  },
})

export const patchTransactionsTransactionIdHandler = defineHandler({
  param: { '~standard': type({ transaction_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TransactionIncludeQuerySchema).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': UpdateTransactionSchema['~standard'] },
  response: {
    '~standard': type({ data: TransactionIncludesSchema, meta: MetaSchema })['~standard'],
  },
})

export const postTransactionsPreviewHandler = defineHandler({
  json: { '~standard': TransactionPreviewCreateSchema['~standard'] },
  response: {
    '~standard': type({ data: TransactionPreviewSchema, meta: MetaSchema })['~standard'],
  },
})

export const postTransactionsTransactionIdReviseHandler = defineHandler({
  param: { '~standard': type({ transaction_id: 'string' })['~standard'] },
  json: { '~standard': TransactionReviseSchema['~standard'] },
  response: { '~standard': type({ data: TransactionSchema, meta: MetaSchema })['~standard'] },
})

export const getTransactionsTransactionIdInvoiceHandler = defineHandler({
  param: { '~standard': type({ transaction_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'disposition?': DispositionSchema })['~standard'] },
  response: { '~standard': GetInvoicePdfResponseSchema['~standard'] },
})

export const getVerificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'verification_type?': VerificationTypeSchema,
      'order_by?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'skip-count?': 'string' })['~standard'] },
  response: {
    '~standard': type({ data: type(VerificationSchema).array(), meta: PaginatedMetaSchema })[
      '~standard'
    ],
  },
})

export const getVerificationsVerificationIdHandler = defineHandler({
  param: { '~standard': type({ verification_id: VerificationIdSchema })['~standard'] },
  response: { '~standard': type({ data: VerificationSchema, meta: MetaSchema })['~standard'] },
})
