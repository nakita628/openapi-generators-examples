import { t } from 'elysia'

export const RequestIdSchema = t.String({
  examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
  description:
    'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
})

export const AccountIdSchema = t.String({
  pattern: '^slr_[a-z\\d]{26}$',
  examples: ['slr_01k1e8w9df9pz73s399svdkxtg'],
  title: 'Account ID',
  description: 'Unique Paddle ID for this account, prefixed with `slr_`.',
})

export const EmailSchema = t.String({
  format: 'email',
  minLength: 1,
  maxLength: 320,
  examples: ['test@paddle.com'],
  title: 'Email address',
  description: 'Email address for this entity.',
})

export const AccountDetailsSchema = t.Object(
  {
    id: t.Readonly(AccountIdSchema),
    legacy_id: t.Readonly(
      t.Union([t.String(), t.Null()], {
        description:
          'Numeric ID for this account. Include this value when contacting Paddle support. Use `id` to identify this account programmatically.',
        readOnly: true,
      }),
    ),
    legal_name: t.Union([t.String(), t.Null()], {
      description:
        'Registered legal name of the business that operates this account. Shown at checkout. Only Paddle can change this, so contact Paddle support to update it.',
    }),
    display_name: t.Union([t.String(), t.Null()], {
      description:
        'Name shown to customers on invoices, receipts, and in the Paddle customer portal. Only Paddle can change this, so contact Paddle support to update it.',
    }),
    website: t.Union([t.String(), t.Null()], {
      description:
        'Website for the product or service sold through this account. Only Paddle can change this, so contact Paddle support to update it.',
    }),
    email: t.Union([EmailSchema, t.Null()], {
      description:
        'Contact email address for this account. Paddle uses it for account and payout correspondence, and it may be shown to customers as a support contact.',
    }),
  },
  { title: 'Account', description: 'Represents the business identity of an account.' },
)

export const MetaSchema = t.Object(
  {
    request_id: t.Readonly(
      t.String({
        examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
        description:
          'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Information about this response.' },
)

export const ErrorResponseTypeSchema = t.UnionEnum(['request_error', 'api_error'], {
  description: 'Represents an error.',
  default: undefined,
})

export const ErrorItemSchema = t.Object(
  {
    field: t.String({
      examples: ['image_url', 'name'],
      description: 'Field where validation error occurred.',
    }),
    message: t.String({
      examples: ['must be a valid image', 'max length of 200 exceeded, provided value length 220'],
      description: 'Information about how the field failed validation.',
    }),
  },
  { additionalProperties: false },
)

export const ApiErrorSchema = t.Object(
  {
    type: ErrorResponseTypeSchema,
    code: t.String({
      examples: ['not_found'],
      description:
        'Short snake case string that describes this error. Use to search the error reference.',
    }),
    detail: t.String({
      examples: ['Entity pro_01gsz97mq9pa4fkyy0wqenepkz not found'],
      description: 'Some information about what went wrong as a human-readable string.',
    }),
    documentation_url: t.String({
      format: 'uri',
      examples: ['https://developer.paddle.com/errors/shared/not_found'],
      description: 'Link to a page in the error reference for this specific error.',
    }),
    errors: t.Optional(
      t.Array(ErrorItemSchema, {
        description: "List of validation errors. Only returned when there's a validation error.",
      }),
    ),
  },
  { additionalProperties: false, title: 'Error', description: 'Represents an error.' },
)

export const ErrorResponseSchema = t.Object(
  { error: ApiErrorSchema, meta: MetaSchema },
  {
    title: 'ErrorResponse',
    description:
      'An error occurred. Check the `type`, `code`, and `detail` in the returned error object for more information.\n\nValidation errors include an array of `errors` with information about which fields failed validation.',
  },
)

export const AccountDetailsUpdateSchema = t.Object(
  { email: t.Optional(EmailSchema) },
  {
    additionalProperties: false,
    title: 'Account (update)',
    description: 'Represents the business identity of your account when updating it.',
  },
)

export const CreatedAtSchema = t.Date({
  examples: ['2024-10-12T07:20:50.52Z'],
  title: 'Created at',
  description:
    'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
  readOnly: true,
})

export const UpdatedAtSchema = t.Date({
  examples: ['2024-10-13T07:20:50.52Z'],
  title: 'Updated at',
  description:
    'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
  readOnly: true,
})

export const CountryCodeSupportedSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'Country code (supported)',
    description:
      "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
    default: undefined,
  },
)

export const CountryCodeNonSupportedSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'Country code (unsupported)',
    description:
      "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
    default: undefined,
  },
)

export const CountryCodeSchema = t.Union([
  CountryCodeSupportedSchema,
  CountryCodeNonSupportedSchema,
])

export const NameSchema = t.String({ maxLength: 1024, title: 'Name', description: 'Full name.' })

export const AddressIdSchema = t.String({
  pattern: '^add_[a-z\\d]{26}$',
  examples: ['add_01gm302t81w94gyjpjpqypkzkf'],
  title: 'Address ID',
  description: 'Unique Paddle ID for this address entity, prefixed with `add_`.',
})

export const CustomDataSchema = t.Object(
  {},
  {
    example: { customer_reference_id: 'abcd1234' },
    title: 'Custom Data',
    description: 'Your own structured key-value data.',
  },
)

export const ExternalIdSchema = t.String({
  minLength: 1,
  maxLength: 200,
  examples: ['9b95b0b8-e10f-441a-862e-1936a6d818ab'],
  title: 'External ID',
  description:
    'Reference or identifier for this entity from the provider where it was imported from.',
  readOnly: true,
})

export const ImportMetaSchema = t.Object(
  {
    external_id: t.Optional(t.Union([ExternalIdSchema, t.Null()])),
    imported_from: t.String({
      minLength: 1,
      maxLength: 200,
      examples: ['paddle_classic'],
      description: 'Name of the platform or provider where this entity was imported from.',
    }),
  },
  {
    title: 'ImportMeta',
    description: 'Import information for this entity. `null` if this entity is not imported.',
  },
)

export const AddressCreateSchema = t.Object(
  {
    id: t.ReadonlyOptional(AddressIdSchema),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['Paddle.com'],
        description: 'Memorable description for this address.',
      }),
    ),
    first_line: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['3811 Ditmars Blvd'],
        description: 'First line of this address.',
      }),
    ),
    second_line: t.Optional(
      t.Union([t.String(), t.Null()], { description: 'Second line of this address.' }),
    ),
    city: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['Astoria'],
        description: 'City of this address.',
      }),
    ),
    postal_code: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['11105-1803'],
        description: 'ZIP or postal code of this address. Required for some countries.',
      }),
    ),
    region: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['NY'],
        description: 'State, county, or region of this address.',
      }),
    ),
    country_code: CountryCodeSchema,
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    import_meta: t.Optional(
      t.Union([ImportMetaSchema, t.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'AddressCreate',
    description: 'Represents an address entity when creating addresses.',
  },
)

export const CustomerIdSchema = t.String({
  pattern: '^ctm_[a-z\\d]{26}$',
  examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
  title: 'Customer ID',
  description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
})

export const AddressDescriptionSchema = t.String({
  maxLength: 1024,
  examples: ['Paddle.com'],
  title: 'Description',
  description: 'Memorable description for this address.',
})

export const AddressFirstLineSchema = t.String({
  maxLength: 1024,
  examples: ['3811 Ditmars Blvd'],
  title: 'First line',
  description: 'First line of this address.',
})

export const AddressSecondLineSchema = t.String({
  maxLength: 1024,
  title: 'Second line',
  description: 'Second line of this address.',
})

export const AddressCitySchema = t.String({
  maxLength: 200,
  examples: ['Astoria'],
  title: 'City',
  description: 'City of this address.',
})

export const AddressPostalCodeSchema = t.String({
  maxLength: 200,
  examples: ['11105-1803'],
  title: 'Postal Code',
  description: 'ZIP or postal code of this address. Required for some countries.',
})

export const AddressRegionSchema = t.String({
  maxLength: 200,
  examples: ['NY'],
  title: 'Region',
  description: 'State, county, or region of this address.',
})

export const StatusSchema = t.UnionEnum(['active', 'archived'], {
  title: 'Status',
  description: 'Whether this entity can be used in Paddle.',
  default: undefined,
})

export const AddressSchema = t.Object(
  {
    id: t.Readonly(AddressIdSchema),
    customer_id: t.Readonly(CustomerIdSchema),
    description: t.Union([AddressDescriptionSchema, t.Null()]),
    first_line: t.Union([AddressFirstLineSchema, t.Null()]),
    second_line: t.Union([AddressSecondLineSchema, t.Null()]),
    city: t.Union([AddressCitySchema, t.Null()]),
    postal_code: t.Union([AddressPostalCodeSchema, t.Null()]),
    region: t.Union([AddressRegionSchema, t.Null()]),
    country_code: CountryCodeSchema,
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    status: StatusSchema,
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    import_meta: t.Union([ImportMetaSchema, t.Null()]),
  },
  { title: 'Address', description: 'Represents an address entity.' },
)

export const StatusQuerySchema = t.UnionEnum(['active', 'archived'], {
  title: 'Status',
  description: 'Whether this entity can be used in Paddle.',
  default: undefined,
})

export const PaginationSchema = t.Object(
  {
    per_page: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of entities per page for this response. May differ from the number requested if the requested number is greater than the maximum.',
        readOnly: true,
      }),
    ),
    next: t.Readonly(
      t.String({
        format: 'uri',
        description:
          'URL containing the query parameters of the original request, along with the `after` parameter that marks the starting point of the next page. Always returned, even if `has_more` is `false`.',
        readOnly: true,
      }),
    ),
    has_more: t.Readonly(
      t.Boolean({ description: 'Whether this response has another page.', readOnly: true }),
    ),
    estimated_total: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        examples: [999],
        description:
          "Estimated number of entities for this response.\n\nFor datasets with 100,000 or fewer matches, returns the exact count. For datasets with more than 100,000 matches, returns `100001` to indicate that more than 100,000 entities match. Returns `-1` when counting is skipped or couldn't be calculated.\n\nUse `has_more` and `next` to page through all results rather than relying on `estimated_total` for an exact count.",
        readOnly: true,
      }),
    ),
  },
  { description: 'Keys used for working with paginated results.' },
)

export const PaginatedMetaSchema = t.Object(
  {
    request_id: t.Readonly(
      t.String({
        examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
        description:
          'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
        readOnly: true,
      }),
    ),
    pagination: PaginationSchema,
  },
  { description: 'Information about this response.' },
)

export const AddressUpdateSchema = t.Object(
  {
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['Paddle.com'],
        description: 'Memorable description for this address.',
      }),
    ),
    first_line: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['3811 Ditmars Blvd'],
        description: 'First line of this address.',
      }),
    ),
    second_line: t.Optional(
      t.Union([t.String(), t.Null()], { description: 'Second line of this address.' }),
    ),
    city: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['Astoria'],
        description: 'City of this address.',
      }),
    ),
    postal_code: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['11105-1803'],
        description: 'ZIP or postal code of this address. Required for some countries.',
      }),
    ),
    region: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['NY'],
        description: 'State, county, or region of this address.',
      }),
    ),
    country_code: t.Optional(CountryCodeSchema),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    status: t.Optional(StatusSchema),
  },
  {
    additionalProperties: false,
    title: 'AddressUpdate',
    description: 'Represents an address entity when updating addresses.',
  },
)

export const AdjustmentIdSchema = t.String({
  pattern: '^adj_[a-z\\d]{26}$',
  examples: ['adj_01gya6twkp8y0tv1e19rsgst9m'],
  title: 'Adjustment ID',
  description: 'Unique Paddle ID for this adjustment entity, prefixed with `adj_`.',
})

export const AdjustmentActionSchema = t.UnionEnum(
  [
    'credit',
    'refund',
    'chargeback',
    'chargeback_reverse',
    'chargeback_warning',
    'chargeback_warning_reverse',
    'credit_reverse',
  ],
  {
    title: 'AdjustmentAction',
    description: 'How this adjustment impacts the related transaction.',
    default: undefined,
  },
)

export const AdjustmentTypeSchema = t.UnionEnum(['full', 'partial'], {
  examples: ['partial'],
  title: 'AdjustmentType',
  description:
    'Type of adjustment. Use `full` to adjust the grand total for the related transaction. Include an `items` array when creating a `partial` adjustment. If omitted, defaults to `partial`.',
  default: undefined,
})

export const TransactionIdSchema = t.String({
  pattern: '^txn_[a-z\\d]{26}$',
  examples: ['txn_01h04vsbhqc62t8hmd4z3b578c'],
  title: 'Transaction ID',
  description: 'Unique Paddle ID for this transaction entity, prefixed with `txn_`.',
})

export const SubscriptionIdSchema = t.String({
  pattern: '^sub_[a-z\\d]{26}$',
  examples: ['sub_01h04vsc0qhwtsbsxh3422wjs4'],
  title: 'Subscription ID',
  description: 'Unique Paddle ID for this subscription entity, prefixed with `sub_`.',
})

export const CurrencyCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'Currency code',
    description: 'Supported three-letter ISO 4217 currency code.',
    default: undefined,
  },
)

export const AdjustmentStatusSchema = t.UnionEnum(
  ['pending_approval', 'approved', 'rejected', 'reversed'],
  {
    description:
      "Status of this adjustment. Set automatically by Paddle.\n\nMost refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but some are automatically approved. For sandbox accounts, Paddle automatically approves refunds every ten minutes.\n\nCredit adjustments don't require approval from Paddle, so they're created as `approved`.",
    default: undefined,
  },
)

export const AdjustmentItemIdSchema = t.String({
  pattern: '^adjitm_[a-z\\d]{26}$',
  examples: ['adjitm_01gw4rs4kex0prncwfne87ft8x'],
  title: 'Adjustment item ID',
  description: 'Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.',
})

export const TransactionItemIdSchema = t.String({
  pattern: '^txnitm_[a-z\\d]{26}$',
  examples: ['txnitm_01gm302t81w94gyjpjpqypkzkf'],
  title: 'Transaction item ID',
  description:
    'Unique Paddle ID for this transaction item, prefixed with `txnitm_`. Used when working with [adjustments](https://developer.paddle.com/build/transactions/create-transaction-adjustments).',
})

export const AdjustmentItemTypeSchema = t.UnionEnum(['full', 'partial', 'tax', 'proration'], {
  examples: ['full'],
  title: 'AdjustmentItemType',
  description:
    'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
  default: undefined,
})

export const TimestampSchema = t.Date({
  examples: ['2024-10-12T07:20:50.52Z'],
  title: 'Timestamp',
  description: 'RFC 3339 datetime string.',
})

export const TimePeriodSchema = t.Object(
  { starts_at: TimestampSchema, ends_at: TimestampSchema },
  { title: 'Time period' },
)

export const TransactionItemProrationSchema = t.Object(
  {
    rate: t.String({ description: 'Rate used to calculate proration.' }),
    billing_period: TimePeriodSchema,
  },
  {
    title: 'Proration',
    description:
      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
    readOnly: true,
  },
)

export const AdjustmentItemTotalsSchema = t.Object(
  {
    subtotal: t.Readonly(
      t.String({
        examples: ['15000'],
        description: 'Amount multiplied by quantity.',
        readOnly: true,
      }),
    ),
    tax: t.Readonly(
      t.String({ examples: ['1500'], description: 'Total tax on the subtotal.', readOnly: true }),
    ),
    total: t.Readonly(
      t.String({ examples: ['16500'], description: 'Total after tax.', readOnly: true }),
    ),
  },
  {
    title: 'Adjustment item totals',
    description: 'Breakdown of the total for an adjustment item.',
    readOnly: true,
  },
)

export const AdjustmentTotalsSchema = t.Object(
  {
    subtotal: t.Readonly(
      t.String({
        examples: ['15000'],
        description: 'Total before tax. For tax adjustments, the value is 0.',
        readOnly: true,
      }),
    ),
    tax: t.Readonly(
      t.String({ examples: ['1500'], description: 'Total tax on the subtotal.', readOnly: true }),
    ),
    total: t.Readonly(
      t.String({ examples: ['16500'], description: 'Total after tax.', readOnly: true }),
    ),
    fee: t.Readonly(
      t.String({
        examples: ['300'],
        description: 'Total fee taken by Paddle for this adjustment.',
        readOnly: true,
      }),
    ),
    retained_fee: t.ReadonlyOptional(
      t.String({
        examples: ['300'],
        description: 'Paddle fees retained for this adjustment.',
        readOnly: true,
      }),
    ),
    earnings: t.Readonly(
      t.String({
        examples: ['14700'],
        description:
          'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.',
        readOnly: true,
      }),
    ),
    currency_code: t.Readonly(CurrencyCodeSchema),
  },
  {
    title: 'AdjustmentTotals',
    description: 'Breakdown of the total for an adjustment.',
    readOnly: true,
  },
)

export const CurrencyCodeChargebackSchema = t.UnionEnum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'], {
  title: 'Currency code (chargebacks)',
  description: 'Three-letter ISO 4217 currency code for chargeback fees.',
  default: undefined,
})

export const AdjustmentPayoutTotalsChargebackFeeOriginalSchema = t.Object({
  amount: t.String({
    examples: ['1500'],
    description: 'Fee amount for this chargeback in the original currency.',
  }),
  currency_code: CurrencyCodeChargebackSchema,
})

export const AdjustmentPayoutTotalsChargebackFeeSchema = t.Object({
  amount: t.String({
    examples: ['1680'],
    description: 'Chargeback fee converted into the payout currency.',
  }),
  original: t.Union([AdjustmentPayoutTotalsChargebackFeeOriginalSchema, t.Null()], {
    description:
      'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
  }),
})

export const CurrencyCodePayoutSchema = t.UnionEnum(
  ['AUD', 'CAD', 'CHF', 'CNY', 'CZK', 'DKK', 'EUR', 'GBP', 'HUF', 'PLN', 'SEK', 'USD', 'ZAR'],
  {
    title: 'Currency code (payouts)',
    description: 'Supported three-letter ISO 4217 currency code for payouts from Paddle.',
    default: undefined,
  },
)

export const AdjustmentPayoutTotalsSchema = t.Object(
  {
    subtotal: t.String({
      examples: ['15000'],
      description: 'Adjustment total before tax and fees.',
    }),
    tax: t.String({ examples: ['1500'], description: 'Total tax on the adjustment subtotal.' }),
    total: t.String({ examples: ['16500'], description: 'Adjustment total after tax.' }),
    fee: t.String({ examples: ['300'], description: 'Adjusted Paddle fee.' }),
    retained_fee: t.Readonly(
      t.String({
        examples: ['300'],
        description: 'Paddle fees retained for this adjustment.',
        readOnly: true,
      }),
    ),
    chargeback_fee: t.Optional(AdjustmentPayoutTotalsChargebackFeeSchema),
    earnings: t.String({
      examples: ['15120'],
      description: 'Adjusted payout earnings. This is the adjustment total plus adjusted fees.',
    }),
    currency_code: CurrencyCodePayoutSchema,
  },
  {
    title: 'Payout totals (adjustment)',
    description: 'Breakdown of how this adjustment affects your payout balance.',
  },
)

export const AdjustmentTaxRatesUsedItemTotalsSchema = t.Object(
  {
    subtotal: t.Readonly(
      t.String({
        examples: ['15000'],
        description: 'Total before tax. For tax adjustments, the value is 0.',
        readOnly: true,
      }),
    ),
    tax: t.Readonly(
      t.String({ examples: ['1500'], description: 'Total tax on the subtotal.', readOnly: true }),
    ),
    total: t.Readonly(
      t.String({ examples: ['16500'], description: 'Total after tax.', readOnly: true }),
    ),
  },
  {
    title: 'AdjustmentTaxRateUsedTotals',
    description: 'Calculated totals for the tax applied to this adjustment.',
    readOnly: true,
  },
)

export const AdjustmentTaxRatesUsedSchema = t.Object(
  {
    tax_rate: t.Readonly(
      t.String({
        examples: ['0.2'],
        description: 'Rate used to calculate tax for this adjustment.',
        readOnly: true,
      }),
    ),
    totals: t.Readonly(AdjustmentTaxRatesUsedItemTotalsSchema),
  },
  { title: 'AdjustmentTaxRateUsed', description: 'List of tax rates applied for this adjustment.' },
)

export const AdjustmentSchema = t.Object(
  {
    id: t.Readonly(AdjustmentIdSchema),
    action: AdjustmentActionSchema,
    type: AdjustmentTypeSchema,
    transaction_id: TransactionIdSchema,
    subscription_id: t.Readonly(
      t.Union([SubscriptionIdSchema, t.Null()], {
        description:
          'Paddle ID for the subscription related to this adjustment, prefixed with `sub_`.\nSet automatically by Paddle based on the `subscription_id` of the related transaction.',
        readOnly: true,
      }),
    ),
    customer_id: t.Readonly(CustomerIdSchema),
    reason: t.String({
      description:
        'Why this adjustment was created. Appears in the Paddle dashboard. Retained for record-keeping purposes.',
    }),
    credit_applied_to_balance: t.ReadonlyOptional(
      t.Union([t.Boolean(), t.Null()], {
        description:
          "Whether this adjustment was applied to the related customer's credit balance. Only returned for `credit` adjustments.",
        readOnly: true,
      }),
    ),
    currency_code: t.Readonly(CurrencyCodeSchema),
    status: t.Readonly(AdjustmentStatusSchema),
    items: t.Array(
      t.Object({
        id: t.Readonly(AdjustmentItemIdSchema),
        item_id: TransactionItemIdSchema,
        type: AdjustmentItemTypeSchema,
        amount: t.Union([t.String(), t.Null()], {
          description:
            'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
        }),
        proration: t.Readonly(
          t.Union([TransactionItemProrationSchema, t.Null()], {
            description: 'How proration was calculated for this adjustment item.',
            readOnly: true,
          }),
        ),
        totals: t.Readonly(AdjustmentItemTotalsSchema),
      }),
      {
        minItems: 1,
        maxItems: 100,
        description:
          'List of items on this adjustment. Required if `type` is not populated or set to `partial`.',
      },
    ),
    totals: t.Readonly(AdjustmentTotalsSchema),
    payout_totals: t.Readonly(
      t.Union([AdjustmentPayoutTotalsSchema, t.Null()], {
        description: 'Breakdown of how this adjustment affects your payout balance.',
        readOnly: true,
      }),
    ),
    tax_rates_used: t.Readonly(t.Array(AdjustmentTaxRatesUsedSchema, { readOnly: true })),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
  },
  { title: 'Adjustment', description: 'Represents an adjustment entity.' },
)

export const AdjustmentItemSchema = t.Object(
  {
    item_id: TransactionItemIdSchema,
    type: AdjustmentItemTypeSchema,
    amount: t.Union([t.String(), t.Null()], {
      description:
        'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
    }),
    proration: t.Readonly(
      t.Union([TransactionItemProrationSchema, t.Null()], {
        description: 'How proration was calculated for this adjustment item.',
        readOnly: true,
      }),
    ),
    totals: t.Readonly(AdjustmentItemTotalsSchema),
  },
  { title: 'Adjustment item' },
)

export const AdjustmentActionQuerySchema = t.UnionEnum(
  [
    'credit',
    'refund',
    'chargeback',
    'chargeback_reverse',
    'chargeback_warning',
    'chargeback_warning_reverse',
    'credit_reverse',
  ],
  {
    title: 'AdjustmentActionQuery',
    description: 'How this adjustment impacts the related transaction.',
    default: undefined,
  },
)

export const AdjustmentStatusQuerySchema = t.UnionEnum(
  ['pending_approval', 'approved', 'rejected', 'reversed'],
  {
    description:
      'Return entities that match the specified status. Use a comma-separated list to specify multiple status values.',
    default: undefined,
  },
)

export const AdjustmentTaxModeSchema = t.UnionEnum(['external', 'internal'], {
  title: 'Adjustment Tax mode',
  description:
    'Whether the amounts to be adjusted are inclusive or exclusive of tax. If `internal`, adjusted amounts are considered to be inclusive of tax. If `external`, Paddle calculates the tax and adds it to the amounts provided.\n\nOnly valid for adjustments where the `type` is `partial`.\n\nIf omitted, defaults to `internal`.',
  writeOnly: true,
  default: undefined,
})

export const AdjustmentItemCreateSchema = t.Object(
  {
    item_id: TransactionItemIdSchema,
    type: AdjustmentItemTypeSchema,
    amount: t.Optional(
      t.Union([t.String(), t.Null()], {
        description:
          'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
      }),
    ),
  },
  { title: 'Adjustment item create' },
)

export const AdjustmentCreateSchema = t.Object(
  {
    action: AdjustmentActionSchema,
    type: t.Optional(AdjustmentTypeSchema),
    tax_mode: t.Optional(AdjustmentTaxModeSchema),
    transaction_id: TransactionIdSchema,
    reason: t.String({
      pattern: '.*\\S.*',
      description:
        'Why this adjustment was created. Appears in the Paddle dashboard. Retained for recordkeeping purposes.',
    }),
    items: t.Optional(
      t.Union([t.Array(AdjustmentItemCreateSchema), t.Null()], {
        description:
          'List of transaction items to adjust. Required if `type` is not populated or set to `partial`.',
      }),
    ),
  },
  {
    title: 'AdjustmentCreate',
    description: 'Represents an adjustment entity when creating adjustments.',
  },
)

export const DispositionSchema = t.UnionEnum(['attachment', 'inline'], {
  title: 'Disposition',
  default: undefined,
})

export const AdjustmentCreditNotePdfSchema = t.Object(
  { url: t.String({ description: 'URL of the requested resource.' }) },
  { title: 'Adjustment credit note PDF' },
)

export const ImageUrlSchema = t.String({
  format: 'uri',
  minLength: 1,
  title: 'Image Url',
  description: 'A URL to an image.',
})

export const BalanceCurrencyCodeSchema = t.UnionEnum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'], {
  title: 'Currency code (balance)',
  description: 'Supported three-letter ISO 4217 currency code for balance currencies.',
  default: undefined,
})

export const BalanceCurrencySchema = t.Object(
  {
    primary: t.Readonly(BalanceCurrencyCodeSchema),
    preferred: BalanceCurrencyCodeSchema,
    enabled: t.Readonly(
      t.Array(BalanceCurrencyCodeSchema, {
        description:
          'Currencies that are enabled to hold a balance for this account. Set by Paddle.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Balance currency settings',
    description: 'Represents the balance currency settings for your account.',
  },
)

export const BalanceCurrencyUpdateSchema = t.Object(
  { preferred: t.Optional(BalanceCurrencyCodeSchema) },
  {
    additionalProperties: false,
    title: 'Balance currency settings (update)',
    description: 'Represents the balance currency settings for your account when updating them.',
  },
)

export const CheckoutDomainHostSchema = t.String({
  format: 'hostname',
  examples: ['example.com'],
  description: 'Checkout domain name.',
})

export const BusinessIdSchema = t.String({
  pattern: '^biz_[a-z\\d]{26}$',
  examples: ['biz_01grrebrzaee2qj2fqqhmcyzaj'],
  title: 'Business ID',
  description: 'Unique Paddle ID for this business entity, prefixed with `biz_`.',
})

export const ContactsCreateSchema = t.Object({ name: t.Optional(NameSchema), email: EmailSchema })

export const BusinessCreateSchema = t.Object(
  {
    id: t.ReadonlyOptional(BusinessIdSchema),
    name: NameSchema,
    company_number: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['123456789'],
        description: 'Company number for this business.',
      }),
    ),
    tax_identifier: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['AB0123456789'],
        description: 'Tax or VAT Number for this business.',
      }),
    ),
    contacts: t.Optional(
      t.Union([t.Array(ContactsCreateSchema), t.Null()], {
        description:
          'List of contacts related to this business, typically used for sending invoices.',
      }),
    ),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    import_meta: t.Optional(
      t.Union([ImportMetaSchema, t.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'BusinessCreate',
    description: 'Represents a business entity when creating businesses.',
  },
)

export const BusinessContactsItemSchema = t.Object({ name: NameSchema, email: EmailSchema })

export const BusinessSchema = t.Object(
  {
    id: t.Readonly(BusinessIdSchema),
    customer_id: t.Readonly(CustomerIdSchema),
    name: NameSchema,
    company_number: t.Union([t.String(), t.Null()], {
      examples: ['123456789'],
      description: 'Company number for this business.',
    }),
    tax_identifier: t.Union([t.String(), t.Null()], {
      examples: ['AB0123456789'],
      description: 'Tax or VAT Number for this business.',
    }),
    status: StatusSchema,
    contacts: t.Array(BusinessContactsItemSchema, {
      maxItems: 100,
      uniqueItems: true,
      description:
        'List of contacts related to this business, typically used for sending invoices.',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
  },
  { title: 'Business', description: 'Represents a business entity.' },
)

export const BusinessUpdateSchema = t.Object(
  {
    name: t.Optional(NameSchema),
    company_number: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['123456789'],
        description: 'Company number for this business.',
      }),
    ),
    tax_identifier: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['AB0123456789'],
        description: 'Tax or VAT Number for this business.',
      }),
    ),
    status: t.Optional(StatusSchema),
    contacts: t.Optional(
      t.Union([t.Array(ContactsCreateSchema), t.Null()], {
        description:
          'List of contacts related to this business, typically used for sending invoices.',
      }),
    ),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'BusinessUpdate',
    description: 'Represents a business entity when updating businesses.',
  },
)

export const PriceNameSchema = t.String({
  minLength: 1,
  maxLength: 150,
  title: 'Price Name',
  description:
    'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
})

export const EventIdSchema = t.String({
  pattern: '^evt_[a-z\\d]{26}$',
  examples: ['evt_01gks14ge726w50ch2tmaw2a1x'],
  title: 'Event ID',
  description: 'Unique Paddle ID for this event, prefixed with `evt_`.',
  readOnly: true,
})

export const PaymentMethodIdSchema = t.String({
  pattern: '^paymtd_[a-z\\d]{26}$',
  examples: ['paymtd_01hkm9xwqpbbpr1ksmvg3sx3v1'],
  title: 'Payment Method ID',
  description: 'Unique Paddle ID for this payment method entity, prefixed with `paymtd_`.',
})

export const ClientTokenIdSchema = t.String({
  pattern: '^ctkn_[a-z\\d]{26}$',
  examples: ['ctkn_01ghbkd0frb9k95cnhwd1bxpvk'],
  title: 'ClientTokenID',
  description: 'Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`.',
})

export const ClientTokenTokenSchema = t.String({
  title: 'ClientTokenToken',
  description:
    'A client-side token, prefixed with `test` or `live` depending on the environment of your account.  Pass as the `token` parameter when initializing Paddle.js to authenticate.',
})

export const ClientTokenNameSchema = t.String({
  minLength: 1,
  maxLength: 150,
  title: 'ClientTokenName',
  description: 'Short name of this client-side token. Typically unique and human-identifiable.',
})

export const ClientTokenDescriptionSchema = t.String({
  minLength: 1,
  maxLength: 500,
  title: 'ClientTokenDescription',
  description:
    "Short description of this client-side token. Typically gives details about what the token is used for and where it's used.",
})

export const ClientTokenStatusSchema = t.UnionEnum(['active', 'revoked'], {
  title: 'ClientTokenStatus',
  description: 'Status of this client-side token.',
  default: undefined,
})

export const TaxCategorySchema = t.UnionEnum(
  [
    'digital-goods',
    'ebooks',
    'implementation-services',
    'professional-services',
    'saas',
    'software-programming-services',
    'standard',
    'training-services',
    'website-hosting',
  ],
  {
    title: 'Tax category',
    description:
      'Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.',
    default: undefined,
  },
)

export const DiscountIdSchema = t.String({
  pattern: '^dsc_[a-z\\d]{26}$',
  examples: ['dsc_01gv5kpg05xp104ek2fmgjwttf'],
  title: 'Discount ID',
  description: 'Unique Paddle ID for this discount, prefixed with `dsc_`.',
})

export const DiscountStatusSchema = t.UnionEnum(['active', 'archived'], {
  description: 'Whether this entity can be used in Paddle.',
  default: undefined,
})

export const DiscountCodeSchema = t.String({
  pattern: '^[a-zA-Z0-9]{1,32}$',
  minLength: 1,
  maxLength: 32,
  title: 'Discount code',
  description:
    'Unique code that customers can use to apply this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.',
})

export const DiscountTypeSchema = t.UnionEnum(['flat', 'flat_per_seat', 'percentage'], {
  title: 'DiscountType',
  description:
    'Type of discount. Determines how this discount impacts the checkout or transaction total.',
  default: undefined,
})

export const DiscountRestrictToSchema = t.String({ pattern: '^(pri|pro)_[a-z\\d]{26}$' })

export const DiscountModeSchema = t.UnionEnum(['standard', 'custom'], {
  title: 'DiscountMode',
  description:
    'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
  default: undefined,
})

export const DiscountGroupIdSchema = t.String({
  pattern: '^dsg_[a-z\\d]{26}$',
  examples: ['dsg_01js2gqehzccfkywgx1jk2mtsp'],
  title: 'Discount Group ID',
  description: 'Unique Paddle ID for this discount group, prefixed with `dsg_`.',
})

export const PublicTransactionOriginSchema = t.UnionEnum(
  [
    'api',
    'subscription_charge',
    'subscription_payment_method_change',
    'subscription_recurring',
    'subscription_update',
    'web',
  ],
  { default: undefined },
)

export const TransactionOriginSchema = PublicTransactionOriginSchema

export const CollectionModeSchema = t.UnionEnum(['automatic', 'manual'], {
  title: 'Collection mode',
  description: 'How payment is collected. `automatic` for checkout, `manual` for invoices.',
  default: undefined,
})

export const DurationIntervalSchema = t.UnionEnum(['day', 'week', 'month', 'year'], {
  default: undefined,
})

export const DurationSchema = t.Object(
  {
    interval: DurationIntervalSchema,
    frequency: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Amount of time.' }),
  },
  { title: 'Duration' },
)

