import { t } from 'elysia'

export const AccountCapabilitySchema = t.Object(
  {
    created_at: t.Date(),
    direction: t.UnionEnum(['credit', 'debit'], {
      description:
        'One of `debit` or `credit`. Indicates the direction of money movement this capability is responsible for.',
      default: undefined,
    }),
    discarded_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    identifier: t.Union([
      t.String({
        description:
          'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
      }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    payment_type: t.UnionEnum(
      [
        'ach',
        'au_becs',
        'bacs',
        'book',
        'card',
        'chats',
        'check',
        'cross_border',
        'dk_nets',
        'eft',
        'gb_fps',
        'masav',
        'mx_ccen',
        'neft',
        'nics',
        'nz_becs',
        'pl_elixir',
        'rtp',
        'se_bankgirot',
        'sepa',
        'sg_giro',
        'sic',
        'stablecoin',
        'wire',
        'zengin',
      ],
      {
        description:
          'Indicates the the type of payment this capability is responsible for originating.',
        default: undefined,
      },
    ),
    updated_at: t.Date(),
  },
  { minProperties: 9, maxProperties: 9 },
)

export const AccountCapabilityUpdateRequestSchema = t.Object(
  {
    identifier: t.String({
      description:
        'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
    }),
  },
  { minProperties: 1, maxProperties: 1, additionalProperties: false },
)

export const AccountCollectionFlowSchema = t.Object(
  {
    client_token: t.Optional(
      t.String({
        description:
          'The client token of the account collection flow.  This token can be used to embed account collection in your client-side application.',
      }),
    ),
    counterparty_id: t.String({
      format: 'uuid',
      description:
        'The ID of a counterparty. An external account created with this flow will be associated with this counterparty.',
    }),
    created_at: t.Optional(t.Date()),
    external_account_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'If present, the ID of the external account created using this flow.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ format: 'uuid' })),
    live_mode: t.Optional(
      t.Boolean({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    ),
    object: t.Optional(t.String()),
    payment_types: t.Array(
      t.UnionEnum(['ach', 'wire'], {
        description:
          'An account created with this flow will support payments of one of these types.',
        default: undefined,
      }),
    ),
    receiving_countries: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'USA',
            'AUS',
            'BEL',
            'CAN',
            'CHL',
            'CHN',
            'COL',
            'FRA',
            'DEU',
            'HKG',
            'IND',
            'IRL',
            'ITA',
            'MEX',
            'NLD',
            'PER',
            'ESP',
            'GBR',
          ],
          {
            description:
              'An account created with this flow will support wires from the US to these countries.',
            default: undefined,
          },
        ),
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['cancelled', 'completed', 'expired', 'pending'], {
        description:
          'The current status of the account collection flow. One of `pending`, `completed`, `expired`, or `cancelled`.',
        default: undefined,
      }),
    ),
    updated_at: t.Optional(t.Date()),
  },
  { minProperties: 10, additionalProperties: false },
)

export const AccountCollectionFlowCreateRequestSchema = t.Object({
  counterparty_id: t.String({ format: 'uuid', description: 'Required.' }),
  payment_types: t.Array(
    t.String({ description: 'Required. At least one of `ach`, `wire` or `check`.' }),
  ),
  receiving_countries: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'USA',
          'AUS',
          'BEL',
          'CAN',
          'CHL',
          'CHN',
          'COL',
          'FRA',
          'DEU',
          'HKG',
          'IND',
          'IRL',
          'ITA',
          'MEX',
          'NLD',
          'PER',
          'ESP',
          'GBR',
        ],
        { description: 'Optional. Array of 3-digit ISO country codes.', default: undefined },
      ),
    ),
  ),
})

export const AccountCollectionFlowUpdateRequestSchema = t.Object({
  status: t.Literal('cancelled', {
    description:
      'Required. The updated status of the account collection flow. Can only be used to mark a flow as `cancelled`.',
  }),
})

export const AccountDetailSchema = t.Object(
  {
    account_number: t.Optional(
      t.String({ description: 'The account number for the bank account.' }),
    ),
    account_number_safe: t.String({ description: 'The last 4 digits of the account_number.' }),
    account_number_type: t.UnionEnum(
      [
        'arbitrum_address',
        'au_number',
        'avalanche_address',
        'base_address',
        'card_token',
        'clabe',
        'ethereum_address',
        'hk_number',
        'iban',
        'id_number',
        'nz_number',
        'other',
        'polygon_address',
        'sg_number',
        'solana_address',
      ],
      {
        description:
          'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
        default: undefined,
      },
    ),
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    updated_at: t.Date(),
  },
  { minProperties: 8, maxProperties: 9, additionalProperties: false },
)

export const AccountDetailCreateRequestSchema = t.Object({
  account_number: t.String({ description: 'The account number for the bank account.' }),
  account_number_type: t.Optional(
    t.UnionEnum(
      [
        'arbitrum_address',
        'au_number',
        'avalanche_address',
        'base_address',
        'card_token',
        'clabe',
        'ethereum_address',
        'hk_number',
        'iban',
        'id_number',
        'nz_number',
        'other',
        'polygon_address',
        'sg_number',
        'solana_address',
      ],
      {
        description:
          'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
        default: undefined,
      },
    ),
  ),
})

export const AccountingSchema = t.Object(
  {
    account_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    class_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { deprecated: true },
)

export const AccountsTypeSchema = t.UnionEnum(['external_accounts', 'internal_accounts'], {
  default: undefined,
})

export const AddressSchema = t.Union([
  t.Object(
    {
      country: t.Union([
        t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
        t.Null(),
      ]),
      created_at: t.Date(),
      id: t.String({ format: 'uuid' }),
      line1: t.Union([t.String(), t.Null()]),
      line2: t.Union([t.String(), t.Null()]),
      live_mode: t.Boolean({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
      locality: t.Union([
        t.String({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        t.Null(),
      ]),
      object: t.String(),
      postal_code: t.Union([
        t.String({ description: 'The postal code of the address.' }),
        t.Null(),
      ]),
      region: t.Union([
        t.String({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
        t.Null(),
      ]),
      updated_at: t.Date(),
    },
    { minProperties: 11, additionalProperties: false },
  ),
  t.Null(),
])

export const AddressRequestSchema = t.Object({
  country: t.Optional(
    t.Union([t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }), t.Null()]),
  ),
  line1: t.Optional(t.Union([t.String(), t.Null()])),
  line2: t.Optional(t.Union([t.String(), t.Null()])),
  locality: t.Optional(
    t.Union([
      t.String({
        description:
          'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      }),
      t.Null(),
    ]),
  ),
  postal_code: t.Optional(
    t.Union([t.String({ description: 'The postal code of the address.' }), t.Null()]),
  ),
  region: t.Optional(
    t.Union([
      t.String({
        description:
          'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      }),
      t.Null(),
    ]),
  ),
})

export const AlertConditionSchema = t.Object(
  {
    field: t.String({
      description:
        'One of `available_balance_amount`, `pending_balance_amount`, `posted_balance_amount`, `ledger_account_lock_version`.',
    }),
    operator: t.String({
      description:
        'A logical operator to compare the `field` against the `value`. One of `less_than`, `less_than_or_equals`, `equals`, `greater_than_or_equals`, `greater_than`.',
    }),
    value: t.Integer({
      maximum: 9007199254740991,
      description:
        "The monitor's `current_ledger_account_balance_state.triggered` will be `true` when comparing the `field` to this integer value using the `operator` is logically true.",
    }),
  },
  { minProperties: 3, additionalProperties: false },
)

export const AlertConditionCreateRequestSchema = t.Object({
  field: t.String({
    description:
      'One of `available_balance_amount`, `pending_balance_amount`, `posted_balance_amount`, `ledger_account_lock_version`.',
  }),
  operator: t.String({
    description:
      'A logical operator to compare the `field` against the `value`. One of `less_than`, `less_than_or_equals`, `equals`, `greater_than_or_equals`, `greater_than`.',
  }),
  value: t.Integer({
    maximum: 9007199254740991,
    description:
      "The monitor's `current_ledger_account_balance_state.triggered` will be `true` when comparing the `field` to this integer value using the `operator` is logically true.",
  }),
})

export const AsyncResponseSchema = t.Object(
  { id: t.String({ format: 'uuid' }), object: t.String() },
  { minProperties: 2, additionalProperties: false },
)

export const CurrencySchema = t.UnionEnum(
  [
    'AED',
    'AFN',
    'ALL',
    'AMD',
    'ANG',
    'AOA',
    'ARS',
    'AUD',
    'AWG',
    'AZN',
    'BAM',
    'BBD',
    'BCH',
    'BDT',
    'BGN',
    'BHD',
    'BIF',
    'BMD',
    'BND',
    'BOB',
    'BRL',
    'BSD',
    'BTC',
    'BTN',
    'BWP',
    'BYN',
    'BYR',
    'BZD',
    'CAD',
    'CDF',
    'CHF',
    'CLF',
    'CLP',
    'CNH',
    'CNY',
    'COP',
    'CRC',
    'CUC',
    'CUP',
    'CVE',
    'CZK',
    'DJF',
    'DKK',
    'DOP',
    'DZD',
    'EEK',
    'EGP',
    'ERN',
    'ETB',
    'ETH',
    'EUR',
    'EURC',
    'FJD',
    'FKP',
    'GBP',
    'GBX',
    'GEL',
    'GGP',
    'GHS',
    'GIP',
    'GMD',
    'GNF',
    'GTQ',
    'GYD',
    'HKD',
    'HNL',
    'HRK',
    'HTG',
    'HUF',
    'IDR',
    'ILS',
    'IMP',
    'INR',
    'IQD',
    'IRR',
    'ISK',
    'JEP',
    'JMD',
    'JOD',
    'JPY',
    'KES',
    'KGS',
    'KHR',
    'KMF',
    'KPW',
    'KRW',
    'KWD',
    'KYD',
    'KZT',
    'LAK',
    'LBP',
    'LKR',
    'LRD',
    'LSL',
    'LTL',
    'LVL',
    'LYD',
    'MAD',
    'MDL',
    'MGA',
    'MKD',
    'MMK',
    'MNT',
    'MOP',
    'MRO',
    'MRU',
    'MTL',
    'MUR',
    'MVR',
    'MWK',
    'MXN',
    'MYR',
    'MZN',
    'NAD',
    'NGN',
    'NIO',
    'NOK',
    'NPR',
    'NZD',
    'OMR',
    'OP',
    'OUSD',
    'PAB',
    'PEN',
    'PGK',
    'PHP',
    'PKR',
    'PLN',
    'PYG',
    'PYUSD',
    'QAR',
    'RON',
    'RSD',
    'RUB',
    'RWF',
    'SAR',
    'SBD',
    'SCR',
    'SDG',
    'SEK',
    'SGD',
    'SHP',
    'SKK',
    'SLE',
    'SLL',
    'SOS',
    'SRD',
    'SSP',
    'STD',
    'STN',
    'SVC',
    'SYP',
    'SZL',
    'THB',
    'TJS',
    'TMM',
    'TMT',
    'TND',
    'TOP',
    'TRY',
    'TTD',
    'TWD',
    'TZS',
    'UAH',
    'UGX',
    'USD',
    'USDC',
    'USDG',
    'USDT',
    'UYU',
    'UZS',
    'VEF',
    'VES',
    'VND',
    'VUV',
    'WST',
    'XAF',
    'XAG',
    'XAU',
    'XBA',
    'XBB',
    'XBC',
    'XBD',
    'XCD',
    'XCG',
    'XDR',
    'XFU',
    'XOF',
    'XPD',
    'XPF',
    'XPT',
    'XTS',
    'YER',
    'ZAR',
    'ZMK',
    'ZMW',
    'ZWD',
    'ZWG',
    'ZWL',
    'ZWN',
    'ZWR',
  ],
  { description: 'Three-letter ISO currency code.', default: undefined },
)

export const BalanceSchema = t.Object(
  {
    amount: t.Integer({ maximum: 9007199254740991, description: 'The balance amount.' }),
    amount_string: t.String({
      description:
        'The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
    as_of_date: t.Union([
      t.Date({ description: 'The date on which the balance became true for the account.' }),
      t.Null(),
    ]),
    as_of_time: t.Union([
      t.String({
        format: 'time',
        description: 'The time on which the balance became true for the account.',
      }),
      t.Null(),
    ]),
    balance_type: t.UnionEnum(
      [
        'closing_available',
        'closing_ledger',
        'closing_pending_inflows',
        'closing_pending_outflows',
        'current_available',
        'current_ledger',
        'current_pending_inflows',
        'current_pending_outflows',
        'opening_available',
        'opening_available_next_business_day',
        'opening_ledger',
        'other',
        'previously_closed_book',
      ],
      {
        description:
          "The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`.",
        default: undefined,
      },
    ),
    created_at: t.Date(),
    currency: CurrencySchema,
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    updated_at: t.Date(),
    value_date: t.Union([
      t.Date({ description: 'The date on which the balance becomes available.' }),
      t.Null(),
    ]),
    vendor_code: t.String({
      description: 'The code used by the bank when reporting this specific balance.',
    }),
    vendor_code_type: t.Union([
      t.String({
        description:
          'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`.',
      }),
      t.Null(),
    ]),
  },
  { minProperties: 14, additionalProperties: false },
)

export const BalanceCreateRequestSchema = t.Object(
  {
    amount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The balance amount.' }),
    ),
    amount_string: t.Optional(
      t.String({
        description:
          'The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    ),
    balance_type: t.UnionEnum(
      [
        'closing_available',
        'closing_ledger',
        'closing_pending_inflows',
        'closing_pending_outflows',
        'current_available',
        'current_ledger',
        'current_pending_inflows',
        'current_pending_outflows',
        'opening_available',
        'opening_available_next_business_day',
        'opening_ledger',
        'other',
        'previously_closed_book',
      ],
      {
        description:
          "The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`.",
        default: undefined,
      },
    ),
    vendor_code: t.String({
      description: 'The code used by the bank when reporting this specific balance.',
    }),
    vendor_code_type: t.Union([
      t.String({
        description:
          'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`.',
      }),
      t.Null(),
    ]),
  },
  {
    minProperties: 3,
    additionalProperties: false,
    description: 'At least one of "amount" or "amount_string" is required.',
  },
)

export const BalanceReportSchema = t.Object(
  {
    as_of_date: t.Date({ description: 'The date of the balance report in local time.' }),
    as_of_time: t.String({
      format: 'time',
      description: 'The time (24-hour clock) of the balance report in local time.',
    }),
    balance_report_type: t.UnionEnum(['intraday', 'other', 'previous_day', 'real_time'], {
      description:
        'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
      default: undefined,
    }),
    balances: t.Array(BalanceSchema, { description: 'An array of `Balance` objects.' }),
    created_at: t.Date(),
    id: t.String({ format: 'uuid' }),
    internal_account_id: t.String({
      format: 'uuid',
      description: "The ID of one of your organization's Internal Accounts.",
    }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    updated_at: t.Date(),
  },
  { minProperties: 10, additionalProperties: false },
)

export const BalanceReportCreateRequestSchema = t.Object({
  as_of_date: t.Date({ description: 'The date of the balance report in local time.' }),
  as_of_time: t.String({
    description: 'The time (24-hour clock) of the balance report in local time.',
  }),
  balance_report_type: t.UnionEnum(['intraday', 'other', 'previous_day', 'real_time'], {
    description:
      'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
    default: undefined,
  }),
  balances: t.Array(BalanceCreateRequestSchema, { description: 'An array of `Balance` objects.' }),
})

export const BulkErrorSchema = t.Object(
  {
    created_at: t.Date(),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    request_errors: t.Array(
      t.Object({
        code: t.Optional(t.String()),
        message: t.Optional(t.String()),
        parameter: t.Optional(t.String()),
      }),
    ),
    updated_at: t.Date(),
  },
  { minProperties: 6, additionalProperties: false },
)

export const BulkRequestSchema = t.Object(
  {
    action_type: t.UnionEnum(['create', 'update', 'delete'], {
      description: 'One of create, or update.',
      default: undefined,
    }),
    created_at: t.Date(),
    failed_result_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of failed bulk results so far for this request',
    }),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    resource_type: t.UnionEnum(
      [
        'payment_order',
        'ledger_account',
        'ledger_transaction',
        'expected_payment',
        'transaction',
        'transaction_line_item',
      ],
      {
        description: 'One of payment_order, expected_payment, or ledger_transaction.',
        default: undefined,
      },
    ),
    status: t.UnionEnum(['pending', 'processing', 'completed'], {
      description: 'One of pending, processing, or completed.',
      default: undefined,
    }),
    success_result_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of successful bulk results so far for this request',
    }),
    total_resource_count: t.Integer({
      maximum: 9007199254740991,
      description:
        'Total number of items in the `resources` array. Once a bulk request is completed, `success_result_count` + `failed_result_count` will be equal to `total_result_count`.',
    }),
    updated_at: t.Date(),
  },
  { minProperties: 12, additionalProperties: false },
)

export const LedgerEntryCreateRequestSchema = t.Object(
  {
    amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      }),
    ),
    amount_string: t.Optional(
      t.String({
        description:
          'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    ),
    available_balance_amount: t.Optional(
      t.Union([
        t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
          description:
            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        }),
        t.Null(),
      ]),
    ),
    direction: t.UnionEnum(['credit', 'debit'], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      default: undefined,
    }),
    effective_at: t.Optional(
      t.Date({
        description:
          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      }),
    ),
    ledger_account_id: t.String({
      format: 'uuid',
      description: 'The ledger account that this ledger entry is associated with.',
    }),
    lock_version: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
        }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { foo: 'bar', key: 'value', modern: 'treasury' },
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
      }),
    ),
    pending_balance_amount: t.Optional(
      t.Union([
        t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
          description:
            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        }),
        t.Null(),
      ]),
    ),
    posted_balance_amount: t.Optional(
      t.Union([
        t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
          description:
            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        }),
        t.Null(),
      ]),
    ),
    show_resulting_ledger_account_balances: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'If true, response will include the balance of the associated ledger account for the entry.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'At least one of "amount" or "amount_string" is required.' },
)

export const LedgerTransactionCreateRequestSchema = t.Object({
  description: t.Optional(
    t.Union([t.String({ description: 'An optional description for internal use.' }), t.Null()]),
  ),
  effective_at: t.Optional(
    t.Date({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
  ),
  effective_date: t.Optional(
    t.Date({
      description:
        'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
    }),
  ),
  external_id: t.Optional(
    t.String({
      description:
        'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
    }),
  ),
  ledger_entries: t.Array(LedgerEntryCreateRequestSchema, {
    description: 'An array of ledger entry objects.',
  }),
  ledgerable_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
    }),
  ),
  ledgerable_type: t.Optional(
    t.UnionEnum(
      ['expected_payment', 'incoming_payment_detail', 'payment_order', 'return', 'reversal'],
      {
        description:
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
        default: undefined,
      },
    ),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['archived', 'pending', 'posted'], {
      description: 'To post a ledger transaction at creation, use `posted`.',
      default: undefined,
    }),
  ),
})

export const LineItemRequestSchema = t.Object({
  accounting_category_id: t.Optional(
    t.Union([
      t.String({
        description:
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      }),
      t.Null(),
    ]),
  ),
  amount: t.Integer({
    maximum: 9007199254740991,
    description:
      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  }),
  description: t.Optional(
    t.Union([t.String({ description: 'A free-form description of the line item.' }), t.Null()]),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
})

export const ExternalAccountTypeSchema = t.UnionEnum(
  [
    'cash',
    'checking',
    'general_ledger',
    'hosted_wallet',
    'loan',
    'non_resident',
    'other',
    'overdraft',
    'savings',
    'self_hosted_wallet',
  ],
  { description: 'Can be `checking`, `savings` or `other`.', default: undefined },
)

export const ContactDetailCreateRequestSchema = t.Object({
  contact_identifier: t.Optional(t.String()),
  contact_identifier_type: t.Optional(
    t.UnionEnum(['email', 'phone_number', 'website'], { default: undefined }),
  ),
})

export const LedgerAccountCreateRequestSchema = t.Object({
  currency: t.String({ description: 'The currency of the ledger account.' }),
  currency_exponent: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The currency exponent of the ledger account.',
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'The description of the ledger account.' }), t.Null()]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  ledger_account_category_ids: t.Optional(
    t.Array(t.String({ format: 'uuid' }), {
      description:
        'The array of ledger account category ids that this ledger account should be a child of.',
    }),
  ),
  ledger_id: t.String({
    format: 'uuid',
    description: 'The id of the ledger that this account belongs to.',
  }),
  ledgerable_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
    }),
  ),
  ledgerable_type: t.Optional(
    t.UnionEnum(['external_account', 'internal_account', 'virtual_account'], {
      description:
        'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
      default: undefined,
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: t.String({ description: 'The name of the ledger account.' }),
  normal_balance: t.UnionEnum(['credit', 'debit'], {
    description: 'The normal balance of the ledger account.',
    default: undefined,
  }),
})

export const PaymentOrderSubtypeSchema = t.Union([
  t.UnionEnum(
    [
      '0C',
      '0N',
      '0S',
      'CCD',
      'CIE',
      'CTX',
      'IAT',
      'PPD',
      'TEL',
      'WEB',
      'arbitrum',
      'au_becs',
      'avalanche',
      'bacs',
      'base',
      'chats',
      'digital',
      'dk_nets',
      'eft',
      'ethereum',
      'masav',
      'mx_ccen',
      'neft',
      'nics',
      'nz_becs',
      'pl_elixir',
      'polygon',
      'print',
      'remote_deposit',
      'se_bankgirot',
      'sepa',
      'sg_giro',
      'sic',
      'solana',
      'zengin',
    ],
    {
      description:
        'An additional layer of classification for the type of payment order you are doing. This field is only used for `ach` payment orders currently. For `ach`  payment orders, the `subtype`  represents the SEC code. We currently support `CCD`, `PPD`, `IAT`, `CTX`, `WEB`, `CIE`, and `TEL`.',
      default: undefined,
    },
  ),
  t.Null(),
])

export const PaymentOrderTypeSchema = t.UnionEnum(
  [
    'ach',
    'au_becs',
    'bacs',
    'book',
    'card',
    'chats',
    'check',
    'cross_border',
    'dk_nets',
    'eft',
    'gb_fps',
    'masav',
    'mx_ccen',
    'neft',
    'nics',
    'nz_becs',
    'pl_elixir',
    'rtp',
    'se_bankgirot',
    'sepa',
    'sg_giro',
    'sic',
    'stablecoin',
    'wire',
    'zengin',
  ],
  {
    description:
      'One of `ach`, `se_bankgirot`, `eft`, `wire`, `check`, `book`, `rtp`, `sepa`, `bacs`, `au_becs`, `neft`, `nics`, `nz_national_clearing_code`, `sic`, `zengin`.',
    default: undefined,
  },
)

export const PaymentOrderAsyncCreateRequestSchema = t.Object({
  accounting: t.Optional(AccountingSchema),
  accounting_category_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  accounting_ledger_class_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  amount: t.Integer({
    maximum: 9007199254740991,
    description:
      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
  }),
  charge_bearer: t.Optional(
    t.Union([
      t.UnionEnum(['shared', 'sender', 'receiver'], {
        description:
          'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  currency: t.Optional(CurrencySchema),
  description: t.Optional(
    t.Union([t.String({ description: 'An optional description for internal use.' }), t.Null()]),
  ),
  direction: t.UnionEnum(['credit', 'debit'], {
    description:
      "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    default: undefined,
  }),
  effective_date: t.Optional(
    t.Date({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
  ),
  end_to_end_id: t.Optional(
    t.Union([
      t.String({
        description:
          'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
      }),
      t.Null(),
    ]),
  ),
  expires_at: t.Optional(
    t.Union([
      t.Date({
        description:
          'RFP payments require an expires_at. This value must be past the effective_date.',
      }),
      t.Null(),
    ]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  fallback_type: t.Optional(
    t.Literal('ach', {
      description:
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
    }),
  ),
  foreign_exchange_contract: t.Optional(
    t.Union([
      t.String({
        description:
          'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
      }),
      t.Null(),
    ]),
  ),
  foreign_exchange_indicator: t.Optional(
    t.Union([
      t.UnionEnum(['fixed_to_variable', 'variable_to_fixed'], {
        description:
          'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  ledger_transaction: t.Optional(LedgerTransactionCreateRequestSchema),
  ledger_transaction_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
    }),
  ),
  line_items: t.Optional(
    t.Array(LineItemRequestSchema, {
      description: 'An array of line items that must sum up to the amount of the payment order.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  nsf_protected: t.Optional(
    t.Boolean({
      description:
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
    }),
  ),
  originating_account_id: t.String({
    format: 'uuid',
    description: "The ID of one of your organization's internal accounts.",
  }),
  originating_party_address: t.Optional(
    t.Union([
      t.Object(
        {
          country: t.Optional(
            t.Union([
              t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
              t.Null(),
            ]),
          ),
          line1: t.Optional(t.Union([t.String(), t.Null()])),
          line2: t.Optional(t.Union([t.String(), t.Null()])),
          locality: t.Optional(
            t.Union([
              t.String({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              }),
              t.Null(),
            ]),
          ),
          postal_code: t.Optional(
            t.Union([t.String({ description: 'The postal code of the address.' }), t.Null()]),
          ),
          region: t.Optional(
            t.Union([
              t.String({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
        },
      ),
      t.Null(),
    ]),
  ),
  originating_party_name: t.Optional(
    t.Union([
      t.String({
        description:
          "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
      }),
      t.Null(),
    ]),
  ),
  originating_secondary_party_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 35,
        description:
          "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
      }),
      t.Null(),
    ]),
  ),
  priority: t.Optional(
    t.UnionEnum(['high', 'normal'], {
      description:
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      default: undefined,
    }),
  ),
  process_after: t.Optional(
    t.Union([
      t.Date({
        description:
          'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
      }),
      t.Null(),
    ]),
  ),
  purpose: t.Optional(
    t.Union([
      t.String({
        description:
          'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
      }),
      t.Null(),
    ]),
  ),
  receiving_account: t.Optional(
    t.Object(
      {
        account_details: t.Optional(
          t.Array(
            t.Object({
              account_number: t.String(),
              account_number_type: t.Optional(
                t.UnionEnum(
                  [
                    'arbitrum_address',
                    'au_number',
                    'avalanche_address',
                    'base_address',
                    'card_token',
                    'clabe',
                    'ethereum_address',
                    'hk_number',
                    'iban',
                    'id_number',
                    'nz_number',
                    'other',
                    'polygon_address',
                    'sg_number',
                    'solana_address',
                  ],
                  { default: undefined },
                ),
              ),
            }),
          ),
        ),
        account_type: t.Optional(ExternalAccountTypeSchema),
        contact_details: t.Optional(t.Array(ContactDetailCreateRequestSchema)),
        external_id: t.Optional(
          t.Union([
            t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
            t.Null(),
          ]),
        ),
        ledger_account: t.Optional(LedgerAccountCreateRequestSchema),
        metadata: t.Optional(
          t.Record(t.String(), t.String(), {
            example: { foo: 'bar', key: 'value', modern: 'treasury' },
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
          }),
        ),
        name: t.Optional(
          t.Union([
            t.String({
              description:
                "A nickname for the external account. This is only for internal usage and won't affect any payments",
            }),
            t.Null(),
          ]),
        ),
        party_address: t.Optional(AddressRequestSchema),
        party_identifier: t.Optional(t.String()),
        party_name: t.Optional(
          t.String({
            description:
              "If this value isn't provided, it will be inherited from the counterparty's name.",
          }),
        ),
        party_type: t.Optional(
          t.Union([
            t.UnionEnum(['business', 'individual'], {
              description: 'Either `individual` or `business`.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        plaid_processor_token: t.Optional(
          t.String({
            description:
              "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
          }),
        ),
        routing_details: t.Optional(
          t.Array(
            t.Object({
              payment_type: t.Optional(
                t.UnionEnum(
                  [
                    'ach',
                    'au_becs',
                    'bacs',
                    'book',
                    'card',
                    'chats',
                    'check',
                    'cross_border',
                    'dk_nets',
                    'eft',
                    'gb_fps',
                    'masav',
                    'mx_ccen',
                    'neft',
                    'nics',
                    'nz_becs',
                    'pl_elixir',
                    'rtp',
                    'se_bankgirot',
                    'sepa',
                    'sg_giro',
                    'sic',
                    'stablecoin',
                    'wire',
                    'zengin',
                  ],
                  { default: undefined },
                ),
              ),
              routing_number: t.String(),
              routing_number_type: t.UnionEnum(
                [
                  'aba',
                  'au_bsb',
                  'br_codigo',
                  'ca_cpa',
                  'chips',
                  'cnaps',
                  'dk_interbank_clearing_code',
                  'gb_sort_code',
                  'hk_interbank_clearing_code',
                  'il_bank_code',
                  'in_ifsc',
                  'jp_zengin_code',
                  'my_branch_code',
                  'mx_bank_identifier',
                  'nz_national_clearing_code',
                  'pl_national_clearing_code',
                  'se_bankgiro_clearing_code',
                  'sg_interbank_clearing_code',
                  'swift',
                  'vasp',
                  'za_national_clearing_code',
                ],
                { default: undefined },
              ),
            }),
          ),
        ),
      },
      {
        description:
          'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      },
    ),
  ),
  receiving_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    }),
  ),
  reconciliation_status: t.Optional(
    t.UnionEnum(['unreconciled', 'tentatively_reconciled', 'reconciled'], {
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
      default: undefined,
    }),
  ),
  remittance_information: t.Optional(
    t.Union([
      t.String({
        description:
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      }),
      t.Null(),
    ]),
  ),
  send_remittance_advice: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
      }),
      t.Null(),
    ]),
  ),
  statement_descriptor: t.Optional(
    t.Union([
      t.String({
        description:
          "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
      }),
      t.Null(),
    ]),
  ),
  subtype: t.Optional(PaymentOrderSubtypeSchema),
  transaction_monitoring_enabled: t.Optional(
    t.Boolean({
      description:
        'A flag that determines whether a payment order should go through transaction monitoring.',
      deprecated: true,
    }),
  ),
  type: PaymentOrderTypeSchema,
  ultimate_originating_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
    }),
  ),
  ultimate_originating_party_address: t.Optional(
    t.Union([
      t.Object(
        {
          country: t.Optional(
            t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          ),
          line1: t.Optional(t.String()),
          line2: t.Optional(t.String()),
          locality: t.Optional(
            t.String({
              description:
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            }),
          ),
          postal_code: t.Optional(t.String({ description: 'The postal code of the address.' })),
          region: t.Optional(
            t.String({
              description:
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            }),
          ),
        },
        { description: 'Address of the ultimate originator of the payment order.' },
      ),
      t.Null(),
    ]),
  ),
  ultimate_originating_party_identifier: t.Optional(
    t.Union([
      t.String({ description: 'Identifier of the ultimate originator of the payment order.' }),
      t.Null(),
    ]),
  ),
  ultimate_originating_party_name: t.Optional(
    t.Union([
      t.String({ description: 'Name of the ultimate originator of the payment order.' }),
      t.Null(),
    ]),
  ),
  ultimate_receiving_party_identifier: t.Optional(
    t.Union([t.String({ description: 'Identifier of the ultimate funds recipient.' }), t.Null()]),
  ),
  ultimate_receiving_party_name: t.Optional(
    t.Union([t.String({ description: 'Name of the ultimate funds recipient.' }), t.Null()]),
  ),
  vendor_attributes: t.Optional(
    t.Object(
      {},
      {
        description:
          'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
      },
    ),
  ),
})

export const ReconciliationRuleVariableSchema = t.Object(
  {
    amount_lower_bound: t.Integer({
      maximum: 9007199254740991,
      description:
        "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    amount_upper_bound: t.Integer({
      maximum: 9007199254740991,
      description:
        "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    counterparty_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The ID of the counterparty you expect for this payment',
        }),
        t.Null(),
      ]),
    ),
    currency: t.Optional(CurrencySchema),
    custom_identifiers: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description: 'A hash of custom identifiers for this payment',
        }),
        t.Null(),
      ]),
    ),
    date_lower_bound: t.Optional(
      t.Union([
        t.Date({ description: 'The earliest date the payment may come in. Format is yyyy-mm-dd' }),
        t.Null(),
      ]),
    ),
    date_upper_bound: t.Optional(
      t.Union([
        t.Date({ description: 'The latest date the payment may come in. Format is yyyy-mm-dd' }),
        t.Null(),
      ]),
    ),
    direction: t.UnionEnum(['credit', 'debit'], {
      description:
        'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
      default: undefined,
    }),
    internal_account_id: t.String({
      format: 'uuid',
      description: 'The ID of the Internal Account for the expected payment',
    }),
    type: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'ach',
            'au_becs',
            'bacs',
            'book',
            'card',
            'chats',
            'check',
            'cross_border',
            'dk_nets',
            'eft',
            'gb_fps',
            'masav',
            'mx_ccen',
            'neft',
            'nics',
            'nz_becs',
            'pl_elixir',
            'rtp',
            'se_bankgirot',
            'sepa',
            'sg_giro',
            'sic',
            'stablecoin',
            'wire',
            'zengin',
          ],
          {
            description: 'One of ach, au_becs, bacs, book, check, eft, rtp, sepa, wire',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { minProperties: 10, additionalProperties: false },
)

export const ExpectedPaymentTypeSchema = t.Union([
  t.UnionEnum(
    [
      'ach',
      'au_becs',
      'bacs',
      'book',
      'card',
      'chats',
      'check',
      'cross_border',
      'dk_nets',
      'eft',
      'gb_fps',
      'masav',
      'mx_ccen',
      'neft',
      'nics',
      'nz_becs',
      'pl_elixir',
      'rtp',
      'se_bankgirot',
      'sepa',
      'sg_giro',
      'sic',
      'stablecoin',
      'wire',
      'zengin',
    ],
    {
      description: 'One of: ach, au_becs, bacs, book, check, eft, rtp, sepa, wire.',
      default: undefined,
    },
  ),
  t.Null(),
])

export const ExpectedPaymentCreateRequestSchema = t.Object({
  amount_lower_bound: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      t.Null(),
    ]),
  ),
  amount_reconciled: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      t.Null(),
    ]),
  ),
  amount_reconciled_direction: t.Optional(
    t.Union([
      t.UnionEnum(['credit', 'debit'], {
        description:
          'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  amount_unreconciled: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      t.Null(),
    ]),
  ),
  amount_unreconciled_direction: t.Optional(
    t.Union([
      t.UnionEnum(['credit', 'debit'], {
        description:
          'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  amount_upper_bound: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      t.Null(),
    ]),
  ),
  counterparty_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the counterparty you expect for this payment.',
      }),
      t.Null(),
    ]),
  ),
  currency: t.Optional(t.Union([CurrencySchema, t.Null()])),
  date_lower_bound: t.Optional(
    t.Union([
      t.Date({ description: 'The earliest date the payment may come in. Format: yyyy-mm-dd' }),
      t.Null(),
    ]),
  ),
  date_upper_bound: t.Optional(
    t.Union([
      t.Date({ description: 'The latest date the payment may come in. Format: yyyy-mm-dd' }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'An optional description for internal use.' }), t.Null()]),
  ),
  direction: t.Optional(
    t.Union([
      t.UnionEnum(['credit', 'debit'], {
        description:
          'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  internal_account_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the Internal Account for the expected payment.',
      }),
      t.Null(),
    ]),
  ),
  ledger_transaction: t.Optional(LedgerTransactionCreateRequestSchema),
  ledger_transaction_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon expected payment creation. Once the expected payment is created, the status of the ledger transaction tracks the expected payment automatically.',
    }),
  ),
  line_items: t.Optional(t.Array(LineItemRequestSchema)),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  reconciliation_filters: t.Optional(
    t.Union([
      t.Object({}, { description: 'The reconciliation filters you have for this payment.' }),
      t.Null(),
    ]),
  ),
  reconciliation_groups: t.Optional(
    t.Union([
      t.Object({}, { description: 'The reconciliation groups you have for this payment.' }),
      t.Null(),
    ]),
  ),
  reconciliation_rule_variables: t.Optional(
    t.Array(ReconciliationRuleVariableSchema, {
      description: 'An array of reconciliation rule variables for this payment.',
    }),
  ),
  remittance_information: t.Optional(
    t.Union([
      t.String({
        description:
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      }),
      t.Null(),
    ]),
  ),
  statement_descriptor: t.Optional(
    t.Union([
      t.String({
        description:
          'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
      }),
      t.Null(),
    ]),
  ),
  type: t.Optional(ExpectedPaymentTypeSchema),
})

export const TransactionCreateRequestSchema = t.Object(
  {
    amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    ),
    amount_string: t.Optional(
      t.String({
        description:
          'The transaction amount as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    ),
    as_of_date: t.Union([
      t.Date({ description: 'The date on which the transaction occurred.' }),
      t.Null(),
    ]),
    direction: t.String({ description: 'Either `credit` or `debit`.' }),
    internal_account_id: t.String({
      format: 'uuid',
      description: 'The ID of the relevant Internal Account.',
    }),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { foo: 'bar', key: 'value', modern: 'treasury' },
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
      }),
    ),
    posted: t.Optional(
      t.Boolean({
        description: 'This field will be `true` if the transaction has posted to the account.',
      }),
    ),
    type: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'ach',
            'au_becs',
            'bacs',
            'book',
            'card',
            'chats',
            'check',
            'cross_border',
            'dk_nets',
            'eft',
            'gb_fps',
            'masav',
            'mx_ccen',
            'neft',
            'nics',
            'nz_becs',
            'pl_elixir',
            'rtp',
            'se_bankgirot',
            'sepa',
            'sg_giro',
            'sic',
            'stablecoin',
            'wire',
            'zengin',
            'other',
          ],
          {
            description:
              'The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    vendor_code: t.Union([
      t.String({
        description:
          "When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code.",
      }),
      t.Null(),
    ]),
    vendor_code_type: t.Union([
      t.String({
        description:
          'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others.',
      }),
      t.Null(),
    ]),
    vendor_customer_id: t.Optional(
      t.Union([
        t.String({
          description: 'An identifier given to this transaction by the bank, often `null`.',
        }),
        t.Null(),
      ]),
    ),
    vendor_description: t.Optional(
      t.Union([
        t.String({
          description:
            'The transaction detail text that often appears in on your bank statement and in your banking portal.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'At least one of "amount" or "amount_string" is required.' },
)

export const PaymentOrderUpdateRequestSchema = t.Object({
  accounting: t.Optional(AccountingSchema),
  accounting_category_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  accounting_ledger_class_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  amount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
    }),
  ),
  charge_bearer: t.Optional(
    t.Union([
      t.UnionEnum(['shared', 'sender', 'receiver'], {
        description:
          'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  counterparty_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Required when receiving_account_id is passed the ID of an external account.',
      }),
      t.Null(),
    ]),
  ),
  currency: t.Optional(CurrencySchema),
  description: t.Optional(
    t.Union([t.String({ description: 'An optional description for internal use.' }), t.Null()]),
  ),
  direction: t.Optional(
    t.UnionEnum(['credit', 'debit'], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      default: undefined,
    }),
  ),
  effective_date: t.Optional(
    t.Date({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
  ),
  end_to_end_id: t.Optional(
    t.Union([
      t.String({
        description:
          'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
      }),
      t.Null(),
    ]),
  ),
  expires_at: t.Optional(
    t.Union([
      t.Date({
        description:
          'RFP payments require an expires_at. This value must be past the effective_date.',
      }),
      t.Null(),
    ]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  fallback_type: t.Optional(
    t.Literal('ach', {
      description:
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
    }),
  ),
  foreign_exchange_contract: t.Optional(
    t.Union([
      t.String({
        description:
          'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
      }),
      t.Null(),
    ]),
  ),
  foreign_exchange_indicator: t.Optional(
    t.Union([
      t.UnionEnum(['fixed_to_variable', 'variable_to_fixed'], {
        description:
          'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_items: t.Optional(
    t.Array(LineItemRequestSchema, {
      description: 'An array of line items that must sum up to the amount of the payment order.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  nsf_protected: t.Optional(
    t.Boolean({
      description:
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
    }),
  ),
  originating_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description: "The ID of one of your organization's internal accounts.",
    }),
  ),
  originating_party_address: t.Optional(
    t.Union([
      t.Object(
        {
          country: t.Optional(
            t.Union([
              t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
              t.Null(),
            ]),
          ),
          line1: t.Optional(t.Union([t.String(), t.Null()])),
          line2: t.Optional(t.Union([t.String(), t.Null()])),
          locality: t.Optional(
            t.Union([
              t.String({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              }),
              t.Null(),
            ]),
          ),
          postal_code: t.Optional(
            t.Union([t.String({ description: 'The postal code of the address.' }), t.Null()]),
          ),
          region: t.Optional(
            t.Union([
              t.String({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
        },
      ),
      t.Null(),
    ]),
  ),
  originating_party_name: t.Optional(
    t.Union([
      t.String({
        description:
          "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
      }),
      t.Null(),
    ]),
  ),
  originating_secondary_party_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 35,
        description:
          "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
      }),
      t.Null(),
    ]),
  ),
  priority: t.Optional(
    t.UnionEnum(['high', 'normal'], {
      description:
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      default: undefined,
    }),
  ),
  process_after: t.Optional(
    t.Union([
      t.Date({
        description:
          'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
      }),
      t.Null(),
    ]),
  ),
  purpose: t.Optional(
    t.Union([
      t.String({
        description:
          'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
      }),
      t.Null(),
    ]),
  ),
  receiving_account: t.Optional(
    t.Object(
      {
        account_details: t.Optional(
          t.Array(
            t.Object({
              account_number: t.String(),
              account_number_type: t.Optional(
                t.UnionEnum(
                  [
                    'arbitrum_address',
                    'au_number',
                    'avalanche_address',
                    'base_address',
                    'card_token',
                    'clabe',
                    'ethereum_address',
                    'hk_number',
                    'iban',
                    'id_number',
                    'nz_number',
                    'other',
                    'polygon_address',
                    'sg_number',
                    'solana_address',
                  ],
                  { default: undefined },
                ),
              ),
            }),
          ),
        ),
        account_type: t.Optional(ExternalAccountTypeSchema),
        contact_details: t.Optional(t.Array(ContactDetailCreateRequestSchema)),
        external_id: t.Optional(
          t.Union([
            t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
            t.Null(),
          ]),
        ),
        ledger_account: t.Optional(LedgerAccountCreateRequestSchema),
        metadata: t.Optional(
          t.Record(t.String(), t.String(), {
            example: { foo: 'bar', key: 'value', modern: 'treasury' },
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
          }),
        ),
        name: t.Optional(
          t.Union([
            t.String({
              description:
                "A nickname for the external account. This is only for internal usage and won't affect any payments",
            }),
            t.Null(),
          ]),
        ),
        party_address: t.Optional(AddressRequestSchema),
        party_identifier: t.Optional(t.String()),
        party_name: t.Optional(
          t.String({
            description:
              "If this value isn't provided, it will be inherited from the counterparty's name.",
          }),
        ),
        party_type: t.Optional(
          t.Union([
            t.UnionEnum(['business', 'individual'], {
              description: 'Either `individual` or `business`.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        plaid_processor_token: t.Optional(
          t.String({
            description:
              "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
          }),
        ),
        routing_details: t.Optional(
          t.Array(
            t.Object({
              payment_type: t.Optional(
                t.UnionEnum(
                  [
                    'ach',
                    'au_becs',
                    'bacs',
                    'book',
                    'card',
                    'chats',
                    'check',
                    'cross_border',
                    'dk_nets',
                    'eft',
                    'gb_fps',
                    'masav',
                    'mx_ccen',
                    'neft',
                    'nics',
                    'nz_becs',
                    'pl_elixir',
                    'rtp',
                    'se_bankgirot',
                    'sepa',
                    'sg_giro',
                    'sic',
                    'stablecoin',
                    'wire',
                    'zengin',
                  ],
                  { default: undefined },
                ),
              ),
              routing_number: t.String(),
              routing_number_type: t.UnionEnum(
                [
                  'aba',
                  'au_bsb',
                  'br_codigo',
                  'ca_cpa',
                  'chips',
                  'cnaps',
                  'dk_interbank_clearing_code',
                  'gb_sort_code',
                  'hk_interbank_clearing_code',
                  'il_bank_code',
                  'in_ifsc',
                  'jp_zengin_code',
                  'my_branch_code',
                  'mx_bank_identifier',
                  'nz_national_clearing_code',
                  'pl_national_clearing_code',
                  'se_bankgiro_clearing_code',
                  'sg_interbank_clearing_code',
                  'swift',
                  'vasp',
                  'za_national_clearing_code',
                ],
                { default: undefined },
              ),
            }),
          ),
        ),
      },
      {
        description:
          'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      },
    ),
  ),
  receiving_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    }),
  ),
  reconciliation_status: t.Optional(
    t.UnionEnum(['unreconciled', 'tentatively_reconciled', 'reconciled'], {
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
      default: undefined,
    }),
  ),
  remittance_information: t.Optional(
    t.Union([
      t.String({
        description:
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      }),
      t.Null(),
    ]),
  ),
  send_remittance_advice: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
      }),
      t.Null(),
    ]),
  ),
  statement_descriptor: t.Optional(
    t.Union([
      t.String({
        description:
          "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(
    t.UnionEnum(
      [
        'approved',
        'cancelled',
        'completed',
        'denied',
        'failed',
        'held',
        'needs_approval',
        'pending',
        'processing',
        'returned',
        'reversed',
        'sent',
        'stopped',
      ],
      {
        description:
          'To cancel a payment order, use `cancelled`. To redraft a returned payment order, use `approved`. To undo approval on a denied or approved payment order, use `needs_approval`.',
        default: undefined,
      },
    ),
  ),
  subtype: t.Optional(PaymentOrderSubtypeSchema),
  type: t.Optional(PaymentOrderTypeSchema),
  ultimate_originating_party_identifier: t.Optional(
    t.Union([
      t.String({
        description:
          'This represents the identifier by which the person is known to the receiver when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
      }),
      t.Null(),
    ]),
  ),
  ultimate_originating_party_name: t.Optional(
    t.Union([
      t.String({
        description:
          'This represents the name of the person that the payment is on behalf of when using the CIE subtype for ACH payments. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
      }),
      t.Null(),
    ]),
  ),
  ultimate_receiving_party_identifier: t.Optional(
    t.Union([
      t.String({
        description:
          'This represents the name of the merchant that the payment is being sent to when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
      }),
      t.Null(),
    ]),
  ),
  ultimate_receiving_party_name: t.Optional(
    t.Union([
      t.String({
        description:
          'This represents the identifier by which the merchant is known to the person initiating an ACH payment with CIE subtype. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
      }),
      t.Null(),
    ]),
  ),
})

export const ExpectedPaymentUpdateRequestSchema = t.Object({
  amount_lower_bound: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      t.Null(),
    ]),
  ),
  amount_reconciled: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      t.Null(),
    ]),
  ),
  amount_reconciled_direction: t.Optional(
    t.Union([
      t.UnionEnum(['credit', 'debit'], {
        description:
          'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  amount_unreconciled: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      t.Null(),
    ]),
  ),
  amount_unreconciled_direction: t.Optional(
    t.Union([
      t.UnionEnum(['credit', 'debit'], {
        description:
          'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  amount_upper_bound: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      t.Null(),
    ]),
  ),
  counterparty_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the counterparty you expect for this payment.',
      }),
      t.Null(),
    ]),
  ),
  currency: t.Optional(t.Union([CurrencySchema, t.Null()])),
  date_lower_bound: t.Optional(
    t.Union([
      t.Date({ description: 'The earliest date the payment may come in. Format: yyyy-mm-dd' }),
      t.Null(),
    ]),
  ),
  date_upper_bound: t.Optional(
    t.Union([
      t.Date({ description: 'The latest date the payment may come in. Format: yyyy-mm-dd' }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'An optional description for internal use.' }), t.Null()]),
  ),
  direction: t.Optional(
    t.Union([
      t.UnionEnum(['credit', 'debit'], {
        description:
          'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  internal_account_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the Internal Account for the expected payment.',
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  reconciliation_filters: t.Optional(
    t.Union([
      t.Object({}, { description: 'The reconciliation filters you have for this payment.' }),
      t.Null(),
    ]),
  ),
  reconciliation_groups: t.Optional(
    t.Union([
      t.Object({}, { description: 'The reconciliation groups you have for this payment.' }),
      t.Null(),
    ]),
  ),
  reconciliation_rule_variables: t.Optional(
    t.Array(ReconciliationRuleVariableSchema, {
      description: 'An array of reconciliation rule variables for this payment.',
    }),
  ),
  remittance_information: t.Optional(
    t.Union([
      t.String({
        description:
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      }),
      t.Null(),
    ]),
  ),
  statement_descriptor: t.Optional(
    t.Union([
      t.String({
        description:
          'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(
    t.Union([
      t.Literal('reconciled', {
        description:
          "The Expected Payment's status can be updated from partially_reconciled to reconciled.",
      }),
      t.Null(),
    ]),
  ),
  type: t.Optional(ExpectedPaymentTypeSchema),
})

export const TransactionUpdateRequestSchema = t.Object({
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    }),
  ),
})

export const LedgerTransactionUpdateRequestSchema = t.Object({
  description: t.Optional(
    t.Union([t.String({ description: 'An optional description for internal use.' }), t.Null()]),
  ),
  effective_at: t.Optional(
    t.Date({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({
        description:
          'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
      }),
      t.Null(),
    ]),
  ),
  ledger_entries: t.Optional(
    t.Array(LedgerEntryCreateRequestSchema, { description: 'An array of ledger entry objects.' }),
  ),
  ledgerable_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
    }),
  ),
  ledgerable_type: t.Optional(
    t.UnionEnum(
      ['expected_payment', 'incoming_payment_detail', 'payment_order', 'return', 'reversal'],
      {
        description:
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
        default: undefined,
      },
    ),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['archived', 'pending', 'posted'], {
      description: 'To post a ledger transaction at creation, use `posted`.',
      default: undefined,
    }),
  ),
})

export const LedgerAccountUpdateRequestSchema = t.Object({
  description: t.Optional(
    t.Union([t.String({ description: 'The description of the ledger account.' }), t.Null()]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the ledger account.' })),
})

export const BulkRequestCreateRequestSchema = t.Object({
  action_type: t.UnionEnum(['create', 'update', 'delete'], {
    description: 'One of create, or update.',
    default: undefined,
  }),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  resource_type: t.UnionEnum(
    [
      'payment_order',
      'ledger_account',
      'ledger_transaction',
      'expected_payment',
      'transaction',
      'transaction_line_item',
    ],
    {
      description: 'One of payment_order, expected_payment, or ledger_transaction.',
      default: undefined,
    },
  ),
  resources: t.Array(
    t.Union([
      PaymentOrderAsyncCreateRequestSchema,
      ExpectedPaymentCreateRequestSchema,
      LedgerTransactionCreateRequestSchema,
      LedgerAccountCreateRequestSchema,
      TransactionCreateRequestSchema,
      t.Object({ id: t.Optional(t.String({ format: 'uuid' })) }),
      t.Intersect([
        PaymentOrderUpdateRequestSchema,
        t.Object({ id: t.Optional(t.String({ format: 'uuid' })) }),
      ]),
      t.Intersect([
        ExpectedPaymentUpdateRequestSchema,
        t.Object({ id: t.Optional(t.String({ format: 'uuid' })) }),
      ]),
      t.Intersect([
        TransactionUpdateRequestSchema,
        t.Object({ id: t.Optional(t.String({ format: 'uuid' })) }),
      ]),
      t.Intersect([
        LedgerTransactionUpdateRequestSchema,
        t.Object({ id: t.Optional(t.String({ format: 'uuid' })) }),
      ]),
      t.Intersect([
        LedgerAccountUpdateRequestSchema,
        t.Object({ id: t.Optional(t.String({ format: 'uuid' })) }),
      ]),
    ]),
    {
      description:
        'An array of objects where each object contains the input params for a single `action_type` request on a `resource_type` resource',
    },
  ),
})

export const HoldSchema = t.Object(
  {
    created_at: t.Date(),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Optional(
      t.Boolean({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    ),
    metadata: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Additional metadata for the hold' }),
        t.Null(),
      ]),
    ),
    object: t.Literal('hold', { description: 'The type of object' }),
    reason: t.Optional(t.Union([t.String({ description: 'The reason for the hold' }), t.Null()])),
    resolution: t.Optional(
      t.Union([t.String({ description: 'The resolution of the hold' }), t.Null()]),
    ),
    resolved_at: t.Optional(
      t.Union([t.Date({ description: 'When the hold was resolved' }), t.Null()]),
    ),
    status: t.UnionEnum(['active', 'resolved'], {
      description: 'The status of the hold',
      default: undefined,
    }),
    target_id: t.String({ format: 'uuid', description: 'The ID of the target being held' }),
    target_type: t.Literal('payment_order', { description: 'The type of target being held' }),
    updated_at: t.Date(),
  },
  { additionalProperties: false },
)

export const PaymentReferenceSchema = t.Object(
  {
    created_at: t.Date(),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    reference_number: t.String({ description: 'The vendor reference number.' }),
    reference_number_type: t.UnionEnum(
      [
        'ach_original_trace_number',
        'ach_trace_number',
        'bankprov_payment_activity_date',
        'bankprov_payment_id',
        'blockchain_transaction_hash',
        'blockchain_transaction_index',
        'bnk_dev_prenotification_id',
        'bnk_dev_transfer_id',
        'bny_mellon_transaction_reference_number',
        'bofa_end_to_end_id',
        'bofa_neft_clearing_reference_number',
        'bofa_transaction_id',
        'check_number',
        'chips_uid',
        'citibank_reference_number',
        'citibank_worldlink_clearing_system_reference_number',
        'column_fx_quote_id',
        'column_reversal_pair_transfer_id',
        'column_transfer_id',
        'cross_river_card_network',
        'cross_river_card_trace_number',
        'cross_river_core_transaction_id',
        'cross_river_fed_batch_id',
        'cross_river_payment_id',
        'cross_river_retrieval_reference_id',
        'cross_river_service_message',
        'cross_river_transaction_id',
        'currencycloud_conversion_id',
        'currencycloud_payment_id',
        'eft_trace_number',
        'end_to_end_identification',
        'evolve_core_batch',
        'evolve_core_file_key',
        'evolve_core_seq',
        'evolve_transaction_id',
        'fake_vendor_payment_id',
        'fedwire_imad',
        'fedwire_omad',
        'first_republic_internal_id',
        'goldman_sachs_collection_request_id',
        'goldman_sachs_end_to_end_id',
        'goldman_sachs_payment_request_id',
        'goldman_sachs_request_id',
        'goldman_sachs_unique_payment_id',
        'instruction_identification',
        'jpmc_ccn',
        'jpmc_clearing_system_reference',
        'jpmc_customer_reference_id',
        'jpmc_end_to_end_id',
        'jpmc_firm_root_id',
        'jpmc_fx_trn_id',
        'jpmc_p3_id',
        'jpmc_payment_batch_id',
        'jpmc_payment_information_id',
        'jpmc_payment_returned_datetime',
        'jpmc_transaction_reference_number',
        'lob_check_id',
        'other',
        'partial_swift_mir',
        'paxos_crypto_withdrawal_id',
        'paxos_fiat_withdrawal_id',
        'paxos_group_id',
        'paxos_orchestration_id',
        'paxos_transfer_id',
        'pnc_clearing_reference',
        'pnc_instruction_id',
        'pnc_multipayment_id',
        'pnc_payment_trace_id',
        'pnc_request_for_payment_id',
        'pnc_transaction_reference_number',
        'rbc_wire_reference_id',
        'return_identification',
        'rtp_instruction_id',
        'silvergate_payment_id',
        'svb_end_to_end_id',
        'svb_payment_id',
        'swift_mir',
        'swift_uetr',
        'transaction_identification',
        'turnkey_activity_id',
        'turnkey_send_transaction_status_id',
        'uetr',
        'umb_product_partner_account_number',
        'usbank_payment_application_reference_id',
        'usbank_payment_id',
        'usbank_pending_rtp_payment_id',
        'usbank_posted_rtp_payment_id',
        'wells_fargo_end_to_end_id',
        'wells_fargo_payment_id',
        'wells_fargo_trace_number',
        'wells_fargo_uetr',
        'western_alliance_payment_id',
        'western_alliance_transaction_id',
        'western_alliance_wire_confirmation_number',
      ],
      {
        description: 'The type of the reference number. Referring to the vendor payment id.',
        default: undefined,
      },
    ),
    updated_at: t.Date(),
  },
  { minProperties: 7, additionalProperties: false },
)

export const ReturnSchema = t.Recursive((Self) =>
  t.Object(
    {
      additional_information: t.Optional(
        t.Union([
          t.String({
            description:
              'Some returns may include additional information from the bank. In these cases, this string will be present.',
          }),
          t.Null(),
        ]),
      ),
      amount: t.Integer({
        maximum: 9007199254740991,
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      code: t.Union([
        t.UnionEnum(
          [
            '901',
            '902',
            '903',
            '904',
            '905',
            '907',
            '908',
            '909',
            '910',
            '911',
            '912',
            '914',
            'C01',
            'C02',
            'C03',
            'C05',
            'C06',
            'C07',
            'C08',
            'C09',
            'C13',
            'C14',
            'R01',
            'R02',
            'R03',
            'R04',
            'R05',
            'R06',
            'R07',
            'R08',
            'R09',
            'R10',
            'R11',
            'R12',
            'R13',
            'R14',
            'R15',
            'R16',
            'R17',
            'R18',
            'R19',
            'R20',
            'R21',
            'R22',
            'R23',
            'R24',
            'R25',
            'R26',
            'R27',
            'R28',
            'R29',
            'R30',
            'R31',
            'R32',
            'R33',
            'R34',
            'R35',
            'R36',
            'R37',
            'R38',
            'R39',
            'R40',
            'R41',
            'R42',
            'R43',
            'R44',
            'R45',
            'R46',
            'R47',
            'R50',
            'R51',
            'R52',
            'R53',
            'R61',
            'R62',
            'R67',
            'R68',
            'R69',
            'R70',
            'R71',
            'R72',
            'R73',
            'R74',
            'R75',
            'R76',
            'R77',
            'R80',
            'R81',
            'R82',
            'R83',
            'R84',
            'R85',
            'currencycloud',
          ],
          {
            description: 'The return code. For ACH returns, this is the required ACH return code.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
      corrections: t.Union([
        t.Object(
          {
            account_number: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The updated account number that should replace the one originally used on the outgoing payment.',
                }),
                t.Null(),
              ]),
            ),
            company_id: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The updated company ID that should replace the one originally used on the outgoing payment.',
                }),
                t.Null(),
              ]),
            ),
            company_name: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The updated company name that should replace the one originally used on the outgoing payment.',
                }),
                t.Null(),
              ]),
            ),
            individual_identification_number: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The updated individual identification number that should replace the one originally used on the outgoing payment.',
                }),
                t.Null(),
              ]),
            ),
            routing_number: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The updated routing number that should replace the one originally used on the outgoing payment.',
                }),
                t.Null(),
              ]),
            ),
            transaction_code: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The updated account type code that should replace the one originally used on the outgoing payment.',
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment.',
          },
        ),
        t.Null(),
      ]),
      created_at: t.Date(),
      currency: CurrencySchema,
      current_return: t.Union([Self, t.Null()]),
      data: t.Optional(
        t.Union([
          t.Object(
            {},
            { description: 'The raw data from the return file that we get from the bank.' },
          ),
          t.Null(),
        ]),
      ),
      date_of_death: t.Union([
        t.Date({
          description:
            'If the return code is `R14` or `R15` this is the date the deceased counterparty passed away.',
        }),
        t.Null(),
      ]),
      discarded_at: t.Union([t.Date(), t.Null()]),
      failure_reason: t.Union([
        t.String({
          description:
            'If an originating return failed to be processed by the bank, a description of the failure reason will be available.',
        }),
        t.Null(),
      ]),
      id: t.String({ format: 'uuid' }),
      internal_account_id: t.Union([
        t.String({ format: 'uuid', description: 'The ID of the relevant Internal Account.' }),
        t.Null(),
      ]),
      ledger_transaction_id: t.Union([
        t.String({
          format: 'uuid',
          description: 'The ID of the ledger transaction linked to the return.',
        }),
        t.Null(),
      ]),
      live_mode: t.Boolean({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
      object: t.String(),
      reason: t.Union([
        t.String({
          description:
            'Often the bank will provide an explanation for the return, which is a short human readable string.',
        }),
        t.Null(),
      ]),
      reconciliation_status: t.UnionEnum(['unreconciled', 'tentatively_reconciled', 'reconciled'], {
        description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
        default: undefined,
      }),
      reference_numbers: t.Array(PaymentReferenceSchema, {
        description: 'An array of Payment Reference objects.',
      }),
      returnable_id: t.Union([
        t.String({ format: 'uuid', description: 'The ID of the object being returned or `null`.' }),
        t.Null(),
      ]),
      returnable_type: t.Union([
        t.UnionEnum(['incoming_payment_detail', 'payment_order', 'return', 'reversal'], {
          description: 'The type of object being returned or `null`.',
          default: undefined,
        }),
        t.Null(),
      ]),
      role: t.UnionEnum(['originating', 'receiving'], {
        description: 'The role of the return, can be `originating` or `receiving`.',
        default: undefined,
      }),
      status: t.UnionEnum(
        ['cancelled', 'completed', 'failed', 'pending', 'processing', 'returned', 'sent'],
        { description: 'The current status of the return.', default: undefined },
      ),
      transaction_id: t.Union([
        t.String({ format: 'uuid', description: 'The ID of the relevant Transaction or `null`.' }),
        t.Null(),
      ]),
      transaction_line_item_id: t.Union([
        t.String({
          format: 'uuid',
          description: 'The ID of the relevant Transaction Line Item or `null`.',
        }),
        t.Null(),
      ]),
      type: t.UnionEnum(
        [
          'ach',
          'ach_noc',
          'au_becs',
          'bacs',
          'book',
          'check',
          'cross_border',
          'eft',
          'gb_fps',
          'manual',
          'neft',
          'nz_becs',
          'rtp',
          'sepa',
          'stablecoin',
          'wire',
          'zengin',
        ],
        {
          description:
            'The type of return. Can be one of: `ach`, `ach_noc`, `au_becs`, `bacs`, `eft`, `manual`, `paper_item`, `wire`.',
          default: undefined,
        },
      ),
      updated_at: t.Date(),
    },
    { minProperties: 25, additionalProperties: false },
  ),
)

export const ForeignExchangeRateSchema = t.Object(
  {
    base_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount.',
    }),
    base_currency: CurrencySchema,
    exponent: t.Integer({
      maximum: 9007199254740991,
      description:
        'The exponent component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`).',
    }),
    rate_string: t.String({ description: 'A string representation of the rate.' }),
    target_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'Amount in the lowest denomination of the `target_currency`, often called the "buy" amount.',
    }),
    target_currency: CurrencySchema,
    value: t.Integer({
      maximum: 9007199254740991,
      description:
        'The whole number component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`).',
    }),
  },
  { additionalProperties: false },
)

export const ContactDetailSchema = t.Object(
  {
    contact_identifier: t.String(),
    contact_identifier_type: t.UnionEnum(['email', 'phone_number', 'website'], {
      default: undefined,
    }),
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    updated_at: t.Date(),
  },
  { minProperties: 8, additionalProperties: false },
)

export const RoutingDetailSchema = t.Object(
  {
    bank_address: AddressSchema,
    bank_name: t.String({ description: 'The name of the bank.' }),
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    payment_type: t.Union([
      t.UnionEnum(
        [
          'ach',
          'au_becs',
          'bacs',
          'book',
          'card',
          'chats',
          'check',
          'cross_border',
          'dk_nets',
          'eft',
          'gb_fps',
          'masav',
          'mx_ccen',
          'neft',
          'nics',
          'nz_becs',
          'pl_elixir',
          'rtp',
          'se_bankgirot',
          'sepa',
          'sg_giro',
          'sic',
          'stablecoin',
          'wire',
          'zengin',
        ],
        {
          description:
            'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    routing_number: t.String({ description: 'The routing number of the bank.' }),
    routing_number_type: t.UnionEnum(
      [
        'aba',
        'au_bsb',
        'br_codigo',
        'ca_cpa',
        'chips',
        'cnaps',
        'dk_interbank_clearing_code',
        'gb_sort_code',
        'hk_interbank_clearing_code',
        'il_bank_code',
        'in_ifsc',
        'jp_zengin_code',
        'mx_bank_identifier',
        'my_branch_code',
        'nz_national_clearing_code',
        'pl_national_clearing_code',
        'se_bankgiro_clearing_code',
        'sg_interbank_clearing_code',
        'swift',
        'vasp',
        'za_national_clearing_code',
      ],
      {
        description:
          'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
        default: undefined,
      },
    ),
    updated_at: t.Date(),
  },
  { minProperties: 11, additionalProperties: false },
)

export const ConnectionSchema = t.Object(
  {
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    updated_at: t.Date(),
    vendor_customer_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'An identifier given to this connection by the bank.',
      }),
      t.Null(),
    ]),
    vendor_id: t.String({
      format: 'uuid',
      description: 'Unique identifier for the bank or vendor.',
    }),
    vendor_name: t.String({ description: 'A human-friendly name for the bank or vendor.' }),
  },
  { minProperties: 9, additionalProperties: false },
)