export const BillingDetailsSchema = t.Object(
  {
    enable_checkout: t.Boolean({
      description:
        'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
      default: false,
    }),
    purchase_order_number: t.String({
      maxLength: 100,
      description: 'Customer purchase order number. Appears on invoice documents.',
    }),
    additional_information: t.Union([t.String(), t.Null()], {
      description:
        'Notes or other information to include on this invoice. Appears on invoice documents.',
    }),
    payment_terms: DurationSchema,
  },
  {
    title: 'Billing details',
    description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
  },
)

export const PriceIdSchema = t.String({
  pattern: '^pri_[a-z\\d]{26}$',
  examples: ['pri_01gsz8z1q1n00f12qt82y31smh'],
  title: 'Price ID',
  description: 'Unique Paddle ID for this price, prefixed with `pri_`.',
})

export const ProductIdSchema = t.String({
  pattern: '^pro_[a-z\\d]{26}$',
  examples: ['pro_01gsz97mq9pa4fkyy0wqenepkz'],
  title: 'Product ID',
  description: 'Unique Paddle ID for this product, prefixed with `pro_`.',
})

export const CatalogTypeSchema = t.UnionEnum(['custom', 'standard'], {
  title: 'CatalogType',
  description:
    'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
  default: undefined,
})

export const PriceRequiresPaymentMethodSchema = t.Boolean({
  title: 'Price Requires Payment Method',
  description:
    'Whether this price requires a payment method (`true`) or not (`false`) when trialing. If `false`, customers can sign up for subscription without entering their payment details, often referred to as a "cardless trial."',
})

export const MoneyOptionalCurrencySchema = t.Object(
  {
    amount: t.String({
      description:
        'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
    }),
    currency_code: t.Optional(CurrencyCodeSchema),
  },
  {
    title: 'Money with optional currency',
    description:
      'A representation of monetary value unformatted in the lowest denomination with optional currency code.',
  },
)

export const PriceTrialUnitPriceOverrideSchema = t.Object(
  {
    country_codes: t.Array(CountryCodeSchema, {
      minItems: 1,
      uniqueItems: true,
      description:
        'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
    }),
    unit_price: MoneyOptionalCurrencySchema,
  },
  {
    additionalProperties: false,
    title: 'Unit price trial override',
    description:
      'Override price for the trial period. Customers located in the listed countries are charged the override price during the trial.',
  },
)

export const PriceTrialDurationSchema = t.Object(
  {
    interval: DurationIntervalSchema,
    frequency: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Amount of time.' }),
    requires_payment_method: PriceRequiresPaymentMethodSchema,
    unit_price: t.Optional(
      t.Union([MoneyOptionalCurrencySchema, t.Null()], {
        description:
          'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
      }),
    ),
    unit_price_overrides: t.Optional(
      t.Array(PriceTrialUnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
      }),
    ),
  },
  { title: 'Price Trial Duration' },
)

export const TaxModeSchema = t.UnionEnum(['account_setting', 'external', 'internal', 'location'], {
  title: 'Tax mode',
  description: 'How tax is calculated for this price.',
  default: undefined,
})

export const MoneySchema = t.Object(
  {
    amount: t.String({
      description:
        'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
    }),
    currency_code: CurrencyCodeSchema,
  },
  {
    title: 'Money',
    description:
      'A base representation of monetary value unformatted in the lowest denomination with currency code.',
  },
)

export const UnitPriceOverrideSchema = t.Object(
  {
    country_codes: t.Array(CountryCodeSchema, {
      minItems: 1,
      uniqueItems: true,
      description:
        'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
    }),
    unit_price: MoneySchema,
  },
  { additionalProperties: false, title: 'Unit price override' },
)

export const PriceQuantitySchema = t.Object(
  {
    minimum: t.Integer({
      minimum: 1,
      maximum: 999999999,
      examples: [1],
      description:
        'Minimum quantity of the product related to this price that can be bought. Required if `maximum` set.',
      default: 1,
    }),
    maximum: t.Integer({
      minimum: 1,
      maximum: 999999999,
      examples: [100],
      description:
        'Maximum quantity of the product related to this price that can be bought. Required if `minimum` set. Must be greater than or equal to the `minimum` value.',
      default: 100,
    }),
  },
  { examples: [{ minimum: 1, maximum: 100 }], title: 'price_quantity' },
)

export const TotalsSchema = t.Object(
  {
    subtotal: t.Readonly(
      t.String({
        examples: ['15000'],
        description:
          'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
        readOnly: true,
      }),
    ),
    discount: t.Readonly(
      t.String({
        examples: ['0'],
        description:
          'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
        readOnly: true,
      }),
    ),
    tax: t.Readonly(
      t.String({ examples: ['1500'], description: 'Total tax on the subtotal.', readOnly: true }),
    ),
    total: t.Readonly(
      t.String({
        examples: ['16500'],
        description: 'Total after discount and tax.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Totals',
    description:
      'Breakdown of a charge in the lowest denomination of a currency (e.g. cents for USD).',
    readOnly: true,
  },
)

export const TransactionDetailsTaxRatesUsedItemSchema = t.Object({
  tax_rate: t.Readonly(
    t.String({
      examples: ['0.2'],
      description: 'Rate used to calculate tax for this transaction.',
      readOnly: true,
    }),
  ),
  totals: TotalsSchema,
})

export const TransactionTotalsSchema = t.Object(
  {
    subtotal: t.Readonly(
      t.String({
        examples: ['15000'],
        description:
          'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
        readOnly: true,
      }),
    ),
    discount: t.Readonly(
      t.String({
        examples: ['0'],
        description:
          'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
        readOnly: true,
      }),
    ),
    tax: t.Readonly(
      t.String({ examples: ['1500'], description: 'Total tax on the subtotal.', readOnly: true }),
    ),
    total: t.Readonly(
      t.String({
        examples: ['16500'],
        description: 'Total after discount and tax.',
        readOnly: true,
      }),
    ),
    credit: t.String({
      examples: ['0'],
      description:
        "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
    }),
    credit_to_balance: t.String({
      examples: ['0'],
      description:
        'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
    }),
    balance: t.String({
      examples: ['16500'],
      description: 'Total due on a transaction after credits and any payments.',
    }),
    grand_total: t.String({
      examples: ['16500'],
      description: 'Total due on a transaction after credits but before any payments.',
    }),
    grand_total_tax: t.Readonly(
      t.String({
        examples: ['83'],
        description:
          'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
        readOnly: true,
      }),
    ),
    fee: t.Union([t.String(), t.Null()], {
      examples: ['825'],
      description:
        'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
    }),
    earnings: t.Union([t.String(), t.Null()], {
      examples: ['15675'],
      description:
        'Total earnings for this transaction. This is the total minus the Paddle fee. `null` until the transaction is `completed` and the fee is processed.',
    }),
    currency_code: CurrencyCodeSchema,
  },
  {
    description:
      'Breakdown of the total for a transaction. These numbers can be negative when dealing with subscription updates that result in credit.',
  },
)

export const TransactionTotalsAdjustedSchema = t.Object(
  {
    subtotal: t.String({
      examples: ['15000'],
      description:
        'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
    }),
    tax: t.String({ examples: ['1500'], description: 'Total tax on the subtotal.' }),
    total: t.String({ examples: ['16500'], description: 'Total after tax.' }),
    grand_total: t.String({
      examples: ['16500'],
      description: 'Total due after credits but before any payments.',
    }),
    grand_total_tax: t.Readonly(
      t.String({
        examples: ['83'],
        description:
          'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
        readOnly: true,
      }),
    ),
    fee: t.Union([t.String(), t.Null()], {
      examples: ['825'],
      description:
        'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
    }),
    retained_fee: t.Readonly(
      t.String({
        examples: ['300'],
        description: 'Total Paddle fees retained for this adjustment.',
        readOnly: true,
      }),
    ),
    earnings: t.Union([t.String(), t.Null()], {
      examples: ['15675'],
      description:
        'Total earnings for this transaction. This is the total minus the fee.\n`null` until the transaction is `completed` and the fee is processed.',
    }),
    currency_code: CurrencyCodeSchema,
  },
  {
    title: 'Transaction totals (adjusted)',
    description: 'Breakdown of the totals for a transaction after adjustments.',
    readOnly: true,
  },
)

export const CurrencyExchangeRateSchema = t.String({
  examples: ['1.0513135'],
  title: 'currency_exchange_rate',
  description:
    'Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.',
})

export const TransactionPayoutTotalsSchema = t.Object(
  {
    subtotal: t.String({ examples: ['15000'], description: 'Total before tax and fees.' }),
    discount: t.String({
      examples: ['0'],
      description:
        'Total discount as a result of any discounts applied.\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
    }),
    tax: t.String({ examples: ['1500'], description: 'Total tax on the subtotal.' }),
    total: t.String({ examples: ['16500'], description: 'Total after tax.' }),
    credit: t.String({
      examples: ['0'],
      description:
        "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
    }),
    credit_to_balance: t.String({
      examples: ['0'],
      description:
        'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
    }),
    balance: t.String({
      examples: ['16500'],
      description: 'Total due on a transaction after credits and any payments.',
    }),
    grand_total: t.String({
      examples: ['16500'],
      description: 'Total due on a transaction after credits but before any payments.',
    }),
    grand_total_tax: t.Readonly(
      t.String({
        examples: ['83'],
        description:
          'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
        readOnly: true,
      }),
    ),
    fee: t.String({ examples: ['825'], description: 'Total fee taken by Paddle for this payout.' }),
    earnings: t.String({
      examples: ['15675'],
      description: 'Total earnings for this payout. This is the subtotal minus the Paddle fee.',
    }),
    currency_code: CurrencyCodePayoutSchema,
    exchange_rate: CurrencyExchangeRateSchema,
    fee_rate: t.String({
      examples: ['0.05'],
      description: 'Paddle fee rate that was applied to this transaction.',
    }),
  },
  {
    title: 'Transaction payout totals',
    description:
      'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
    readOnly: true,
  },
)

export const TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema = t.Object(
  {
    amount: t.String({
      examples: ['1500'],
      description: 'Fee amount for this chargeback in the original currency.',
    }),
    currency_code: CurrencyCodeChargebackSchema,
  },
  {
    description:
      'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
  },
)

export const TransactionPayoutTotalsAdjustedChargebackFeeSchema = t.Object(
  {
    amount: t.String({
      examples: ['1680'],
      description: 'Chargeback fee converted into the payout currency.',
    }),
    original: t.Union([TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema, t.Null()], {
      description:
        'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
    }),
  },
  { description: 'Details of any chargeback fees incurred for this transaction.' },
)

export const TransactionPayoutTotalsAdjustedSchema = t.Object(
  {
    subtotal: t.String({ examples: ['15000'], description: 'Total before tax and fees.' }),
    tax: t.String({ examples: ['1500'], description: 'Total tax on the subtotal.' }),
    total: t.String({ examples: ['16500'], description: 'Total after tax.' }),
    fee: t.String({ examples: ['825'], description: 'Total fee taken by Paddle for this payout.' }),
    retained_fee: t.Readonly(
      t.String({
        examples: ['300'],
        description: 'Paddle fees retained for this adjustment.',
        readOnly: true,
      }),
    ),
    chargeback_fee: TransactionPayoutTotalsAdjustedChargebackFeeSchema,
    earnings: t.String({
      examples: ['15675'],
      description: 'Total earnings for this payout. This is the subtotal minus the fee.',
    }),
    currency_code: CurrencyCodePayoutSchema,
    exchange_rate: CurrencyExchangeRateSchema,
  },
  {
    title: 'Transaction payout totals (adjusted)',
    description:
      'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
    readOnly: true,
  },
)

export const ProductNameSchema = t.String({
  minLength: 1,
  maxLength: 200,
  title: 'Product Name',
  description: 'Name of this product.',
})

export const EmptyStringSchema = t.String({ minLength: 0, maxLength: 0, title: 'Empty String' })

export const ProductSchema = t.Object(
  {
    id: t.Readonly(ProductIdSchema),
    name: ProductNameSchema,
    description: t.Union([t.String(), t.Null()], {
      description: 'Short description for this product.',
    }),
    type: CatalogTypeSchema,
    tax_category: TaxCategorySchema,
    image_url: t.Union([ImageUrlSchema, t.Null(), EmptyStringSchema], {
      description:
        'Image for this product. Included in the checkout and on some customer documents.',
    }),
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    status: StatusSchema,
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
  },
  { title: 'Product', description: 'Represents a product entity.' },
)

export const PaymentAttemptStatusSchema = t.UnionEnum(
  [
    'authorized',
    'authorized_flagged',
    'canceled',
    'captured',
    'error',
    'action_required',
    'pending_no_action_required',
    'created',
    'unknown',
    'dropped',
  ],
  { description: 'Status of this payment attempt.', readOnly: true, default: undefined },
)

export const ErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'Error code',
    description:
      'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
    default: undefined,
  },
)

export const TransactionPaymentMethodTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'PaymentMethodType',
    description: 'Type of payment method used for this payment attempt.',
    default: undefined,
  },
)

export const KoreaLocalUnderlyingPaymentMethodTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'Korean market underlying payment method type',
    description:
      'Type of Korean payment method used to pay. Deprecated - use top-level type objects instead.',
    readOnly: true,
    deprecated: true,
    default: undefined,
  },
)

export const KoreaLocalUnderlyingDetailsSchema = t.Object(
  { type: t.Readonly(KoreaLocalUnderlyingPaymentMethodTypeSchema) },
  {
    title: 'Korean market underlying details',
    description:
      'Information about the Korean payment method used to pay. `null` unless the type is `korea_local`. Deprecated - use top-level type objects instead.',
    deprecated: true,
  },
)

export const UnderlyingDetailsSchema = t.Object(
  {
    korea_local: t.Readonly(
      t.Union([KoreaLocalUnderlyingDetailsSchema, t.Null()], { readOnly: true }),
    ),
  },
  {
    title: 'PaymentMethodUnderlyingDetails',
    description:
      'Information about the underlying payment method used to pay. Populated for payment methods that offer multiple payment options, like `korea_local`. Deprecated - use top-level type objects instead.',
    deprecated: true,
  },
)

export const SouthKoreaLocalCardTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'SouthKoreaLocalCardType',
    description: 'Type of Korean credit or debit card used to pay.',
    default: undefined,
  },
)

export const CardLast4Schema = t.String({
  examples: ['4242'],
  title: 'Card Last Four',
  description: 'Last four digits of the card used to pay.',
})

export const SouthKoreaLocalCardSchema = t.Object(
  { type: t.Optional(SouthKoreaLocalCardTypeSchema), last4: t.Optional(CardLast4Schema) },
  {
    title: 'SouthKoreaLocalCard',
    description: 'Information about the Korean credit or debit card used to pay.',
  },
)

export const CardTypeSchema = t.UnionEnum(
  [
    'american_express',
    'diners_club',
    'discover',
    'jcb',
    'mada',
    'maestro',
    'mastercard',
    'union_pay',
    'unknown',
    'visa',
  ],
  {
    title: 'CardType',
    description: 'Type of credit or debit card used to pay.',
    default: undefined,
  },
)

export const CardExpiryMonthSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [12],
  title: 'Card Expiry Month',
  description: 'Month of the expiry date of the card used to pay.',
})

export const CardExpiryYearSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [2028],
  title: 'Card Expiry Year',
  description: 'Year of the expiry date of the card used to pay.',
})

export const CardCardholderNameSchema = t.String({
  title: 'Cardholder Name',
  description: 'The name on the card used to pay.',
})

export const CardSchema = t.Object(
  {
    type: CardTypeSchema,
    last4: CardLast4Schema,
    expiry_month: CardExpiryMonthSchema,
    expiry_year: CardExpiryYearSchema,
    cardholder_name: CardCardholderNameSchema,
  },
  { title: 'Card', description: 'Card metadata' },
)

export const TransactionPaypalSchema = t.Object(
  {
    email: t.String({
      examples: ['john.doe@example.com'],
      description: 'Email address associated with the PayPal account.',
    }),
    reference: t.Union([t.String(), t.Null()], {
      description:
        'PayPal billing agreement identifier. Only populated for subscription payments where a billing agreement was created between the customer and PayPal. `null` for one-off PayPal payments.',
    }),
  },
  { title: 'PayPal (transaction)', description: 'PayPal payment attempt metadata' },
)

export const MethodDetailsSchema = t.Object(
  {
    type: TransactionPaymentMethodTypeSchema,
    underlying_details: t.Readonly(
      t.Union([UnderlyingDetailsSchema, t.Null()], { readOnly: true, deprecated: true }),
    ),
    south_korea_local_card: t.Union([SouthKoreaLocalCardSchema, t.Null()], {
      description:
        'Information about the Korean credit or debit card used to pay. `null` unless `type` is `south_korea_local_card`.',
    }),
    card: t.Union([CardSchema, t.Null()], {
      description:
        'Information about the credit or debit card used to pay. `null` unless `type` is `card`.',
    }),
    paypal: t.Union([TransactionPaypalSchema, t.Null()], {
      description:
        'Information about the PayPal account used to pay. `null` unless `type` is `paypal`.',
    }),
  },
  {
    title: 'Method details',
    description: 'Information about the payment method used for a payment attempt.',
  },
)

export const TransactionPaymentAttemptSchema = t.Object(
  {
    payment_attempt_id: t.String({
      examples: ['497f776b-851d-4ebf-89ab-8ba0f75d2d6a'],
      description: 'UUID for this payment attempt.',
    }),
    stored_payment_method_id: t.String({
      examples: ['7636e781-3969-49f4-9c77-8226232e28a6'],
      description:
        'UUID for the stored payment method used for this payment attempt. Deprecated - use `payment_method_id` instead.',
      deprecated: true,
    }),
    payment_method_id: t.Union([PaymentMethodIdSchema, t.Null()], {
      description:
        'Paddle ID of the payment method used for this payment attempt, prefixed with `paymtd_`.',
    }),
    amount: t.String({
      examples: ['1050'],
      description:
        'Amount for collection in the lowest denomination of a currency (e.g. cents for USD).',
    }),
    status: PaymentAttemptStatusSchema,
    error_code: t.Union([ErrorCodeSchema, t.Null()], {
      description:
        'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
    }),
    method_details: MethodDetailsSchema,
    created_at: CreatedAtSchema,
    captured_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when this payment was captured. `null` if `status` is not `captured`.',
    }),
  },
  { title: 'Transaction payment attempt', readOnly: true },
)

export const TransactionCheckoutSchema = t.Object(
  {
    url: t.Union([t.String(), t.Null()], {
      description:
        'Paddle Checkout URL for this transaction, composed of the URL passed in the request or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
    }),
  },
  {
    title: 'TransactionCheckout',
    description:
      'Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.',
  },
)

export const CustomerPaymentMethodTypeSchema = t.UnionEnum(
  [
    'alipay',
    'apple_pay',
    'blik',
    'card',
    'google_pay',
    'kakao_pay',
    'korea_local',
    'south_korea_local_card',
    'mb_way',
    'naver_pay',
    'payco',
    'paypal',
    'pix',
    'samsung_pay',
    'upi',
    'wechat_pay',
  ],
  {
    title: 'SavedPaymentMethodType',
    description: 'Type of payment method saved.',
    default: undefined,
  },
)

export const CustomerPaymentMethodOriginSchema = t.UnionEnum(
  ['saved_during_purchase', 'subscription', 'subscription_saved_during_purchase'],
  {
    title: 'PaymentMethodOrigin',
    description: 'Describes how this payment method was saved.',
    default: undefined,
  },
)

export const SavedAtSchema = t.Date({
  examples: ['2024-10-12T07:20:50.52Z'],
  title: 'Saved at',
  description:
    'RFC 3339 datetime string of when this entity was saved. Set automatically by Paddle.',
  readOnly: true,
})

export const PaddleIdSchema = t.String({
  pattern: '^[a-z]{3,10}_[a-z\\d]{26}$',
  examples: [
    'txnitm_01gm302t81w94gyjpjpqypkzkf',
    'txn_01h04vsbhqc62t8hmd4z3b578c',
    'sub_01h04vsc0qhwtsbsxh3422wjs4',
    'rep_01h9apkx1d320kpvvfyezr96k0',
    'pro_01gsz97mq9pa4fkyy0wqenepkz',
    'pri_01gsz8z1q1n00f12qt82y31smh',
    'ntfset_01gt21c5pdx9q1e4mh1xrsjjn6',
    'ntflog_01gyfq570sy1nsv2123sbs68kv',
    'ntf_01ghbkd0frb9k95cnhwd1bxpvk',
    'evt_01gks14ge726w50ch2tmaw2a1x',
    'dsc_01gv5kpg05xp104ek2fmgjwttf',
    'ctm_01grnn4zta5a1mf02jjze7y2ys',
    'biz_01grrebrzaee2qj2fqqhmcyzaj',
    'adjitm_01gw4rs4kex0prncwfne87ft8x',
    'adj_01gya6twkp8y0tv1e19rsgst9m',
    'add_01gm302t81w94gyjpjpqypkzkf',
  ],
  title: 'PaddleID',
  description: 'Unique Paddle ID for this entity.',
})

export const ReportStatusSchema = t.UnionEnum(['pending', 'ready', 'failed', 'expired'], {
  title: 'ReportStatus',
  description:
    "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
  readOnly: true,
  default: undefined,
})

export const VerificationTypeSchema = t.UnionEnum(['onboarding', 'domain'], {
  title: 'Verification type',
  description: 'Type of verification.',
  default: undefined,
})

export const SubscriptionDiscountTypeSchema = t.UnionEnum(['recurring', 'one-off'], {
  title: 'SubscriptionDiscountType',
  description: 'Whether this discount applies for multiple billing periods.',
  default: undefined,
})

export const SubscriptionDiscountSchema = t.Object(
  {
    id: DiscountIdSchema,
    starts_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when this discount was first applied. `null` for canceled subscriptions where a discount was redeemed but never applied to a transaction.',
    }),
    ends_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when this discount no longer applies. Where a discount has `maximum_recurring_intervals`, this is the date of the last billing period where this discount applies. `null` where a discount recurs forever.',
    }),
    type: SubscriptionDiscountTypeSchema,
  },
  {
    title: 'SubscriptionDiscountTimePeriod',
    description: 'Details of the discount applied to this subscription.',
  },
)

export const SubscriptionScheduledChangeActionSchema = t.UnionEnum(['cancel', 'pause', 'resume'], {
  title: 'ScheduledChangeAction',
  description: "Kind of change that's scheduled to be applied to this subscription.",
  readOnly: true,
  default: undefined,
})

export const PriceSchema = t.Object(
  {
    id: t.Readonly(PriceIdSchema),
    product_id: ProductIdSchema,
    description: t.String({
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    type: CatalogTypeSchema,
    name: t.Union([PriceNameSchema, t.Null()]),
    billing_cycle: t.Union([DurationSchema, t.Null()], {
      description:
        'How often this price should be charged. `null` if price is non-recurring (one-time).',
    }),
    trial_period: t.Union([PriceTrialDurationSchema, t.Null()], {
      description:
        'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    }),
    tax_mode: TaxModeSchema,
    unit_price: MoneySchema,
    unit_price_overrides: t.Array(UnitPriceOverrideSchema, {
      maxItems: 250,
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
    quantity: PriceQuantitySchema,
    status: StatusSchema,
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
  },
  { title: 'Price', description: 'Represents a price entity.' },
)

export const SubscriptionScheduledChangeSchema = t.Object(
  {
    action: t.Readonly(SubscriptionScheduledChangeActionSchema),
    effective_at: t.Readonly(TimestampSchema),
    resume_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when a paused subscription should resume. Only used for `pause` scheduled changes.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Subscription scheduled change',
    description:
      "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
  },
)

export const SubscriptionManagementUrlsSchema = t.Object(
  {
    update_payment_method: t.Union([t.String(), t.Null()], {
      examples: [
        'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/update-payment-method?token=',
      ],
      description:
        'Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details. `null` for manually-collected subscriptions.',
    }),
    cancel: t.String({
      format: 'uri',
      examples: [
        'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/cancel?token=',
      ],
      description:
        'Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.',
    }),
    view_subscription: t.String({
      format: 'uri',
      examples: [
        'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/view-subscription?token=',
      ],
      description:
        'Link to the page for this subscription in the customer portal, with no form pre-opened. Use to let customers manage the subscription themselves rather than sending them into one specific action.',
    }),
  },
  {
    title: 'Subscription Management Urls',
    description:
      "Customer portal deep links for this subscription.\n\nAuthenticated links are only returned when your API key has Customer portal session (Write) permission. For security, the `token` appended to authenticated links is temporary. You shouldn't store them.",
    readOnly: true,
  },
)

export const ItemSubscriptionStatusSchema = t.UnionEnum(['active', 'inactive', 'trialing'], {
  title: 'SubscriptionItemStatus',
  description: 'Status of this subscription item. Set automatically by Paddle.',
  readOnly: true,
  default: undefined,
})

export const ItemSubscriptionSchema = t.Object(
  {
    status: t.Readonly(ItemSubscriptionStatusSchema),
    quantity: t.Number({ minimum: 1, description: 'Quantity of this item on the subscription.' }),
    recurring: t.Readonly(
      t.Boolean({
        description: 'Whether this is a recurring item. `false` if one-time.',
        readOnly: true,
      }),
    ),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    previously_billed_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description: 'RFC 3339 datetime string of when this item was last billed.',
        readOnly: true,
      }),
    ),
    next_billed_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description: 'RFC 3339 datetime string of when this item is next scheduled to be billed.',
        readOnly: true,
      }),
    ),
    trial_dates: t.Readonly(
      t.Union([TimePeriodSchema, t.Null()], {
        description: 'Trial dates for this item.',
        readOnly: true,
      }),
    ),
    price: t.Readonly(PriceSchema),
    product: t.Readonly(ProductSchema),
  },
  { title: 'Subscription item', description: 'Represents a subscription item.' },
)

export const TransactionPreviewDetailsTaxRatesUsedItemSchema = t.Object({
  tax_rate: t.Readonly(
    t.String({
      examples: ['0.2'],
      description: 'Rate used to calculate tax for this transaction preview.',
      readOnly: true,
    }),
  ),
  totals: TotalsSchema,
})

export const ProductPreviewSchema = t.Object(
  {
    id: t.Readonly(
      t.Union([ProductIdSchema, t.Null()], {
        description:
          'Unique Paddle ID for this product, prefixed with `pro_`.\nThe value is null for custom products being previewed.',
        readOnly: true,
      }),
    ),
    name: ProductNameSchema,
    description: t.Union([t.String(), t.Null()], {
      description: 'Short description for this product.',
    }),
    type: CatalogTypeSchema,
    tax_category: TaxCategorySchema,
    image_url: t.Union([ImageUrlSchema, t.Null(), EmptyStringSchema], {
      description:
        'Image for this product. Included in the checkout and on some customer documents.',
    }),
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    status: StatusSchema,
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
  },
  { title: 'Product preview', description: 'Represents a product (preview) entity.' },
)

export const TransactionPreviewLineItemSchema = t.Object(
  {
    price_id: t.Readonly(
      t.Union([PriceIdSchema, t.Null()], {
        description:
          'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.\nThe value is null for custom prices being previewed.',
        readOnly: true,
      }),
    ),
    quantity: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Quantity of this transaction line item.',
        readOnly: true,
      }),
    ),
    tax_rate: t.Readonly(
      t.String({
        examples: ['0.2'],
        description: 'Rate used to calculate tax for this transaction line item.',
        readOnly: true,
      }),
    ),
    unit_totals: t.Readonly(TotalsSchema),
    totals: t.Readonly(TotalsSchema),
    product: t.Readonly(ProductPreviewSchema),
    proration: t.Union([TransactionItemProrationSchema, t.Null()], {
      description: 'How proration was calculated for this item.',
    }),
  },
  {
    title: 'Transaction line item (preview)',
    description:
      'Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
  },
)

export const TransactionPreviewDetailsSchema = t.Object(
  {
    tax_rates_used: t.Readonly(
      t.Array(TransactionPreviewDetailsTaxRatesUsedItemSchema, {
        description: 'List of tax rates applied to this transaction preview.',
        readOnly: true,
      }),
    ),
    totals: TransactionTotalsSchema,
    line_items: t.Array(TransactionPreviewLineItemSchema, {
      description:
        'Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
    }),
  },
  {
    title: 'Transaction details (preview)',
    description:
      'Calculated totals for a transaction preview, including discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction preview.',
    readOnly: true,
  },
)

export const AdjustmentPreviewSchema = t.Object(
  {
    transaction_id: TransactionIdSchema,
    items: t.Array(AdjustmentItemSchema, {
      maxItems: 100,
      description: 'List of transaction items that this adjustment is for.',
    }),
    totals: AdjustmentTotalsSchema,
  },
  {
    title: 'AdjustmentPreview',
    description: 'Represents an adjustment entity when previewing adjustments.',
  },
)

export const SubscriptionNextTransactionSchema = t.Object(
  {
    billing_period: TimePeriodSchema,
    details: TransactionPreviewDetailsSchema,
    adjustments: t.Array(AdjustmentPreviewSchema, {
      description: 'Preview of adjustments for the next transaction.',
    }),
  },
  {
    title: 'Next transaction',
    description:
      "Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. `null` if the subscription is scheduled to cancel or pause.",
    readOnly: true,
  },
)

export const ImportMetaSubscriptionSchema = t.Object(
  {
    external_id: t.Optional(t.Union([ExternalIdSchema, t.Null()])),
    imported_from: t.String({
      minLength: 1,
      maxLength: 200,
      examples: ['paddle_classic'],
      description: 'Name of the platform or provider where this entity was imported from.',
    }),
  },
  {
    title: 'ImportMetaSubscription',
    description:
      'Import information for the subscription entity. `null` if this entity is not imported.',
  },
)

export const SubscriptionConsentRequirementIdSchema = t.String({
  pattern: '^subconreq_[a-z\\d]{26}$',
  examples: ['subconreq_01gm302t81w94gyjpjpqypkzkf'],
  title: 'Subscription Consent Requirement ID',
  description:
    'Unique Paddle ID for this subscription consent requirement entity, prefixed with `subconreq_`.',
})

export const SubscriptionConsentRequirementTypeSchema = t.UnionEnum(
  ['trial_ending', 'introductory_discount_ending'],
  { description: 'Type of consent required for successful renewal.', default: undefined },
)

export const SubscriptionConsentRequirementStatusSchema = t.UnionEnum(
  ['pending', 'granted', 'voided'],
  { description: 'Status of this consent requirement.', default: undefined },
)

export const SubscriptionConsentRequirementSchema = t.Object(
  {
    id: SubscriptionConsentRequirementIdSchema,
    requirement: SubscriptionConsentRequirementTypeSchema,
    status: SubscriptionConsentRequirementStatusSchema,
    created_at: t.Readonly(CreatedAtSchema),
    consent_period: t.Union([TimePeriodSchema, t.Null()], {
      description:
        'Period during which consent for this subscription can be granted. `null` if there is no `next_billed_at` or the consent requirement does not apply to the current billing period.',
    }),
    granted_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when the customer granted their consent. `null` if not yet granted.',
    }),
    voided_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when consent was voided or no longer required. `null` if not voided.',
    }),
  },
  {
    title: 'SubscriptionConsentRequirement',
    description:
      'Represents a specific condition under which explicit customer consent is, or was, mandated for a subscription renewal.',
  },
)

export const CountryCodeIso3SupportedSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'Country code (3-letter ISO, supported)',
    description:
      "Three-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
    default: undefined,
  },
)

export const CountryCodeIso3NonSupportedSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'Country code (3-letter ISO, unsupported)',
    description:
      "Three-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
    default: undefined,
  },
)