export const InternalAccountSchema = t.Object(
  {
    account_capabilities: t.Array(AccountCapabilitySchema, {
      description:
        'An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them.',
    }),
    account_details: t.Array(AccountDetailSchema, {
      description: 'An array of account detail objects.',
    }),
    account_type: t.Union([
      t.UnionEnum(
        [
          'cash',
          'checking',
          'general_ledger',
          'hosted_wallet',
          'loan',
          'non_resident',
          'other',
          'overdraft',
          'savings',
          'self_hosted_wallet',
        ],
        { description: 'Can be checking, savings or other.', default: undefined },
      ),
      t.Null(),
    ]),
    allowed_ach_debit_company_ids: t.Union([
      t.Array(t.String(), {
        description:
          'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
      }),
      t.Null(),
    ]),
    connection: ConnectionSchema,
    contra_ledger_account_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'If the internal account links to a contra ledger account in Modern Treasury, the id of the contra ledger account will be populated here.',
      }),
      t.Null(),
    ]),
    counterparty_id: t.Union([
      t.String({ format: 'uuid', description: 'The Counterparty associated to this account.' }),
      t.Null(),
    ]),
    created_at: t.Date(),
    currency: CurrencySchema,
    debitable: t.Union([
      t.Boolean({
        description:
          'Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection.',
      }),
      t.Null(),
    ]),
    external_id: t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    ledger_account_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'If the internal account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      }),
      t.Null(),
    ]),
    legal_entity_id: t.Union([
      t.String({ format: 'uuid', description: 'The Legal Entity associated to this account.' }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    name: t.Union([t.String({ description: 'A nickname for the account.' }), t.Null()]),
    object: t.String(),
    parent_account_id: t.Union([
      t.String({ format: 'uuid', description: 'The parent InternalAccount of this account.' }),
      t.Null(),
    ]),
    party_address: AddressSchema,
    party_name: t.String({ description: 'The legal name of the entity which owns the account.' }),
    party_type: t.Union([
      t.UnionEnum(['business', 'individual'], {
        description:
          'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
        default: undefined,
      }),
      t.Null(),
    ]),
    routing_details: t.Array(RoutingDetailSchema, {
      description: 'An array of routing detail objects.',
    }),
    status: t.Union([
      t.UnionEnum(['active', 'closed', 'pending_activation', 'pending_closure', 'suspended'], {
        description: 'The internal account status.',
        default: undefined,
      }),
      t.Null(),
    ]),
    title: t.String({
      description:
        'The account title at the financial institution. Defaults to the party name unless a custom title was set on creation. Custom titles are only applicable to accounts created under supported connections.',
    }),
    updated_at: t.Date(),
    vendor_id: t.Union([
      t.String({ description: 'The vendor ID associated with this account.' }),
      t.Null(),
    ]),
  },
  { minProperties: 26, additionalProperties: false },
)

export const VirtualAccountSchema = t.Object(
  {
    account_details: t.Array(AccountDetailSchema, {
      description: 'An array of account detail objects.',
    }),
    counterparty_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of a counterparty that the virtual account belongs to. Optional.',
      }),
      t.Null(),
    ]),
    created_at: t.Date(),
    credit_ledger_account_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of a credit normal ledger account. When money enters the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present.',
      }),
      t.Null(),
    ]),
    debit_ledger_account_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present.',
      }),
      t.Null(),
    ]),
    description: t.Union([
      t.String({ description: 'An optional free-form description for internal use.' }),
      t.Null(),
    ]),
    discarded_at: t.Union([t.Date(), t.Null()]),
    external_id: t.Union([
      t.String({ description: 'A user-defined identifier for the virtual account.' }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    internal_account_id: t.String({
      format: 'uuid',
      description: 'The ID of the internal account that the virtual account is in.',
    }),
    ledger_account_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'If the virtual account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    name: t.String({ description: 'The name of the virtual account.' }),
    object: t.String(),
    party_address: t.Union([AddressSchema, t.Null()]),
    routing_details: t.Array(RoutingDetailSchema, {
      description:
        'An array of routing detail objects. These will be the routing details of the internal account.',
    }),
    updated_at: t.Date(),
  },
  { minProperties: 18, additionalProperties: false },
)

export const PaymentOrderSchema = t.Object(
  {
    accounting: AccountingSchema,
    accounting_category_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    accounting_ledger_class_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
    }),
    batch_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of the batch in which the payment order is included. Only populated after the payment order begins processing.',
      }),
      t.Null(),
    ]),
    charge_bearer: t.Union([
      t.UnionEnum(['shared', 'sender', 'receiver'], {
        description:
          'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
        default: undefined,
      }),
      t.Null(),
    ]),
    counterparty_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'If the payment order is tied to a specific Counterparty, their id will appear, otherwise `null`.',
      }),
      t.Null(),
    ]),
    created_at: t.Date(),
    currency: CurrencySchema,
    current_hold: t.Union([HoldSchema, t.Null()]),
    current_return: t.Union([ReturnSchema, t.Null()]),
    description: t.Union([
      t.String({ description: 'An optional description for internal use.' }),
      t.Null(),
    ]),
    direction: t.UnionEnum(['credit', 'debit'], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      default: undefined,
    }),
    effective_date: t.Date({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
    expires_at: t.Union([
      t.Date({
        description:
          'RFP payments require an expires_at. This value must be past the effective_date.',
      }),
      t.Null(),
    ]),
    external_id: t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
    foreign_exchange_contract: t.Union([
      t.String({
        description:
          'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
      }),
      t.Null(),
    ]),
    foreign_exchange_indicator: t.Union([
      t.UnionEnum(['fixed_to_variable', 'variable_to_fixed'], {
        description:
          'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
        default: undefined,
      }),
      t.Null(),
    ]),
    foreign_exchange_rate: t.Union([ForeignExchangeRateSchema, t.Null()]),
    id: t.String({ format: 'uuid' }),
    ledger_transaction_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the ledger transaction linked to the payment order.',
      }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    nsf_protected: t.Boolean({
      description:
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
    }),
    object: t.String(),
    originating_account_id: t.String({
      format: 'uuid',
      description: "The ID of one of your organization's internal accounts.",
    }),
    originating_account_type: t.UnionEnum(['internal_account', 'virtual_account'], {
      default: undefined,
    }),
    originating_party_address: t.Union([
      t.Object(
        {
          country: t.Optional(
            t.Union([
              t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
              t.Null(),
            ]),
          ),
          line1: t.Optional(t.Union([t.String(), t.Null()])),
          line2: t.Optional(t.Union([t.String(), t.Null()])),
          locality: t.Optional(
            t.Union([
              t.String({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              }),
              t.Null(),
            ]),
          ),
          postal_code: t.Optional(
            t.Union([t.String({ description: 'The postal code of the address.' }), t.Null()]),
          ),
          region: t.Optional(
            t.Union([
              t.String({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
        },
      ),
      t.Null(),
    ]),
    originating_party_name: t.Union([
      t.String({
        description:
          "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
      }),
      t.Null(),
    ]),
    originating_secondary_party_name: t.Union([
      t.String({
        maxLength: 35,
        description:
          "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
      }),
      t.Null(),
    ]),
    priority: t.UnionEnum(['high', 'normal'], {
      description:
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      default: undefined,
    }),
    process_after: t.Union([
      t.Date({
        description:
          'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
      }),
      t.Null(),
    ]),
    purpose: t.Union([
      t.String({
        description:
          'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
      }),
      t.Null(),
    ]),
    receiving_account: t.Union([
      t.Union(
        [
          t.Object(
            {
              account_details: t.Optional(t.Array(AccountDetailSchema)),
              account_type: t.Optional(ExternalAccountTypeSchema),
              card_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
              contact_details: t.Optional(t.Array(ContactDetailSchema)),
              created_at: t.Optional(t.Date()),
              discarded_at: t.Optional(t.Union([t.Date(), t.Null()])),
              external_id: t.Optional(
                t.Union([
                  t.String({
                    description: 'An optional user-defined 180 character unique identifier.',
                  }),
                  t.Null(),
                ]),
              ),
              id: t.Optional(t.String({ format: 'uuid' })),
              ledger_account_id: t.Optional(
                t.Union([
                  t.String({
                    format: 'uuid',
                    description:
                      'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
                  }),
                  t.Null(),
                ]),
              ),
              live_mode: t.Optional(
                t.Boolean({
                  description:
                    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
                }),
              ),
              metadata: t.Optional(
                t.Record(t.String(), t.String(), {
                  example: { foo: 'bar', key: 'value', modern: 'treasury' },
                  description:
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                }),
              ),
              name: t.Optional(
                t.Union([
                  t.String({
                    description:
                      "A nickname for the external account. This is only for internal usage and won't affect any payments",
                  }),
                  t.Null(),
                ]),
              ),
              object: t.Optional(t.String()),
              party_address: t.Optional(AddressSchema),
              party_name: t.Optional(
                t.String({ description: 'The legal name of the entity which owns the account.' }),
              ),
              party_type: t.Optional(
                t.Union([
                  t.UnionEnum(['business', 'individual'], {
                    description: 'Either `individual` or `business`.',
                    default: undefined,
                  }),
                  t.Null(),
                ]),
              ),
              routing_details: t.Optional(t.Array(RoutingDetailSchema)),
              updated_at: t.Optional(t.Date()),
              verification_source: t.Optional(
                t.Union([
                  t.UnionEnum(['ach_prenote', 'microdeposits', 'plaid'], { default: undefined }),
                  t.Null(),
                ]),
              ),
              verification_status: t.Optional(
                t.UnionEnum(['pending_verification', 'unverified', 'verified'], {
                  default: undefined,
                }),
              ),
            },
            { minProperties: 20, additionalProperties: false },
          ),
          InternalAccountSchema,
        ],
        {
          description: 'The receiving account. Can be an `external_account` or `internal_account`.',
          deprecated: true,
        },
      ),
      t.Null(),
    ]),
    receiving_account_id: t.String({
      format: 'uuid',
      description: 'The receiving account ID. Can be an `external_account` or `internal_account`.',
    }),
    receiving_account_type: t.UnionEnum(['internal_account', 'external_account'], {
      default: undefined,
    }),
    reconciliation_status: t.UnionEnum(['unreconciled', 'tentatively_reconciled', 'reconciled'], {
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
      default: undefined,
    }),
    reference_numbers: t.Array(PaymentReferenceSchema),
    remittance_information: t.Union([
      t.String({
        description:
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      }),
      t.Null(),
    ]),
    send_remittance_advice: t.Union([
      t.Boolean({
        description:
          'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
      }),
      t.Null(),
    ]),
    statement_descriptor: t.Union([
      t.String({
        description:
          "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
      }),
      t.Null(),
    ]),
    status: t.UnionEnum(
      [
        'approved',
        'cancelled',
        'completed',
        'denied',
        'failed',
        'held',
        'needs_approval',
        'pending',
        'processing',
        'returned',
        'reversed',
        'sent',
        'stopped',
      ],
      { description: 'The current status of the payment order.', default: undefined },
    ),
    subtype: PaymentOrderSubtypeSchema,
    transaction_ids: t.Array(t.String({ format: 'uuid' }), {
      description:
        'The IDs of all the transactions associated to this payment order. Usually, you will only have a single transaction ID. However, if a payment order initially results in a Return, but gets redrafted and is later successfully completed, it can have many transactions.',
    }),
    type: PaymentOrderTypeSchema,
    ultimate_originating_account: t.Union([
      t.Union([VirtualAccountSchema, InternalAccountSchema], {
        description:
          'The account to which the originating of this payment should be attributed to. Can be a `virtual_account` or `internal_account`.',
      }),
      t.Null(),
    ]),
    ultimate_originating_account_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
      }),
      t.Null(),
    ]),
    ultimate_originating_account_type: t.Union([
      t.UnionEnum(['internal_account', 'virtual_account'], { default: undefined }),
      t.Null(),
    ]),
    ultimate_originating_party_identifier: t.Union([
      t.String({ description: 'Identifier of the ultimate originator of the payment order.' }),
      t.Null(),
    ]),
    ultimate_originating_party_name: t.Union([
      t.String({ description: 'Name of the ultimate originator of the payment order.' }),
      t.Null(),
    ]),
    ultimate_receiving_party_identifier: t.Union([t.String(), t.Null()]),
    ultimate_receiving_party_name: t.Union([t.String(), t.Null()]),
    updated_at: t.Date(),
    vendor_attributes: t.Union([
      t.Object(
        {},
        {
          description:
            'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
        },
      ),
      t.Null(),
    ]),
    vendor_failure_reason: t.Union([
      t.String({
        description:
          "This field will be populated if a vendor failure occurs. Logic shouldn't be built on its value as it is free-form.",
      }),
      t.Null(),
    ]),
  },
  { minProperties: 55, additionalProperties: false },
)

export const ExpectedPaymentSchema = t.Object(
  {
    amount_lower_bound: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      t.Null(),
    ]),
    amount_reconciled: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      t.Null(),
    ]),
    amount_reconciled_direction: t.Union([
      t.UnionEnum(['credit', 'debit'], {
        description:
          'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
        default: undefined,
      }),
      t.Null(),
    ]),
    amount_unreconciled: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      t.Null(),
    ]),
    amount_unreconciled_direction: t.Union([
      t.UnionEnum(['credit', 'debit'], {
        description:
          'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
        default: undefined,
      }),
      t.Null(),
    ]),
    amount_upper_bound: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      t.Null(),
    ]),
    counterparty_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the counterparty you expect for this payment.',
      }),
      t.Null(),
    ]),
    created_at: t.Date(),
    currency: t.Union([CurrencySchema, t.Null()]),
    date_lower_bound: t.Union([
      t.Date({ description: 'The earliest date the payment may come in. Format: yyyy-mm-dd' }),
      t.Null(),
    ]),
    date_upper_bound: t.Union([
      t.Date({ description: 'The latest date the payment may come in. Format: yyyy-mm-dd' }),
      t.Null(),
    ]),
    description: t.Union([
      t.String({ description: 'An optional description for internal use.' }),
      t.Null(),
    ]),
    direction: t.Union([
      t.UnionEnum(['credit', 'debit'], {
        description:
          'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
        default: undefined,
      }),
      t.Null(),
    ]),
    external_id: t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    internal_account_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the Internal Account for the expected payment.',
      }),
      t.Null(),
    ]),
    ledger_transaction_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the ledger transaction linked to the expected payment.',
      }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    reconciliation_filters: t.Union([
      t.Object({}, { description: 'The reconciliation filters you have for this payment.' }),
      t.Null(),
    ]),
    reconciliation_groups: t.Union([
      t.Object({}, { description: 'The reconciliation groups you have for this payment.' }),
      t.Null(),
    ]),
    reconciliation_method: t.Union([
      t.UnionEnum(['automatic', 'manual'], {
        description:
          'One of manual if this expected payment was manually reconciled in the dashboard, automatic if it was automatically reconciled by Modern Treasury, or null if it is unreconciled.',
        default: undefined,
      }),
      t.Null(),
    ]),
    reconciliation_rule_variables: t.Array(ReconciliationRuleVariableSchema, {
      description: 'An array of reconciliation rule variables for this payment.',
    }),
    remittance_information: t.Union([
      t.String({
        description:
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      }),
      t.Null(),
    ]),
    statement_descriptor: t.Union([
      t.String({
        description:
          'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
      }),
      t.Null(),
    ]),
    status: t.UnionEnum(['archived', 'partially_reconciled', 'reconciled', 'unreconciled'], {
      description: 'One of unreconciled, partially_reconciled, reconciled, or archived.',
      default: undefined,
    }),
    transaction_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the Transaction this expected payment object has been matched to.',
      }),
      t.Null(),
    ]),
    transaction_line_item_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of the Transaction Line Item this expected payment has been matched to.',
      }),
      t.Null(),
    ]),
    type: ExpectedPaymentTypeSchema,
    updated_at: t.Date(),
  },
  { minProperties: 31, additionalProperties: false },
)

export const LedgerBalanceSchema = t.Object(
  {
    amount: t.Integer({ maximum: 9007199254740991 }),
    amount_string: t.String(),
    credits: t.Integer({ maximum: 9007199254740991 }),
    credits_string: t.String(),
    currency: t.String({ description: 'The currency of the ledger account.' }),
    currency_exponent: t.Integer({
      maximum: 9007199254740991,
      description: 'The currency exponent of the ledger account.',
    }),
    debits: t.Integer({ maximum: 9007199254740991 }),
    debits_string: t.String(),
  },
  { minProperties: 8, additionalProperties: false },
)

export const LedgerBalancesSchema = t.Object(
  {
    available_balance: LedgerBalanceSchema,
    pending_balance: LedgerBalanceSchema,
    posted_balance: LedgerBalanceSchema,
  },
  { minProperties: 3, additionalProperties: false },
)

export const LedgerEntrySchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
    }),
    amount_string: t.String({
      description:
        'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
    created_at: t.Date(),
    direction: t.UnionEnum(['credit', 'debit'], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      default: undefined,
    }),
    discarded_at: t.Union([t.Date(), t.Null()]),
    effective_at: t.Date({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
    id: t.String({ format: 'uuid' }),
    ledger_account_currency: t.String({ description: 'The currency of the ledger account.' }),
    ledger_account_currency_exponent: t.Integer({
      maximum: 9007199254740991,
      description: 'The currency exponent of the ledger account.',
    }),
    ledger_account_id: t.String({
      format: 'uuid',
      description: 'The ledger account that this ledger entry is associated with.',
    }),
    ledger_account_lock_version: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
      }),
      t.Null(),
    ]),
    ledger_transaction_id: t.String({
      description: 'The ledger transaction that this ledger entry is associated with.',
    }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    resulting_ledger_account_balances: t.Union([LedgerBalancesSchema, t.Null()]),
    status: t.UnionEnum(['archived', 'pending', 'posted'], {
      description:
        'Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`.',
      default: undefined,
    }),
    updated_at: t.Date(),
  },
  { minProperties: 18, additionalProperties: false },
)