export const CountryCodeIso3Schema = t.Union(
  [CountryCodeIso3SupportedSchema, CountryCodeIso3NonSupportedSchema],
  {
    title: 'Country code (3-letter ISO)',
    description:
      "Three-letter code for the country. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  },
)

export const CheckoutDomainApprovalStatusQuerySchema = t.UnionEnum(
  ['pending_review', 'approved', 'rejected', 'in_review', 'action_required'],
  { description: 'Status filter for listing checkout domains.', default: undefined },
)

export const CheckoutDomainIdSchema = t.String({
  pattern: '^chedom_[a-z\\d]{26}$',
  examples: ['chedom_01kkertpke0gv2t61p1pq8v23x'],
  title: 'Checkout Domain ID',
  description: 'Unique Paddle ID for this checkout domain entity, prefixed with `chedom_`.',
})

export const CheckoutDomainApprovalStatusSchema = t.UnionEnum(
  ['pending_review', 'approved', 'rejected', 'in_review', 'action_required'],
  {
    description:
      'Approval status of this checkout domain. Checkout domains are created as `pending_review`. It can be `pending_review`, `approved`, `rejected`, `in_review`, or `action_required`.',
    default: undefined,
  },
)

export const CheckoutDomainPaymentMethodVerificationStatusSchema = t.UnionEnum(
  ['verified', 'unverified'],
  {
    description: 'Payment method verification status for this checkout domain.',
    default: undefined,
  },
)

export const CheckoutDomainApplePayVerificationSchema = t.Object(
  { status: CheckoutDomainPaymentMethodVerificationStatusSchema },
  { description: 'Apple Pay verification status for this checkout domain.' },
)

export const CheckoutDomainPaymentMethodVerificationSchema = t.Object(
  { apple_pay: CheckoutDomainApplePayVerificationSchema },
  { description: 'Payment method verification status for this checkout domain.' },
)

export const CheckoutDomainSchema = t.Object(
  {
    id: t.Readonly(CheckoutDomainIdSchema),
    domain: CheckoutDomainHostSchema,
    status: CheckoutDomainApprovalStatusSchema,
    payment_method_verification: t.Readonly(CheckoutDomainPaymentMethodVerificationSchema),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
  },
  { title: 'Checkout Domain', description: 'Represents a checkout domain entity.' },
)

export const CheckoutDomainPaymentMethodSchema = t.Literal('apple_pay', {
  description: 'Payment method to verify. Currently only apple_pay is supported.',
})

export const CheckoutDomainVerifyPaymentMethodSchema = t.Object(
  { payment_method: CheckoutDomainPaymentMethodSchema },
  {
    additionalProperties: false,
    title: 'CheckoutDomainVerifyPaymentMethod',
    description: 'Represents a request to verify a payment method for a checkout domain.',
  },
)

export const AudienceOptInSchema = t.UnionEnum(['never', 'choice'], {
  title: 'Audience opt-in',
  description: 'Whether the marketing consent checkbox is shown at checkout.',
  default: undefined,
})

export const CheckoutFeaturesSchema = t.Object(
  {
    discounts_enabled: t.Boolean({
      description: 'Whether customers can enter discount codes at checkout.',
    }),
    audience_opt_in: AudienceOptInSchema,
    saved_payment_methods_enabled: t.Boolean({
      description: 'Whether customers can save payment methods at checkout for future purchases.',
    }),
  },
  {
    title: 'Checkout feature settings',
    description: 'Represents the checkout feature settings for your account.',
  },
)

export const CheckoutFeaturesUpdateSchema = t.Object(
  {
    discounts_enabled: t.Optional(
      t.Boolean({ description: 'Whether customers can enter discount codes at checkout.' }),
    ),
    audience_opt_in: t.Optional(AudienceOptInSchema),
    saved_payment_methods_enabled: t.Optional(
      t.Boolean({
        description: 'Whether customers can save payment methods at checkout for future purchases.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Checkout feature settings (update)',
    description: 'Represents the checkout feature settings for your account when updating them.',
  },
)

export const CheckoutPaymentMethodSettingSchema = t.Object(
  {
    enabled: t.Boolean({
      description:
        'Whether this payment method is enabled for checkout. A payment method is offered at checkout only when `enabled` and `available` are both `true`. The stored preference is returned even while `available` is `false`.',
    }),
    available: t.Readonly(
      t.Boolean({
        description: 'Whether Paddle offers this payment method on your account. Set by Paddle.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Checkout payment method setting',
    description: 'Settings for an individual payment method at checkout.',
  },
)

export const CheckoutPaymentMethodsSchema = t.Object(
  {
    alipay: CheckoutPaymentMethodSettingSchema,
    apple_pay: CheckoutPaymentMethodSettingSchema,
    bancontact: CheckoutPaymentMethodSettingSchema,
    blik: CheckoutPaymentMethodSettingSchema,
    card: CheckoutPaymentMethodSettingSchema,
    google_pay: CheckoutPaymentMethodSettingSchema,
    ideal: CheckoutPaymentMethodSettingSchema,
    kakao_pay: CheckoutPaymentMethodSettingSchema,
    mb_way: CheckoutPaymentMethodSettingSchema,
    naver_pay: CheckoutPaymentMethodSettingSchema,
    payco: CheckoutPaymentMethodSettingSchema,
    paypal: CheckoutPaymentMethodSettingSchema,
    pix: CheckoutPaymentMethodSettingSchema,
    samsung_pay: CheckoutPaymentMethodSettingSchema,
    south_korea_local_card: CheckoutPaymentMethodSettingSchema,
    upi: CheckoutPaymentMethodSettingSchema,
    wechat_pay: CheckoutPaymentMethodSettingSchema,
  },
  {
    title: 'Checkout payment methods',
    description:
      'Settings for each supported payment method. Every supported payment method is always present; new payment methods appear as new keys when Paddle adds them.',
  },
)

export const CheckoutPaymentMethodSettingsSchema = t.Object(
  { payment_methods: CheckoutPaymentMethodsSchema },
  {
    title: 'Checkout payment method settings',
    description: 'Represents the checkout payment method settings for your account.',
  },
)

export const CheckoutPaymentMethodSettingUpdateSchema = t.Object(
  { enabled: t.Boolean({ description: 'Whether this payment method is enabled for checkout.' }) },
  {
    additionalProperties: false,
    title: 'Checkout payment method setting (update)',
    description: 'Settings to update for an individual payment method at checkout.',
  },
)

export const CheckoutPaymentMethodsUpdateSchema = t.Object(
  {
    alipay: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    apple_pay: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    bancontact: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    blik: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    card: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    google_pay: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    ideal: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    kakao_pay: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    mb_way: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    naver_pay: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    payco: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    paypal: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    pix: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    samsung_pay: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    south_korea_local_card: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    upi: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    wechat_pay: t.Optional(CheckoutPaymentMethodSettingUpdateSchema),
  },
  {
    title: 'Checkout payment methods (update)',
    description:
      'Payment methods to update, keyed by payment method. Send only the payment methods that you want to change. Payment methods that you omit keep their current value.',
  },
)

export const CheckoutPaymentMethodSettingsUpdateSchema = t.Object(
  { payment_methods: CheckoutPaymentMethodsUpdateSchema },
  {
    additionalProperties: false,
    title: 'Checkout payment method settings (update)',
    description:
      'Represents the checkout payment method settings for your account when updating them.',
  },
)

export const CheckoutRecoveryDiscountTypeSchema = t.Literal('percentage', {
  title: 'Checkout recovery discount type',
  description: 'Kind of discount offered in a checkout recovery email.',
})

export const CheckoutRecoveryDiscountSchema = t.Object(
  {
    type: CheckoutRecoveryDiscountTypeSchema,
    amount: t.String({
      pattern: '^(100|[1-9][0-9]?)$',
      examples: ['10'],
      description:
        'Percentage taken off the transaction total, as a string containing a whole number from `1` to `100`.\n\n`"10"` means 10%.',
    }),
  },
  {
    additionalProperties: false,
    title: 'Checkout recovery discount',
    description: 'Discount offered in a checkout recovery email.',
  },
)

export const CheckoutRecoverySchema = t.Object(
  {
    enabled: t.Boolean({ description: 'Whether Paddle emails customers who abandon a checkout.' }),
    discount: t.Union([CheckoutRecoveryDiscountSchema, t.Null()], {
      description: 'Discount offered in the recovery email, or `null` when no discount is offered.',
    }),
  },
  {
    additionalProperties: false,
    title: 'Checkout recovery settings',
    description: 'Represents the checkout recovery settings for your account.',
  },
)

export const CheckoutRecoveryDiscountUpdateSchema = t.Object(
  {
    type: CheckoutRecoveryDiscountTypeSchema,
    amount: t.String({
      pattern: '^(100|[1-9][0-9]?)$',
      examples: ['10'],
      description:
        'Percentage taken off the transaction total, as a string containing a whole number from `1` to `100`.\n\n`"10"` means 10%.',
    }),
  },
  {
    additionalProperties: false,
    title: 'Checkout recovery discount (update)',
    description: 'Discount to offer in a checkout recovery email.',
  },
)

export const CheckoutRecoveryUpdateSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether Paddle emails customers who abandon a checkout.' }),
    ),
    discount: t.Optional(
      t.Union([CheckoutRecoveryDiscountUpdateSchema, t.Null()], {
        description: 'Discount offered in the recovery email. Pass `null` to stop offering one.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Checkout recovery settings (update)',
    description: 'Represents the checkout recovery settings for your account when updating them.',
  },
)

export const CheckoutStylesOverlaySchema = t.Object(
  {
    primary_checkout_color: t.Union([t.String(), t.Null()], {
      description:
        'Brand color for overlay checkout, as a six-digit hex code including the leading `#`.\n\n`null` when no brand color is set, in which case the default checkout color applies.',
    }),
  },
  {
    title: 'Overlay checkout style settings',
    description: 'Represents the overlay checkout style settings for your account.',
  },
)

export const CheckoutStylesOverlayUpdateSchema = t.Object(
  {
    primary_checkout_color: t.Optional(
      t.Union([t.String(), t.Null()], {
        description:
          'Brand color for overlay checkout, as a six-digit hex code including the leading `#`.\n\nPass `null` to clear the brand color and fall back to the default checkout color.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Overlay checkout style settings (update)',
    description:
      'Represents the overlay checkout style settings for your account when updating them.',
  },
)

export const CheckoutUrlSchema = t.Object(
  {
    default_url: t.Union([t.String(), t.Null()], {
      description:
        'URL that Paddle opens when a checkout is created without a URL of its own. `null` until set.\n\nMust use `https`. In live accounts, its domain must also be an approved checkout domain for your account.\n\nPaddle appends `?_ptxn=` and the transaction ID to this URL. The page must have Paddle.js set up to read it and open the checkout.',
    }),
  },
  {
    title: 'Checkout URL settings',
    description: 'Represents the checkout URL settings for your account.',
  },
)

export const CheckoutUrlUpdateSchema = t.Object(
  {
    default_url: t.Optional(
      t.Union([t.String(), t.Null()], {
        description:
          'URL that Paddle opens when a checkout is created without a URL of its own. Pass `null` to clear it.\n\nMust use `https`. In live accounts, its domain must also be an approved checkout domain for your account.\n\nPaddle appends `?_ptxn=` and the transaction ID to this URL. The page must have Paddle.js set up to read it and open the checkout.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Checkout URL settings (update)',
    description: 'Represents the checkout URL settings for your account when updating them.',
  },
)

export const ClientTokensStatusQuerySchema = t.UnionEnum(['active', 'revoked'], {
  default: undefined,
})

export const ClientTokenSchema = t.Object(
  {
    id: t.Readonly(ClientTokenIdSchema),
    token: t.Readonly(ClientTokenTokenSchema),
    name: ClientTokenNameSchema,
    description: t.Union([ClientTokenDescriptionSchema, t.Null()]),
    status: ClientTokenStatusSchema,
    revoked_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this client-side token was revoked. `null` if not revoked.',
        readOnly: true,
      }),
    ),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
  },
  {
    additionalProperties: false,
    title: 'ClientSideToken',
    description: 'Represents a client-side token entity.',
  },
)

export const ClientTokenCreateSchema = t.Object(
  {
    name: ClientTokenNameSchema,
    description: t.Optional(t.Union([ClientTokenDescriptionSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    title: 'ClientSideTokenCreate',
    description: 'Represents a client-side token entity.',
  },
)

export const ClientTokenUpdateSchema = t.Object(
  { status: ClientTokenStatusSchema },
  {
    additionalProperties: false,
    title: 'UpdateClientToken',
    description: 'Represents a client-side token entity.',
  },
)

export const CountryDefinitionTaxModeSchema = t.UnionEnum(['internal', 'external'], {
  title: 'Tax mode',
  description: 'How tax is presented for prices to customers in this country by default.',
  readOnly: true,
  default: undefined,
})

export const CountryDefinitionSchema = t.Object(
  {
    iso: t.Readonly(CountryCodeSchema),
    iso3: t.Readonly(CountryCodeIso3Schema),
    name: t.Readonly(
      t.String({
        description:
          'Formal English name of the country, in uppercase ASCII characters only. Typically the ISO 3166-1 name. Use `printable_name` for display.',
        readOnly: true,
      }),
    ),
    printable_name: t.Readonly(
      t.String({
        description: 'Common English name of the country, formatted for display.',
        readOnly: true,
      }),
    ),
    uses_postal_code: t.Readonly(
      t.Boolean({
        description: 'Whether Paddle requires a postal code as part of addresses in this country.',
        readOnly: true,
      }),
    ),
    transaction_currency: t.Readonly(CurrencyCodeSchema),
    payout_currency: t.Readonly(CurrencyCodePayoutSchema),
    allow_sales: t.Readonly(
      t.Boolean({
        description:
          "Whether Paddle supports sales to customers in this country. `false` means sales aren't permitted. This typically means a country is restricted by sanctions or policy, uses a withdrawn ISO 3166-1 code, or has no commercial applicability. Other risk and compliance checks may still prevent an individual sale.",
        readOnly: true,
      }),
    ),
    has_regions: t.Readonly(
      t.Boolean({
        description:
          'Whether Paddle holds region data for this country. Regions are only defined where sales are restricted below country level.',
        readOnly: true,
      }),
    ),
    tax_mode: t.Readonly(CountryDefinitionTaxModeSchema),
  },
  { title: 'Country definition', description: 'Metadata about a country that Paddle knows about.' },
)

export const CurrencyDefinitionSchema = t.Object(
  {
    code: t.Readonly(CurrencyCodeSchema),
    name: t.Readonly(t.String({ description: 'Full name of the currency.', readOnly: true })),
    decimal_places: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of decimal places in the common notation of the currency.',
        readOnly: true,
      }),
    ),
    can_be_balance: t.Readonly(
      t.Boolean({
        description:
          'Whether you can hold your balance in this currency. You can set your balance currency in the dashboard.',
        readOnly: true,
      }),
    ),
    applicable_countries: t.Readonly(
      t.Array(CountryCodeSupportedSchema, {
        description:
          'Countries where this currency is used for automatic price conversion. Only includes countries that Paddle supports sales to. You can set up automatic currency conversion in the dashboard.',
        readOnly: true,
      }),
    ),
    minimum_payment_amount: t.Readonly(
      t.String({
        description:
          "Minimum charge for this currency in the lowest denomination for this currency, for example 10 USD = 1000 (cents). Payment can't be attempted for a transaction or checkout below this amount.",
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Currency definition',
    description: 'Metadata about a currency that Paddle supports.',
    readOnly: true,
  },
)

export const CurrencyConversionSchema = t.Object(
  {
    enabled: t.Boolean({
      description:
        "Whether Paddle automatically converts prices into this currency for a customer whose local currency it is. It doesn't control which currencies you can price in, and it isn't a charge permission.",
    }),
  },
  { title: 'Currency conversion setting', description: 'Conversion settings for one currency.' },
)

export const CurrencyConversionsSchema = t.Record(t.String(), CurrencyConversionSchema, {
  title: 'Currency conversion settings',
  description:
    'Represents the currency conversion settings for your account, keyed by currency code. Includes every currency that Paddle supports.',
})

export const CurrencyConversionUpdateSchema = t.Object(
  {
    enabled: t.Boolean({
      description:
        "Whether Paddle automatically converts prices into this currency for a customer whose local currency it is. It doesn't control which currencies you can price in, and it isn't a charge permission.",
    }),
  },
  {
    additionalProperties: false,
    title: 'Currency conversion setting (update)',
    description: 'Conversion settings to change for one currency.',
  },
)

export const CurrencyConversionsUpdateSchema = t.Record(
  t.String(),
  CurrencyConversionUpdateSchema,
  {
    title: 'Currency conversion settings (update)',
    description:
      'Represents the currency conversion settings for your account when updating them, keyed by currency code. Send only the currency codes that you want to change. Currency codes that you omit keep their current value.',
  },
)

export const CustomerCreateSchema = t.Object(
  {
    id: t.ReadonlyOptional(CustomerIdSchema),
    name: t.Optional(
      t.Union([NameSchema, t.Null()], {
        description:
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
      }),
    ),
    email: EmailSchema,
    marketing_consent: t.Optional(
      t.Boolean({
        description:
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
        default: false,
      }),
    ),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    locale: t.Optional(
      t.String({
        description: 'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
        default: 'en',
      }),
    ),
    import_meta: t.Optional(
      t.Union([ImportMetaSchema, t.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'CustomerCreate',
    description: 'Represents a customer entity when creating customers.',
  },
)

export const CustomerSchema = t.Object(
  {
    id: t.Readonly(CustomerIdSchema),
    name: t.Union([NameSchema, t.Null()], {
      description:
        'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
    }),
    email: EmailSchema,
    marketing_consent: t.Boolean({
      description:
        'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
      default: false,
    }),
    status: StatusSchema,
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    locale: t.String({
      description: 'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
      default: 'en',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
  },
  { title: 'Customer', description: 'Represents a customer entity.' },
)

export const TransactionStatusSchema = t.UnionEnum(
  ['draft', 'ready', 'billed', 'paid', 'completed', 'canceled', 'past_due'],
  {
    description:
      'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
    default: undefined,
  },
)

export const DocumentNumberSchema = t.String({
  examples: ['123-45678'],
  description: 'Document number that is automatically generated by Paddle.',
  readOnly: true,
})

export const TransactionItemSchema = t.Object(
  {
    price: t.Readonly(PriceSchema),
    quantity: t.Integer({
      maximum: 9007199254740991,
      description: 'Quantity of this item on the transaction.',
    }),
    proration: t.Readonly(
      t.Union([TransactionItemProrationSchema, t.Null()], {
        description:
          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
        readOnly: true,
      }),
    ),
  },
  { title: 'TransactionItem' },
)

export const TransactionDetailsLineItemSchema = t.Object({
  price_id: t.Readonly(PriceIdSchema),
  quantity: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Quantity of this transaction line item.',
      readOnly: true,
    }),
  ),
  proration: t.Readonly(
    t.Union([TransactionItemProrationSchema, t.Null()], {
      description:
        'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
      readOnly: true,
    }),
  ),
  tax_rate: t.Readonly(
    t.String({
      examples: ['0.2'],
      description: 'Rate used to calculate tax for this transaction line item.',
      readOnly: true,
    }),
  ),
  unit_totals: t.Readonly(TotalsSchema),
  totals: t.Readonly(TotalsSchema),
  product: t.Readonly(ProductSchema),
  id: t.Readonly(TransactionItemIdSchema),
})

export const TransactionDetailsSchema = t.Object(
  {
    tax_rates_used: t.Readonly(
      t.Array(TransactionDetailsTaxRatesUsedItemSchema, {
        description: 'List of tax rates applied for this transaction.',
        readOnly: true,
      }),
    ),
    totals: TransactionTotalsSchema,
    adjusted_totals: TransactionTotalsAdjustedSchema,
    payout_totals: t.Union([TransactionPayoutTotalsSchema, t.Null()], {
      description:
        'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
    }),
    adjusted_payout_totals: t.Union([TransactionPayoutTotalsAdjustedSchema, t.Null()], {
      description:
        'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
    }),
    line_items: t.Array(TransactionDetailsLineItemSchema, {
      description:
        'Information about line items for this transaction. Different from transaction `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
    }),
  },
  {
    title: 'TransactionDetails',
    description:
      'Calculated totals for a transaction, including proration, discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction.',
    readOnly: true,
  },
)

export const TransactionSchema = t.Object(
  {
    id: t.Readonly(TransactionIdSchema),
    status: TransactionStatusSchema,
    customer_id: t.Union([CustomerIdSchema, t.Null()], {
      description: 'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
    }),
    address_id: t.Union([AddressIdSchema, t.Null()], {
      description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
    }),
    business_id: t.Union([BusinessIdSchema, t.Null()], {
      description: 'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
    }),
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    currency_code: CurrencyCodeSchema,
    origin: PublicTransactionOriginSchema,
    subscription_id: t.Union([SubscriptionIdSchema, t.Null()], {
      description:
        'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
    }),
    invoice_id: t.Readonly(
      t.Union([t.String(), t.Null()], {
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        description:
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    invoice_number: t.Union([DocumentNumberSchema, t.Null()], {
      description:
        'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
    }),
    collection_mode: CollectionModeSchema,
    discount_id: t.Union([DiscountIdSchema, t.Null()], {
      description: 'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
    }),
    billing_details: t.Union([BillingDetailsSchema, t.Null()], {
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
    billing_period: t.Union([TimePeriodSchema, t.Null()], {
      description:
        'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    }),
    items: t.Array(TransactionItemSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        'List of items on this transaction. For calculated totals, use `details.line_items`.',
    }),
    details: t.Readonly(TransactionDetailsSchema),
    payments: t.Readonly(
      t.Array(TransactionPaymentAttemptSchema, {
        description:
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        readOnly: true,
      }),
    ),
    checkout: t.Union([TransactionCheckoutSchema, t.Null()]),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    billed_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        readOnly: true,
      }),
    ),
    revised_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
        readOnly: true,
      }),
    ),
  },
  { title: 'Transaction', description: 'Represents a transaction entity.' },
)

export const CustomerIncludesSchema = t.Object(
  {
    id: t.Readonly(CustomerIdSchema),
    name: t.Union([NameSchema, t.Null()], {
      description:
        'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
    }),
    email: EmailSchema,
    marketing_consent: t.Boolean({
      description:
        'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
      default: false,
    }),
    status: StatusSchema,
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    locale: t.String({
      description: 'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
      default: 'en',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
  },
  {
    title: 'CustomerIncludes',
    description: 'Represents a customer entity with included entities.',
  },
)

export const CustomerUpdateSchema = t.Object(
  {
    name: t.Optional(
      t.Union([NameSchema, t.Null()], {
        description:
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
      }),
    ),
    email: t.Optional(EmailSchema),
    marketing_consent: t.Optional(
      t.Boolean({
        description:
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
        default: false,
      }),
    ),
    status: t.Optional(StatusSchema),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    locale: t.Optional(
      t.String({ description: 'Valid IETF BCP 47 short form locale tag.', default: 'en' }),
    ),
    import_meta: t.Optional(
      t.Union([ImportMetaSchema, t.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'CustomerUpdate',
    description: 'Represents a customer entity when updating customers.',
  },
)

export const CustomerBalanceSchema = t.Object(
  {
    available: t.String({
      examples: ['200'],
      description: 'Total amount of credit available to use.',
    }),
    reserved: t.String({
      examples: ['400'],
      description: 'Total amount of credit temporarily reserved for `billed` transactions.',
    }),
    used: t.String({ examples: ['600'], description: 'Total amount of credit used.' }),
  },
  { title: 'customer_balance' },
)

export const CreditBalanceSchema = t.Object(
  {
    customer_id: CustomerIdSchema,
    currency_code: CurrencyCodeSchema,
    balance: CustomerBalanceSchema,
  },
  { title: 'credit_balance', description: 'Represents a credit balance for a customer.' },
)

export const CustomerAuthTokenSchema = t.String({
  examples: [
    'pca_01hstrngzv6v4ard25jgvywwqq_01hsgrwf0ev6gxm74bp0gebxas_o7scuiadqtvbtspkmbwfnyrvyrq3zig6',
  ],
  title: 'Customer Auth Token',
  description:
    'Authentication token generated by Paddle for this customer. Pass to Paddle.js when opening a checkout to let customers work with saved payment methods.',
})

export const CustomerAuthenticationTokenSchema = t.Object(
  { customer_auth_token: CustomerAuthTokenSchema, expires_at: TimestampSchema },
  {
    title: 'Customer Authentication Token',
    description: 'Represents a customer authentication token.',
  },
)

export const CustomerPortalSessionIdSchema = t.String({
  pattern: '^cpls_[a-z\\d]{26}$',
  examples: ['cpls_01h4ge9r64c22exjsx0fy8b48b'],
  title: 'Customer Portal Session ID',
  description: 'Unique Paddle ID for this customer portal session entity, prefixed with `cpls_`.',
})

export const CustomerPortalSessionUrlsGeneralSchema = t.Object(
  {
    overview: t.String({
      examples: [
        'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=overview&token=',
      ],
      description: 'Link to the overview page in the customer portal.',
    }),
  },
  {
    additionalProperties: false,
    title: 'CustomerPortalSessionGeneralUrls',
    description:
      "Authenticated customer portal deep links that aren't associated with a specific entity.",
  },
)

export const CustomerPortalSessionUrlsSubscriptionsItemSchema = t.Object(
  {
    id: SubscriptionIdSchema,
    cancel_subscription: t.String({
      examples: [
        'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=cancel_subscription&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
      ],
      description:
        'Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.',
    }),
    update_subscription_payment_method: t.String({
      examples: [
        'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=update_subscription_payment_method&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
      ],
      description:
        'Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details.\n\nIf a manually-collected subscription, opens the overview page for this subscription.',
    }),
    view_subscription: t.String({
      examples: [
        'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=view_subscription&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
      ],
      description:
        'Link to the page for this subscription in the customer portal, with no form pre-opened. Use to let customers manage the subscription themselves rather than sending them into one specific action.',
    }),
  },
  { additionalProperties: false, title: 'CustomerPortalSessionSubscriptionUrls' },
)

export const CustomerPortalSessionUrlsSchema = t.Object(
  {
    general: CustomerPortalSessionUrlsGeneralSchema,
    subscriptions: t.Optional(
      t.Array(CustomerPortalSessionUrlsSubscriptionsItemSchema, {
        maxItems: 25,
        description:
          'List of generated authenticated customer portal deep links for the subscriptions passed in the `subscription_ids` array in the request.\n\nIf subscriptions are paused or canceled, links open the overview page for a subscription.\n\nEmpty if no subscriptions passed in the request.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'CustomerPortalSessionUrls',
    description:
      "Authenticated customer portal deep links. For security, the `token` appended to each link is temporary. You shouldn't store these links.",
  },
)

export const CustomerPortalSessionSchema = t.Object(
  {
    id: t.Readonly(CustomerPortalSessionIdSchema),
    customer_id: CustomerIdSchema,
    urls: CustomerPortalSessionUrlsSchema,
    created_at: TimestampSchema,
  },
  {
    additionalProperties: false,
    title: 'Customer Portal Session',
    description: 'Represents a customer portal session.',
  },
)

export const CustomerPortalSessionCreateSchema = t.Object(
  {
    subscription_ids: t.Optional(
      t.Array(SubscriptionIdSchema, {
        maxItems: 25,
        uniqueItems: true,
        description:
          'List of subscriptions to create authenticated customer portal deep links for.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'CustomerPortalSessionCreate',
    description: 'Represents a customer portal session creation request.',
  },
)

export const DiscountGroupSchema = t.Object(
  {
    id: t.Readonly(DiscountGroupIdSchema),
    name: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Unique name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
    }),
    status: StatusSchema,
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
  },
  { title: 'Discount Group', description: 'Represents a discount group entity.' },
)

export const DiscountGroupCreateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
    }),
  },
  {
    additionalProperties: false,
    title: 'DiscountGroupCreate',
    description: 'Represents a discount group entity when creating discount groups.',
  },
)

export const DiscountGroupUpdateSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DiscountGroupUpdate',
    description: 'Represents a discount group entity when updating discount groups.',
  },
)

export const DiscountCreateSchema = t.Object(
  {
    id: t.ReadonlyOptional(DiscountIdSchema),
    status: t.ReadonlyOptional(DiscountStatusSchema),
    description: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Short description for this discount for your reference. Not shown to customers.',
    }),
    enabled_for_checkout: t.Optional(
      t.Boolean({
        description:
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
        default: true,
      }),
    ),
    code: t.Optional(
      t.Union([DiscountCodeSchema, t.Null()], {
        description:
          'Unique code that customers can use to redeem this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.\n\nIf omitted and `enabled_for_checkout` is `true`, Paddle generates a random 10-character code.',
      }),
    ),
    type: DiscountTypeSchema,
    mode: t.Optional(DiscountModeSchema),
    amount: t.String({
      description:
        'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
    }),
    currency_code: t.Optional(
      t.Union([CurrencyCodeSchema, t.Null()], {
        description:
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
      }),
    ),
    recur: t.Optional(
      t.Boolean({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.',
        default: false,
      }),
    ),
    maximum_recurring_intervals: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      }),
    ),
    usage_limit: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description:
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
      }),
    ),
    restrict_to: t.Optional(
      t.Union([t.Array(DiscountRestrictToSchema), t.Null()], {
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      }),
    ),
    expires_at: t.Optional(
      t.Union([TimestampSchema, t.Null()], {
        description:
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
      }),
    ),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    times_used: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(CreatedAtSchema),
    updated_at: t.ReadonlyOptional(UpdatedAtSchema),
    discount_group_id: t.Optional(
      t.Union([DiscountGroupIdSchema, t.Null()], {
        description:
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
      }),
    ),
    import_meta: t.Optional(
      t.Union([ImportMetaSchema, t.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DiscountCreate',
    description: 'Represents a discount entity when creating discounts.',
  },
)

export const DiscountIncludeEnumSchema = t.Literal('discount_group')

export const DiscountStatusQueryEnumSchema = t.UnionEnum(['active', 'archived'], {
  title: 'Status',
  description: 'Whether this entity can be used in Paddle.',
  default: undefined,
})

export const DiscountModeQueryEnumSchema = t.UnionEnum(['standard', 'custom'], {
  title: 'DiscountMode',
  default: undefined,
})

export const DiscountIncludesSchema = t.Object(
  {
    id: t.Readonly(DiscountIdSchema),
    status: DiscountStatusSchema,
    description: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Short description for this discount for your reference. Not shown to customers.',
    }),
    enabled_for_checkout: t.Boolean({
      description:
        'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
      default: true,
    }),
    code: t.Union([DiscountCodeSchema, t.Null()], {
      description:
        'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
    }),
    type: DiscountTypeSchema,
    mode: DiscountModeSchema,
    amount: t.String({
      description:
        'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
    }),
    currency_code: t.Union([CurrencyCodeSchema, t.Null()], {
      description:
        'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
    }),
    recur: t.Boolean({
      description:
        'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
      default: false,
    }),
    maximum_recurring_intervals: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      description:
        "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
    }),
    usage_limit: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      description:
        "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
    }),
    restrict_to: t.Union([t.Array(DiscountRestrictToSchema), t.Null()], {
      description:
        'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
    }),
    expires_at: t.Union([TimestampSchema, t.Null()], {
      description:
        "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
    }),
    custom_data: t.Union([CustomDataSchema, t.Null()]),
    times_used: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        readOnly: true,
      }),
    ),
    discount_group_id: t.Union([DiscountGroupIdSchema, t.Null()], {
      description:
        'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    discount_group: t.Optional(DiscountGroupSchema),
  },
  {
    title: 'DiscountIncludes',
    description: 'Represents a discount entity with included entities.',
  },
)

export const DiscountSchema = t.Object(
  {
    id: t.Readonly(DiscountIdSchema),
    status: DiscountStatusSchema,
    description: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Short description for this discount for your reference. Not shown to customers.',
    }),
    enabled_for_checkout: t.Boolean({
      description:
        'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
      default: true,
    }),
    code: t.Union([DiscountCodeSchema, t.Null()], {
      description:
        'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
    }),
    type: DiscountTypeSchema,
    mode: DiscountModeSchema,
    amount: t.String({
      description:
        'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
    }),
    currency_code: t.Union([CurrencyCodeSchema, t.Null()], {
      description:
        'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
    }),
    recur: t.Boolean({
      description:
        'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
      default: false,
    }),
    maximum_recurring_intervals: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      description:
        "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
    }),
    usage_limit: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      description:
        "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
    }),
    restrict_to: t.Union([t.Array(DiscountRestrictToSchema), t.Null()], {
      description:
        'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
    }),
    expires_at: t.Union([TimestampSchema, t.Null()], {
      description:
        "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
    }),
    custom_data: t.Union([CustomDataSchema, t.Null()]),
    times_used: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        readOnly: true,
      }),
    ),
    discount_group_id: t.Union([DiscountGroupIdSchema, t.Null()], {
      description:
        'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
  },
  { title: 'Discount', description: 'Represents a discount entity.' },
)

export const DiscountUpdateSchema = t.Object(
  {
    id: t.ReadonlyOptional(DiscountIdSchema),
    status: t.Optional(DiscountStatusSchema),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Short description for this discount for your reference. Not shown to customers.',
      }),
    ),
    enabled_for_checkout: t.Optional(
      t.Boolean({
        description:
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
        default: true,
      }),
    ),
    code: t.Optional(
      t.Union([DiscountCodeSchema, t.Null()], {
        description:
          'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
      }),
    ),
    type: t.Optional(DiscountTypeSchema),
    mode: t.Optional(DiscountModeSchema),
    amount: t.Optional(
      t.String({
        description:
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
      }),
    ),
    currency_code: t.Optional(
      t.Union([CurrencyCodeSchema, t.Null()], {
        description:
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
      }),
    ),
    recur: t.Optional(
      t.Boolean({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
        default: false,
      }),
    ),
    maximum_recurring_intervals: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      }),
    ),
    usage_limit: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description:
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
      }),
    ),
    restrict_to: t.Optional(
      t.Union([t.Array(DiscountRestrictToSchema), t.Null()], {
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      }),
    ),
    expires_at: t.Optional(
      t.Union([TimestampSchema, t.Null()], {
        description:
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
      }),
    ),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    times_used: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(CreatedAtSchema),
    updated_at: t.ReadonlyOptional(UpdatedAtSchema),
    discount_group_id: t.Optional(
      t.Union([DiscountGroupIdSchema, t.Null()], {
        description:
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
      }),
    ),
    import_meta: t.Optional(
      t.Union([ImportMetaSchema, t.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'UpdateDiscount',
    description: 'Represents a discount entity when updating discounts.',
  },
)

export const EventTypeNameSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'Event type name',
    description: 'Type of event sent by Paddle, in the format `entity.event_type`.',
    default: undefined,
  },
)

export const EventTypeSchema = t.Object(
  {
    name: t.Readonly(EventTypeNameSchema),
    description: t.Readonly(
      t.String({
        examples: ['The subscription.created alert is fired when a new subscription is created.'],
        description: 'Short description of this event type.',
        readOnly: true,
      }),
    ),
    group: t.Readonly(
      t.String({
        examples: ['Subscriptions'],
        description: 'Group for this event type. Typically the entity that this event relates to.',
        readOnly: true,
      }),
    ),
    available_versions: t.Readonly(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'List of API versions that this event type supports.',
        readOnly: true,
      }),
    ),
  },
  { title: 'Event type', description: 'Represents an event type.' },
)

export const EventDataSchema = t.Object(
  {},
  { description: 'New or changed entity.', readOnly: true },
)

export const EventSchema = t.Object(
  {
    event_id: t.Readonly(EventIdSchema),
    event_type: t.Readonly(EventTypeNameSchema),
    occurred_at: t.Readonly(TimestampSchema),
    data: t.Readonly(EventDataSchema),
  },
  { title: 'Event', description: 'Represents an event entity.' },
)

export const AddressPreviewSchema = t.Object(
  {
    postal_code: t.Union([t.String(), t.Null()], {
      examples: ['11105-1803'],
      description:
        'ZIP or postal code of this address. Include for more accurate tax calculations.',
    }),
    country_code: CountryCodeSchema,
  },
  {
    title: 'AddressPreview',
    description: 'Represents an address entity when previewing addresses.',
  },
)

export const PriceTrialDurationCreateSchema = t.Object(
  {
    interval: DurationIntervalSchema,
    frequency: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Amount of time.' }),
    requires_payment_method: t.Optional(PriceRequiresPaymentMethodSchema),
    unit_price: t.Optional(
      t.Union([MoneyOptionalCurrencySchema, t.Null()], {
        description:
          'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
      }),
    ),
    unit_price_overrides: t.Optional(
      t.Array(PriceTrialUnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
      }),
    ),
  },
  { title: 'Price Trial Duration' },
)

export const TransactionPriceCreateWithProductIdSchema = t.Object(
  {
    description: t.String({
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        description:
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
      }),
    ),
    billing_cycle: t.Optional(
      t.Union([DurationSchema, t.Null()], {
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      }),
    ),
    trial_period: t.Optional(
      t.Union([PriceTrialDurationCreateSchema, t.Null()], {
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      }),
    ),
    tax_mode: t.Optional(TaxModeSchema),
    unit_price: MoneySchema,
    unit_price_overrides: t.Optional(
      t.Array(UnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    ),
    quantity: t.Optional(PriceQuantitySchema),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    product_id: ProductIdSchema,
  },
  { title: 'TransactionPriceCreateWithProductID' },
)

export const IpAddressResponseDataSchema = t.Object(
  { ipv4_cidrs: t.Array(t.String(), { description: 'List of Paddle IPv4 CIDRs.' }) },
  { title: 'IPAddress' },
)

export const IpAddressResponseSchema = t.Object({
  data: IpAddressResponseDataSchema,
  meta: MetaSchema,
})

export const MetricEntitySchema = t.UnionEnum(
  [
    'transactions.completed',
    'adjustments.refunds',
    'adjustments.chargebacks',
    'checkouts',
    'subscriptions',
  ],
  {
    title: 'Metric entity',
    description:
      "Entity name for a queryable Explore metric. Pass it as the `entity` when you query.\n\n`subscriptions` isn't available in sandbox, where it's treated as `unknown_entity`.",
    default: undefined,
  },
)

export const MetricsBucketIntervalSchema = t.UnionEnum(['day', 'week', 'month'], {
  title: 'Metrics bucket interval',
  description:
    'Interval that a metric query is bucketed by. Buckets are UTC, and weeks start on Monday.',
  default: undefined,
})

export const MetricEntityTimeDimensionSchema = t.Object(
  {
    intervals: t.Array(MetricsBucketIntervalSchema, {
      description: "Allowed grouping intervals for the metric's time dimension.",
    }),
    max_lookback_days: t.Integer({
      maximum: 9007199254740991,
      examples: [1096],
      description: 'Maximum supported look-back window, in days, when querying this metric.',
    }),
  },
  { description: "The metric's time axis and the bucketing it allows when querying." },
)

export const MetricsFieldTypeSchema = t.UnionEnum(['string', 'integer', 'decimal', 'currency'], {
  title: 'Metrics field type',
  description:
    'Value type of a metrics field, whether a dimension or a measure. Numeric values are returned as strings to preserve precision.',
  default: undefined,
})

export const MetricsFilterOperatorSchema = t.Literal('in', {
  title: 'Metrics filter operator',
  description:
    "Filter operator for a metric query. Each entity lists the operators valid for each dimension, and an operator that isn't valid for a field returns `invalid_operator`. Only `in` is supported.",
})

export const MetricEntityDimensionSchema = t.Object(
  {
    name: t.String({ examples: ['country'], description: 'Dimension identifier.' }),
    type: MetricsFieldTypeSchema,
    filter_ops: t.Array(MetricsFilterOperatorSchema, {
      description: 'Filter operators supported for this dimension.',
    }),
    multi_valued: t.Optional(
      t.Boolean({
        description:
          'Whether the dimension can hold more than one value per record. When `true`, a single record can appear under more than one value, so a breakdown on this dimension can total more than the figure with no breakdown applied. `false` if omitted.',
        default: false,
      }),
    ),
  },
  { description: 'A dimension field available to group and filter a metric by.' },
)

export const MetricsAggregationSchema = t.UnionEnum(['count', 'count_distinct', 'sum'], {
  title: 'Metrics aggregation',
  description:
    "Aggregation applied to a measure field. Each entity defines which aggregations are allowed for each field. An aggregation that isn't allowed returns `invalid_aggregation`.",
  default: undefined,
})

export const MetricEntityMeasureSchema = t.Object(
  {
    name: t.String({ examples: ['gross_revenue'], description: 'Measure identifier.' }),
    type: MetricsFieldTypeSchema,
    aggs: t.Union([t.Array(MetricsAggregationSchema), t.Null()], {
      description:
        'Allowed aggregations for this measure. `null` means the field is returned as-is and cannot be aggregated.',
    }),
  },
  { description: 'A measure field you can select and aggregate when querying this entity.' },
)

export const MetricEntityDefinitionSchema = t.Object(
  {
    entity: MetricEntitySchema,
    time_dimension: MetricEntityTimeDimensionSchema,
    dimensions: t.Array(MetricEntityDimensionSchema, {
      description: 'Dimensions available to group and filter this metric by.',
    }),
    measures: t.Array(MetricEntityMeasureSchema, {
      description: 'Measures available to select and aggregate.',
    }),
  },
  {
    title: 'Metric entity definition',
    description: 'Metadata describing a single queryable metric entity.',
  },
)

export const MetricsExploreCursorSchema = t.String({
  description:
    'Base64-encoded pagination cursor returned in `meta.pagination.next`. Send it back unchanged as the `after` query parameter, along with the same request body, to get the next page. A cursor is only valid for the query that produced it. It expires after an hour, extended each time you use it, up to a maximum of 24 hours.',
})

export const MetricsExploreFieldDimensionSchema = t.Object(
  {
    name: t.String({
      examples: ['country'],
      description: "Dimension identifier. Matches the keys in each series' `dimensions` map.",
    }),
    type: MetricsFieldTypeSchema,
  },
  { description: 'Describes one dimension field, in the same order as the request `dimensions`.' },
)

export const MetricsExploreFieldMeasureSchema = t.Object(
  {
    name: t.String({
      examples: ['sum_gross_revenue'],
      description:
        "Generated measure name: `{agg}_{field}` (e.g. `sum_gross_revenue`), or just `{field}` for derived measures (e.g. `mrr`, `checkout_conversion`). Matches the keys in each datapoint's `measures` map.",
    }),
    type: MetricsFieldTypeSchema,
    field: t.Optional(
      t.String({
        examples: ['gross_revenue'],
        description: 'Measure field this column was computed from. Omitted for derived measures.',
      }),
    ),
    agg: t.Optional(MetricsAggregationSchema),
  },
  { description: 'Describes one measure field.' },
)

export const MetricsExploreFieldsSchema = t.Object(
  {
    dimensions: t.Array(MetricsExploreFieldDimensionSchema, {
      description: 'One entry per requested dimension.',
    }),
    measures: t.Array(MetricsExploreFieldMeasureSchema, {
      description: 'One entry per requested measure.',
    }),
  },
  {
    description:
      'Describes the dimension and measure fields in this result, so you can format and parse values without knowing the entity in advance.',
  },
)

export const MetricsExploreDataPointSchema = t.Object(
  {
    timestamp: t.String({
      examples: ['2026-02-01'],
      description:
        'RFC 3339 datetime string or `YYYY-MM-DD` date for the start of this time bucket, in UTC. The Monday for weekly intervals, and the 1st for monthly intervals.',
    }),
    measures: t.Object(
      {},
      {
        description:
          'Measure values for this bucket, keyed by the measure `name` from `fields.measures`. Numeric values are strings to preserve precision.',
      },
    ),
  },
  { description: 'A single point in a time series: one time bucket and its measure values.' },
)

export const MetricsExploreSeriesSchema = t.Object(
  {
    dimensions: t.Object(
      {},
      {
        description:
          'Dimension values for this segment, keyed by a subset of the requested dimensions. Empty for a result with no breakdown applied.',
      },
    ),
    timeseries: t.Array(MetricsExploreDataPointSchema, {
      description:
        'Time series for this segment. One entry per time bucket, ordered chronologically.',
    }),
  },
  {
    description:
      'One segment (dimension combination) and its full time series. `per_page` caps the number of series, never the number of datapoints within a series.',
  },
)

export const MetricsExploreDataSchema = t.Object(
  {
    entity: MetricEntitySchema,
    interval: MetricsBucketIntervalSchema,
    currency_code: t.Optional(CurrencyCodeSchema),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    updated_at: TimestampSchema,
    fields: MetricsExploreFieldsSchema,
    series: t.Array(MetricsExploreSeriesSchema, {
      description:
        'One entry per segment (dimension combination), each carrying its full time series. Capped by `per_page`.',
    }),
  },
  {
    title: 'Explore query result',
    description:
      'Result set for an Explore query: a self-describing schema plus one timeseries per segment, with optional totals.',
  },
)

export const MetricsExplorePaginationSchema = t.Object(
  {
    per_page: t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of series per page for this response. May differ from the number requested if the requested number is greater than the maximum.',
    }),
    next: t.String({
      format: 'uri',
      description:
        'URL for the next page, including the `after` query parameter. Always returned, even when `has_more` is `false`. Re-POST the unchanged query body to this URL. Use `has_more` to decide whether another page exists.',
    }),
    has_more: t.Boolean({ description: 'Whether this response has another page.' }),
    estimated_total: t.Integer({
      maximum: 9007199254740991,
      examples: [42],
      description:
        "Total number of series for this response. Returns the exact count, even when the query's result set was truncated by its 1,000,000 row cap.",
    }),
  },
  {
    description:
      'Pagination state for the list of segments. Because this operation paginates with `POST`, `next` is a URL carrying an `after` query parameter. Send the same request body to it to get the next page.',
  },
)

export const MetricsExplorePaginatedMetaSchema = t.Object(
  {
    request_id: t.String({
      examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
      description:
        'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
    }),
    pagination: MetricsExplorePaginationSchema,
  },
  { description: 'Information about this response.' },
)

export const MetricsExploreResponseSchema = t.Object(
  { data: MetricsExploreDataSchema, meta: MetricsExplorePaginatedMetaSchema },
  {
    title: 'Explore query response',
    description: 'A successful Explore query response: the result set plus pagination metadata.',
  },
)

export const MetricsExploreMeasureSchema = t.Object(
  {
    field: t.String({
      examples: ['gross_revenue'],
      description: 'Measure field. An unknown field returns `unknown_field`.',
    }),
    agg: t.Optional(
      t.Union([MetricsAggregationSchema, t.Null()], {
        description:
          'Aggregation to apply. Must be allowed for this field, otherwise `invalid_aggregation`. Omit for derived measures.',
      }),
    ),
  },
  {
    description:
      "A measure to compute: a measure `field`, optionally with the `agg` to apply. Each entity defines which aggregations are allowed for each field. Derived measures (`aggs: null` in the entity's metadata) omit `agg`. Paddle names the returned measure `{agg}_{field}`, or `{field}` for derived measures.",
  },
)

export const MetricsExploreFilterSchema = t.Object(
  {
    field: t.String({
      examples: ['country'],
      description: 'Dimension field to filter on. An unknown field returns `unknown_field`.',
    }),
    op: MetricsFilterOperatorSchema,
    value: t.Array(t.String(), {
      description: 'The array of values to match for the `in` operator.',
    }),
  },
  {
    description:
      'A filter applied to a dimensional field. With the `in` operator, `value` is the array of values to match.',
  },
)

export const MetricsSortDirectionSchema = t.UnionEnum(['asc', 'desc'], {
  title: 'Metrics sort direction',
  description: 'Sort direction for a metric ordering.',
  default: undefined,
})

export const MetricsExploreOrderBySchema = t.Object(
  {
    field: t.String({
      examples: ['gross_revenue'],
      description: 'Measure or dimension to order by.',
    }),
    dir: MetricsSortDirectionSchema,
  },
  {
    description:
      'An `order_by` entry. Sorts by a measure or a dimension. No field may be repeated.',
  },
)

export const MetricsExploreRequestSchema = t.Object(
  {
    entity: MetricEntitySchema,
    from: t.String({
      examples: ['2026-01-01'],
      description:
        "RFC 3339 datetime string or `YYYY-MM-DD` date for the start of the range, interpreted at 00:00 UTC. Inclusive. Must be within the metric's `max_lookback_days`, otherwise Paddle returns `max_lookback_exceeded`.",
    }),
    to: t.String({
      examples: ['2026-04-01'],
      description:
        'RFC 3339 datetime string or `YYYY-MM-DD` date for the end of the range, interpreted at 00:00 UTC. Exclusive. Clamped to the current time if in the future.',
    }),
    measures: t.Array(MetricsExploreMeasureSchema, {
      minItems: 1,
      description: 'One or more measures to compute.',
    }),
    interval: t.Optional(MetricsBucketIntervalSchema),
    dimensions: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          "Dimensions to group results by. Each combination of values returns as a segment. `timestamp` is implied by `interval`, so don't include it here.",
        default: [],
      }),
    ),
    filters: t.Optional(
      t.Array(MetricsExploreFilterSchema, {
        description:
          'Filters to narrow results by dimension. Multiple filters are combined, so results must match all of them.',
        default: [],
      }),
    ),
    order_by: t.Optional(
      t.Array(MetricsExploreOrderBySchema, {
        description:
          'Ordering. Required when you pass `dimensions`, because it decides which segments land on the page. Omitting it on a query with dimensions returns `invalid_field`.',
      }),
    ),
    per_page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Number of segments returned per page, not datapoints. Each segment carries its complete timeseries. Paddle returns the maximum if you request more, so check `meta.pagination.per_page` to see how many came back. A page can hold at most 10,000 datapoints (`per_page` multiplied by the time buckets in your range), otherwise Paddle returns `too_many_datapoints`.\n\nDefault: `5`; Maximum: `50`.',
        default: 5,
      }),
    ),
  },
  {
    title: 'Explore query request',
    description:
      'A JSON query against a single metric entity. Results are automatically scoped to your account.',
  },
)

export const MetricsIntervalSchema = t.Literal('day', {
  description: 'Time granularity for the datapoints.',
})

export const MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema = t.Object(
  {
    timestamp: TimestampSchema,
    amount: t.String({
      examples: ['391308'],
      description: 'Amount for this datapoint in the lowest denomination for a currency.',
    }),
  },
  {
    title: 'MetricsTimeseriesMonthlyRecurringRevenueDatapoint',
    description:
      'A single datapoint in a monthly recurring revenue metrics timeseries. Used by both MRR and MRR change endpoints.',
  },
)

export const MetricsTimeseriesMonthlyRecurringRevenueSchema = t.Object(
  {
    currency_code: CurrencyCodeSchema,
    timeseries: t.Array(MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    title: 'MetricsTimeseriesMonthlyRecurringRevenue',
    description: 'Monthly recurring revenue metrics timeseries with amount for each datapoint.',
  },
)

export const MetricsTimeseriesActiveSubscribersDatapointSchema = t.Object(
  {
    timestamp: TimestampSchema,
    count: t.Integer({
      maximum: 9007199254740991,
      examples: [20],
      description: 'Number of active subscribers for this datapoint.',
    }),
  },
  {
    title: 'MetricsTimeseriesActiveSubscribersDatapoint',
    description: 'A single datapoint in an active subscribers metrics timeseries.',
  },
)

export const MetricsTimeseriesActiveSubscribersSchema = t.Object(
  {
    timeseries: t.Array(MetricsTimeseriesActiveSubscribersDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    title: 'MetricsTimeseriesActiveSubscribers',
    description: 'Active subscribers metrics timeseries with count for each datapoint.',
  },
)

export const MetricsTimeseriesMonthlyRecurringRevenueChangeSchema = t.Object(
  {
    currency_code: CurrencyCodeSchema,
    timeseries: t.Array(MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    title: 'MetricsTimeseriesMonthlyRecurringRevenueChange',
    description:
      'Monthly recurring revenue change metrics timeseries with amount for each datapoint.',
  },
)

export const MetricsTimeseriesRevenueDatapointSchema = t.Object(
  {
    timestamp: TimestampSchema,
    amount: t.String({
      examples: ['391308'],
      description: 'Amount for this datapoint in the lowest denomination for a currency.',
    }),
    count: t.Integer({
      maximum: 9007199254740991,
      examples: [65],
      description: 'Number of transactions for this datapoint.',
    }),
  },
  {
    title: 'MetricsTimeseriesRevenueDatapoint',
    description: 'A single datapoint in a revenue metrics timeseries.',
  },
)

export const MetricsTimeseriesRevenueSchema = t.Object(
  {
    currency_code: CurrencyCodeSchema,
    timeseries: t.Array(MetricsTimeseriesRevenueDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    title: 'MetricsTimeseriesRevenue',
    description: 'Revenue metrics timeseries with amount and transaction count for each datapoint.',
  },
)

export const MetricsTimeseriesRefundsDatapointSchema = t.Object(
  {
    timestamp: TimestampSchema,
    amount: t.String({
      examples: ['0'],
      description: 'Amount for this datapoint in the lowest denomination for a currency.',
    }),
  },
  {
    title: 'MetricsTimeseriesRefundsDatapoint',
    description: 'A single datapoint in a refund metrics timeseries.',
  },
)

export const MetricsTimeseriesRefundsSchema = t.Object(
  {
    currency_code: CurrencyCodeSchema,
    timeseries: t.Array(MetricsTimeseriesRefundsDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    title: 'MetricsTimeseriesRefunds',
    description: 'Refund metrics timeseries with amount for each datapoint.',
  },
)

export const MetricsTimeseriesChargebacksDatapointSchema = t.Object(
  {
    timestamp: TimestampSchema,
    count: t.Integer({
      maximum: 9007199254740991,
      examples: [0],
      description: 'Number of chargebacks for this datapoint.',
    }),
  },
  {
    title: 'MetricsTimeseriesChargebacksDatapoint',
    description: 'A single datapoint in a chargeback metrics timeseries.',
  },
)

export const MetricsTimeseriesChargebacksSchema = t.Object(
  {
    timeseries: t.Array(MetricsTimeseriesChargebacksDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    title: 'MetricsTimeseriesChargebacks',
    description: 'Chargeback metrics timeseries with count for each datapoint.',
  },
)

export const MetricsTimeseriesCheckoutConversionDatapointSchema = t.Object(
  {
    timestamp: TimestampSchema,
    count: t.Integer({
      maximum: 9007199254740991,
      examples: [151],
      description: 'Total number of checkouts in this period.',
    }),
    completed_count: t.Integer({
      maximum: 9007199254740991,
      examples: [5],
      description: 'Number of checkouts completed in this period.',
    }),
    rate: t.String({
      examples: ['0.033113'],
      description:
        'Conversion rate for this period. Calculated by dividing `completed_count` by `count`.',
    }),
  },
  {
    title: 'MetricsTimeseriesCheckoutConversionDatapoint',
    description: 'A single datapoint in a checkout conversion metrics timeseries.',
  },
)

export const MetricsTimeseriesCheckoutConversionSchema = t.Object(
  {
    timeseries: t.Array(MetricsTimeseriesCheckoutConversionDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    title: 'MetricsTimeseriesCheckoutConversion',
    description:
      'Checkout conversion metrics timeseries with count, completed count, and rate for each datapoint.',
  },
)

export const NotificationSettingTrafficSourceSchema = t.UnionEnum(
  ['platform', 'simulation', 'all'],
  {
    description:
      'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
    default: undefined,
  },
)

export const NotificationSettingIdSchema = t.String({
  pattern: '^ntfset_[a-z\\d]{26}$',
  examples: ['ntfset_01gt21c5pdx9q1e4mh1xrsjjn6'],
  title: 'Notification setting ID',
  description: 'Unique Paddle ID for this notification setting, prefixed with `ntfset_`.',
})

export const NotificationSettingTypeSchema = t.UnionEnum(['email', 'url'], {
  title: 'NotificationSettingType',
  description: 'Where notifications should be sent for this destination.',
  default: undefined,
})

export const NotificationSettingSchema = t.Object(
  {
    id: t.Readonly(NotificationSettingIdSchema),
    description: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Short description for this notification destination. Shown in the Paddle dashboard.',
    }),
    type: NotificationSettingTypeSchema,
    destination: t.String({
      minLength: 1,
      maxLength: 2048,
      description: 'Webhook endpoint URL or email address.',
    }),
    active: t.Boolean({
      description: 'Whether Paddle should try to deliver events to this notification destination.',
      default: true,
    }),
    api_version: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default.",
    }),
    include_sensitive_fields: t.Boolean({
      description:
        'Whether potentially sensitive fields should be sent to this notification destination.',
      default: false,
    }),
    subscribed_events: t.Array(EventTypeSchema, {
      description: 'Subscribed events for this notification destination.',
    }),
    endpoint_secret_key: t.Readonly(
      t.String({
        pattern: '^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$',
        description:
          'Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.',
        readOnly: true,
      }),
    ),
    traffic_source: NotificationSettingTrafficSourceSchema,
  },
  { title: 'NotificationSetting', description: 'Represents a notification destination.' },
)

export const NotificationSettingCreateSchema = t.Object(
  {
    id: t.ReadonlyOptional(NotificationSettingIdSchema),
    description: t.String({
      minLength: 1,
      maxLength: 256,
      description:
        'Short description for this notification destination. Shown in the Paddle Dashboard.',
    }),
    type: NotificationSettingTypeSchema,
    destination: t.String({
      minLength: 1,
      maxLength: 2048,
      description: 'Webhook endpoint URL or email address.',
    }),
    active: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether Paddle should try to deliver events to this notification destination.',
        default: true,
        readOnly: true,
      }),
    ),
    api_version: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. If omitted, defaults to your account default version.",
      }),
    ),
    include_sensitive_fields: t.Optional(
      t.Boolean({
        description:
          'Whether potentially sensitive fields should be sent to this notification destination. If omitted, defaults to `false`.',
        default: false,
      }),
    ),
    subscribed_events: t.Array(EventTypeNameSchema, {
      description:
        'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
    }),
    endpoint_secret_key: t.ReadonlyOptional(
      t.String({
        pattern: '^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$',
        description:
          'Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.',
        readOnly: true,
      }),
    ),
    traffic_source: t.Optional(NotificationSettingTrafficSourceSchema),
  },
  {
    title: 'NotificationSettingCreate',
    description: 'Represents a notification destination when creating notification destinations.',
  },
)

export const NotificationSettingUpdateSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        description:
          'Short description for this notification destination. Shown in the Paddle Dashboard.',
      }),
    ),
    destination: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2048,
        description: 'Webhook endpoint URL or email address.',
      }),
    ),
    active: t.Optional(
      t.Boolean({
        description:
          'Whether Paddle should try to deliver events to this notification destination.',
        default: true,
      }),
    ),
    api_version: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. Defaults to your account default if omitted.",
      }),
    ),
    include_sensitive_fields: t.Optional(
      t.Boolean({
        description:
          'Whether potentially sensitive fields should be sent to this notification destination.',
        default: false,
      }),
    ),
    subscribed_events: t.Optional(
      t.Array(EventTypeNameSchema, {
        description:
          'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
      }),
    ),
    traffic_source: t.Optional(NotificationSettingTrafficSourceSchema),
  },
  {
    title: 'NotificationSettingUpdate',
    description: 'Represents a notification destination when updating notification destinations.',
  },
)

export const NotificationStatusQueryEnumSchema = t.UnionEnum(
  ['delivered', 'failed', 'needs_retry', 'not_attempted'],
  { title: 'Status', default: undefined },
)

export const NotificationIdSchema = t.String({
  pattern: '^ntf_[a-z\\d]{26}$',
  examples: ['ntf_01ghbkd0frb9k95cnhwd1bxpvk'],
  title: 'Notification ID',
  description: 'Unique Paddle ID for this notification, prefixed with `ntf_`.',
  readOnly: true,
})

export const NotificationStatusSchema = t.UnionEnum(
  ['not_attempted', 'needs_retry', 'delivered', 'failed'],
  {
    title: 'notification_status',
    description: 'Status of this notification.',
    readOnly: true,
    default: undefined,
  },
)

export const NotificationPayloadSchema = t.Object(
  {
    event_id: t.Readonly(EventIdSchema),
    event_type: t.Readonly(EventTypeNameSchema),
    occurred_at: t.Readonly(TimestampSchema),
    data: t.Readonly(EventDataSchema),
    notification_id: t.Optional(NotificationIdSchema),
  },
  { description: 'Notification payload. Includes the new or changed event.' },
)

export const NotificationOriginSchema = t.UnionEnum(['event', 'replay'], {
  title: 'NotificationOrigin',
  description: 'Describes how this notification was created.',
  readOnly: true,
  default: undefined,
})

export const NotificationSchema = t.Object(
  {
    id: t.Readonly(NotificationIdSchema),
    type: t.Readonly(EventTypeNameSchema),
    status: t.Readonly(NotificationStatusSchema),
    payload: t.Readonly(NotificationPayloadSchema),
    occurred_at: t.Readonly(TimestampSchema),
    delivered_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this notification was delivered. `null` if not yet delivered successfully.',
        readOnly: true,
      }),
    ),
    replayed_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this notification was replayed. `null` if not replayed.',
        readOnly: true,
      }),
    ),
    origin: t.Readonly(NotificationOriginSchema),
    last_attempt_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description: 'RFC 3339 datetime string of when this notification was last attempted.',
        readOnly: true,
      }),
    ),
    retry_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this notification is scheduled to be retried.',
        readOnly: true,
      }),
    ),
    times_attempted: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'How many times delivery of this notification has been attempted. Automatically incremented by Paddle after an attempt.',
        readOnly: true,
      }),
    ),
    notification_setting_id: t.Readonly(NotificationSettingIdSchema),
  },
  { title: 'Notification', description: 'Represents a notification entity.' },
)

export const NotificationLogIdSchema = t.String({
  pattern: '^ntflog_[a-z\\d]{26}$',
  examples: ['ntflog_01gyfq570sy1nsv2123sbs68kv'],
  title: 'Notification log ID',
  description: 'Unique Paddle ID for this notification log, prefixed with `ntflog_`.',
  readOnly: true,
})

export const NotificationLogSchema = t.Object(
  {
    id: t.Readonly(NotificationLogIdSchema),
    response_code: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        examples: [200],
        description: 'HTTP code sent by the responding server.',
        readOnly: true,
      }),
    ),
    response_content_type: t.Readonly(
      t.Union([t.String(), t.Null()], {
        examples: ['text/plain; charset=UTF-8'],
        description: 'Content-Type sent by the responding server.',
        readOnly: true,
      }),
    ),
    response_body: t.Readonly(
      t.String({
        description:
          'Response body sent by the responding server. Typically empty for success responses.',
        readOnly: true,
      }),
    ),
    attempted_at: t.Readonly(TimestampSchema),
  },
  { title: 'NotificationLog', description: 'Represents a notification log entity.' },
)

export const NotificationReplaySchema = t.Object(
  { notification_id: NotificationIdSchema },
  { title: 'NotificationReplay', description: 'Represents a notification replay entity.' },
)

export const PaypalSchema = t.Object(
  {
    email: t.String({
      examples: ['john.doe@example.com'],
      description: 'Email address associated with the PayPal account.',
    }),
    reference: t.String({ description: 'PayPal payment method identifier.' }),
  },
  { title: 'PayPal', description: 'PayPal metadata' },
)