export const LedgerTransactionSchema = t.Object(
  {
    archived_reason: t.Union([
      t.String({
        description:
          "System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null.",
      }),
      t.Null(),
    ]),
    created_at: t.Date(),
    description: t.Union([
      t.String({ description: 'An optional description for internal use.' }),
      t.Null(),
    ]),
    effective_at: t.Date({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
    effective_date: t.Date({
      description:
        'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
    }),
    external_id: t.Union([
      t.String({
        description:
          'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
      }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    ledger_entries: t.Array(LedgerEntrySchema, {
      description: 'An array of ledger entry objects.',
    }),
    ledger_id: t.String({
      format: 'uuid',
      description: 'The ID of the ledger this ledger transaction belongs to.',
    }),
    ledgerable_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
      }),
      t.Null(),
    ]),
    ledgerable_type: t.Union([
      t.UnionEnum(
        ['expected_payment', 'incoming_payment_detail', 'payment_order', 'return', 'reversal'],
        {
          description:
            'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    partially_posts_ledger_transaction_id: t.Union([
      t.String({
        description:
          'The ID of the ledger transaction that this ledger transaction partially posts.',
      }),
      t.Null(),
    ]),
    posted_at: t.Union([
      t.Date({
        description:
          'The time on which the ledger transaction posted. This is null if the ledger transaction is pending.',
      }),
      t.Null(),
    ]),
    reversed_by_ledger_transaction_id: t.Union([
      t.String({
        description: 'The ID of the ledger transaction that reversed this ledger transaction.',
      }),
      t.Null(),
    ]),
    reverses_ledger_transaction_id: t.Union([
      t.String({
        description:
          'The ID of the original ledger transaction that this ledger transaction reverses.',
      }),
      t.Null(),
    ]),
    status: t.UnionEnum(['archived', 'pending', 'posted'], {
      description: 'To post a ledger transaction at creation, use `posted`.',
      default: undefined,
    }),
    updated_at: t.Date(),
  },
  { minProperties: 20, additionalProperties: false },
)

export const LedgerBalancesWithEffectiveAtSchema = t.Object(
  {
    available_balance: LedgerBalanceSchema,
    effective_at_lower_bound: t.Union([
      t.Date({
        description:
          'The inclusive lower bound of the effective_at timestamp for the returned balances.',
      }),
      t.Null(),
    ]),
    effective_at_upper_bound: t.Union([
      t.Date({
        description:
          'The exclusive upper bound of the effective_at timestamp for the returned balances.',
      }),
      t.Null(),
    ]),
    pending_balance: LedgerBalanceSchema,
    posted_balance: LedgerBalanceSchema,
  },
  { minProperties: 5, additionalProperties: false },
)

export const LedgerAccountSchema = t.Object(
  {
    balances: LedgerBalancesWithEffectiveAtSchema,
    created_at: t.Date(),
    description: t.Union([
      t.String({ description: 'The description of the ledger account.' }),
      t.Null(),
    ]),
    discarded_at: t.Union([t.Date(), t.Null()]),
    external_id: t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    ledger_id: t.String({
      format: 'uuid',
      description: 'The id of the ledger that this account belongs to.',
    }),
    ledgerable_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
      }),
      t.Null(),
    ]),
    ledgerable_type: t.Union([
      t.UnionEnum(['external_account', 'internal_account', 'virtual_account'], {
        description:
          'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
        default: undefined,
      }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    lock_version: t.Integer({
      maximum: 9007199254740991,
      description: 'Lock version of the ledger account.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    name: t.String({ description: 'The name of the ledger account.' }),
    normal_balance: t.UnionEnum(['credit', 'debit'], {
      description: 'The normal balance of the ledger account.',
      default: undefined,
    }),
    object: t.String(),
    updated_at: t.Date(),
  },
  { minProperties: 16, additionalProperties: false },
)

export const TransactionSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    amount_string: t.String({
      description:
        'The amount of the transaction as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
    as_of_date: t.Union([
      t.Date({ description: 'The date on which the transaction occurred.' }),
      t.Null(),
    ]),
    as_of_time: t.Union([
      t.String({
        format: 'time',
        description:
          'The time on which the transaction occurred. Depending on the granularity of the timestamp information received from the bank, it may be `null`.',
      }),
      t.Null(),
    ]),
    as_of_timezone: t.Union([
      t.String({
        description:
          'The timezone in which the `as_of_time` is represented. Can be `null` if the bank does not provide timezone info.',
      }),
      t.Null(),
    ]),
    created_at: t.Date(),
    currency: CurrencySchema,
    custom_identifiers: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'An object containing key-value pairs, each with a custom identifier as the key and a string value.',
    }),
    details: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional information that the bank provided about the transaction. This is structured data. Some of the data in here might overlap with what is in the `vendor_description`. For example, the OBI could be a part of the vendor description, and it would also be included in here. The attributes that are passed through the details field will vary based on your banking partner. Currently, the following keys may be in the details object: `originator_name`, `originator_to_beneficiary_information`.',
      }),
    ),
    direction: t.String({ description: 'Either `credit` or `debit`.' }),
    discarded_at: t.Union([t.Date(), t.Null()]),
    foreign_exchange_rate: t.Union([ForeignExchangeRateSchema, t.Null()]),
    id: t.String({ format: 'uuid' }),
    internal_account_id: t.String({
      format: 'uuid',
      description: 'The ID of the relevant Internal Account.',
    }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    posted: t.Boolean({
      description: 'This field will be `true` if the transaction has posted to the account.',
    }),
    reconciled: t.Boolean({
      description:
        "This field will be `true` if a transaction is reconciled by the Modern Treasury system. This means that it has transaction line items that sum up to the transaction's amount.",
    }),
    type: t.UnionEnum(
      [
        'ach',
        'au_becs',
        'bacs',
        'book',
        'card',
        'chats',
        'check',
        'cross_border',
        'dk_nets',
        'eft',
        'gb_fps',
        'masav',
        'mx_ccen',
        'neft',
        'nics',
        'nz_becs',
        'pl_elixir',
        'rtp',
        'se_bankgirot',
        'sepa',
        'sg_giro',
        'sic',
        'stablecoin',
        'wire',
        'zengin',
        'other',
      ],
      {
        description:
          'The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`.',
        default: undefined,
      },
    ),
    updated_at: t.Date(),
    vendor_code: t.Union([
      t.String({
        description:
          "When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code.",
      }),
      t.Null(),
    ]),
    vendor_code_type: t.Union([
      t.UnionEnum(
        [
          'bai2',
          'banking_circle',
          'bankprov',
          'bnk_dev',
          'cleartouch',
          'coinbase_prime',
          'column',
          'cross_river',
          'currencycloud',
          'dwolla',
          'evolve',
          'fake_vendor',
          'goldman_sachs',
          'iso20022',
          'jpmc',
          'modern_treasury',
          'mx',
          'one_money',
          'paxos',
          'paypal',
          'pnc',
          'silvergate',
          'swift',
          'turnkey',
          'us_bank',
          'user',
          'western_alliance',
        ],
        {
          description:
            'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    vendor_customer_id: t.Union([
      t.String({
        description: 'An identifier given to this transaction by the bank, often `null`.',
      }),
      t.Null(),
    ]),
    vendor_description: t.Optional(
      t.Union([
        t.String({
          description:
            'The transaction detail text that often appears in on your bank statement and in your banking portal.',
        }),
        t.Null(),
      ]),
    ),
    vendor_id: t.Union([
      t.String({ description: 'An identifier given to this transaction by the bank.' }),
      t.Null(),
    ]),
  },
  { minProperties: 24, additionalProperties: false },
)

export const BulkResultSchema = t.Object(
  {
    created_at: t.Date(),
    entity: t.Union(
      [
        PaymentOrderSchema,
        ExpectedPaymentSchema,
        LedgerTransactionSchema,
        LedgerAccountSchema,
        TransactionSchema,
        BulkErrorSchema,
      ],
      {
        description:
          'An object with type as indicated by `entity_type`. This is the result object that is generated by performing the requested action on the provided input `request_params`.',
      },
    ),
    entity_id: t.String({
      format: 'uuid',
      description: 'Unique identifier for the result entity object.',
    }),
    entity_type: t.UnionEnum(
      [
        'payment_order',
        'ledger_account',
        'ledger_transaction',
        'expected_payment',
        'transaction',
        'transaction_line_item',
        'bulk_error',
      ],
      {
        description:
          'The type of the result entity object. For a successful bulk result, this is the same as the `resource_type` of the bulk request. For a failed bulk result, this is always bulk_error',
        default: undefined,
      },
    ),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    request_id: t.String({
      format: 'uuid',
      description:
        'Unique identifier for the request that created this bulk result. This is the ID of the bulk request when `request_type` is bulk_request',
    }),
    request_params: t.Union([
      t.Record(t.String(), t.String(), {
        description:
          'An optional object that contains the provided input params for the request that created this result. This is an item in the `resources` array for the bulk_request',
      }),
      t.Null(),
    ]),
    request_type: t.Literal('bulk_request', {
      description:
        'The type of the request that created this result. bulk_request is the only supported `request_type`',
    }),
    status: t.UnionEnum(['pending', 'successful', 'failed'], {
      description: 'One of successful or failed.',
      default: undefined,
    }),
    updated_at: t.Date(),
  },
  { minProperties: 12, additionalProperties: false },
)

export const RequestedActionSchema = t.Object(
  {
    category: t.UnionEnum(
      [
        'onboarding_articles_of_incorporation_failure',
        'onboarding_business_registry_verification_failure',
        'onboarding_database_failure',
        'onboarding_proof_of_address_failure',
        'onboarding_ssn_check_failure',
        'onboarding_tin_check_failure',
      ],
      { description: 'The category of the requested action.', default: undefined },
    ),
    created_at: t.Date(),
    field: t.Union([
      t.UnionEnum(
        ['articles_of_incorporation', 'ein_letter', 'legal_entity_details', 'proof_of_address'],
        {
          description: 'The field that needs to be corrected or provided, if any.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    instructions: t.Union([
      t.String({ description: 'Instructions on how to resolve the requested action.' }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    reasons: t.Array(t.String(), { description: 'The reasons the action was requested.' }),
    updated_at: t.Date(),
  },
  { minProperties: 9, additionalProperties: false },
)

export const CaseSchema = t.Object(
  {
    created_at: t.Date(),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    requested_actions: t.Array(RequestedActionSchema, {
      description: 'The pending actions requested to resolve the case.',
    }),
    resolved_actions: t.Array(RequestedActionSchema, {
      description: 'The requested actions that have been resolved.',
    }),
    status: t.UnionEnum(['open', 'resolved'], {
      description: 'The status of the case.',
      default: undefined,
    }),
    subject_id: t.String({
      format: 'uuid',
      description: 'The ID of the object the case is about.',
    }),
    subject_type: t.String({ description: 'The type of the object the case is about.' }),
    updated_at: t.Date(),
  },
  { minProperties: 10, additionalProperties: false },
)

export const CaseResolveRequestSchema = t.Object({
  category: t.Optional(
    t.UnionEnum(
      [
        'onboarding.proof_of_address_failure',
        'onboarding.business_registry_verification_failure',
        'onboarding.tin_check_failure',
        'onboarding.ssn_check_failure',
        'onboarding.database_failure',
      ],
      { default: undefined },
    ),
  ),
})

export const LegalEntityAddressSchema = t.Object(
  {
    address_types: t.Array(
      t.UnionEnum(
        [
          'business',
          'business_physical',
          'business_registered',
          'mailing',
          'other',
          'po_box',
          'residential',
        ],
        { default: undefined },
      ),
      { description: 'The types of this address.' },
    ),
    country: t.Union([
      t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
      t.Null(),
    ]),
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    line1: t.Union([t.String(), t.Null()]),
    line2: t.Union([t.String(), t.Null()]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    locality: t.Union([
      t.String({
        description:
          'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      }),
      t.Null(),
    ]),
    object: t.String(),
    postal_code: t.Union([t.String({ description: 'The postal code of the address.' }), t.Null()]),
    primary: t.Union([
      t.Boolean({
        description:
          'Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types.',
      }),
      t.Null(),
    ]),
    region: t.Union([
      t.String({
        description:
          'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      }),
      t.Null(),
    ]),
    updated_at: t.Date(),
  },
  { minProperties: 14, additionalProperties: false },
)

export const LegalEntityBankSettingSchema = t.Object(
  {
    backup_withholding_percentage: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The percentage of backup withholding to apply to the legal entity.',
      }),
      t.Null(),
    ]),
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    enable_backup_withholding: t.Union([
      t.Boolean({
        description:
          'Whether backup withholding is enabled. See more here - https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding.',
      }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    privacy_opt_out: t.Union([
      t.Boolean({ description: 'Cross River Bank specific setting to opt out of privacy policy.' }),
      t.Null(),
    ]),
    regulation_o: t.Union([
      t.Boolean({
        description:
          'It covers, among other types of insider loans, extensions of credit by a member bank to an executive officer, director, or principal shareholder of the member bank; a bank holding company of which the member bank is a subsidiary; and any other subsidiary of that bank holding company.',
      }),
      t.Null(),
    ]),
    updated_at: t.Date(),
  },
  { minProperties: 10, additionalProperties: false },
)

export const DocumentSchema = t.Object(
  {
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    document_type: t.Union([
      t.String({ description: 'A category given to the document, can be `null`.' }),
      t.Null(),
    ]),
    documentable_id: t.Union([
      t.String({ format: 'uuid', description: 'The unique identifier for the associated object.' }),
      t.Null(),
    ]),
    documentable_type: t.Union([
      t.UnionEnum(
        [
          'connection',
          'counterparty',
          'expected_payment',
          'identification',
          'incoming_payment_detail',
          'internal_account',
          'legal_entity',
          'payment_order',
          'return',
          'transaction',
        ],
        {
          description:
            'The type of the associated object. Currently can be one of `connection`, `counterparty`, `expected_payment`, `identification`, `incoming_payment_detail`, `internal_account`, `legal_entity`, `payment_order`, `return`, or `transaction`.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    file: t.Object(
      {
        content_type: t.Optional(
          t.String({ description: 'The MIME content type of the document.' }),
        ),
        filename: t.Optional(t.String({ description: 'The original filename of the document.' })),
        size: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The size of the document in bytes.',
          }),
        ),
      },
      { minProperties: 3, additionalProperties: false },
    ),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    source: t.String({
      description: 'The source of the document. Can be `vendor`, `customer`, or `modern_treasury`.',
    }),
    updated_at: t.Date(),
  },
  { minProperties: 11 },
)

export const IdentificationSchema = t.Object(
  {
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    documents: t.Array(DocumentSchema),
    expiration_date: t.Union([
      t.Date({
        description:
          'The date when the Identification is no longer considered valid by the issuing authority.',
      }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    id_type: t.UnionEnum(
      [
        'ad_nrt',
        'ae_eid',
        'ae_trn',
        'ag_tin',
        'ai_tin',
        'al_nid',
        'al_nipt',
        'am_tin',
        'ao_nif',
        'ar_cuil',
        'ar_cuit',
        'at_atin',
        'at_vat',
        'au_abn',
        'au_tfn',
        'aw_tin',
        'az_pin',
        'bb_tin',
        'bd_tin',
        'be_ent',
        'be_nrn',
        'bf_ifu',
        'bg_egn',
        'bh_cpr',
        'bh_vat',
        'bj_ifu',
        'bo_nit',
        'br_cnpj',
        'br_cpf',
        'bs_tin',
        'bt_bin',
        'bw_tin',
        'bz_tin',
        'ca_bn',
        'ca_sin',
        'ch_ahv',
        'ch_uid',
        'ci_ncc',
        'cl_run',
        'cl_rut',
        'cm_niu',
        'co_cedulas',
        'co_nit',
        'cr_cpf',
        'cw_crib',
        'cy_tin',
        'cz_ico',
        'cz_rc',
        'de_stid',
        'de_stnr',
        'de_vat',
        'dk_cpr',
        'dk_cvr',
        'dm_tin',
        'do_cedula',
        'do_rnc',
        'drivers_license',
        'ec_ruc',
        'ee_ik',
        'ee_rk',
        'es_nie',
        'es_nif',
        'fi_hetu',
        'fi_ytj',
        'fj_tin',
        'fo_ptal',
        'fr_nif',
        'fr_siren',
        'fr_vat',
        'gb_nino',
        'gb_utr',
        'gb_vat',
        'gd_tin',
        'ge_ic',
        'ge_pn',
        'ge_tin',
        'generic_international',
        'gg_sin',
        'gh_pin',
        'gh_tin',
        'gi_trn',
        'gl_cpr',
        'gl_ger',
        'gm_tin',
        'gr_vat',
        'gt_nit',
        'hk_brn',
        'hk_hkid',
        'hn_id',
        'hn_rtn',
        'hr_oib',
        'hu_adj',
        'hu_anum',
        'id_nik',
        'id_npwp',
        'ie_pps',
        'ie_trn',
        'il_cn',
        'il_pin',
        'im_trn',
        'in_lei',
        'is_knt',
        'it_cf',
        'it_piva',
        'je_ssn',
        'je_tin',
        'jm_trn',
        'jo_tin',
        'jp_hb',
        'jp_mn',
        'ke_pin',
        'kg_pin',
        'kn_tin',
        'kr_brn',
        'kr_crn',
        'kr_rrn',
        'kw_cid',
        'kz_bin',
        'kz_iin',
        'la_tin',
        'lc_tin',
        'li_peid',
        'lk_tin',
        'ls_tin',
        'lt_ak',
        'lt_jak',
        'lu_mtc',
        'lu_vat',
        'lv_pk',
        'lv_rn',
        'md_idnp',
        'me_jmbg',
        'me_pib',
        'mg_nif',
        'mh_ssn',
        'mo_bir',
        'mo_tin_b',
        'mo_tin_i',
        'mr_nif',
        'mt_tin',
        'mt_vat',
        'mu_tan',
        'mw_tpin',
        'mx_curp',
        'mx_ine',
        'mx_rfc',
        'my_npc',
        'my_nric',
        'my_tin_b',
        'mz_nuit',
        'na_tin',
        'national_id',
        'nl_bsn',
        'nl_btw',
        'nl_rsin',
        'no_fdn',
        'no_mva',
        'no_orgnr',
        'nr_tin',
        'nz_ird',
        'om_cid',
        'pa_cedula',
        'pa_ruc',
        'passport',
        'pe_ruc',
        'pg_tin',
        'ph_tin',
        'pl_nip',
        'pl_pesel',
        'pt_nif',
        'py_ruc',
        'qa_qid',
        'qa_tin',
        'ro_cnp',
        'ro_cui',
        'rw_tin',
        'sa_tin',
        'sa_vat',
        'se_orgnr',
        'se_pnmr',
        'sg_fin',
        'sg_nric',
        'sg_uen',
        'si_dav',
        'si_tin',
        'sk_ico',
        'sk_rc',
        'sl_tin',
        'sm_ssi',
        'sz_tin',
        'tg_nif',
        'th_jid',
        'th_pin',
        'tj_inn',
        'to_tin',
        'tr_tckn',
        'tt_bir',
        'tw_nric',
        'tw_ubn',
        'ug_tin',
        'us_ein',
        'us_itin',
        'us_ssn',
        'uy_rut',
        'uz_inn',
        'uz_pin',
        'vn_tin',
        'za_trn',
        'za_vat',
        'zm_tpin',
      ],
      { description: 'The type of ID number.', default: undefined },
    ),
    issuing_country: t.Union([
      t.String({
        description:
          'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
      }),
      t.Null(),
    ]),
    issuing_region: t.Union([
      t.String({ description: 'The region in which the identifcation was issued.' }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    updated_at: t.Date(),
  },
  { minProperties: 11, additionalProperties: false },
)

export const LegalEntityIndustryClassificationSchema = t.Object(
  {
    classification_codes: t.Array(t.String(), {
      description: 'The industry classification codes for the legal entity.',
    }),
    classification_type: t.UnionEnum(
      [
        'anzsic',
        'bics',
        'gics',
        'hsics',
        'icb',
        'isic',
        'mgecs',
        'nace',
        'naics',
        'rbics',
        'sic',
        'sni',
        'trbc',
        'uksic',
        'unspsc',
      ],
      { description: 'The classification system of the classification codes.', default: undefined },
    ),
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    updated_at: t.Date(),
  },
  { minProperties: 8, additionalProperties: false },
)

export const LegalEntityRegulatorSchema = t.Object(
  {
    jurisdiction: t.String({
      description:
        'The country code where the regulator operates in the ISO 3166-1 alpha-2 format (e.g., "US", "CA", "GB").',
    }),
    name: t.String({ description: 'Full name of the regulatory body.' }),
    registration_number: t.String({
      description: 'Registration or identification number with the regulator.',
    }),
  },
  { additionalProperties: false },
)

export const ThirdPartyVerificationSchema = t.Object(
  {
    comment: t.Optional(
      t.Union([t.String({ description: 'An optional comment about the verification.' }), t.Null()]),
    ),
    outcome: t.UnionEnum(['passed', 'failed'], {
      description: 'The outcome of the verification. One of `passed` or `failed`.',
      default: undefined,
    }),
    vendor: t.UnionEnum(
      ['persona', 'middesk', 'alloy', 'idology', 'socure', 'sumsub', 'veriff', 'smarty'],
      {
        description: 'The vendor that performed the verification, e.g. `persona`.',
        default: undefined,
      },
    ),
    vendor_verification_id: t.String({
      description: "The identification of the third party verification in `vendor`'s system.",
    }),
    verification_category: t.UnionEnum(
      ['legal_name', 'date_of_birth', 'address', 'government_id_number', 'tax_id', 'adverse_media'],
      { description: 'The category of verification performed.', default: undefined },
    ),
    verification_method: t.String({ description: 'The method used to perform the verification.' }),
    verification_time: t.Date({
      description: 'The timestamp when the verification was performed.',
    }),
  },
  { additionalProperties: false },
)

export const LegalEntityWealthEmploymentDetailSchema = t.Object(
  {
    annual_income: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The annual income of the individual in USD.',
      }),
      t.Null(),
    ]),
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    employer_country: t.Union([
      t.String({ description: 'The country in which the employer is located.' }),
      t.Null(),
    ]),
    employer_name: t.Union([t.String({ description: 'The name of the employer.' }), t.Null()]),
    employer_state: t.Union([
      t.String({
        description:
          'The state in which the employer is located. This field is free-form text; for US states, we recommend a two-letter abbreviation (e.g. CA).',
      }),
      t.Null(),
    ]),
    employment_status: t.Union([
      t.UnionEnum(['employed', 'retired', 'self_employed', 'student', 'unemployed'], {
        description: 'The employment status of the individual.',
        default: undefined,
      }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    income_country: t.Union([
      t.String({ description: "The country in which the individual's income is earned." }),
      t.Null(),
    ]),
    income_source: t.Union([
      t.UnionEnum(
        [
          'family_support',
          'government_benefits',
          'inheritance',
          'investments',
          'rental_income',
          'retirement',
          'salary',
          'self_employed',
        ],
        { description: "The source of the individual's income.", default: undefined },
      ),
      t.Null(),
    ]),
    income_state: t.Union([
      t.String({ description: "The state in which the individual's income is earned." }),
      t.Null(),
    ]),
    industry: t.Union([
      t.UnionEnum(
        [
          'accounting',
          'agriculture',
          'automotive',
          'chemical_manufacturing',
          'construction',
          'educational_medical',
          'food_service',
          'finance',
          'gasoline',
          'health_stores',
          'laundry',
          'maintenance',
          'manufacturing',
          'merchant_wholesale',
          'mining',
          'performing_arts',
          'professional_non_legal',
          'public_administration',
          'publishing',
          'real_estate',
          'recreation_gambling',
          'religious_charity',
          'rental_services',
          'retail_clothing',
          'retail_electronics',
          'retail_food',
          'retail_furnishing',
          'retail_home',
          'retail_non_store',
          'retail_sporting',
          'transportation',
          'travel',
          'utilities',
        ],
        { description: 'The industry of the individual.', default: undefined },
      ),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    occupation: t.Union([
      t.UnionEnum(
        [
          'consulting',
          'executive',
          'finance_accounting',
          'food_services',
          'government',
          'healthcare',
          'legal_services',
          'manufacturing',
          'other',
          'sales',
          'science_engineering',
          'technology',
        ],
        { description: 'The occupation of the individual.', default: undefined },
      ),
      t.Null(),
    ]),
    source_of_funds: t.Union([
      t.UnionEnum(
        [
          'alimony',
          'annuity',
          'business_owner',
          'business_revenue',
          'debt_financing',
          'general_employee',
          'government_benefits',
          'homemaker',
          'inheritance_gift',
          'intercompany_loan',
          'investment',
          'investor_funding',
          'legal_settlement',
          'lottery',
          'real_estate',
          'retained_earnings_or_savings',
          'retired',
          'retirement',
          'salary',
          'sale_of_business_assets',
          'sale_of_real_estate',
          'self_employed',
          'senior_executive',
          'trust_income',
        ],
        { description: "The source of the individual's funds.", default: undefined },
      ),
      t.Null(),
    ]),
    updated_at: t.Date(),
    wealth_source: t.Union([
      t.UnionEnum(
        [
          'business_sale',
          'family_support',
          'government_benefits',
          'inheritance',
          'investments',
          'other',
          'rental_income',
          'retirement',
          'salary',
          'self_employed',
        ],
        { description: "The source of the individual's wealth.", default: undefined },
      ),
      t.Null(),
    ]),
  },
  { minProperties: 18, additionalProperties: false },
)

export const ChildLegalEntitySchema = t.Recursive((Self) =>
  t.Object(
    {
      addresses: t.Array(LegalEntityAddressSchema, {
        description: 'A list of addresses for the entity.',
      }),
      bank_settings: t.Union([LegalEntityBankSettingSchema, t.Null()]),
      business_description: t.Union([
        t.String({ description: 'A description of the business.' }),
        t.Null(),
      ]),
      business_designation: t.Union([
        t.UnionEnum(['exempt_financial_institution', 'non_operating_business'], {
          description: 'Legal designation associated with the business.',
          default: undefined,
        }),
        t.Null(),
      ]),
      business_name: t.Union([
        t.String({ description: "The business's legal business name." }),
        t.Null(),
      ]),
      citizenship_country: t.Union([
        t.String({ description: 'The country of citizenship for an individual.' }),
        t.Null(),
      ]),
      compliance_details: t.Union([t.Object({}, { deprecated: true }), t.Null()]),
      country_of_incorporation: t.Union([
        t.String({
          example: 'US',
          description:
            'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
        }),
        t.Null(),
      ]),
      created_at: t.Date(),
      date_formed: t.Union([
        t.Date({ description: "A business's formation date (YYYY-MM-DD)." }),
        t.Null(),
      ]),
      date_of_birth: t.Union([
        t.Date({ description: "An individual's date of birth (YYYY-MM-DD)." }),
        t.Null(),
      ]),
      discarded_at: t.Union([t.Date(), t.Null()]),
      documents: t.Array(DocumentSchema),
      doing_business_as_names: t.Array(
        t.String({
          description:
            'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        }),
      ),
      email: t.Union([t.String({ description: "The entity's primary email." }), t.Null()]),
      expected_activity_volume: t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Monthly expected transaction volume in USD.',
        }),
        t.Null(),
      ]),
      external_id: t.Union([
        t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        t.Null(),
      ]),
      first_name: t.Union([t.String({ description: "An individual's first name." }), t.Null()]),
      id: t.String({ format: 'uuid' }),
      identifications: t.Array(IdentificationSchema, {
        description: 'A list of identifications for the legal entity.',
      }),
      industry_classifications: t.Array(LegalEntityIndustryClassificationSchema, {
        description: 'A list of industry classifications for the legal entity.',
      }),
      intended_use: t.Union([
        t.String({ description: 'A description of the intended use of the legal entity.' }),
        t.Null(),
      ]),
      last_name: t.Union([t.String({ description: "An individual's last name." }), t.Null()]),
      legal_entity_associations: t.Union([
        t.Array(
          t.Object(
            {
              child_legal_entity: Self,
              created_at: t.Date(),
              discarded_at: t.Union([t.Date(), t.Null()]),
              id: t.String({ format: 'uuid' }),
              live_mode: t.Boolean({
                description:
                  'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
              }),
              object: t.String(),
              ownership_percentage: t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    "The child entity's ownership percentage iff they are a beneficial owner.",
                }),
                t.Null(),
              ]),
              parent_legal_entity_id: t.String({
                description:
                  'The ID of the parent legal entity. This must be a business legal entity.',
              }),
              relationship_types: t.Array(
                t.UnionEnum(['authorized_signer', 'beneficial_owner', 'control_person'], {
                  description:
                    'A list of relationship types for how the child entity relates to parent entity.',
                  default: undefined,
                }),
              ),
              title: t.Union([
                t.String({
                  description: 'The job title of the child entity at the parent entity.',
                }),
                t.Null(),
              ]),
              updated_at: t.Date(),
            },
            { minProperties: 11, additionalProperties: false },
          ),
          {
            example: [],
            description: 'The legal entity associations and its child legal entities.',
          },
        ),
        t.Null(),
      ]),
      legal_entity_type: t.UnionEnum(['business', 'individual'], {
        description: 'The type of legal entity.',
        default: undefined,
      }),
      legal_structure: t.Union([
        t.UnionEnum(
          ['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'],
          { description: "The business's legal structure.", default: undefined },
        ),
        t.Null(),
      ]),
      listed_exchange: t.Union([
        t.String({ description: 'ISO 10383 market identifier code.' }),
        t.Null(),
      ]),
      live_mode: t.Boolean({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
      metadata: t.Record(t.String(), t.String(), {
        example: { foo: 'bar', key: 'value', modern: 'treasury' },
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
      }),
      middle_name: t.Union([t.String({ description: "An individual's middle name." }), t.Null()]),
      object: t.String(),
      operating_jurisdictions: t.Array(t.String(), {
        example: ['US', 'CA'],
        description:
          'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      }),
      phone_numbers: t.Array(
        t.Object(
          {
            phone_number: t.Optional(
              t.String({
                description:
                  'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
              }),
            ),
          },
          { description: 'A list of phone numbers in E.164 format.' },
        ),
      ),
      politically_exposed_person: t.Union([
        t.Boolean({ description: 'Whether the individual is a politically exposed person.' }),
        t.Null(),
      ]),
      preferred_name: t.Union([
        t.String({ description: "An individual's preferred name." }),
        t.Null(),
      ]),
      prefix: t.Union([t.String({ description: "An individual's prefix." }), t.Null()]),
      primary_social_media_sites: t.Array(t.String(), {
        description: "A list of the entity's primary social media URLs.",
      }),
      regulators: t.Union([
        t.Array(LegalEntityRegulatorSchema, {
          description: 'Array of regulatory bodies overseeing this institution.',
        }),
        t.Null(),
      ]),
      risk_rating: t.Union([
        t.UnionEnum(['low', 'medium', 'high'], {
          description: 'The risk rating of the legal entity. One of low, medium, high.',
          default: undefined,
        }),
        t.Null(),
      ]),
      service_provider_legal_entity_id: t.Union([
        t.String({
          format: 'uuid',
          description: 'The UUID of the parent legal entity in the service provider tree.',
        }),
        t.Null(),
      ]),
      status: t.Union([
        t.UnionEnum(['active', 'denied', 'draft', 'pending', 'suspended'], {
          description:
            'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
          default: undefined,
        }),
        t.Null(),
      ]),
      suffix: t.Union([t.String({ description: "An individual's suffix." }), t.Null()]),
      terms_of_use: t.Union([
        t.Object(
          {
            accepted_at: t.Optional(
              t.Date({
                description:
                  'The ISO 8601 timestamp indicating when the terms of use were accepted.',
              }),
            ),
            ip_address: t.Optional(
              t.String({
                description:
                  'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
              }),
            ),
          },
          { description: 'Acceptance of terms of use by the legal entity.' },
        ),
        t.Null(),
      ]),
      third_party_verification: t.Union([ThirdPartyVerificationSchema, t.Null()]),
      third_party_verifications: t.Array(ThirdPartyVerificationSchema, {
        title: 'Third Party Verfications',
        description: 'A list of third-party verifications run by external vendors.',
      }),
      ticker_symbol: t.Union([
        t.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
        t.Null(),
      ]),
      updated_at: t.Date(),
      wealth_and_employment_details: t.Union([LegalEntityWealthEmploymentDetailSchema, t.Null()]),
      website: t.Union([t.String({ description: "The entity's primary website URL." }), t.Null()]),
    },
    { minProperties: 49, additionalProperties: false },
  ),
)

export const LegalEntityAssociationSchema = t.Object(
  {
    child_legal_entity: ChildLegalEntitySchema,
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    ownership_percentage: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: "The child entity's ownership percentage iff they are a beneficial owner.",
      }),
      t.Null(),
    ]),
    parent_legal_entity_id: t.String({
      description: 'The ID of the parent legal entity. This must be a business legal entity.',
    }),
    relationship_types: t.Array(
      t.UnionEnum(['authorized_signer', 'beneficial_owner', 'control_person'], {
        description:
          'A list of relationship types for how the child entity relates to parent entity.',
        default: undefined,
      }),
    ),
    title: t.Union([
      t.String({ description: 'The job title of the child entity at the parent entity.' }),
      t.Null(),
    ]),
    updated_at: t.Date(),
  },
  { minProperties: 11, additionalProperties: false },
)

export const LegalEntityAddressCreateRequestSchema = t.Object({
  address_types: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'business',
          'business_physical',
          'business_registered',
          'mailing',
          'other',
          'po_box',
          'residential',
        ],
        { default: undefined },
      ),
      { description: 'The types of this address.' },
    ),
  ),
  country: t.Union([
    t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
    t.Null(),
  ]),
  line1: t.Union([t.String(), t.Null()]),
  line2: t.Optional(t.Union([t.String(), t.Null()])),
  locality: t.Union([
    t.String({
      description:
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
    }),
    t.Null(),
  ]),
  postal_code: t.Optional(
    t.Union([t.String({ description: 'The postal code of the address.' }), t.Null()]),
  ),
  primary: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types.',
      }),
      t.Null(),
    ]),
  ),
  region: t.Optional(
    t.Union([
      t.String({
        description:
          'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      }),
      t.Null(),
    ]),
  ),
})

export const IdentificationCreateRequestSchema = t.Object({
  documents: t.Optional(
    t.Array(
      t.Object({
        document_type: t.UnionEnum(
          [
            'articles_of_incorporation',
            'certificate_of_good_standing',
            'ein_letter',
            'generic',
            'identification_back',
            'identification_front',
            'proof_of_address',
          ],
          { description: 'A category given to the document, can be `null`.', default: undefined },
        ),
        file_data: t.String({ description: 'Base64-encoded file content for the document.' }),
        filename: t.Optional(t.String({ description: 'The original filename of the document.' })),
      }),
      { description: 'A list of documents to attach to the identification.' },
    ),
  ),
  expiration_date: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date when the Identification is no longer considered valid by the issuing authority.',
      }),
      t.Null(),
    ]),
  ),
  id_number: t.String({ description: 'The ID number of identification document.' }),
  id_type: t.UnionEnum(
    [
      'ad_nrt',
      'ae_eid',
      'ae_trn',
      'ag_tin',
      'ai_tin',
      'al_nid',
      'al_nipt',
      'am_tin',
      'ao_nif',
      'ar_cuil',
      'ar_cuit',
      'at_atin',
      'at_vat',
      'au_abn',
      'au_tfn',
      'aw_tin',
      'az_pin',
      'bb_tin',
      'bd_tin',
      'be_ent',
      'be_nrn',
      'bf_ifu',
      'bg_egn',
      'bh_cpr',
      'bh_vat',
      'bj_ifu',
      'bo_nit',
      'br_cnpj',
      'br_cpf',
      'bs_tin',
      'bt_bin',
      'bw_tin',
      'bz_tin',
      'ca_bn',
      'ca_sin',
      'ch_ahv',
      'ch_uid',
      'ci_ncc',
      'cl_run',
      'cl_rut',
      'cm_niu',
      'co_cedulas',
      'co_nit',
      'cr_cpf',
      'cw_crib',
      'cy_tin',
      'cz_ico',
      'cz_rc',
      'de_stid',
      'de_stnr',
      'de_vat',
      'dk_cpr',
      'dk_cvr',
      'dm_tin',
      'do_cedula',
      'do_rnc',
      'drivers_license',
      'ec_ruc',
      'ee_ik',
      'ee_rk',
      'es_nie',
      'es_nif',
      'fi_hetu',
      'fi_ytj',
      'fj_tin',
      'fo_ptal',
      'fr_nif',
      'fr_siren',
      'fr_vat',
      'gb_nino',
      'gb_utr',
      'gb_vat',
      'gd_tin',
      'ge_ic',
      'ge_pn',
      'ge_tin',
      'generic_international',
      'gg_sin',
      'gh_pin',
      'gh_tin',
      'gi_trn',
      'gl_cpr',
      'gl_ger',
      'gm_tin',
      'gr_vat',
      'gt_nit',
      'hk_brn',
      'hk_hkid',
      'hn_id',
      'hn_rtn',
      'hr_oib',
      'hu_adj',
      'hu_anum',
      'id_nik',
      'id_npwp',
      'ie_pps',
      'ie_trn',
      'il_cn',
      'il_pin',
      'im_trn',
      'in_lei',
      'is_knt',
      'it_cf',
      'it_piva',
      'je_ssn',
      'je_tin',
      'jm_trn',
      'jo_tin',
      'jp_hb',
      'jp_mn',
      'ke_pin',
      'kg_pin',
      'kn_tin',
      'kr_brn',
      'kr_crn',
      'kr_rrn',
      'kw_cid',
      'kz_bin',
      'kz_iin',
      'la_tin',
      'lc_tin',
      'li_peid',
      'lk_tin',
      'ls_tin',
      'lt_ak',
      'lt_jak',
      'lu_mtc',
      'lu_vat',
      'lv_pk',
      'lv_rn',
      'md_idnp',
      'me_jmbg',
      'me_pib',
      'mg_nif',
      'mh_ssn',
      'mo_bir',
      'mo_tin_b',
      'mo_tin_i',
      'mr_nif',
      'mt_tin',
      'mt_vat',
      'mu_tan',
      'mw_tpin',
      'mx_curp',
      'mx_ine',
      'mx_rfc',
      'my_npc',
      'my_nric',
      'my_tin_b',
      'mz_nuit',
      'na_tin',
      'national_id',
      'nl_bsn',
      'nl_btw',
      'nl_rsin',
      'no_fdn',
      'no_mva',
      'no_orgnr',
      'nr_tin',
      'nz_ird',
      'om_cid',
      'pa_cedula',
      'pa_ruc',
      'passport',
      'pe_ruc',
      'pg_tin',
      'ph_tin',
      'pl_nip',
      'pl_pesel',
      'pt_nif',
      'py_ruc',
      'qa_qid',
      'qa_tin',
      'ro_cnp',
      'ro_cui',
      'rw_tin',
      'sa_tin',
      'sa_vat',
      'se_orgnr',
      'se_pnmr',
      'sg_fin',
      'sg_nric',
      'sg_uen',
      'si_dav',
      'si_tin',
      'sk_ico',
      'sk_rc',
      'sl_tin',
      'sm_ssi',
      'sz_tin',
      'tg_nif',
      'th_jid',
      'th_pin',
      'tj_inn',
      'to_tin',
      'tr_tckn',
      'tt_bir',
      'tw_nric',
      'tw_ubn',
      'ug_tin',
      'us_ein',
      'us_itin',
      'us_ssn',
      'uy_rut',
      'uz_inn',
      'uz_pin',
      'vn_tin',
      'za_trn',
      'za_vat',
      'zm_tpin',
    ],
    { description: 'The type of ID number.', default: undefined },
  ),
  issuing_country: t.Optional(
    t.Union([
      t.String({
        description:
          'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
      }),
      t.Null(),
    ]),
  ),
  issuing_region: t.Optional(
    t.Union([
      t.String({ description: 'The region in which the identifcation was issued.' }),
      t.Null(),
    ]),
  ),
})

export const ChildLegalEntityCreateSchema = t.Recursive((Self) =>
  t.Object(
    {
      addresses: t.Optional(
        t.Array(LegalEntityAddressCreateRequestSchema, {
          description: 'A list of addresses for the entity.',
        }),
      ),
      bank_settings: t.Optional(t.Union([LegalEntityBankSettingSchema, t.Null()])),
      business_description: t.Optional(
        t.Union([t.String({ description: 'A description of the business.' }), t.Null()]),
      ),
      business_designation: t.Optional(
        t.Union([
          t.UnionEnum(['exempt_financial_institution', 'non_operating_business'], {
            description: 'Legal designation associated with the business.',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      business_name: t.Optional(
        t.Union([t.String({ description: "The business's legal business name." }), t.Null()]),
      ),
      citizenship_country: t.Optional(
        t.Union([
          t.String({ description: 'The country of citizenship for an individual.' }),
          t.Null(),
        ]),
      ),
      compliance_details: t.Optional(t.Union([t.Object({}, { deprecated: true }), t.Null()])),
      connection_id: t.Optional(
        t.Union([
          t.String({
            description:
              'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
          }),
          t.Null(),
        ]),
      ),
      country_of_incorporation: t.Optional(
        t.Union([
          t.String({
            example: 'US',
            description:
              'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
          }),
          t.Null(),
        ]),
      ),
      date_formed: t.Optional(
        t.Union([t.Date({ description: "A business's formation date (YYYY-MM-DD)." }), t.Null()]),
      ),
      date_of_birth: t.Optional(
        t.Union([t.Date({ description: "An individual's date of birth (YYYY-MM-DD)." }), t.Null()]),
      ),
      documents: t.Optional(
        t.Array(
          t.Object({
            document_type: t.UnionEnum(
              [
                'articles_of_incorporation',
                'certificate_of_good_standing',
                'ein_letter',
                'generic',
                'identification_back',
                'identification_front',
                'proof_of_address',
              ],
              {
                description: 'A category given to the document, can be `null`.',
                default: undefined,
              },
            ),
            file_data: t.String({ description: 'Base64-encoded file content for the document.' }),
            filename: t.Optional(
              t.String({ description: 'The original filename of the document.' }),
            ),
          }),
          {
            description:
              'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
          },
        ),
      ),
      doing_business_as_names: t.Optional(
        t.Array(
          t.String({
            description:
              'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
          }),
        ),
      ),
      email: t.Optional(
        t.Union([t.String({ description: "The entity's primary email." }), t.Null()]),
      ),
      expected_activity_volume: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'Monthly expected transaction volume in USD.',
          }),
          t.Null(),
        ]),
      ),
      external_id: t.Optional(
        t.Union([
          t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
          t.Null(),
        ]),
      ),
      first_name: t.Optional(
        t.Union([t.String({ description: "An individual's first name." }), t.Null()]),
      ),
      identifications: t.Optional(
        t.Array(IdentificationCreateRequestSchema, {
          description: 'A list of identifications for the legal entity.',
        }),
      ),
      industry_classifications: t.Optional(
        t.Array(LegalEntityIndustryClassificationSchema, {
          description: 'A list of industry classifications for the legal entity.',
        }),
      ),
      intended_use: t.Optional(
        t.Union([
          t.String({ description: 'A description of the intended use of the legal entity.' }),
          t.Null(),
        ]),
      ),
      last_name: t.Optional(
        t.Union([t.String({ description: "An individual's last name." }), t.Null()]),
      ),
      legal_entity_associations: t.Optional(
        t.Union([
          t.Array(
            t.Object({
              child_legal_entity: t.Optional(Self),
              child_legal_entity_id: t.Optional(
                t.String({ description: 'The ID of the child legal entity.' }),
              ),
              ownership_percentage: t.Optional(
                t.Union([
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The child entity's ownership percentage iff they are a beneficial owner.",
                  }),
                  t.Null(),
                ]),
              ),
              relationship_types: t.Array(
                t.UnionEnum(['authorized_signer', 'beneficial_owner', 'control_person'], {
                  description:
                    'A list of relationship types for how the child entity relates to parent entity.',
                  default: undefined,
                }),
              ),
              title: t.Optional(
                t.Union([
                  t.String({
                    description: 'The job title of the child entity at the parent entity.',
                  }),
                  t.Null(),
                ]),
              ),
            }),
            { description: 'The legal entity associations and its child legal entities.' },
          ),
          t.Null(),
        ]),
      ),
      legal_entity_type: t.Optional(
        t.UnionEnum(['business', 'individual'], {
          description: 'The type of legal entity.',
          default: undefined,
        }),
      ),
      legal_structure: t.Optional(
        t.Union([
          t.UnionEnum(
            ['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'],
            { description: "The business's legal structure.", default: undefined },
          ),
          t.Null(),
        ]),
      ),
      listed_exchange: t.Optional(
        t.Union([t.String({ description: 'ISO 10383 market identifier code.' }), t.Null()]),
      ),
      metadata: t.Optional(
        t.Record(t.String(), t.String(), {
          example: { foo: 'bar', key: 'value', modern: 'treasury' },
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
        }),
      ),
      middle_name: t.Optional(
        t.Union([t.String({ description: "An individual's middle name." }), t.Null()]),
      ),
      operating_jurisdictions: t.Optional(
        t.Array(t.String(), {
          example: ['US', 'CA'],
          description:
            'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
        }),
      ),
      phone_numbers: t.Optional(
        t.Array(
          t.Object(
            {
              phone_number: t.Optional(
                t.String({
                  description:
                    'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                }),
              ),
            },
            { description: 'A list of phone numbers in E.164 format.' },
          ),
        ),
      ),
      politically_exposed_person: t.Optional(
        t.Union([
          t.Boolean({ description: 'Whether the individual is a politically exposed person.' }),
          t.Null(),
        ]),
      ),
      preferred_name: t.Optional(
        t.Union([t.String({ description: "An individual's preferred name." }), t.Null()]),
      ),
      prefix: t.Optional(t.Union([t.String({ description: "An individual's prefix." }), t.Null()])),
      primary_social_media_sites: t.Optional(
        t.Array(t.String(), { description: "A list of the entity's primary social media URLs." }),
      ),
      regulators: t.Optional(
        t.Union([
          t.Array(LegalEntityRegulatorSchema, {
            description: 'Array of regulatory bodies overseeing this institution.',
          }),
          t.Null(),
        ]),
      ),
      risk_rating: t.Optional(
        t.Union([
          t.UnionEnum(['low', 'medium', 'high'], {
            description: 'The risk rating of the legal entity. One of low, medium, high.',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      service_provider_legal_entity_id: t.Optional(
        t.Union([
          t.String({
            format: 'uuid',
            description: 'The UUID of the parent legal entity in the service provider tree.',
          }),
          t.Null(),
        ]),
      ),
      suffix: t.Optional(t.Union([t.String({ description: "An individual's suffix." }), t.Null()])),
      terms_of_use: t.Optional(
        t.Union([
          t.Object(
            {
              accepted_at: t.Optional(
                t.Date({
                  description:
                    'The ISO 8601 timestamp indicating when the terms of use were accepted.',
                }),
              ),
              ip_address: t.Optional(
                t.String({
                  description:
                    'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
                }),
              ),
            },
            { description: 'Acceptance of terms of use by the legal entity.' },
          ),
          t.Null(),
        ]),
      ),
      third_party_verification: t.Optional(t.Union([ThirdPartyVerificationSchema, t.Null()])),
      third_party_verifications: t.Optional(
        t.Array(ThirdPartyVerificationSchema, {
          title: 'Third Party Verfications',
          description: 'A list of third-party verifications run by external vendors.',
        }),
      ),
      ticker_symbol: t.Optional(
        t.Union([
          t.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
          t.Null(),
        ]),
      ),
      wealth_and_employment_details: t.Optional(
        t.Union([LegalEntityWealthEmploymentDetailSchema, t.Null()]),
      ),
      website: t.Optional(
        t.Union([t.String({ description: "The entity's primary website URL." }), t.Null()]),
      ),
    },
    { minProperties: 43, additionalProperties: false },
  ),
)

export const LegalEntityAssociationInlineCreateRequestSchema = t.Object({
  child_legal_entity: t.Optional(ChildLegalEntityCreateSchema),
  child_legal_entity_id: t.Optional(t.String({ description: 'The ID of the child legal entity.' })),
  ownership_percentage: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: "The child entity's ownership percentage iff they are a beneficial owner.",
      }),
      t.Null(),
    ]),
  ),
  relationship_types: t.Array(
    t.UnionEnum(['authorized_signer', 'beneficial_owner', 'control_person'], {
      description:
        'A list of relationship types for how the child entity relates to parent entity.',
      default: undefined,
    }),
  ),
  title: t.Optional(
    t.Union([
      t.String({ description: 'The job title of the child entity at the parent entity.' }),
      t.Null(),
    ]),
  ),
})

export const ConnectionLegalEntitySchema = t.Object(
  {
    connection_id: t.String({ description: 'The ID of the connection.' }),
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    legal_entity_id: t.String({ description: 'The ID of the legal entity.' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    status: t.UnionEnum(['completed', 'denied', 'failed', 'processing', 'suspended'], {
      description: 'The status of the connection legal entity.',
      default: undefined,
    }),
    updated_at: t.Date(),
    vendor_id: t.String({ description: 'The ID of the legal entity at the vendor.' }),
  },
  { minProperties: 10, additionalProperties: false },
)

export const ConnectionLegalEntityCreateRequestSchema = t.Object({
  connection_id: t.String({ description: 'The ID of the connection.' }),
  legal_entity: t.Optional(
    t.Object(
      {
        addresses: t.Optional(
          t.Array(LegalEntityAddressCreateRequestSchema, {
            description: 'A list of addresses for the entity.',
          }),
        ),
        bank_settings: t.Optional(t.Union([LegalEntityBankSettingSchema, t.Null()])),
        business_description: t.Optional(
          t.Union([t.String({ description: 'A description of the business.' }), t.Null()]),
        ),
        business_designation: t.Optional(
          t.Union([
            t.UnionEnum(['exempt_financial_institution', 'non_operating_business'], {
              description: 'Legal designation associated with the business.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        business_name: t.Optional(
          t.Union([t.String({ description: "The business's legal business name." }), t.Null()]),
        ),
        citizenship_country: t.Optional(
          t.Union([
            t.String({ description: 'The country of citizenship for an individual.' }),
            t.Null(),
          ]),
        ),
        compliance_details: t.Optional(t.Union([t.Object({}, { deprecated: true }), t.Null()])),
        connection_id: t.Optional(
          t.Union([
            t.String({
              description:
                'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
            }),
            t.Null(),
          ]),
        ),
        country_of_incorporation: t.Optional(
          t.Union([
            t.String({
              example: 'US',
              description:
                'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
            }),
            t.Null(),
          ]),
        ),
        date_formed: t.Optional(
          t.Union([t.Date({ description: "A business's formation date (YYYY-MM-DD)." }), t.Null()]),
        ),
        date_of_birth: t.Optional(
          t.Union([
            t.Date({ description: "An individual's date of birth (YYYY-MM-DD)." }),
            t.Null(),
          ]),
        ),
        documents: t.Optional(
          t.Array(
            t.Object({
              document_type: t.UnionEnum(
                [
                  'articles_of_incorporation',
                  'certificate_of_good_standing',
                  'ein_letter',
                  'generic',
                  'identification_back',
                  'identification_front',
                  'proof_of_address',
                ],
                {
                  description: 'A category given to the document, can be `null`.',
                  default: undefined,
                },
              ),
              file_data: t.String({ description: 'Base64-encoded file content for the document.' }),
              filename: t.Optional(
                t.String({ description: 'The original filename of the document.' }),
              ),
            }),
            {
              description:
                'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
            },
          ),
        ),
        doing_business_as_names: t.Optional(
          t.Array(
            t.String({
              description:
                'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
            }),
          ),
        ),
        email: t.Optional(
          t.Union([t.String({ description: "The entity's primary email." }), t.Null()]),
        ),
        expected_activity_volume: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'Monthly expected transaction volume in USD.',
            }),
            t.Null(),
          ]),
        ),
        external_id: t.Optional(
          t.Union([
            t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
            t.Null(),
          ]),
        ),
        first_name: t.Optional(
          t.Union([t.String({ description: "An individual's first name." }), t.Null()]),
        ),
        identifications: t.Optional(
          t.Array(IdentificationCreateRequestSchema, {
            description: 'A list of identifications for the legal entity.',
          }),
        ),
        industry_classifications: t.Optional(
          t.Array(LegalEntityIndustryClassificationSchema, {
            description: 'A list of industry classifications for the legal entity.',
          }),
        ),
        intended_use: t.Optional(
          t.Union([
            t.String({ description: 'A description of the intended use of the legal entity.' }),
            t.Null(),
          ]),
        ),
        last_name: t.Optional(
          t.Union([t.String({ description: "An individual's last name." }), t.Null()]),
        ),
        legal_entity_associations: t.Optional(
          t.Union([
            t.Array(LegalEntityAssociationInlineCreateRequestSchema, {
              description: 'The legal entity associations and its child legal entities.',
            }),
            t.Null(),
          ]),
        ),
        legal_entity_type: t.Optional(
          t.UnionEnum(['business', 'individual'], {
            description: 'The type of legal entity.',
            default: undefined,
          }),
        ),
        legal_structure: t.Optional(
          t.Union([
            t.UnionEnum(
              ['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'],
              { description: "The business's legal structure.", default: undefined },
            ),
            t.Null(),
          ]),
        ),
        listed_exchange: t.Optional(
          t.Union([t.String({ description: 'ISO 10383 market identifier code.' }), t.Null()]),
        ),
        metadata: t.Optional(
          t.Record(t.String(), t.String(), {
            example: { foo: 'bar', key: 'value', modern: 'treasury' },
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
          }),
        ),
        middle_name: t.Optional(
          t.Union([t.String({ description: "An individual's middle name." }), t.Null()]),
        ),
        operating_jurisdictions: t.Optional(
          t.Array(t.String(), {
            example: ['US', 'CA'],
            description:
              'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
          }),
        ),
        phone_numbers: t.Optional(
          t.Array(
            t.Object(
              {
                phone_number: t.Optional(
                  t.String({
                    description:
                      'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                  }),
                ),
              },
              { description: 'A list of phone numbers in E.164 format.' },
            ),
          ),
        ),
        politically_exposed_person: t.Optional(
          t.Union([
            t.Boolean({ description: 'Whether the individual is a politically exposed person.' }),
            t.Null(),
          ]),
        ),
        preferred_name: t.Optional(
          t.Union([t.String({ description: "An individual's preferred name." }), t.Null()]),
        ),
        prefix: t.Optional(
          t.Union([t.String({ description: "An individual's prefix." }), t.Null()]),
        ),
        primary_social_media_sites: t.Optional(
          t.Array(t.String(), { description: "A list of the entity's primary social media URLs." }),
        ),
        regulators: t.Optional(
          t.Union([
            t.Array(LegalEntityRegulatorSchema, {
              description: 'Array of regulatory bodies overseeing this institution.',
            }),
            t.Null(),
          ]),
        ),
        risk_rating: t.Optional(
          t.Union([
            t.UnionEnum(['low', 'medium', 'high'], {
              description: 'The risk rating of the legal entity. One of low, medium, high.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        service_provider_legal_entity_id: t.Optional(
          t.Union([
            t.String({
              format: 'uuid',
              description: 'The UUID of the parent legal entity in the service provider tree.',
            }),
            t.Null(),
          ]),
        ),
        suffix: t.Optional(
          t.Union([t.String({ description: "An individual's suffix." }), t.Null()]),
        ),
        terms_of_use: t.Optional(
          t.Union([
            t.Object(
              {
                accepted_at: t.Optional(
                  t.Date({
                    description:
                      'The ISO 8601 timestamp indicating when the terms of use were accepted.',
                  }),
                ),
                ip_address: t.Optional(
                  t.String({
                    description:
                      'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
                  }),
                ),
              },
              { description: 'Acceptance of terms of use by the legal entity.' },
            ),
            t.Null(),
          ]),
        ),
        third_party_verification: t.Optional(t.Union([ThirdPartyVerificationSchema, t.Null()])),
        third_party_verifications: t.Optional(
          t.Array(ThirdPartyVerificationSchema, {
            title: 'Third Party Verfications',
            description: 'A list of third-party verifications run by external vendors.',
          }),
        ),
        ticker_symbol: t.Optional(
          t.Union([
            t.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
            t.Null(),
          ]),
        ),
        wealth_and_employment_details: t.Optional(
          t.Union([LegalEntityWealthEmploymentDetailSchema, t.Null()]),
        ),
        website: t.Optional(
          t.Union([t.String({ description: "The entity's primary website URL." }), t.Null()]),
        ),
      },
      { description: 'The legal entity.' },
    ),
  ),
  legal_entity_id: t.Optional(t.String({ description: 'The ID of the legal entity.' })),
})

export const ConnectionLegalEntityUpdateRequestSchema = t.Object({
  status: t.Optional(
    t.Literal('processing', { description: 'The status of the connection legal entity.' }),
  ),
})

export const CounterpartySchema = t.Object(
  {
    accounts: t.Array(
      t.Object(
        {
          account_details: t.Optional(t.Array(AccountDetailSchema)),
          account_type: t.Optional(ExternalAccountTypeSchema),
          card_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
          contact_details: t.Optional(t.Array(ContactDetailSchema)),
          created_at: t.Optional(t.Date()),
          discarded_at: t.Optional(t.Union([t.Date(), t.Null()])),
          external_id: t.Optional(
            t.Union([
              t.String({
                description: 'An optional user-defined 180 character unique identifier.',
              }),
              t.Null(),
            ]),
          ),
          id: t.Optional(t.String({ format: 'uuid' })),
          ledger_account_id: t.Optional(
            t.Union([
              t.String({
                format: 'uuid',
                description:
                  'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
              }),
              t.Null(),
            ]),
          ),
          live_mode: t.Optional(
            t.Boolean({
              description:
                'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
            }),
          ),
          metadata: t.Optional(
            t.Record(t.String(), t.String(), {
              example: { foo: 'bar', key: 'value', modern: 'treasury' },
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
            }),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                description:
                  "A nickname for the external account. This is only for internal usage and won't affect any payments",
              }),
              t.Null(),
            ]),
          ),
          object: t.Optional(t.String()),
          party_address: t.Optional(AddressSchema),
          party_name: t.Optional(
            t.String({ description: 'The legal name of the entity which owns the account.' }),
          ),
          party_type: t.Optional(
            t.Union([
              t.UnionEnum(['business', 'individual'], {
                description: 'Either `individual` or `business`.',
                default: undefined,
              }),
              t.Null(),
            ]),
          ),
          routing_details: t.Optional(t.Array(RoutingDetailSchema)),
          updated_at: t.Optional(t.Date()),
          verification_source: t.Optional(
            t.Union([
              t.UnionEnum(['ach_prenote', 'microdeposits', 'plaid'], { default: undefined }),
              t.Null(),
            ]),
          ),
          verification_status: t.Optional(
            t.UnionEnum(['pending_verification', 'unverified', 'verified'], { default: undefined }),
          ),
        },
        { minProperties: 20, additionalProperties: false },
      ),
      { description: 'The accounts for this counterparty.' },
    ),
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    email: t.Union([
      t.String({ format: 'email', description: "The counterparty's email." }),
      t.Null(),
    ]),
    external_id: t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    legal_entity_id: t.Union([
      t.String({ format: 'uuid', description: 'The id of the legal entity.' }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    name: t.Union([
      t.String({ description: 'A human friendly name for this counterparty.' }),
      t.Null(),
    ]),
    object: t.String(),
    send_remittance_advice: t.Boolean({
      description:
        'Send an email to the counterparty whenever an associated payment order is sent to the bank.',
    }),
    updated_at: t.Date(),
    verification_status: t.String({
      description: 'The verification status of the counterparty.',
      deprecated: true,
    }),
  },
  { minProperties: 14, additionalProperties: false },
)

export const CounterpartyCollectAccountRequestSchema = t.Object({
  custom_redirect: t.Optional(
    t.String({
      format: 'uri',
      description:
        'The URL you want your customer to visit upon filling out the form. By default, they will be sent to a Modern Treasury landing page. This must be a valid HTTPS URL if set.',
    }),
  ),
  direction: t.UnionEnum(['credit', 'debit'], {
    description:
      'One of `credit` or `debit`. Use `credit` when you want to pay a counterparty. Use `debit` when you need to charge a counterparty. This field helps us send a more tailored email to your counterparties."',
    default: undefined,
  }),
  fields: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'name',
          'nameOnAccount',
          'taxpayerIdentifier',
          'accountType',
          'accountNumber',
          'ibanNumber',
          'clabeNumber',
          'walletAddress',
          'routingNumber',
          'abaWireRoutingNumber',
          'swiftCode',
          'auBsb',
          'caCpa',
          'cnaps',
          'gbSortCode',
          'inIfsc',
          'myBranchCode',
          'brCodigo',
          'routingNumberType',
          'address',
          'jpZenginCode',
          'seBankgiroClearingCode',
          'nzNationalClearingCode',
          'hkInterbankClearingCode',
          'dkInterbankClearingCode',
          'zaNationalClearingCode',
        ],
        { default: undefined },
      ),
      {
        description:
          'The list of fields you want on the form. This field is optional and if it is not set, will default to [\\"nameOnAccount\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\"]. The full list of options is [\\"name\\", \\"nameOnAccount\\", \\"taxpayerIdentifier\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\", \\"ibanNumber\\", \\"swiftCode\\"].',
      },
    ),
  ),
  send_email: t.Optional(
    t.Boolean({
      description:
        'By default, Modern Treasury will send an email to your counterparty that includes a link to the form they must fill out. However, if you would like to send the counterparty the link, you can set this parameter to `false`. The JSON body will include the link to the secure Modern Treasury form.',
    }),
  ),
})

export const CounterpartyCollectAccountResponseSchema = t.Object(
  {
    form_link: t.String({
      format: 'uri',
      description:
        'This is the link to the secure Modern Treasury form. By default, Modern Treasury will send an email to your counterparty that includes a link to this form. However, if `send_email` is passed as `false` in the body then Modern Treasury will not send the email and you can send it to the counterparty directly.',
    }),
    id: t.String({ description: 'The id of the existing counterparty.' }),
    is_resend: t.Boolean({
      description:
        'This field will be `true` if an email requesting account details has already been sent to this counterparty.',
    }),
  },
  { minProperties: 3, additionalProperties: false },
)

export const LegalEntityCreateRequestSchema = t.Object({
  addresses: t.Optional(
    t.Array(LegalEntityAddressCreateRequestSchema, {
      description: 'A list of addresses for the entity.',
    }),
  ),
  bank_settings: t.Optional(t.Union([LegalEntityBankSettingSchema, t.Null()])),
  business_description: t.Optional(
    t.Union([t.String({ description: 'A description of the business.' }), t.Null()]),
  ),
  business_designation: t.Optional(
    t.Union([
      t.UnionEnum(['exempt_financial_institution', 'non_operating_business'], {
        description: 'Legal designation associated with the business.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  business_name: t.Optional(
    t.Union([t.String({ description: "The business's legal business name." }), t.Null()]),
  ),
  citizenship_country: t.Optional(
    t.Union([t.String({ description: 'The country of citizenship for an individual.' }), t.Null()]),
  ),
  compliance_details: t.Optional(t.Union([t.Object({}, { deprecated: true }), t.Null()])),
  connection_id: t.Optional(
    t.Union([
      t.String({
        description:
          'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
      }),
      t.Null(),
    ]),
  ),
  country_of_incorporation: t.Optional(
    t.Union([
      t.String({
        example: 'US',
        description:
          'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      }),
      t.Null(),
    ]),
  ),
  date_formed: t.Optional(
    t.Union([t.Date({ description: "A business's formation date (YYYY-MM-DD)." }), t.Null()]),
  ),
  date_of_birth: t.Optional(
    t.Union([t.Date({ description: "An individual's date of birth (YYYY-MM-DD)." }), t.Null()]),
  ),
  documents: t.Optional(
    t.Array(
      t.Object({
        document_type: t.UnionEnum(
          [
            'articles_of_incorporation',
            'certificate_of_good_standing',
            'ein_letter',
            'generic',
            'identification_back',
            'identification_front',
            'proof_of_address',
          ],
          { description: 'A category given to the document, can be `null`.', default: undefined },
        ),
        file_data: t.String({ description: 'Base64-encoded file content for the document.' }),
        filename: t.Optional(t.String({ description: 'The original filename of the document.' })),
      }),
      {
        description:
          'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
      },
    ),
  ),
  doing_business_as_names: t.Optional(
    t.Array(
      t.String({
        description:
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
      }),
    ),
  ),
  email: t.Optional(t.Union([t.String({ description: "The entity's primary email." }), t.Null()])),
  expected_activity_volume: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Monthly expected transaction volume in USD.',
      }),
      t.Null(),
    ]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  first_name: t.Optional(
    t.Union([t.String({ description: "An individual's first name." }), t.Null()]),
  ),
  identifications: t.Optional(
    t.Array(IdentificationCreateRequestSchema, {
      description: 'A list of identifications for the legal entity.',
    }),
  ),
  industry_classifications: t.Optional(
    t.Array(LegalEntityIndustryClassificationSchema, {
      description: 'A list of industry classifications for the legal entity.',
    }),
  ),
  intended_use: t.Optional(
    t.Union([
      t.String({ description: 'A description of the intended use of the legal entity.' }),
      t.Null(),
    ]),
  ),
  last_name: t.Optional(
    t.Union([t.String({ description: "An individual's last name." }), t.Null()]),
  ),
  legal_entity_associations: t.Optional(
    t.Union([
      t.Array(LegalEntityAssociationInlineCreateRequestSchema, {
        description: 'The legal entity associations and its child legal entities.',
      }),
      t.Null(),
    ]),
  ),
  legal_entity_type: t.UnionEnum(['business', 'individual'], {
    description: 'The type of legal entity.',
    default: undefined,
  }),
  legal_structure: t.Optional(
    t.Union([
      t.UnionEnum(
        ['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'],
        { description: "The business's legal structure.", default: undefined },
      ),
      t.Null(),
    ]),
  ),
  listed_exchange: t.Optional(
    t.Union([t.String({ description: 'ISO 10383 market identifier code.' }), t.Null()]),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  middle_name: t.Optional(
    t.Union([t.String({ description: "An individual's middle name." }), t.Null()]),
  ),
  operating_jurisdictions: t.Optional(
    t.Array(t.String(), {
      example: ['US', 'CA'],
      description:
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
    }),
  ),
  phone_numbers: t.Optional(
    t.Array(
      t.Object(
        {
          phone_number: t.Optional(
            t.String({
              description:
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            }),
          ),
        },
        { description: 'A list of phone numbers in E.164 format.' },
      ),
    ),
  ),
  politically_exposed_person: t.Optional(
    t.Union([
      t.Boolean({ description: 'Whether the individual is a politically exposed person.' }),
      t.Null(),
    ]),
  ),
  preferred_name: t.Optional(
    t.Union([t.String({ description: "An individual's preferred name." }), t.Null()]),
  ),
  prefix: t.Optional(t.Union([t.String({ description: "An individual's prefix." }), t.Null()])),
  primary_social_media_sites: t.Optional(
    t.Array(t.String(), { description: "A list of the entity's primary social media URLs." }),
  ),
  regulators: t.Optional(
    t.Union([
      t.Array(LegalEntityRegulatorSchema, {
        description: 'Array of regulatory bodies overseeing this institution.',
      }),
      t.Null(),
    ]),
  ),
  risk_rating: t.Optional(
    t.Union([
      t.UnionEnum(['low', 'medium', 'high'], {
        description: 'The risk rating of the legal entity. One of low, medium, high.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  service_provider_legal_entity_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'The UUID of the parent legal entity in the service provider tree.',
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(
    t.Literal('draft', {
      description:
        "Set to draft to create the legal entity as a draft. Omit to create it as pending. Inline child legal entities take the parent's status.",
    }),
  ),
  suffix: t.Optional(t.Union([t.String({ description: "An individual's suffix." }), t.Null()])),
  terms_of_use: t.Optional(
    t.Union([
      t.Object(
        {
          accepted_at: t.Optional(
            t.Date({
              description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
            }),
          ),
          ip_address: t.Optional(
            t.String({
              description:
                'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
            }),
          ),
        },
        { description: 'Acceptance of terms of use by the legal entity.' },
      ),
      t.Null(),
    ]),
  ),
  third_party_verification: t.Optional(t.Union([ThirdPartyVerificationSchema, t.Null()])),
  third_party_verifications: t.Optional(
    t.Array(ThirdPartyVerificationSchema, {
      title: 'Third Party Verfications',
      description: 'A list of third-party verifications run by external vendors.',
    }),
  ),
  ticker_symbol: t.Optional(
    t.Union([
      t.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
      t.Null(),
    ]),
  ),
  wealth_and_employment_details: t.Optional(
    t.Union([LegalEntityWealthEmploymentDetailSchema, t.Null()]),
  ),
  website: t.Optional(
    t.Union([t.String({ description: "The entity's primary website URL." }), t.Null()]),
  ),
})

export const CounterpartyCreateRequestSchema = t.Object({
  accounts: t.Optional(
    t.Array(
      t.Object({
        account_details: t.Optional(
          t.Array(
            t.Object({
              account_number: t.String(),
              account_number_type: t.Optional(
                t.UnionEnum(
                  [
                    'arbitrum_address',
                    'au_number',
                    'avalanche_address',
                    'base_address',
                    'card_token',
                    'clabe',
                    'ethereum_address',
                    'hk_number',
                    'iban',
                    'id_number',
                    'nz_number',
                    'other',
                    'polygon_address',
                    'sg_number',
                    'solana_address',
                  ],
                  { default: undefined },
                ),
              ),
            }),
          ),
        ),
        account_type: t.Optional(ExternalAccountTypeSchema),
        contact_details: t.Optional(t.Array(ContactDetailCreateRequestSchema)),
        external_id: t.Optional(
          t.Union([
            t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
            t.Null(),
          ]),
        ),
        ledger_account: t.Optional(LedgerAccountCreateRequestSchema),
        metadata: t.Optional(
          t.Record(t.String(), t.String(), {
            example: { foo: 'bar', key: 'value', modern: 'treasury' },
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
          }),
        ),
        name: t.Optional(
          t.Union([
            t.String({
              description:
                "A nickname for the external account. This is only for internal usage and won't affect any payments",
            }),
            t.Null(),
          ]),
        ),
        party_address: t.Optional(AddressRequestSchema),
        party_identifier: t.Optional(t.String()),
        party_name: t.Optional(
          t.String({
            description:
              "If this value isn't provided, it will be inherited from the counterparty's name.",
          }),
        ),
        party_type: t.Optional(
          t.Union([
            t.UnionEnum(['business', 'individual'], {
              description: 'Either `individual` or `business`.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        plaid_processor_token: t.Optional(
          t.String({
            description:
              "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
          }),
        ),
        routing_details: t.Optional(
          t.Array(
            t.Object({
              payment_type: t.Optional(
                t.UnionEnum(
                  [
                    'ach',
                    'au_becs',
                    'bacs',
                    'book',
                    'card',
                    'chats',
                    'check',
                    'cross_border',
                    'dk_nets',
                    'eft',
                    'gb_fps',
                    'masav',
                    'mx_ccen',
                    'neft',
                    'nics',
                    'nz_becs',
                    'pl_elixir',
                    'rtp',
                    'se_bankgirot',
                    'sepa',
                    'sg_giro',
                    'sic',
                    'stablecoin',
                    'wire',
                    'zengin',
                  ],
                  { default: undefined },
                ),
              ),
              routing_number: t.String(),
              routing_number_type: t.UnionEnum(
                [
                  'aba',
                  'au_bsb',
                  'br_codigo',
                  'ca_cpa',
                  'chips',
                  'cnaps',
                  'dk_interbank_clearing_code',
                  'gb_sort_code',
                  'hk_interbank_clearing_code',
                  'il_bank_code',
                  'in_ifsc',
                  'jp_zengin_code',
                  'my_branch_code',
                  'mx_bank_identifier',
                  'nz_national_clearing_code',
                  'pl_national_clearing_code',
                  'se_bankgiro_clearing_code',
                  'sg_interbank_clearing_code',
                  'swift',
                  'vasp',
                  'za_national_clearing_code',
                ],
                { default: undefined },
              ),
            }),
          ),
        ),
      }),
      { description: 'The accounts for this counterparty.' },
    ),
  ),
  email: t.Optional(
    t.Union([t.String({ format: 'email', description: "The counterparty's email." }), t.Null()]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  legal_entity: t.Optional(LegalEntityCreateRequestSchema),
  legal_entity_id: t.Optional(
    t.Union([t.String({ format: 'uuid', description: 'The id of the legal entity.' }), t.Null()]),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: t.Union([
    t.String({ description: 'A human friendly name for this counterparty.' }),
    t.Null(),
  ]),
  send_remittance_advice: t.Optional(
    t.Boolean({
      description:
        'Send an email to the counterparty whenever an associated payment order is sent to the bank.',
    }),
  ),
  taxpayer_identifier: t.Optional(t.String({ description: 'Either a valid SSN or EIN.' })),
  verification_status: t.Optional(
    t.String({ description: 'The verification status of the counterparty.', deprecated: true }),
  ),
})

export const CounterpartyUpdateRequestSchema = t.Object({
  email: t.Optional(
    t.String({ format: 'email', description: 'A new email for the counterparty.' }),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  legal_entity_id: t.Optional(
    t.Union([t.String({ format: 'uuid', description: 'The id of the legal entity.' }), t.Null()]),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    }),
  ),
  name: t.Optional(
    t.String({ description: 'A new name for the counterparty. Will only update if passed.' }),
  ),
  send_remittance_advice: t.Optional(
    t.Boolean({
      description:
        'If this is `true`, Modern Treasury will send an email to the counterparty whenever an associated payment order is sent to the bank.',
    }),
  ),
  taxpayer_identifier: t.Optional(t.String({ description: 'Either a valid SSN or EIN.' })),
})

export const CurrentLedgerAccountBalanceStateSchema = t.Object(
  {
    balances: LedgerBalancesSchema,
    ledger_account_lock_version: t.Integer({
      maximum: 9007199254740991,
      description: 'The current lock version of the ledger account.',
    }),
    triggered: t.Boolean({
      description:
        "If `true`, the ledger account's balances satisfy the `alert_condition` at this lock version.",
    }),
  },
  { minProperties: 3, additionalProperties: false },
)

export const DocumentCreateRequestSchema = t.Object({
  document_type: t.Optional(
    t.String({ description: 'A category given to the document, can be `null`.' }),
  ),
  documentable_id: t.Optional(
    t.String({ description: 'The unique identifier for the associated object.' }),
  ),
  documentable_type: t.Optional(
    t.UnionEnum(
      [
        'connection',
        'counterparty',
        'expected_payment',
        'identification',
        'incoming_payment_detail',
        'internal_account',
        'legal_entity',
        'payment_order',
        'return',
        'transaction',
      ],
      { default: undefined },
    ),
  ),
  file: t.File(),
})

export const EmbeddableFlowSchema = t.Object(
  {
    client_token: t.String(),
    created_at: t.Date(),
    expires_at: t.Date(),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    options: t.Union([
      t.Object(
        { legal_entity_id: t.String({ format: 'uuid' }), type: t.Literal('individual') },
        { additionalProperties: false },
      ),
      t.Object(
        {
          counterparty_id: t.Union([t.String({ format: 'uuid' }), t.Null()]),
          external_account_id: t.Union([t.String({ format: 'uuid' }), t.Null()]),
          payment_types: t.Array(t.String()),
          receiving_countries: t.Array(t.String()),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          amount: t.Integer({ maximum: 9007199254740991 }),
          counterparty_id: t.Union([t.String({ format: 'uuid' }), t.Null()]),
          currency: t.String(),
          direction: t.UnionEnum(['credit', 'debit'], { default: undefined }),
          due_date: t.Union([t.Date(), t.Null()]),
          effective_date_selection_enabled: t.Boolean(),
          existing_external_accounts_filter: t.Union([t.Literal('verified'), t.Null()]),
          external_account_collection: t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
          originating_account_id: t.String({ format: 'uuid' }),
          payment_order_id: t.Union([t.String({ format: 'uuid' }), t.Null()]),
          receiving_account_id: t.Union([t.String({ format: 'uuid' }), t.Null()]),
          selected_effective_date: t.Union([t.Date(), t.Null()]),
        },
        { additionalProperties: false },
      ),
    ]),
    status: t.UnionEnum(['cancelled', 'completed', 'expired', 'pending'], {
      description: 'The current status of the underlying flow.',
      default: undefined,
    }),
    template: t.UnionEnum(['legal_entity_onboarding', 'account_collection', 'payment'], {
      default: undefined,
    }),
    updated_at: t.Date(),
  },
  { minProperties: 10, maxProperties: 10, additionalProperties: false },
)

export const PaymentFlowCreateRequestSchema = t.Object({
  amount: t.Integer({
    maximum: 9007199254740991,
    description:
      "Required. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
  }),
  counterparty_id: t.String({
    format: 'uuid',
    description:
      'Required. The ID of a counterparty associated with the payment. As part of the payment workflow an external account will be associated with this model.',
  }),
  currency: t.String({ description: 'Required. The currency of the payment.' }),
  direction: t.UnionEnum(['credit', 'debit'], {
    description:
      "Required. Describes the direction money is flowing in the transaction. Can only be `debit`. A `debit` pulls money from someone else's account to your own.",
    default: undefined,
  }),
  due_date: t.Optional(
    t.Date({
      description:
        'Optional. Can only be passed in when `effective_date_selection_enabled` is `true`. When set, the due date is shown to your end-user in the pre-built UI as they are selecting a payment `effective_date`.',
    }),
  ),
  originating_account_id: t.String({
    format: 'uuid',
    description: "Required. The ID of one of your organization's internal accounts.",
  }),
})

export const EmbeddableFlowCreateRequestSchema = t.Object(
  {
    options: t.Union(
      [
        AccountCollectionFlowCreateRequestSchema,
        PaymentFlowCreateRequestSchema,
        t.Object({ type: t.Literal('individual') }, { additionalProperties: false }),
      ],
      { description: "The parameters for the selected template's flow." },
    ),
    template: t.UnionEnum(['legal_entity_onboarding', 'account_collection', 'payment'], {
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const EmbeddableFlowUpdateRequestSchema = t.Object(
  {
    status: t.Literal('cancelled', {
      description:
        'The updated status of the flow. Can only be used to mark the flow as `cancelled`.',
    }),
  },
  { additionalProperties: false },
)

export const ErrorMessageSchema = t.Object({
  errors: t.Object({
    code: t.Optional(
      t.UnionEnum(
        [
          'parameter_invalid',
          'parameter_missing',
          'resource_not_found',
          'not_found',
          'forbidden',
          'invalid_ip',
          'invalid_key',
          'header_invalid',
          'expired_key',
          'conflict',
          'too_many_requests',
        ],
        { default: undefined },
      ),
    ),
    message: t.Optional(t.String()),
    parameter: t.Optional(t.String()),
  }),
})

export const EventSchema = t.Object(
  {
    created_at: t.Date(),
    data: t.Object({}, { description: 'The body of the event.' }),
    entity_id: t.String({ format: 'uuid', description: 'The ID of the entity for the event.' }),
    event_name: t.String({ description: 'The name of the event.' }),
    event_time: t.Date({ description: 'The time of the event.' }),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    resource: t.String({ description: 'The type of resource for the event.' }),
    updated_at: t.Date(),
  },
  { minProperties: 10, additionalProperties: false },
)

export const ExternalAccountSchema = t.Object(
  {
    account_details: t.Array(AccountDetailSchema),
    account_type: ExternalAccountTypeSchema,
    card_id: t.Union([t.String({ format: 'uuid' }), t.Null()]),
    contact_details: t.Array(ContactDetailSchema),
    counterparty_id: t.Union([t.String({ format: 'uuid' }), t.Null()]),
    created_at: t.Date(),
    discarded_at: t.Union([t.Date(), t.Null()]),
    external_id: t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    ledger_account_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    name: t.Union([
      t.String({
        description:
          "A nickname for the external account. This is only for internal usage and won't affect any payments",
      }),
      t.Null(),
    ]),
    object: t.String(),
    party_address: AddressSchema,
    party_name: t.String({ description: 'The legal name of the entity which owns the account.' }),
    party_type: t.Union([
      t.UnionEnum(['business', 'individual'], {
        description: 'Either `individual` or `business`.',
        default: undefined,
      }),
      t.Null(),
    ]),
    routing_details: t.Array(RoutingDetailSchema),
    updated_at: t.Date(),
    verification_source: t.Union([
      t.UnionEnum(['ach_prenote', 'microdeposits', 'plaid'], { default: undefined }),
      t.Null(),
    ]),
    verification_status: t.UnionEnum(['pending_verification', 'unverified', 'verified'], {
      default: undefined,
    }),
  },
  { minProperties: 21, additionalProperties: false },
)

export const ExternalAccountCompleteVerificationRequestSchema = t.Object({
  amounts: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { maxItems: 2, example: [2, 4] }),
  ),
})

export const ExternalAccountCreateRequestSchema = t.Object({
  account_details: t.Optional(
    t.Array(
      t.Object({
        account_number: t.String(),
        account_number_type: t.Optional(
          t.UnionEnum(
            [
              'arbitrum_address',
              'au_number',
              'avalanche_address',
              'base_address',
              'card_token',
              'clabe',
              'ethereum_address',
              'hk_number',
              'iban',
              'id_number',
              'nz_number',
              'other',
              'polygon_address',
              'sg_number',
              'solana_address',
            ],
            { default: undefined },
          ),
        ),
      }),
    ),
  ),
  account_type: t.Optional(ExternalAccountTypeSchema),
  contact_details: t.Optional(t.Array(ContactDetailCreateRequestSchema)),
  counterparty_id: t.Union([t.String({ format: 'uuid' }), t.Null()]),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  ledger_account: t.Optional(LedgerAccountCreateRequestSchema),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: t.Optional(
    t.Union([
      t.String({
        description:
          "A nickname for the external account. This is only for internal usage and won't affect any payments",
      }),
      t.Null(),
    ]),
  ),
  party_address: t.Optional(AddressRequestSchema),
  party_identifier: t.Optional(t.String()),
  party_name: t.Optional(
    t.String({
      description:
        "If this value isn't provided, it will be inherited from the counterparty's name.",
    }),
  ),
  party_type: t.Optional(
    t.Union([
      t.UnionEnum(['business', 'individual'], {
        description: 'Either `individual` or `business`.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  plaid_processor_token: t.Optional(
    t.String({
      description:
        "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
    }),
  ),
  routing_details: t.Optional(
    t.Array(
      t.Object({
        payment_type: t.Optional(
          t.UnionEnum(
            [
              'ach',
              'au_becs',
              'bacs',
              'book',
              'card',
              'chats',
              'check',
              'cross_border',
              'dk_nets',
              'eft',
              'gb_fps',
              'masav',
              'mx_ccen',
              'neft',
              'nics',
              'nz_becs',
              'pl_elixir',
              'rtp',
              'se_bankgirot',
              'sepa',
              'sg_giro',
              'sic',
              'stablecoin',
              'wire',
              'zengin',
            ],
            { default: undefined },
          ),
        ),
        routing_number: t.String(),
        routing_number_type: t.UnionEnum(
          [
            'aba',
            'au_bsb',
            'br_codigo',
            'ca_cpa',
            'chips',
            'cnaps',
            'dk_interbank_clearing_code',
            'gb_sort_code',
            'hk_interbank_clearing_code',
            'il_bank_code',
            'in_ifsc',
            'jp_zengin_code',
            'my_branch_code',
            'mx_bank_identifier',
            'nz_national_clearing_code',
            'pl_national_clearing_code',
            'se_bankgiro_clearing_code',
            'sg_interbank_clearing_code',
            'swift',
            'vasp',
            'za_national_clearing_code',
          ],
          { default: undefined },
        ),
      }),
    ),
  ),
})

export const ExternalAccountUpdateRequestSchema = t.Object({
  account_type: t.Optional(ExternalAccountTypeSchema),
  counterparty_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    }),
  ),
  name: t.Optional(
    t.Union([
      t.String({
        description:
          "A nickname for the external account. This is only for internal usage and won't affect any payments",
      }),
      t.Null(),
    ]),
  ),
  party_address: t.Optional(t.Union([AddressRequestSchema, t.Null()])),
  party_name: t.Optional(
    t.String({
      description:
        "If this value isn't provided, it will be inherited from the counterparty's name.",
    }),
  ),
  party_type: t.Optional(
    t.Union([
      t.UnionEnum(['business', 'individual'], {
        description: 'Either `individual` or `business`.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
})

export const ExternalAccountVerificationAttemptSchema = t.Object(
  {
    created_at: t.Date(),
    external_account_id: t.String({
      format: 'uuid',
      description: 'The ID of the external account.',
    }),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    originating_account_id: t.String({
      format: 'uuid',
      description: 'The ID of the internal account where the micro-deposits originate from.',
    }),
    payment_type: t.UnionEnum(
      [
        'ach',
        'au_becs',
        'bacs',
        'book',
        'card',
        'chats',
        'check',
        'cross_border',
        'dk_nets',
        'eft',
        'gb_fps',
        'masav',
        'mx_ccen',
        'neft',
        'nics',
        'nz_becs',
        'pl_elixir',
        'rtp',
        'se_bankgirot',
        'sepa',
        'sg_giro',
        'sic',
        'stablecoin',
        'wire',
        'zengin',
      ],
      {
        description:
          'The type of payment that can be made to this account. Can be `ach`, `eft`, or `rtp`.',
        default: undefined,
      },
    ),
    priority: t.Union([
      t.UnionEnum(['high', 'normal'], {
        description: 'The priority of the payment. Can be `normal` or `high`.',
        default: undefined,
      }),
      t.Null(),
    ]),
    status: t.UnionEnum(['cancelled', 'failed', 'pending_verification', 'verified'], {
      description:
        'The status of the verification attempt. Can be `pending_verification`, `verified`, `failed`, or `cancelled`.',
      default: undefined,
    }),
    updated_at: t.Date(),
  },
  { minProperties: 10, additionalProperties: false },
)

export const ExternalAccountVerifyRequestSchema = t.Object({
  currency: t.Optional(CurrencySchema),
  fallback_type: t.Optional(
    t.Literal('ach', {
      description:
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (payment_type=rtp and fallback_type=ach)',
    }),
  ),
  originating_account_id: t.String({
    format: 'uuid',
    description:
      'The ID of the internal account where the micro-deposits originate from. Both credit and debit capabilities must be enabled.',
  }),
  payment_type: t.UnionEnum(
    [
      'ach',
      'au_becs',
      'bacs',
      'book',
      'card',
      'chats',
      'check',
      'cross_border',
      'dk_nets',
      'eft',
      'gb_fps',
      'masav',
      'mx_ccen',
      'neft',
      'nics',
      'nz_becs',
      'pl_elixir',
      'rtp',
      'se_bankgirot',
      'sepa',
      'sg_giro',
      'sic',
      'stablecoin',
      'wire',
      'zengin',
    ],
    { description: 'Can be `ach`, `eft`, or `rtp`.', default: undefined },
  ),
  priority: t.Optional(
    t.UnionEnum(['high', 'normal'], {
      description:
        'Either `normal` or `high`. For ACH payments, `high` represents a same-day ACH transfer. This will apply to both `payment_type` and `fallback_type`.',
      default: undefined,
    }),
  ),
})

export const ForeignExchangeQuoteSchema = t.Object(
  {
    created_at: t.Date(),
    effective_at: t.Date({ description: 'The timestamp until when the quoted rate is valid.' }),
    expires_at: t.Date({ description: 'The timestamp until which the quote must be booked by.' }),
    foreign_exchange_indicator: t.String({
      description:
        'Either `fixed_to_variable` if the `base_amount` was specified, or `variable_to_fixed` if the `target_amount` was specified when requesting the quote.',
    }),
    foreign_exchange_rate: ForeignExchangeRateSchema,
    id: t.String({ format: 'uuid' }),
    internal_account_id: t.String({
      format: 'uuid',
      description: 'The ID for the `InternalAccount` this quote is associated with.',
    }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    updated_at: t.Date(),
    vendor_id: t.Optional(t.String({ description: 'This vendor assigned ID for this quote.' })),
  },
  { additionalProperties: false },
)

export const ForeignExchangeQuoteCreateRequestSchema = t.Object(
  {
    base_amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount.',
      }),
    ),
    base_currency: t.Optional(CurrencySchema),
    effective_at: t.Optional(
      t.Date({ description: 'The timestamp until when the quoted rate is valid.' }),
    ),
    internal_account_id: t.String({
      format: 'uuid',
      description: 'The ID for the `InternalAccount` this quote is associated with.',
    }),
    target_amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Amount in the lowest denomination of the `target_currency`, often called the "buy" amount.',
      }),
    ),
    target_currency: CurrencySchema,
  },
  { additionalProperties: false },
)

export const IdentificationUpdateRequestSchema = t.Object({
  expiration_date: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date when the Identification is no longer considered valid by the issuing authority.',
      }),
      t.Null(),
    ]),
  ),
  id_number: t.Optional(t.String({ description: 'The ID number of identification document.' })),
  id_type: t.Optional(
    t.UnionEnum(
      [
        'ad_nrt',
        'ae_eid',
        'ae_trn',
        'ag_tin',
        'ai_tin',
        'al_nid',
        'al_nipt',
        'am_tin',
        'ao_nif',
        'ar_cuil',
        'ar_cuit',
        'at_atin',
        'at_vat',
        'au_abn',
        'au_tfn',
        'aw_tin',
        'az_pin',
        'bb_tin',
        'bd_tin',
        'be_ent',
        'be_nrn',
        'bf_ifu',
        'bg_egn',
        'bh_cpr',
        'bh_vat',
        'bj_ifu',
        'bo_nit',
        'br_cnpj',
        'br_cpf',
        'bs_tin',
        'bt_bin',
        'bw_tin',
        'bz_tin',
        'ca_bn',
        'ca_sin',
        'ch_ahv',
        'ch_uid',
        'ci_ncc',
        'cl_run',
        'cl_rut',
        'cm_niu',
        'co_cedulas',
        'co_nit',
        'cr_cpf',
        'cw_crib',
        'cy_tin',
        'cz_ico',
        'cz_rc',
        'de_stid',
        'de_stnr',
        'de_vat',
        'dk_cpr',
        'dk_cvr',
        'dm_tin',
        'do_cedula',
        'do_rnc',
        'drivers_license',
        'ec_ruc',
        'ee_ik',
        'ee_rk',
        'es_nie',
        'es_nif',
        'fi_hetu',
        'fi_ytj',
        'fj_tin',
        'fo_ptal',
        'fr_nif',
        'fr_siren',
        'fr_vat',
        'gb_nino',
        'gb_utr',
        'gb_vat',
        'gd_tin',
        'ge_ic',
        'ge_pn',
        'ge_tin',
        'generic_international',
        'gg_sin',
        'gh_pin',
        'gh_tin',
        'gi_trn',
        'gl_cpr',
        'gl_ger',
        'gm_tin',
        'gr_vat',
        'gt_nit',
        'hk_brn',
        'hk_hkid',
        'hn_id',
        'hn_rtn',
        'hr_oib',
        'hu_adj',
        'hu_anum',
        'id_nik',
        'id_npwp',
        'ie_pps',
        'ie_trn',
        'il_cn',
        'il_pin',
        'im_trn',
        'in_lei',
        'is_knt',
        'it_cf',
        'it_piva',
        'je_ssn',
        'je_tin',
        'jm_trn',
        'jo_tin',
        'jp_hb',
        'jp_mn',
        'ke_pin',
        'kg_pin',
        'kn_tin',
        'kr_brn',
        'kr_crn',
        'kr_rrn',
        'kw_cid',
        'kz_bin',
        'kz_iin',
        'la_tin',
        'lc_tin',
        'li_peid',
        'lk_tin',
        'ls_tin',
        'lt_ak',
        'lt_jak',
        'lu_mtc',
        'lu_vat',
        'lv_pk',
        'lv_rn',
        'md_idnp',
        'me_jmbg',
        'me_pib',
        'mg_nif',
        'mh_ssn',
        'mo_bir',
        'mo_tin_b',
        'mo_tin_i',
        'mr_nif',
        'mt_tin',
        'mt_vat',
        'mu_tan',
        'mw_tpin',
        'mx_curp',
        'mx_ine',
        'mx_rfc',
        'my_npc',
        'my_nric',
        'my_tin_b',
        'mz_nuit',
        'na_tin',
        'national_id',
        'nl_bsn',
        'nl_btw',
        'nl_rsin',
        'no_fdn',
        'no_mva',
        'no_orgnr',
        'nr_tin',
        'nz_ird',
        'om_cid',
        'pa_cedula',
        'pa_ruc',
        'passport',
        'pe_ruc',
        'pg_tin',
        'ph_tin',
        'pl_nip',
        'pl_pesel',
        'pt_nif',
        'py_ruc',
        'qa_qid',
        'qa_tin',
        'ro_cnp',
        'ro_cui',
        'rw_tin',
        'sa_tin',
        'sa_vat',
        'se_orgnr',
        'se_pnmr',
        'sg_fin',
        'sg_nric',
        'sg_uen',
        'si_dav',
        'si_tin',
        'sk_ico',
        'sk_rc',
        'sl_tin',
        'sm_ssi',
        'sz_tin',
        'tg_nif',
        'th_jid',
        'th_pin',
        'tj_inn',
        'to_tin',
        'tr_tckn',
        'tt_bir',
        'tw_nric',
        'tw_ubn',
        'ug_tin',
        'us_ein',
        'us_itin',
        'us_ssn',
        'uy_rut',
        'uz_inn',
        'uz_pin',
        'vn_tin',
        'za_trn',
        'za_vat',
        'zm_tpin',
      ],
      { description: 'The type of ID number.', default: undefined },
    ),
  ),
  issuing_country: t.Optional(
    t.Union([
      t.String({
        description:
          'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
      }),
      t.Null(),
    ]),
  ),
  issuing_region: t.Optional(
    t.Union([
      t.String({ description: 'The region in which the identifcation was issued.' }),
      t.Null(),
    ]),
  ),
})

export const IncomingPaymentDetailSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    as_of_date: t.Date({
      description: 'The date on which the corresponding transaction will occur.',
    }),
    created_at: t.Date(),
    currency: CurrencySchema,
    data: t.Object(
      {},
      {
        description:
          'The raw data from the payment pre-notification file that we get from the bank.',
      },
    ),
    direction: t.UnionEnum(['credit', 'debit'], {
      description: 'One of `credit` or `debit`.',
      default: undefined,
    }),
    failure_reason: t.Union([
      t.String({ description: 'The reason the incoming payment detail failed, or `null`.' }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    internal_account_id: t.String({
      format: 'uuid',
      description:
        'The ID of the Internal Account for the incoming payment detail. This is always present.',
    }),
    ledger_transaction_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of the ledger transaction linked to the incoming payment detail or `null`.',
      }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    originating_account_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The account number of the originating account for the incoming payment detail.',
        }),
        t.Null(),
      ]),
    ),
    originating_account_number_safe: t.Union([
      t.String({
        description:
          'The last 4 digits of the originating account_number for the incoming payment detail.',
      }),
      t.Null(),
    ]),
    originating_account_number_type: t.Union([
      t.UnionEnum(
        [
          'arbitrum_address',
          'au_number',
          'avalanche_address',
          'base_address',
          'card_token',
          'clabe',
          'ethereum_address',
          'hk_number',
          'iban',
          'id_number',
          'nz_number',
          'other',
          'polygon_address',
          'sg_number',
          'solana_address',
        ],
        {
          description:
            'The type of the originating account number for the incoming payment detail.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    originating_party_address: t.Optional(t.Union([AddressSchema, t.Null()])),
    originating_party_name: t.Optional(
      t.Union([
        t.String({
          description: 'The name of the originating party for the incoming payment detail.',
        }),
        t.Null(),
      ]),
    ),
    originating_party_vendor_identifier: t.Optional(
      t.Union([
        t.String({
          description:
            'The vendor-assigned identifier for the originating party of the incoming payment detail, or `null`.',
        }),
        t.Null(),
      ]),
    ),
    originating_routing_number: t.Union([
      t.String({
        description:
          'The routing number of the originating account for the incoming payment detail.',
      }),
      t.Null(),
    ]),
    originating_routing_number_type: t.Union([
      t.UnionEnum(
        [
          'aba',
          'au_bsb',
          'br_codigo',
          'ca_cpa',
          'chips',
          'cnaps',
          'dk_interbank_clearing_code',
          'gb_sort_code',
          'hk_interbank_clearing_code',
          'il_bank_code',
          'in_ifsc',
          'jp_zengin_code',
          'mx_bank_identifier',
          'my_branch_code',
          'nz_national_clearing_code',
          'pl_national_clearing_code',
          'se_bankgiro_clearing_code',
          'sg_interbank_clearing_code',
          'swift',
          'vasp',
          'za_national_clearing_code',
        ],
        {
          description:
            'The type of the originating routing number for the incoming payment detail.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    receiving_account_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The account number of the receiving account for the incoming payment detail, or `null`.',
        }),
        t.Null(),
      ]),
    ),
    receiving_account_number_safe: t.Optional(
      t.Union([
        t.String({
          description:
            'The last 4 digits of the receiving account number for the incoming payment detail, or `null`.',
        }),
        t.Null(),
      ]),
    ),
    reconciliation_status: t.UnionEnum(['unreconciled', 'tentatively_reconciled', 'reconciled'], {
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
      default: undefined,
    }),
    status: t.UnionEnum(['completed', 'failed', 'held', 'pending', 'returned'], {
      description:
        'The current status of the incoming payment order. One of `pending`, `completed`, `returned`, `failed`, or `held`.',
      default: undefined,
    }),
    subtype: t.Union([
      t.String({
        description:
          'An additional layer of classification for the type of incoming payment detail. For example, a `type` of `stablecoin` may have a `subtype` of `ethereum` or `solana`.',
      }),
      t.Null(),
    ]),
    transaction_id: t.Union([
      t.String({ format: 'uuid', description: 'The ID of the reconciled Transaction or `null`.' }),
      t.Null(),
    ]),
    transaction_line_item_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the reconciled Transaction Line Item or `null`.',
      }),
      t.Null(),
    ]),
    type: t.UnionEnum(
      [
        'ach',
        'au_becs',
        'bacs',
        'book',
        'check',
        'eft',
        'neft',
        'nz_becs',
        'rtp',
        'sepa',
        'stablecoin',
        'wire',
        'zengin',
      ],
      {
        description: 'One of: `ach`, `book`, `check`, `eft`, `rtp`, `sepa`, or `wire`.',
        default: undefined,
      },
    ),
    updated_at: t.Date(),
    vendor_id: t.Union([
      t.String({ format: 'uuid', description: 'The identifier of the vendor bank.' }),
      t.Null(),
    ]),
    virtual_account: t.Union([VirtualAccountSchema, t.Null()]),
    virtual_account_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'If the incoming payment detail is in a virtual account, the ID of the Virtual Account.',
      }),
      t.Null(),
    ]),
  },
  { minProperties: 27, additionalProperties: false },
)

export const IncomingPaymentDetailCreateRequestSchema = t.Object({
  amount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
  ),
  as_of_date: t.Optional(t.Union([t.Date({ description: 'Defaults to today.' }), t.Null()])),
  currency: t.Optional(t.Union([CurrencySchema, t.Null()])),
  data: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'An object passed through to the simulated IPD that could reflect what a vendor would pass. For `type: check` with `subtype: lockbox` (sandbox Modern Treasury payment accounts only), `data` must include `payor_name`, otherwise the request returns 422.',
        },
      ),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'Defaults to a random description.' }), t.Null()]),
  ),
  direction: t.Optional(
    t.UnionEnum(['credit', 'debit'], {
      description: 'One of `credit`, `debit`.',
      default: undefined,
    }),
  ),
  internal_account_id: t.Optional(
    t.String({ format: 'uuid', description: 'The ID of one of your internal accounts.' }),
  ),
  subtype: t.Optional(
    t.Union([
      t.String({
        description:
          'An additional layer of classification for the type of incoming payment detail, e.g. `ethereum` for a `stablecoin` type. For `type: check`, `subtype: lockbox` simulates a lockbox check deposit.',
      }),
      t.Null(),
    ]),
  ),
  type: t.UnionEnum(
    [
      'ach',
      'au_becs',
      'bacs',
      'book',
      'check',
      'eft',
      'neft',
      'nz_becs',
      'rtp',
      'sepa',
      'stablecoin',
      'wire',
      'zengin',
    ],
    { description: 'One of `ach`, `wire`, `check`.', default: undefined },
  ),
  virtual_account_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description:
          'An optional parameter to associate the incoming payment detail to a virtual account.',
      }),
      t.Null(),
    ]),
  ),
})