export const CustomerPaymentMethodSchema = t.Object(
  {
    id: t.Readonly(PaymentMethodIdSchema),
    customer_id: t.Readonly(CustomerIdSchema),
    address_id: t.Readonly(AddressIdSchema),
    type: t.Readonly(CustomerPaymentMethodTypeSchema),
    card: t.Readonly(
      t.Union([CardSchema, t.Null()], {
        description:
          'Information about the credit or debit card saved. `null` unless `type` is `card`.',
        readOnly: true,
      }),
    ),
    paypal: t.Readonly(
      t.Union([PaypalSchema, t.Null()], {
        description:
          'Information about the PayPal payment method saved. `null` unless `type` is `paypal`.',
        readOnly: true,
      }),
    ),
    underlying_details: t.ReadonlyOptional(
      t.Union([UnderlyingDetailsSchema, t.Null()], { readOnly: true }),
    ),
    south_korea_local_card: t.Readonly(
      t.Union([SouthKoreaLocalCardSchema, t.Null()], {
        description:
          'Information about the Korean payment method used to pay. `null` unless `type` is `south_korea_local_card`.',
        readOnly: true,
      }),
    ),
    origin: t.Readonly(CustomerPaymentMethodOriginSchema),
    saved_at: t.Readonly(SavedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
  },
  { title: 'Payment Method', description: 'Represents a customer payment method entity.' },
)

export const PriceCreateSchema = t.Object(
  {
    id: t.Optional(PriceIdSchema),
    description: t.String({
      pattern: '.*\\S.*',
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    type: t.Optional(CatalogTypeSchema),
    name: t.Optional(t.Union([PriceNameSchema, t.Null()])),
    product_id: ProductIdSchema,
    billing_cycle: t.Optional(
      t.Union([DurationSchema, t.Null()], {
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time). If omitted, defaults to `null`.',
      }),
    ),
    trial_period: t.Optional(
      t.Union([PriceTrialDurationCreateSchema, t.Null()], {
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over.\n`null` for no trial period. Requires `billing_cycle`. If omitted, defaults to `null`.',
      }),
    ),
    tax_mode: t.Optional(TaxModeSchema),
    unit_price: MoneySchema,
    unit_price_overrides: t.Optional(
      t.Array(UnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    ),
    quantity: t.Optional(PriceQuantitySchema),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    import_meta: t.Optional(
      t.Union([ImportMetaSchema, t.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'PriceCreate',
    description: 'Represents a price entity when creating prices.',
  },
)

export const ProductCreateSchema = t.Object(
  {
    id: t.Optional(ProductIdSchema),
    name: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 200,
      description: 'Name of this product.',
    }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], { description: 'Short description for this product.' }),
    ),
    type: t.Optional(CatalogTypeSchema),
    tax_category: TaxCategorySchema,
    image_url: t.Optional(
      t.Union([ImageUrlSchema, t.Null(), EmptyStringSchema], {
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      }),
    ),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    import_meta: t.Optional(
      t.Union([ImportMetaSchema, t.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ProductCreate',
    description: 'Represents a product entity when creating products.',
  },
)

export const PriceListIncludeEnumSchema = t.Literal('product')

export const CatalogTypeQueryEnumSchema = t.UnionEnum(['custom', 'standard'], {
  title: 'CatalogType',
  description:
    'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
  default: undefined,
})

export const PriceIncludesSchema = t.Object(
  {
    id: t.Readonly(PriceIdSchema),
    product_id: ProductIdSchema,
    description: t.String({
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    type: CatalogTypeSchema,
    name: t.Union([PriceNameSchema, t.Null()]),
    billing_cycle: t.Union([DurationSchema, t.Null()], {
      description:
        'How often this price should be charged. `null` if price is non-recurring (one-time).',
    }),
    trial_period: t.Union([PriceTrialDurationSchema, t.Null()], {
      description:
        'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    }),
    tax_mode: TaxModeSchema,
    unit_price: MoneySchema,
    unit_price_overrides: t.Array(UnitPriceOverrideSchema, {
      maxItems: 250,
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
    quantity: PriceQuantitySchema,
    status: StatusSchema,
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    product: t.Optional(ProductSchema),
  },
  { title: 'PriceIncludes', description: 'Represents a price entity with included entities.' },
)

export const PriceIncludeEnumSchema = t.Literal('product')

export const PriceWithProductCollectionIncludesSchema = t.Object(
  {
    id: t.Readonly(PriceIdSchema),
    product_id: ProductIdSchema,
    description: t.String({
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    type: CatalogTypeSchema,
    name: t.Union([PriceNameSchema, t.Null()]),
    billing_cycle: t.Union([DurationSchema, t.Null()], {
      description:
        'How often this price should be charged. `null` if price is non-recurring (one-time).',
    }),
    trial_period: t.Union([PriceTrialDurationSchema, t.Null()], {
      description:
        'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    }),
    tax_mode: TaxModeSchema,
    unit_price: MoneySchema,
    unit_price_overrides: t.Array(UnitPriceOverrideSchema, {
      maxItems: 250,
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
    quantity: PriceQuantitySchema,
    status: StatusSchema,
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    product: t.Optional(ProductSchema),
  },
  {
    title: 'PriceWithProductCollectionIncludes',
    description: 'Represents a price entity with included entities, including product collections.',
  },
)

export const PriceTrialDurationUpdateSchema = t.Object(
  {
    interval: t.Optional(DurationIntervalSchema),
    frequency: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Amount of time.' }),
    ),
    requires_payment_method: t.Optional(PriceRequiresPaymentMethodSchema),
    unit_price: t.Optional(
      t.Union([MoneyOptionalCurrencySchema, t.Null()], {
        description:
          'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
      }),
    ),
    unit_price_overrides: t.Optional(
      t.Array(PriceTrialUnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
      }),
    ),
  },
  { title: 'Price Trial Duration' },
)

export const PriceUpdateSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 2,
        maxLength: 500,
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      }),
    ),
    type: t.Optional(CatalogTypeSchema),
    name: t.Optional(t.Union([PriceNameSchema, t.Null()])),
    billing_cycle: t.Optional(
      t.Union([DurationSchema, t.Null()], {
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      }),
    ),
    trial_period: t.Optional(
      t.Union([PriceTrialDurationUpdateSchema, t.Null()], {
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      }),
    ),
    tax_mode: t.Optional(TaxModeSchema),
    unit_price: t.Optional(MoneySchema),
    unit_price_overrides: t.Optional(
      t.Array(UnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    ),
    quantity: t.Optional(PriceQuantitySchema),
    status: t.Optional(StatusSchema),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'PriceUpdate',
    description: 'Represents a price entity when updating prices.',
  },
)

export const TransactionPricingPreviewLineItemDiscountSchema = t.Object(
  {
    discount: DiscountSchema,
    total: t.String({
      examples: ['0'],
      description: 'Total amount discounted as a result of this discount.',
    }),
    formatted_total: t.String({
      examples: ['$0'],
      description:
        "Total amount discounted as a result of this discount in the format of a given currency. '",
    }),
  },
  {
    title: 'Price preview discounts',
    description:
      'Array of discounts applied to this preview line item. Empty if no discounts applied.',
  },
)

export const TransactionPricingPreviewLineItemSchema = t.Object(
  {
    price: PriceSchema,
    quantity: t.Integer({
      maximum: 9007199254740991,
      description: 'Quantity of this preview line item.',
    }),
    tax_rate: t.String({
      examples: ['0.2'],
      description: 'Rate used to calculate tax for this preview line item.',
    }),
    unit_totals: TotalsSchema,
    formatted_unit_totals: TotalsSchema,
    totals: TotalsSchema,
    formatted_totals: TotalsSchema,
    product: ProductSchema,
    discounts: t.Array(TransactionPricingPreviewLineItemDiscountSchema),
  },
  {
    title: 'Price preview line item',
    description:
      'Information about line items for this preview. Includes totals calculated by Paddle. Considered the source of truth for line item totals.',
  },
)

export const TransactionPricingPreviewDetailsSchema = t.Object(
  { line_items: t.Array(TransactionPricingPreviewLineItemSchema) },
  {
    title: 'Price preview details',
    description:
      'Calculated totals for a price preview, including discounts, tax, and currency conversion.',
    readOnly: true,
  },
)

export const PaymentMethodTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'payment_method_type',
    description: 'Type of payment method available for use in the checkout.',
    default: undefined,
  },
)

export const TransactionPricingPreviewResponseSchema = t.Object({
  customer_id: t.Union([CustomerIdSchema, t.Null()], {
    description: 'Paddle ID of the customer that this preview is for, prefixed with `ctm_`.',
  }),
  address_id: t.Union([AddressIdSchema, t.Null()], {
    description:
      'Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
  }),
  business_id: t.Union([BusinessIdSchema, t.Null()], {
    description: 'Paddle ID of the business that this preview is for, prefixed with `biz_`.',
  }),
  currency_code: t.Union([CurrencyCodeSchema, t.Null()], {
    description: 'Supported three-letter ISO 4217 currency code.',
  }),
  discount_id: t.Union([DiscountIdSchema, t.Null()], {
    description: 'Paddle ID of the discount applied to this preview, prefixed with `dsc_`.',
  }),
  address: t.Union([AddressPreviewSchema, t.Null()], {
    description:
      'Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
  }),
  customer_ip_address: t.Union([t.String(), t.Null()], {
    description:
      'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
  }),
  details: t.Readonly(TransactionPricingPreviewDetailsSchema),
  available_payment_methods: t.Readonly(t.Array(PaymentMethodTypeSchema, { readOnly: true })),
})

export const AddressPreviewCreateSchema = t.Object(
  {
    postal_code: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['11105-1803'],
        description:
          'ZIP or postal code of this address. Include for more accurate tax calculations.',
      }),
    ),
    country_code: CountryCodeSchema,
  },
  {
    title: 'AddressPreview',
    description: 'Represents an address entity when previewing addresses.',
  },
)

export const TransactionPricingPreviewItemSchema = t.Object(
  {
    price_id: t.Optional(PriceIdSchema),
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Quantity of the item to preview.',
    }),
  },
  { title: 'Price preview item', writeOnly: true },
)

export const TransactionPricingPreviewRequestSchema = t.Object(
  {
    customer_id: t.Optional(
      t.Union([CustomerIdSchema, t.Null()], {
        description: 'Paddle ID of the customer that this preview is for, prefixed with `ctm_`.',
      }),
    ),
    address_id: t.Optional(
      t.Union([AddressIdSchema, t.Null()], {
        description:
          'Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      }),
    ),
    business_id: t.Optional(
      t.Union([BusinessIdSchema, t.Null()], {
        description: 'Paddle ID of the business that this preview is for, prefixed with `biz_`.',
      }),
    ),
    currency_code: t.Optional(
      t.Union([CurrencyCodeSchema, t.Null()], {
        description: 'Supported three-letter ISO 4217 currency code.',
      }),
    ),
    discount_id: t.Optional(
      t.Union([DiscountIdSchema, t.Null()], {
        description: 'Paddle ID of the discount applied to this preview, prefixed with `dsc_`.',
      }),
    ),
    address: t.Optional(
      t.Union([AddressPreviewCreateSchema, t.Null()], {
        description:
          'Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      }),
    ),
    customer_ip_address: t.Optional(
      t.Union([t.String(), t.Null()], {
        description:
          'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      }),
    ),
    items: t.Array(TransactionPricingPreviewItemSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'List of items to preview price calculations for.',
      writeOnly: true,
    }),
  },
  { title: 'Price preview request' },
)

export const ProductIncludeEnumSchema = t.Literal('prices')

export const TaxCategoryQueryEnumSchema = t.UnionEnum(
  [
    'digital-goods',
    'ebooks',
    'implementation-services',
    'professional-services',
    'saas',
    'software-programming-services',
    'standard',
    'training-services',
    'website-hosting',
  ],
  { title: 'Tax category', default: undefined },
)

export const ProductIncludesSchema = t.Object(
  {
    id: t.Readonly(ProductIdSchema),
    name: ProductNameSchema,
    description: t.Union([t.String(), t.Null()], {
      description: 'Short description for this product.',
    }),
    type: CatalogTypeSchema,
    tax_category: TaxCategorySchema,
    image_url: t.Union([ImageUrlSchema, t.Null(), EmptyStringSchema], {
      description:
        'Image for this product. Included in the checkout and on some customer documents.',
    }),
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    status: StatusSchema,
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    prices: t.Optional(
      t.Array(PriceSchema, {
        description:
          'Prices for this product. Returned when the `include` parameter is used with the `prices` value.',
      }),
    ),
  },
  {
    title: 'Product with includes',
    description: 'Represents a product entity with included entities.',
  },
)

export const ProductUpdateSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 200,
        description: 'Name of this product.',
      }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], { description: 'Short description for this product.' }),
    ),
    type: t.Optional(CatalogTypeSchema),
    tax_category: t.Optional(TaxCategorySchema),
    image_url: t.Optional(
      t.Union([ImageUrlSchema, t.Null(), EmptyStringSchema], {
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      }),
    ),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    status: t.Optional(StatusSchema),
  },
  {
    additionalProperties: false,
    title: 'ProductUpdate',
    description: 'Represents a product entity when updating products.',
  },
)

export const ReportStatusQueryEnumSchema = t.UnionEnum(['pending', 'ready', 'failed', 'expired'], {
  default: undefined,
})

export const ReportTypeAdjustmentsSchema = t.UnionEnum(['adjustments', 'adjustment_line_items'], {
  examples: ['adjustments'],
  title: 'AdjustmentsReportType',
  description: 'Type of report.',
  default: undefined,
})

export const ReportFilterAdjustmentsNameSchema = t.UnionEnum(
  ['action', 'currency_code', 'status', 'updated_at'],
  { default: undefined },
)

export const OperatorSchema = t.UnionEnum(['lt', 'gte'], {
  examples: ['lt'],
  title: 'FilterOperator',
  description: 'Operator to use when filtering.',
  default: undefined,
})

export const ReportFilterAdjustmentsSchema = t.Object(
  {
    name: ReportFilterAdjustmentsNameSchema,
    operator: t.Union([OperatorSchema, t.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
    value: t.Union(
      [
        t.Array(AdjustmentStatusSchema),
        t.Array(AdjustmentActionSchema),
        TimestampSchema,
        t.Date(),
        t.Array(t.String()),
        t.String(),
      ],
      {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      },
    ),
  },
  {
    title: 'AdjustmentsReportFilters',
    description:
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
  },
)

export const ReportAdjustmentsModelSchema = t.Object(
  {
    id: t.Readonly(PaddleIdSchema),
    status: t.Readonly(ReportStatusSchema),
    rows: t.Readonly(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    ),
    expires_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    ),
    updated_at: t.Readonly(UpdatedAtSchema),
    created_at: t.Readonly(CreatedAtSchema),
    type: ReportTypeAdjustmentsSchema,
    filters: t.Array(ReportFilterAdjustmentsSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
  },
  {
    title: 'Adjustments reports',
    description: 'Entity when working with reports for adjustments or adjustment line items.',
  },
)

export const ReportTypeTransactionsSchema = t.UnionEnum(
  ['transactions', 'transaction_line_items'],
  {
    examples: ['transactions'],
    title: 'TransactionsReportType',
    description: 'Type of report.',
    default: undefined,
  },
)

export const ReportFilterTransactionsItemNameSchema = t.UnionEnum(
  ['collection_mode', 'currency_code', 'origin', 'status', 'updated_at'],
  {
    title: 'TransactionsReportFilterName',
    description: 'Field name to filter by.',
    default: undefined,
  },
)

export const ReportFilterTransactionsSchema = t.Object(
  {
    name: ReportFilterTransactionsItemNameSchema,
    operator: t.Union([OperatorSchema, t.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
    value: t.Union([t.Array(t.String()), t.String()], {
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  },
  { title: 'TransactionsReportFilters' },
)

export const ReportTransactionsModelSchema = t.Object(
  {
    id: t.Readonly(PaddleIdSchema),
    status: t.Readonly(ReportStatusSchema),
    rows: t.Readonly(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    ),
    expires_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    ),
    updated_at: t.Readonly(UpdatedAtSchema),
    created_at: t.Readonly(CreatedAtSchema),
    type: ReportTypeTransactionsSchema,
    filters: t.Array(ReportFilterTransactionsSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
  },
  {
    title: 'Transactions reports',
    description: 'Entity when working with reports for transaction or transaction line items.',
  },
)

export const ReportTypeProductsPricesSchema = t.Literal('products_prices', {
  examples: ['products_prices'],
  title: 'ProductsPricesReportType',
  description: 'Type of report.',
})

export const ReportFilterProductsPricesNameSchema = t.UnionEnum(
  [
    'product_status',
    'price_status',
    'product_type',
    'price_type',
    'product_updated_at',
    'price_updated_at',
  ],
  {
    title: 'ProductPricesReportFilterName',
    description: 'Field name to filter by.',
    default: undefined,
  },
)

export const ReportFilterProductsPricesSchema = t.Object(
  {
    name: ReportFilterProductsPricesNameSchema,
    operator: t.Union([OperatorSchema, t.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
    value: t.Union([t.Array(t.String()), t.String()], { description: 'Value to filter by.' }),
  },
  { title: 'ProductPricesReportFilters', description: 'List of filters applied to this report.' },
)

export const ReportProductsPricesModelSchema = t.Object(
  {
    id: t.Readonly(PaddleIdSchema),
    status: t.Readonly(ReportStatusSchema),
    rows: t.Readonly(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    ),
    expires_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    ),
    updated_at: t.Readonly(UpdatedAtSchema),
    created_at: t.Readonly(CreatedAtSchema),
    type: ReportTypeProductsPricesSchema,
    filters: t.Array(ReportFilterProductsPricesSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
  },
  {
    title: 'Products and prices report',
    description: 'Entity when working with a products and prices report.',
  },
)

export const ReportTypeDiscountsSchema = t.Literal('discounts', {
  examples: ['discounts'],
  title: 'DiscountsReportType',
  description: 'Type of report.',
})

export const ReportFilterDiscountsItemNameSchema = t.UnionEnum(['type', 'status', 'updated_at'], {
  title: 'DiscountsReportFilterName',
  description: 'Field name to filter by.',
  default: undefined,
})

export const ReportFilterDiscountsSchema = t.Object(
  {
    name: ReportFilterDiscountsItemNameSchema,
    operator: t.Union([OperatorSchema, t.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
    value: t.Union([t.Array(t.String()), t.String()], {
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  },
  { title: 'DiscountsReportFilters', description: 'List of filters applied to this report.' },
)

export const ReportDiscountsModelSchema = t.Object(
  {
    id: t.Readonly(PaddleIdSchema),
    status: t.Readonly(ReportStatusSchema),
    rows: t.Readonly(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    ),
    expires_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    ),
    updated_at: t.Readonly(UpdatedAtSchema),
    created_at: t.Readonly(CreatedAtSchema),
    type: ReportTypeDiscountsSchema,
    filters: t.Array(ReportFilterDiscountsSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
  },
  { title: 'Discounts report', description: 'Entity when working with a discounts report.' },
)

export const ReportTypeBalanceSchema = t.Literal('balance', {
  examples: ['balance'],
  title: 'BalanceReportType',
  description: 'Type of report.',
  deprecated: true,
})

export const ReportFilterBalanceNameSchema = t.Literal('updated_at', {
  title: 'BalanceReportFilterName',
  description: 'Field name to filter by.',
})

export const ReportFilterBalanceSchema = t.Object(
  {
    name: ReportFilterBalanceNameSchema,
    operator: t.Union([OperatorSchema, t.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
    value: t.Union([t.Array(t.String()), t.String()], {
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  },
  { title: 'BalanceReportFilters', description: 'List of filters applied to this report.' },
)

export const ReportBalanceModelSchema = t.Object(
  {
    id: t.Readonly(PaddleIdSchema),
    status: t.Readonly(ReportStatusSchema),
    rows: t.Readonly(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    ),
    expires_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    ),
    updated_at: t.Readonly(UpdatedAtSchema),
    created_at: t.Readonly(CreatedAtSchema),
    type: ReportTypeBalanceSchema,
    filters: t.Array(ReportFilterBalanceSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
  },
  {
    title: 'Balance report',
    description: 'Entity when working with a balance report. Deprecated.',
    deprecated: true,
  },
)

export const ReportTypePayoutReconciliationSchema = t.Literal('payout_reconciliation', {
  examples: ['payout_reconciliation'],
  title: 'PayoutReconciliationReportType',
  description: 'Type of report.',
})

export const ReportFilterReconciliationNameSchema = t.UnionEnum(
  [
    'remittance_reference',
    'transaction_updated_at',
    'balance_movement_date',
    'balance_movement_type',
  ],
  {
    title: 'ReconciliationReportFilterName',
    description: 'Field name to filter by.',
    default: undefined,
  },
)

export const BalanceMovementTypeSchema = t.UnionEnum(
  [
    'rebate',
    'swift_fee',
    'sale',
    'refund',
    'chargeback_warning',
    'chargeback_warning_reverse',
    'chargeback',
    'chargeback_reverse',
    'credit',
  ],
  {
    title: 'BalanceMovementType',
    description: 'Type of balance movement to filter by.',
    default: undefined,
  },
)

export const ReportFilterReconciliationSchema = t.Object(
  {
    name: ReportFilterReconciliationNameSchema,
    operator: t.Union([OperatorSchema, t.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
    }),
    value: t.Union([t.Array(t.String()), t.String(), t.Array(BalanceMovementTypeSchema)], {
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  },
  { description: 'List of filters applied to this report.' },
)

export const ReportPayoutReconciliationModelSchema = t.Object(
  {
    id: t.Readonly(PaddleIdSchema),
    status: t.Readonly(ReportStatusSchema),
    rows: t.Readonly(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    ),
    expires_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    ),
    updated_at: t.Readonly(UpdatedAtSchema),
    created_at: t.Readonly(CreatedAtSchema),
    type: ReportTypePayoutReconciliationSchema,
    filters: t.Array(ReportFilterReconciliationSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
  },
  {
    title: 'Payout reconciliation report',
    description: 'Entity when working with a reconciliation report.',
  },
)

export const ReportTypeCheckoutsSchema = t.Literal('checkouts', {
  examples: ['checkouts'],
  title: 'CheckoutsReportType',
  description: 'Type of report.',
})

export const ReportFilterCheckoutsNameSchema = t.UnionEnum(
  ['checkout_created_at', 'customer_country_code'],
  {
    title: 'CheckoutsReportFilterName',
    description: 'Field name to filter by.',
    default: undefined,
  },
)

export const ReportFilterCheckoutsSchema = t.Object(
  {
    name: ReportFilterCheckoutsNameSchema,
    operator: t.Union([OperatorSchema, t.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
    }),
    value: t.Union([t.Array(t.String()), t.String()], {
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  },
  { description: 'List of filters applied to this report.' },
)

export const ReportCheckoutsModelSchema = t.Object(
  {
    id: t.Readonly(PaddleIdSchema),
    status: t.Readonly(ReportStatusSchema),
    rows: t.Readonly(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    ),
    expires_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    ),
    updated_at: t.Readonly(UpdatedAtSchema),
    created_at: t.Readonly(CreatedAtSchema),
    type: ReportTypeCheckoutsSchema,
    filters: t.Array(ReportFilterCheckoutsSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
    }),
  },
  { title: 'Checkouts report', description: 'Entity when working with a checkouts report.' },
)

export const ReportTypeSubscriptionsSchema = t.Literal('subscriptions', {
  examples: ['subscriptions'],
  title: 'SubscriptionsReportType',
  description: 'Type of report.',
})

export const ReportFilterSubscriptionsNameSchema = t.UnionEnum(
  [
    'subscription_status',
    'subscription_created_at',
    'customer_country_code',
    'subscription_scheduled_change_action',
  ],
  {
    title: 'SubscriptionsReportFilterName',
    description: 'Field name to filter by.',
    default: undefined,
  },
)

export const SubscriptionStatusFilterSchema = t.UnionEnum(
  ['active', 'canceled', 'past_due', 'paused', 'trialing'],
  {
    title: 'SubscriptionStatusFilter',
    description: 'Subscription status to filter by.',
    default: undefined,
  },
)

export const SubscriptionScheduledChangeActionFilterSchema = t.UnionEnum(
  ['cancel', 'pause', 'resume', 'none'],
  {
    title: 'SubscriptionScheduledChangeActionFilter',
    description: 'Scheduled change action to filter by.',
    default: undefined,
  },
)

export const ReportFilterSubscriptionsSchema = t.Object(
  {
    name: ReportFilterSubscriptionsNameSchema,
    operator: t.Union([OperatorSchema, t.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
    }),
    value: t.Union(
      [
        t.Array(t.String()),
        t.String(),
        t.Array(SubscriptionStatusFilterSchema),
        t.Array(SubscriptionScheduledChangeActionFilterSchema),
      ],
      {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      },
    ),
  },
  { title: 'SubscriptionsReportFilters', description: 'List of filters applied to this report.' },
)

export const ReportSubscriptionsModelSchema = t.Object(
  {
    id: t.Readonly(PaddleIdSchema),
    status: t.Readonly(ReportStatusSchema),
    rows: t.Readonly(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    ),
    expires_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    ),
    updated_at: t.Readonly(UpdatedAtSchema),
    created_at: t.Readonly(CreatedAtSchema),
    type: ReportTypeSubscriptionsSchema,
    filters: t.Array(ReportFilterSubscriptionsSchema, {
      maxItems: 10,
      description:
        "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
    }),
  },
  {
    title: 'Subscriptions report',
    description: 'Entity when working with a subscriptions report.',
  },
)

export const ReportSchema = t.Union(
  [
    ReportAdjustmentsModelSchema,
    ReportTransactionsModelSchema,
    ReportProductsPricesModelSchema,
    ReportDiscountsModelSchema,
    ReportBalanceModelSchema,
    ReportPayoutReconciliationModelSchema,
    ReportCheckoutsModelSchema,
    ReportSubscriptionsModelSchema,
  ],
  { title: 'Report', description: 'Represents a report entity.' },
)

export const ReportFilterAdjustmentsCreateSchema = t.Object(
  {
    name: t.Optional(ReportFilterAdjustmentsNameSchema),
    operator: t.Optional(
      t.Union([OperatorSchema, t.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    ),
    value: t.Optional(
      t.Union(
        [
          t.Array(AdjustmentStatusSchema),
          t.Array(AdjustmentActionSchema),
          TimestampSchema,
          t.Date(),
          t.Array(t.String()),
          t.String(),
        ],
        {
          description:
            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
        },
      ),
    ),
  },
  {
    title: 'AdjustmentsReportFiltersCreate',
    description:
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
  },
)

export const ReportAdjustmentsCreateModelSchema = t.Object(
  {
    type: ReportTypeAdjustmentsSchema,
    filters: t.Optional(
      t.Array(ReportFilterAdjustmentsCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
    ),
  },
  {
    title: 'Adjustments reports',
    description: 'Entity when working with reports for adjustments or adjustment line items.',
  },
)

export const ReportFilterTransactionsCreateSchema = t.Object(
  {
    name: t.Optional(ReportFilterTransactionsItemNameSchema),
    operator: t.Optional(
      t.Union([OperatorSchema, t.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    ),
    value: t.Optional(
      t.Union([t.Array(t.String()), t.String()], {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
    ),
  },
  { title: 'TransactionsReportFiltersCreate' },
)

export const ReportTransactionsCreateModelSchema = t.Object(
  {
    type: ReportTypeTransactionsSchema,
    filters: t.Optional(
      t.Array(ReportFilterTransactionsCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
    ),
  },
  {
    title: 'Transactions reports',
    description: 'Entity when working with reports for transaction or transaction line items.',
  },
)

export const ReportFilterProductsPricesCreateSchema = t.Object(
  {
    name: t.Optional(ReportFilterProductsPricesNameSchema),
    operator: t.Optional(
      t.Union([OperatorSchema, t.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    ),
    value: t.Optional(
      t.Union([t.Array(t.String()), t.String()], { description: 'Value to filter by.' }),
    ),
  },
  {
    title: 'ProductPricesReportFiltersCreate',
    description: 'List of filters applied to this report.',
  },
)

export const ReportProductsPricesCreateModelSchema = t.Object(
  {
    type: ReportTypeProductsPricesSchema,
    filters: t.Optional(
      t.Array(ReportFilterProductsPricesCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
    ),
  },
  {
    title: 'Products and prices report',
    description: 'Entity when working with a products and prices report.',
  },
)

export const ReportFilterDiscountsCreateSchema = t.Object(
  {
    name: t.Optional(ReportFilterDiscountsItemNameSchema),
    operator: t.Optional(
      t.Union([OperatorSchema, t.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    ),
    value: t.Optional(
      t.Union([t.Array(t.String()), t.String()], {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
    ),
  },
  { title: 'DiscountsReportFiltersCreate', description: 'List of filters applied to this report.' },
)

export const ReportDiscountsCreateModelSchema = t.Object(
  {
    type: ReportTypeDiscountsSchema,
    filters: t.Optional(
      t.Array(ReportFilterDiscountsCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
    ),
  },
  { title: 'Discounts report', description: 'Entity when working with a discounts report.' },
)

export const ReportFilterBalanceCreateSchema = t.Object(
  {
    name: t.Optional(ReportFilterBalanceNameSchema),
    operator: t.Optional(
      t.Union([OperatorSchema, t.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    ),
    value: t.Optional(
      t.Union([t.Array(t.String()), t.String()], {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
    ),
  },
  { title: 'BalanceReportFiltersCreate', description: 'List of filters applied to this report.' },
)

export const ReportBalanceCreateModelSchema = t.Object(
  {
    type: ReportTypeBalanceSchema,
    filters: t.Optional(
      t.Array(ReportFilterBalanceCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
    ),
  },
  {
    title: 'Balance report',
    description: 'Entity when working with a balance report. Deprecated.',
    deprecated: true,
  },
)

export const ReportFilterReconciliationCreateSchema = t.Object(
  {
    name: t.Optional(ReportFilterReconciliationNameSchema),
    operator: t.Optional(
      t.Union([OperatorSchema, t.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
      }),
    ),
    value: t.Optional(
      t.Union([t.Array(t.String()), t.String(), t.Array(BalanceMovementTypeSchema)], {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
    ),
  },
  { title: 'ReconciliationFiltersCreate', description: 'List of filters applied to this report.' },
)

export const ReportPayoutReconciliationCreateModelSchema = t.Object(
  {
    type: ReportTypePayoutReconciliationSchema,
    filters: t.Optional(
      t.Array(ReportFilterReconciliationCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
    ),
  },
  {
    title: 'Payout reconciliation report',
    description: 'Entity when working with a reconciliation report.',
  },
)

export const ReportFilterCheckoutsCreateSchema = t.Object(
  {
    name: t.Optional(ReportFilterCheckoutsNameSchema),
    operator: t.Optional(
      t.Union([OperatorSchema, t.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
      }),
    ),
    value: t.Optional(
      t.Union([t.Array(t.String()), t.String()], {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
    ),
  },
  { title: 'CheckoutsFiltersCreate', description: 'List of filters applied to this report.' },
)

export const ReportCheckoutsCreateModelSchema = t.Object(
  {
    type: ReportTypeCheckoutsSchema,
    filters: t.Optional(
      t.Array(ReportFilterCheckoutsCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
      }),
    ),
  },
  { title: 'Checkouts report', description: 'Entity when working with a checkouts report.' },
)

export const ReportFilterSubscriptionsCreateSchema = t.Object(
  {
    name: t.Optional(ReportFilterSubscriptionsNameSchema),
    operator: t.Optional(
      t.Union([OperatorSchema, t.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
      }),
    ),
    value: t.Optional(
      t.Union(
        [
          t.Array(t.String()),
          t.String(),
          t.Array(SubscriptionStatusFilterSchema),
          t.Array(SubscriptionScheduledChangeActionFilterSchema),
        ],
        {
          description:
            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
        },
      ),
    ),
  },
  {
    title: 'SubscriptionsReportFiltersCreate',
    description: 'List of filters applied to this report.',
  },
)

export const ReportSubscriptionsCreateModelSchema = t.Object(
  {
    type: ReportTypeSubscriptionsSchema,
    filters: t.Optional(
      t.Array(ReportFilterSubscriptionsCreateSchema, {
        maxItems: 10,
        description:
          "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
      }),
    ),
  },
  {
    title: 'Subscriptions report',
    description: 'Entity when working with a subscriptions report.',
  },
)

export const ReportCreateSchema = t.Union(
  [
    ReportAdjustmentsCreateModelSchema,
    ReportTransactionsCreateModelSchema,
    ReportProductsPricesCreateModelSchema,
    ReportDiscountsCreateModelSchema,
    ReportBalanceCreateModelSchema,
    ReportPayoutReconciliationCreateModelSchema,
    ReportCheckoutsCreateModelSchema,
    ReportSubscriptionsCreateModelSchema,
  ],
  { title: 'ReportCreate', description: 'Represents a report entity.' },
)

export const GetReportCsvDataSchema = t.Object(
  { url: t.String({ description: 'URL of the requested resource.' }) },
  { title: 'Report CSV' },
)

export const GetReportCsvResponseSchema = t.Object({
  meta: MetaSchema,
  data: GetReportCsvDataSchema,
})

export const RootEnvironmentSchema = t.UnionEnum(['production', 'sandbox'], {
  title: 'API environment',
  description: 'Environment that the API is serving the request in.',
  default: undefined,
})

export const RootApiSchema = t.Object(
  {
    name: t.String({ description: 'Human-readable name of the API.' }),
    version: t.String({ description: 'Version of the API serving this request.' }),
    environment: RootEnvironmentSchema,
    documentation_url: t.String({
      format: 'uri',
      description: 'Link to the API reference documentation.',
    }),
  },
  {
    title: 'API details',
    description:
      'Information about the Paddle API serving this request. Always present, even for requests without valid credentials.',
  },
)

export const RootAuthTypeSchema = t.UnionEnum(['api_key', 'oauth', 'client_token', 'session'], {
  title: 'Authentication type',
  description:
    "Authentication method used for this request. `null` when the request doesn't have valid credentials.",
  default: undefined,
})

export const RootCallerAccountSchema = t.Object(
  {
    id: t.String({ description: 'Unique Paddle ID for this account, prefixed with `slr_`.' }),
    name: t.String({ description: 'Name of this account.' }),
  },
  {
    title: 'Caller account',
    description:
      "Account that the caller is authenticated against. `null` when the request doesn't have valid credentials.",
  },
)

export const RootCallerSchema = t.Object(
  {
    auth_type: t.Union([RootAuthTypeSchema, t.Null()], {
      description:
        "Authentication method used for this request. `null` when the request doesn't have valid credentials.",
    }),
    account: t.Union([RootCallerAccountSchema, t.Null()], {
      description:
        "Account that the caller is authenticated against. `null` when the request doesn't have valid credentials.",
    }),
    permissions: t.Array(t.String(), {
      description:
        "Names of the permissions granted to the caller, for example `transaction.read`. Empty when the request doesn't have valid credentials.",
    }),
  },
  { title: 'Caller', description: 'Information about the caller making this request.' },
)

export const RootContextSchema = t.Object(
  { api: RootApiSchema, caller: RootCallerSchema },
  {
    title: 'API root',
    description:
      'Represents the API root entity, with information about the Paddle API and the caller making the request.',
  },
)

export const DefaultTaxModeSchema = t.UnionEnum(['exclusive', 'inclusive', 'location'], {
  title: 'Tax mode',
  description:
    'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
  default: undefined,
})

export const StatementDescriptorNameSchema = t.String({
  pattern: '^[A-Z\\d ][A-Z\\d. ]*[A-Z\\d ]$',
  minLength: 2,
  maxLength: 10,
  examples: ['AEROEDIT'],
  title: 'Statement descriptor name',
  description:
    "Name that appears on the customer's bank or card statement. 2-10 characters. May contain uppercase letters, digits, spaces, and dots; must contain at least one letter; dots can't be the first or last character.",
})

export const StatementDescriptorPreviewSchema = t.Object(
  {
    default: t.Readonly(
      t.String({
        examples: ['PADDLE.NET* AEROEDIT'],
        description:
          'Descriptor shown for most payments: the Paddle prefix followed directly by `name`.',
        readOnly: true,
      }),
    ),
    paypal: t.Readonly(
      t.String({
        examples: ['PAYPAL *PADDLE.NET'],
        description: 'Descriptor shown when the payment is made with PayPal.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Statement descriptor preview',
    description: 'Descriptors a customer may see on their statement, composed by Paddle.',
  },
)

export const StatementDescriptorSettingsSchema = t.Object(
  { name: StatementDescriptorNameSchema, preview: t.Readonly(StatementDescriptorPreviewSchema) },
  {
    title: 'Statement descriptor settings',
    description: 'Represents the statement descriptor settings for your account.',
  },
)

export const SimulationKindSchema = t.UnionEnum(['single_event', 'scenario'], {
  examples: ['single_event', 'scenario'],
  title: 'Simulation kind',
  description: 'Type of simulation.',
  default: undefined,
})

export const SimulationTypeSchema = t.Object(
  {
    name: t.String({
      examples: ['subscription_creation', 'customer.created'],
      description:
        'Type of simulation sent by Paddle. Single event simulations are in the format `entity.event_type`; scenario simulations are in `snake_case`.',
    }),
    label: t.String({
      examples: ['Subscription created from a checkout', 'customer.created'],
      description:
        'Descriptive label for this simulation type. Typically gives more context about a scenario. Single event simulations are in the format `entity.event_type`.',
    }),
    description: t.String({
      examples: ['`subscription.created` events occur when a subscription is created.'],
      description: 'Short description of this simulation type.',
    }),
    group: t.String({
      examples: ['Subscriptions'],
      description:
        'Group for this simulation type. Typically the entity that this event relates to.',
    }),
    type: SimulationKindSchema,
    events: t.Array(EventTypeNameSchema, {
      description: 'List of events that will be sent for this simulation type.',
    }),
  },
  { title: 'Simulation type', description: 'Represents a simulation type.', readOnly: true },
)

export const SimulationIdSchema = t.String({
  pattern: '^ntfsim_[a-z\\d]{26}$',
  examples: ['ntfsim_01ghbkd0frb9k95cnhwd1bxpvk'],
  title: 'Simulation ID',
  description: 'Unique Paddle ID for this simulation, prefixed with `ntfsim_`.',
  readOnly: true,
})

export const SimulationPayloadSchema = t.Object(
  {},
  {
    title: 'Simulation payload',
    description: 'Simulation payload. A JSON object that matches the schema for an event type.',
  },
)

export const SimulationStandardEventsModelSchema = t.Object(
  {
    id: SimulationIdSchema,
    status: StatusSchema,
    notification_setting_id: t.Readonly(NotificationSettingIdSchema),
    name: t.String({ description: 'Name of this simulation.' }),
    type: EventTypeNameSchema,
    payload: t.Union([SimulationPayloadSchema, t.Null()], { description: 'Simulation payload.' }),
    config: t.Null(),
    last_run_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  { title: 'Single event', description: 'Single event simulations play a single event.' },
)

export const SimulationScenarioEventsTypeSchema = t.UnionEnum(
  [
    'subscription_creation',
    'subscription_renewal',
    'subscription_pause',
    'subscription_resume',
    'subscription_cancellation',
  ],
  {
    title: 'SimulationScenarioType',
    description: 'Scenario for a simulation.',
    default: undefined,
  },
)

export const SimulationConfigSubscriptionCancellationEntitiesSchema = t.Object(
  {
    subscription_id: t.Union([SubscriptionIdSchema, t.Null()], {
      description:
        'Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.',
    }),
  },
  {
    title: 'SimulationSubscriptionCancellationConfigEntities',
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export const SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema = t.UnionEnum(
  ['next_billing_period', 'immediately'],
  { default: undefined },
)

export const SimulationConfigSubscriptionCancellationOptionsSchema = t.Object(
  {
    effective_from: SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema,
    has_past_due_transaction: t.Boolean({
      description:
        'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
      default: false,
    }),
  },
  {
    title: 'SimulationSubscriptionCancellationConfigOptions',
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  },
)

export const SimulationConfigSubscriptionCancellationSchema = t.Object(
  {
    entities: SimulationConfigSubscriptionCancellationEntitiesSchema,
    options: SimulationConfigSubscriptionCancellationOptionsSchema,
  },
  {
    title: 'SimulationSubscriptionCancellationConfig',
    description: 'Configuration for subscription canceled simulations.',
  },
)

export const SubscriptionItemWithPriceIdSchema = t.Object(
  {
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      examples: [5],
      description: 'Quantity to bill for.',
    }),
    price_id: PriceIdSchema,
  },
  { title: 'Subscription item create with price id' },
)

export const SimulationConfigEntitiesSubscriptionCreationSchema = t.Object(
  {
    customer_id: t.Union([CustomerIdSchema, t.Null()], {
      description: 'Paddle ID of a customer. Adds customer details to webhook payloads.',
    }),
    address_id: t.Union([AddressIdSchema, t.Null()], {
      description:
        'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
    }),
    business_id: t.Union([BusinessIdSchema, t.Null()], {
      description:
        'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
    }),
    payment_method_id: t.Union([PaymentMethodIdSchema, t.Null()], {
      description:
        'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
    }),
    discount_id: t.Union([DiscountIdSchema, t.Null()], {
      description:
        'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
    }),
    transaction_id: t.Union([TransactionIdSchema, t.Null()], {
      description: 'Paddle ID of a transaction. Bases the subscription on the transaction.',
    }),
    items: t.Union([t.Array(SubscriptionItemWithPriceIdSchema), t.Null()], {
      description:
        "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
    }),
  },
  {
    title: 'SimulationSubscriptionCreationConfigEntities',
    description: 'Configuration resources for subscription creation simulations',
  },
)

export const SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema = t.UnionEnum(
  ['new', 'existing_email_matched', 'existing_details_prefilled'],
  { default: undefined },
)

export const SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema = t.UnionEnum(
  ['not_provided', 'new', 'existing_details_prefilled'],
  { default: undefined },
)

export const SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema = t.UnionEnum(
  ['not_provided', 'prefilled', 'entered_by_customer'],
  { default: undefined },
)

export const SimulationConfigSubscriptionCreationOptionsSchema = t.Object(
  {
    customer_simulated_as: SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema,
    business_simulated_as: SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema,
    discount_simulated_as: SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema,
  },
  {
    title: 'SimulationSubscriptionCreationConfigOptions',
    description: 'Options to configure subscription creation simulations.',
  },
)

export const SimulationConfigSubscriptionCreationSchema = t.Object(
  {
    entities: SimulationConfigEntitiesSubscriptionCreationSchema,
    options: SimulationConfigSubscriptionCreationOptionsSchema,
  },
  {
    title: 'SimulationSubscriptionCreationConfig',
    description: 'Configuration for subscription creation simulations.',
  },
)

export const SimulationConfigSubscriptionPauseEntitiesSchema = t.Object(
  {
    subscription_id: t.Union([SubscriptionIdSchema, t.Null()], {
      description:
        'Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.',
    }),
  },
  {
    title: 'SimulationSubscriptionPauseConfigEntities',
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export const SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema = t.UnionEnum(
  ['next_billing_period', 'immediately'],
  { default: undefined },
)

export const SimulationConfigSubscriptionPauseOptionsSchema = t.Object(
  {
    effective_from: SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema,
    has_past_due_transaction: t.Boolean({
      description:
        'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
      default: false,
    }),
  },
  {
    title: 'SimulationSubscriptionPauseConfigOptions',
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  },
)

export const SimulationConfigSubscriptionPauseSchema = t.Object(
  {
    entities: SimulationConfigSubscriptionPauseEntitiesSchema,
    options: SimulationConfigSubscriptionPauseOptionsSchema,
  },
  {
    title: 'SimulationSubscriptionPauseConfig',
    description: 'Configuration for subscription paused simulations.',
  },
)

export const SimulationConfigSubscriptionRenewalEntitiesSchema = t.Object(
  {
    subscription_id: t.Union([SubscriptionIdSchema, t.Null()], {
      description:
        'Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.',
    }),
  },
  {
    title: 'SimulationSubscriptionRenewalConfigEntities',
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export const SimulationConfigOptionsPaymentPaymentOutcomeSchema = t.UnionEnum(
  ['success', 'recovered_existing_payment_method', 'recovered_updated_payment_method', 'failed'],
  { default: undefined },
)

export const SimulationConfigOptionsPaymentDunningExhaustedActionSchema = t.UnionEnum(
  ['subscription_paused', 'subscription_canceled'],
  { default: undefined },
)

export const SimulationConfigOptionsPaymentSchema = t.Object(
  {
    payment_outcome: SimulationConfigOptionsPaymentPaymentOutcomeSchema,
    dunning_exhausted_action: t.Union(
      [SimulationConfigOptionsPaymentDunningExhaustedActionSchema, t.Null()],
      {
        title: 'SimulationConfigOptionDunningExhaustedAction',
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
        default: null,
      },
    ),
  },
  {
    title: 'Payment outcome options',
    description: 'Options to configure simulations based on the payment outcome.',
  },
)

export const SimulationConfigSubscriptionRenewalSchema = t.Object(
  {
    entities: SimulationConfigSubscriptionRenewalEntitiesSchema,
    options: SimulationConfigOptionsPaymentSchema,
  },
  {
    title: 'SimulationSubscriptionRenewalConfig',
    description: 'Configuration for subscription renewed simulations.',
  },
)

export const SimulationConfigSubscriptionResumeEntitiesSchema = t.Object(
  {
    subscription_id: t.Union([SubscriptionIdSchema, t.Null()], {
      description:
        'Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.',
    }),
  },
  {
    title: 'SimulationSubscriptionResumeConfigEntities',
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export const SimulationConfigSubscriptionResumeSchema = t.Object(
  {
    entities: SimulationConfigSubscriptionResumeEntitiesSchema,
    options: SimulationConfigOptionsPaymentSchema,
  },
  {
    title: 'SimulationSubscriptionResumeConfig',
    description: 'Configuration for subscription resumed simulations.',
  },
)

export const SimulationScenarioConfigSchema = t.Object(
  {
    subscription_cancellation: t.Union([SimulationConfigSubscriptionCancellationSchema, t.Null()]),
    subscription_creation: t.Union([SimulationConfigSubscriptionCreationSchema, t.Null()]),
    subscription_pause: t.Union([SimulationConfigSubscriptionPauseSchema, t.Null()]),
    subscription_renewal: t.Union([SimulationConfigSubscriptionRenewalSchema, t.Null()]),
    subscription_resume: t.Union([SimulationConfigSubscriptionResumeSchema, t.Null()]),
  },
  {
    title: 'SimulationScenarioConfig',
    description:
      'Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.',
  },
)

export const SimulationScenarioEventsModelSchema = t.Object(
  {
    id: SimulationIdSchema,
    status: StatusSchema,
    notification_setting_id: t.Readonly(NotificationSettingIdSchema),
    name: t.String({ description: 'Name of this simulation.' }),
    type: SimulationScenarioEventsTypeSchema,
    payload: t.Null(),
    config: t.Union([SimulationScenarioConfigSchema, t.Null()], {
      description:
        'Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.',
    }),
    last_run_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    title: 'Scenario',
    description: 'Scenario simulations play all events sent for a subscription lifecycle event.',
  },
)

export const SimulationSchema = t.Union(
  [SimulationStandardEventsModelSchema, SimulationScenarioEventsModelSchema],
  { title: 'Simulation', description: 'Represents a simulation entity.' },
)

export const SimulationStandardEventsCreateSchema = t.Object(
  {
    notification_setting_id: NotificationSettingIdSchema,
    name: t.String({ description: 'Name of this simulation.' }),
    type: EventTypeNameSchema,
    payload: t.Optional(
      t.Union([SimulationPayloadSchema, t.Null()], {
        description:
          'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. If omitted, Paddle populates with a demo example.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Single event',
    description: 'Represents a simulation entity for a single event when creating.',
  },
)

export const SimulationConfigSubscriptionCancellationEntitiesCreateSchema = t.Object(
  {
    subscription_id: t.Optional(
      t.Union([SubscriptionIdSchema, t.Null()], {
        description:
          'Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'SimulationConfigSubscriptionCancellationEntitiesCreate',
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export const SimulationConfigSubscriptionCancellationOptionsCreateSchema = t.Object(
  {
    effective_from: t.Optional(SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema),
    has_past_due_transaction: t.Optional(
      t.Boolean({
        description:
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
        default: false,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'SimulationConfigSubscriptionCancellationOptionsCreate',
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  },
)

export const SimulationConfigSubscriptionCancellationConfigCreateSchema = t.Object(
  {
    entities: t.Optional(SimulationConfigSubscriptionCancellationEntitiesCreateSchema),
    options: t.Optional(SimulationConfigSubscriptionCancellationOptionsCreateSchema),
  },
  {
    additionalProperties: false,
    title: 'SimulationConfigSubscriptionCancellationConfigCreate',
    description: 'Configuration for subscription canceled simulations.',
  },
)

export const SimulationConfigSubscriptionCancellationCreateSchema = t.Object(
  {
    subscription_cancellation: t.Optional(
      SimulationConfigSubscriptionCancellationConfigCreateSchema,
    ),
    subscription_creation: t.ReadonlyOptional(t.Null()),
    subscription_pause: t.ReadonlyOptional(t.Null()),
    subscription_renewal: t.ReadonlyOptional(t.Null()),
    subscription_resume: t.ReadonlyOptional(t.Null()),
  },
  {
    additionalProperties: false,
    title: 'Subscription cancellation config',
    description: 'Configuration for subscription canceled simulations.',
  },
)

export const SimulationConfigEntitiesSubscriptionCreationNoPricesSchema = t.Object(
  {
    customer_id: t.Optional(
      t.Union([CustomerIdSchema, t.Null()], {
        description: 'Paddle ID of a customer. Adds customer details to webhook payloads.',
      }),
    ),
    address_id: t.Optional(
      t.Union([AddressIdSchema, t.Null()], {
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    business_id: t.Optional(
      t.Union([BusinessIdSchema, t.Null()], {
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    payment_method_id: t.Optional(
      t.Union([PaymentMethodIdSchema, t.Null()], {
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    discount_id: t.Optional(
      t.Union([DiscountIdSchema, t.Null()], {
        description: 'Paddle ID of an existing discount to apply to the simulated subscription.',
      }),
    ),
    items: t.Optional(t.Null()),
    transaction_id: t.Optional(t.Null()),
  },
  {
    additionalProperties: false,
    title: 'Subscription creation config without prices',
    description: 'Configuration resources for subscription creation simulations',
  },
)

export const SubscriptionItemCreateWithPriceIdSchema = t.Object(
  {
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      examples: [5],
      description: 'Quantity to bill for.',
    }),
    price_id: PriceIdSchema,
  },
  { title: 'Subscription item create with price id' },
)

export const SimulationConfigEntitiesSubscriptionCreationItemsSchema = t.Object(
  {
    customer_id: t.Optional(
      t.Union([CustomerIdSchema, t.Null()], {
        description: 'Paddle ID of a customer. Adds customer details to webhook payloads.',
      }),
    ),
    address_id: t.Optional(
      t.Union([AddressIdSchema, t.Null()], {
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    business_id: t.Optional(
      t.Union([BusinessIdSchema, t.Null()], {
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    payment_method_id: t.Optional(
      t.Union([PaymentMethodIdSchema, t.Null()], {
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    discount_id: t.Optional(
      t.Union([DiscountIdSchema, t.Null()], {
        description:
          'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
      }),
    ),
    items: t.Optional(
      t.Array(SubscriptionItemCreateWithPriceIdSchema, {
        minItems: 1,
        maxItems: 100,
        description:
          "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
      }),
    ),
    transaction_id: t.Optional(t.Null()),
  },
  {
    additionalProperties: false,
    title: 'Subscription creation config for items',
    description: 'Configuration resources for subscription creation simulations with items',
  },
)

export const SimulationConfigEntitiesSubscriptionCreationTransactionSchema = t.Object(
  {
    customer_id: t.Optional(
      t.Union([CustomerIdSchema, t.Null()], {
        description: 'Paddle ID of a customer. Adds customer details to webhook payloads.',
      }),
    ),
    address_id: t.Optional(
      t.Union([AddressIdSchema, t.Null()], {
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    business_id: t.Optional(
      t.Union([BusinessIdSchema, t.Null()], {
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    payment_method_id: t.Optional(
      t.Union([PaymentMethodIdSchema, t.Null()], {
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    discount_id: t.Optional(
      t.Union([DiscountIdSchema, t.Null()], {
        description:
          'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
      }),
    ),
    transaction_id: t.Optional(TransactionIdSchema),
    items: t.Optional(t.Null()),
  },
  {
    additionalProperties: false,
    title: 'Subscription creation config for transaction',
    description:
      'Configuration resources for subscription creation simulations with existing transaction',
  },
)

export const SimulationConfigSubscriptionCreationOptionsCreateSchema = t.Object(
  {
    customer_simulated_as: t.Optional(
      SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema,
    ),
    business_simulated_as: t.Optional(
      SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema,
    ),
    discount_simulated_as: t.Optional(
      SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema,
    ),
  },
  {
    additionalProperties: false,
    title: 'SimulationSubscriptionCreationConfigOptionsCreate',
    description: 'Options to configure subscription creation simulations.',
  },
)

export const SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema = t.Object(
  {
    entities: t.Optional(
      t.Union(
        [
          SimulationConfigEntitiesSubscriptionCreationNoPricesSchema,
          SimulationConfigEntitiesSubscriptionCreationItemsSchema,
          SimulationConfigEntitiesSubscriptionCreationTransactionSchema,
        ],
        {
          title: 'SimulationSubscriptionCreationConfigEntitiesCreate',
          description:
            'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
        },
      ),
    ),
    options: t.Optional(SimulationConfigSubscriptionCreationOptionsCreateSchema),
  },
  {
    additionalProperties: false,
    title: 'SimulationSubscriptionCreationConfigCreate',
    description: 'Configuration for subscription creation simulations.',
  },
)

export const SimulationConfigSubscriptionCreationCreateSchema = t.Object(
  {
    subscription_creation: t.Optional(
      SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema,
    ),
    subscription_cancellation: t.ReadonlyOptional(t.Null()),
    subscription_pause: t.ReadonlyOptional(t.Null()),
    subscription_renewal: t.ReadonlyOptional(t.Null()),
    subscription_resume: t.ReadonlyOptional(t.Null()),
  },
  {
    additionalProperties: false,
    title: 'Subscription creation config',
    description: 'Configuration for subscription creation simulations.',
  },
)

export const SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema = t.Object(
  {
    subscription_id: t.Optional(
      t.Union([SubscriptionIdSchema, t.Null()], {
        description:
          'Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'SimulationConfigSubscriptionPauseEntitiesConfigCreate',
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export const SimulationConfigSubscriptionPauseOptionsConfigCreateSchema = t.Object(
  {
    effective_from: t.Optional(SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema),
    has_past_due_transaction: t.Optional(
      t.Boolean({
        description:
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
        default: false,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'SimulationConfigSubscriptionPauseOptionsConfigCreate',
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  },
)

export const SimulationConfigSubscriptionPauseConfigCreateSchema = t.Object(
  {
    entities: t.Optional(SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema),
    options: t.Optional(SimulationConfigSubscriptionPauseOptionsConfigCreateSchema),
  },
  {
    additionalProperties: false,
    title: 'SimulationConfigSubscriptionPauseConfigCreate',
    description: 'Configuration for subscription paused simulations.',
  },
)

export const SimulationConfigSubscriptionPauseCreateSchema = t.Object(
  {
    subscription_pause: t.Optional(SimulationConfigSubscriptionPauseConfigCreateSchema),
    subscription_cancellation: t.ReadonlyOptional(t.Null()),
    subscription_creation: t.ReadonlyOptional(t.Null()),
    subscription_renewal: t.ReadonlyOptional(t.Null()),
    subscription_resume: t.ReadonlyOptional(t.Null()),
  },
  {
    additionalProperties: false,
    title: 'Subscription paused config',
    description: 'Configuration for subscription paused simulations.',
  },
)

export const SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema = t.Object(
  {
    subscription_id: t.Optional(
      t.Union([SubscriptionIdSchema, t.Null()], {
        description:
          'Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'SimulationSubscriptionRenewalEntitiesCreate',
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export const SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema = t.Literal('success')

export const SimulationConfigOptionsPaymentSuccessSchema = t.Object(
  {
    payment_outcome: t.Optional(SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema),
    dunning_exhausted_action: t.Optional(t.Null()),
  },
  {
    additionalProperties: false,
    title: 'Successful payment outcome options',
    description: 'Options for when the payment outcome is successful.',
  },
)

export const SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema = t.Literal('failed')

export const SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema = t.UnionEnum(
  ['subscription_paused', 'subscription_canceled'],
  { default: undefined },
)

export const SimulationConfigOptionsPaymentFailedSchema = t.Object(
  {
    payment_outcome: t.Optional(SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema),
    dunning_exhausted_action: t.Optional(
      SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema,
    ),
  },
  {
    additionalProperties: false,
    title: 'Failed payment outcome options',
    description: 'Options for when the payment outcome is failed.',
  },
)

export const SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema = t.Literal(
  'recovered_existing_payment_method',
)

export const SimulationConfigOptionsPaymentRecoveredExistingSchema = t.Object(
  {
    payment_outcome: t.Optional(
      SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema,
    ),
    dunning_exhausted_action: t.Optional(t.Null()),
  },
  {
    additionalProperties: false,
    title: 'Recovered from existing payment method payment outcome options',
    description: 'Options for when the payment is recovered from an existing payment method.',
  },
)

export const SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema = t.Literal(
  'recovered_updated_payment_method',
)

export const SimulationConfigOptionsPaymentRecoveredUpdatedSchema = t.Object(
  {
    payment_outcome: t.Optional(SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema),
    dunning_exhausted_action: t.Optional(t.Null()),
  },
  {
    additionalProperties: false,
    title: 'Recovered from updated payment method payment outcome options',
    description: 'Options for when the payment is recovered from an updated payment method.',
  },
)

export const SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema = t.Object(
  {
    entities: t.Optional(
      SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema,
    ),
    options: t.Optional(
      t.Union(
        [
          SimulationConfigOptionsPaymentSuccessSchema,
          SimulationConfigOptionsPaymentFailedSchema,
          SimulationConfigOptionsPaymentRecoveredExistingSchema,
          SimulationConfigOptionsPaymentRecoveredUpdatedSchema,
        ],
        {
          title: 'SimulationSubscriptionRenewalOptionsCreate',
          description: 'Options that determine which webhooks are sent as part of a simulation.',
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    title: 'SimulationConfigSubscriptionRenewalCreateSubscriptionRenewal',
    description: 'Configuration for subscription renewed simulations.',
  },
)

export const SimulationConfigSubscriptionRenewalCreateSchema = t.Object(
  {
    subscription_renewal: t.Optional(
      SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema,
    ),
    subscription_cancellation: t.ReadonlyOptional(t.Null()),
    subscription_creation: t.ReadonlyOptional(t.Null()),
    subscription_pause: t.ReadonlyOptional(t.Null()),
    subscription_resume: t.ReadonlyOptional(t.Null()),
  },
  {
    additionalProperties: false,
    title: 'Subscription renewal config',
    description: 'Configuration for subscription renewed simulations.',
  },
)

export const SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema = t.Object(
  {
    subscription_id: t.Optional(
      t.Union([SubscriptionIdSchema, t.Null()], {
        description:
          'Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'SimulationSubscriptionResumeConfigEntitiesCreate',
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export const SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema = t.Object(
  {
    entities: t.Optional(SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema),
    options: t.Optional(
      t.Union(
        [
          SimulationConfigOptionsPaymentSuccessSchema,
          SimulationConfigOptionsPaymentFailedSchema,
          SimulationConfigOptionsPaymentRecoveredExistingSchema,
          SimulationConfigOptionsPaymentRecoveredUpdatedSchema,
        ],
        {
          title: 'SimulationSubscriptionResumeConfigOptionsCreate',
          description: 'Options that determine which webhooks are sent as part of a simulation.',
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    title: 'SimulationSubscriptionResumeConfigCreate',
    description: 'Configuration for subscription resumed simulations.',
  },
)

export const SimulationConfigSubscriptionResumeCreateSchema = t.Object(
  {
    subscription_resume: t.Optional(
      SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema,
    ),
    subscription_cancellation: t.ReadonlyOptional(t.Null()),
    subscription_creation: t.ReadonlyOptional(t.Null()),
    subscription_pause: t.ReadonlyOptional(t.Null()),
    subscription_renewal: t.ReadonlyOptional(t.Null()),
  },
  {
    additionalProperties: false,
    title: 'Subscription resume config',
    description: 'Configuration for subscription resumed simulations.',
  },
)

export const SimulationScenarioCreateConfigSchema = t.Union(
  [
    SimulationConfigSubscriptionCancellationCreateSchema,
    SimulationConfigSubscriptionCreationCreateSchema,
    SimulationConfigSubscriptionPauseCreateSchema,
    SimulationConfigSubscriptionRenewalCreateSchema,
    SimulationConfigSubscriptionResumeCreateSchema,
  ],
  {
    title: 'SimulationScenarioCreateConfig',
    description:
      'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data.',
  },
)

export const SimulationScenarioEventsCreateSchema = t.Object(
  {
    notification_setting_id: NotificationSettingIdSchema,
    name: t.String({ description: 'Name of this simulation.' }),
    type: SimulationScenarioEventsTypeSchema,
    config: t.Optional(SimulationScenarioCreateConfigSchema),
  },
  {
    additionalProperties: false,
    title: 'Scenario',
    description: 'Represents a simulation entity for a scenario when creating.',
  },
)

export const SimulationCreateSchema = t.Union(
  [SimulationStandardEventsCreateSchema, SimulationScenarioEventsCreateSchema],
  { title: 'SimulationCreate', description: 'Represents a simulation entity when creating.' },
)

export const SimulationStandardEventsUpdateSchema = t.Object(
  {
    notification_setting_id: t.Optional(NotificationSettingIdSchema),
    name: t.Optional(t.String({ description: 'Name of this simulation.' })),
    status: t.Optional(StatusSchema),
    type: t.Optional(EventTypeNameSchema),
    payload: t.Optional(
      t.Union([SimulationPayloadSchema, t.Null()], {
        description:
          'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. Set to `null` to clear and populate with a demo example.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Single event',
    description: 'Represents a simulation entity for a single event when updating.',
  },
)

export const SimulationScenarioEventsUpdateSchema = t.Object(
  {
    notification_setting_id: t.Optional(NotificationSettingIdSchema),
    name: t.Optional(t.String({ description: 'Name of this simulation.' })),
    status: t.Optional(StatusSchema),
    type: t.Optional(SimulationScenarioEventsTypeSchema),
    config: t.Optional(SimulationScenarioCreateConfigSchema),
  },
  {
    additionalProperties: false,
    title: 'Scenario',
    description: 'Represents a simulation entity for a scenario when updating.',
  },
)

export const SimulationUpdateSchema = t.Union(
  [SimulationStandardEventsUpdateSchema, SimulationScenarioEventsUpdateSchema],
  { title: 'SimulationUpdate', description: 'Represents a simulation entity when updating.' },
)

export const SimulationsRunIncludeEnumSchema = t.Literal('events')

export const SimulationRunIdSchema = t.String({
  pattern: '^ntfsimrun_[a-z\\d]{26}$',
  examples: ['ntfsimrun_01ghbkd0frb9k95cnhwd1bxpvk'],
  title: 'Simulation Run ID',
  description: 'Unique Paddle ID for this simulation run, prefixed with `ntfsimrun_`.',
  readOnly: true,
})

export const SimulationRunStatusSchema = t.UnionEnum(['pending', 'completed', 'canceled'], {
  title: 'SimulationRunStatus',
  description: 'Status of this simulation run.',
  readOnly: true,
  default: undefined,
})

export const SimulationEventIdSchema = t.String({
  pattern: '^ntfsimevt_[a-z\\d]{26}$',
  examples: ['ntfsimevt_01hvg8ykjrcdr4jvv9rqcbkhfa'],
  title: 'Simulation Event ID',
  description: 'Unique Paddle ID for this simulation event, prefixed with `ntfsimevt_`.',
  readOnly: true,
})

export const SimulationEventStatusSchema = t.UnionEnum(
  ['pending', 'success', 'failed', 'aborted'],
  {
    title: 'SimulationEventStatus',
    description: 'Status of this simulation run log.',
    default: undefined,
  },
)

export const SimulationEventRequestSchema = t.Object(
  {
    body: t.Readonly(
      t.String({
        title: 'SimulationEventRequestBody',
        description: 'Request body sent by Paddle.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'SimulationEventRequest',
    description: 'Information about the request. Sent by Paddle as part of the simulation.',
  },
)

export const SimulationEventResponseSchema = t.Object(
  {
    body: t.Readonly(
      t.String({
        title: 'SimulationEventResponseBody',
        description:
          'Response body sent by the responding server. May be empty for success responses.',
        readOnly: true,
      }),
    ),
    status_code: t.Readonly(
      t.Number({
        title: 'SimulationEventResponseStatus',
        description: 'HTTP status code sent by the responding server.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'SimulationEventResponse',
    description:
      'Information about the response. Sent by the responding server for the notification setting.',
  },
)

export const SimulationEventSchema = t.Object(
  {
    id: t.Readonly(SimulationEventIdSchema),
    status: t.Readonly(SimulationEventStatusSchema),
    event_type: t.Readonly(EventTypeNameSchema),
    payload: t.Readonly(SimulationPayloadSchema),
    request: t.Union([SimulationEventRequestSchema, t.Null()], {
      title: 'SimulationEventRequest',
      description: 'Information about the request. Sent by Paddle as part of the simulation.',
    }),
    response: t.Union([SimulationEventResponseSchema, t.Null()], {
      title: 'SimulationEventResponse',
      description:
        'Information about the response. Sent by the responding server for the notification setting.',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
  },
  { title: 'SimulationEvent', description: 'Represents a simulation event.' },
)

export const SimulationRunSingleEventIncludesModelSchema = t.Object(
  {
    id: t.Readonly(SimulationRunIdSchema),
    status: SimulationRunStatusSchema,
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    type: EventTypeNameSchema,
    events: t.Optional(
      t.Array(SimulationEventSchema, {
        title: 'SimulationEvent',
        description:
          'Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the\n`include` parameter is used with the `events` value.',
      }),
    ),
  },
  { title: 'Single event run', description: 'Single event simulations play a single event.' },
)

export const SimulationRunScenarioIncludesModelSchema = t.Object(
  {
    id: t.Readonly(SimulationRunIdSchema),
    status: SimulationRunStatusSchema,
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    type: SimulationScenarioEventsTypeSchema,
    events: t.Optional(
      t.Array(SimulationEventSchema, {
        title: 'SimulationEvent',
        description:
          'Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the\n`include` parameter is used with the `events` value.',
      }),
    ),
  },
  {
    title: 'Scenario run',
    description: 'Scenario simulations play all events sent for a subscription lifecycle event.',
  },
)

export const SimulationRunIncludesSchema = t.Union(
  [SimulationRunSingleEventIncludesModelSchema, SimulationRunScenarioIncludesModelSchema],
  { title: 'SimulationRunIncludes', description: 'Represents a simulation run entity.' },
)

export const SimulationRunSingleEventModelSchema = t.Object(
  {
    id: t.Readonly(SimulationRunIdSchema),
    status: SimulationRunStatusSchema,
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    type: EventTypeNameSchema,
  },
  { title: 'Single event run', description: 'Single event simulations play a single event.' },
)

export const SimulationRunScenarioModelSchema = t.Object(
  {
    id: t.Readonly(SimulationRunIdSchema),
    status: SimulationRunStatusSchema,
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    type: SimulationScenarioEventsTypeSchema,
  },
  {
    title: 'Scenario run',
    description: 'Scenario simulations play all events sent for a subscription lifecycle event.',
  },
)

export const SimulationRunSchema = t.Union(
  [SimulationRunSingleEventModelSchema, SimulationRunScenarioModelSchema],
  { title: 'SimulationRun', description: 'Represents a simulation run entity.' },
)

export const StatementDescriptorSettingsUpdateSchema = t.Object(
  { name: t.Optional(StatementDescriptorNameSchema) },
  {
    title: 'Statement descriptor settings (update)',
    description:
      'Represents the statement descriptor settings for your account when updating them.',
  },
)

export const SubscriptionHistoryActionQuerySchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'Subscription History Action Query',
    description: 'Used to filter subscription history entries by action type.',
    default: undefined,
  },
)

export const SubscriptionHistorySourceQuerySchema = t.UnionEnum(
  [
    'system',
    'api',
    'dashboard',
    'customer_portal',
    'support_bot',
    'retain',
    'checkout',
    'external_provider',
    'paddle_classic',
    'unknown',
  ],
  { default: undefined },
)

export const SubscriptionHistoryActorTypeQuerySchema = t.UnionEnum(
  ['customer', 'user', 'api_key', 'paddle_staff', 'publisher', 'system'],
  { default: undefined },
)

export const SubscriptionHistoryReasonQuerySchema = t.UnionEnum(
  [
    'cardless_trial_ended',
    'import_issue',
    'missing_consent',
    'seller_request',
    'customer_request',
    'chargeback',
    'eu_withdrawal',
  ],
  { default: undefined },
)

export const SubscriptionHistoryIdSchema = t.String({
  pattern: '^subhis_[a-z\\d]{26}$',
  examples: ['subhis_01kagxfkdpvsdvnm7xw4avwvsp'],
  title: 'Subscription History ID',
  description: 'Unique Paddle ID for this subscription history entry, prefixed with `subhis_`.',
})

export const SubscriptionHistoryGroupIdSchema = t.String({
  pattern: '^subhisgrp_[a-z\\d]{26}$',
  examples: ['subhisgrp_01kagxffkcme9fhd6srqgkmssd'],
  title: 'Subscription History Group ID',
  description:
    'Unique Paddle ID for this subscription history group. History entries that occurred at the same time, as part of the same request, share the same group ID. Prefixed with `subhisgrp_`.',
})

export const ActionSourceSchema = t.UnionEnum(
  [
    'system',
    'api',
    'dashboard',
    'customer_portal',
    'support_bot',
    'retain',
    'checkout',
    'external_provider',
    'paddle_classic',
    'unknown',
  ],
  { title: 'Action Source', description: 'Where the entry originated from.', default: undefined },
)

export const ActorTypeSchema = t.UnionEnum(
  ['customer', 'user', 'api_key', 'paddle_staff', 'publisher', 'system'],
  {
    title: 'Actor Type',
    description: 'The type of actor that performed this action.',
    default: undefined,
  },
)

export const ActorSchema = t.Object(
  {
    type: ActorTypeSchema,
    id: t.Union([t.String(), t.Null()], {
      description:
        "The ID of the actor in relation to the `type`. `null` where the type of actor doesn't have an ID.",
    }),
  },
  { title: 'Actor', description: 'Details about the actor that performed an action.' },
)

export const SubscriptionHistoryReasonEnumSchema = t.UnionEnum(
  [
    'cardless_trial_ended',
    'import_issue',
    'missing_consent',
    'seller_request',
    'customer_request',
    'chargeback',
    'eu_withdrawal',
  ],
  {
    title: 'Subscription History Reason',
    description: 'Why the entry was created. Only applicable to certain actions.',
    default: undefined,
  },
)

export const SubscriptionHistoryReasonSchema = t.Union(
  [SubscriptionHistoryReasonEnumSchema, t.Null()],
  {
    description: 'Why the entry was created. Only applicable to certain actions; `null` otherwise.',
  },
)

export const StatusSubscriptionSchema = t.UnionEnum(
  ['active', 'canceled', 'past_due', 'paused', 'trialing'],
  {
    title: 'SubscriptionStatus',
    description:
      'Status of this subscription. Set automatically by Paddle. Use the pause subscription or cancel subscription operations to change.',
    readOnly: true,
    default: undefined,
  },
)

export const SubscriptionHistoryDetailSubscriptionActivatedSchema = t.Object(
  {
    action: t.Literal('subscription_activated', {
      description: 'What happened on the subscription.',
    }),
    status: StatusSubscriptionSchema,
    first_billed_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when the subscription was first billed. `null` when the subscription has never been billed — for example, an imported subscription recovering from `past_due`.',
    }),
    next_billed_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when the subscription was next scheduled to be billed at the time of activation. `null` when the subscription has no next billing date — for example, a recovered `past_due` subscription that is scheduled to cancel or pause.',
    }),
    current_billing_period: TimePeriodSchema,
    transaction_id: TransactionIdSchema,
  },
  { title: 'Activated', description: 'Details specific to `subscription_activated` actions.' },
)

export const SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema = t.Object(
  {
    action: t.Literal('subscription_address_updated', {
      description: 'What happened on the subscription.',
    }),
    address: AddressSchema,
  },
  {
    title: 'Address updated',
    description: 'Details specific to `subscription_address_updated` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema = t.Object(
  {
    action: t.Literal('subscription_billing_cycle_updated', {
      description: 'What happened on the subscription.',
    }),
    billing_cycle: DurationSchema,
    current_billing_period: TimePeriodSchema,
    next_billed_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when the subscription was next scheduled to be billed after the billing cycle was updated. `null` if the subscription has no next billing date (for example, paused without a scheduled resume).',
    }),
  },
  {
    title: 'Billing cycle updated',
    description: 'Details specific to `subscription_billing_cycle_updated` actions.',
  },
)

export const SubscriptionUpdateProrationBillingModeSchema = t.UnionEnum(
  [
    'prorated_immediately',
    'prorated_next_billing_period',
    'full_immediately',
    'full_next_billing_period',
    'do_not_bill',
  ],
  {
    title: 'Proration billing mode',
    description:
      'How Paddle should handle proration calculation for changes made to a subscription or its items. Required when making\nchanges that impact billing.\n\nFor automatically-collected subscriptions, responses may take longer than usual if a proration billing mode that\ncollects for payment immediately is used.',
    default: undefined,
  },
)

export const SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema = t.Object(
  {
    action: t.Literal('subscription_billing_date_updated', {
      description: 'What happened on the subscription.',
    }),
    next_billed_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of the updated billing date. `null` when the subscription has no upcoming billing date, for example when a scheduled pause or cancellation means it will not be billed again.',
    }),
    current_billing_period: TimePeriodSchema,
    transaction_id: t.Union([TransactionIdSchema, t.Null()], {
      description:
        'Paddle ID of the transaction created as a result of the billing date change, prefixed with `txn_`. `null` if no transaction was created.',
    }),
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema,
  },
  {
    title: 'Billing date updated',
    description: 'Details specific to `subscription_billing_date_updated` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema = t.Object(
  {
    action: t.Literal('subscription_billing_details_updated', {
      description: 'What happened on the subscription.',
    }),
    billing_details: BillingDetailsSchema,
  },
  {
    title: 'Billing details updated',
    description: 'Details specific to `subscription_billing_details_updated` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionBusinessAddedSchema = t.Object(
  {
    action: t.Literal('subscription_business_added', {
      description: 'What happened on the subscription.',
    }),
    business: BusinessSchema,
  },
  {
    title: 'Business added',
    description: 'Details specific to `subscription_business_added` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema = t.Object(
  {
    action: t.Literal('subscription_business_removed', {
      description: 'What happened on the subscription.',
    }),
    business: BusinessSchema,
  },
  {
    title: 'Business removed',
    description: 'Details specific to `subscription_business_removed` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema = t.Object(
  {
    action: t.Literal('subscription_business_updated', {
      description: 'What happened on the subscription.',
    }),
    business: BusinessSchema,
  },
  {
    title: 'Business updated',
    description: 'Details specific to `subscription_business_updated` actions.',
  },
)

export const SubscriptionHistoryCanceledEffectiveFromSchema = t.UnionEnum(
  ['immediately', 'next_billing_period'],
  { description: 'When the subscription cancellation took effect.', default: undefined },
)

export const SubscriptionHistoryDetailSubscriptionCanceledSchema = t.Object(
  {
    action: t.Literal('subscription_canceled', {
      description: 'What happened on the subscription.',
    }),
    effective_from: t.Union([SubscriptionHistoryCanceledEffectiveFromSchema, t.Null()], {
      description: 'Whether the subscription was canceled immediately, or scheduled to cancel.',
    }),
  },
  { title: 'Canceled', description: 'Details specific to `subscription_canceled` actions.' },
)

export const SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema = t.Object(
  {
    action: t.Literal('subscription_collection_mode_updated', {
      description: 'What happened on the subscription.',
    }),
    collection_mode: CollectionModeSchema,
  },
  {
    title: 'Collection mode updated',
    description: 'Details specific to `subscription_collection_mode_updated` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema = t.Object(
  {
    action: t.Literal('subscription_consent_requirement_granted', {
      description: 'What happened on the subscription.',
    }),
    consent_requirement: SubscriptionConsentRequirementSchema,
  },
  {
    title: 'Consent requirement granted',
    description: 'Details specific to `subscription_consent_requirement_granted` actions.',
  },
)

export const SubscriptionHistoryDetailItemSchema = t.Object(
  {
    price: PriceSchema,
    quantity: t.Integer({
      maximum: 9007199254740991,
      description: 'Quantity of the item on the subscription at the time of the history entry.',
    }),
  },
  {
    title: 'Subscription history item',
    description:
      'Represents a change to an item on the subscription at the time of a history entry.',
  },
)

export const SubscriptionHistoryDiscountTypeSchema = t.UnionEnum(['recurring', 'one-off'], {
  description: 'The type of discount.',
  default: undefined,
})

export const SubscriptionHistoryDiscountSchema = t.Object(
  {
    discount: DiscountSchema,
    type: SubscriptionHistoryDiscountTypeSchema,
    starts_at: TimestampSchema,
    ends_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when the discount stops being effective on the subscription. `null` if the discount does not have an end date.',
    }),
  },
  {
    title: 'Subscription history discount',
    description: 'Details of a discount on a subscription at the time of a history entry.',
  },
)

export const SubscriptionHistoryDetailSubscriptionCreatedSchema = t.Object(
  {
    action: t.Literal('subscription_created', {
      description: 'What happened on the subscription.',
    }),
    status: t.Union([StatusSubscriptionSchema, t.Null()], {
      description:
        "Status of the subscription when it was created. `null` if created before history recording began and this couldn't be determined.",
    }),
    collection_mode: t.Union([CollectionModeSchema, t.Null()], {
      description: 'The collection mode of the subscription when it was created.',
    }),
    billing_details: t.Union([BillingDetailsSchema, t.Null()], {
      description:
        'Details for invoicing. Only returned for manually-collected subscriptions (`collection_mode: manual`).',
    }),
    customer: t.Union([CustomerSchema, t.Null()], {
      description: 'Customer for the subscription when it was created.',
    }),
    address: t.Union([AddressSchema, t.Null()], {
      description: 'Address for the subscription when it was created.',
    }),
    business: t.Union([BusinessSchema, t.Null()], {
      description: 'Business for the subscription when it was created.',
    }),
    currency_code: t.Union([CurrencyCodeSchema, t.Null()], {
      description:
        'Supported three-letter ISO 4217 currency code of the subscription when it was created.',
    }),
    current_billing_period: t.Union([TimePeriodSchema, t.Null()], {
      description: 'Current billing period of the subscription when it was created.',
    }),
    billing_cycle: t.Union([DurationSchema, t.Null()], {
      description: 'Billing cycle of the subscription when it was created.',
    }),
    items: t.Union([t.Array(SubscriptionHistoryDetailItemSchema), t.Null()], {
      description: 'Items on the subscription when it was created.',
    }),
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Custom data of the subscription when it was created.',
    }),
    discount: t.Union([SubscriptionHistoryDiscountSchema, t.Null()], {
      description: 'Discount attached to the subscription when it was created.',
    }),
    has_payment_method: t.Union([t.Boolean(), t.Null()], {
      description:
        "Whether the subscription had a payment method when it was created. `null` if this couldn't be determined.",
    }),
  },
  { title: 'Created', description: 'Details specific to `subscription_created` actions.' },
)

export const SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema = t.Object(
  {
    action: t.Literal('subscription_currency_updated', {
      description: 'What happened on the subscription.',
    }),
    currency_code: CurrencyCodeSchema,
  },
  {
    title: 'Currency updated',
    description: 'Details specific to `subscription_currency_updated` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema = t.Object(
  {
    action: t.Literal('subscription_custom_data_updated', {
      description: 'What happened on the subscription.',
    }),
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description:
        'Updated custom data on the subscription. `null` if custom data was removed. This is what the custom data was changed to.',
    }),
  },
  {
    title: 'Custom data updated',
    description: 'Details specific to `subscription_custom_data_updated` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema = t.Object(
  {
    action: t.Literal('subscription_customer_updated', {
      description: 'What happened on the subscription.',
    }),
    customer: CustomerSchema,
  },
  {
    title: 'Customer updated',
    description: 'Details specific to `subscription_customer_updated` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionDiscountAddedSchema = t.Object(
  {
    action: t.Literal('subscription_discount_added', {
      description: 'What happened on the subscription.',
    }),
    discount: SubscriptionHistoryDiscountSchema,
  },
  {
    title: 'Discount added',
    description: 'Details specific to `subscription_discount_added` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema = t.Object(
  {
    action: t.Literal('subscription_discount_expired', {
      description: 'What happened on the subscription.',
    }),
    discount: SubscriptionHistoryDiscountSchema,
  },
  {
    title: 'Discount expired',
    description:
      'Details specific to `subscription_discount_expired` actions. Recorded when a discount is no longer eligible — for example, when the maximum number of billing periods for the discount has been reached.',
  },
)

export const SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema = t.Object(
  {
    action: t.Literal('subscription_discount_removed', {
      description: 'What happened on the subscription.',
    }),
    discount: SubscriptionHistoryDiscountSchema,
  },
  {
    title: 'Discount removed',
    description: 'Details specific to `subscription_discount_removed` actions.',
  },
)

export const SubscriptionHistoryItemUpdateSummarySchema = t.Object(
  {
    quantity_delta: t.Integer({
      maximum: 9007199254740991,
      description:
        'Signed change in quantity. Positive when the quantity increased (or an item was added), negative when the quantity decreased (or an item was removed).',
    }),
  },
  {
    title: 'Item update summary',
    description:
      'Summary of a quantitative change to an item on a subscription, including the direction and magnitude of the change.',
  },
)

export const SubscriptionOnPaymentFailureSchema = t.UnionEnum(['prevent_change', 'apply_change'], {
  title: 'Subscription On Payment Failure',
  description:
    'How Paddle should handle changes made to a subscription or its items if the payment fails during update. If omitted, defaults to `prevent_change`.',
  default: undefined,
})

export const SubscriptionHistoryDetailSubscriptionItemAddedSchema = t.Object(
  {
    action: t.Literal('subscription_item_added', {
      description: 'What happened on the subscription.',
    }),
    price: PriceSchema,
    quantity: t.Integer({
      maximum: 9007199254740991,
      description: 'Quantity of the item on the subscription after being added.',
    }),
    update_summary: SubscriptionHistoryItemUpdateSummarySchema,
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema,
    on_payment_failure: SubscriptionOnPaymentFailureSchema,
    transaction_id: t.Union([TransactionIdSchema, t.Null()], {
      description:
        'Paddle ID of the transaction created as a result of the item being added, prefixed with `txn_`. `null` if no transaction was created.',
    }),
  },
  { title: 'Item added', description: 'Details specific to `subscription_item_added` actions.' },
)

export const SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema = t.Object(
  {
    action: t.Literal('subscription_item_quantity_updated', {
      description: 'What happened on the subscription.',
    }),
    price: PriceSchema,
    quantity: t.Integer({
      maximum: 9007199254740991,
      description: 'Total quantity of the item on the subscription after the change.',
    }),
    update_summary: SubscriptionHistoryItemUpdateSummarySchema,
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema,
    on_payment_failure: SubscriptionOnPaymentFailureSchema,
    transaction_id: t.Union([TransactionIdSchema, t.Null()], {
      description:
        'Paddle ID of the transaction created as a result of the quantity change, prefixed with `txn_`. `null` if no transaction was created.',
    }),
  },
  {
    title: 'Item quantity updated',
    description: 'Details specific to `subscription_item_quantity_updated` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionItemRemovedSchema = t.Object(
  {
    action: t.Literal('subscription_item_removed', {
      description: 'What happened on the subscription.',
    }),
    price: PriceSchema,
    quantity: t.Integer({
      maximum: 9007199254740991,
      description:
        'Quantity of the item on the subscription after the removal. Always `0` since the item no longer exists on the subscription.',
    }),
    update_summary: SubscriptionHistoryItemUpdateSummarySchema,
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema,
    on_payment_failure: SubscriptionOnPaymentFailureSchema,
    transaction_id: t.Union([TransactionIdSchema, t.Null()], {
      description:
        'Paddle ID of the transaction created as a result of the item being removed, prefixed with `txn_`. `null` if no transaction was created.',
    }),
  },
  {
    title: 'Item removed',
    description: 'Details specific to `subscription_item_removed` actions.',
  },
)

export const SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema = t.UnionEnum(
  ['immediately', 'next_billing_period'],
  {
    description: 'When the customer was or will be billed for the one-off charge.',
    default: undefined,
  },
)

export const SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema = t.Object(
  {
    action: t.Literal('subscription_one_off_charge_applied', {
      description: 'What happened on the subscription.',
    }),
    effective_from: SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema,
    items: t.Array(SubscriptionHistoryDetailItemSchema, {
      description: 'Items that were charged as part of the one-off charge.',
    }),
    on_payment_failure: SubscriptionOnPaymentFailureSchema,
    transaction_id: t.Union([TransactionIdSchema, t.Null()], {
      description:
        'Paddle ID of the transaction created for the one-off charge, prefixed with `txn_`. `null` if no transaction was created.',
    }),
  },
  {
    title: 'One-off charge applied',
    description: 'Details specific to `subscription_one_off_charge_applied` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionPastDueSchema = t.Object(
  {
    action: t.Literal('subscription_past_due', {
      description: 'What happened on the subscription.',
    }),
    status: StatusSubscriptionSchema,
    transaction_id: TransactionIdSchema,
  },
  { title: 'Past due', description: 'Details specific to `subscription_past_due` actions.' },
)

export const SubscriptionHistoryPausedEffectiveFromSchema = t.UnionEnum(
  ['immediately', 'next_billing_period'],
  { description: 'When the subscription pause took effect.', default: undefined },
)

export const SubscriptionHistoryDetailSubscriptionPausedSchema = t.Object(
  {
    action: t.Literal('subscription_paused', { description: 'What happened on the subscription.' }),
    effective_from: SubscriptionHistoryPausedEffectiveFromSchema,
    status: StatusSubscriptionSchema,
  },
  { title: 'Paused', description: 'Details specific to `subscription_paused` actions.' },
)

export const SubscriptionHistoryPaymentAttemptedOperationSchema = t.UnionEnum(
  ['subscription_update', 'subscription_one_off_charge', 'subscription_activate'],
  { description: 'The operation that triggered the failed payment attempt.', default: undefined },
)

export const SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema = t.Object(
  {
    action: t.Literal('subscription_payment_attempted', {
      description: 'What happened on the subscription.',
    }),
    operation: SubscriptionHistoryPaymentAttemptedOperationSchema,
    transaction_id: TransactionIdSchema,
  },
  {
    title: 'Payment attempted',
    description:
      'Details specific to `subscription_payment_attempted` actions. Recorded when a payment attempt fails for an operation that attempts a payment, like a subscription update or one-time charge. Successful payment outcomes are captured by the relevant action, like `subscription_item_added`, `subscription_one_off_charge_applied`, or `subscription_activated`.',
  },
)

export const SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema = t.Object(
  {
    action: t.Literal('subscription_payment_method_added', {
      description: 'What happened on the subscription.',
    }),
  },
  {
    title: 'Payment method added',
    description: 'Details specific to `subscription_payment_method_added` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema = t.Object(
  {
    action: t.Literal('subscription_payment_method_removed', {
      description: 'What happened on the subscription.',
    }),
  },
  {
    title: 'Payment method removed',
    description: 'Details specific to `subscription_payment_method_removed` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema = t.Object(
  {
    action: t.Literal('subscription_payment_method_updated', {
      description: 'What happened on the subscription.',
    }),
  },
  {
    title: 'Payment method updated',
    description: 'Details specific to `subscription_payment_method_updated` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionRenewedSchema = t.Object(
  {
    action: t.Literal('subscription_renewed', {
      description: 'What happened on the subscription.',
    }),
    next_billed_at: TimestampSchema,
    current_billing_period: TimePeriodSchema,
    transaction_id: TransactionIdSchema,
  },
  { title: 'Renewed', description: 'Details specific to `subscription_renewed` actions.' },
)

export const SubscriptionOnResumeSchema = t.UnionEnum(
  ['continue_existing_billing_period', 'start_new_billing_period'],
  {
    title: 'Subscription On Resume',
    description:
      'How Paddle should set the billing period for the subscription when resuming. If omitted, defaults to `start_new_billing_period`.',
    default: undefined,
  },
)

export const SubscriptionHistoryDetailSubscriptionResumedSchema = t.Object(
  {
    action: t.Literal('subscription_resumed', {
      description: 'What happened on the subscription.',
    }),
    status: StatusSubscriptionSchema,
    on_resume: SubscriptionOnResumeSchema,
  },
  { title: 'Resumed', description: 'Details specific to `subscription_resumed` actions.' },
)

export const SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema = t.Object(
  {
    action: t.Literal('subscription_scheduled_change_added', {
      description: 'What happened on the subscription.',
    }),
    scheduled_change: SubscriptionScheduledChangeSchema,
  },
  {
    title: 'Scheduled change added',
    description: 'Details specific to `subscription_scheduled_change_added` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema = t.Object(
  {
    action: t.Literal('subscription_scheduled_change_removed', {
      description: 'What happened on the subscription.',
    }),
    scheduled_change: SubscriptionScheduledChangeSchema,
  },
  {
    title: 'Scheduled change removed',
    description: 'Details specific to `subscription_scheduled_change_removed` actions.',
  },
)

export const SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema = t.Object(
  {
    action: t.Literal('subscription_scheduled_change_updated', {
      description: 'What happened on the subscription.',
    }),
    scheduled_change: SubscriptionScheduledChangeSchema,
  },
  {
    title: 'Scheduled change updated',
    description: 'Details specific to `subscription_scheduled_change_updated` actions.',
  },
)

export const SubscriptionHistoryDetailSchema = t.Union([
  SubscriptionHistoryDetailSubscriptionActivatedSchema,
  SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema,
  SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema,
  SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema,
  SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema,
  SubscriptionHistoryDetailSubscriptionBusinessAddedSchema,
  SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema,
  SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema,
  SubscriptionHistoryDetailSubscriptionCanceledSchema,
  SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema,
  SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema,
  SubscriptionHistoryDetailSubscriptionCreatedSchema,
  SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema,
  SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema,
  SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema,
  SubscriptionHistoryDetailSubscriptionDiscountAddedSchema,
  SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema,
  SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema,
  SubscriptionHistoryDetailSubscriptionItemAddedSchema,
  SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema,
  SubscriptionHistoryDetailSubscriptionItemRemovedSchema,
  SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema,
  SubscriptionHistoryDetailSubscriptionPastDueSchema,
  SubscriptionHistoryDetailSubscriptionPausedSchema,
  SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema,
  SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema,
  SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema,
  SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema,
  SubscriptionHistoryDetailSubscriptionRenewedSchema,
  SubscriptionHistoryDetailSubscriptionResumedSchema,
  SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema,
  SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema,
  SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema,
])

export const SubscriptionHistorySchema = t.Object(
  {
    id: t.Readonly(SubscriptionHistoryIdSchema),
    group_id: t.Readonly(SubscriptionHistoryGroupIdSchema),
    subscription_id: t.Readonly(SubscriptionIdSchema),
    occurred_at: t.Readonly(TimestampSchema),
    source: t.Readonly(ActionSourceSchema),
    actor: t.Readonly(ActorSchema),
    reason: t.Readonly(SubscriptionHistoryReasonSchema),
    detail: t.Readonly(SubscriptionHistoryDetailSchema),
  },
  { title: 'Subscription History', description: 'Represents a subscription history entry.' },
)

export const SubscriptionIncludesSchema = t.Object(
  {
    id: SubscriptionIdSchema,
    status: StatusSubscriptionSchema,
    customer_id: CustomerIdSchema,
    address_id: AddressIdSchema,
    business_id: t.Union([BusinessIdSchema, t.Null()], {
      description: 'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
    }),
    currency_code: CurrencyCodeSchema,
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    started_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
        readOnly: true,
      }),
    ),
    first_billed_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
        readOnly: true,
      }),
    ),
    next_billed_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
    }),
    paused_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
        readOnly: true,
      }),
    ),
    canceled_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
        readOnly: true,
      }),
    ),
    discount: t.Union([SubscriptionDiscountSchema, t.Null()], {
      description: 'Details of the discount applied to this subscription.',
    }),
    collection_mode: CollectionModeSchema,
    billing_details: t.Union([BillingDetailsSchema, t.Null()], {
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
    current_billing_period: t.Readonly(
      t.Union([TimePeriodSchema, t.Null()], {
        description:
          'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
        readOnly: true,
      }),
    ),
    billing_cycle: t.Readonly(DurationSchema),
    scheduled_change: t.Union([SubscriptionScheduledChangeSchema, t.Null()], {
      description:
        "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
    }),
    management_urls: t.Readonly(SubscriptionManagementUrlsSchema),
    items: t.Readonly(
      t.Array(ItemSubscriptionSchema, {
        minItems: 1,
        maxItems: 100,
        description: 'List of items on this subscription. Only recurring items are returned.',
        readOnly: true,
      }),
    ),
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: t.Union([ImportMetaSubscriptionSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    consent_requirements: t.Array(SubscriptionConsentRequirementSchema, {
      description:
        "List of active consent requirements for the subscription's current billing period.",
    }),
    next_transaction: t.Optional(
      t.Union([SubscriptionNextTransactionSchema, t.Null()], {
        description:
          "Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. Returned when the `include` parameter is used with the `next_transaction` value. `null` if the subscription is scheduled to cancel or pause.",
      }),
    ),
    recurring_transaction_details: t.Optional(TransactionPreviewDetailsSchema),
  },
  {
    title: 'SubscriptionIncludes',
    description: 'Represents a subscription entity with included entities.',
  },
)

export const SubscriptionSchema = t.Object(
  {
    id: SubscriptionIdSchema,
    status: StatusSubscriptionSchema,
    customer_id: CustomerIdSchema,
    address_id: AddressIdSchema,
    business_id: t.Union([BusinessIdSchema, t.Null()], {
      description: 'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
    }),
    currency_code: CurrencyCodeSchema,
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    started_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
        readOnly: true,
      }),
    ),
    first_billed_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
        readOnly: true,
      }),
    ),
    next_billed_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
    }),
    paused_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
        readOnly: true,
      }),
    ),
    canceled_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
        readOnly: true,
      }),
    ),
    discount: t.Union([SubscriptionDiscountSchema, t.Null()], {
      description: 'Details of the discount applied to this subscription.',
    }),
    collection_mode: CollectionModeSchema,
    billing_details: t.Union([BillingDetailsSchema, t.Null()], {
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
    current_billing_period: t.Readonly(
      t.Union([TimePeriodSchema, t.Null()], {
        description:
          'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
        readOnly: true,
      }),
    ),
    billing_cycle: t.Readonly(DurationSchema),
    scheduled_change: t.Union([SubscriptionScheduledChangeSchema, t.Null()], {
      description:
        "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
    }),
    management_urls: t.Readonly(SubscriptionManagementUrlsSchema),
    items: t.Readonly(
      t.Array(ItemSubscriptionSchema, {
        minItems: 1,
        maxItems: 100,
        description: 'List of items on this subscription. Only recurring items are returned.',
        readOnly: true,
      }),
    ),
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: t.Union([ImportMetaSubscriptionSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    consent_requirements: t.Array(SubscriptionConsentRequirementSchema, {
      description:
        "List of active consent requirements for the subscription's current billing period.",
    }),
  },
  { title: 'Subscription', description: 'Represents a subscription entity.' },
)

export const BillingDetailsCreateSchema = t.Object(
  {
    enable_checkout: t.Optional(
      t.Boolean({
        description:
          'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
        default: false,
      }),
    ),
    purchase_order_number: t.Optional(
      t.String({
        maxLength: 100,
        description: 'Customer purchase order number. Appears on invoice documents.',
      }),
    ),
    additional_information: t.Optional(
      t.Union([t.String(), t.Null()], {
        description:
          'Notes or other information to include on this invoice. Appears on invoice documents.',
      }),
    ),
    payment_terms: DurationSchema,
  },
  {
    title: 'Billing details',
    description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
  },
)

export const CollectionModeQuerySchema = t.UnionEnum(['automatic', 'manual'], {
  default: undefined,
})

export const ScheduledChangeActionQuerySchema = t.UnionEnum(['cancel', 'pause', 'resume', 'none'], {
  default: undefined,
})

export const SubscriptionStatusQuerySchema = t.UnionEnum(
  ['active', 'canceled', 'past_due', 'paused', 'trialing'],
  { default: undefined },
)

export const SubscriptionIncludeEnumSchema = t.UnionEnum(
  ['next_transaction', 'recurring_transaction_details'],
  { default: undefined },
)

export const EffectiveFromSchema = t.UnionEnum(['next_billing_period', 'immediately'], {
  title: 'Effective from',
  description:
    'When this subscription change should take effect from. Defaults to `next_billing_period`, which creates a\n`scheduled_change` to apply the subscription change at the end of the billing period.',
  default: undefined,
})

export const SubscriptionUpdateDiscountSchema = t.Object(
  { id: DiscountIdSchema, effective_from: EffectiveFromSchema },
  {
    title: 'SubscriptionDiscountEffectiveFrom',
    description:
      'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
  },
)

export const BillingDetailsUpdateSchema = t.Object(
  {
    enable_checkout: t.Optional(
      t.Boolean({
        description: 'Whether the related transaction may be paid using Paddle Checkout.',
        default: false,
      }),
    ),
    purchase_order_number: t.Optional(
      t.String({
        maxLength: 100,
        description: 'Customer purchase order number. Appears on invoice documents.',
      }),
    ),
    additional_information: t.Optional(
      t.Union([t.String(), t.Null()], {
        description:
          'Notes or other information to include on this invoice. Appears on invoice documents.',
      }),
    ),
    payment_terms: t.Optional(DurationSchema),
  },
  {
    title: 'Billing details (update)',
    description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
  },
)

export const SubscriptionUpdateItemSchema = t.Object(
  {
    price_id: PriceIdSchema,
    quantity: t.Optional(
      t.Number({
        minimum: 1,
        description:
          'Quantity of this item to add to the subscription. If updating an existing item and not changing the quantity, you may omit `quantity`.',
      }),
    ),
  },
  { additionalProperties: false, title: 'Catalog item' },
)

export const SubscriptionItemCreateWithPriceSchema = t.Object(
  {
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      examples: [5],
      description: 'Quantity to bill for.',
    }),
    price: TransactionPriceCreateWithProductIdSchema,
  },
  { title: 'Non-catalog price for an existing product' },
)

export const TransactionSubscriptionProductCreateSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 200, description: 'Name of this product.' }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], { description: 'Short description for this product.' }),
    ),
    tax_category: TaxCategorySchema,
    image_url: t.Optional(
      t.Union([ImageUrlSchema, t.Null(), EmptyStringSchema], {
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      }),
    ),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
  },
  { additionalProperties: false, title: 'TransactionSubscriptionProductCreate' },
)

export const TransactionPriceCreateWithProductSchema = t.Object(
  {
    description: t.String({
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        description:
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
      }),
    ),
    billing_cycle: t.Optional(
      t.Union([DurationSchema, t.Null()], {
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      }),
    ),
    trial_period: t.Optional(
      t.Union([PriceTrialDurationCreateSchema, t.Null()], {
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      }),
    ),
    tax_mode: t.Optional(TaxModeSchema),
    unit_price: MoneySchema,
    unit_price_overrides: t.Optional(
      t.Array(UnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    ),
    quantity: t.Optional(PriceQuantitySchema),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    product: TransactionSubscriptionProductCreateSchema,
  },
  { title: 'TransactionPriceCreateWithProduct' },
)

export const SubscriptionItemCreateWithPriceAndProductSchema = t.Object(
  {
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      examples: [5],
      description: 'Quantity to bill for.',
    }),
    price: TransactionPriceCreateWithProductSchema,
  },
  { title: 'Non-catalog price and product' },
)

export const SubscriptionUpdateItemsSchema = t.Union([
  SubscriptionUpdateItemSchema,
  SubscriptionItemCreateWithPriceSchema,
  SubscriptionItemCreateWithPriceAndProductSchema,
])

export const SubscriptionUpdateSchema = t.Object(
  {
    customer_id: t.Optional(CustomerIdSchema),
    address_id: t.Optional(AddressIdSchema),
    business_id: t.Optional(
      t.Union([BusinessIdSchema, t.Null()], {
        description:
          'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
      }),
    ),
    currency_code: t.Optional(CurrencyCodeSchema),
    next_billed_at: t.Optional(TimestampSchema),
    discount: t.Optional(
      t.Union([SubscriptionUpdateDiscountSchema, t.Null()], {
        title: 'SubscriptionDiscountEffectiveFrom',
        description:
          'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
      }),
    ),
    collection_mode: t.Optional(CollectionModeSchema),
    billing_details: t.Optional(
      t.Union([BillingDetailsUpdateSchema, t.Null()], {
        description:
          'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
      }),
    ),
    scheduled_change: t.Optional(t.Null()),
    items: t.Optional(
      t.Array(SubscriptionUpdateItemsSchema, {
        minItems: 1,
        maxItems: 100,
        description:
          'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
      }),
    ),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    proration_billing_mode: t.Optional(SubscriptionUpdateProrationBillingModeSchema),
    on_payment_failure: t.Optional(SubscriptionOnPaymentFailureSchema),
  },
  {
    title: 'SubscriptionUpdate',
    description: 'Represents a subscription entity when updating subscriptions.',
  },
)

export const UpdateSummaryResultActionSchema = t.UnionEnum(['credit', 'charge'], {
  title: 'UpdateSummaryResultAction',
  description: 'Whether the subscription change results in a prorated credit or a charge.',
  default: undefined,
})

export const UpdateSummaryResultSchema = t.Object(
  {
    action: UpdateSummaryResultActionSchema,
    amount: t.String({
      description: 'Amount representing the result of this update, either a charge or a credit.',
    }),
    currency_code: CurrencyCodeSchema,
  },
  {
    title: 'UpdateSummaryResult',
    description:
      'Details of the result of credits and charges. Where the total of any credit adjustments is greater than the total charge, the result is a prorated credit; otherwise, the result is a prorated charge.',
  },
)

export const UpdateSummarySchema = t.Object(
  { credit: MoneySchema, charge: MoneySchema, result: UpdateSummaryResultSchema },
  {
    title: 'Subscription preview update summary',
    description:
      'Impact of this subscription change. Includes whether the change results in a charge or credit, and totals for prorated amounts.',
  },
)

export const SubscriptionPreviewSchema = t.Object(
  {
    status: StatusSubscriptionSchema,
    customer_id: CustomerIdSchema,
    address_id: AddressIdSchema,
    business_id: t.Union([BusinessIdSchema, t.Null()], {
      description: 'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
    }),
    currency_code: CurrencyCodeSchema,
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    started_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
        readOnly: true,
      }),
    ),
    first_billed_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
        readOnly: true,
      }),
    ),
    next_billed_at: t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
    }),
    paused_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
        readOnly: true,
      }),
    ),
    canceled_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
        readOnly: true,
      }),
    ),
    discount: t.Union([SubscriptionDiscountSchema, t.Null()], {
      description: 'Details of the discount applied to this subscription.',
    }),
    collection_mode: CollectionModeSchema,
    billing_details: t.Union([BillingDetailsSchema, t.Null()], {
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
    current_billing_period: t.Readonly(
      t.Union([TimePeriodSchema, t.Null()], {
        description:
          'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
        readOnly: true,
      }),
    ),
    billing_cycle: t.Readonly(DurationSchema),
    scheduled_change: t.Union([SubscriptionScheduledChangeSchema, t.Null()], {
      description:
        "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
    }),
    management_urls: t.Readonly(SubscriptionManagementUrlsSchema),
    items: t.Readonly(
      t.Array(ItemSubscriptionSchema, {
        minItems: 1,
        maxItems: 100,
        description: 'List of items on this subscription. Only recurring items are returned.',
        readOnly: true,
      }),
    ),
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    immediate_transaction: t.Readonly(
      t.Union([SubscriptionNextTransactionSchema, t.Null()], {
        description:
          'Preview of the immediate transaction created as a result of changes to the subscription. Returns a complete object where `proration_billing_mode` is `prorated_immediately` or `full_immediately`; `null` otherwise.',
        readOnly: true,
      }),
    ),
    next_transaction: t.Readonly(
      t.Union([SubscriptionNextTransactionSchema, t.Null()], {
        description:
          'Preview of the next transaction for this subscription. Includes charges created where `proration_billing_mode` is `prorated_next_billing_period` or `full_next_billing_period`, as well as one-time charges. `null` if the subscription is scheduled to cancel or pause.',
        readOnly: true,
      }),
    ),
    recurring_transaction_details: t.Readonly(TransactionPreviewDetailsSchema),
    update_summary: t.Readonly(t.Union([UpdateSummarySchema, t.Null()], { readOnly: true })),
    import_meta: t.Union([ImportMetaSubscriptionSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    consent_requirements: t.Array(SubscriptionConsentRequirementSchema, {
      description:
        "List of active consent requirements for the subscription's current billing period.",
    }),
  },
  {
    title: 'SubscriptionPreview',
    description: 'Represents a subscription preview when previewing a subscription.',
  },
)

export const SubscriptionCancelSchema = t.Object({
  effective_from: t.Optional(
    t.Union([EffectiveFromSchema, t.Null()], { default: 'next_billing_period' }),
  ),
})

export const SubscriptionPauseSchema = t.Object({
  effective_from: t.Optional(
    t.Union([EffectiveFromSchema, t.Null()], { default: 'next_billing_period' }),
  ),
  resume_at: t.Optional(
    t.Union([TimestampSchema, t.Null()], {
      description:
        'RFC 3339 datetime string of when the paused subscription should resume. Omit to pause indefinitely until resumed.',
    }),
  ),
  on_resume: t.Optional(SubscriptionOnResumeSchema),
})

export const SubscriptionResumeOnDateSchema = t.Object(
  { effective_from: TimestampSchema, on_resume: t.Optional(SubscriptionOnResumeSchema) },
  { title: 'Resume on a specific date' },
)

export const EffectiveFromImmediatelySchema = t.Literal('immediately')

export const SubscriptionResumeImmediatelySchema = t.Object(
  {
    effective_from: t.Union([EffectiveFromImmediatelySchema, t.Null()], {
      description:
        'When this subscription change should take effect from. You can pass `immediately` to resume immediately.\n\nValid where subscriptions have the status of `paused`.\n\nDefaults to `immediately` if omitted.',
      default: 'immediately',
    }),
    on_resume: t.Optional(SubscriptionOnResumeSchema),
  },
  { title: 'Resume immediately' },
)

export const EmptyObjectSchema = t.Object({}, { additionalProperties: false })

export const SubscriptionResumeSchema = t.Union([
  SubscriptionResumeOnDateSchema,
  SubscriptionResumeImmediatelySchema,
  t.Null(),
  EmptyObjectSchema,
])

export const TransactionAdjustmentsTotalsIncludeBreakdownSchema = t.Object(
  {
    credit: t.String({ examples: ['8250'], description: 'Total amount of credit adjustments.' }),
    refund: t.String({ examples: ['8250'], description: 'Total amount of refund adjustments.' }),
    chargeback: t.String({
      examples: ['0'],
      description: 'Total amount of chargeback adjustments.',
    }),
  },
  {
    title: 'AdjustmentTotalsBreakdown',
    description: 'Breakdown of the total adjustments by adjustment action.',
  },
)

export const TransactionAdjustmentsTotalsIncludeSchema = t.Object(
  {
    subtotal: t.Readonly(
      t.String({ examples: ['15000'], description: 'Total before tax.', readOnly: true }),
    ),
    tax: t.Readonly(
      t.String({ examples: ['1500'], description: 'Total tax on the subtotal.', readOnly: true }),
    ),
    total: t.Readonly(
      t.String({ examples: ['16500'], description: 'Total after tax.', readOnly: true }),
    ),
    fee: t.Readonly(
      t.String({ examples: ['300'], description: 'Total fee taken by Paddle.', readOnly: true }),
    ),
    retained_fee: t.Readonly(
      t.String({
        examples: ['300'],
        description: 'Total gateway fee retained by Paddle.',
        readOnly: true,
      }),
    ),
    earnings: t.Readonly(
      t.String({
        examples: ['14700'],
        description:
          'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.\nAs a result, the earnings from all the adjustments performed could be either negative, positive or zero.',
        readOnly: true,
      }),
    ),
    breakdown: TransactionAdjustmentsTotalsIncludeBreakdownSchema,
    currency_code: CurrencyCodeSchema,
  },
  {
    title: 'Adjustment Totals',
    description:
      'Breakdown of all the adjustments made against a transaction in the transaction currency.',
    readOnly: true,
  },
)

export const SubscriptionTransactionIncludesSchema = t.Object(
  {
    id: t.Readonly(TransactionIdSchema),
    status: TransactionStatusSchema,
    customer_id: t.Union([CustomerIdSchema, t.Null()], {
      description: 'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
    }),
    address_id: t.Union([AddressIdSchema, t.Null()], {
      description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
    }),
    business_id: t.Union([BusinessIdSchema, t.Null()], {
      description: 'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
    }),
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    currency_code: CurrencyCodeSchema,
    origin: PublicTransactionOriginSchema,
    subscription_id: t.Union([SubscriptionIdSchema, t.Null()], {
      description:
        'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
    }),
    invoice_id: t.Readonly(
      t.Union([t.String(), t.Null()], {
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        description:
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    invoice_number: t.Union([DocumentNumberSchema, t.Null()], {
      description:
        'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
    }),
    collection_mode: CollectionModeSchema,
    discount_id: t.Union([DiscountIdSchema, t.Null()], {
      description: 'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
    }),
    billing_details: t.Union([BillingDetailsSchema, t.Null()], {
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
    billing_period: t.Union([TimePeriodSchema, t.Null()], {
      description:
        'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    }),
    items: t.Array(TransactionItemSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        'List of items on this transaction. For calculated totals, use `details.line_items`.',
    }),
    details: t.Readonly(TransactionDetailsSchema),
    payments: t.Readonly(
      t.Array(TransactionPaymentAttemptSchema, {
        description:
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        readOnly: true,
      }),
    ),
    checkout: t.Union([TransactionCheckoutSchema, t.Null()]),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    billed_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        readOnly: true,
      }),
    ),
    revised_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
        readOnly: true,
      }),
    ),
    customer: t.Optional(CustomerSchema),
    address: t.Optional(AddressSchema),
    business: t.Optional(BusinessSchema),
    discount: t.Optional(DiscountSchema),
    adjustments: t.Array(AdjustmentSchema, {
      description:
        'Related adjustments for this transaction. Only returned if adjustments exist for this transaction and the API key has an Adjustments (Read) permission.',
    }),
    adjustments_totals: t.Optional(TransactionAdjustmentsTotalsIncludeSchema),
    available_payment_methods: t.Array(PaymentMethodTypeSchema, {
      description: 'List of payment methods available for this transaction.',
    }),
  },
  { title: 'Subscription transaction with includes' },
)

export const SubscriptionItemCreateWithPriceIdModelSchema = t.Object(
  {
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      examples: [5],
      description: 'Quantity to bill for.',
    }),
    price_id: PriceIdSchema,
  },
  {
    title: 'Catalog item',
    description:
      "Add a catalog item to a subscription. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
  },
)

export const SubscriptionChargeCreateWithPriceInternalPriceModelSchema = t.Object({
  product_id: ProductIdSchema,
  description: t.String({
    minLength: 2,
    maxLength: 200,
    description:
      'Internal description for this price, not shown to customers. Typically notes for your team.',
  }),
  name: t.Optional(
    t.Union([t.String(), t.Null()], {
      description:
        'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
    }),
  ),
  tax_mode: t.Optional(TaxModeSchema),
  unit_price: MoneySchema,
  unit_price_overrides: t.Optional(
    t.Array(UnitPriceOverrideSchema, {
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
  ),
  quantity: t.Optional(PriceQuantitySchema),
  custom_data: t.Optional(
    t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
  ),
})

export const SubscriptionChargeCreateWithPriceModelSchema = t.Object(
  {
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      examples: [5],
      description: 'Quantity to bill for.',
    }),
    price: SubscriptionChargeCreateWithPriceInternalPriceModelSchema,
  },
  {
    title: 'Non-catalog price for an existing product',
    description:
      "Add a non-catalog price for an existing product in your catalog to a subscription. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
  },
)

export const SubscriptionChargeCreateWithPriceAndProductPriceSchema = t.Object(
  {
    description: t.String({
      minLength: 2,
      maxLength: 200,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        description:
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
      }),
    ),
    tax_mode: t.Optional(TaxModeSchema),
    unit_price: MoneySchema,
    unit_price_overrides: t.Optional(
      t.Array(UnitPriceOverrideSchema, {
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    ),
    quantity: t.Optional(PriceQuantitySchema),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    product: TransactionSubscriptionProductCreateSchema,
  },
  {
    title: 'SubscriptionChargeCreateWithProduct',
    description:
      'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
  },
)

export const SubscriptionChargeCreateWithPriceAndProductModelSchema = t.Object(
  {
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      examples: [5],
      description: 'Quantity to bill for.',
    }),
    price: SubscriptionChargeCreateWithPriceAndProductPriceSchema,
  },
  {
    title: 'Non-catalog price and product',
    description:
      "Add a non-catalog price for a non-catalog product in your catalog to a subscription. In this case, the product and price that you're billing for are specific to this transaction.",
  },
)

export const SubscriptionChargeItemsSchema = t.Union([
  SubscriptionItemCreateWithPriceIdModelSchema,
  SubscriptionChargeCreateWithPriceModelSchema,
  SubscriptionChargeCreateWithPriceAndProductModelSchema,
])

export const SubscriptionChargeSchema = t.Object(
  {
    effective_from: EffectiveFromSchema,
    items: t.Array(SubscriptionChargeItemsSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
    }),
    on_payment_failure: t.Optional(SubscriptionOnPaymentFailureSchema),
  },
  {
    additionalProperties: false,
    title: 'SubscriptionCharge',
    description: 'Represents a one-time charge for a subscription.',
  },
)

export const TaxSettingsSchema = t.Object(
  { default_tax_mode: DefaultTaxModeSchema },
  { title: 'Tax settings', description: 'Represents the tax settings for your account.' },
)

export const TaxSettingsUpdateSchema = t.Object(
  { default_tax_mode: t.Optional(DefaultTaxModeSchema) },
  {
    additionalProperties: false,
    title: 'Tax settings (update)',
    description: 'Represents the tax settings for your account when updating them.',
  },
)

export const TransactionIncludesSchema = t.Object(
  {
    id: t.Readonly(TransactionIdSchema),
    status: TransactionStatusSchema,
    customer_id: t.Union([CustomerIdSchema, t.Null()], {
      description: 'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
    }),
    address_id: t.Union([AddressIdSchema, t.Null()], {
      description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
    }),
    business_id: t.Union([BusinessIdSchema, t.Null()], {
      description: 'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
    }),
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    currency_code: CurrencyCodeSchema,
    origin: PublicTransactionOriginSchema,
    subscription_id: t.Union([SubscriptionIdSchema, t.Null()], {
      description:
        'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
    }),
    invoice_id: t.Readonly(
      t.Union([t.String(), t.Null()], {
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        description:
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    invoice_number: t.Union([DocumentNumberSchema, t.Null()], {
      description:
        'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
    }),
    collection_mode: CollectionModeSchema,
    discount_id: t.Union([DiscountIdSchema, t.Null()], {
      description: 'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
    }),
    billing_details: t.Union([BillingDetailsSchema, t.Null()], {
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
    billing_period: t.Union([TimePeriodSchema, t.Null()], {
      description:
        'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    }),
    items: t.Array(TransactionItemSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        'List of items on this transaction. For calculated totals, use `details.line_items`.',
    }),
    details: t.Readonly(TransactionDetailsSchema),
    payments: t.Readonly(
      t.Array(TransactionPaymentAttemptSchema, {
        description:
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        readOnly: true,
      }),
    ),
    checkout: t.Union([TransactionCheckoutSchema, t.Null()]),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    billed_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        readOnly: true,
      }),
    ),
    revised_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
        readOnly: true,
      }),
    ),
    address: t.Optional(AddressSchema),
    adjustments: t.Optional(
      t.Array(AdjustmentSchema, {
        description:
          'List of adjustments for this transaction. Returned when the `include` parameter is used with the `adjustment` value and the transaction has adjustments.',
      }),
    ),
    adjustments_totals: t.Optional(TransactionAdjustmentsTotalsIncludeSchema),
    business: t.Optional(BusinessSchema),
    customer: t.Optional(CustomerSchema),
    discount: t.Optional(DiscountSchema),
    available_payment_methods: t.ReadonlyOptional(
      t.Array(PaymentMethodTypeSchema, {
        description:
          'List of available payment methods for this transaction. Returned when the `include` parameter is used with the `available_payment_methods` value.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Transaction with includes',
    description: 'Represents a transaction entity with included entities.',
  },
)

export const TransactionIncludeQuerySchema = t.UnionEnum(
  [
    'address',
    'adjustments',
    'adjustments_totals',
    'available_payment_methods',
    'business',
    'customer',
    'discount',
  ],
  { default: undefined },
)

export const TransactionOriginQuerySchema = t.UnionEnum(
  [
    'api',
    'subscription_charge',
    'subscription_payment_method_change',
    'subscription_recurring',
    'subscription_update',
    'subscription_import',
    'web',
  ],
  { default: undefined },
)

export const TransactionStatusQuerySchema = t.UnionEnum(
  ['draft', 'ready', 'billed', 'paid', 'completed', 'canceled', 'past_due'],
  { default: undefined },
)

export const TransactionStatusCreateSchema = t.UnionEnum(
  ['draft', 'ready', 'billed', 'paid', 'completed', 'canceled', 'past_due'],
  {
    title: 'TransactionStatusCreate',
    description:
      'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
    default: undefined,
  },
)

export const DiscountCustomSchema = t.Object(
  {
    description: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Short description for this discount for your reference. Not shown to customers.',
    }),
    type: DiscountTypeSchema,
    amount: t.String({
      description:
        'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
    }),
    recur: t.Optional(
      t.Boolean({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.',
        default: false,
      }),
    ),
    maximum_recurring_intervals: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      }),
    ),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    restrict_to: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DiscountCustom',
    description: 'Represents a discount entity for a custom, non-catalog discount.',
  },
)

export const TransactionItemCreateWithPriceIdSchema = t.Object(
  {
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Quantity of this item on the transaction.',
    }),
    proration: t.ReadonlyOptional(
      t.Union([TransactionItemProrationSchema, t.Null()], {
        description:
          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
        readOnly: true,
      }),
    ),
    price_id: PriceIdSchema,
  },
  {
    title: 'Catalog item',
    description:
      "Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
  },
)

export const TransactionItemCreateWithPriceSchema = t.Object(
  {
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Quantity of this item on the transaction.',
    }),
    proration: t.ReadonlyOptional(
      t.Union([TransactionItemProrationSchema, t.Null()], {
        description:
          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
        readOnly: true,
      }),
    ),
    price: TransactionPriceCreateWithProductIdSchema,
  },
  {
    title: 'Non-catalog price for an existing product',
    description:
      "Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
  },
)

export const TransactionItemCreateWithPriceAndProductSchema = t.Object(
  {
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Quantity of this item on the transaction.',
    }),
    proration: t.ReadonlyOptional(
      t.Union([TransactionItemProrationSchema, t.Null()], {
        description:
          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
        readOnly: true,
      }),
    ),
    price: TransactionPriceCreateWithProductSchema,
  },
  {
    title: 'Non-catalog price and product',
    description:
      "Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.",
  },
)

export const TransactionItemCreateSchema = t.Union([
  TransactionItemCreateWithPriceIdSchema,
  TransactionItemCreateWithPriceSchema,
  TransactionItemCreateWithPriceAndProductSchema,
])

export const TransactionCheckoutCreateSchema = t.Object(
  {
    url: t.Optional(
      t.Union([t.String(), t.Null()], {
        description:
          'Checkout URL to use for the payment link for this transaction. Pass the URL for an approved domain, or `null` to set to your default payment URL.\n\nPaddle returns a unique payment link composed of the URL passed or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
      }),
    ),
  },
  {
    title: 'TransactionCheckoutCreate',
    description:
      'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
  },
)

export const TransactionCreateSchema = t.Object(
  {
    id: t.ReadonlyOptional(TransactionIdSchema),
    status: t.Optional(TransactionStatusCreateSchema),
    customer_id: t.Optional(
      t.Union([CustomerIdSchema, t.Null()], {
        description:
          'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`. If omitted, transaction status is `draft`.',
      }),
    ),
    address_id: t.Optional(
      t.Union([AddressIdSchema, t.Null()], {
        description:
          'Paddle ID of the address that this transaction is for, prefixed with `add_`. Requires `customer_id`. If omitted, transaction status is `draft`.',
      }),
    ),
    business_id: t.Optional(
      t.Union([BusinessIdSchema, t.Null()], {
        description:
          'Paddle ID of the business that this transaction is for, prefixed with `biz_`. Requires `customer_id`. ',
      }),
    ),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    currency_code: t.Optional(
      t.Union([CurrencyCodeSchema, t.Null()], {
        description:
          'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
      }),
    ),
    origin: t.Optional(PublicTransactionOriginSchema),
    subscription_id: t.Optional(
      t.Union([SubscriptionIdSchema, t.Null()], {
        description:
          'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
      }),
    ),
    invoice_id: t.ReadonlyOptional(
      t.Union([t.String(), t.Null()], {
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        description:
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    invoice_number: t.ReadonlyOptional(
      t.Union([t.String(), t.Null()], {
        examples: ['123-45678'],
        description:
          'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
        readOnly: true,
      }),
    ),
    collection_mode: t.Optional(CollectionModeSchema),
    discount_id: t.Optional(
      t.Union([DiscountIdSchema, t.Null()], {
        description:
          'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      }),
    ),
    discount: t.Optional(
      t.Union([DiscountCustomSchema, t.Null()], {
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      }),
    ),
    billing_details: t.Optional(
      t.Union([BillingDetailsCreateSchema, t.Null()], {
        description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
      }),
    ),
    billing_period: t.Optional(
      t.Union([TimePeriodSchema, t.Null()], {
        description:
          'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
      }),
    ),
    items: t.Array(TransactionItemCreateSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        "List of items to charge for. You can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
    }),
    details: t.ReadonlyOptional(TransactionDetailsSchema),
    payments: t.ReadonlyOptional(
      t.Array(TransactionPaymentAttemptSchema, {
        description:
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        readOnly: true,
      }),
    ),
    checkout: t.Optional(
      t.Union([TransactionCheckoutCreateSchema, t.Null()], {
        title: 'TransactionCheckout',
        description:
          'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
      }),
    ),
    created_at: t.ReadonlyOptional(CreatedAtSchema),
    updated_at: t.ReadonlyOptional(UpdatedAtSchema),
    billed_at: t.ReadonlyOptional(
      t.Union([TimestampSchema, t.Null()], {
        description:
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        readOnly: true,
      }),
    ),
  },
  {
    title: 'TransactionCreate',
    description: 'Represents a transaction entity when creating transactions.',
  },
)

export const TransactionItemUpdateSchema = t.Union([
  TransactionItemCreateWithPriceIdSchema,
  TransactionItemCreateWithPriceSchema,
  TransactionItemCreateWithPriceAndProductSchema,
])

export const UpdateTransactionSchema = t.Object(
  {
    id: t.ReadonlyOptional(TransactionIdSchema),
    status: t.Optional(TransactionStatusSchema),
    customer_id: t.Optional(
      t.Union([CustomerIdSchema, t.Null()], {
        description:
          'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
      }),
    ),
    address_id: t.Optional(
      t.Union([AddressIdSchema, t.Null()], {
        description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
      }),
    ),
    business_id: t.Optional(
      t.Union([BusinessIdSchema, t.Null()], {
        description:
          'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
      }),
    ),
    custom_data: t.Optional(
      t.Union([CustomDataSchema, t.Null()], { description: 'Your own structured key-value data.' }),
    ),
    currency_code: t.Optional(
      t.Union([CurrencyCodeSchema, t.Null()], {
        description:
          'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
      }),
    ),
    origin: t.Optional(PublicTransactionOriginSchema),
    subscription_id: t.Optional(
      t.Union([SubscriptionIdSchema, t.Null()], {
        description:
          'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
      }),
    ),
    invoice_id: t.ReadonlyOptional(
      t.Union([t.String(), t.Null()], {
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        description:
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    invoice_number: t.ReadonlyOptional(
      t.Union([t.String(), t.Null()], {
        examples: ['123-45678'],
        description:
          'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
        readOnly: true,
      }),
    ),
    collection_mode: t.Optional(CollectionModeSchema),
    discount_id: t.Optional(
      t.Union([DiscountIdSchema, t.Null()], {
        description:
          'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      }),
    ),
    discount: t.Optional(
      t.Union([DiscountCustomSchema, t.Null()], {
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      }),
    ),
    billing_details: t.Optional(
      t.Union([BillingDetailsUpdateSchema, t.Null()], {
        description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
      }),
    ),
    billing_period: t.Optional(
      t.Union([TimePeriodSchema, t.Null()], {
        description:
          'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
      }),
    ),
    items: t.Optional(
      t.Array(TransactionItemUpdateSchema, {
        minItems: 1,
        maxItems: 100,
        description:
          'List of items on this transaction.\n\nWhen making a request, each object must contain either a `price_id` or a `price` object, and a `quantity`.\n\nInclude a `price_id` to charge for an existing catalog item, or a `price` object to charge for a non-catalog item.',
      }),
    ),
    details: t.ReadonlyOptional(TransactionDetailsSchema),
    payments: t.ReadonlyOptional(
      t.Array(TransactionPaymentAttemptSchema, {
        description:
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        readOnly: true,
      }),
    ),
    checkout: t.Optional(
      t.Union([TransactionCheckoutCreateSchema, t.Null()], {
        title: 'TransactionCheckout',
        description:
          'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
      }),
    ),
    created_at: t.ReadonlyOptional(CreatedAtSchema),
    updated_at: t.ReadonlyOptional(UpdatedAtSchema),
    billed_at: t.ReadonlyOptional(
      t.Union([TimestampSchema, t.Null()], {
        description:
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        readOnly: true,
      }),
    ),
  },
  {
    title: 'TransactionUpdate',
    description: 'Represents a transaction entity when updating transactions.',
  },
)

export const PricePreviewSchema = t.Object(
  {
    id: t.Readonly(
      t.Union([PriceIdSchema, t.Null()], {
        description:
          'Unique Paddle ID for this price, prefixed with `pri_`.\nThe value is null for custom prices being previewed.',
        readOnly: true,
      }),
    ),
    product_id: t.Union([ProductIdSchema, t.Null()], {
      description:
        'Paddle ID for the product that this price is for, prefixed with `pro_`.\nThe value is null for custom products being previewed.',
    }),
    description: t.String({
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    type: CatalogTypeSchema,
    name: t.Union([PriceNameSchema, t.Null()]),
    billing_cycle: t.Union([DurationSchema, t.Null()], {
      description:
        'How often this price should be charged. `null` if price is non-recurring (one-time).',
    }),
    trial_period: t.Union([PriceTrialDurationSchema, t.Null()], {
      description:
        'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    }),
    tax_mode: TaxModeSchema,
    unit_price: MoneySchema,
    unit_price_overrides: t.Array(UnitPriceOverrideSchema, {
      maxItems: 250,
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
    quantity: PriceQuantitySchema,
    status: StatusSchema,
    custom_data: t.Union([CustomDataSchema, t.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: t.Union([ImportMetaSchema, t.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
  },
  { title: 'Price preview', description: 'Represents a price preview entity.' },
)

export const TransactionPreviewItemSchema = t.Object(
  {
    quantity: t.Integer({
      maximum: 9007199254740991,
      description: 'Quantity of this item on the transaction.',
    }),
    include_in_totals: t.Boolean({
      description:
        'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
      default: true,
    }),
    proration: t.Readonly(
      t.Union([TransactionItemProrationSchema, t.Null()], {
        description: 'How proration was calculated for this item. `null` for transaction previews.',
        readOnly: true,
      }),
    ),
    price: t.Readonly(PricePreviewSchema),
  },
  { title: 'Transaction item (preview)' },
)

export const TransactionPreviewSchema = t.Object(
  {
    customer_id: t.Union([CustomerIdSchema, t.Null()], {
      description:
        'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
    }),
    address_id: t.Union([AddressIdSchema, t.Null()], {
      description:
        'Paddle ID of the address that this transaction preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    }),
    business_id: t.Union([BusinessIdSchema, t.Null()], {
      description:
        'Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.',
    }),
    currency_code: CurrencyCodeSchema,
    discount_id: t.Union([DiscountIdSchema, t.Null()], {
      description:
        'Paddle ID of the discount applied to this transaction preview, prefixed with `dsc_`.',
    }),
    customer_ip_address: t.Union([t.String(), t.Null()], {
      description:
        'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    }),
    address: t.Union([AddressPreviewSchema, t.Null()], {
      description:
        'Address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    }),
    ignore_trials: t.Boolean({
      description:
        'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
      default: false,
    }),
    items: t.Array(TransactionPreviewItemSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'List of items to preview transaction calculations for.',
    }),
    details: t.Readonly(TransactionPreviewDetailsSchema),
    available_payment_methods: t.Readonly(
      t.Array(PaymentMethodTypeSchema, {
        description:
          'List of available payment methods for Paddle Checkout given the price and location information passed.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'TransactionPreview',
    description: 'Represents a transaction entity when previewing transactions.',
  },
)

export const TransactionPreviewItemWithPriceIdRequestSchema = t.Object(
  {
    quantity: t.Integer({
      maximum: 9007199254740991,
      description: 'Quantity of this item on the transaction.',
    }),
    include_in_totals: t.Optional(
      t.Boolean({
        description:
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
        default: true,
      }),
    ),
    proration: t.ReadonlyOptional(
      t.Union([TransactionItemProrationSchema, t.Null()], {
        description: 'How proration was calculated for this item. `null` for transaction previews.',
        readOnly: true,
      }),
    ),
    price_id: PriceIdSchema,
  },
  {
    title: 'Catalog item',
    description:
      "Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
  },
)

export const TransactionPreviewItemWithPriceRequestSchema = t.Object(
  {
    quantity: t.Integer({
      maximum: 9007199254740991,
      description: 'Quantity of this item on the transaction.',
    }),
    include_in_totals: t.Optional(
      t.Boolean({
        description:
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
        default: true,
      }),
    ),
    proration: t.ReadonlyOptional(
      t.Union([TransactionItemProrationSchema, t.Null()], {
        description: 'How proration was calculated for this item. `null` for transaction previews.',
        readOnly: true,
      }),
    ),
    price: TransactionPriceCreateWithProductIdSchema,
  },
  {
    title: 'Non-catalog price for an existing product',
    description:
      "Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
  },
)

export const TransactionPreviewItemWithPriceAndProductRequestSchema = t.Object(
  {
    quantity: t.Integer({
      maximum: 9007199254740991,
      description: 'Quantity of this item on the transaction.',
    }),
    include_in_totals: t.Optional(
      t.Boolean({
        description:
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
        default: true,
      }),
    ),
    proration: t.ReadonlyOptional(
      t.Union([TransactionItemProrationSchema, t.Null()], {
        description: 'How proration was calculated for this item. `null` for transaction previews.',
        readOnly: true,
      }),
    ),
    price: TransactionPriceCreateWithProductSchema,
  },
  {
    title: 'Non-catalog price and product',
    description:
      "Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.",
  },
)

export const TransactionPreviewCreateItemsSchema = t.Union([
  TransactionPreviewItemWithPriceIdRequestSchema,
  TransactionPreviewItemWithPriceRequestSchema,
  TransactionPreviewItemWithPriceAndProductRequestSchema,
])

export const TransactionPreviewCreateWithoutAddressSchema = t.Object(
  {
    customer_id: t.Optional(
      t.Union([CustomerIdSchema, t.Null()], {
        description:
          'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
      }),
    ),
    currency_code: t.Optional(
      t.Union([CurrencyCodeSchema, t.Null()], {
        description: 'Supported three-letter ISO 4217 currency code.',
      }),
    ),
    discount_id: t.Optional(
      t.Union([DiscountIdSchema, t.Null()], {
        description:
          'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      }),
    ),
    discount: t.Optional(
      t.Union([DiscountCustomSchema, t.Null()], {
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      }),
    ),
    ignore_trials: t.Optional(
      t.Boolean({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        default: false,
      }),
    ),
    items: t.Array(TransactionPreviewCreateItemsSchema, {
      description:
        "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
    }),
  },
  {
    title: 'No location information',
    description: 'Preview a transaction without using any address information.',
  },
)

export const TransactionPreviewCreateAddressSchema = t.Object(
  {
    customer_id: t.Optional(
      t.Union([CustomerIdSchema, t.Null()], {
        description:
          'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
      }),
    ),
    currency_code: t.Optional(
      t.Union([CurrencyCodeSchema, t.Null()], {
        description: 'Supported three-letter ISO 4217 currency code.',
      }),
    ),
    discount_id: t.Optional(
      t.Union([DiscountIdSchema, t.Null()], {
        description:
          'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      }),
    ),
    discount: t.Optional(
      t.Union([DiscountCustomSchema, t.Null()], {
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      }),
    ),
    ignore_trials: t.Optional(
      t.Boolean({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        default: false,
      }),
    ),
    items: t.Array(TransactionPreviewCreateItemsSchema, {
      description:
        "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
    }),
    address: AddressPreviewCreateSchema,
  },
  {
    title: 'Country and ZIP/postal code',
    description: 'Paddle uses the country and ZIP code (where supplied) to calculate totals.',
  },
)

export const TransactionPreviewCreateIpAddressSchema = t.Object(
  {
    customer_id: t.Optional(
      t.Union([CustomerIdSchema, t.Null()], {
        description:
          'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
      }),
    ),
    currency_code: t.Optional(
      t.Union([CurrencyCodeSchema, t.Null()], {
        description: 'Supported three-letter ISO 4217 currency code.',
      }),
    ),
    discount_id: t.Optional(
      t.Union([DiscountIdSchema, t.Null()], {
        description:
          'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      }),
    ),
    discount: t.Optional(
      t.Union([DiscountCustomSchema, t.Null()], {
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      }),
    ),
    ignore_trials: t.Optional(
      t.Boolean({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        default: false,
      }),
    ),
    items: t.Array(TransactionPreviewCreateItemsSchema, {
      description:
        "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
    }),
    customer_ip_address: t.String({ description: 'IP address for this transaction preview.' }),
  },
  {
    title: 'IP address',
    description: 'Paddle fetches location using the IP address to calculate totals.',
  },
)

export const TransactionPreviewCreatePaddleIdsSchema = t.Object(
  {
    currency_code: t.Optional(
      t.Union([CurrencyCodeSchema, t.Null()], {
        description: 'Supported three-letter ISO 4217 currency code.',
      }),
    ),
    discount_id: t.Optional(
      t.Union([DiscountIdSchema, t.Null()], {
        description:
          'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      }),
    ),
    discount: t.Optional(
      t.Union([DiscountCustomSchema, t.Null()], {
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      }),
    ),
    ignore_trials: t.Optional(
      t.Boolean({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        default: false,
      }),
    ),
    items: t.Array(TransactionPreviewCreateItemsSchema, {
      description:
        "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
    }),
    customer_id: CustomerIdSchema,
    address_id: AddressIdSchema,
    business_id: t.Optional(
      t.Union([BusinessIdSchema, t.Null()], {
        description:
          'Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.',
      }),
    ),
  },
  {
    title: 'Existing customer Paddle IDs',
    description:
      'Paddle uses existing customer data to calculate totals. Typically used for logged-in customers.',
  },
)

export const TransactionPreviewCreateSchema = t.Union([
  TransactionPreviewCreateWithoutAddressSchema,
  TransactionPreviewCreateAddressSchema,
  TransactionPreviewCreateIpAddressSchema,
  TransactionPreviewCreatePaddleIdsSchema,
])

export const TransactionReviseCustomerSchema = t.Object(
  { name: t.Optional(NameSchema) },
  {
    title: 'TransactionRevisionCustomer',
    description: 'Revised customer information for this transaction.',
  },
)

export const TransactionReviseBusinessSchema = t.Object(
  {
    name: t.Optional(NameSchema),
    tax_identifier: t.Optional(
      t.String({
        maxLength: 1024,
        examples: ['AB0123456789'],
        description:
          "Revised tax or VAT number for this transaction. You can't remove a valid tax or VAT number, only replace it with another valid one. Paddle automatically creates an adjustment to refund any tax where applicable.",
      }),
    ),
  },
  {
    title: 'TransactionRevisionBusiness',
    description: 'Revised business information for this transaction.',
  },
)

export const TransactionReviseAddressSchema = t.Object(
  {
    first_line: t.Optional(
      t.String({
        maxLength: 1024,
        examples: ['3811 Ditmars Blvd'],
        description: 'Revised first line of the address for this transaction.',
      }),
    ),
    second_line: t.Optional(
      t.Union([t.String(), t.Null()], {
        description: 'Revised second line of the address for this transaction.',
      }),
    ),
    city: t.Optional(
      t.String({
        maxLength: 200,
        examples: ['Astoria'],
        description: 'Revised city of the address for this transaction.',
      }),
    ),
    region: t.Optional(
      t.String({
        maxLength: 200,
        examples: ['NY'],
        description: 'Revised state, county, or region of the address for this transaction.',
      }),
    ),
  },
  {
    title: 'TransactionRevisionAddress',
    description: 'Revised address information for this transaction.',
  },
)

export const TransactionReviseSchema = t.Object(
  {
    customer: t.Optional(TransactionReviseCustomerSchema),
    business: t.Optional(TransactionReviseBusinessSchema),
    address: t.Optional(TransactionReviseAddressSchema),
  },
  {
    additionalProperties: false,
    title: 'TransactionRevise',
    description: 'Represents a customer information revision for a transaction.',
  },
)

export const GetInvoicePdfSchema = t.Object(
  { url: t.String({ description: 'URL of the requested resource.' }) },
  { title: 'Transaction invoice PDF' },
)

export const GetInvoicePdfResponseSchema = t.Object({ meta: MetaSchema, data: GetInvoicePdfSchema })

export const VerificationIdSchema = t.String({
  pattern: '^slrvrf_[a-z\\d]{26}$',
  examples: ['slrvrf_01gjn16x6xxb6vkznqwfphthxb'],
  title: 'Verification ID',
  description: 'Unique Paddle ID for this verification entity, prefixed with `slrvrf_`.',
})

export const VerificationStatusSchema = t.UnionEnum(
  ['pending', 'in_progress', 'in_review', 'action_required', 'completed', 'failed', 'canceled'],
  {
    title: 'Verification status',
    description: 'Overall status of the verification, derived from the status of its steps.',
    default: undefined,
  },
)

export const VerificationStepIdSchema = t.String({
  pattern: '^slrvrfstp_[a-z\\d]{26}$',
  examples: ['slrvrfstp_01hksn4p20bgwhe1szzep44dmt'],
  title: 'Verification step ID',
  description: 'Unique Paddle ID for this verification step entity, prefixed with `slrvrfstp_`.',
})

export const VerificationStepKeySchema = t.UnionEnum(
  [
    'account_setup',
    'domain_review',
    'business_identification',
    'identity_verification',
    'final_review',
    'automated_review',
  ],
  {
    title: 'Key (verification step)',
    description: 'Key of the verification step.',
    default: undefined,
  },
)

export const VerificationStepStatusSchema = t.UnionEnum(
  ['pending', 'in_progress', 'in_review', 'action_required', 'failed', 'completed', 'canceled'],
  {
    title: 'Verification step status',
    description:
      'Status of the verification step.\n\nSteps are created as `pending` initially, then move through `in_progress` and `in_review` states as Paddle processes each step.',
    default: undefined,
  },
)

export const VerificationStepSchema = t.Object(
  {
    id: t.Readonly(VerificationStepIdSchema),
    key: t.Readonly(VerificationStepKeySchema),
    status: t.Readonly(VerificationStepStatusSchema),
    expires_at: t.Readonly(
      t.Union([TimestampSchema, t.Null()], {
        description:
          'RFC 3339 datetime string of when this step expires. `null` if this step never expires.',
        readOnly: true,
      }),
    ),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
  },
  {
    additionalProperties: false,
    title: 'Verification step',
    description: 'Represents a verification step entity.',
  },
)

export const VerificationSchema = t.Object(
  {
    id: t.Readonly(VerificationIdSchema),
    status: t.Readonly(VerificationStatusSchema),
    verification_type: t.Readonly(VerificationTypeSchema),
    created_at: t.Readonly(CreatedAtSchema),
    updated_at: t.Readonly(UpdatedAtSchema),
    steps: t.Readonly(
      t.Array(VerificationStepSchema, {
        description: 'Verification steps that make up this verification.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Verification',
    description: 'Represents a verification entity.',
  },
)