export const IncomingPaymentDetailUpdateRequestSchema = t.Object({
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    }),
  ),
})

export const InternalAccountCreateRequestSchema = t.Object({
  account_capabilities: t.Optional(
    t.Array(AccountCapabilitySchema, {
      description:
        'An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them.',
    }),
  ),
  account_type: t.Optional(
    t.UnionEnum(
      [
        'cash',
        'checking',
        'general_ledger',
        'loan',
        'non_resident',
        'other',
        'overdraft',
        'savings',
      ],
      {
        example: 'checking',
        description:
          'The account type, used to provision the appropriate account at the financial institution.',
        default: undefined,
      },
    ),
  ),
  allowed_ach_debit_company_ids: t.Optional(
    t.Union([
      t.Array(t.String({ minLength: 1, maxLength: 10 }), {
        description:
          'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
      }),
      t.Null(),
    ]),
  ),
  connection_id: t.Optional(
    t.String({
      description:
        'The identifier of the financial institution the account belongs to. If not provided, defaults to the default connection, or the sole connection if only one exists.',
    }),
  ),
  counterparty_id: t.Optional(
    t.String({ description: 'The Counterparty associated to this account.' }),
  ),
  currency: t.UnionEnum(['USD', 'CAD', 'USDC', 'USDT', 'PYUSD', 'USDG'], {
    example: 'USD',
    description: 'The currency of the internal account. Supports fiat and stablecoin currencies.',
    default: undefined,
  }),
  debitable: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection.',
      }),
      t.Null(),
    ]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  legal_entity_id: t.Optional(
    t.String({ description: 'The LegalEntity associated to this account.' }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: t.String({ description: 'The nickname of the account.' }),
  parent_account_id: t.Optional(
    t.String({ description: 'The parent internal account of this new account.' }),
  ),
  party_address: t.Optional(
    t.Object(
      {
        country: t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
        line1: t.String(),
        line2: t.Optional(t.String()),
        locality: t.String({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        postal_code: t.String({ description: 'The postal code of the address.' }),
        region: t.String({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
      },
      { description: 'The address associated with the owner or null.' },
    ),
  ),
  party_name: t.Optional(
    t.Union([
      t.String({ description: 'The legal name of the entity which owns the account.' }),
      t.Null(),
    ]),
  ),
  party_type: t.Optional(
    t.Union([
      t.UnionEnum(['individual', 'business'], {
        description:
          'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  requested_account_number_types: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'arbitrum_address',
          'avalanche_address',
          'base_address',
          'ethereum_address',
          'polygon_address',
          'solana_address',
        ],
        { default: undefined },
      ),
      { description: 'An array of account number types requested for provisioning.' },
    ),
  ),
  title: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        description:
          'The account title at the financial institution, used in place of the party name. Defaults to the party name if not set. Only applicable to accounts created under supported connections. Please reach out to your customer success manager to enable this capability for your program.',
      }),
      t.Null(),
    ]),
  ),
  vendor_attributes: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'A hash of vendor specific attributes that will be used when creating the account at the vendor specified by the given connection.',
    }),
  ),
})

export const InternalAccountUpdateRequestSchema = t.Object({
  allowed_ach_debit_company_ids: t.Optional(
    t.Union([
      t.Array(t.String({ minLength: 1, maxLength: 10 }), {
        description:
          'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
      }),
      t.Null(),
    ]),
  ),
  contra_ledger_account_id: t.Optional(
    t.String({ description: 'The Contra Ledger Account associated to this account.' }),
  ),
  counterparty_id: t.Optional(
    t.String({ description: 'The Counterparty associated to this account.' }),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  ledger_account_id: t.Optional(
    t.String({ description: 'The Ledger Account associated to this account.' }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    }),
  ),
  name: t.Optional(t.String({ description: 'The nickname for the internal account.' })),
  parent_account_id: t.Optional(
    t.String({ description: 'The parent internal account for this account.' }),
  ),
  party_address: t.Optional(t.Union([AddressRequestSchema, t.Null()])),
  party_type: t.Optional(
    t.Union([
      t.UnionEnum(['individual', 'business'], {
        description:
          'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(
    t.Literal('pending_closure', {
      description:
        'Requests closure of the internal account. The resulting status may be `closed` for vendors that close synchronously.',
    }),
  ),
})

export const InvoiceSchema = t.Object(
  {
    amount_paid: t.Integer({
      maximum: 9007199254740991,
      description:
        "Amount paid on the invoice in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
    }),
    amount_remaining: t.Integer({
      maximum: 9007199254740991,
      description:
        "Amount remaining due on the invoice in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
    }),
    contact_details: t.Array(ContactDetailSchema, {
      description: "The invoicer's contact details displayed at the top of the invoice.",
    }),
    counterparty_billing_address: t.Union([
      t.Object(
        {
          country: t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: t.String(),
          line2: t.Optional(t.String()),
          locality: t.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: t.String({ description: 'The postal code of the address.' }),
          region: t.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        { description: "The counterparty's billing address." },
      ),
      t.Null(),
    ]),
    counterparty_id: t.String({ description: 'The ID of the counterparty receiving the invoice.' }),
    counterparty_shipping_address: t.Union([
      t.Object(
        {
          country: t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: t.String(),
          line2: t.Optional(t.String()),
          locality: t.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: t.String({ description: 'The postal code of the address.' }),
          region: t.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        {
          description:
            "The counterparty's shipping address where physical goods should be delivered.",
        },
      ),
      t.Null(),
    ]),
    created_at: t.Date(),
    currency: CurrencySchema,
    description: t.String({ description: 'An optional free-form description of the invoice.' }),
    due_date: t.Date({ description: 'A future date by when the invoice needs to be paid.' }),
    expected_payments: t.Array(ExpectedPaymentSchema, {
      description: 'The expected payments created for an unpaid invoice.',
    }),
    fallback_payment_method: t.Union([
      t.String({
        description:
          'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
      }),
      t.Null(),
    ]),
    hosted_url: t.String({
      description: 'The URL of the hosted web UI where the invoice can be viewed.',
    }),
    id: t.String({ format: 'uuid' }),
    invoicer_address: t.Union([
      t.Object(
        {
          country: t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: t.String(),
          line2: t.Optional(t.String()),
          locality: t.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: t.String({ description: 'The postal code of the address.' }),
          region: t.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        { description: "The invoice issuer's business address." },
      ),
      t.Null(),
    ]),
    invoicer_name: t.Union([
      t.String({
        description:
          'The name of the issuer for the invoice. Defaults to the name of the Organization.',
      }),
      t.Null(),
    ]),
    issued_at: t.Union([
      t.Date({ description: 'The time at which the invoice was issued.' }),
      t.Null(),
    ]),
    ledger_account_settlement_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The ledger account settlement object linked to the invoice.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Union([
      t.Record(t.String(), t.String(), {
        example: { foo: 'bar', key: 'value', modern: 'treasury' },
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
      }),
      t.Null(),
    ]),
    notification_email_addresses: t.Union([
      t.Array(t.String(), {
        description:
          "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
      }),
      t.Null(),
    ]),
    notifications_enabled: t.Boolean({
      description:
        'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
    }),
    number: t.String({
      description: 'A unique record number assigned to each invoice that is issued.',
    }),
    object: t.String(),
    originating_account_id: t.String({
      description: 'The ID of the internal account the invoice should be paid to.',
    }),
    paid_at: t.Union([
      t.Date({ description: 'The time at which the invoice was paid.' }),
      t.Null(),
    ]),
    payment_effective_date: t.Union([
      t.Date({
        description:
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      }),
      t.Null(),
    ]),
    payment_method: t.Union([
      t.UnionEnum(['ui', 'manual', 'automatic'], {
        description:
          'When opening an invoice, whether to show the embedded payment UI , automatically debit the recipient, or rely on manual payment from the recipient.',
        default: undefined,
      }),
      t.Null(),
    ]),
    payment_orders: t.Array(PaymentOrderSchema, {
      description:
        'The payment orders created for paying the invoice through the invoice payment UI.',
    }),
    payment_type: t.Union([
      t.UnionEnum(['eft', 'ach'], { description: 'One of `ach` or `eft`.', default: undefined }),
      t.Null(),
    ]),
    pdf_url: t.Union([
      t.String({ description: 'The URL where the invoice PDF can be downloaded.' }),
      t.Null(),
    ]),
    receiving_account_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The receiving account ID. Can be an `internal_account`.',
      }),
      t.Null(),
    ]),
    recipient_email: t.Union([
      t.String({
        description:
          "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      }),
      t.Null(),
    ]),
    recipient_name: t.Union([
      t.String({
        description:
          "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      }),
      t.Null(),
    ]),
    remind_after_overdue_days: t.Union([
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
      }),
      t.Null(),
    ]),
    status: t.UnionEnum(
      ['draft', 'paid', 'partially_paid', 'payment_pending', 'unpaid', 'voided'],
      { description: 'The status of the invoice.', default: undefined },
    ),
    total_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Total amount due in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
    }),
    transaction_line_item_ids: t.Array(t.String({ format: 'uuid' }), {
      description: 'IDs of transaction line items associated with an invoice.',
    }),
    updated_at: t.Date(),
    virtual_account_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the virtual account the invoice should be paid to.',
      }),
      t.Null(),
    ]),
    voided_at: t.Union([
      t.Date({ description: 'The time at which the invoice was voided.' }),
      t.Null(),
    ]),
  },
  { minProperties: 41, additionalProperties: false },
)

export const InvoiceLineItemCreateRequestSchema = t.Object({
  description: t.Optional(
    t.String({ description: 'An optional free-form description of the line item.' }),
  ),
  direction: t.Optional(
    t.String({
      description:
        "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: t.String({ description: 'The name of the line item, typically a product or SKU name.' }),
  quantity: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
    }),
  ),
  unit_amount: t.Integer({
    maximum: 9007199254740991,
    description:
      "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
  }),
  unit_amount_decimal: t.Optional(
    t.String({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
    }),
  ),
})

export const InvoiceCreateRequestSchema = t.Object({
  auto_advance: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'When true, the invoice will progress to unpaid automatically and cannot be edited after entering that state. If the invoice fails to progress to unpaid, the errors will be returned and the invoice will not be created.',
      }),
      t.Null(),
    ]),
  ),
  contact_details: t.Optional(
    t.Array(ContactDetailSchema, {
      description: "The invoicer's contact details displayed at the top of the invoice.",
    }),
  ),
  counterparty_billing_address: t.Optional(
    t.Union([
      t.Object(
        {
          country: t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: t.String(),
          line2: t.Optional(t.String()),
          locality: t.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: t.String({ description: 'The postal code of the address.' }),
          region: t.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        { description: "The counterparty's billing address." },
      ),
      t.Null(),
    ]),
  ),
  counterparty_id: t.String({ description: 'The ID of the counterparty receiving the invoice.' }),
  counterparty_shipping_address: t.Optional(
    t.Union([
      t.Object(
        {
          country: t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: t.String(),
          line2: t.Optional(t.String()),
          locality: t.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: t.String({ description: 'The postal code of the address.' }),
          region: t.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        {
          description:
            "The counterparty's shipping address where physical goods should be delivered.",
        },
      ),
      t.Null(),
    ]),
  ),
  currency: t.Optional(CurrencySchema),
  description: t.Optional(t.String({ description: 'A free-form description of the invoice.' })),
  due_date: t.Date({ description: 'A future date by when the invoice needs to be paid.' }),
  fallback_payment_method: t.Optional(
    t.Union([
      t.String({
        description:
          'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
      }),
      t.Null(),
    ]),
  ),
  invoice_line_items: t.Optional(
    t.Union([
      t.Array(InvoiceLineItemCreateRequestSchema, {
        description:
          'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
      }),
      t.Null(),
    ]),
  ),
  invoicer_address: t.Optional(
    t.Union([
      t.Object(
        {
          country: t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: t.String(),
          line2: t.Optional(t.String()),
          locality: t.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: t.String({ description: 'The postal code of the address.' }),
          region: t.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        { description: "The invoice issuer's business address." },
      ),
      t.Null(),
    ]),
  ),
  invoicer_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the issuer for the invoice. Defaults to the name of the Organization.',
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(
    t.Union([
      t.Record(t.String(), t.String(), {
        example: { foo: 'bar', key: 'value', modern: 'treasury' },
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
      }),
      t.Null(),
    ]),
  ),
  notification_email_addresses: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
      }),
      t.Null(),
    ]),
  ),
  notifications_enabled: t.Optional(
    t.Boolean({
      description:
        'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
    }),
  ),
  originating_account_id: t.String({
    description: 'The ID of the internal account the invoice should be paid to.',
  }),
  payment_effective_date: t.Optional(
    t.Date({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
  ),
  payment_method: t.Optional(
    t.UnionEnum(['ui', 'manual', 'automatic'], {
      description:
        "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
      default: undefined,
    }),
  ),
  payment_type: t.Optional(PaymentOrderTypeSchema),
  receiving_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'The receiving account ID. Can be an `external_account`.',
    }),
  ),
  recipient_email: t.Optional(
    t.Union([
      t.String({
        description:
          "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      }),
      t.Null(),
    ]),
  ),
  recipient_name: t.Optional(
    t.Union([
      t.String({
        description:
          "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      }),
      t.Null(),
    ]),
  ),
  remind_after_overdue_days: t.Optional(
    t.Union([
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
      }),
      t.Null(),
    ]),
  ),
  virtual_account_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the virtual account the invoice should be paid to.',
      }),
      t.Null(),
    ]),
  ),
})

export const InvoiceLineItemSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "The total amount for this line item specified in the invoice currency's smallest unit.",
    }),
    created_at: t.Date(),
    description: t.String({ description: 'An optional free-form description of the line item.' }),
    direction: t.String({
      description:
        "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
    }),
    id: t.String({ format: 'uuid' }),
    invoice_id: t.String({ description: 'The ID of the invoice for this line item.' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    name: t.String({ description: 'The name of the line item, typically a product or SKU name.' }),
    object: t.String(),
    quantity: t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
    }),
    unit_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
    }),
    unit_amount_decimal: t.String({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
    }),
    updated_at: t.Date(),
  },
  { minProperties: 14, additionalProperties: false },
)

export const InvoiceLineItemUpdateRequestSchema = t.Object({
  description: t.Optional(
    t.String({ description: 'An optional free-form description of the line item.' }),
  ),
  direction: t.Optional(
    t.String({
      description:
        "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: t.Optional(
    t.String({ description: 'The name of the line item, typically a product or SKU name.' }),
  ),
  quantity: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
    }),
  ),
  unit_amount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
    }),
  ),
  unit_amount_decimal: t.Optional(
    t.String({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
    }),
  ),
})

export const InvoiceUpdateRequestSchema = t.Object({
  contact_details: t.Optional(
    t.Array(ContactDetailSchema, {
      description: "The invoicer's contact details displayed at the top of the invoice.",
    }),
  ),
  counterparty_billing_address: t.Optional(
    t.Union([
      t.Object(
        {
          country: t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: t.String(),
          line2: t.Optional(t.String()),
          locality: t.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: t.String({ description: 'The postal code of the address.' }),
          region: t.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        { description: "The counterparty's billing address." },
      ),
      t.Null(),
    ]),
  ),
  counterparty_id: t.Optional(
    t.String({ description: 'The ID of the counterparty receiving the invoice.' }),
  ),
  counterparty_shipping_address: t.Optional(
    t.Union([
      t.Object(
        {
          country: t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: t.String(),
          line2: t.Optional(t.String()),
          locality: t.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: t.String({ description: 'The postal code of the address.' }),
          region: t.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        {
          description:
            "The counterparty's shipping address where physical goods should be delivered.",
        },
      ),
      t.Null(),
    ]),
  ),
  currency: t.Optional(CurrencySchema),
  description: t.Optional(t.String({ description: 'A free-form description of the invoice.' })),
  due_date: t.Optional(
    t.Date({ description: 'A future date by when the invoice needs to be paid.' }),
  ),
  fallback_payment_method: t.Optional(
    t.Union([
      t.String({
        description:
          'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
      }),
      t.Null(),
    ]),
  ),
  invoice_line_items: t.Optional(
    t.Union([
      t.Array(InvoiceLineItemCreateRequestSchema, {
        description:
          'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
      }),
      t.Null(),
    ]),
  ),
  invoicer_address: t.Optional(
    t.Union([
      t.Object(
        {
          country: t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: t.String(),
          line2: t.Optional(t.String()),
          locality: t.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: t.String({ description: 'The postal code of the address.' }),
          region: t.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        { description: "The invoice issuer's business address." },
      ),
      t.Null(),
    ]),
  ),
  invoicer_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the issuer for the invoice. Defaults to the name of the Organization.',
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(
    t.Union([
      t.Record(t.String(), t.String(), {
        example: { foo: 'bar', key: 'value', modern: 'treasury' },
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
      }),
      t.Null(),
    ]),
  ),
  notification_email_addresses: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
      }),
      t.Null(),
    ]),
  ),
  notifications_enabled: t.Optional(
    t.Boolean({
      description:
        'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
    }),
  ),
  originating_account_id: t.Optional(
    t.String({ description: 'The ID of the internal account the invoice should be paid to.' }),
  ),
  payment_effective_date: t.Optional(
    t.Date({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
  ),
  payment_method: t.Optional(
    t.UnionEnum(['ui', 'manual', 'automatic'], {
      description:
        "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
      default: undefined,
    }),
  ),
  payment_type: t.Optional(PaymentOrderTypeSchema),
  receiving_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'The receiving account ID. Can be an `external_account`.',
    }),
  ),
  recipient_email: t.Optional(
    t.Union([
      t.String({
        description:
          "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      }),
      t.Null(),
    ]),
  ),
  recipient_name: t.Optional(
    t.Union([
      t.String({
        description:
          "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      }),
      t.Null(),
    ]),
  ),
  remind_after_overdue_days: t.Optional(
    t.Union([
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(
    t.String({
      description:
        'Invoice status must be updated in a `PATCH` request that does not modify any other invoice attributes.             Valid state transitions are `draft` to `unpaid`, `draft`, `unpaid` or `paid` to `voided`, and `draft` or             `unpaid` to `paid`.',
    }),
  ),
  virtual_account_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the virtual account the invoice should be paid to.',
      }),
      t.Null(),
    ]),
  ),
})

export const LedgerSchema = t.Object(
  {
    created_at: t.Date(),
    description: t.Union([
      t.String({ description: 'An optional free-form description for internal use.' }),
      t.Null(),
    ]),
    discarded_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    name: t.String({ description: 'The name of the ledger.' }),
    object: t.String(),
    updated_at: t.Date(),
  },
  { minProperties: 9, maxProperties: 11 },
)

export const LedgerAccountBalanceMonitorSchema = t.Object(
  {
    alert_condition: AlertConditionSchema,
    created_at: t.Date(),
    current_ledger_account_balance_state: CurrentLedgerAccountBalanceStateSchema,
    description: t.Union([
      t.String({ description: 'An optional, free-form description for internal use.' }),
      t.Null(),
    ]),
    discarded_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    ledger_account_id: t.String({
      description: 'The ledger account associated with this balance monitor.',
    }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    updated_at: t.Date(),
  },
  { minProperties: 11, additionalProperties: false },
)

export const LedgerAccountBalanceMonitorCreateRequestSchema = t.Object({
  alert_condition: AlertConditionCreateRequestSchema,
  description: t.Optional(
    t.String({ description: 'An optional, free-form description for internal use.' }),
  ),
  ledger_account_id: t.String({
    description: 'The ledger account associated with this balance monitor.',
  }),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
})

export const LedgerAccountBalanceMonitorUpdateRequestSchema = t.Object({
  description: t.Optional(
    t.String({ description: 'An optional, free-form description for internal use.' }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
})

export const LedgerAccountCategorySchema = t.Object(
  {
    balances: LedgerBalancesSchema,
    created_at: t.Date(),
    description: t.Union([
      t.String({ description: 'The description of the ledger account category.' }),
      t.Null(),
    ]),
    discarded_at: t.Union([t.Date(), t.Null()]),
    external_id: t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    ledger_id: t.String({
      format: 'uuid',
      description: 'The id of the ledger that this account category belongs to.',
    }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    name: t.String({ description: 'The name of the ledger account category.' }),
    normal_balance: t.UnionEnum(['credit', 'debit'], {
      description: 'The normal balance of the ledger account category.',
      default: undefined,
    }),
    object: t.String(),
    updated_at: t.Date(),
  },
  { minProperties: 13, additionalProperties: false },
)

export const LedgerAccountCategoryCreateRequestSchema = t.Object({
  currency: t.String({ description: 'The currency of the ledger account category.' }),
  currency_exponent: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The currency exponent of the ledger account category.',
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([
      t.String({ description: 'The description of the ledger account category.' }),
      t.Null(),
    ]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  ledger_account_category_ids: t.Optional(
    t.Array(t.String({ format: 'uuid' }), {
      description:
        'The array of ledger account category ids that this ledger account category should be a child of.',
    }),
  ),
  ledger_id: t.String({
    format: 'uuid',
    description: 'The id of the ledger that this account category belongs to.',
  }),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: t.String({ description: 'The name of the ledger account category.' }),
  normal_balance: t.UnionEnum(['credit', 'debit'], {
    description: 'The normal balance of the ledger account category.',
    default: undefined,
  }),
})

export const LedgerAccountCategoryUpdateRequestSchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({ description: 'The description of the ledger account category.' }),
      t.Null(),
    ]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the ledger account category.' })),
})

export const LedgerAccountSettlementSchema = t.Object(
  {
    amount: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The amount of the ledger account settlement.',
      }),
      t.Null(),
    ]),
    contra_ledger_account_id: t.String({
      format: 'uuid',
      description:
        'The id of the contra ledger account that sends to or receives funds from the settled ledger account.',
    }),
    created_at: t.Date(),
    currency: t.String({ description: 'The currency of the ledger account settlement.' }),
    currency_exponent: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The currency exponent of the ledger account settlement.',
      }),
      t.Null(),
    ]),
    description: t.Union([
      t.String({ description: 'The description of the ledger account settlement.' }),
      t.Null(),
    ]),
    effective_at_upper_bound: t.Union([
      t.Date({
        description:
          'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account settlement. The default value is the created_at timestamp of the ledger account settlement.',
      }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    ledger_id: t.String({
      format: 'uuid',
      description: 'The id of the ledger that this ledger account settlement belongs to.',
    }),
    ledger_transaction_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The id of the ledger transaction that this settlement is associated with.',
      }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    settled_ledger_account_id: t.String({
      format: 'uuid',
      description:
        'The id of the settled ledger account whose ledger entries are queried against, and its balance is reduced as a result.',
    }),
    settlement_entry_direction: t.Union([
      t.String({
        description: 'The direction of the ledger entry with the settlement_ledger_account.',
      }),
      t.Null(),
    ]),
    status: t.UnionEnum(['archived', 'archiving', 'drafting', 'pending', 'posted', 'processing'], {
      description:
        'The status of the ledger account settlement. One of `processing`, `pending`, `posted`, `archiving` or `archived`.',
      default: undefined,
    }),
    updated_at: t.Date(),
  },
  { minProperties: 17, additionalProperties: false },
)

export const LedgerAccountSettlementCreateRequestSchema = t.Object({
  allow_either_direction: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "If true, the settlement amount and settlement_entry_direction will bring the settlement ledger account's balance closer to zero, even if the balance is negative.",
      }),
      t.Null(),
    ]),
  ),
  contra_ledger_account_id: t.String({
    format: 'uuid',
    description:
      'The id of the contra ledger account that sends to or receives funds from the settled ledger account.',
  }),
  description: t.Optional(
    t.Union([
      t.String({ description: 'The description of the ledger account settlement.' }),
      t.Null(),
    ]),
  ),
  effective_at_upper_bound: t.Optional(
    t.Union([
      t.Date({
        description:
          'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account settlement. The default value is the created_at timestamp of the ledger account settlement.',
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  settled_ledger_account_id: t.String({
    format: 'uuid',
    description:
      'The id of the settled ledger account whose ledger entries are queried against, and its balance is reduced as a result.',
  }),
  skip_settlement_ledger_transaction: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(
    t.Union([
      t.UnionEnum(['pending', 'posted', 'drafting'], {
        description:
          'The status of the ledger account settlement. It is set to `pending` by default. To post a ledger account settlement at creation, use `posted`.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
})

export const LedgerAccountSettlementEntriesDeleteRequestSchema = t.Object({
  ledger_entry_ids: t.Union([
    t.Array(t.String({ format: 'uuid' }), {
      description:
        'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
    }),
    t.Null(),
  ]),
})

export const LedgerAccountSettlementEntriesPatchRequestSchema = t.Object({
  ledger_entry_ids: t.Union([
    t.Array(t.String({ format: 'uuid' }), {
      description:
        'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
    }),
    t.Null(),
  ]),
})

export const LedgerAccountSettlementUpdateRequestSchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({ description: 'The description of the ledger account settlement.' }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  skip_settlement_ledger_transaction: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(
    t.UnionEnum(['posted', 'archived'], {
      description:
        'To post a pending ledger account settlement, use `posted`. To archive a pending ledger transaction, use `archived`.',
      default: undefined,
    }),
  ),
})

export const LedgerAccountStatementSchema = t.Object(
  {
    created_at: t.Date(),
    description: t.Union([
      t.String({ description: 'The description of the ledger account statement.' }),
      t.Null(),
    ]),
    effective_at_lower_bound: t.Date({
      description:
        'The inclusive lower bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
    }),
    effective_at_upper_bound: t.Date({
      description:
        'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
    }),
    ending_balance: LedgerBalancesSchema,
    id: t.String({ format: 'uuid' }),
    ledger_account_id: t.String({
      format: 'uuid',
      description:
        'The id of the ledger account whose ledger entries are queried against, and its balances are computed as a result.',
    }),
    ledger_account_lock_version: t.Integer({
      maximum: 9007199254740991,
      description: 'Lock version of the ledger account at the time of statement generation.',
    }),
    ledger_account_normal_balance: t.UnionEnum(['credit', 'debit'], {
      description: 'The normal balance of the ledger account.',
      default: undefined,
    }),
    ledger_id: t.String({
      format: 'uuid',
      description: 'The id of the ledger that this ledger account statement belongs to.',
    }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    starting_balance: LedgerBalancesSchema,
    updated_at: t.Date(),
  },
  { minProperties: 15, additionalProperties: false },
)

export const LedgerAccountStatementCreateRequestSchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({ description: 'The description of the ledger account statement.' }),
      t.Null(),
    ]),
  ),
  effective_at_lower_bound: t.Date({
    description:
      'The inclusive lower bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
  }),
  effective_at_upper_bound: t.Date({
    description:
      'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
  }),
  ledger_account_id: t.String({
    format: 'uuid',
    description:
      'The id of the ledger account whose ledger entries are queried against, and its balances are computed as a result.',
  }),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
})

export const LedgerCreateRequestSchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({ description: 'An optional free-form description for internal use.' }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: t.String({ description: 'The name of the ledger.' }),
})

export const LedgerEntryOfTransactionVersionSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
    }),
    amount_string: t.String({
      description:
        'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
    created_at: t.Date(),
    direction: t.UnionEnum(['credit', 'debit'], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      default: undefined,
    }),
    effective_at: t.Date({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
    id: t.String({ format: 'uuid' }),
    ledger_account_currency: t.String({ description: 'The currency of the ledger account.' }),
    ledger_account_currency_exponent: t.Integer({
      maximum: 9007199254740991,
      description: 'The currency exponent of the ledger account.',
    }),
    ledger_account_id: t.String({
      format: 'uuid',
      description: 'The ledger account that this ledger entry is associated with.',
    }),
    ledger_account_lock_version: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
      }),
      t.Null(),
    ]),
    ledger_transaction_id: t.String({
      description: 'The ledger transaction that this ledger entry is associated with.',
    }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    resulting_ledger_account_balances: t.Union([LedgerBalancesSchema, t.Null()]),
    status: t.UnionEnum(['archived', 'pending', 'posted'], {
      description:
        'Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`.',
      default: undefined,
    }),
  },
  { minProperties: 16, additionalProperties: false },
)

export const LedgerEntryPartialPostCreateRequestSchema = t.Object(
  {
    amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      }),
    ),
    amount_string: t.Optional(
      t.String({
        description:
          'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    ),
    available_balance_amount: t.Optional(
      t.Union([
        t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
          description:
            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        }),
        t.Null(),
      ]),
    ),
    direction: t.UnionEnum(['credit', 'debit'], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      default: undefined,
    }),
    ledger_account_id: t.String({
      format: 'uuid',
      description: 'The ledger account that this ledger entry is associated with.',
    }),
    lock_version: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
        }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { foo: 'bar', key: 'value', modern: 'treasury' },
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
      }),
    ),
    pending_balance_amount: t.Optional(
      t.Union([
        t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
          description:
            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        }),
        t.Null(),
      ]),
    ),
    posted_balance_amount: t.Optional(
      t.Union([
        t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
          description:
            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        }),
        t.Null(),
      ]),
    ),
    show_resulting_ledger_account_balances: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'If true, response will include the balance of the associated ledger account for the entry.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'At least one of "amount" or "amount_string" is required.' },
)

export const LedgerEntryUpdateRequestSchema = t.Object({
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
})

export const LedgerTransactionPartialPostCreateRequestSchema = t.Object({
  description: t.Optional(
    t.String({
      description:
        'An optional free-form description for the posted ledger transaction. Maximum of 1000 characters allowed.',
    }),
  ),
  effective_at: t.Optional(
    t.Date({
      description:
        'The timestamp (IS08601 format) at which the posted ledger transaction happened for reporting purposes.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  posted_ledger_entries: t.Array(LedgerEntryPartialPostCreateRequestSchema, {
    description:
      'An array of ledger entry objects to be set on the posted ledger transaction. There must be one entry for each of the existing entries with a lesser amount than the existing entry.',
  }),
})

export const LedgerTransactionReversalCreateRequestSchema = t.Object({
  description: t.Optional(
    t.String({
      description:
        'An optional free-form description for the reversal ledger transaction. Maximum of 1000 characters allowed.',
    }),
  ),
  effective_at: t.Optional(
    t.Union([
      t.Date({
        description:
          'The timestamp (ISO8601 format) at which the reversal ledger transaction happened for reporting purposes. It defaults to the `effective_at` of the original ledger transaction if not provided.',
      }),
      t.Null(),
    ]),
  ),
  external_id: t.Optional(t.String({ description: 'Must be unique within the ledger.' })),
  ledgerable_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
    }),
  ),
  ledgerable_type: t.Optional(
    t.UnionEnum(
      ['expected_payment', 'incoming_payment_detail', 'payment_order', 'return', 'reversal'],
      {
        description:
          "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
        default: undefined,
      },
    ),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data to be added to the reversal ledger transaction as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['archived', 'pending', 'posted'], {
      description:
        'Status of the reversal ledger transaction. It defaults to `posted` if not provided.',
      default: undefined,
    }),
  ),
})

export const LedgerTransactionVersionSchema = t.Object(
  {
    archived_reason: t.Union([
      t.String({
        description:
          "System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null.",
      }),
      t.Null(),
    ]),
    created_at: t.Date(),
    description: t.Union([
      t.String({ description: 'An optional description for internal use.' }),
      t.Null(),
    ]),
    effective_at: t.Date({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
    effective_date: t.Date({
      description:
        'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
    }),
    external_id: t.Union([
      t.String({
        description:
          'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
      }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    ledger_entries: t.Array(LedgerEntryOfTransactionVersionSchema, {
      description: 'An array of ledger entry objects.',
    }),
    ledger_id: t.String({
      format: 'uuid',
      description: 'The ID of the ledger this ledger transaction belongs to.',
    }),
    ledger_transaction_id: t.String({
      format: 'uuid',
      description: 'The ID of the ledger transaction',
    }),
    ledgerable_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
      }),
      t.Null(),
    ]),
    ledgerable_type: t.Union([
      t.UnionEnum(
        ['expected_payment', 'incoming_payment_detail', 'payment_order', 'return', 'reversal'],
        {
          description:
            'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    partially_posts_ledger_transaction_id: t.Union([
      t.String({
        description:
          'The ID of the ledger transaction that this ledger transaction partially posts.',
      }),
      t.Null(),
    ]),
    posted_at: t.Union([
      t.Date({
        description:
          'The time on which the ledger transaction posted. This is null if the ledger transaction is pending.',
      }),
      t.Null(),
    ]),
    reversed_by_ledger_transaction_id: t.Union([
      t.String({
        description: 'The ID of the ledger transaction that reversed this ledger transaction.',
      }),
      t.Null(),
    ]),
    reverses_ledger_transaction_id: t.Union([
      t.String({
        description:
          'The ID of the original ledger transaction. that this ledger transaction reverses.',
      }),
      t.Null(),
    ]),
    status: t.UnionEnum(['archived', 'pending', 'posted'], {
      description: 'One of `pending`, `posted`, or `archived`.',
      default: undefined,
    }),
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'Version number of the ledger transaction.',
    }),
  },
  { minProperties: 21, additionalProperties: false },
)

export const LedgerUpdateRequestSchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({ description: 'An optional free-form description for internal use.' }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the ledger.' })),
})

export const LegacyDocumentCreateRequestSchema = t.Object({
  document_type: t.Optional(
    t.String({ description: 'A category given to the document, can be `null`.' }),
  ),
  file: t.File(),
})

export const LegalEntitySchema = t.Object(
  {
    addresses: t.Array(LegalEntityAddressSchema, {
      description: 'A list of addresses for the entity.',
    }),
    bank_settings: t.Union([LegalEntityBankSettingSchema, t.Null()]),
    business_description: t.Union([
      t.String({ description: 'A description of the business.' }),
      t.Null(),
    ]),
    business_designation: t.Union([
      t.UnionEnum(['exempt_financial_institution', 'non_operating_business'], {
        description: 'Legal designation associated with the business.',
        default: undefined,
      }),
      t.Null(),
    ]),
    business_name: t.Union([
      t.String({ description: "The business's legal business name." }),
      t.Null(),
    ]),
    citizenship_country: t.Union([
      t.String({ description: 'The country of citizenship for an individual.' }),
      t.Null(),
    ]),
    compliance_details: t.Union([t.Object({}, { deprecated: true }), t.Null()]),
    country_of_incorporation: t.Union([
      t.String({
        example: 'US',
        description:
          'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      }),
      t.Null(),
    ]),
    created_at: t.Date(),
    date_formed: t.Union([
      t.Date({ description: "A business's formation date (YYYY-MM-DD)." }),
      t.Null(),
    ]),
    date_of_birth: t.Union([
      t.Date({ description: "An individual's date of birth (YYYY-MM-DD)." }),
      t.Null(),
    ]),
    discarded_at: t.Union([t.Date(), t.Null()]),
    documents: t.Array(DocumentSchema),
    doing_business_as_names: t.Array(
      t.String({
        description:
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
      }),
    ),
    email: t.Union([t.String({ description: "The entity's primary email." }), t.Null()]),
    expected_activity_volume: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Monthly expected transaction volume in USD.',
      }),
      t.Null(),
    ]),
    external_id: t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
    first_name: t.Union([t.String({ description: "An individual's first name." }), t.Null()]),
    id: t.String({ format: 'uuid' }),
    identifications: t.Array(IdentificationSchema, {
      description: 'A list of identifications for the legal entity.',
    }),
    industry_classifications: t.Array(LegalEntityIndustryClassificationSchema, {
      description: 'A list of industry classifications for the legal entity.',
    }),
    intended_use: t.Union([
      t.String({ description: 'A description of the intended use of the legal entity.' }),
      t.Null(),
    ]),
    last_name: t.Union([t.String({ description: "An individual's last name." }), t.Null()]),
    legal_entity_associations: t.Optional(
      t.Union([
        t.Array(LegalEntityAssociationSchema, {
          description: 'The legal entity associations and its child legal entities.',
        }),
        t.Null(),
      ]),
    ),
    legal_entity_type: t.UnionEnum(['business', 'individual'], {
      description: 'The type of legal entity.',
      default: undefined,
    }),
    legal_structure: t.Union([
      t.UnionEnum(
        ['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'],
        { description: "The business's legal structure.", default: undefined },
      ),
      t.Null(),
    ]),
    listed_exchange: t.Union([
      t.String({ description: 'ISO 10383 market identifier code.' }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    middle_name: t.Union([t.String({ description: "An individual's middle name." }), t.Null()]),
    object: t.String(),
    operating_jurisdictions: t.Array(t.String(), {
      example: ['US', 'CA'],
      description:
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
    }),
    phone_numbers: t.Array(
      t.Object(
        {
          phone_number: t.Optional(
            t.String({
              description:
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            }),
          ),
        },
        { description: 'A list of phone numbers in E.164 format.' },
      ),
    ),
    politically_exposed_person: t.Union([
      t.Boolean({ description: 'Whether the individual is a politically exposed person.' }),
      t.Null(),
    ]),
    preferred_name: t.Union([
      t.String({ description: "An individual's preferred name." }),
      t.Null(),
    ]),
    prefix: t.Union([t.String({ description: "An individual's prefix." }), t.Null()]),
    primary_social_media_sites: t.Array(t.String(), {
      description: "A list of the entity's primary social media URLs.",
    }),
    regulators: t.Union([
      t.Array(LegalEntityRegulatorSchema, {
        description: 'Array of regulatory bodies overseeing this institution.',
      }),
      t.Null(),
    ]),
    risk_rating: t.Union([
      t.UnionEnum(['low', 'medium', 'high'], {
        description: 'The risk rating of the legal entity. One of low, medium, high.',
        default: undefined,
      }),
      t.Null(),
    ]),
    service_provider_legal_entity_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The UUID of the parent legal entity in the service provider tree.',
      }),
      t.Null(),
    ]),
    status: t.Union([
      t.UnionEnum(['active', 'denied', 'draft', 'pending', 'suspended'], {
        description:
          'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
        default: undefined,
      }),
      t.Null(),
    ]),
    suffix: t.Union([t.String({ description: "An individual's suffix." }), t.Null()]),
    terms_of_use: t.Union([
      t.Object(
        {
          accepted_at: t.Optional(
            t.Date({
              description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
            }),
          ),
          ip_address: t.Optional(
            t.String({
              description:
                'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
            }),
          ),
        },
        { description: 'Acceptance of terms of use by the legal entity.' },
      ),
      t.Null(),
    ]),
    third_party_verification: t.Union([ThirdPartyVerificationSchema, t.Null()]),
    third_party_verifications: t.Array(ThirdPartyVerificationSchema, {
      title: 'Third Party Verfications',
      description: 'A list of third-party verifications run by external vendors.',
    }),
    ticker_symbol: t.Union([
      t.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
      t.Null(),
    ]),
    updated_at: t.Date(),
    wealth_and_employment_details: t.Union([LegalEntityWealthEmploymentDetailSchema, t.Null()]),
    website: t.Union([t.String({ description: "The entity's primary website URL." }), t.Null()]),
  },
  { minProperties: 48, additionalProperties: false },
)

export const LegalEntityAssociationCreateRequestSchema = t.Object({
  child_legal_entity: t.Optional(ChildLegalEntityCreateSchema),
  child_legal_entity_id: t.Optional(t.String({ description: 'The ID of the child legal entity.' })),
  ownership_percentage: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: "The child entity's ownership percentage iff they are a beneficial owner.",
      }),
      t.Null(),
    ]),
  ),
  parent_legal_entity_id: t.String({
    description: 'The ID of the parent legal entity. This must be a business legal entity.',
  }),
  relationship_types: t.Array(
    t.UnionEnum(['authorized_signer', 'beneficial_owner', 'control_person'], {
      description:
        'A list of relationship types for how the child entity relates to parent entity.',
      default: undefined,
    }),
  ),
  title: t.Optional(
    t.Union([
      t.String({ description: 'The job title of the child entity at the parent entity.' }),
      t.Null(),
    ]),
  ),
})

export const LegalEntityUpdateRequestSchema = t.Object({
  addresses: t.Optional(
    t.Array(LegalEntityAddressCreateRequestSchema, {
      description: 'A list of addresses for the entity.',
    }),
  ),
  bank_settings: t.Optional(t.Union([LegalEntityBankSettingSchema, t.Null()])),
  business_description: t.Optional(
    t.Union([t.String({ description: 'A description of the business.' }), t.Null()]),
  ),
  business_designation: t.Optional(
    t.Union([
      t.UnionEnum(['exempt_financial_institution', 'non_operating_business'], {
        description: 'Legal designation associated with the business.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  business_name: t.Optional(
    t.Union([t.String({ description: "The business's legal business name." }), t.Null()]),
  ),
  citizenship_country: t.Optional(
    t.Union([t.String({ description: 'The country of citizenship for an individual.' }), t.Null()]),
  ),
  country_of_incorporation: t.Optional(
    t.Union([
      t.String({
        example: 'US',
        description:
          'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      }),
      t.Null(),
    ]),
  ),
  date_formed: t.Optional(
    t.Union([t.Date({ description: "A business's formation date (YYYY-MM-DD)." }), t.Null()]),
  ),
  date_of_birth: t.Optional(
    t.Union([t.Date({ description: "An individual's date of birth (YYYY-MM-DD)." }), t.Null()]),
  ),
  doing_business_as_names: t.Optional(
    t.Array(
      t.String({
        description:
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
      }),
    ),
  ),
  email: t.Optional(t.Union([t.String({ description: "The entity's primary email." }), t.Null()])),
  expected_activity_volume: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Monthly expected transaction volume in USD.',
      }),
      t.Null(),
    ]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  first_name: t.Optional(
    t.Union([t.String({ description: "An individual's first name." }), t.Null()]),
  ),
  identifications: t.Optional(
    t.Array(IdentificationCreateRequestSchema, {
      description: 'A list of identifications for the legal entity.',
    }),
  ),
  industry_classifications: t.Optional(
    t.Array(LegalEntityIndustryClassificationSchema, {
      description: 'A list of industry classifications for the legal entity.',
    }),
  ),
  intended_use: t.Optional(
    t.Union([
      t.String({ description: 'A description of the intended use of the legal entity.' }),
      t.Null(),
    ]),
  ),
  last_name: t.Optional(
    t.Union([t.String({ description: "An individual's last name." }), t.Null()]),
  ),
  legal_structure: t.Optional(
    t.Union([
      t.UnionEnum(
        ['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'],
        { description: "The business's legal structure.", default: undefined },
      ),
      t.Null(),
    ]),
  ),
  listed_exchange: t.Optional(
    t.Union([t.String({ description: 'ISO 10383 market identifier code.' }), t.Null()]),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  middle_name: t.Optional(
    t.Union([t.String({ description: "An individual's middle name." }), t.Null()]),
  ),
  operating_jurisdictions: t.Optional(
    t.Array(t.String(), {
      example: ['US', 'CA'],
      description:
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
    }),
  ),
  phone_numbers: t.Optional(
    t.Array(
      t.Object(
        {
          phone_number: t.Optional(
            t.String({
              description:
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            }),
          ),
        },
        { description: 'A list of phone numbers in E.164 format.' },
      ),
    ),
  ),
  politically_exposed_person: t.Optional(
    t.Union([
      t.Boolean({ description: 'Whether the individual is a politically exposed person.' }),
      t.Null(),
    ]),
  ),
  preferred_name: t.Optional(
    t.Union([t.String({ description: "An individual's preferred name." }), t.Null()]),
  ),
  prefix: t.Optional(t.Union([t.String({ description: "An individual's prefix." }), t.Null()])),
  primary_social_media_sites: t.Optional(
    t.Array(t.String(), { description: "A list of the entity's primary social media URLs." }),
  ),
  regulators: t.Optional(
    t.Union([
      t.Array(LegalEntityRegulatorSchema, {
        description: 'Array of regulatory bodies overseeing this institution.',
      }),
      t.Null(),
    ]),
  ),
  risk_rating: t.Optional(
    t.Union([
      t.UnionEnum(['low', 'medium', 'high'], {
        description: 'The risk rating of the legal entity. One of low, medium, high.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  service_provider_legal_entity_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'The UUID of the parent legal entity in the service provider tree.',
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(
    t.Literal('pending', {
      description:
        'Set to pending to submit a draft legal entity for processing. Only valid while the legal entity is draft, and must be the only attribute in the request. Draft child legal entities are submitted with it.',
    }),
  ),
  suffix: t.Optional(t.Union([t.String({ description: "An individual's suffix." }), t.Null()])),
  terms_of_use: t.Optional(
    t.Union([
      t.Object(
        {
          accepted_at: t.Optional(
            t.Date({
              description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
            }),
          ),
          ip_address: t.Optional(
            t.String({
              description:
                'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
            }),
          ),
        },
        { description: 'Acceptance of terms of use by the legal entity.' },
      ),
      t.Null(),
    ]),
  ),
  third_party_verification: t.Optional(t.Union([ThirdPartyVerificationSchema, t.Null()])),
  third_party_verifications: t.Optional(
    t.Array(ThirdPartyVerificationSchema, {
      title: 'Third Party Verfications',
      description: 'A list of third-party verifications run by external vendors.',
    }),
  ),
  ticker_symbol: t.Optional(
    t.Union([
      t.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
      t.Null(),
    ]),
  ),
  wealth_and_employment_details: t.Optional(
    t.Union([LegalEntityWealthEmploymentDetailSchema, t.Null()]),
  ),
  website: t.Optional(
    t.Union([t.String({ description: "The entity's primary website URL." }), t.Null()]),
  ),
})

export const LegalEntityUpdateStatusRequestSchema = t.Object({
  status: t.UnionEnum(['active', 'suspended', 'denied'], {
    description:
      'The target status for the legal entity. One of `active`, `suspended`, or `denied`. Valid transitions depend on the current status.',
    default: undefined,
  }),
})

export const LineItemSchema = t.Object(
  {
    accounting: AccountingSchema,
    accounting_category_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    accounting_ledger_class_id: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    created_at: t.Date(),
    description: t.Union([
      t.String({ description: 'A free-form description of the line item.' }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    itemizable_id: t.String({
      format: 'uuid',
      description: 'The ID of the payment order or expected payment.',
    }),
    itemizable_type: t.UnionEnum(['ExpectedPayment', 'PaymentOrder'], {
      description: 'One of `payment_orders` or `expected_payments`.',
      default: undefined,
    }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    updated_at: t.Date(),
  },
  { minProperties: 13, additionalProperties: false },
)

export const LineItemUpdateRequestSchema = t.Object({
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
})

export const PaymentActionSchema = t.Object(
  {
    actionable_id: t.Union([
      t.String({ format: 'uuid', description: 'The ID of the associated actionable object.' }),
      t.Null(),
    ]),
    actionable_type: t.Union([
      t.String({
        description:
          'The type of the associated actionable object. One of `payment_order`, `expected_payment`.',
      }),
      t.Null(),
    ]),
    created_at: t.Date(),
    details: t.Object(
      {},
      { description: 'The specifc details of the payment action based on type.' },
    ),
    id: t.String({ format: 'uuid' }),
    internal_account_id: t.String({
      format: 'uuid',
      description: 'The ID of the internal account associated with the payment action.',
    }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    status: t.String({
      description:
        'The current status of the payment action. One of `pending`, `processing`, `sent`, `acknowledged`, `cancelled`, or `failed`.',
    }),
    type: t.String({
      description: 'The type of the payment action. Determines the action to be taken.',
    }),
    updated_at: t.Date(),
  },
  { minProperties: 11, additionalProperties: false },
)

export const PaymentActionCreateRequestSchema = t.Object({
  actionable_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Optional. The ID of the associated actionable object.',
    }),
  ),
  actionable_type: t.Optional(
    t.String({
      description:
        'Optional. The type of the associated actionable object. One of `payment_order`, `expected_payment`. Required if `actionable_id` is passed.',
    }),
  ),
  details: t.Optional(
    t.Object(
      {},
      { description: 'Optional. The specifc details of the payment action based on type.' },
    ),
  ),
  internal_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "Optional. The ID of one of your organization's internal accounts. Required if `actionable_id` is not passed.",
    }),
  ),
  type: t.String({
    description: 'Required. The type of the payment action. Determines the action to be taken.',
  }),
})

export const PaymentActionUpdateRequestSchema = t.Object({
  status: t.UnionEnum(
    ['pending', 'processable', 'processing', 'sent', 'acknowledged', 'failed', 'cancelled'],
    {
      description:
        'Optional. Set the status of the payment action to `cancelled` to cancel the payment action. This will only work if the payment action is in a `pending` state.',
      default: undefined,
    },
  ),
})

export const PaymentFlowSchema = t.Object(
  {
    amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      }),
    ),
    client_token: t.Optional(
      t.String({
        description:
          'The client token of the payment flow. This token can be used to embed a payment workflow in your client-side application.',
      }),
    ),
    counterparty_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'The ID of a counterparty associated with the payment. As part of the payment workflow an external account will be associated with this counterparty.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(t.Date()),
    currency: t.Optional(t.String({ description: 'The currency of the payment.' })),
    direction: t.Optional(
      t.UnionEnum(['credit', 'debit'], {
        description:
          "Describes the direction money is flowing in the transaction. Can only be `debit`. A `debit` pulls money from someone else's account to your own.",
        default: undefined,
      }),
    ),
    due_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The due date for the flow. Can only be passed in when `effective_date_selection_enabled` is `true`.',
        }),
        t.Null(),
      ]),
    ),
    effective_date_selection_enabled: t.Optional(
      t.Boolean({
        description:
          'When `true`, your end-user can schedule the payment `effective_date` while completing the pre-built UI.',
      }),
    ),
    existing_external_accounts_filter: t.Optional(
      t.Union([
        t.Literal('verified', {
          description:
            'When `verified` and `external_account_collection` is `enabled`, filters the list of external accounts your end-user can select to those with a `verification_status` of `verified`.',
        }),
        t.Null(),
      ]),
    ),
    external_account_collection: t.Optional(
      t.UnionEnum(['disabled', 'enabled'], {
        description:
          'When `enabled`, your end-user can select from an existing external account when completing the flow. When `disabled`, your end-user must add new payment details when completing the flow.',
        default: undefined,
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid' })),
    live_mode: t.Optional(
      t.Boolean({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    ),
    object: t.Optional(t.String()),
    originating_account_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: "The ID of one of your organization's internal accounts.",
        }),
        t.Null(),
      ]),
    ),
    payment_order_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'If present, the ID of the payment order created using this flow.',
        }),
        t.Null(),
      ]),
    ),
    receiving_account_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'If present, the ID of the external account created using this flow.',
        }),
        t.Null(),
      ]),
    ),
    selected_effective_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'This field is set after your end-user selects a payment date while completing the pre-built UI. This field is always `null` unless `effective_date_selection_enabled` is `true`.',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.UnionEnum(['cancelled', 'completed', 'expired', 'pending'], {
        description:
          'The current status of the payment flow. One of `pending`, `completed`, `expired`, or `cancelled`.',
        default: undefined,
      }),
    ),
    updated_at: t.Optional(t.Date()),
  },
  { minProperties: 17, maxProperties: 19, additionalProperties: false },
)

export const PaymentFlowUpdateRequestSchema = t.Object({
  status: t.Literal('cancelled', {
    description:
      'Required. The updated status of the payment flow. Can only be used to mark a flow as `cancelled`.',
  }),
})

export const PaymentOrderDocumentCreateRequestSchema = t.Object({
  document_type: t.Optional(
    t.String({ description: 'A category given to the document, can be `null`.' }),
  ),
  documentable_id: t.Optional(
    t.String({ description: 'The unique identifier for the associated object.' }),
  ),
  documentable_type: t.Optional(
    t.UnionEnum(
      [
        'connection',
        'counterparty',
        'expected_payment',
        'identification',
        'incoming_payment_detail',
        'internal_account',
        'legal_entity',
        'payment_order',
        'return',
        'transaction',
      ],
      { default: undefined },
    ),
  ),
  file: t.File(),
})

export const PaymentOrderCreateRequestSchema = t.Object({
  accounting: t.Optional(AccountingSchema),
  accounting_category_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  accounting_ledger_class_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description:
          'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  amount: t.Integer({
    maximum: 9007199254740991,
    description:
      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
  }),
  charge_bearer: t.Optional(
    t.Union([
      t.UnionEnum(['shared', 'sender', 'receiver'], {
        description:
          'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  currency: t.Optional(CurrencySchema),
  description: t.Optional(
    t.Union([t.String({ description: 'An optional description for internal use.' }), t.Null()]),
  ),
  direction: t.UnionEnum(['credit', 'debit'], {
    description:
      "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    default: undefined,
  }),
  documents: t.Optional(
    t.Array(PaymentOrderDocumentCreateRequestSchema, {
      description:
        "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
    }),
  ),
  effective_date: t.Optional(
    t.Date({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
  ),
  end_to_end_id: t.Optional(
    t.Union([
      t.String({
        description:
          'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
      }),
      t.Null(),
    ]),
  ),
  expires_at: t.Optional(
    t.Union([
      t.Date({
        description:
          'RFP payments require an expires_at. This value must be past the effective_date.',
      }),
      t.Null(),
    ]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      t.Null(),
    ]),
  ),
  fallback_type: t.Optional(
    t.Literal('ach', {
      description:
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
    }),
  ),
  foreign_exchange_contract: t.Optional(
    t.Union([
      t.String({
        description:
          'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
      }),
      t.Null(),
    ]),
  ),
  foreign_exchange_indicator: t.Optional(
    t.Union([
      t.UnionEnum(['fixed_to_variable', 'variable_to_fixed'], {
        description:
          'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  ledger_transaction: t.Optional(LedgerTransactionCreateRequestSchema),
  ledger_transaction_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
    }),
  ),
  line_items: t.Optional(
    t.Array(LineItemRequestSchema, {
      description: 'An array of line items that must sum up to the amount of the payment order.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  nsf_protected: t.Optional(
    t.Boolean({
      description:
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
    }),
  ),
  originating_account_id: t.String({
    format: 'uuid',
    description: "The ID of one of your organization's internal accounts.",
  }),
  originating_party_address: t.Optional(
    t.Union([
      t.Object(
        {
          country: t.Optional(
            t.Union([
              t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
              t.Null(),
            ]),
          ),
          line1: t.Optional(t.Union([t.String(), t.Null()])),
          line2: t.Optional(t.Union([t.String(), t.Null()])),
          locality: t.Optional(
            t.Union([
              t.String({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              }),
              t.Null(),
            ]),
          ),
          postal_code: t.Optional(
            t.Union([t.String({ description: 'The postal code of the address.' }), t.Null()]),
          ),
          region: t.Optional(
            t.Union([
              t.String({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
        },
      ),
      t.Null(),
    ]),
  ),
  originating_party_name: t.Optional(
    t.Union([
      t.String({
        description:
          "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
      }),
      t.Null(),
    ]),
  ),
  originating_secondary_party_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 35,
        description:
          "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
      }),
      t.Null(),
    ]),
  ),
  priority: t.Optional(
    t.UnionEnum(['high', 'normal'], {
      description:
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      default: undefined,
    }),
  ),
  process_after: t.Optional(
    t.Union([
      t.Date({
        description:
          'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
      }),
      t.Null(),
    ]),
  ),
  purpose: t.Optional(
    t.Union([
      t.String({
        description:
          'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
      }),
      t.Null(),
    ]),
  ),
  receiving_account: t.Optional(
    t.Object(
      {
        account_details: t.Optional(
          t.Array(
            t.Object({
              account_number: t.String(),
              account_number_type: t.Optional(
                t.UnionEnum(
                  [
                    'arbitrum_address',
                    'au_number',
                    'avalanche_address',
                    'base_address',
                    'card_token',
                    'clabe',
                    'ethereum_address',
                    'hk_number',
                    'iban',
                    'id_number',
                    'nz_number',
                    'other',
                    'polygon_address',
                    'sg_number',
                    'solana_address',
                  ],
                  { default: undefined },
                ),
              ),
            }),
          ),
        ),
        account_type: t.Optional(ExternalAccountTypeSchema),
        contact_details: t.Optional(t.Array(ContactDetailCreateRequestSchema)),
        external_id: t.Optional(
          t.Union([
            t.String({ description: 'An optional user-defined 180 character unique identifier.' }),
            t.Null(),
          ]),
        ),
        ledger_account: t.Optional(LedgerAccountCreateRequestSchema),
        metadata: t.Optional(
          t.Record(t.String(), t.String(), {
            example: { foo: 'bar', key: 'value', modern: 'treasury' },
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
          }),
        ),
        name: t.Optional(
          t.Union([
            t.String({
              description:
                "A nickname for the external account. This is only for internal usage and won't affect any payments",
            }),
            t.Null(),
          ]),
        ),
        party_address: t.Optional(AddressRequestSchema),
        party_identifier: t.Optional(t.String()),
        party_name: t.Optional(
          t.String({
            description:
              "If this value isn't provided, it will be inherited from the counterparty's name.",
          }),
        ),
        party_type: t.Optional(
          t.Union([
            t.UnionEnum(['business', 'individual'], {
              description: 'Either `individual` or `business`.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        plaid_processor_token: t.Optional(
          t.String({
            description:
              "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
          }),
        ),
        routing_details: t.Optional(
          t.Array(
            t.Object({
              payment_type: t.Optional(
                t.UnionEnum(
                  [
                    'ach',
                    'au_becs',
                    'bacs',
                    'book',
                    'card',
                    'chats',
                    'check',
                    'cross_border',
                    'dk_nets',
                    'eft',
                    'gb_fps',
                    'masav',
                    'mx_ccen',
                    'neft',
                    'nics',
                    'nz_becs',
                    'pl_elixir',
                    'rtp',
                    'se_bankgirot',
                    'sepa',
                    'sg_giro',
                    'sic',
                    'stablecoin',
                    'wire',
                    'zengin',
                  ],
                  { default: undefined },
                ),
              ),
              routing_number: t.String(),
              routing_number_type: t.UnionEnum(
                [
                  'aba',
                  'au_bsb',
                  'br_codigo',
                  'ca_cpa',
                  'chips',
                  'cnaps',
                  'dk_interbank_clearing_code',
                  'gb_sort_code',
                  'hk_interbank_clearing_code',
                  'il_bank_code',
                  'in_ifsc',
                  'jp_zengin_code',
                  'my_branch_code',
                  'mx_bank_identifier',
                  'nz_national_clearing_code',
                  'pl_national_clearing_code',
                  'se_bankgiro_clearing_code',
                  'sg_interbank_clearing_code',
                  'swift',
                  'vasp',
                  'za_national_clearing_code',
                ],
                { default: undefined },
              ),
            }),
          ),
        ),
      },
      {
        description:
          'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      },
    ),
  ),
  receiving_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    }),
  ),
  reconciliation_status: t.Optional(
    t.UnionEnum(['unreconciled', 'tentatively_reconciled', 'reconciled'], {
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
      default: undefined,
    }),
  ),
  remittance_information: t.Optional(
    t.Union([
      t.String({
        description:
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      }),
      t.Null(),
    ]),
  ),
  send_remittance_advice: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
      }),
      t.Null(),
    ]),
  ),
  statement_descriptor: t.Optional(
    t.Union([
      t.String({
        description:
          "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
      }),
      t.Null(),
    ]),
  ),
  subtype: t.Optional(PaymentOrderSubtypeSchema),
  transaction_monitoring_enabled: t.Optional(
    t.Boolean({
      description:
        'A flag that determines whether a payment order should go through transaction monitoring.',
      deprecated: true,
    }),
  ),
  type: PaymentOrderTypeSchema,
  ultimate_originating_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
    }),
  ),
  ultimate_originating_party_address: t.Optional(
    t.Union([
      t.Object(
        {
          country: t.Optional(
            t.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          ),
          line1: t.Optional(t.String()),
          line2: t.Optional(t.String()),
          locality: t.Optional(
            t.String({
              description:
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            }),
          ),
          postal_code: t.Optional(t.String({ description: 'The postal code of the address.' })),
          region: t.Optional(
            t.String({
              description:
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            }),
          ),
        },
        { description: 'Address of the ultimate originator of the payment order.' },
      ),
      t.Null(),
    ]),
  ),
  ultimate_originating_party_identifier: t.Optional(
    t.Union([
      t.String({ description: 'Identifier of the ultimate originator of the payment order.' }),
      t.Null(),
    ]),
  ),
  ultimate_originating_party_name: t.Optional(
    t.Union([
      t.String({ description: 'Name of the ultimate originator of the payment order.' }),
      t.Null(),
    ]),
  ),
  ultimate_receiving_party_identifier: t.Optional(
    t.Union([t.String({ description: 'Identifier of the ultimate funds recipient.' }), t.Null()]),
  ),
  ultimate_receiving_party_name: t.Optional(
    t.Union([t.String({ description: 'Name of the ultimate funds recipient.' }), t.Null()]),
  ),
  vendor_attributes: t.Optional(
    t.Object(
      {},
      {
        description:
          'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
      },
    ),
  ),
})

export const PaymentReferenceObjectSchema = t.Object(
  {
    created_at: t.Date(),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    reference_number: t.String({
      description: 'The actual reference number assigned by the bank.',
    }),
    reference_number_type: t.UnionEnum(
      [
        'ach_original_trace_number',
        'ach_trace_number',
        'bankprov_payment_activity_date',
        'bankprov_payment_id',
        'blockchain_transaction_hash',
        'blockchain_transaction_index',
        'bnk_dev_prenotification_id',
        'bnk_dev_transfer_id',
        'bny_mellon_transaction_reference_number',
        'bofa_end_to_end_id',
        'bofa_neft_clearing_reference_number',
        'bofa_transaction_id',
        'check_number',
        'chips_uid',
        'citibank_reference_number',
        'citibank_worldlink_clearing_system_reference_number',
        'column_fx_quote_id',
        'column_reversal_pair_transfer_id',
        'column_transfer_id',
        'cross_river_card_network',
        'cross_river_card_trace_number',
        'cross_river_core_transaction_id',
        'cross_river_fed_batch_id',
        'cross_river_payment_id',
        'cross_river_retrieval_reference_id',
        'cross_river_service_message',
        'cross_river_transaction_id',
        'currencycloud_conversion_id',
        'currencycloud_payment_id',
        'eft_trace_number',
        'end_to_end_identification',
        'evolve_core_batch',
        'evolve_core_file_key',
        'evolve_core_seq',
        'evolve_transaction_id',
        'fake_vendor_payment_id',
        'fedwire_imad',
        'fedwire_omad',
        'first_republic_internal_id',
        'goldman_sachs_collection_request_id',
        'goldman_sachs_end_to_end_id',
        'goldman_sachs_payment_request_id',
        'goldman_sachs_request_id',
        'goldman_sachs_unique_payment_id',
        'instruction_identification',
        'jpmc_ccn',
        'jpmc_clearing_system_reference',
        'jpmc_customer_reference_id',
        'jpmc_end_to_end_id',
        'jpmc_firm_root_id',
        'jpmc_fx_trn_id',
        'jpmc_p3_id',
        'jpmc_payment_batch_id',
        'jpmc_payment_information_id',
        'jpmc_payment_returned_datetime',
        'jpmc_transaction_reference_number',
        'lob_check_id',
        'other',
        'partial_swift_mir',
        'paxos_crypto_withdrawal_id',
        'paxos_fiat_withdrawal_id',
        'paxos_group_id',
        'paxos_orchestration_id',
        'paxos_transfer_id',
        'pnc_clearing_reference',
        'pnc_instruction_id',
        'pnc_multipayment_id',
        'pnc_payment_trace_id',
        'pnc_request_for_payment_id',
        'pnc_transaction_reference_number',
        'rbc_wire_reference_id',
        'return_identification',
        'rtp_instruction_id',
        'silvergate_payment_id',
        'svb_end_to_end_id',
        'svb_payment_id',
        'swift_mir',
        'swift_uetr',
        'transaction_identification',
        'turnkey_activity_id',
        'turnkey_send_transaction_status_id',
        'uetr',
        'umb_product_partner_account_number',
        'usbank_payment_application_reference_id',
        'usbank_payment_id',
        'usbank_pending_rtp_payment_id',
        'usbank_posted_rtp_payment_id',
        'wells_fargo_end_to_end_id',
        'wells_fargo_payment_id',
        'wells_fargo_trace_number',
        'wells_fargo_uetr',
        'western_alliance_payment_id',
        'western_alliance_transaction_id',
        'western_alliance_wire_confirmation_number',
      ],
      { description: 'The type of reference number.', default: undefined },
    ),
    referenceable_id: t.String({
      description:
        'The id of the referenceable to search for. Must be accompanied by the referenceable_type or will return an error.',
    }),
    referenceable_type: t.UnionEnum(
      ['payment_order', 'reversal', 'return', 'incoming_payment_detail', 'transaction'],
      {
        description:
          'One of the referenceable types. This must be accompanied by the id of the referenceable or will return an error.',
        default: undefined,
      },
    ),
    updated_at: t.Date(),
  },
  { minProperties: 9, additionalProperties: false },
)

export const PingResponseSchema = t.Object(
  { ping: t.String({ example: 'pong' }) },
  { minProperties: 1, additionalProperties: false },
)

export const ReturnCreateRequestSchema = t.Object({
  additional_information: t.Optional(
    t.Union([
      t.String({
        description:
          'Some returns may include additional information from the bank. In these cases, this string will be present.',
      }),
      t.Null(),
    ]),
  ),
  code: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          '901',
          '902',
          '903',
          '904',
          '905',
          '907',
          '908',
          '909',
          '910',
          '911',
          '912',
          '914',
          'C01',
          'C02',
          'C03',
          'C05',
          'C06',
          'C07',
          'C08',
          'C09',
          'C13',
          'C14',
          'R01',
          'R02',
          'R03',
          'R04',
          'R05',
          'R06',
          'R07',
          'R08',
          'R09',
          'R10',
          'R11',
          'R12',
          'R13',
          'R14',
          'R15',
          'R16',
          'R17',
          'R18',
          'R19',
          'R20',
          'R21',
          'R22',
          'R23',
          'R24',
          'R25',
          'R26',
          'R27',
          'R28',
          'R29',
          'R30',
          'R31',
          'R32',
          'R33',
          'R34',
          'R35',
          'R36',
          'R37',
          'R38',
          'R39',
          'R40',
          'R41',
          'R42',
          'R43',
          'R44',
          'R45',
          'R46',
          'R47',
          'R50',
          'R51',
          'R52',
          'R53',
          'R61',
          'R62',
          'R67',
          'R68',
          'R69',
          'R70',
          'R71',
          'R72',
          'R73',
          'R74',
          'R75',
          'R76',
          'R77',
          'R80',
          'R81',
          'R82',
          'R83',
          'R84',
          'R85',
          'currencycloud',
        ],
        {
          description: 'The return code. For ACH returns, this is the required ACH return code.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  corrections: t.Optional(
    t.Union([
      t.Object(
        {
          account_number: t.Optional(
            t.Union([
              t.String({
                description:
                  'The updated account number that should replace the one originally used on the outgoing payment.',
              }),
              t.Null(),
            ]),
          ),
          company_id: t.Optional(
            t.Union([
              t.String({
                description:
                  'The updated company ID that should replace the one originally used on the outgoing payment.',
              }),
              t.Null(),
            ]),
          ),
          company_name: t.Optional(
            t.Union([
              t.String({
                description:
                  'The updated company name that should replace the one originally used on the outgoing payment.',
              }),
              t.Null(),
            ]),
          ),
          individual_identification_number: t.Optional(
            t.Union([
              t.String({
                description:
                  'The updated individual identification number that should replace the one originally used on the outgoing payment.',
              }),
              t.Null(),
            ]),
          ),
          routing_number: t.Optional(
            t.Union([
              t.String({
                description:
                  'The updated routing number that should replace the one originally used on the outgoing payment.',
              }),
              t.Null(),
            ]),
          ),
          transaction_code: t.Optional(
            t.Union([
              t.String({
                description:
                  'The updated account type code that should replace the one originally used on the outgoing payment.',
              }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment.',
        },
      ),
      t.Null(),
    ]),
  ),
  data: t.Optional(
    t.Union([
      t.Object({}, { description: 'The raw data from the return file that we get from the bank.' }),
      t.Null(),
    ]),
  ),
  date_of_death: t.Optional(
    t.Union([
      t.Date({
        description:
          'If the return code is `R14` or `R15` this is the date the deceased counterparty passed away.',
      }),
      t.Null(),
    ]),
  ),
  ledger_transaction: t.Optional(LedgerTransactionCreateRequestSchema),
  reason: t.Optional(
    t.Union([
      t.String({
        description:
          'An optional description of the reason for the return. This is for internal usage and will not be transmitted to the bank.”',
      }),
      t.Null(),
    ]),
  ),
  reconciliation_status: t.Optional(
    t.UnionEnum(['unreconciled', 'tentatively_reconciled', 'reconciled'], {
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
      default: undefined,
    }),
  ),
  returnable_id: t.Union([
    t.String({ format: 'uuid', description: 'The ID of the object being returned or `null`.' }),
    t.Null(),
  ]),
  returnable_type: t.Literal('incoming_payment_detail', {
    description:
      'The type of object being returned. Currently, this may only be incoming_payment_detail.',
  }),
})

export const ReversalSchema = t.Object(
  {
    created_at: t.Date(),
    id: t.String({ format: 'uuid' }),
    internal_account_id: t.Union([
      t.String({ format: 'uuid', description: 'The ID of the relevant Internal Account.' }),
      t.Null(),
    ]),
    ledger_transaction_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'The ID of the ledger transaction linked to the reversal.',
      }),
      t.Null(),
    ]),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
    object: t.String(),
    payment_order_id: t.Union([
      t.String({ format: 'uuid', description: 'The ID of the relevant Payment Order.' }),
      t.Null(),
    ]),
    reason: t.UnionEnum(
      [
        'duplicate',
        'incorrect_amount',
        'incorrect_receiving_account',
        'date_earlier_than_intended',
        'date_later_than_intended',
      ],
      { description: 'The reason for the reversal.', default: undefined },
    ),
    reconciliation_status: t.UnionEnum(['unreconciled', 'tentatively_reconciled', 'reconciled'], {
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
      default: undefined,
    }),
    status: t.UnionEnum(
      ['cancelled', 'completed', 'failed', 'pending', 'processing', 'returned', 'sent'],
      { description: 'The current status of the reversal.', default: undefined },
    ),
    transaction_ids: t.Array(
      t.Union([
        t.String({ format: 'uuid', description: 'The ID of the relevant Transaction or `null`.' }),
        t.Null(),
      ]),
    ),
    updated_at: t.Date(),
  },
  { minProperties: 13, additionalProperties: false },
)

export const ReversalCreateRequestSchema = t.Object({
  ledger_transaction: t.Optional(LedgerTransactionCreateRequestSchema),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { foo: 'bar', key: 'value', modern: 'treasury' },
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  reason: t.UnionEnum(
    [
      'duplicate',
      'incorrect_amount',
      'incorrect_receiving_account',
      'date_earlier_than_intended',
      'date_later_than_intended',
    ],
    {
      description:
        'The reason for the reversal. Must be one of `duplicate`, `incorrect_amount`, `incorrect_receiving_account`, `date_earlier_than_intended`, `date_later_than_intended`.',
      default: undefined,
    },
  ),
})

export const RoutingDetailCreateRequestSchema = t.Object({
  payment_type: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'ach',
          'au_becs',
          'bacs',
          'book',
          'card',
          'chats',
          'check',
          'cross_border',
          'dk_nets',
          'eft',
          'gb_fps',
          'masav',
          'mx_ccen',
          'neft',
          'nics',
          'nz_becs',
          'pl_elixir',
          'rtp',
          'se_bankgirot',
          'sepa',
          'sg_giro',
          'sic',
          'stablecoin',
          'wire',
          'zengin',
        ],
        {
          description:
            'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  routing_number: t.String({ description: 'The routing number of the bank.' }),
  routing_number_type: t.UnionEnum(
    [
      'aba',
      'au_bsb',
      'br_codigo',
      'ca_cpa',
      'chips',
      'cnaps',
      'dk_interbank_clearing_code',
      'gb_sort_code',
      'hk_interbank_clearing_code',
      'il_bank_code',
      'in_ifsc',
      'jp_zengin_code',
      'mx_bank_identifier',
      'my_branch_code',
      'nz_national_clearing_code',
      'pl_national_clearing_code',
      'se_bankgiro_clearing_code',
      'sg_interbank_clearing_code',
      'swift',
      'vasp',
      'za_national_clearing_code',
    ],
    {
      description:
        'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
      default: undefined,
    },
  ),
})

export const RoutingNumberLookupRequestSchema = t.Object(
  {
    bank_address: t.Optional(AddressRequestSchema),
    bank_name: t.Optional(t.String({ description: 'The name of the bank.' })),
    routing_number: t.Optional(t.String({ description: 'The routing number of the bank.' })),
    routing_number_type: t.Optional(
      t.UnionEnum(
        [
          'aba',
          'au_bsb',
          'ca_cpa',
          'gb_sort_code',
          'in_ifsc',
          'nz_national_clearing_code',
          'se_bankgiro_clearing_code',
          'swift',
          'vasp',
          'za_national_clearing_code',
        ],
        {
          description:
            "The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details. In sandbox mode we currently only support `aba` and `swift` with routing numbers '123456789' and 'GRINUST0XXX' respectively.",
          default: undefined,
        },
      ),
    ),
    sanctions: t.Optional(
      t.Object(
        {},
        {
          description:
            'An object containing key-value pairs, each with a sanctions list as the key and a boolean value representing whether the bank is on that particular sanctions list. Currently, this includes eu_con, uk_hmt, us_ofac, and un sanctions lists.',
        },
      ),
    ),
    supported_payment_types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ach',
            'au_becs',
            'bacs',
            'book',
            'card',
            'chats',
            'check',
            'cross_border',
            'dk_nets',
            'eft',
            'gb_fps',
            'masav',
            'mx_ccen',
            'neft',
            'nics',
            'nz_becs',
            'pl_elixir',
            'rtp',
            'se_bankgirot',
            'sepa',
            'sg_giro',
            'sic',
            'stablecoin',
            'wire',
            'zengin',
          ],
          { default: undefined },
        ),
        {
          maxItems: 25,
          example: [
            'ach',
            'au_becs',
            'bacs',
            'book',
            'card',
            'chats',
            'check',
            'cross_border',
            'dk_nets',
            'eft',
            'gb_fps',
            'masav',
            'mx_ccen',
            'neft',
            'nics',
            'nz_becs',
            'pl_elixir',
            'rtp',
            'se_bankgirot',
            'sepa',
            'sg_giro',
            'sic',
            'stablecoin',
            'wire',
            'zengin',
          ],
          description:
            "An array of payment types that are supported for this routing number. This can include `ach`, `wire`, `rtp`, `sepa`, `bacs`, `au_becs`, and 'fednow' currently.",
        },
      ),
    ),
  },
  { minProperties: 5, additionalProperties: false },
)

export const StandaloneIdentificationCreateRequestSchema = t.Object({
  documents: t.Optional(
    t.Array(
      t.Object({
        document_type: t.UnionEnum(
          [
            'articles_of_incorporation',
            'certificate_of_good_standing',
            'ein_letter',
            'generic',
            'identification_back',
            'identification_front',
            'proof_of_address',
          ],
          { description: 'A category given to the document, can be `null`.', default: undefined },
        ),
        file_data: t.String({ description: 'Base64-encoded file content for the document.' }),
        filename: t.Optional(t.String({ description: 'The original filename of the document.' })),
      }),
      { description: 'A list of documents to attach to the identification.' },
    ),
  ),
  expiration_date: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date when the Identification is no longer considered valid by the issuing authority.',
      }),
      t.Null(),
    ]),
  ),
  id_number: t.String({ description: 'The ID number of identification document.' }),
  id_type: t.UnionEnum(
    [
      'ad_nrt',
      'ae_eid',
      'ae_trn',
      'ag_tin',
      'ai_tin',
      'al_nid',
      'al_nipt',
      'am_tin',
      'ao_nif',
      'ar_cuil',
      'ar_cuit',
      'at_atin',
      'at_vat',
      'au_abn',
      'au_tfn',
      'aw_tin',
      'az_pin',
      'bb_tin',
      'bd_tin',
      'be_ent',
      'be_nrn',
      'bf_ifu',
      'bg_egn',
      'bh_cpr',
      'bh_vat',
      'bj_ifu',
      'bo_nit',
      'br_cnpj',
      'br_cpf',
      'bs_tin',
      'bt_bin',
      'bw_tin',
      'bz_tin',
      'ca_bn',
      'ca_sin',
      'ch_ahv',
      'ch_uid',
      'ci_ncc',
      'cl_run',
      'cl_rut',
      'cm_niu',
      'co_cedulas',
      'co_nit',
      'cr_cpf',
      'cw_crib',
      'cy_tin',
      'cz_ico',
      'cz_rc',
      'de_stid',
      'de_stnr',
      'de_vat',
      'dk_cpr',
      'dk_cvr',
      'dm_tin',
      'do_cedula',
      'do_rnc',
      'drivers_license',
      'ec_ruc',
      'ee_ik',
      'ee_rk',
      'es_nie',
      'es_nif',
      'fi_hetu',
      'fi_ytj',
      'fj_tin',
      'fo_ptal',
      'fr_nif',
      'fr_siren',
      'fr_vat',
      'gb_nino',
      'gb_utr',
      'gb_vat',
      'gd_tin',
      'ge_ic',
      'ge_pn',
      'ge_tin',
      'generic_international',
      'gg_sin',
      'gh_pin',
      'gh_tin',
      'gi_trn',
      'gl_cpr',
      'gl_ger',
      'gm_tin',
      'gr_vat',
      'gt_nit',
      'hk_brn',
      'hk_hkid',
      'hn_id',
      'hn_rtn',
      'hr_oib',
      'hu_adj',
      'hu_anum',
      'id_nik',
      'id_npwp',
      'ie_pps',
      'ie_trn',
      'il_cn',
      'il_pin',
      'im_trn',
      'in_lei',
      'is_knt',
      'it_cf',
      'it_piva',
      'je_ssn',
      'je_tin',
      'jm_trn',
      'jo_tin',
      'jp_hb',
      'jp_mn',
      'ke_pin',
      'kg_pin',
      'kn_tin',
      'kr_brn',
      'kr_crn',
      'kr_rrn',
      'kw_cid',
      'kz_bin',
      'kz_iin',
      'la_tin',
      'lc_tin',
      'li_peid',
      'lk_tin',
      'ls_tin',
      'lt_ak',
      'lt_jak',
      'lu_mtc',
      'lu_vat',
      'lv_pk',
      'lv_rn',
      'md_idnp',
      'me_jmbg',
      'me_pib',
      'mg_nif',
      'mh_ssn',
      'mo_bir',
      'mo_tin_b',
      'mo_tin_i',
      'mr_nif',
      'mt_tin',
      'mt_vat',
      'mu_tan',
      'mw_tpin',
      'mx_curp',
      'mx_ine',
      'mx_rfc',
      'my_npc',
      'my_nric',
      'my_tin_b',
      'mz_nuit',
      'na_tin',
      'national_id',
      'nl_bsn',
      'nl_btw',
      'nl_rsin',
      'no_fdn',
      'no_mva',
      'no_orgnr',
      'nr_tin',
      'nz_ird',
      'om_cid',
      'pa_cedula',
      'pa_ruc',
      'passport',
      'pe_ruc',
      'pg_tin',
      'ph_tin',
      'pl_nip',
      'pl_pesel',
      'pt_nif',
      'py_ruc',
      'qa_qid',
      'qa_tin',
      'ro_cnp',
      'ro_cui',
      'rw_tin',
      'sa_tin',
      'sa_vat',
      'se_orgnr',
      'se_pnmr',
      'sg_fin',
      'sg_nric',
      'sg_uen',
      'si_dav',
      'si_tin',
      'sk_ico',
      'sk_rc',
      'sl_tin',
      'sm_ssi',
      'sz_tin',
      'tg_nif',
      'th_jid',
      'th_pin',
      'tj_inn',
      'to_tin',
      'tr_tckn',
      'tt_bir',
      'tw_nric',
      'tw_ubn',
      'ug_tin',
      'us_ein',
      'us_itin',
      'us_ssn',
      'uy_rut',
      'uz_inn',
      'uz_pin',
      'vn_tin',
      'za_trn',
      'za_vat',
      'zm_tpin',
    ],
    { description: 'The type of ID number.', default: undefined },
  ),
  issuing_country: t.Optional(
    t.Union([
      t.String({
        description:
          'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
      }),
      t.Null(),
    ]),
  ),
  issuing_region: t.Optional(
    t.Union([
      t.String({ description: 'The region in which the identifcation was issued.' }),
      t.Null(),
    ]),
  ),
  legal_entity_id: t.String({
    description: 'The ID of the Legal Entity the identification belongs to.',
  }),
})

export const TransactionLineItemSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "If a matching object exists in Modern Treasury, `amount` will be populated. Value in specified currency's smallest unit (taken from parent Transaction).",
    }),
    counterparty_id: t.Union([
      t.String({ description: 'The ID for the counterparty for this transaction line item.' }),
      t.Null(),
    ]),
    created_at: t.Date(),
    description: t.String({
      description:
        'If no matching object is found, `description` will be a free-form text field describing the line item. This field may contain personally identifiable information (PII) and is not included in API responses by default. Learn more about changing your settings at https://docs.moderntreasury.com/reference/personally-identifiable-information.',
    }),
    discarded_at: t.Union([t.Date(), t.Null()]),
    expected_payment_id: t.Union([
      t.String({ description: 'The ID of the reconciled Expected Payment, otherwise `null`.' }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment, or false if it exists in the test environment.',
    }),
    object: t.String(),
    reconcilable: t.Boolean({
      description:
        'Describes whether this line item should be counted towards the corresponding transaction’s reconciliation.',
    }),
    reconciliation_group_id: t.Union([
      t.String({
        description:
          'The ID of the reconciliation group this line item belongs to, otherwise `null`.',
      }),
      t.Null(),
    ]),
    transactable_id: t.Union([
      t.String({
        description:
          'If a matching object exists in Modern Treasury, the ID will be populated here, otherwise `null`.',
      }),
      t.Null(),
    ]),
    transactable_type: t.Union([
      t.UnionEnum(
        ['incoming_payment_detail', 'payment_order', 'payment_order_attempt', 'return', 'reversal'],
        {
          description:
            'If a matching object exists in Modern Treasury, the type will be populated here, otherwise `null`.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    transaction_id: t.String({ description: 'The ID of the parent transaction.' }),
    type: t.UnionEnum(['originating', 'receiving'], {
      description:
        'Indicates whether the line item is `originating` or `receiving` (see https://www.moderntreasury.com/journal/beginners-guide-to-ach for more).',
      default: undefined,
    }),
    updated_at: t.Date(),
  },
  { minProperties: 16, additionalProperties: false },
)

export const TransactionLineItemCreateRequestSchema = t.Object({
  amount: t.Integer({
    maximum: 9007199254740991,
    description:
      "If a matching object exists in Modern Treasury, `amount` will be populated. Value in specified currency's smallest unit (taken from parent Transaction).",
  }),
  expected_payment_id: t.String({
    format: 'uuid',
    description: 'The ID of the reconciled Expected Payment, otherwise `null`.',
  }),
  transaction_id: t.String({ format: 'uuid', description: 'The ID of the parent transaction.' }),
})

export const VirtualAccountCreateRequestSchema = t.Object({
  account_details: t.Optional(
    t.Array(AccountDetailCreateRequestSchema, {
      description: 'An array of account detail objects.',
    }),
  ),
  counterparty_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'The ID of the counterparty that the virtual account belongs to.',
    }),
  ),
  credit_ledger_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The ID of a credit normal ledger account. When money leaves the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present.',
    }),
  ),
  debit_ledger_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present.',
    }),
  ),
  description: t.Optional(t.String({ description: 'An optional description for internal use.' })),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'A user-defined identifier for the virtual account.' }),
      t.Null(),
    ]),
  ),
  internal_account_id: t.String({
    format: 'uuid',
    description: 'The ID of the internal account that this virtual account is associated with.',
  }),
  ledger_account: t.Optional(LedgerAccountCreateRequestSchema),
  ledger_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description: "The ledger account that you'd like to link to the virtual account.",
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: t.String({ description: 'The name of the virtual account.' }),
  party_address: t.Optional(AddressRequestSchema),
  routing_details: t.Optional(
    t.Array(RoutingDetailCreateRequestSchema, {
      description: 'An array of routing detail objects.',
    }),
  ),
  virtual_account_setting_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'The ID of the virtual account setting used to allocate this virtual account.',
    }),
  ),
})

export const VirtualAccountSettingSchema = t.Object(
  {
    created_at: t.Date(),
    external_id: t.Union([
      t.String({ description: 'A user-defined identifier for the virtual account setting.' }),
      t.Null(),
    ]),
    id: t.String({ format: 'uuid' }),
    live_mode: t.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: t.String(),
    updated_at: t.Date(),
  },
  { minProperties: 6, additionalProperties: false },
)

export const VirtualAccountSettingCreateRequestSchema = t.Object({
  allocation_identifier: t.Optional(
    t.Union([
      t.String({
        description:
          'The prefix, suffix, or bank-assigned identifier for the virtual account numbers.',
      }),
      t.Null(),
    ]),
  ),
  allocation_length: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total length of generated virtual account numbers.',
      }),
      t.Null(),
    ]),
  ),
  allocation_range_end: t.Optional(
    t.Union([
      t.String({ description: 'The inclusive end of the virtual account number range.' }),
      t.Null(),
    ]),
  ),
  allocation_range_start: t.Optional(
    t.Union([
      t.String({ description: 'The inclusive start of the virtual account number range.' }),
      t.Null(),
    ]),
  ),
  allocation_type: t.String({
    description: 'The method used to allocate virtual account numbers.',
  }),
  external_id: t.Optional(
    t.Union([
      t.String({ description: 'A user-defined identifier for the virtual account setting.' }),
      t.Null(),
    ]),
  ),
  generated_allocation_identifier_length: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The length of a generated virtual account setting prefix.',
      }),
      t.Null(),
    ]),
  ),
  internal_account_id: t.String({
    format: 'uuid',
    description: 'The ID of the internal account for the virtual account setting.',
  }),
})

export const VirtualAccountUpdateRequestSchema = t.Object({
  counterparty_id: t.Optional(t.String({ format: 'uuid' })),
  ledger_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description: "The ledger account that you'd like to link to the virtual account.",
    }),
  ),
  metadata: t.Optional(t.Record(t.String(), t.String())),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  party_address: t.Optional(t.Union([AddressRequestSchema, t.Null()])),
})
