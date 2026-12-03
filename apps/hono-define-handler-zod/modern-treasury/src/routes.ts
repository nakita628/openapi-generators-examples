import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountCapabilitySchema = z
  .looseObject({
    created_at: z.iso.datetime({ offset: true }),
    direction: z
      .enum(['credit', 'debit'])
      .meta({
        description:
          'One of `debit` or `credit`. Indicates the direction of money movement this capability is responsible for.',
      }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    identifier: z
      .string()
      .nullable()
      .meta({
        description:
          'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
      }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    payment_type: z
      .enum([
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
      ])
      .meta({
        description:
          'Indicates the the type of payment this capability is responsible for originating.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 9)
  .refine((val) => Object.keys(val).length <= 9)

export type AccountCapability = z.infer<typeof AccountCapabilitySchema>

export const AccountCapabilityUpdateRequestSchema = z
  .strictObject({
    identifier: z
      .string()
      .meta({
        description:
          'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
      }),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .refine((val) => Object.keys(val).length <= 1)

export type AccountCapabilityUpdateRequest = z.infer<typeof AccountCapabilityUpdateRequestSchema>

export const AccountCollectionFlowSchema = z
  .strictObject({
    client_token: z
      .string()
      .meta({
        description:
          'The client token of the account collection flow.  This token can be used to embed account collection in your client-side application.',
      })
      .exactOptional(),
    counterparty_id: z
      .uuid()
      .meta({
        description:
          'The ID of a counterparty. An external account created with this flow will be associated with this counterparty.',
      }),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    external_account_id: z
      .uuid()
      .nullable()
      .meta({ description: 'If present, the ID of the external account created using this flow.' })
      .exactOptional(),
    id: z.uuid().exactOptional(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      })
      .exactOptional(),
    object: z.string().exactOptional(),
    payment_types: z.array(
      z
        .enum(['ach', 'wire'])
        .meta({
          description:
            'An account created with this flow will support payments of one of these types.',
        }),
    ),
    receiving_countries: z
      .array(
        z
          .enum([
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
          ])
          .meta({
            description:
              'An account created with this flow will support wires from the US to these countries.',
          }),
      )
      .exactOptional(),
    status: z
      .enum(['cancelled', 'completed', 'expired', 'pending'])
      .meta({
        description:
          'The current status of the account collection flow. One of `pending`, `completed`, `expired`, or `cancelled`.',
      })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 10)

export type AccountCollectionFlow = z.infer<typeof AccountCollectionFlowSchema>

export const AccountCollectionFlowCreateRequestSchema = z.object({
  counterparty_id: z.uuid().meta({ description: 'Required.' }),
  payment_types: z.array(
    z.string().meta({ description: 'Required. At least one of `ach`, `wire` or `check`.' }),
  ),
  receiving_countries: z
    .array(
      z
        .enum([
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
        ])
        .meta({ description: 'Optional. Array of 3-digit ISO country codes.' }),
    )
    .exactOptional(),
})

export type AccountCollectionFlowCreateRequest = z.infer<
  typeof AccountCollectionFlowCreateRequestSchema
>

export const AccountCollectionFlowUpdateRequestSchema = z.object({
  status: z
    .literal('cancelled')
    .meta({
      description:
        'Required. The updated status of the account collection flow. Can only be used to mark a flow as `cancelled`.',
    }),
})

export type AccountCollectionFlowUpdateRequest = z.infer<
  typeof AccountCollectionFlowUpdateRequestSchema
>

export const AccountDetailSchema = z
  .strictObject({
    account_number: z
      .string()
      .meta({ description: 'The account number for the bank account.' })
      .exactOptional(),
    account_number_safe: z
      .string()
      .meta({ description: 'The last 4 digits of the account_number.' }),
    account_number_type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
      }),
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 8)
  .refine((val) => Object.keys(val).length <= 9)

export type AccountDetail = z.infer<typeof AccountDetailSchema>

export const AccountDetailCreateRequestSchema = z.object({
  account_number: z.string().meta({ description: 'The account number for the bank account.' }),
  account_number_type: z
    .enum([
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
    ])
    .meta({
      description:
        'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
    })
    .exactOptional(),
})

export type AccountDetailCreateRequest = z.infer<typeof AccountDetailCreateRequestSchema>

export const AccountingSchema = z
  .object({
    account_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      })
      .exactOptional(),
    class_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ deprecated: true })

export type Accounting = z.infer<typeof AccountingSchema>

export const AccountsTypeSchema = z.enum(['external_accounts', 'internal_accounts'])

export type AccountsType = z.infer<typeof AccountsTypeSchema>

export const AddressSchema = z
  .strictObject({
    country: z
      .string()
      .nullable()
      .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
    created_at: z.iso.datetime({ offset: true }),
    id: z.uuid(),
    line1: z.string().nullable(),
    line2: z.string().nullable(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    locality: z
      .string()
      .nullable()
      .meta({
        description:
          'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      }),
    object: z.string(),
    postal_code: z.string().nullable().meta({ description: 'The postal code of the address.' }),
    region: z
      .string()
      .nullable()
      .meta({
        description:
          'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 11)
  .nullable()

export type Address = z.infer<typeof AddressSchema>

export const AddressRequestSchema = z.object({
  country: z
    .string()
    .nullable()
    .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' })
    .exactOptional(),
  line1: z.string().nullable().exactOptional(),
  line2: z.string().nullable().exactOptional(),
  locality: z
    .string()
    .nullable()
    .meta({
      description:
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
    })
    .exactOptional(),
  postal_code: z
    .string()
    .nullable()
    .meta({ description: 'The postal code of the address.' })
    .exactOptional(),
  region: z
    .string()
    .nullable()
    .meta({
      description:
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
    })
    .exactOptional(),
})

export type AddressRequest = z.infer<typeof AddressRequestSchema>

export const AlertConditionSchema = z
  .strictObject({
    field: z
      .string()
      .meta({
        description:
          'One of `available_balance_amount`, `pending_balance_amount`, `posted_balance_amount`, `ledger_account_lock_version`.',
      }),
    operator: z
      .string()
      .meta({
        description:
          'A logical operator to compare the `field` against the `value`. One of `less_than`, `less_than_or_equals`, `equals`, `greater_than_or_equals`, `greater_than`.',
      }),
    value: z
      .int()
      .meta({
        description:
          "The monitor's `current_ledger_account_balance_state.triggered` will be `true` when comparing the `field` to this integer value using the `operator` is logically true.",
      }),
  })
  .refine((val) => Object.keys(val).length >= 3)

export type AlertCondition = z.infer<typeof AlertConditionSchema>

export const AlertConditionCreateRequestSchema = z.object({
  field: z
    .string()
    .meta({
      description:
        'One of `available_balance_amount`, `pending_balance_amount`, `posted_balance_amount`, `ledger_account_lock_version`.',
    }),
  operator: z
    .string()
    .meta({
      description:
        'A logical operator to compare the `field` against the `value`. One of `less_than`, `less_than_or_equals`, `equals`, `greater_than_or_equals`, `greater_than`.',
    }),
  value: z
    .int()
    .meta({
      description:
        "The monitor's `current_ledger_account_balance_state.triggered` will be `true` when comparing the `field` to this integer value using the `operator` is logically true.",
    }),
})

export type AlertConditionCreateRequest = z.infer<typeof AlertConditionCreateRequestSchema>

export const AsyncResponseSchema = z
  .strictObject({ id: z.uuid(), object: z.string() })
  .refine((val) => Object.keys(val).length >= 2)

export type AsyncResponse = z.infer<typeof AsyncResponseSchema>

export const CurrencySchema = z
  .enum([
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
  ])
  .meta({ description: 'Three-letter ISO currency code.' })

export type Currency = z.infer<typeof CurrencySchema>

export const BalanceSchema = z
  .strictObject({
    amount: z.int().meta({ description: 'The balance amount.' }),
    amount_string: z
      .string()
      .meta({
        description:
          'The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    as_of_date: z.iso
      .date()
      .nullable()
      .meta({ description: 'The date on which the balance became true for the account.' }),
    as_of_time: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .nullable()
      .meta({ description: 'The time on which the balance became true for the account.' }),
    balance_type: z
      .enum([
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
      ])
      .meta({
        description:
          "The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`.",
      }),
    created_at: z.iso.datetime({ offset: true }),
    currency: CurrencySchema.meta({ description: 'The currency of the balance.' }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
    value_date: z.iso
      .date()
      .nullable()
      .meta({ description: 'The date on which the balance becomes available.' }),
    vendor_code: z
      .string()
      .meta({ description: 'The code used by the bank when reporting this specific balance.' }),
    vendor_code_type: z
      .string()
      .nullable()
      .meta({
        description:
          'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`.',
      }),
  })
  .refine((val) => Object.keys(val).length >= 14)

export type Balance = z.infer<typeof BalanceSchema>

export const BalanceCreateRequestSchema = z
  .strictObject({
    amount: z.int().meta({ description: 'The balance amount.' }).exactOptional(),
    amount_string: z
      .string()
      .meta({
        description:
          'The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      })
      .exactOptional(),
    balance_type: z
      .enum([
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
      ])
      .meta({
        description:
          "The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`.",
      }),
    vendor_code: z
      .string()
      .meta({ description: 'The code used by the bank when reporting this specific balance.' }),
    vendor_code_type: z
      .string()
      .nullable()
      .meta({
        description:
          'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`.',
      }),
  })
  .refine((val) => Object.keys(val).length >= 3)
  .meta({ description: 'At least one of "amount" or "amount_string" is required.' })

export type BalanceCreateRequest = z.infer<typeof BalanceCreateRequestSchema>

export const BalanceReportSchema = z
  .strictObject({
    as_of_date: z.iso.date().meta({ description: 'The date of the balance report in local time.' }),
    as_of_time: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .meta({ description: 'The time (24-hour clock) of the balance report in local time.' }),
    balance_report_type: z
      .enum(['intraday', 'other', 'previous_day', 'real_time'])
      .meta({
        description:
          'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
      }),
    balances: z.array(BalanceSchema).meta({ description: 'An array of `Balance` objects.' }),
    created_at: z.iso.datetime({ offset: true }),
    id: z.uuid(),
    internal_account_id: z
      .uuid()
      .meta({ description: "The ID of one of your organization's Internal Accounts." }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 10)

export type BalanceReport = z.infer<typeof BalanceReportSchema>

export const BalanceReportCreateRequestSchema = z.object({
  as_of_date: z.iso.date().meta({ description: 'The date of the balance report in local time.' }),
  as_of_time: z
    .string()
    .meta({ description: 'The time (24-hour clock) of the balance report in local time.' }),
  balance_report_type: z
    .enum(['intraday', 'other', 'previous_day', 'real_time'])
    .meta({
      description:
        'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
    }),
  balances: z
    .array(BalanceCreateRequestSchema)
    .meta({ description: 'An array of `Balance` objects.' }),
})

export type BalanceReportCreateRequest = z.infer<typeof BalanceReportCreateRequestSchema>

export const BulkErrorSchema = z
  .strictObject({
    created_at: z.iso.datetime({ offset: true }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    request_errors: z.array(
      z.object({
        code: z.string().exactOptional(),
        message: z.string().exactOptional(),
        parameter: z.string().exactOptional(),
      }),
    ),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 6)

export type BulkError = z.infer<typeof BulkErrorSchema>

export const BulkRequestSchema = z
  .strictObject({
    action_type: z
      .enum(['create', 'update', 'delete'])
      .meta({ description: 'One of create, or update.' }),
    created_at: z.iso.datetime({ offset: true }),
    failed_result_count: z
      .int()
      .meta({ description: 'Total number of failed bulk results so far for this request' }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    resource_type: z
      .enum([
        'payment_order',
        'ledger_account',
        'ledger_transaction',
        'expected_payment',
        'transaction',
        'transaction_line_item',
      ])
      .meta({ description: 'One of payment_order, expected_payment, or ledger_transaction.' }),
    status: z
      .enum(['pending', 'processing', 'completed'])
      .meta({ description: 'One of pending, processing, or completed.' }),
    success_result_count: z
      .int()
      .meta({ description: 'Total number of successful bulk results so far for this request' }),
    total_resource_count: z
      .int()
      .meta({
        description:
          'Total number of items in the `resources` array. Once a bulk request is completed, `success_result_count` + `failed_result_count` will be equal to `total_result_count`.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 12)

export type BulkRequest = z.infer<typeof BulkRequestSchema>

export const LedgerEntryCreateRequestSchema = z
  .object({
    amount: z
      .int()
      .meta({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      })
      .exactOptional(),
    amount_string: z
      .string()
      .meta({
        description:
          'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      })
      .exactOptional(),
    available_balance_amount: z
      .record(z.string(), z.int())
      .nullable()
      .meta({
        description:
          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
      })
      .exactOptional(),
    direction: z
      .enum(['credit', 'debit'])
      .meta({
        description:
          "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      }),
    effective_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      })
      .exactOptional(),
    ledger_account_id: z
      .uuid()
      .meta({ description: 'The ledger account that this ledger entry is associated with.' }),
    lock_version: z
      .int()
      .nullable()
      .meta({
        description:
          'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      })
      .exactOptional(),
    pending_balance_amount: z
      .record(z.string(), z.int())
      .nullable()
      .meta({
        description:
          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
      })
      .exactOptional(),
    posted_balance_amount: z
      .record(z.string(), z.int())
      .nullable()
      .meta({
        description:
          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
      })
      .exactOptional(),
    show_resulting_ledger_account_balances: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If true, response will include the balance of the associated ledger account for the entry.',
      })
      .exactOptional(),
  })
  .meta({ description: 'At least one of "amount" or "amount_string" is required.' })

export type LedgerEntryCreateRequest = z.infer<typeof LedgerEntryCreateRequestSchema>

export const LedgerTransactionCreateRequestSchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({ description: 'An optional description for internal use.' })
    .exactOptional(),
  effective_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    })
    .exactOptional(),
  effective_date: z.iso
    .date()
    .meta({
      description:
        'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
    })
    .exactOptional(),
  external_id: z
    .string()
    .meta({
      description:
        'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
    })
    .exactOptional(),
  ledger_entries: z
    .array(LedgerEntryCreateRequestSchema)
    .meta({ description: 'An array of ledger entry objects.' }),
  ledgerable_id: z
    .uuid()
    .meta({
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
    })
    .exactOptional(),
  ledgerable_type: z
    .enum(['expected_payment', 'incoming_payment_detail', 'payment_order', 'return', 'reversal'])
    .meta({
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  status: z
    .enum(['archived', 'pending', 'posted'])
    .meta({ description: 'To post a ledger transaction at creation, use `posted`.' })
    .exactOptional(),
})

export type LedgerTransactionCreateRequest = z.infer<typeof LedgerTransactionCreateRequestSchema>

export const LineItemRequestSchema = z.object({
  accounting_category_id: z
    .string()
    .nullable()
    .meta({
      description:
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
    })
    .exactOptional(),
  amount: z
    .int()
    .meta({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'A free-form description of the line item.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
})

export type LineItemRequest = z.infer<typeof LineItemRequestSchema>

export const ExternalAccountTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Can be `checking`, `savings` or `other`.' })

export type ExternalAccountType = z.infer<typeof ExternalAccountTypeSchema>

export const ContactDetailCreateRequestSchema = z.object({
  contact_identifier: z.string().exactOptional(),
  contact_identifier_type: z.enum(['email', 'phone_number', 'website']).exactOptional(),
})

export type ContactDetailCreateRequest = z.infer<typeof ContactDetailCreateRequestSchema>

export const LedgerAccountCreateRequestSchema = z.object({
  currency: z.string().meta({ description: 'The currency of the ledger account.' }),
  currency_exponent: z
    .int()
    .nullable()
    .meta({ description: 'The currency exponent of the ledger account.' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description of the ledger account.' })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  ledger_account_category_ids: z
    .array(z.uuid())
    .meta({
      description:
        'The array of ledger account category ids that this ledger account should be a child of.',
    })
    .exactOptional(),
  ledger_id: z.uuid().meta({ description: 'The id of the ledger that this account belongs to.' }),
  ledgerable_id: z
    .uuid()
    .meta({
      description:
        'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
    })
    .exactOptional(),
  ledgerable_type: z
    .enum(['external_account', 'internal_account', 'virtual_account'])
    .meta({
      description:
        'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the ledger account.' }),
  normal_balance: z
    .enum(['credit', 'debit'])
    .meta({ description: 'The normal balance of the ledger account.' }),
})

export type LedgerAccountCreateRequest = z.infer<typeof LedgerAccountCreateRequestSchema>

export const PaymentOrderSubtypeSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description:
      'An additional layer of classification for the type of payment order you are doing. This field is only used for `ach` payment orders currently. For `ach`  payment orders, the `subtype`  represents the SEC code. We currently support `CCD`, `PPD`, `IAT`, `CTX`, `WEB`, `CIE`, and `TEL`.',
  })

export type PaymentOrderSubtype = z.infer<typeof PaymentOrderSubtypeSchema>

export const PaymentOrderTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'One of `ach`, `se_bankgirot`, `eft`, `wire`, `check`, `book`, `rtp`, `sepa`, `bacs`, `au_becs`, `neft`, `nics`, `nz_national_clearing_code`, `sic`, `zengin`.',
  })

export type PaymentOrderType = z.infer<typeof PaymentOrderTypeSchema>

export const PaymentOrderAsyncCreateRequestSchema = z.object({
  accounting: AccountingSchema.exactOptional(),
  accounting_category_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      deprecated: true,
    })
    .exactOptional(),
  accounting_ledger_class_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
      deprecated: true,
    })
    .exactOptional(),
  amount: z
    .int()
    .meta({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
    }),
  charge_bearer: z
    .enum(['shared', 'sender', 'receiver'])
    .nullable()
    .meta({
      description:
        'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
    })
    .exactOptional(),
  currency: CurrencySchema.meta({
    description: 'Defaults to the currency of the originating account.',
  }).exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'An optional description for internal use.' })
    .exactOptional(),
  direction: z
    .enum(['credit', 'debit'])
    .meta({
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
  effective_date: z.iso
    .date()
    .meta({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    })
    .exactOptional(),
  end_to_end_id: z
    .string()
    .nullable()
    .meta({
      description:
        'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
    })
    .exactOptional(),
  expires_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'RFP payments require an expires_at. This value must be past the effective_date.',
    })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  fallback_type: z
    .literal('ach')
    .meta({
      description:
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
    })
    .exactOptional(),
  foreign_exchange_contract: z
    .string()
    .nullable()
    .meta({
      description:
        'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
    })
    .exactOptional(),
  foreign_exchange_indicator: z
    .enum(['fixed_to_variable', 'variable_to_fixed'])
    .nullable()
    .meta({
      description:
        'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
    })
    .exactOptional(),
  ledger_transaction: LedgerTransactionCreateRequestSchema.meta({
    description:
      'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
  }).exactOptional(),
  ledger_transaction_id: z
    .uuid()
    .meta({
      description:
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
    })
    .exactOptional(),
  line_items: z
    .array(LineItemRequestSchema)
    .meta({
      description: 'An array of line items that must sum up to the amount of the payment order.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  nsf_protected: z
    .boolean()
    .meta({
      description:
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
    })
    .exactOptional(),
  originating_account_id: z
    .uuid()
    .meta({ description: "The ID of one of your organization's internal accounts." }),
  originating_party_address: z
    .object({
      country: z
        .string()
        .nullable()
        .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' })
        .exactOptional(),
      line1: z.string().nullable().exactOptional(),
      line2: z.string().nullable().exactOptional(),
      locality: z
        .string()
        .nullable()
        .meta({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        })
        .exactOptional(),
      postal_code: z
        .string()
        .nullable()
        .meta({ description: 'The postal code of the address.' })
        .exactOptional(),
      region: z
        .string()
        .nullable()
        .meta({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
    })
    .exactOptional(),
  originating_party_name: z
    .string()
    .nullable()
    .meta({
      description:
        "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
    })
    .exactOptional(),
  originating_secondary_party_name: z
    .string()
    .max(35)
    .nullable()
    .meta({
      description:
        "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
    })
    .exactOptional(),
  priority: z
    .enum(['high', 'normal'])
    .meta({
      description:
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
    })
    .exactOptional(),
  process_after: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
    })
    .exactOptional(),
  purpose: z
    .string()
    .nullable()
    .meta({
      description:
        'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
    })
    .exactOptional(),
  receiving_account: z
    .object({
      account_details: z
        .array(
          z.object({
            account_number: z.string(),
            account_number_type: z
              .enum([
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
              ])
              .exactOptional(),
          }),
        )
        .exactOptional(),
      account_type: ExternalAccountTypeSchema.exactOptional(),
      contact_details: z.array(ContactDetailCreateRequestSchema).exactOptional(),
      external_id: z
        .string()
        .nullable()
        .meta({ description: 'An optional user-defined 180 character unique identifier.' })
        .exactOptional(),
      ledger_account: LedgerAccountCreateRequestSchema.meta({
        description:
          'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
      }).exactOptional(),
      metadata: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        })
        .exactOptional(),
      name: z
        .string()
        .nullable()
        .meta({
          description:
            "A nickname for the external account. This is only for internal usage and won't affect any payments",
        })
        .exactOptional(),
      party_address: AddressRequestSchema.meta({
        description: 'Required if receiving wire payments.',
      }).exactOptional(),
      party_identifier: z.string().exactOptional(),
      party_name: z
        .string()
        .meta({
          description:
            "If this value isn't provided, it will be inherited from the counterparty's name.",
        })
        .exactOptional(),
      party_type: z
        .enum(['business', 'individual'])
        .nullable()
        .meta({ description: 'Either `individual` or `business`.' })
        .exactOptional(),
      plaid_processor_token: z
        .string()
        .meta({
          description:
            "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
        })
        .exactOptional(),
      routing_details: z
        .array(
          z.object({
            payment_type: z
              .enum([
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
              ])
              .exactOptional(),
            routing_number: z.string(),
            routing_number_type: z.enum([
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
            ]),
          }),
        )
        .exactOptional(),
    })
    .meta({
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    })
    .exactOptional(),
  receiving_account_id: z
    .uuid()
    .meta({
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    })
    .exactOptional(),
  reconciliation_status: z
    .enum(['unreconciled', 'tentatively_reconciled', 'reconciled'])
    .meta({ description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' })
    .exactOptional(),
  remittance_information: z
    .string()
    .nullable()
    .meta({
      description:
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
    })
    .exactOptional(),
  send_remittance_advice: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
    })
    .exactOptional(),
  statement_descriptor: z
    .string()
    .nullable()
    .meta({
      description:
        "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
    })
    .exactOptional(),
  subtype: PaymentOrderSubtypeSchema.exactOptional(),
  transaction_monitoring_enabled: z
    .boolean()
    .meta({
      description:
        'A flag that determines whether a payment order should go through transaction monitoring.',
      deprecated: true,
    })
    .exactOptional(),
  type: PaymentOrderTypeSchema,
  ultimate_originating_account_id: z
    .uuid()
    .meta({
      description:
        'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
    })
    .exactOptional(),
  ultimate_originating_party_address: z
    .object({
      country: z
        .string()
        .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' })
        .exactOptional(),
      line1: z.string().exactOptional(),
      line2: z.string().exactOptional(),
      locality: z
        .string()
        .meta({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        })
        .exactOptional(),
      postal_code: z
        .string()
        .meta({ description: 'The postal code of the address.' })
        .exactOptional(),
      region: z
        .string()
        .meta({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'Address of the ultimate originator of the payment order.' })
    .exactOptional(),
  ultimate_originating_party_identifier: z
    .string()
    .nullable()
    .meta({ description: 'Identifier of the ultimate originator of the payment order.' })
    .exactOptional(),
  ultimate_originating_party_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of the ultimate originator of the payment order.' })
    .exactOptional(),
  ultimate_receiving_party_identifier: z
    .string()
    .nullable()
    .meta({ description: 'Identifier of the ultimate funds recipient.' })
    .exactOptional(),
  ultimate_receiving_party_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of the ultimate funds recipient.' })
    .exactOptional(),
  vendor_attributes: z
    .any()
    .meta({
      description:
        'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
    })
    .exactOptional(),
})

export type PaymentOrderAsyncCreateRequest = z.infer<typeof PaymentOrderAsyncCreateRequestSchema>

export const ReconciliationRuleVariableSchema = z
  .strictObject({
    amount_lower_bound: z
      .int()
      .meta({
        description:
          "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    amount_upper_bound: z
      .int()
      .meta({
        description:
          "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    counterparty_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the counterparty you expect for this payment' })
      .exactOptional(),
    currency: CurrencySchema.meta({
      description: 'Must conform to ISO 4217. Defaults to the currency of the internal account',
    }).exactOptional(),
    custom_identifiers: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'A hash of custom identifiers for this payment' })
      .exactOptional(),
    date_lower_bound: z.iso
      .date()
      .nullable()
      .meta({ description: 'The earliest date the payment may come in. Format is yyyy-mm-dd' })
      .exactOptional(),
    date_upper_bound: z.iso
      .date()
      .nullable()
      .meta({ description: 'The latest date the payment may come in. Format is yyyy-mm-dd' })
      .exactOptional(),
    direction: z
      .enum(['credit', 'debit'])
      .meta({
        description:
          'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
      }),
    internal_account_id: z
      .uuid()
      .meta({ description: 'The ID of the Internal Account for the expected payment' }),
    type: z
      .enum([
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
      ])
      .nullable()
      .meta({ description: 'One of ach, au_becs, bacs, book, check, eft, rtp, sepa, wire' })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 10)

export type ReconciliationRuleVariable = z.infer<typeof ReconciliationRuleVariableSchema>

export const ExpectedPaymentTypeSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({ description: 'One of: ach, au_becs, bacs, book, check, eft, rtp, sepa, wire.' })

export type ExpectedPaymentType = z.infer<typeof ExpectedPaymentTypeSchema>

export const ExpectedPaymentCreateRequestSchema = z.object({
  amount_lower_bound: z
    .int()
    .nullable()
    .meta({
      description:
        "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    })
    .exactOptional(),
  amount_reconciled: z
    .int()
    .nullable()
    .meta({
      description:
        "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    })
    .exactOptional(),
  amount_reconciled_direction: z
    .enum(['credit', 'debit'])
    .nullable()
    .meta({
      description:
        'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
    })
    .exactOptional(),
  amount_unreconciled: z
    .int()
    .nullable()
    .meta({
      description:
        "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    })
    .exactOptional(),
  amount_unreconciled_direction: z
    .enum(['credit', 'debit'])
    .nullable()
    .meta({
      description:
        'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
    })
    .exactOptional(),
  amount_upper_bound: z
    .int()
    .nullable()
    .meta({
      description:
        "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    })
    .exactOptional(),
  counterparty_id: z
    .uuid()
    .nullable()
    .meta({ description: 'The ID of the counterparty you expect for this payment.' })
    .exactOptional(),
  currency: CurrencySchema.meta({
    description: 'Must conform to ISO 4217. Defaults to the currency of the internal account.',
  })
    .nullable()
    .exactOptional(),
  date_lower_bound: z.iso
    .date()
    .nullable()
    .meta({ description: 'The earliest date the payment may come in. Format: yyyy-mm-dd' })
    .exactOptional(),
  date_upper_bound: z.iso
    .date()
    .nullable()
    .meta({ description: 'The latest date the payment may come in. Format: yyyy-mm-dd' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'An optional description for internal use.' })
    .exactOptional(),
  direction: z
    .enum(['credit', 'debit'])
    .nullable()
    .meta({
      description:
        'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
    })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  internal_account_id: z
    .uuid()
    .nullable()
    .meta({ description: 'The ID of the Internal Account for the expected payment.' })
    .exactOptional(),
  ledger_transaction: LedgerTransactionCreateRequestSchema.meta({
    description:
      'Specifies a ledger transaction object that will be created with the expected payment. If the ledger transaction cannot be created, then the expected payment creation will fail. The resulting ledger transaction will mirror the status of the expected payment.',
  }).exactOptional(),
  ledger_transaction_id: z
    .uuid()
    .meta({
      description:
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon expected payment creation. Once the expected payment is created, the status of the ledger transaction tracks the expected payment automatically.',
    })
    .exactOptional(),
  line_items: z.array(LineItemRequestSchema).exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  reconciliation_filters: z
    .object({})
    .nullable()
    .meta({ description: 'The reconciliation filters you have for this payment.' })
    .exactOptional(),
  reconciliation_groups: z
    .object({})
    .nullable()
    .meta({ description: 'The reconciliation groups you have for this payment.' })
    .exactOptional(),
  reconciliation_rule_variables: z
    .array(ReconciliationRuleVariableSchema)
    .meta({ description: 'An array of reconciliation rule variables for this payment.' })
    .exactOptional(),
  remittance_information: z
    .string()
    .nullable()
    .meta({
      description:
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
    })
    .exactOptional(),
  statement_descriptor: z
    .string()
    .nullable()
    .meta({
      description:
        'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
    })
    .exactOptional(),
  type: ExpectedPaymentTypeSchema.exactOptional(),
})

export type ExpectedPaymentCreateRequest = z.infer<typeof ExpectedPaymentCreateRequestSchema>

export const TransactionCreateRequestSchema = z
  .object({
    amount: z
      .int()
      .meta({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      })
      .exactOptional(),
    amount_string: z
      .string()
      .meta({
        description:
          'The transaction amount as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      })
      .exactOptional(),
    as_of_date: z.iso
      .date()
      .nullable()
      .meta({ description: 'The date on which the transaction occurred.' }),
    direction: z.string().meta({ description: 'Either `credit` or `debit`.' }),
    internal_account_id: z.uuid().meta({ description: 'The ID of the relevant Internal Account.' }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      })
      .exactOptional(),
    posted: z
      .boolean()
      .meta({
        description: 'This field will be `true` if the transaction has posted to the account.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description:
          'The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`.',
      })
      .exactOptional(),
    vendor_code: z
      .string()
      .nullable()
      .meta({
        description:
          "When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code.",
      }),
    vendor_code_type: z
      .string()
      .nullable()
      .meta({
        description:
          'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others.',
      }),
    vendor_customer_id: z
      .string()
      .nullable()
      .meta({ description: 'An identifier given to this transaction by the bank, often `null`.' })
      .exactOptional(),
    vendor_description: z
      .string()
      .nullable()
      .meta({
        description:
          'The transaction detail text that often appears in on your bank statement and in your banking portal.',
      })
      .exactOptional(),
  })
  .meta({ description: 'At least one of "amount" or "amount_string" is required.' })

export type TransactionCreateRequest = z.infer<typeof TransactionCreateRequestSchema>

export const PaymentOrderUpdateRequestSchema = z.object({
  accounting: AccountingSchema.exactOptional(),
  accounting_category_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      deprecated: true,
    })
    .exactOptional(),
  accounting_ledger_class_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
      deprecated: true,
    })
    .exactOptional(),
  amount: z
    .int()
    .meta({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
    })
    .exactOptional(),
  charge_bearer: z
    .enum(['shared', 'sender', 'receiver'])
    .nullable()
    .meta({
      description:
        'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
    })
    .exactOptional(),
  counterparty_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'Required when receiving_account_id is passed the ID of an external account.',
    })
    .exactOptional(),
  currency: CurrencySchema.meta({
    description: 'Defaults to the currency of the originating account.',
  }).exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'An optional description for internal use.' })
    .exactOptional(),
  direction: z
    .enum(['credit', 'debit'])
    .meta({
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    })
    .exactOptional(),
  effective_date: z.iso
    .date()
    .meta({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    })
    .exactOptional(),
  end_to_end_id: z
    .string()
    .nullable()
    .meta({
      description:
        'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
    })
    .exactOptional(),
  expires_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'RFP payments require an expires_at. This value must be past the effective_date.',
    })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  fallback_type: z
    .literal('ach')
    .meta({
      description:
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
    })
    .exactOptional(),
  foreign_exchange_contract: z
    .string()
    .nullable()
    .meta({
      description:
        'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
    })
    .exactOptional(),
  foreign_exchange_indicator: z
    .enum(['fixed_to_variable', 'variable_to_fixed'])
    .nullable()
    .meta({
      description:
        'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
    })
    .exactOptional(),
  line_items: z
    .array(LineItemRequestSchema)
    .meta({
      description: 'An array of line items that must sum up to the amount of the payment order.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  nsf_protected: z
    .boolean()
    .meta({
      description:
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
    })
    .exactOptional(),
  originating_account_id: z
    .uuid()
    .meta({ description: "The ID of one of your organization's internal accounts." })
    .exactOptional(),
  originating_party_address: z
    .object({
      country: z
        .string()
        .nullable()
        .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' })
        .exactOptional(),
      line1: z.string().nullable().exactOptional(),
      line2: z.string().nullable().exactOptional(),
      locality: z
        .string()
        .nullable()
        .meta({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        })
        .exactOptional(),
      postal_code: z
        .string()
        .nullable()
        .meta({ description: 'The postal code of the address.' })
        .exactOptional(),
      region: z
        .string()
        .nullable()
        .meta({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
    })
    .exactOptional(),
  originating_party_name: z
    .string()
    .nullable()
    .meta({
      description:
        "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
    })
    .exactOptional(),
  originating_secondary_party_name: z
    .string()
    .max(35)
    .nullable()
    .meta({
      description:
        "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
    })
    .exactOptional(),
  priority: z
    .enum(['high', 'normal'])
    .meta({
      description:
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
    })
    .exactOptional(),
  process_after: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
    })
    .exactOptional(),
  purpose: z
    .string()
    .nullable()
    .meta({
      description:
        'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
    })
    .exactOptional(),
  receiving_account: z
    .object({
      account_details: z
        .array(
          z.object({
            account_number: z.string(),
            account_number_type: z
              .enum([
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
              ])
              .exactOptional(),
          }),
        )
        .exactOptional(),
      account_type: ExternalAccountTypeSchema.exactOptional(),
      contact_details: z.array(ContactDetailCreateRequestSchema).exactOptional(),
      external_id: z
        .string()
        .nullable()
        .meta({ description: 'An optional user-defined 180 character unique identifier.' })
        .exactOptional(),
      ledger_account: LedgerAccountCreateRequestSchema.meta({
        description:
          'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
      }).exactOptional(),
      metadata: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        })
        .exactOptional(),
      name: z
        .string()
        .nullable()
        .meta({
          description:
            "A nickname for the external account. This is only for internal usage and won't affect any payments",
        })
        .exactOptional(),
      party_address: AddressRequestSchema.meta({
        description: 'Required if receiving wire payments.',
      }).exactOptional(),
      party_identifier: z.string().exactOptional(),
      party_name: z
        .string()
        .meta({
          description:
            "If this value isn't provided, it will be inherited from the counterparty's name.",
        })
        .exactOptional(),
      party_type: z
        .enum(['business', 'individual'])
        .nullable()
        .meta({ description: 'Either `individual` or `business`.' })
        .exactOptional(),
      plaid_processor_token: z
        .string()
        .meta({
          description:
            "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
        })
        .exactOptional(),
      routing_details: z
        .array(
          z.object({
            payment_type: z
              .enum([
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
              ])
              .exactOptional(),
            routing_number: z.string(),
            routing_number_type: z.enum([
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
            ]),
          }),
        )
        .exactOptional(),
    })
    .meta({
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    })
    .exactOptional(),
  receiving_account_id: z
    .uuid()
    .meta({
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    })
    .exactOptional(),
  reconciliation_status: z
    .enum(['unreconciled', 'tentatively_reconciled', 'reconciled'])
    .meta({ description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' })
    .exactOptional(),
  remittance_information: z
    .string()
    .nullable()
    .meta({
      description:
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
    })
    .exactOptional(),
  send_remittance_advice: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
    })
    .exactOptional(),
  statement_descriptor: z
    .string()
    .nullable()
    .meta({
      description:
        "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
    })
    .exactOptional(),
  status: z
    .enum([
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
    ])
    .meta({
      description:
        'To cancel a payment order, use `cancelled`. To redraft a returned payment order, use `approved`. To undo approval on a denied or approved payment order, use `needs_approval`.',
    })
    .exactOptional(),
  subtype: PaymentOrderSubtypeSchema.exactOptional(),
  type: PaymentOrderTypeSchema.exactOptional(),
  ultimate_originating_party_identifier: z
    .string()
    .nullable()
    .meta({
      description:
        'This represents the identifier by which the person is known to the receiver when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
    })
    .exactOptional(),
  ultimate_originating_party_name: z
    .string()
    .nullable()
    .meta({
      description:
        'This represents the name of the person that the payment is on behalf of when using the CIE subtype for ACH payments. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
    })
    .exactOptional(),
  ultimate_receiving_party_identifier: z
    .string()
    .nullable()
    .meta({
      description:
        'This represents the name of the merchant that the payment is being sent to when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
    })
    .exactOptional(),
  ultimate_receiving_party_name: z
    .string()
    .nullable()
    .meta({
      description:
        'This represents the identifier by which the merchant is known to the person initiating an ACH payment with CIE subtype. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
    })
    .exactOptional(),
})

export type PaymentOrderUpdateRequest = z.infer<typeof PaymentOrderUpdateRequestSchema>

export const ExpectedPaymentUpdateRequestSchema = z.object({
  amount_lower_bound: z
    .int()
    .nullable()
    .meta({
      description:
        "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    })
    .exactOptional(),
  amount_reconciled: z
    .int()
    .nullable()
    .meta({
      description:
        "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    })
    .exactOptional(),
  amount_reconciled_direction: z
    .enum(['credit', 'debit'])
    .nullable()
    .meta({
      description:
        'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
    })
    .exactOptional(),
  amount_unreconciled: z
    .int()
    .nullable()
    .meta({
      description:
        "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    })
    .exactOptional(),
  amount_unreconciled_direction: z
    .enum(['credit', 'debit'])
    .nullable()
    .meta({
      description:
        'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
    })
    .exactOptional(),
  amount_upper_bound: z
    .int()
    .nullable()
    .meta({
      description:
        "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    })
    .exactOptional(),
  counterparty_id: z
    .uuid()
    .nullable()
    .meta({ description: 'The ID of the counterparty you expect for this payment.' })
    .exactOptional(),
  currency: CurrencySchema.meta({
    description: 'Must conform to ISO 4217. Defaults to the currency of the internal account.',
  })
    .nullable()
    .exactOptional(),
  date_lower_bound: z.iso
    .date()
    .nullable()
    .meta({ description: 'The earliest date the payment may come in. Format: yyyy-mm-dd' })
    .exactOptional(),
  date_upper_bound: z.iso
    .date()
    .nullable()
    .meta({ description: 'The latest date the payment may come in. Format: yyyy-mm-dd' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'An optional description for internal use.' })
    .exactOptional(),
  direction: z
    .enum(['credit', 'debit'])
    .nullable()
    .meta({
      description:
        'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
    })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  internal_account_id: z
    .uuid()
    .nullable()
    .meta({ description: 'The ID of the Internal Account for the expected payment.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  reconciliation_filters: z
    .object({})
    .nullable()
    .meta({ description: 'The reconciliation filters you have for this payment.' })
    .exactOptional(),
  reconciliation_groups: z
    .object({})
    .nullable()
    .meta({ description: 'The reconciliation groups you have for this payment.' })
    .exactOptional(),
  reconciliation_rule_variables: z
    .array(ReconciliationRuleVariableSchema)
    .meta({ description: 'An array of reconciliation rule variables for this payment.' })
    .exactOptional(),
  remittance_information: z
    .string()
    .nullable()
    .meta({
      description:
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
    })
    .exactOptional(),
  statement_descriptor: z
    .string()
    .nullable()
    .meta({
      description:
        'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
    })
    .exactOptional(),
  status: z
    .literal('reconciled')
    .nullable()
    .meta({
      description:
        "The Expected Payment's status can be updated from partially_reconciled to reconciled.",
    })
    .exactOptional(),
  type: ExpectedPaymentTypeSchema.exactOptional(),
})

export type ExpectedPaymentUpdateRequest = z.infer<typeof ExpectedPaymentUpdateRequestSchema>

export const TransactionUpdateRequestSchema = z.object({
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    })
    .exactOptional(),
})

export type TransactionUpdateRequest = z.infer<typeof TransactionUpdateRequestSchema>

export const LedgerTransactionUpdateRequestSchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({ description: 'An optional description for internal use.' })
    .exactOptional(),
  effective_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({
      description:
        'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
    })
    .exactOptional(),
  ledger_entries: z
    .array(LedgerEntryCreateRequestSchema)
    .meta({ description: 'An array of ledger entry objects.' })
    .exactOptional(),
  ledgerable_id: z
    .uuid()
    .meta({
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
    })
    .exactOptional(),
  ledgerable_type: z
    .enum(['expected_payment', 'incoming_payment_detail', 'payment_order', 'return', 'reversal'])
    .meta({
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  status: z
    .enum(['archived', 'pending', 'posted'])
    .meta({ description: 'To post a ledger transaction at creation, use `posted`.' })
    .exactOptional(),
})

export type LedgerTransactionUpdateRequest = z.infer<typeof LedgerTransactionUpdateRequestSchema>

export const LedgerAccountUpdateRequestSchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description of the ledger account.' })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the ledger account.' }).exactOptional(),
})

export type LedgerAccountUpdateRequest = z.infer<typeof LedgerAccountUpdateRequestSchema>

export const BulkRequestCreateRequestSchema = z.object({
  action_type: z
    .enum(['create', 'update', 'delete'])
    .meta({ description: 'One of create, or update.' }),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  resource_type: z
    .enum([
      'payment_order',
      'ledger_account',
      'ledger_transaction',
      'expected_payment',
      'transaction',
      'transaction_line_item',
    ])
    .meta({ description: 'One of payment_order, expected_payment, or ledger_transaction.' }),
  resources: z
    .array(
      z.xor([
        PaymentOrderAsyncCreateRequestSchema,
        ExpectedPaymentCreateRequestSchema,
        LedgerTransactionCreateRequestSchema,
        LedgerAccountCreateRequestSchema,
        TransactionCreateRequestSchema,
        z.object({ id: z.uuid().exactOptional() }),
        z.intersection(PaymentOrderUpdateRequestSchema, z.object({ id: z.uuid().exactOptional() })),
        z.intersection(
          ExpectedPaymentUpdateRequestSchema,
          z.object({ id: z.uuid().exactOptional() }),
        ),
        z.intersection(TransactionUpdateRequestSchema, z.object({ id: z.uuid().exactOptional() })),
        z.intersection(
          LedgerTransactionUpdateRequestSchema,
          z.object({ id: z.uuid().exactOptional() }),
        ),
        z.intersection(
          LedgerAccountUpdateRequestSchema,
          z.object({ id: z.uuid().exactOptional() }),
        ),
      ]),
    )
    .meta({
      description:
        'An array of objects where each object contains the input params for a single `action_type` request on a `resource_type` resource',
    }),
})

export type BulkRequestCreateRequest = z.infer<typeof BulkRequestCreateRequestSchema>

export const HoldSchema = z.strictObject({
  created_at: z.iso.datetime({ offset: true }),
  id: z.uuid(),
  live_mode: z
    .boolean()
    .meta({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Additional metadata for the hold' })
    .exactOptional(),
  object: z.literal('hold').meta({ description: 'The type of object' }),
  reason: z.string().nullable().meta({ description: 'The reason for the hold' }).exactOptional(),
  resolution: z
    .string()
    .nullable()
    .meta({ description: 'The resolution of the hold' })
    .exactOptional(),
  resolved_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'When the hold was resolved' })
    .exactOptional(),
  status: z.enum(['active', 'resolved']).meta({ description: 'The status of the hold' }),
  target_id: z.uuid().meta({ description: 'The ID of the target being held' }),
  target_type: z.literal('payment_order').meta({ description: 'The type of target being held' }),
  updated_at: z.iso.datetime({ offset: true }),
})

export type Hold = z.infer<typeof HoldSchema>

export const PaymentReferenceSchema = z
  .strictObject({
    created_at: z.iso.datetime({ offset: true }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    reference_number: z.string().meta({ description: 'The vendor reference number.' }),
    reference_number_type: z
      .enum([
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
      ])
      .meta({
        description: 'The type of the reference number. Referring to the vendor payment id.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 7)

export type PaymentReference = z.infer<typeof PaymentReferenceSchema>

type ReturnType = {
  additional_information?: string | null
  amount: number
  code:
    | '901'
    | '902'
    | '903'
    | '904'
    | '905'
    | '907'
    | '908'
    | '909'
    | '910'
    | '911'
    | '912'
    | '914'
    | 'C01'
    | 'C02'
    | 'C03'
    | 'C05'
    | 'C06'
    | 'C07'
    | 'C08'
    | 'C09'
    | 'C13'
    | 'C14'
    | 'R01'
    | 'R02'
    | 'R03'
    | 'R04'
    | 'R05'
    | 'R06'
    | 'R07'
    | 'R08'
    | 'R09'
    | 'R10'
    | 'R11'
    | 'R12'
    | 'R13'
    | 'R14'
    | 'R15'
    | 'R16'
    | 'R17'
    | 'R18'
    | 'R19'
    | 'R20'
    | 'R21'
    | 'R22'
    | 'R23'
    | 'R24'
    | 'R25'
    | 'R26'
    | 'R27'
    | 'R28'
    | 'R29'
    | 'R30'
    | 'R31'
    | 'R32'
    | 'R33'
    | 'R34'
    | 'R35'
    | 'R36'
    | 'R37'
    | 'R38'
    | 'R39'
    | 'R40'
    | 'R41'
    | 'R42'
    | 'R43'
    | 'R44'
    | 'R45'
    | 'R46'
    | 'R47'
    | 'R50'
    | 'R51'
    | 'R52'
    | 'R53'
    | 'R61'
    | 'R62'
    | 'R67'
    | 'R68'
    | 'R69'
    | 'R70'
    | 'R71'
    | 'R72'
    | 'R73'
    | 'R74'
    | 'R75'
    | 'R76'
    | 'R77'
    | 'R80'
    | 'R81'
    | 'R82'
    | 'R83'
    | 'R84'
    | 'R85'
    | 'currencycloud'
  corrections: {
    account_number?: string | null
    company_id?: string | null
    company_name?: string | null
    individual_identification_number?: string | null
    routing_number?: string | null
    transaction_code?: string | null
  } | null
  created_at: string
  currency: z.infer<typeof CurrencySchema>
  current_return: ReturnType
  data?: { [key: string]: unknown } | null
  date_of_death: string | null
  discarded_at: string | null
  failure_reason: string | null
  id: string
  internal_account_id: string | null
  ledger_transaction_id: string | null
  live_mode: boolean
  object: string
  reason: string | null
  reconciliation_status: 'unreconciled' | 'tentatively_reconciled' | 'reconciled'
  reference_numbers: z.infer<typeof PaymentReferenceSchema>[]
  returnable_id: string | null
  returnable_type: 'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal'
  role: 'originating' | 'receiving'
  status: 'cancelled' | 'completed' | 'failed' | 'pending' | 'processing' | 'returned' | 'sent'
  transaction_id: string | null
  transaction_line_item_id: string | null
  type:
    | 'ach'
    | 'ach_noc'
    | 'au_becs'
    | 'bacs'
    | 'book'
    | 'check'
    | 'cross_border'
    | 'eft'
    | 'gb_fps'
    | 'manual'
    | 'neft'
    | 'nz_becs'
    | 'rtp'
    | 'sepa'
    | 'stablecoin'
    | 'wire'
    | 'zengin'
  updated_at: string
}

export const ReturnSchema: z.ZodType<ReturnType> = z
  .strictObject({
    additional_information: z
      .string()
      .nullable()
      .meta({
        description:
          'Some returns may include additional information from the bank. In these cases, this string will be present.',
      })
      .exactOptional(),
    amount: z
      .int()
      .meta({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    code: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description: 'The return code. For ACH returns, this is the required ACH return code.',
      }),
    corrections: z
      .object({
        account_number: z
          .string()
          .nullable()
          .meta({
            description:
              'The updated account number that should replace the one originally used on the outgoing payment.',
          })
          .exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The updated company ID that should replace the one originally used on the outgoing payment.',
          })
          .exactOptional(),
        company_name: z
          .string()
          .nullable()
          .meta({
            description:
              'The updated company name that should replace the one originally used on the outgoing payment.',
          })
          .exactOptional(),
        individual_identification_number: z
          .string()
          .nullable()
          .meta({
            description:
              'The updated individual identification number that should replace the one originally used on the outgoing payment.',
          })
          .exactOptional(),
        routing_number: z
          .string()
          .nullable()
          .meta({
            description:
              'The updated routing number that should replace the one originally used on the outgoing payment.',
          })
          .exactOptional(),
        transaction_code: z
          .string()
          .nullable()
          .meta({
            description:
              'The updated account type code that should replace the one originally used on the outgoing payment.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment.',
      }),
    created_at: z.iso.datetime({ offset: true }),
    currency: CurrencySchema.meta({
      description: 'Currency that this transaction is denominated in.',
    }),
    current_return: z
      .lazy(() => ReturnSchema)
      .nullable()
      .meta({
        description:
          "If the return's status is `returned`, this will include the return object's data that is returning this return.",
      }),
    data: z
      .object({})
      .nullable()
      .meta({ description: 'The raw data from the return file that we get from the bank.' })
      .exactOptional(),
    date_of_death: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'If the return code is `R14` or `R15` this is the date the deceased counterparty passed away.',
      }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    failure_reason: z
      .string()
      .nullable()
      .meta({
        description:
          'If an originating return failed to be processed by the bank, a description of the failure reason will be available.',
      }),
    id: z.uuid(),
    internal_account_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the relevant Internal Account.' }),
    ledger_transaction_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the ledger transaction linked to the return.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    reason: z
      .string()
      .nullable()
      .meta({
        description:
          'Often the bank will provide an explanation for the return, which is a short human readable string.',
      }),
    reconciliation_status: z
      .enum(['unreconciled', 'tentatively_reconciled', 'reconciled'])
      .meta({ description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' }),
    reference_numbers: z
      .array(PaymentReferenceSchema)
      .meta({ description: 'An array of Payment Reference objects.' }),
    returnable_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the object being returned or `null`.' }),
    returnable_type: z
      .enum(['incoming_payment_detail', 'payment_order', 'return', 'reversal'])
      .nullable()
      .meta({ description: 'The type of object being returned or `null`.' }),
    role: z
      .enum(['originating', 'receiving'])
      .meta({ description: 'The role of the return, can be `originating` or `receiving`.' }),
    status: z
      .enum(['cancelled', 'completed', 'failed', 'pending', 'processing', 'returned', 'sent'])
      .meta({ description: 'The current status of the return.' }),
    transaction_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the relevant Transaction or `null`.' }),
    transaction_line_item_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the relevant Transaction Line Item or `null`.' }),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of return. Can be one of: `ach`, `ach_noc`, `au_becs`, `bacs`, `eft`, `manual`, `paper_item`, `wire`.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 25)

export type Return = z.infer<typeof ReturnSchema>

export const ForeignExchangeRateSchema = z.strictObject({
  base_amount: z
    .int()
    .meta({
      description:
        'Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount.',
    }),
  base_currency: CurrencySchema.meta({
    description: 'Currency to convert, often called the "sell" currency.',
  }),
  exponent: z
    .int()
    .meta({
      description:
        'The exponent component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`).',
    }),
  rate_string: z.string().meta({ description: 'A string representation of the rate.' }),
  target_amount: z
    .int()
    .meta({
      description:
        'Amount in the lowest denomination of the `target_currency`, often called the "buy" amount.',
    }),
  target_currency: CurrencySchema.meta({
    description: 'Currency to convert the `base_currency` to, often called the "buy" currency.',
  }),
  value: z
    .int()
    .meta({
      description:
        'The whole number component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`).',
    }),
})

export type ForeignExchangeRate = z.infer<typeof ForeignExchangeRateSchema>

export const ContactDetailSchema = z
  .strictObject({
    contact_identifier: z.string(),
    contact_identifier_type: z.enum(['email', 'phone_number', 'website']),
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 8)

export type ContactDetail = z.infer<typeof ContactDetailSchema>

export const RoutingDetailSchema = z
  .strictObject({
    bank_address: AddressSchema,
    bank_name: z.string().meta({ description: 'The name of the bank.' }),
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    payment_type: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description:
          'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
      }),
    routing_number: z.string().meta({ description: 'The routing number of the bank.' }),
    routing_number_type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 11)

export type RoutingDetail = z.infer<typeof RoutingDetailSchema>

export const ConnectionSchema = z
  .strictObject({
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
    vendor_customer_id: z
      .uuid()
      .nullable()
      .meta({ description: 'An identifier given to this connection by the bank.' }),
    vendor_id: z.uuid().meta({ description: 'Unique identifier for the bank or vendor.' }),
    vendor_name: z.string().meta({ description: 'A human-friendly name for the bank or vendor.' }),
  })
  .refine((val) => Object.keys(val).length >= 9)

export type Connection = z.infer<typeof ConnectionSchema>

export const InternalAccountSchema = z
  .strictObject({
    account_capabilities: z
      .array(AccountCapabilitySchema)
      .meta({
        description:
          'An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them.',
      }),
    account_details: z
      .array(AccountDetailSchema)
      .meta({ description: 'An array of account detail objects.' }),
    account_type: z
      .enum([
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
      ])
      .nullable()
      .meta({ description: 'Can be checking, savings or other.' }),
    allowed_ach_debit_company_ids: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
      }),
    connection: ConnectionSchema.meta({
      description: 'Specifies which financial institution the accounts belong to.',
    }),
    contra_ledger_account_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'If the internal account links to a contra ledger account in Modern Treasury, the id of the contra ledger account will be populated here.',
      }),
    counterparty_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The Counterparty associated to this account.' }),
    created_at: z.iso.datetime({ offset: true }),
    currency: CurrencySchema.meta({ description: 'The currency of the account.' }),
    debitable: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection.',
      }),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'An optional user-defined 180 character unique identifier.' }),
    id: z.uuid(),
    ledger_account_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'If the internal account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      }),
    legal_entity_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The Legal Entity associated to this account.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    name: z.string().nullable().meta({ description: 'A nickname for the account.' }),
    object: z.string(),
    parent_account_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The parent InternalAccount of this account.' }),
    party_address: AddressSchema.meta({
      description: 'The address associated with the owner or null.',
    }),
    party_name: z
      .string()
      .meta({ description: 'The legal name of the entity which owns the account.' }),
    party_type: z
      .enum(['business', 'individual'])
      .nullable()
      .meta({
        description:
          'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
      }),
    routing_details: z
      .array(RoutingDetailSchema)
      .meta({ description: 'An array of routing detail objects.' }),
    status: z
      .enum(['active', 'closed', 'pending_activation', 'pending_closure', 'suspended'])
      .nullable()
      .meta({ description: 'The internal account status.' }),
    title: z
      .string()
      .meta({
        description:
          'The account title at the financial institution. Defaults to the party name unless a custom title was set on creation. Custom titles are only applicable to accounts created under supported connections.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
    vendor_id: z
      .string()
      .nullable()
      .meta({ description: 'The vendor ID associated with this account.' }),
  })
  .refine((val) => Object.keys(val).length >= 26)

export type InternalAccount = z.infer<typeof InternalAccountSchema>

export const VirtualAccountSchema = z
  .strictObject({
    account_details: z
      .array(AccountDetailSchema)
      .meta({ description: 'An array of account detail objects.' }),
    counterparty_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'The ID of a counterparty that the virtual account belongs to. Optional.',
      }),
    created_at: z.iso.datetime({ offset: true }),
    credit_ledger_account_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of a credit normal ledger account. When money enters the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present.',
      }),
    debit_ledger_account_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present.',
      }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional free-form description for internal use.' }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'A user-defined identifier for the virtual account.' }),
    id: z.uuid(),
    internal_account_id: z
      .uuid()
      .meta({ description: 'The ID of the internal account that the virtual account is in.' }),
    ledger_account_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'If the virtual account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    name: z.string().meta({ description: 'The name of the virtual account.' }),
    object: z.string(),
    party_address: AddressSchema.nullable().meta({
      description: 'The address of the owner of the virtual account, or null.',
    }),
    routing_details: z
      .array(RoutingDetailSchema)
      .meta({
        description:
          'An array of routing detail objects. These will be the routing details of the internal account.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 18)

export type VirtualAccount = z.infer<typeof VirtualAccountSchema>

export const PaymentOrderSchema = z
  .strictObject({
    accounting: AccountingSchema,
    accounting_category_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
    accounting_ledger_class_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
    amount: z
      .int()
      .meta({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
      }),
    batch_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of the batch in which the payment order is included. Only populated after the payment order begins processing.',
      }),
    charge_bearer: z
      .enum(['shared', 'sender', 'receiver'])
      .nullable()
      .meta({
        description:
          'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
      }),
    counterparty_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'If the payment order is tied to a specific Counterparty, their id will appear, otherwise `null`.',
      }),
    created_at: z.iso.datetime({ offset: true }),
    currency: CurrencySchema.meta({
      description: 'Defaults to the currency of the originating account.',
    }),
    current_hold: HoldSchema.nullable().meta({
      description:
        "If the payment order's status is `held`, this will include the hold object's data.",
    }),
    current_return: ReturnSchema.nullable().meta({
      description:
        "If the payment order's status is `returned`, this will include the return object's data.",
    }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional description for internal use.' }),
    direction: z
      .enum(['credit', 'debit'])
      .meta({
        description:
          "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      }),
    effective_date: z.iso
      .date()
      .meta({
        description:
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      }),
    expires_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'RFP payments require an expires_at. This value must be past the effective_date.',
      }),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'An optional user-defined 180 character unique identifier.' }),
    foreign_exchange_contract: z
      .string()
      .nullable()
      .meta({
        description:
          'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
      }),
    foreign_exchange_indicator: z
      .enum(['fixed_to_variable', 'variable_to_fixed'])
      .nullable()
      .meta({
        description:
          'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
      }),
    foreign_exchange_rate: ForeignExchangeRateSchema.nullable().meta({
      description: 'Associated serialized foreign exchange rate information.',
    }),
    id: z.uuid(),
    ledger_transaction_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the ledger transaction linked to the payment order.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    nsf_protected: z
      .boolean()
      .meta({
        description:
          'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
      }),
    object: z.string(),
    originating_account_id: z
      .uuid()
      .meta({ description: "The ID of one of your organization's internal accounts." }),
    originating_account_type: z.enum(['internal_account', 'virtual_account']),
    originating_party_address: z
      .object({
        country: z
          .string()
          .nullable()
          .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' })
          .exactOptional(),
        line1: z.string().nullable().exactOptional(),
        line2: z.string().nullable().exactOptional(),
        locality: z
          .string()
          .nullable()
          .meta({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          })
          .exactOptional(),
        postal_code: z
          .string()
          .nullable()
          .meta({ description: 'The postal code of the address.' })
          .exactOptional(),
        region: z
          .string()
          .nullable()
          .meta({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
      }),
    originating_party_name: z
      .string()
      .nullable()
      .meta({
        description:
          "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
      }),
    originating_secondary_party_name: z
      .string()
      .max(35)
      .nullable()
      .meta({
        description:
          "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
      }),
    priority: z
      .enum(['high', 'normal'])
      .meta({
        description:
          'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      }),
    process_after: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
      }),
    purpose: z
      .string()
      .nullable()
      .meta({
        description:
          'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
      }),
    receiving_account: z
      .xor([
        z
          .strictObject({
            account_details: z.array(AccountDetailSchema).exactOptional(),
            account_type: ExternalAccountTypeSchema.exactOptional(),
            card_id: z.uuid().nullable().exactOptional(),
            contact_details: z.array(ContactDetailSchema).exactOptional(),
            created_at: z.iso.datetime({ offset: true }).exactOptional(),
            discarded_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            external_id: z
              .string()
              .nullable()
              .meta({ description: 'An optional user-defined 180 character unique identifier.' })
              .exactOptional(),
            id: z.uuid().exactOptional(),
            ledger_account_id: z
              .uuid()
              .nullable()
              .meta({
                description:
                  'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
              })
              .exactOptional(),
            live_mode: z
              .boolean()
              .meta({
                description:
                  'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
              })
              .exactOptional(),
            metadata: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'Additional data represented as key-value pairs. Both the key and value must be strings.',
                examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
              })
              .exactOptional(),
            name: z
              .string()
              .nullable()
              .meta({
                description:
                  "A nickname for the external account. This is only for internal usage and won't affect any payments",
              })
              .exactOptional(),
            object: z.string().exactOptional(),
            party_address: AddressSchema.meta({
              description: 'The address associated with the owner or `null`.',
            }).exactOptional(),
            party_name: z
              .string()
              .meta({ description: 'The legal name of the entity which owns the account.' })
              .exactOptional(),
            party_type: z
              .enum(['business', 'individual'])
              .nullable()
              .meta({ description: 'Either `individual` or `business`.' })
              .exactOptional(),
            routing_details: z.array(RoutingDetailSchema).exactOptional(),
            updated_at: z.iso.datetime({ offset: true }).exactOptional(),
            verification_source: z
              .enum(['ach_prenote', 'microdeposits', 'plaid'])
              .nullable()
              .exactOptional(),
            verification_status: z
              .enum(['pending_verification', 'unverified', 'verified'])
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 20),
        InternalAccountSchema,
      ])
      .nullable()
      .meta({
        description: 'The receiving account. Can be an `external_account` or `internal_account`.',
        deprecated: true,
      }),
    receiving_account_id: z
      .uuid()
      .meta({
        description:
          'The receiving account ID. Can be an `external_account` or `internal_account`.',
      }),
    receiving_account_type: z.enum(['internal_account', 'external_account']),
    reconciliation_status: z
      .enum(['unreconciled', 'tentatively_reconciled', 'reconciled'])
      .meta({ description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' }),
    reference_numbers: z.array(PaymentReferenceSchema),
    remittance_information: z
      .string()
      .nullable()
      .meta({
        description:
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      }),
    send_remittance_advice: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
      }),
    statement_descriptor: z
      .string()
      .nullable()
      .meta({
        description:
          "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
      }),
    status: z
      .enum([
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
      ])
      .meta({ description: 'The current status of the payment order.' }),
    subtype: PaymentOrderSubtypeSchema,
    transaction_ids: z
      .array(z.uuid())
      .meta({
        description:
          'The IDs of all the transactions associated to this payment order. Usually, you will only have a single transaction ID. However, if a payment order initially results in a Return, but gets redrafted and is later successfully completed, it can have many transactions.',
      }),
    type: PaymentOrderTypeSchema,
    ultimate_originating_account: z
      .xor([VirtualAccountSchema, InternalAccountSchema])
      .nullable()
      .meta({
        description:
          'The account to which the originating of this payment should be attributed to. Can be a `virtual_account` or `internal_account`.',
      }),
    ultimate_originating_account_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
      }),
    ultimate_originating_account_type: z.enum(['internal_account', 'virtual_account']).nullable(),
    ultimate_originating_party_identifier: z
      .string()
      .nullable()
      .meta({ description: 'Identifier of the ultimate originator of the payment order.' }),
    ultimate_originating_party_name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the ultimate originator of the payment order.' }),
    ultimate_receiving_party_identifier: z.string().nullable(),
    ultimate_receiving_party_name: z.string().nullable(),
    updated_at: z.iso.datetime({ offset: true }),
    vendor_attributes: z
      .object({})
      .nullable()
      .meta({
        description:
          'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
      }),
    vendor_failure_reason: z
      .string()
      .nullable()
      .meta({
        description:
          "This field will be populated if a vendor failure occurs. Logic shouldn't be built on its value as it is free-form.",
      }),
  })
  .refine((val) => Object.keys(val).length >= 55)

export type PaymentOrder = z.infer<typeof PaymentOrderSchema>

export const ExpectedPaymentSchema = z
  .strictObject({
    amount_lower_bound: z
      .int()
      .nullable()
      .meta({
        description:
          "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    amount_reconciled: z
      .int()
      .nullable()
      .meta({
        description:
          "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    amount_reconciled_direction: z
      .enum(['credit', 'debit'])
      .nullable()
      .meta({
        description:
          'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
      }),
    amount_unreconciled: z
      .int()
      .nullable()
      .meta({
        description:
          "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    amount_unreconciled_direction: z
      .enum(['credit', 'debit'])
      .nullable()
      .meta({
        description:
          'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
      }),
    amount_upper_bound: z
      .int()
      .nullable()
      .meta({
        description:
          "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    counterparty_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the counterparty you expect for this payment.' }),
    created_at: z.iso.datetime({ offset: true }),
    currency: CurrencySchema.meta({
      description: 'Must conform to ISO 4217. Defaults to the currency of the internal account.',
    }).nullable(),
    date_lower_bound: z.iso
      .date()
      .nullable()
      .meta({ description: 'The earliest date the payment may come in. Format: yyyy-mm-dd' }),
    date_upper_bound: z.iso
      .date()
      .nullable()
      .meta({ description: 'The latest date the payment may come in. Format: yyyy-mm-dd' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional description for internal use.' }),
    direction: z
      .enum(['credit', 'debit'])
      .nullable()
      .meta({
        description:
          'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
      }),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'An optional user-defined 180 character unique identifier.' }),
    id: z.uuid(),
    internal_account_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the Internal Account for the expected payment.' }),
    ledger_transaction_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the ledger transaction linked to the expected payment.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    reconciliation_filters: z
      .object({})
      .nullable()
      .meta({ description: 'The reconciliation filters you have for this payment.' }),
    reconciliation_groups: z
      .object({})
      .nullable()
      .meta({ description: 'The reconciliation groups you have for this payment.' }),
    reconciliation_method: z
      .enum(['automatic', 'manual'])
      .nullable()
      .meta({
        description:
          'One of manual if this expected payment was manually reconciled in the dashboard, automatic if it was automatically reconciled by Modern Treasury, or null if it is unreconciled.',
      }),
    reconciliation_rule_variables: z
      .array(ReconciliationRuleVariableSchema)
      .meta({ description: 'An array of reconciliation rule variables for this payment.' }),
    remittance_information: z
      .string()
      .nullable()
      .meta({
        description:
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      }),
    statement_descriptor: z
      .string()
      .nullable()
      .meta({
        description:
          'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
      }),
    status: z
      .enum(['archived', 'partially_reconciled', 'reconciled', 'unreconciled'])
      .meta({ description: 'One of unreconciled, partially_reconciled, reconciled, or archived.' }),
    transaction_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'The ID of the Transaction this expected payment object has been matched to.',
      }),
    transaction_line_item_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of the Transaction Line Item this expected payment has been matched to.',
      }),
    type: ExpectedPaymentTypeSchema,
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 31)

export type ExpectedPayment = z.infer<typeof ExpectedPaymentSchema>

export const LedgerBalanceSchema = z
  .strictObject({
    amount: z.int(),
    amount_string: z.string(),
    credits: z.int(),
    credits_string: z.string(),
    currency: z.string().meta({ description: 'The currency of the ledger account.' }),
    currency_exponent: z
      .int()
      .meta({ description: 'The currency exponent of the ledger account.' }),
    debits: z.int(),
    debits_string: z.string(),
  })
  .refine((val) => Object.keys(val).length >= 8)

export type LedgerBalance = z.infer<typeof LedgerBalanceSchema>

export const LedgerBalancesSchema = z
  .strictObject({
    available_balance: LedgerBalanceSchema.meta({
      description:
        'The available_balance is the sum of all posted inbound entries and pending outbound entries. For credit normal, available_amount = posted_credits - pending_debits; for debit normal, available_amount = posted_debits - pending_credits.',
    }),
    pending_balance: LedgerBalanceSchema.meta({
      description: 'The pending_balance is the sum of all pending and posted entries.',
    }),
    posted_balance: LedgerBalanceSchema.meta({
      description: 'The posted_balance is the sum of all posted entries.',
    }),
  })
  .refine((val) => Object.keys(val).length >= 3)

export type LedgerBalances = z.infer<typeof LedgerBalancesSchema>

export const LedgerEntrySchema = z
  .strictObject({
    amount: z
      .int()
      .meta({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      }),
    amount_string: z
      .string()
      .meta({
        description:
          'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    created_at: z.iso.datetime({ offset: true }),
    direction: z
      .enum(['credit', 'debit'])
      .meta({
        description:
          "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    effective_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      }),
    id: z.uuid(),
    ledger_account_currency: z
      .string()
      .meta({ description: 'The currency of the ledger account.' }),
    ledger_account_currency_exponent: z
      .int()
      .meta({ description: 'The currency exponent of the ledger account.' }),
    ledger_account_id: z
      .uuid()
      .meta({ description: 'The ledger account that this ledger entry is associated with.' }),
    ledger_account_lock_version: z
      .int()
      .nullable()
      .meta({
        description:
          'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
      }),
    ledger_transaction_id: z
      .string()
      .meta({ description: 'The ledger transaction that this ledger entry is associated with.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    resulting_ledger_account_balances: LedgerBalancesSchema.nullable().meta({
      description:
        "The pending, posted, and available balances for this ledger entry's ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts. Please see https://docs.moderntreasury.com/docs/transaction-status-and-balances for more details.",
    }),
    status: z
      .enum(['archived', 'pending', 'posted'])
      .meta({
        description:
          'Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 18)

export type LedgerEntry = z.infer<typeof LedgerEntrySchema>

export const LedgerTransactionSchema = z
  .strictObject({
    archived_reason: z
      .string()
      .nullable()
      .meta({
        description:
          "System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null.",
      }),
    created_at: z.iso.datetime({ offset: true }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional description for internal use.' }),
    effective_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      }),
    effective_date: z.iso
      .date()
      .meta({
        description:
          'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
      }),
    external_id: z
      .string()
      .nullable()
      .meta({
        description:
          'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
      }),
    id: z.uuid(),
    ledger_entries: z
      .array(LedgerEntrySchema)
      .meta({ description: 'An array of ledger entry objects.' }),
    ledger_id: z
      .uuid()
      .meta({ description: 'The ID of the ledger this ledger transaction belongs to.' }),
    ledgerable_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
      }),
    ledgerable_type: z
      .enum(['expected_payment', 'incoming_payment_detail', 'payment_order', 'return', 'reversal'])
      .nullable()
      .meta({
        description:
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
      }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    partially_posts_ledger_transaction_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the ledger transaction that this ledger transaction partially posts.',
      }),
    posted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The time on which the ledger transaction posted. This is null if the ledger transaction is pending.',
      }),
    reversed_by_ledger_transaction_id: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the ledger transaction that reversed this ledger transaction.',
      }),
    reverses_ledger_transaction_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the original ledger transaction that this ledger transaction reverses.',
      }),
    status: z
      .enum(['archived', 'pending', 'posted'])
      .meta({ description: 'To post a ledger transaction at creation, use `posted`.' }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 20)

export type LedgerTransaction = z.infer<typeof LedgerTransactionSchema>

export const LedgerBalancesWithEffectiveAtSchema = z
  .strictObject({
    available_balance: LedgerBalanceSchema.meta({
      description:
        'The available_balance is the sum of all posted inbound entries and pending outbound entries. For credit normal, available_amount = posted_credits - pending_debits; for debit normal, available_amount = posted_debits - pending_credits.',
    }),
    effective_at_lower_bound: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The inclusive lower bound of the effective_at timestamp for the returned balances.',
      }),
    effective_at_upper_bound: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The exclusive upper bound of the effective_at timestamp for the returned balances.',
      }),
    pending_balance: LedgerBalanceSchema.meta({
      description: 'The pending_balance is the sum of all pending and posted entries.',
    }),
    posted_balance: LedgerBalanceSchema.meta({
      description: 'The posted_balance is the sum of all posted entries.',
    }),
  })
  .refine((val) => Object.keys(val).length >= 5)

export type LedgerBalancesWithEffectiveAt = z.infer<typeof LedgerBalancesWithEffectiveAtSchema>

export const LedgerAccountSchema = z
  .strictObject({
    balances: LedgerBalancesWithEffectiveAtSchema.meta({
      description:
        'The pending, posted, and available balances for this ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
    }),
    created_at: z.iso.datetime({ offset: true }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the ledger account.' }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'An optional user-defined 180 character unique identifier.' }),
    id: z.uuid(),
    ledger_id: z.uuid().meta({ description: 'The id of the ledger that this account belongs to.' }),
    ledgerable_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
      }),
    ledgerable_type: z
      .enum(['external_account', 'internal_account', 'virtual_account'])
      .nullable()
      .meta({
        description:
          'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
      }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    lock_version: z.int().meta({ description: 'Lock version of the ledger account.' }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    name: z.string().meta({ description: 'The name of the ledger account.' }),
    normal_balance: z
      .enum(['credit', 'debit'])
      .meta({ description: 'The normal balance of the ledger account.' }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 16)

export type LedgerAccount = z.infer<typeof LedgerAccountSchema>

export const TransactionSchema = z
  .strictObject({
    amount: z
      .int()
      .meta({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    amount_string: z
      .string()
      .meta({
        description:
          'The amount of the transaction as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    as_of_date: z.iso
      .date()
      .nullable()
      .meta({ description: 'The date on which the transaction occurred.' }),
    as_of_time: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .nullable()
      .meta({
        description:
          'The time on which the transaction occurred. Depending on the granularity of the timestamp information received from the bank, it may be `null`.',
      }),
    as_of_timezone: z
      .string()
      .nullable()
      .meta({
        description:
          'The timezone in which the `as_of_time` is represented. Can be `null` if the bank does not provide timezone info.',
      }),
    created_at: z.iso.datetime({ offset: true }),
    currency: CurrencySchema.meta({
      description: 'Currency that this transaction is denominated in.',
    }),
    custom_identifiers: z
      .record(z.string(), z.string())
      .meta({
        description:
          'An object containing key-value pairs, each with a custom identifier as the key and a string value.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    details: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field contains additional information that the bank provided about the transaction. This is structured data. Some of the data in here might overlap with what is in the `vendor_description`. For example, the OBI could be a part of the vendor description, and it would also be included in here. The attributes that are passed through the details field will vary based on your banking partner. Currently, the following keys may be in the details object: `originator_name`, `originator_to_beneficiary_information`.',
      })
      .exactOptional(),
    direction: z.string().meta({ description: 'Either `credit` or `debit`.' }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    foreign_exchange_rate: ForeignExchangeRateSchema.nullable().meta({
      description: 'Associated serialized foreign exchange rate information.',
    }),
    id: z.uuid(),
    internal_account_id: z.uuid().meta({ description: 'The ID of the relevant Internal Account.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    posted: z
      .boolean()
      .meta({
        description: 'This field will be `true` if the transaction has posted to the account.',
      }),
    reconciled: z
      .boolean()
      .meta({
        description:
          "This field will be `true` if a transaction is reconciled by the Modern Treasury system. This means that it has transaction line items that sum up to the transaction's amount.",
      }),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
    vendor_code: z
      .string()
      .nullable()
      .meta({
        description:
          "When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code.",
      }),
    vendor_code_type: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description:
          'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others.',
      }),
    vendor_customer_id: z
      .string()
      .nullable()
      .meta({ description: 'An identifier given to this transaction by the bank, often `null`.' }),
    vendor_description: z
      .string()
      .nullable()
      .meta({
        description:
          'The transaction detail text that often appears in on your bank statement and in your banking portal.',
      })
      .exactOptional(),
    vendor_id: z
      .string()
      .nullable()
      .meta({ description: 'An identifier given to this transaction by the bank.' }),
  })
  .refine((val) => Object.keys(val).length >= 24)

export type Transaction = z.infer<typeof TransactionSchema>

export const BulkResultSchema = z
  .strictObject({
    created_at: z.iso.datetime({ offset: true }),
    entity: z
      .union([
        PaymentOrderSchema,
        ExpectedPaymentSchema,
        LedgerTransactionSchema,
        LedgerAccountSchema,
        TransactionSchema,
        BulkErrorSchema,
      ])
      .meta({
        description:
          'An object with type as indicated by `entity_type`. This is the result object that is generated by performing the requested action on the provided input `request_params`.',
      }),
    entity_id: z.uuid().meta({ description: 'Unique identifier for the result entity object.' }),
    entity_type: z
      .enum([
        'payment_order',
        'ledger_account',
        'ledger_transaction',
        'expected_payment',
        'transaction',
        'transaction_line_item',
        'bulk_error',
      ])
      .meta({
        description:
          'The type of the result entity object. For a successful bulk result, this is the same as the `resource_type` of the bulk request. For a failed bulk result, this is always bulk_error',
      }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    request_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier for the request that created this bulk result. This is the ID of the bulk request when `request_type` is bulk_request',
      }),
    request_params: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'An optional object that contains the provided input params for the request that created this result. This is an item in the `resources` array for the bulk_request',
      }),
    request_type: z
      .literal('bulk_request')
      .meta({
        description:
          'The type of the request that created this result. bulk_request is the only supported `request_type`',
      }),
    status: z
      .enum(['pending', 'successful', 'failed'])
      .meta({ description: 'One of successful or failed.' }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 12)

export type BulkResult = z.infer<typeof BulkResultSchema>

export const RequestedActionSchema = z
  .strictObject({
    category: z
      .enum([
        'onboarding_articles_of_incorporation_failure',
        'onboarding_business_registry_verification_failure',
        'onboarding_database_failure',
        'onboarding_proof_of_address_failure',
        'onboarding_ssn_check_failure',
        'onboarding_tin_check_failure',
      ])
      .meta({ description: 'The category of the requested action.' }),
    created_at: z.iso.datetime({ offset: true }),
    field: z
      .enum(['articles_of_incorporation', 'ein_letter', 'legal_entity_details', 'proof_of_address'])
      .nullable()
      .meta({ description: 'The field that needs to be corrected or provided, if any.' }),
    id: z.uuid(),
    instructions: z
      .string()
      .nullable()
      .meta({ description: 'Instructions on how to resolve the requested action.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    reasons: z.array(z.string()).meta({ description: 'The reasons the action was requested.' }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 9)

export type RequestedAction = z.infer<typeof RequestedActionSchema>

export const CaseSchema = z
  .strictObject({
    created_at: z.iso.datetime({ offset: true }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    requested_actions: z
      .array(RequestedActionSchema)
      .meta({ description: 'The pending actions requested to resolve the case.' }),
    resolved_actions: z
      .array(RequestedActionSchema)
      .meta({ description: 'The requested actions that have been resolved.' }),
    status: z.enum(['open', 'resolved']).meta({ description: 'The status of the case.' }),
    subject_id: z.uuid().meta({ description: 'The ID of the object the case is about.' }),
    subject_type: z.string().meta({ description: 'The type of the object the case is about.' }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 10)

export type Case = z.infer<typeof CaseSchema>

export const CaseResolveRequestSchema = z.object({
  category: z
    .enum([
      'onboarding.proof_of_address_failure',
      'onboarding.business_registry_verification_failure',
      'onboarding.tin_check_failure',
      'onboarding.ssn_check_failure',
      'onboarding.database_failure',
    ])
    .exactOptional(),
})

export type CaseResolveRequest = z.infer<typeof CaseResolveRequestSchema>

export const LegalEntityAddressSchema = z
  .strictObject({
    address_types: z
      .array(
        z.enum([
          'business',
          'business_physical',
          'business_registered',
          'mailing',
          'other',
          'po_box',
          'residential',
        ]),
      )
      .meta({ description: 'The types of this address.' }),
    country: z
      .string()
      .nullable()
      .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    line1: z.string().nullable(),
    line2: z.string().nullable(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    locality: z
      .string()
      .nullable()
      .meta({
        description:
          'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      }),
    object: z.string(),
    postal_code: z.string().nullable().meta({ description: 'The postal code of the address.' }),
    primary: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types.',
      }),
    region: z
      .string()
      .nullable()
      .meta({
        description:
          'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 14)

export type LegalEntityAddress = z.infer<typeof LegalEntityAddressSchema>

export const LegalEntityBankSettingSchema = z
  .strictObject({
    backup_withholding_percentage: z
      .int()
      .nullable()
      .meta({ description: 'The percentage of backup withholding to apply to the legal entity.' }),
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    enable_backup_withholding: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether backup withholding is enabled. See more here - https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding.',
      }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    privacy_opt_out: z
      .boolean()
      .nullable()
      .meta({ description: 'Cross River Bank specific setting to opt out of privacy policy.' }),
    regulation_o: z
      .boolean()
      .nullable()
      .meta({
        description:
          'It covers, among other types of insider loans, extensions of credit by a member bank to an executive officer, director, or principal shareholder of the member bank; a bank holding company of which the member bank is a subsidiary; and any other subsidiary of that bank holding company.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 10)

export type LegalEntityBankSetting = z.infer<typeof LegalEntityBankSettingSchema>

export const DocumentSchema = z
  .looseObject({
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    document_type: z
      .string()
      .nullable()
      .meta({ description: 'A category given to the document, can be `null`.' }),
    documentable_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The unique identifier for the associated object.' }),
    documentable_type: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description:
          'The type of the associated object. Currently can be one of `connection`, `counterparty`, `expected_payment`, `identification`, `incoming_payment_detail`, `internal_account`, `legal_entity`, `payment_order`, `return`, or `transaction`.',
      }),
    file: z
      .strictObject({
        content_type: z
          .string()
          .meta({ description: 'The MIME content type of the document.' })
          .exactOptional(),
        filename: z
          .string()
          .meta({ description: 'The original filename of the document.' })
          .exactOptional(),
        size: z.int().meta({ description: 'The size of the document in bytes.' }).exactOptional(),
      })
      .refine((val) => Object.keys(val).length >= 3),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    source: z
      .string()
      .meta({
        description:
          'The source of the document. Can be `vendor`, `customer`, or `modern_treasury`.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 11)

export type Document = z.infer<typeof DocumentSchema>

export const IdentificationSchema = z
  .strictObject({
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    documents: z.array(DocumentSchema),
    expiration_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date when the Identification is no longer considered valid by the issuing authority.',
      }),
    id: z.uuid(),
    id_type: z
      .enum([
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
      ])
      .meta({ description: 'The type of ID number.' }),
    issuing_country: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
      }),
    issuing_region: z
      .string()
      .nullable()
      .meta({ description: 'The region in which the identifcation was issued.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 11)

export type Identification = z.infer<typeof IdentificationSchema>

export const LegalEntityIndustryClassificationSchema = z
  .strictObject({
    classification_codes: z
      .array(z.string())
      .meta({ description: 'The industry classification codes for the legal entity.' }),
    classification_type: z
      .enum([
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
      ])
      .meta({ description: 'The classification system of the classification codes.' }),
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 8)

export type LegalEntityIndustryClassification = z.infer<
  typeof LegalEntityIndustryClassificationSchema
>

export const LegalEntityRegulatorSchema = z.strictObject({
  jurisdiction: z
    .string()
    .meta({
      description:
        'The country code where the regulator operates in the ISO 3166-1 alpha-2 format (e.g., "US", "CA", "GB").',
    }),
  name: z.string().meta({ description: 'Full name of the regulatory body.' }),
  registration_number: z
    .string()
    .meta({ description: 'Registration or identification number with the regulator.' }),
})

export type LegalEntityRegulator = z.infer<typeof LegalEntityRegulatorSchema>

export const ThirdPartyVerificationSchema = z.strictObject({
  comment: z
    .string()
    .nullable()
    .meta({ description: 'An optional comment about the verification.' })
    .exactOptional(),
  outcome: z
    .enum(['passed', 'failed'])
    .meta({ description: 'The outcome of the verification. One of `passed` or `failed`.' }),
  vendor: z
    .enum(['persona', 'middesk', 'alloy', 'idology', 'socure', 'sumsub', 'veriff', 'smarty'])
    .meta({ description: 'The vendor that performed the verification, e.g. `persona`.' }),
  vendor_verification_id: z
    .string()
    .meta({
      description: "The identification of the third party verification in `vendor`'s system.",
    }),
  verification_category: z
    .enum([
      'legal_name',
      'date_of_birth',
      'address',
      'government_id_number',
      'tax_id',
      'adverse_media',
    ])
    .meta({ description: 'The category of verification performed.' }),
  verification_method: z
    .string()
    .meta({ description: 'The method used to perform the verification.' }),
  verification_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the verification was performed.' }),
})

export type ThirdPartyVerification = z.infer<typeof ThirdPartyVerificationSchema>

export const LegalEntityWealthEmploymentDetailSchema = z
  .strictObject({
    annual_income: z
      .int()
      .nullable()
      .meta({ description: 'The annual income of the individual in USD.' }),
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    employer_country: z
      .string()
      .nullable()
      .meta({ description: 'The country in which the employer is located.' }),
    employer_name: z.string().nullable().meta({ description: 'The name of the employer.' }),
    employer_state: z
      .string()
      .nullable()
      .meta({
        description:
          'The state in which the employer is located. This field is free-form text; for US states, we recommend a two-letter abbreviation (e.g. CA).',
      }),
    employment_status: z
      .enum(['employed', 'retired', 'self_employed', 'student', 'unemployed'])
      .nullable()
      .meta({ description: 'The employment status of the individual.' }),
    id: z.uuid(),
    income_country: z
      .string()
      .nullable()
      .meta({ description: "The country in which the individual's income is earned." }),
    income_source: z
      .enum([
        'family_support',
        'government_benefits',
        'inheritance',
        'investments',
        'rental_income',
        'retirement',
        'salary',
        'self_employed',
      ])
      .nullable()
      .meta({ description: "The source of the individual's income." }),
    income_state: z
      .string()
      .nullable()
      .meta({ description: "The state in which the individual's income is earned." }),
    industry: z
      .enum([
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
      ])
      .nullable()
      .meta({ description: 'The industry of the individual.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    occupation: z
      .enum([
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
      ])
      .nullable()
      .meta({ description: 'The occupation of the individual.' }),
    source_of_funds: z
      .enum([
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
      ])
      .nullable()
      .meta({ description: "The source of the individual's funds." }),
    updated_at: z.iso.datetime({ offset: true }),
    wealth_source: z
      .enum([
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
      ])
      .nullable()
      .meta({ description: "The source of the individual's wealth." }),
  })
  .refine((val) => Object.keys(val).length >= 18)

export type LegalEntityWealthEmploymentDetail = z.infer<
  typeof LegalEntityWealthEmploymentDetailSchema
>

type ChildLegalEntityType = {
  addresses: z.infer<typeof LegalEntityAddressSchema>[]
  bank_settings: z.infer<typeof LegalEntityBankSettingSchema>
  business_description: string | null
  business_designation: 'exempt_financial_institution' | 'non_operating_business'
  business_name: string | null
  citizenship_country: string | null
  compliance_details: { [key: string]: unknown } | null
  country_of_incorporation: string | null
  created_at: string
  date_formed: string | null
  date_of_birth: string | null
  discarded_at: string | null
  documents: z.infer<typeof DocumentSchema>[]
  doing_business_as_names: string[]
  email: string | null
  expected_activity_volume: number | null
  external_id: string | null
  first_name: string | null
  id: string
  identifications: z.infer<typeof IdentificationSchema>[]
  industry_classifications: z.infer<typeof LegalEntityIndustryClassificationSchema>[]
  intended_use: string | null
  last_name: string | null
  legal_entity_associations: z.infer<typeof LegalEntityAssociationSchema>[] | null
  legal_entity_type: 'business' | 'individual'
  legal_structure:
    | 'corporation'
    | 'llc'
    | 'non_profit'
    | 'partnership'
    | 'sole_proprietorship'
    | 'trust'
  listed_exchange: string | null
  live_mode: boolean
  metadata: { [key: string]: string }
  middle_name: string | null
  object: string
  operating_jurisdictions: string[]
  phone_numbers: { phone_number?: string }[]
  politically_exposed_person: boolean | null
  preferred_name: string | null
  prefix: string | null
  primary_social_media_sites: string[]
  regulators: z.infer<typeof LegalEntityRegulatorSchema>[] | null
  risk_rating: 'low' | 'medium' | 'high'
  service_provider_legal_entity_id: string | null
  status: 'active' | 'denied' | 'draft' | 'pending' | 'suspended'
  suffix: string | null
  terms_of_use: { accepted_at?: string; ip_address?: string } | null
  third_party_verification: z.infer<typeof ThirdPartyVerificationSchema>
  third_party_verifications: z.infer<typeof ThirdPartyVerificationSchema>[]
  ticker_symbol: string | null
  updated_at: string
  wealth_and_employment_details: z.infer<typeof LegalEntityWealthEmploymentDetailSchema>
  website: string | null
}

export const ChildLegalEntitySchema: z.ZodType<ChildLegalEntityType> = z
  .strictObject({
    addresses: z
      .array(LegalEntityAddressSchema)
      .meta({ description: 'A list of addresses for the entity.' }),
    bank_settings: LegalEntityBankSettingSchema.nullable(),
    business_description: z
      .string()
      .nullable()
      .meta({ description: 'A description of the business.' }),
    business_designation: z
      .enum(['exempt_financial_institution', 'non_operating_business'])
      .nullable()
      .meta({ description: 'Legal designation associated with the business.' }),
    business_name: z
      .string()
      .nullable()
      .meta({ description: "The business's legal business name." }),
    citizenship_country: z
      .string()
      .nullable()
      .meta({ description: 'The country of citizenship for an individual.' }),
    compliance_details: z.object({}).nullable().meta({ deprecated: true }),
    country_of_incorporation: z
      .string()
      .nullable()
      .meta({
        description:
          'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
        examples: ['US'],
      }),
    created_at: z.iso.datetime({ offset: true }),
    date_formed: z.iso
      .date()
      .nullable()
      .meta({ description: "A business's formation date (YYYY-MM-DD)." }),
    date_of_birth: z.iso
      .date()
      .nullable()
      .meta({ description: "An individual's date of birth (YYYY-MM-DD)." }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    documents: z.array(DocumentSchema),
    doing_business_as_names: z.array(
      z
        .string()
        .meta({
          description:
            'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        }),
    ),
    email: z.string().nullable().meta({ description: "The entity's primary email." }),
    expected_activity_volume: z
      .int()
      .nullable()
      .meta({ description: 'Monthly expected transaction volume in USD.' }),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'An optional user-defined 180 character unique identifier.' }),
    first_name: z.string().nullable().meta({ description: "An individual's first name." }),
    id: z.uuid(),
    identifications: z
      .array(IdentificationSchema)
      .meta({ description: 'A list of identifications for the legal entity.' }),
    industry_classifications: z
      .array(LegalEntityIndustryClassificationSchema)
      .meta({ description: 'A list of industry classifications for the legal entity.' }),
    intended_use: z
      .string()
      .nullable()
      .meta({ description: 'A description of the intended use of the legal entity.' }),
    last_name: z.string().nullable().meta({ description: "An individual's last name." }),
    legal_entity_associations: z
      .array(z.lazy(() => LegalEntityAssociationSchema))
      .nullable()
      .meta({
        description: 'The legal entity associations and its child legal entities.',
        examples: [[]],
      }),
    legal_entity_type: z
      .enum(['business', 'individual'])
      .meta({ description: 'The type of legal entity.' }),
    legal_structure: z
      .enum(['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'])
      .nullable()
      .meta({ description: "The business's legal structure." }),
    listed_exchange: z
      .string()
      .nullable()
      .meta({ description: 'ISO 10383 market identifier code.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    middle_name: z.string().nullable().meta({ description: "An individual's middle name." }),
    object: z.string(),
    operating_jurisdictions: z
      .array(z.string())
      .meta({
        description:
          'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
        examples: [['US', 'CA']],
      }),
    phone_numbers: z.array(
      z
        .object({
          phone_number: z
            .string()
            .meta({
              description:
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            })
            .exactOptional(),
        })
        .meta({ description: 'A list of phone numbers in E.164 format.' }),
    ),
    politically_exposed_person: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the individual is a politically exposed person.' }),
    preferred_name: z.string().nullable().meta({ description: "An individual's preferred name." }),
    prefix: z.string().nullable().meta({ description: "An individual's prefix." }),
    primary_social_media_sites: z
      .array(z.string())
      .meta({ description: "A list of the entity's primary social media URLs." }),
    regulators: z
      .array(LegalEntityRegulatorSchema)
      .nullable()
      .meta({ description: 'Array of regulatory bodies overseeing this institution.' }),
    risk_rating: z
      .enum(['low', 'medium', 'high'])
      .nullable()
      .meta({ description: 'The risk rating of the legal entity. One of low, medium, high.' }),
    service_provider_legal_entity_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The UUID of the parent legal entity in the service provider tree.' }),
    status: z
      .enum(['active', 'denied', 'draft', 'pending', 'suspended'])
      .nullable()
      .meta({
        description:
          'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
      }),
    suffix: z.string().nullable().meta({ description: "An individual's suffix." }),
    terms_of_use: z
      .object({
        accepted_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
          })
          .exactOptional(),
        ip_address: z
          .string()
          .meta({
            description:
              'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Acceptance of terms of use by the legal entity.' }),
    third_party_verification: ThirdPartyVerificationSchema.nullable().meta({
      description: 'Deprecated. Use `third_party_verifications` instead.',
      deprecated: true,
    }),
    third_party_verifications: z
      .array(ThirdPartyVerificationSchema)
      .meta({ description: 'A list of third-party verifications run by external vendors.' }),
    ticker_symbol: z
      .string()
      .nullable()
      .meta({ description: 'Stock ticker symbol for publicly traded companies.' }),
    updated_at: z.iso.datetime({ offset: true }),
    wealth_and_employment_details: LegalEntityWealthEmploymentDetailSchema.nullable(),
    website: z.string().nullable().meta({ description: "The entity's primary website URL." }),
  })
  .refine((val) => Object.keys(val).length >= 49)

export type ChildLegalEntity = z.infer<typeof ChildLegalEntitySchema>

type LegalEntityAssociationType = {
  child_legal_entity: z.infer<typeof ChildLegalEntitySchema>
  created_at: string
  discarded_at: string | null
  id: string
  live_mode: boolean
  object: string
  ownership_percentage: number | null
  parent_legal_entity_id: string
  relationship_types: ('authorized_signer' | 'beneficial_owner' | 'control_person')[]
  title: string | null
  updated_at: string
}

export const LegalEntityAssociationSchema: z.ZodType<LegalEntityAssociationType> = z
  .strictObject({
    child_legal_entity: z
      .lazy(() => ChildLegalEntitySchema)
      .meta({ description: 'The child legal entity.' }),
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    ownership_percentage: z
      .int()
      .nullable()
      .meta({
        description: "The child entity's ownership percentage iff they are a beneficial owner.",
      }),
    parent_legal_entity_id: z
      .string()
      .meta({
        description: 'The ID of the parent legal entity. This must be a business legal entity.',
      }),
    relationship_types: z.array(
      z
        .enum(['authorized_signer', 'beneficial_owner', 'control_person'])
        .meta({
          description:
            'A list of relationship types for how the child entity relates to parent entity.',
        }),
    ),
    title: z
      .string()
      .nullable()
      .meta({ description: 'The job title of the child entity at the parent entity.' }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 11)

export type LegalEntityAssociation = z.infer<typeof LegalEntityAssociationSchema>

export const LegalEntityAddressCreateRequestSchema = z.object({
  address_types: z
    .array(
      z.enum([
        'business',
        'business_physical',
        'business_registered',
        'mailing',
        'other',
        'po_box',
        'residential',
      ]),
    )
    .meta({ description: 'The types of this address.' })
    .exactOptional(),
  country: z
    .string()
    .nullable()
    .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
  line1: z.string().nullable(),
  line2: z.string().nullable().exactOptional(),
  locality: z
    .string()
    .nullable()
    .meta({
      description:
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
    }),
  postal_code: z
    .string()
    .nullable()
    .meta({ description: 'The postal code of the address.' })
    .exactOptional(),
  primary: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types.',
    })
    .exactOptional(),
  region: z
    .string()
    .nullable()
    .meta({
      description:
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
    })
    .exactOptional(),
})

export type LegalEntityAddressCreateRequest = z.infer<typeof LegalEntityAddressCreateRequestSchema>

export const IdentificationCreateRequestSchema = z.object({
  documents: z
    .array(
      z.object({
        document_type: z
          .enum([
            'articles_of_incorporation',
            'certificate_of_good_standing',
            'ein_letter',
            'generic',
            'identification_back',
            'identification_front',
            'proof_of_address',
          ])
          .meta({ description: 'A category given to the document, can be `null`.' }),
        file_data: z
          .string()
          .meta({ description: 'Base64-encoded file content for the document.' }),
        filename: z
          .string()
          .meta({ description: 'The original filename of the document.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'A list of documents to attach to the identification.' })
    .exactOptional(),
  expiration_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        'The date when the Identification is no longer considered valid by the issuing authority.',
    })
    .exactOptional(),
  id_number: z.string().meta({ description: 'The ID number of identification document.' }),
  id_type: z
    .enum([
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
    ])
    .meta({ description: 'The type of ID number.' }),
  issuing_country: z
    .string()
    .nullable()
    .meta({
      description:
        'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
    })
    .exactOptional(),
  issuing_region: z
    .string()
    .nullable()
    .meta({ description: 'The region in which the identifcation was issued.' })
    .exactOptional(),
})

export type IdentificationCreateRequest = z.infer<typeof IdentificationCreateRequestSchema>

type ChildLegalEntityCreateType = {
  addresses?: z.infer<typeof LegalEntityAddressCreateRequestSchema>[]
  bank_settings?: z.infer<typeof LegalEntityBankSettingSchema>
  business_description?: string | null
  business_designation?: 'exempt_financial_institution' | 'non_operating_business'
  business_name?: string | null
  citizenship_country?: string | null
  compliance_details?: { [key: string]: unknown } | null
  connection_id?: string | null
  country_of_incorporation?: string | null
  date_formed?: string | null
  date_of_birth?: string | null
  documents?: {
    document_type:
      | 'articles_of_incorporation'
      | 'certificate_of_good_standing'
      | 'ein_letter'
      | 'generic'
      | 'identification_back'
      | 'identification_front'
      | 'proof_of_address'
    file_data: string
    filename?: string
  }[]
  doing_business_as_names?: string[]
  email?: string | null
  expected_activity_volume?: number | null
  external_id?: string | null
  first_name?: string | null
  identifications?: z.infer<typeof IdentificationCreateRequestSchema>[]
  industry_classifications?: z.infer<typeof LegalEntityIndustryClassificationSchema>[]
  intended_use?: string | null
  last_name?: string | null
  legal_entity_associations?:
    | z.infer<typeof LegalEntityAssociationInlineCreateRequestSchema>[]
    | null
  legal_entity_type?: 'business' | 'individual'
  legal_structure?:
    | 'corporation'
    | 'llc'
    | 'non_profit'
    | 'partnership'
    | 'sole_proprietorship'
    | 'trust'
  listed_exchange?: string | null
  metadata?: { [key: string]: string }
  middle_name?: string | null
  operating_jurisdictions?: string[]
  phone_numbers?: { phone_number?: string }[]
  politically_exposed_person?: boolean | null
  preferred_name?: string | null
  prefix?: string | null
  primary_social_media_sites?: string[]
  regulators?: z.infer<typeof LegalEntityRegulatorSchema>[] | null
  risk_rating?: 'low' | 'medium' | 'high'
  service_provider_legal_entity_id?: string | null
  suffix?: string | null
  terms_of_use?: { accepted_at?: string; ip_address?: string } | null
  third_party_verification?: z.infer<typeof ThirdPartyVerificationSchema>
  third_party_verifications?: z.infer<typeof ThirdPartyVerificationSchema>[]
  ticker_symbol?: string | null
  wealth_and_employment_details?: z.infer<typeof LegalEntityWealthEmploymentDetailSchema>
  website?: string | null
}

export const ChildLegalEntityCreateSchema: z.ZodType<ChildLegalEntityCreateType> = z
  .strictObject({
    addresses: z
      .array(LegalEntityAddressCreateRequestSchema)
      .meta({ description: 'A list of addresses for the entity.' })
      .exactOptional(),
    bank_settings: LegalEntityBankSettingSchema.nullable().exactOptional(),
    business_description: z
      .string()
      .nullable()
      .meta({ description: 'A description of the business.' })
      .exactOptional(),
    business_designation: z
      .enum(['exempt_financial_institution', 'non_operating_business'])
      .nullable()
      .meta({ description: 'Legal designation associated with the business.' })
      .exactOptional(),
    business_name: z
      .string()
      .nullable()
      .meta({ description: "The business's legal business name." })
      .exactOptional(),
    citizenship_country: z
      .string()
      .nullable()
      .meta({ description: 'The country of citizenship for an individual.' })
      .exactOptional(),
    compliance_details: z.object({}).nullable().meta({ deprecated: true }).exactOptional(),
    connection_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
      })
      .exactOptional(),
    country_of_incorporation: z
      .string()
      .nullable()
      .meta({
        description:
          'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
        examples: ['US'],
      })
      .exactOptional(),
    date_formed: z.iso
      .date()
      .nullable()
      .meta({ description: "A business's formation date (YYYY-MM-DD)." })
      .exactOptional(),
    date_of_birth: z.iso
      .date()
      .nullable()
      .meta({ description: "An individual's date of birth (YYYY-MM-DD)." })
      .exactOptional(),
    documents: z
      .array(
        z.object({
          document_type: z
            .enum([
              'articles_of_incorporation',
              'certificate_of_good_standing',
              'ein_letter',
              'generic',
              'identification_back',
              'identification_front',
              'proof_of_address',
            ])
            .meta({ description: 'A category given to the document, can be `null`.' }),
          file_data: z
            .string()
            .meta({ description: 'Base64-encoded file content for the document.' }),
          filename: z
            .string()
            .meta({ description: 'The original filename of the document.' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
      })
      .exactOptional(),
    doing_business_as_names: z
      .array(
        z
          .string()
          .meta({
            description:
              'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
          }),
      )
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ description: "The entity's primary email." })
      .exactOptional(),
    expected_activity_volume: z
      .int()
      .nullable()
      .meta({ description: 'Monthly expected transaction volume in USD.' })
      .exactOptional(),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'An optional user-defined 180 character unique identifier.' })
      .exactOptional(),
    first_name: z
      .string()
      .nullable()
      .meta({ description: "An individual's first name." })
      .exactOptional(),
    identifications: z
      .array(IdentificationCreateRequestSchema)
      .meta({ description: 'A list of identifications for the legal entity.' })
      .exactOptional(),
    industry_classifications: z
      .array(LegalEntityIndustryClassificationSchema)
      .meta({ description: 'A list of industry classifications for the legal entity.' })
      .exactOptional(),
    intended_use: z
      .string()
      .nullable()
      .meta({ description: 'A description of the intended use of the legal entity.' })
      .exactOptional(),
    last_name: z
      .string()
      .nullable()
      .meta({ description: "An individual's last name." })
      .exactOptional(),
    legal_entity_associations: z
      .array(z.lazy(() => LegalEntityAssociationInlineCreateRequestSchema))
      .nullable()
      .meta({ description: 'The legal entity associations and its child legal entities.' })
      .exactOptional(),
    legal_entity_type: z
      .enum(['business', 'individual'])
      .meta({ description: 'The type of legal entity.' })
      .exactOptional(),
    legal_structure: z
      .enum(['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'])
      .nullable()
      .meta({ description: "The business's legal structure." })
      .exactOptional(),
    listed_exchange: z
      .string()
      .nullable()
      .meta({ description: 'ISO 10383 market identifier code.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      })
      .exactOptional(),
    middle_name: z
      .string()
      .nullable()
      .meta({ description: "An individual's middle name." })
      .exactOptional(),
    operating_jurisdictions: z
      .array(z.string())
      .meta({
        description:
          'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
        examples: [['US', 'CA']],
      })
      .exactOptional(),
    phone_numbers: z
      .array(
        z
          .object({
            phone_number: z
              .string()
              .meta({
                description:
                  'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
              })
              .exactOptional(),
          })
          .meta({ description: 'A list of phone numbers in E.164 format.' }),
      )
      .exactOptional(),
    politically_exposed_person: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the individual is a politically exposed person.' })
      .exactOptional(),
    preferred_name: z
      .string()
      .nullable()
      .meta({ description: "An individual's preferred name." })
      .exactOptional(),
    prefix: z.string().nullable().meta({ description: "An individual's prefix." }).exactOptional(),
    primary_social_media_sites: z
      .array(z.string())
      .meta({ description: "A list of the entity's primary social media URLs." })
      .exactOptional(),
    regulators: z
      .array(LegalEntityRegulatorSchema)
      .nullable()
      .meta({ description: 'Array of regulatory bodies overseeing this institution.' })
      .exactOptional(),
    risk_rating: z
      .enum(['low', 'medium', 'high'])
      .nullable()
      .meta({ description: 'The risk rating of the legal entity. One of low, medium, high.' })
      .exactOptional(),
    service_provider_legal_entity_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The UUID of the parent legal entity in the service provider tree.' })
      .exactOptional(),
    suffix: z.string().nullable().meta({ description: "An individual's suffix." }).exactOptional(),
    terms_of_use: z
      .object({
        accepted_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
          })
          .exactOptional(),
        ip_address: z
          .string()
          .meta({
            description:
              'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Acceptance of terms of use by the legal entity.' })
      .exactOptional(),
    third_party_verification: ThirdPartyVerificationSchema.nullable()
      .meta({
        description: 'Deprecated. Use `third_party_verifications` instead.',
        deprecated: true,
      })
      .exactOptional(),
    third_party_verifications: z
      .array(ThirdPartyVerificationSchema)
      .meta({ description: 'A list of third-party verifications run by external vendors.' })
      .exactOptional(),
    ticker_symbol: z
      .string()
      .nullable()
      .meta({ description: 'Stock ticker symbol for publicly traded companies.' })
      .exactOptional(),
    wealth_and_employment_details:
      LegalEntityWealthEmploymentDetailSchema.nullable().exactOptional(),
    website: z
      .string()
      .nullable()
      .meta({ description: "The entity's primary website URL." })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 43)

export type ChildLegalEntityCreate = z.infer<typeof ChildLegalEntityCreateSchema>

type LegalEntityAssociationInlineCreateRequestType = {
  child_legal_entity?: z.infer<typeof ChildLegalEntityCreateSchema>
  child_legal_entity_id?: string
  ownership_percentage?: number | null
  relationship_types: ('authorized_signer' | 'beneficial_owner' | 'control_person')[]
  title?: string | null
}

export const LegalEntityAssociationInlineCreateRequestSchema: z.ZodType<LegalEntityAssociationInlineCreateRequestType> =
  z.object({
    child_legal_entity: z
      .lazy(() => ChildLegalEntityCreateSchema)
      .meta({ description: 'The child legal entity.' })
      .exactOptional(),
    child_legal_entity_id: z
      .string()
      .meta({ description: 'The ID of the child legal entity.' })
      .exactOptional(),
    ownership_percentage: z
      .int()
      .nullable()
      .meta({
        description: "The child entity's ownership percentage iff they are a beneficial owner.",
      })
      .exactOptional(),
    relationship_types: z.array(
      z
        .enum(['authorized_signer', 'beneficial_owner', 'control_person'])
        .meta({
          description:
            'A list of relationship types for how the child entity relates to parent entity.',
        }),
    ),
    title: z
      .string()
      .nullable()
      .meta({ description: 'The job title of the child entity at the parent entity.' })
      .exactOptional(),
  })

export type LegalEntityAssociationInlineCreateRequest = z.infer<
  typeof LegalEntityAssociationInlineCreateRequestSchema
>

export const ConnectionLegalEntitySchema = z
  .strictObject({
    connection_id: z.string().meta({ description: 'The ID of the connection.' }),
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    legal_entity_id: z.string().meta({ description: 'The ID of the legal entity.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    status: z
      .enum(['completed', 'denied', 'failed', 'processing', 'suspended'])
      .meta({ description: 'The status of the connection legal entity.' }),
    updated_at: z.iso.datetime({ offset: true }),
    vendor_id: z.string().meta({ description: 'The ID of the legal entity at the vendor.' }),
  })
  .refine((val) => Object.keys(val).length >= 10)

export type ConnectionLegalEntity = z.infer<typeof ConnectionLegalEntitySchema>

export const ConnectionLegalEntityCreateRequestSchema = z.object({
  connection_id: z.string().meta({ description: 'The ID of the connection.' }),
  legal_entity: z
    .object({
      addresses: z
        .array(LegalEntityAddressCreateRequestSchema)
        .meta({ description: 'A list of addresses for the entity.' })
        .exactOptional(),
      bank_settings: LegalEntityBankSettingSchema.nullable().exactOptional(),
      business_description: z
        .string()
        .nullable()
        .meta({ description: 'A description of the business.' })
        .exactOptional(),
      business_designation: z
        .enum(['exempt_financial_institution', 'non_operating_business'])
        .nullable()
        .meta({ description: 'Legal designation associated with the business.' })
        .exactOptional(),
      business_name: z
        .string()
        .nullable()
        .meta({ description: "The business's legal business name." })
        .exactOptional(),
      citizenship_country: z
        .string()
        .nullable()
        .meta({ description: 'The country of citizenship for an individual.' })
        .exactOptional(),
      compliance_details: z.object({}).nullable().meta({ deprecated: true }).exactOptional(),
      connection_id: z
        .string()
        .nullable()
        .meta({
          description:
            'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
        })
        .exactOptional(),
      country_of_incorporation: z
        .string()
        .nullable()
        .meta({
          description:
            'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
          examples: ['US'],
        })
        .exactOptional(),
      date_formed: z.iso
        .date()
        .nullable()
        .meta({ description: "A business's formation date (YYYY-MM-DD)." })
        .exactOptional(),
      date_of_birth: z.iso
        .date()
        .nullable()
        .meta({ description: "An individual's date of birth (YYYY-MM-DD)." })
        .exactOptional(),
      documents: z
        .array(
          z.object({
            document_type: z
              .enum([
                'articles_of_incorporation',
                'certificate_of_good_standing',
                'ein_letter',
                'generic',
                'identification_back',
                'identification_front',
                'proof_of_address',
              ])
              .meta({ description: 'A category given to the document, can be `null`.' }),
            file_data: z
              .string()
              .meta({ description: 'Base64-encoded file content for the document.' }),
            filename: z
              .string()
              .meta({ description: 'The original filename of the document.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
        })
        .exactOptional(),
      doing_business_as_names: z
        .array(
          z
            .string()
            .meta({
              description:
                'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
            }),
        )
        .exactOptional(),
      email: z
        .string()
        .nullable()
        .meta({ description: "The entity's primary email." })
        .exactOptional(),
      expected_activity_volume: z
        .int()
        .nullable()
        .meta({ description: 'Monthly expected transaction volume in USD.' })
        .exactOptional(),
      external_id: z
        .string()
        .nullable()
        .meta({ description: 'An optional user-defined 180 character unique identifier.' })
        .exactOptional(),
      first_name: z
        .string()
        .nullable()
        .meta({ description: "An individual's first name." })
        .exactOptional(),
      identifications: z
        .array(IdentificationCreateRequestSchema)
        .meta({ description: 'A list of identifications for the legal entity.' })
        .exactOptional(),
      industry_classifications: z
        .array(LegalEntityIndustryClassificationSchema)
        .meta({ description: 'A list of industry classifications for the legal entity.' })
        .exactOptional(),
      intended_use: z
        .string()
        .nullable()
        .meta({ description: 'A description of the intended use of the legal entity.' })
        .exactOptional(),
      last_name: z
        .string()
        .nullable()
        .meta({ description: "An individual's last name." })
        .exactOptional(),
      legal_entity_associations: z
        .array(LegalEntityAssociationInlineCreateRequestSchema)
        .nullable()
        .meta({ description: 'The legal entity associations and its child legal entities.' })
        .exactOptional(),
      legal_entity_type: z
        .enum(['business', 'individual'])
        .meta({ description: 'The type of legal entity.' })
        .exactOptional(),
      legal_structure: z
        .enum(['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'])
        .nullable()
        .meta({ description: "The business's legal structure." })
        .exactOptional(),
      listed_exchange: z
        .string()
        .nullable()
        .meta({ description: 'ISO 10383 market identifier code.' })
        .exactOptional(),
      metadata: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        })
        .exactOptional(),
      middle_name: z
        .string()
        .nullable()
        .meta({ description: "An individual's middle name." })
        .exactOptional(),
      operating_jurisdictions: z
        .array(z.string())
        .meta({
          description:
            'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
          examples: [['US', 'CA']],
        })
        .exactOptional(),
      phone_numbers: z
        .array(
          z
            .object({
              phone_number: z
                .string()
                .meta({
                  description:
                    'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A list of phone numbers in E.164 format.' }),
        )
        .exactOptional(),
      politically_exposed_person: z
        .boolean()
        .nullable()
        .meta({ description: 'Whether the individual is a politically exposed person.' })
        .exactOptional(),
      preferred_name: z
        .string()
        .nullable()
        .meta({ description: "An individual's preferred name." })
        .exactOptional(),
      prefix: z
        .string()
        .nullable()
        .meta({ description: "An individual's prefix." })
        .exactOptional(),
      primary_social_media_sites: z
        .array(z.string())
        .meta({ description: "A list of the entity's primary social media URLs." })
        .exactOptional(),
      regulators: z
        .array(LegalEntityRegulatorSchema)
        .nullable()
        .meta({ description: 'Array of regulatory bodies overseeing this institution.' })
        .exactOptional(),
      risk_rating: z
        .enum(['low', 'medium', 'high'])
        .nullable()
        .meta({ description: 'The risk rating of the legal entity. One of low, medium, high.' })
        .exactOptional(),
      service_provider_legal_entity_id: z
        .uuid()
        .nullable()
        .meta({ description: 'The UUID of the parent legal entity in the service provider tree.' })
        .exactOptional(),
      suffix: z
        .string()
        .nullable()
        .meta({ description: "An individual's suffix." })
        .exactOptional(),
      terms_of_use: z
        .object({
          accepted_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
            })
            .exactOptional(),
          ip_address: z
            .string()
            .meta({
              description:
                'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
            })
            .exactOptional(),
        })
        .nullable()
        .meta({ description: 'Acceptance of terms of use by the legal entity.' })
        .exactOptional(),
      third_party_verification: ThirdPartyVerificationSchema.nullable()
        .meta({
          description: 'Deprecated. Use `third_party_verifications` instead.',
          deprecated: true,
        })
        .exactOptional(),
      third_party_verifications: z
        .array(ThirdPartyVerificationSchema)
        .meta({ description: 'A list of third-party verifications run by external vendors.' })
        .exactOptional(),
      ticker_symbol: z
        .string()
        .nullable()
        .meta({ description: 'Stock ticker symbol for publicly traded companies.' })
        .exactOptional(),
      wealth_and_employment_details:
        LegalEntityWealthEmploymentDetailSchema.nullable().exactOptional(),
      website: z
        .string()
        .nullable()
        .meta({ description: "The entity's primary website URL." })
        .exactOptional(),
    })
    .meta({ description: 'The legal entity.' })
    .exactOptional(),
  legal_entity_id: z.string().meta({ description: 'The ID of the legal entity.' }).exactOptional(),
})

export type ConnectionLegalEntityCreateRequest = z.infer<
  typeof ConnectionLegalEntityCreateRequestSchema
>

export const ConnectionLegalEntityUpdateRequestSchema = z.object({
  status: z
    .literal('processing')
    .meta({ description: 'The status of the connection legal entity.' })
    .exactOptional(),
})

export type ConnectionLegalEntityUpdateRequest = z.infer<
  typeof ConnectionLegalEntityUpdateRequestSchema
>

export const CounterpartySchema = z
  .strictObject({
    accounts: z
      .array(
        z
          .strictObject({
            account_details: z.array(AccountDetailSchema).exactOptional(),
            account_type: ExternalAccountTypeSchema.exactOptional(),
            card_id: z.uuid().nullable().exactOptional(),
            contact_details: z.array(ContactDetailSchema).exactOptional(),
            created_at: z.iso.datetime({ offset: true }).exactOptional(),
            discarded_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            external_id: z
              .string()
              .nullable()
              .meta({ description: 'An optional user-defined 180 character unique identifier.' })
              .exactOptional(),
            id: z.uuid().exactOptional(),
            ledger_account_id: z
              .uuid()
              .nullable()
              .meta({
                description:
                  'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
              })
              .exactOptional(),
            live_mode: z
              .boolean()
              .meta({
                description:
                  'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
              })
              .exactOptional(),
            metadata: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'Additional data represented as key-value pairs. Both the key and value must be strings.',
                examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
              })
              .exactOptional(),
            name: z
              .string()
              .nullable()
              .meta({
                description:
                  "A nickname for the external account. This is only for internal usage and won't affect any payments",
              })
              .exactOptional(),
            object: z.string().exactOptional(),
            party_address: AddressSchema.meta({
              description: 'The address associated with the owner or `null`.',
            }).exactOptional(),
            party_name: z
              .string()
              .meta({ description: 'The legal name of the entity which owns the account.' })
              .exactOptional(),
            party_type: z
              .enum(['business', 'individual'])
              .nullable()
              .meta({ description: 'Either `individual` or `business`.' })
              .exactOptional(),
            routing_details: z.array(RoutingDetailSchema).exactOptional(),
            updated_at: z.iso.datetime({ offset: true }).exactOptional(),
            verification_source: z
              .enum(['ach_prenote', 'microdeposits', 'plaid'])
              .nullable()
              .exactOptional(),
            verification_status: z
              .enum(['pending_verification', 'unverified', 'verified'])
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 20),
      )
      .meta({ description: 'The accounts for this counterparty.' }),
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    email: z.email().nullable().meta({ description: "The counterparty's email." }),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'An optional user-defined 180 character unique identifier.' }),
    id: z.uuid(),
    legal_entity_id: z.uuid().nullable().meta({ description: 'The id of the legal entity.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A human friendly name for this counterparty.' }),
    object: z.string(),
    send_remittance_advice: z
      .boolean()
      .meta({
        description:
          'Send an email to the counterparty whenever an associated payment order is sent to the bank.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
    verification_status: z
      .string()
      .meta({ description: 'The verification status of the counterparty.', deprecated: true }),
  })
  .refine((val) => Object.keys(val).length >= 14)

export type Counterparty = z.infer<typeof CounterpartySchema>

export const CounterpartyCollectAccountRequestSchema = z.object({
  custom_redirect: z
    .url()
    .meta({
      description:
        'The URL you want your customer to visit upon filling out the form. By default, they will be sent to a Modern Treasury landing page. This must be a valid HTTPS URL if set.',
    })
    .exactOptional(),
  direction: z
    .enum(['credit', 'debit'])
    .meta({
      description:
        'One of `credit` or `debit`. Use `credit` when you want to pay a counterparty. Use `debit` when you need to charge a counterparty. This field helps us send a more tailored email to your counterparties."',
    }),
  fields: z
    .array(
      z.enum([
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
      ]),
    )
    .meta({
      description:
        'The list of fields you want on the form. This field is optional and if it is not set, will default to [\\"nameOnAccount\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\"]. The full list of options is [\\"name\\", \\"nameOnAccount\\", \\"taxpayerIdentifier\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\", \\"ibanNumber\\", \\"swiftCode\\"].',
    })
    .exactOptional(),
  send_email: z
    .boolean()
    .meta({
      description:
        'By default, Modern Treasury will send an email to your counterparty that includes a link to the form they must fill out. However, if you would like to send the counterparty the link, you can set this parameter to `false`. The JSON body will include the link to the secure Modern Treasury form.',
    })
    .exactOptional(),
})

export type CounterpartyCollectAccountRequest = z.infer<
  typeof CounterpartyCollectAccountRequestSchema
>

export const CounterpartyCollectAccountResponseSchema = z
  .strictObject({
    form_link: z
      .url()
      .meta({
        description:
          'This is the link to the secure Modern Treasury form. By default, Modern Treasury will send an email to your counterparty that includes a link to this form. However, if `send_email` is passed as `false` in the body then Modern Treasury will not send the email and you can send it to the counterparty directly.',
      }),
    id: z.string().meta({ description: 'The id of the existing counterparty.' }),
    is_resend: z
      .boolean()
      .meta({
        description:
          'This field will be `true` if an email requesting account details has already been sent to this counterparty.',
      }),
  })
  .refine((val) => Object.keys(val).length >= 3)

export type CounterpartyCollectAccountResponse = z.infer<
  typeof CounterpartyCollectAccountResponseSchema
>

export const LegalEntityCreateRequestSchema = z.object({
  addresses: z
    .array(LegalEntityAddressCreateRequestSchema)
    .meta({ description: 'A list of addresses for the entity.' })
    .exactOptional(),
  bank_settings: LegalEntityBankSettingSchema.nullable().exactOptional(),
  business_description: z
    .string()
    .nullable()
    .meta({ description: 'A description of the business.' })
    .exactOptional(),
  business_designation: z
    .enum(['exempt_financial_institution', 'non_operating_business'])
    .nullable()
    .meta({ description: 'Legal designation associated with the business.' })
    .exactOptional(),
  business_name: z
    .string()
    .nullable()
    .meta({ description: "The business's legal business name." })
    .exactOptional(),
  citizenship_country: z
    .string()
    .nullable()
    .meta({ description: 'The country of citizenship for an individual.' })
    .exactOptional(),
  compliance_details: z.object({}).nullable().meta({ deprecated: true }).exactOptional(),
  connection_id: z
    .string()
    .nullable()
    .meta({
      description:
        'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
    })
    .exactOptional(),
  country_of_incorporation: z
    .string()
    .nullable()
    .meta({
      description:
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      examples: ['US'],
    })
    .exactOptional(),
  date_formed: z.iso
    .date()
    .nullable()
    .meta({ description: "A business's formation date (YYYY-MM-DD)." })
    .exactOptional(),
  date_of_birth: z.iso
    .date()
    .nullable()
    .meta({ description: "An individual's date of birth (YYYY-MM-DD)." })
    .exactOptional(),
  documents: z
    .array(
      z.object({
        document_type: z
          .enum([
            'articles_of_incorporation',
            'certificate_of_good_standing',
            'ein_letter',
            'generic',
            'identification_back',
            'identification_front',
            'proof_of_address',
          ])
          .meta({ description: 'A category given to the document, can be `null`.' }),
        file_data: z
          .string()
          .meta({ description: 'Base64-encoded file content for the document.' }),
        filename: z
          .string()
          .meta({ description: 'The original filename of the document.' })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
    })
    .exactOptional(),
  doing_business_as_names: z
    .array(
      z
        .string()
        .meta({
          description:
            'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        }),
    )
    .exactOptional(),
  email: z.string().nullable().meta({ description: "The entity's primary email." }).exactOptional(),
  expected_activity_volume: z
    .int()
    .nullable()
    .meta({ description: 'Monthly expected transaction volume in USD.' })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  first_name: z
    .string()
    .nullable()
    .meta({ description: "An individual's first name." })
    .exactOptional(),
  identifications: z
    .array(IdentificationCreateRequestSchema)
    .meta({ description: 'A list of identifications for the legal entity.' })
    .exactOptional(),
  industry_classifications: z
    .array(LegalEntityIndustryClassificationSchema)
    .meta({ description: 'A list of industry classifications for the legal entity.' })
    .exactOptional(),
  intended_use: z
    .string()
    .nullable()
    .meta({ description: 'A description of the intended use of the legal entity.' })
    .exactOptional(),
  last_name: z
    .string()
    .nullable()
    .meta({ description: "An individual's last name." })
    .exactOptional(),
  legal_entity_associations: z
    .array(LegalEntityAssociationInlineCreateRequestSchema)
    .nullable()
    .meta({ description: 'The legal entity associations and its child legal entities.' })
    .exactOptional(),
  legal_entity_type: z
    .enum(['business', 'individual'])
    .meta({ description: 'The type of legal entity.' }),
  legal_structure: z
    .enum(['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'])
    .nullable()
    .meta({ description: "The business's legal structure." })
    .exactOptional(),
  listed_exchange: z
    .string()
    .nullable()
    .meta({ description: 'ISO 10383 market identifier code.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  middle_name: z
    .string()
    .nullable()
    .meta({ description: "An individual's middle name." })
    .exactOptional(),
  operating_jurisdictions: z
    .array(z.string())
    .meta({
      description:
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      examples: [['US', 'CA']],
    })
    .exactOptional(),
  phone_numbers: z
    .array(
      z
        .object({
          phone_number: z
            .string()
            .meta({
              description:
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            })
            .exactOptional(),
        })
        .meta({ description: 'A list of phone numbers in E.164 format.' }),
    )
    .exactOptional(),
  politically_exposed_person: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether the individual is a politically exposed person.' })
    .exactOptional(),
  preferred_name: z
    .string()
    .nullable()
    .meta({ description: "An individual's preferred name." })
    .exactOptional(),
  prefix: z.string().nullable().meta({ description: "An individual's prefix." }).exactOptional(),
  primary_social_media_sites: z
    .array(z.string())
    .meta({ description: "A list of the entity's primary social media URLs." })
    .exactOptional(),
  regulators: z
    .array(LegalEntityRegulatorSchema)
    .nullable()
    .meta({ description: 'Array of regulatory bodies overseeing this institution.' })
    .exactOptional(),
  risk_rating: z
    .enum(['low', 'medium', 'high'])
    .nullable()
    .meta({ description: 'The risk rating of the legal entity. One of low, medium, high.' })
    .exactOptional(),
  service_provider_legal_entity_id: z
    .uuid()
    .nullable()
    .meta({ description: 'The UUID of the parent legal entity in the service provider tree.' })
    .exactOptional(),
  status: z
    .literal('draft')
    .meta({
      description:
        "Set to draft to create the legal entity as a draft. Omit to create it as pending. Inline child legal entities take the parent's status.",
    })
    .exactOptional(),
  suffix: z.string().nullable().meta({ description: "An individual's suffix." }).exactOptional(),
  terms_of_use: z
    .object({
      accepted_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
        })
        .exactOptional(),
      ip_address: z
        .string()
        .meta({
          description:
            'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
        })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'Acceptance of terms of use by the legal entity.' })
    .exactOptional(),
  third_party_verification: ThirdPartyVerificationSchema.nullable()
    .meta({ description: 'Deprecated. Use `third_party_verifications` instead.', deprecated: true })
    .exactOptional(),
  third_party_verifications: z
    .array(ThirdPartyVerificationSchema)
    .meta({ description: 'A list of third-party verifications run by external vendors.' })
    .exactOptional(),
  ticker_symbol: z
    .string()
    .nullable()
    .meta({ description: 'Stock ticker symbol for publicly traded companies.' })
    .exactOptional(),
  wealth_and_employment_details: LegalEntityWealthEmploymentDetailSchema.nullable().exactOptional(),
  website: z
    .string()
    .nullable()
    .meta({ description: "The entity's primary website URL." })
    .exactOptional(),
})

export type LegalEntityCreateRequest = z.infer<typeof LegalEntityCreateRequestSchema>

export const CounterpartyCreateRequestSchema = z.object({
  accounts: z
    .array(
      z.object({
        account_details: z
          .array(
            z.object({
              account_number: z.string(),
              account_number_type: z
                .enum([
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
                ])
                .exactOptional(),
            }),
          )
          .exactOptional(),
        account_type: ExternalAccountTypeSchema.exactOptional(),
        contact_details: z.array(ContactDetailCreateRequestSchema).exactOptional(),
        external_id: z
          .string()
          .nullable()
          .meta({ description: 'An optional user-defined 180 character unique identifier.' })
          .exactOptional(),
        ledger_account: LedgerAccountCreateRequestSchema.meta({
          description:
            'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
        }).exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              "A nickname for the external account. This is only for internal usage and won't affect any payments",
          })
          .exactOptional(),
        party_address: AddressRequestSchema.meta({
          description: 'Required if receiving wire payments.',
        }).exactOptional(),
        party_identifier: z.string().exactOptional(),
        party_name: z
          .string()
          .meta({
            description:
              "If this value isn't provided, it will be inherited from the counterparty's name.",
          })
          .exactOptional(),
        party_type: z
          .enum(['business', 'individual'])
          .nullable()
          .meta({ description: 'Either `individual` or `business`.' })
          .exactOptional(),
        plaid_processor_token: z
          .string()
          .meta({
            description:
              "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
          })
          .exactOptional(),
        routing_details: z
          .array(
            z.object({
              payment_type: z
                .enum([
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
                ])
                .exactOptional(),
              routing_number: z.string(),
              routing_number_type: z.enum([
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
              ]),
            }),
          )
          .exactOptional(),
      }),
    )
    .meta({ description: 'The accounts for this counterparty.' })
    .exactOptional(),
  email: z.email().nullable().meta({ description: "The counterparty's email." }).exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  legal_entity: LegalEntityCreateRequestSchema.exactOptional(),
  legal_entity_id: z
    .uuid()
    .nullable()
    .meta({ description: 'The id of the legal entity.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  name: z.string().nullable().meta({ description: 'A human friendly name for this counterparty.' }),
  send_remittance_advice: z
    .boolean()
    .meta({
      description:
        'Send an email to the counterparty whenever an associated payment order is sent to the bank.',
    })
    .exactOptional(),
  taxpayer_identifier: z
    .string()
    .meta({ description: 'Either a valid SSN or EIN.' })
    .exactOptional(),
  verification_status: z
    .string()
    .meta({ description: 'The verification status of the counterparty.', deprecated: true })
    .exactOptional(),
})

export type CounterpartyCreateRequest = z.infer<typeof CounterpartyCreateRequestSchema>

export const CounterpartyUpdateRequestSchema = z.object({
  email: z.email().meta({ description: 'A new email for the counterparty.' }).exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  legal_entity_id: z
    .uuid()
    .nullable()
    .meta({ description: 'The id of the legal entity.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'A new name for the counterparty. Will only update if passed.' })
    .exactOptional(),
  send_remittance_advice: z
    .boolean()
    .meta({
      description:
        'If this is `true`, Modern Treasury will send an email to the counterparty whenever an associated payment order is sent to the bank.',
    })
    .exactOptional(),
  taxpayer_identifier: z
    .string()
    .meta({ description: 'Either a valid SSN or EIN.' })
    .exactOptional(),
})

export type CounterpartyUpdateRequest = z.infer<typeof CounterpartyUpdateRequestSchema>

export const CurrentLedgerAccountBalanceStateSchema = z
  .strictObject({
    balances: LedgerBalancesSchema,
    ledger_account_lock_version: z
      .int()
      .meta({ description: 'The current lock version of the ledger account.' }),
    triggered: z
      .boolean()
      .meta({
        description:
          "If `true`, the ledger account's balances satisfy the `alert_condition` at this lock version.",
      }),
  })
  .refine((val) => Object.keys(val).length >= 3)

export type CurrentLedgerAccountBalanceState = z.infer<
  typeof CurrentLedgerAccountBalanceStateSchema
>

export const DocumentCreateRequestSchema = z.object({
  document_type: z
    .string()
    .meta({ description: 'A category given to the document, can be `null`.' })
    .exactOptional(),
  documentable_id: z
    .string()
    .meta({ description: 'The unique identifier for the associated object.' })
    .exactOptional(),
  documentable_type: z
    .enum([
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
    ])
    .exactOptional(),
  file: z.file(),
})

export type DocumentCreateRequest = z.infer<typeof DocumentCreateRequestSchema>

export const EmbeddableFlowSchema = z
  .strictObject({
    client_token: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    expires_at: z.iso.datetime({ offset: true }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    options: z.xor([
      z.strictObject({ legal_entity_id: z.uuid(), type: z.literal('individual') }),
      z.strictObject({
        counterparty_id: z.uuid().nullable(),
        external_account_id: z.uuid().nullable(),
        payment_types: z.array(z.string()),
        receiving_countries: z.array(z.string()),
      }),
      z.strictObject({
        amount: z.int(),
        counterparty_id: z.uuid().nullable(),
        currency: z.string(),
        direction: z.enum(['credit', 'debit']),
        due_date: z.iso.date().nullable(),
        effective_date_selection_enabled: z.boolean(),
        existing_external_accounts_filter: z.literal('verified').nullable(),
        external_account_collection: z.enum(['enabled', 'disabled']),
        originating_account_id: z.uuid(),
        payment_order_id: z.uuid().nullable(),
        receiving_account_id: z.uuid().nullable(),
        selected_effective_date: z.iso.date().nullable(),
      }),
    ]),
    status: z
      .enum(['cancelled', 'completed', 'expired', 'pending'])
      .meta({ description: 'The current status of the underlying flow.' }),
    template: z.enum(['legal_entity_onboarding', 'account_collection', 'payment']),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 10)
  .refine((val) => Object.keys(val).length <= 10)

export type EmbeddableFlow = z.infer<typeof EmbeddableFlowSchema>

export const PaymentFlowCreateRequestSchema = z.object({
  amount: z
    .int()
    .meta({
      description:
        "Required. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
    }),
  counterparty_id: z
    .uuid()
    .meta({
      description:
        'Required. The ID of a counterparty associated with the payment. As part of the payment workflow an external account will be associated with this model.',
    }),
  currency: z.string().meta({ description: 'Required. The currency of the payment.' }),
  direction: z
    .enum(['credit', 'debit'])
    .meta({
      description:
        "Required. Describes the direction money is flowing in the transaction. Can only be `debit`. A `debit` pulls money from someone else's account to your own.",
    }),
  due_date: z.iso
    .date()
    .meta({
      description:
        'Optional. Can only be passed in when `effective_date_selection_enabled` is `true`. When set, the due date is shown to your end-user in the pre-built UI as they are selecting a payment `effective_date`.',
    })
    .exactOptional(),
  originating_account_id: z
    .uuid()
    .meta({ description: "Required. The ID of one of your organization's internal accounts." }),
})

export type PaymentFlowCreateRequest = z.infer<typeof PaymentFlowCreateRequestSchema>

export const EmbeddableFlowCreateRequestSchema = z.strictObject({
  options: z
    .xor([
      AccountCollectionFlowCreateRequestSchema,
      PaymentFlowCreateRequestSchema,
      z.strictObject({ type: z.literal('individual') }),
    ])
    .meta({ description: "The parameters for the selected template's flow." }),
  template: z.enum(['legal_entity_onboarding', 'account_collection', 'payment']),
})

export type EmbeddableFlowCreateRequest = z.infer<typeof EmbeddableFlowCreateRequestSchema>

export const EmbeddableFlowUpdateRequestSchema = z.strictObject({
  status: z
    .literal('cancelled')
    .meta({
      description:
        'The updated status of the flow. Can only be used to mark the flow as `cancelled`.',
    }),
})

export type EmbeddableFlowUpdateRequest = z.infer<typeof EmbeddableFlowUpdateRequestSchema>

export const ErrorMessageSchema = z.object({
  errors: z.object({
    code: z
      .enum([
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
      ])
      .exactOptional(),
    message: z.string().exactOptional(),
    parameter: z.string().exactOptional(),
  }),
})

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const EventSchema = z
  .strictObject({
    created_at: z.iso.datetime({ offset: true }),
    data: z.any().meta({ description: 'The body of the event.' }),
    entity_id: z.uuid().meta({ description: 'The ID of the entity for the event.' }),
    event_name: z.string().meta({ description: 'The name of the event.' }),
    event_time: z.iso.datetime({ offset: true }).meta({ description: 'The time of the event.' }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    resource: z.string().meta({ description: 'The type of resource for the event.' }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 10)

export type Event = z.infer<typeof EventSchema>

export const ExternalAccountSchema = z
  .strictObject({
    account_details: z.array(AccountDetailSchema),
    account_type: ExternalAccountTypeSchema,
    card_id: z.uuid().nullable(),
    contact_details: z.array(ContactDetailSchema),
    counterparty_id: z.uuid().nullable(),
    created_at: z.iso.datetime({ offset: true }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'An optional user-defined 180 character unique identifier.' }),
    id: z.uuid(),
    ledger_account_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    name: z
      .string()
      .nullable()
      .meta({
        description:
          "A nickname for the external account. This is only for internal usage and won't affect any payments",
      }),
    object: z.string(),
    party_address: AddressSchema.meta({
      description: 'The address associated with the owner or `null`.',
    }),
    party_name: z
      .string()
      .meta({ description: 'The legal name of the entity which owns the account.' }),
    party_type: z
      .enum(['business', 'individual'])
      .nullable()
      .meta({ description: 'Either `individual` or `business`.' }),
    routing_details: z.array(RoutingDetailSchema),
    updated_at: z.iso.datetime({ offset: true }),
    verification_source: z.enum(['ach_prenote', 'microdeposits', 'plaid']).nullable(),
    verification_status: z.enum(['pending_verification', 'unverified', 'verified']),
  })
  .refine((val) => Object.keys(val).length >= 21)

export type ExternalAccount = z.infer<typeof ExternalAccountSchema>

export const ExternalAccountCompleteVerificationRequestSchema = z.object({
  amounts: z
    .array(z.int())
    .max(2)
    .meta({ examples: [[2, 4]] })
    .exactOptional(),
})

export type ExternalAccountCompleteVerificationRequest = z.infer<
  typeof ExternalAccountCompleteVerificationRequestSchema
>

export const ExternalAccountCreateRequestSchema = z.object({
  account_details: z
    .array(
      z.object({
        account_number: z.string(),
        account_number_type: z
          .enum([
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
          ])
          .exactOptional(),
      }),
    )
    .exactOptional(),
  account_type: ExternalAccountTypeSchema.exactOptional(),
  contact_details: z.array(ContactDetailCreateRequestSchema).exactOptional(),
  counterparty_id: z.uuid().nullable(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  ledger_account: LedgerAccountCreateRequestSchema.meta({
    description:
      'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
  }).exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({
      description:
        "A nickname for the external account. This is only for internal usage and won't affect any payments",
    })
    .exactOptional(),
  party_address: AddressRequestSchema.meta({
    description: 'Required if receiving wire payments.',
  }).exactOptional(),
  party_identifier: z.string().exactOptional(),
  party_name: z
    .string()
    .meta({
      description:
        "If this value isn't provided, it will be inherited from the counterparty's name.",
    })
    .exactOptional(),
  party_type: z
    .enum(['business', 'individual'])
    .nullable()
    .meta({ description: 'Either `individual` or `business`.' })
    .exactOptional(),
  plaid_processor_token: z
    .string()
    .meta({
      description:
        "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
    })
    .exactOptional(),
  routing_details: z
    .array(
      z.object({
        payment_type: z
          .enum([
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
          ])
          .exactOptional(),
        routing_number: z.string(),
        routing_number_type: z.enum([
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
        ]),
      }),
    )
    .exactOptional(),
})

export type ExternalAccountCreateRequest = z.infer<typeof ExternalAccountCreateRequestSchema>

export const ExternalAccountUpdateRequestSchema = z.object({
  account_type: ExternalAccountTypeSchema.exactOptional(),
  counterparty_id: z.uuid().nullable().exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({
      description:
        "A nickname for the external account. This is only for internal usage and won't affect any payments",
    })
    .exactOptional(),
  party_address: AddressRequestSchema.nullable().exactOptional(),
  party_name: z
    .string()
    .meta({
      description:
        "If this value isn't provided, it will be inherited from the counterparty's name.",
    })
    .exactOptional(),
  party_type: z
    .enum(['business', 'individual'])
    .nullable()
    .meta({ description: 'Either `individual` or `business`.' })
    .exactOptional(),
})

export type ExternalAccountUpdateRequest = z.infer<typeof ExternalAccountUpdateRequestSchema>

export const ExternalAccountVerificationAttemptSchema = z
  .strictObject({
    created_at: z.iso.datetime({ offset: true }),
    external_account_id: z.uuid().meta({ description: 'The ID of the external account.' }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    originating_account_id: z
      .uuid()
      .meta({
        description: 'The ID of the internal account where the micro-deposits originate from.',
      }),
    payment_type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of payment that can be made to this account. Can be `ach`, `eft`, or `rtp`.',
      }),
    priority: z
      .enum(['high', 'normal'])
      .nullable()
      .meta({ description: 'The priority of the payment. Can be `normal` or `high`.' }),
    status: z
      .enum(['cancelled', 'failed', 'pending_verification', 'verified'])
      .meta({
        description:
          'The status of the verification attempt. Can be `pending_verification`, `verified`, `failed`, or `cancelled`.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 10)

export type ExternalAccountVerificationAttempt = z.infer<
  typeof ExternalAccountVerificationAttemptSchema
>

export const ExternalAccountVerifyRequestSchema = z.object({
  currency: CurrencySchema.meta({
    description: 'Defaults to the currency of the originating account.',
  }).exactOptional(),
  fallback_type: z
    .literal('ach')
    .meta({
      description:
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (payment_type=rtp and fallback_type=ach)',
    })
    .exactOptional(),
  originating_account_id: z
    .uuid()
    .meta({
      description:
        'The ID of the internal account where the micro-deposits originate from. Both credit and debit capabilities must be enabled.',
    }),
  payment_type: z
    .enum([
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
    ])
    .meta({ description: 'Can be `ach`, `eft`, or `rtp`.' }),
  priority: z
    .enum(['high', 'normal'])
    .meta({
      description:
        'Either `normal` or `high`. For ACH payments, `high` represents a same-day ACH transfer. This will apply to both `payment_type` and `fallback_type`.',
    })
    .exactOptional(),
})

export type ExternalAccountVerifyRequest = z.infer<typeof ExternalAccountVerifyRequestSchema>

export const ForeignExchangeQuoteSchema = z.strictObject({
  created_at: z.iso.datetime({ offset: true }),
  effective_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp until when the quoted rate is valid.' }),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp until which the quote must be booked by.' }),
  foreign_exchange_indicator: z
    .string()
    .meta({
      description:
        'Either `fixed_to_variable` if the `base_amount` was specified, or `variable_to_fixed` if the `target_amount` was specified when requesting the quote.',
    }),
  foreign_exchange_rate: ForeignExchangeRateSchema.meta({
    description: 'The serialized rate information represented by this quote.',
  }),
  id: z.uuid(),
  internal_account_id: z
    .uuid()
    .meta({ description: 'The ID for the `InternalAccount` this quote is associated with.' }),
  live_mode: z
    .boolean()
    .meta({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  object: z.string(),
  updated_at: z.iso.datetime({ offset: true }),
  vendor_id: z
    .string()
    .meta({ description: 'This vendor assigned ID for this quote.' })
    .exactOptional(),
})

export type ForeignExchangeQuote = z.infer<typeof ForeignExchangeQuoteSchema>

export const ForeignExchangeQuoteCreateRequestSchema = z.strictObject({
  base_amount: z
    .int()
    .meta({
      description:
        'Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount.',
    })
    .exactOptional(),
  base_currency: CurrencySchema.meta({
    description: 'Currency to convert, often called the "sell" currency.',
  }).exactOptional(),
  effective_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp until when the quoted rate is valid.' })
    .exactOptional(),
  internal_account_id: z
    .uuid()
    .meta({ description: 'The ID for the `InternalAccount` this quote is associated with.' }),
  target_amount: z
    .int()
    .meta({
      description:
        'Amount in the lowest denomination of the `target_currency`, often called the "buy" amount.',
    })
    .exactOptional(),
  target_currency: CurrencySchema.meta({
    description: 'Currency to convert the `base_currency` to, often called the "buy" currency.',
  }),
})

export type ForeignExchangeQuoteCreateRequest = z.infer<
  typeof ForeignExchangeQuoteCreateRequestSchema
>

export const IdentificationUpdateRequestSchema = z.object({
  expiration_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        'The date when the Identification is no longer considered valid by the issuing authority.',
    })
    .exactOptional(),
  id_number: z
    .string()
    .meta({ description: 'The ID number of identification document.' })
    .exactOptional(),
  id_type: z
    .enum([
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
    ])
    .meta({ description: 'The type of ID number.' })
    .exactOptional(),
  issuing_country: z
    .string()
    .nullable()
    .meta({
      description:
        'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
    })
    .exactOptional(),
  issuing_region: z
    .string()
    .nullable()
    .meta({ description: 'The region in which the identifcation was issued.' })
    .exactOptional(),
})

export type IdentificationUpdateRequest = z.infer<typeof IdentificationUpdateRequestSchema>

export const IncomingPaymentDetailSchema = z
  .strictObject({
    amount: z
      .int()
      .meta({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    as_of_date: z.iso
      .date()
      .meta({ description: 'The date on which the corresponding transaction will occur.' }),
    created_at: z.iso.datetime({ offset: true }),
    currency: CurrencySchema.meta({ description: 'The currency of the incoming payment detail.' }),
    data: z
      .any()
      .meta({
        description:
          'The raw data from the payment pre-notification file that we get from the bank.',
      }),
    direction: z.enum(['credit', 'debit']).meta({ description: 'One of `credit` or `debit`.' }),
    failure_reason: z
      .string()
      .nullable()
      .meta({ description: 'The reason the incoming payment detail failed, or `null`.' }),
    id: z.uuid(),
    internal_account_id: z
      .uuid()
      .meta({
        description:
          'The ID of the Internal Account for the incoming payment detail. This is always present.',
      }),
    ledger_transaction_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of the ledger transaction linked to the incoming payment detail or `null`.',
      }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    originating_account_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The account number of the originating account for the incoming payment detail.',
      })
      .exactOptional(),
    originating_account_number_safe: z
      .string()
      .nullable()
      .meta({
        description:
          'The last 4 digits of the originating account_number for the incoming payment detail.',
      }),
    originating_account_number_type: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description: 'The type of the originating account number for the incoming payment detail.',
      }),
    originating_party_address: AddressSchema.nullable()
      .meta({
        description:
          'The address of the originating party for the incoming payment detail, or `null`.',
      })
      .exactOptional(),
    originating_party_name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the originating party for the incoming payment detail.' })
      .exactOptional(),
    originating_party_vendor_identifier: z
      .string()
      .nullable()
      .meta({
        description:
          'The vendor-assigned identifier for the originating party of the incoming payment detail, or `null`.',
      })
      .exactOptional(),
    originating_routing_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The routing number of the originating account for the incoming payment detail.',
      }),
    originating_routing_number_type: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description: 'The type of the originating routing number for the incoming payment detail.',
      }),
    receiving_account_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The account number of the receiving account for the incoming payment detail, or `null`.',
      })
      .exactOptional(),
    receiving_account_number_safe: z
      .string()
      .nullable()
      .meta({
        description:
          'The last 4 digits of the receiving account number for the incoming payment detail, or `null`.',
      })
      .exactOptional(),
    reconciliation_status: z
      .enum(['unreconciled', 'tentatively_reconciled', 'reconciled'])
      .meta({ description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' }),
    status: z
      .enum(['completed', 'failed', 'held', 'pending', 'returned'])
      .meta({
        description:
          'The current status of the incoming payment order. One of `pending`, `completed`, `returned`, `failed`, or `held`.',
      }),
    subtype: z
      .string()
      .nullable()
      .meta({
        description:
          'An additional layer of classification for the type of incoming payment detail. For example, a `type` of `stablecoin` may have a `subtype` of `ethereum` or `solana`.',
      }),
    transaction_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the reconciled Transaction or `null`.' }),
    transaction_line_item_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the reconciled Transaction Line Item or `null`.' }),
    type: z
      .enum([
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
      ])
      .meta({ description: 'One of: `ach`, `book`, `check`, `eft`, `rtp`, `sepa`, or `wire`.' }),
    updated_at: z.iso.datetime({ offset: true }),
    vendor_id: z.uuid().nullable().meta({ description: 'The identifier of the vendor bank.' }),
    virtual_account: VirtualAccountSchema.nullable().meta({
      description:
        'If the incoming payment detail is in a virtual account, the serialized virtual account object.',
    }),
    virtual_account_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'If the incoming payment detail is in a virtual account, the ID of the Virtual Account.',
      }),
  })
  .refine((val) => Object.keys(val).length >= 27)

export type IncomingPaymentDetail = z.infer<typeof IncomingPaymentDetailSchema>

export const IncomingPaymentDetailCreateRequestSchema = z.object({
  amount: z
    .int()
    .meta({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    })
    .exactOptional(),
  as_of_date: z.iso.date().nullable().meta({ description: 'Defaults to today.' }).exactOptional(),
  currency: CurrencySchema.meta({
    description: 'Defaults to the currency of the originating account.',
  })
    .nullable()
    .exactOptional(),
  data: z
    .object({})
    .nullable()
    .meta({
      description:
        'An object passed through to the simulated IPD that could reflect what a vendor would pass. For `type: check` with `subtype: lockbox` (sandbox Modern Treasury payment accounts only), `data` must include `payor_name`, otherwise the request returns 422.',
    })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Defaults to a random description.' })
    .exactOptional(),
  direction: z
    .enum(['credit', 'debit'])
    .meta({ description: 'One of `credit`, `debit`.' })
    .exactOptional(),
  internal_account_id: z
    .uuid()
    .meta({ description: 'The ID of one of your internal accounts.' })
    .exactOptional(),
  subtype: z
    .string()
    .nullable()
    .meta({
      description:
        'An additional layer of classification for the type of incoming payment detail, e.g. `ethereum` for a `stablecoin` type. For `type: check`, `subtype: lockbox` simulates a lockbox check deposit.',
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'One of `ach`, `wire`, `check`.' }),
  virtual_account_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'An optional parameter to associate the incoming payment detail to a virtual account.',
    })
    .exactOptional(),
})

export type IncomingPaymentDetailCreateRequest = z.infer<
  typeof IncomingPaymentDetailCreateRequestSchema
>

export const IncomingPaymentDetailUpdateRequestSchema = z.object({
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    })
    .exactOptional(),
})

export type IncomingPaymentDetailUpdateRequest = z.infer<
  typeof IncomingPaymentDetailUpdateRequestSchema
>

export const InternalAccountCreateRequestSchema = z.object({
  account_capabilities: z
    .array(AccountCapabilitySchema)
    .meta({
      description:
        'An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them.',
    })
    .exactOptional(),
  account_type: z
    .enum([
      'cash',
      'checking',
      'general_ledger',
      'loan',
      'non_resident',
      'other',
      'overdraft',
      'savings',
    ])
    .meta({
      description:
        'The account type, used to provision the appropriate account at the financial institution.',
      examples: ['checking'],
    })
    .exactOptional(),
  allowed_ach_debit_company_ids: z
    .array(z.string().min(1).max(10))
    .nullable()
    .meta({
      description:
        'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
    })
    .exactOptional(),
  connection_id: z
    .string()
    .meta({
      description:
        'The identifier of the financial institution the account belongs to. If not provided, defaults to the default connection, or the sole connection if only one exists.',
    })
    .exactOptional(),
  counterparty_id: z
    .string()
    .meta({ description: 'The Counterparty associated to this account.' })
    .exactOptional(),
  currency: z
    .enum(['USD', 'CAD', 'USDC', 'USDT', 'PYUSD', 'USDG'])
    .meta({
      description: 'The currency of the internal account. Supports fiat and stablecoin currencies.',
      examples: ['USD'],
    }),
  debitable: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection.',
    })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  legal_entity_id: z
    .string()
    .meta({ description: 'The LegalEntity associated to this account.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The nickname of the account.' }),
  parent_account_id: z
    .string()
    .meta({ description: 'The parent internal account of this new account.' })
    .exactOptional(),
  party_address: z
    .object({
      country: z.string().meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
      line1: z.string(),
      line2: z.string().exactOptional(),
      locality: z
        .string()
        .meta({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
      postal_code: z.string().meta({ description: 'The postal code of the address.' }),
      region: z
        .string()
        .meta({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
    })
    .meta({ description: 'The address associated with the owner or null.' })
    .exactOptional(),
  party_name: z
    .string()
    .nullable()
    .meta({ description: 'The legal name of the entity which owns the account.' })
    .exactOptional(),
  party_type: z
    .enum(['individual', 'business'])
    .nullable()
    .meta({
      description:
        'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
    })
    .exactOptional(),
  requested_account_number_types: z
    .array(
      z.enum([
        'arbitrum_address',
        'avalanche_address',
        'base_address',
        'ethereum_address',
        'polygon_address',
        'solana_address',
      ]),
    )
    .meta({ description: 'An array of account number types requested for provisioning.' })
    .exactOptional(),
  title: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        'The account title at the financial institution, used in place of the party name. Defaults to the party name if not set. Only applicable to accounts created under supported connections. Please reach out to your customer success manager to enable this capability for your program.',
    })
    .exactOptional(),
  vendor_attributes: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A hash of vendor specific attributes that will be used when creating the account at the vendor specified by the given connection.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
})

export type InternalAccountCreateRequest = z.infer<typeof InternalAccountCreateRequestSchema>

export const InternalAccountUpdateRequestSchema = z.object({
  allowed_ach_debit_company_ids: z
    .array(z.string().min(1).max(10))
    .nullable()
    .meta({
      description:
        'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
    })
    .exactOptional(),
  contra_ledger_account_id: z
    .string()
    .meta({ description: 'The Contra Ledger Account associated to this account.' })
    .exactOptional(),
  counterparty_id: z
    .string()
    .meta({ description: 'The Counterparty associated to this account.' })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  ledger_account_id: z
    .string()
    .meta({ description: 'The Ledger Account associated to this account.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The nickname for the internal account.' }).exactOptional(),
  parent_account_id: z
    .string()
    .meta({ description: 'The parent internal account for this account.' })
    .exactOptional(),
  party_address: AddressRequestSchema.nullable()
    .meta({
      description:
        "The address associated with the owner of the internal account. Updating this value does not guarantee that the new address matches the address on record with the account's bank; you are responsible for verifying that the address is accurate.",
    })
    .exactOptional(),
  party_type: z
    .enum(['individual', 'business'])
    .nullable()
    .meta({
      description:
        'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
    })
    .exactOptional(),
  status: z
    .literal('pending_closure')
    .meta({
      description:
        'Requests closure of the internal account. The resulting status may be `closed` for vendors that close synchronously.',
    })
    .exactOptional(),
})

export type InternalAccountUpdateRequest = z.infer<typeof InternalAccountUpdateRequestSchema>

export const InvoiceSchema = z
  .strictObject({
    amount_paid: z
      .int()
      .meta({
        description:
          "Amount paid on the invoice in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
      }),
    amount_remaining: z
      .int()
      .meta({
        description:
          "Amount remaining due on the invoice in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
      }),
    contact_details: z
      .array(ContactDetailSchema)
      .meta({ description: "The invoicer's contact details displayed at the top of the invoice." }),
    counterparty_billing_address: z
      .object({
        country: z.string().meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
        line1: z.string(),
        line2: z.string().exactOptional(),
        locality: z
          .string()
          .meta({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
        postal_code: z.string().meta({ description: 'The postal code of the address.' }),
        region: z
          .string()
          .meta({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
      })
      .nullable()
      .meta({ description: "The counterparty's billing address." }),
    counterparty_id: z
      .string()
      .meta({ description: 'The ID of the counterparty receiving the invoice.' }),
    counterparty_shipping_address: z
      .object({
        country: z.string().meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
        line1: z.string(),
        line2: z.string().exactOptional(),
        locality: z
          .string()
          .meta({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
        postal_code: z.string().meta({ description: 'The postal code of the address.' }),
        region: z
          .string()
          .meta({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
      })
      .nullable()
      .meta({
        description:
          "The counterparty's shipping address where physical goods should be delivered.",
      }),
    created_at: z.iso.datetime({ offset: true }),
    currency: CurrencySchema.meta({
      description:
        'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
    }),
    description: z
      .string()
      .meta({ description: 'An optional free-form description of the invoice.' }),
    due_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A future date by when the invoice needs to be paid.' }),
    expected_payments: z
      .array(ExpectedPaymentSchema)
      .meta({ description: 'The expected payments created for an unpaid invoice.' }),
    fallback_payment_method: z
      .string()
      .nullable()
      .meta({
        description:
          'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
      }),
    hosted_url: z
      .string()
      .meta({ description: 'The URL of the hosted web UI where the invoice can be viewed.' }),
    id: z.uuid(),
    invoicer_address: z
      .object({
        country: z.string().meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
        line1: z.string(),
        line2: z.string().exactOptional(),
        locality: z
          .string()
          .meta({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
        postal_code: z.string().meta({ description: 'The postal code of the address.' }),
        region: z
          .string()
          .meta({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
      })
      .nullable()
      .meta({ description: "The invoice issuer's business address." }),
    invoicer_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the issuer for the invoice. Defaults to the name of the Organization.',
      }),
    issued_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The time at which the invoice was issued.' }),
    ledger_account_settlement_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'The ledger account settlement object linked to the invoice.',
        deprecated: true,
      }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    notification_email_addresses: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
      }),
    notifications_enabled: z
      .boolean()
      .meta({
        description:
          'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
      }),
    number: z
      .string()
      .meta({ description: 'A unique record number assigned to each invoice that is issued.' }),
    object: z.string(),
    originating_account_id: z
      .string()
      .meta({ description: 'The ID of the internal account the invoice should be paid to.' }),
    paid_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The time at which the invoice was paid.' }),
    payment_effective_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      }),
    payment_method: z
      .enum(['ui', 'manual', 'automatic'])
      .nullable()
      .meta({
        description:
          'When opening an invoice, whether to show the embedded payment UI , automatically debit the recipient, or rely on manual payment from the recipient.',
      }),
    payment_orders: z
      .array(PaymentOrderSchema)
      .meta({
        description:
          'The payment orders created for paying the invoice through the invoice payment UI.',
      }),
    payment_type: z.enum(['eft', 'ach']).nullable().meta({ description: 'One of `ach` or `eft`.' }),
    pdf_url: z
      .string()
      .nullable()
      .meta({ description: 'The URL where the invoice PDF can be downloaded.' }),
    receiving_account_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The receiving account ID. Can be an `internal_account`.' }),
    recipient_email: z
      .string()
      .nullable()
      .meta({
        description:
          "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      }),
    recipient_name: z
      .string()
      .nullable()
      .meta({
        description:
          "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      }),
    remind_after_overdue_days: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
      }),
    status: z
      .enum(['draft', 'paid', 'partially_paid', 'payment_pending', 'unpaid', 'voided'])
      .meta({ description: 'The status of the invoice.' }),
    total_amount: z
      .int()
      .meta({
        description:
          "Total amount due in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
      }),
    transaction_line_item_ids: z
      .array(z.uuid())
      .meta({ description: 'IDs of transaction line items associated with an invoice.' }),
    updated_at: z.iso.datetime({ offset: true }),
    virtual_account_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the virtual account the invoice should be paid to.' }),
    voided_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The time at which the invoice was voided.' }),
  })
  .refine((val) => Object.keys(val).length >= 41)

export type Invoice = z.infer<typeof InvoiceSchema>

export const InvoiceLineItemCreateRequestSchema = z.object({
  description: z
    .string()
    .meta({ description: 'An optional free-form description of the line item.' })
    .exactOptional(),
  direction: z
    .string()
    .meta({
      description:
        "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the line item, typically a product or SKU name.' }),
  quantity: z
    .int()
    .meta({
      description:
        'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
    })
    .exactOptional(),
  unit_amount: z
    .int()
    .meta({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
    }),
  unit_amount_decimal: z
    .string()
    .meta({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
    })
    .exactOptional(),
})

export type InvoiceLineItemCreateRequest = z.infer<typeof InvoiceLineItemCreateRequestSchema>

export const InvoiceCreateRequestSchema = z.object({
  auto_advance: z
    .boolean()
    .nullable()
    .meta({
      description:
        'When true, the invoice will progress to unpaid automatically and cannot be edited after entering that state. If the invoice fails to progress to unpaid, the errors will be returned and the invoice will not be created.',
    })
    .exactOptional(),
  contact_details: z
    .array(ContactDetailSchema)
    .meta({ description: "The invoicer's contact details displayed at the top of the invoice." })
    .exactOptional(),
  counterparty_billing_address: z
    .object({
      country: z.string().meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
      line1: z.string(),
      line2: z.string().exactOptional(),
      locality: z
        .string()
        .meta({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
      postal_code: z.string().meta({ description: 'The postal code of the address.' }),
      region: z
        .string()
        .meta({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
    })
    .nullable()
    .meta({ description: "The counterparty's billing address." })
    .exactOptional(),
  counterparty_id: z
    .string()
    .meta({ description: 'The ID of the counterparty receiving the invoice.' }),
  counterparty_shipping_address: z
    .object({
      country: z.string().meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
      line1: z.string(),
      line2: z.string().exactOptional(),
      locality: z
        .string()
        .meta({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
      postal_code: z.string().meta({ description: 'The postal code of the address.' }),
      region: z
        .string()
        .meta({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
    })
    .nullable()
    .meta({
      description: "The counterparty's shipping address where physical goods should be delivered.",
    })
    .exactOptional(),
  currency: CurrencySchema.meta({
    description: 'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
  }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'A free-form description of the invoice.' })
    .exactOptional(),
  due_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'A future date by when the invoice needs to be paid.' }),
  fallback_payment_method: z
    .string()
    .nullable()
    .meta({
      description:
        'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
    })
    .exactOptional(),
  invoice_line_items: z
    .array(InvoiceLineItemCreateRequestSchema)
    .nullable()
    .meta({
      description:
        'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
    })
    .exactOptional(),
  invoicer_address: z
    .object({
      country: z.string().meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
      line1: z.string(),
      line2: z.string().exactOptional(),
      locality: z
        .string()
        .meta({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
      postal_code: z.string().meta({ description: 'The postal code of the address.' }),
      region: z
        .string()
        .meta({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
    })
    .nullable()
    .meta({ description: "The invoice issuer's business address." })
    .exactOptional(),
  invoicer_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the issuer for the invoice. Defaults to the name of the Organization.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .nullable()
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  notification_email_addresses: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
    })
    .exactOptional(),
  notifications_enabled: z
    .boolean()
    .meta({
      description:
        'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
    })
    .exactOptional(),
  originating_account_id: z
    .string()
    .meta({ description: 'The ID of the internal account the invoice should be paid to.' }),
  payment_effective_date: z.iso
    .date()
    .meta({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    })
    .exactOptional(),
  payment_method: z
    .enum(['ui', 'manual', 'automatic'])
    .meta({
      description:
        "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
    })
    .exactOptional(),
  payment_type: PaymentOrderTypeSchema.exactOptional(),
  receiving_account_id: z
    .uuid()
    .meta({ description: 'The receiving account ID. Can be an `external_account`.' })
    .exactOptional(),
  recipient_email: z
    .string()
    .nullable()
    .meta({
      description:
        "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
    })
    .exactOptional(),
  recipient_name: z
    .string()
    .nullable()
    .meta({
      description:
        "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
    })
    .exactOptional(),
  remind_after_overdue_days: z
    .array(z.int())
    .nullable()
    .meta({
      description:
        'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
    })
    .exactOptional(),
  virtual_account_id: z
    .uuid()
    .nullable()
    .meta({ description: 'The ID of the virtual account the invoice should be paid to.' })
    .exactOptional(),
})

export type InvoiceCreateRequest = z.infer<typeof InvoiceCreateRequestSchema>

export const InvoiceLineItemSchema = z
  .strictObject({
    amount: z
      .int()
      .meta({
        description:
          "The total amount for this line item specified in the invoice currency's smallest unit.",
      }),
    created_at: z.iso.datetime({ offset: true }),
    description: z
      .string()
      .meta({ description: 'An optional free-form description of the line item.' }),
    direction: z
      .string()
      .meta({
        description:
          "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
      }),
    id: z.uuid(),
    invoice_id: z.string().meta({ description: 'The ID of the invoice for this line item.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the line item, typically a product or SKU name.' }),
    object: z.string(),
    quantity: z
      .int()
      .meta({
        description:
          'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
      }),
    unit_amount: z
      .int()
      .meta({
        description:
          "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
      }),
    unit_amount_decimal: z
      .string()
      .meta({
        description:
          "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 14)

export type InvoiceLineItem = z.infer<typeof InvoiceLineItemSchema>

export const InvoiceLineItemUpdateRequestSchema = z.object({
  description: z
    .string()
    .meta({ description: 'An optional free-form description of the line item.' })
    .exactOptional(),
  direction: z
    .string()
    .meta({
      description:
        "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the line item, typically a product or SKU name.' })
    .exactOptional(),
  quantity: z
    .int()
    .meta({
      description:
        'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
    })
    .exactOptional(),
  unit_amount: z
    .int()
    .meta({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
    })
    .exactOptional(),
  unit_amount_decimal: z
    .string()
    .meta({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
    })
    .exactOptional(),
})

export type InvoiceLineItemUpdateRequest = z.infer<typeof InvoiceLineItemUpdateRequestSchema>

export const InvoiceUpdateRequestSchema = z.object({
  contact_details: z
    .array(ContactDetailSchema)
    .meta({ description: "The invoicer's contact details displayed at the top of the invoice." })
    .exactOptional(),
  counterparty_billing_address: z
    .object({
      country: z.string().meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
      line1: z.string(),
      line2: z.string().exactOptional(),
      locality: z
        .string()
        .meta({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
      postal_code: z.string().meta({ description: 'The postal code of the address.' }),
      region: z
        .string()
        .meta({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
    })
    .nullable()
    .meta({ description: "The counterparty's billing address." })
    .exactOptional(),
  counterparty_id: z
    .string()
    .meta({ description: 'The ID of the counterparty receiving the invoice.' })
    .exactOptional(),
  counterparty_shipping_address: z
    .object({
      country: z.string().meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
      line1: z.string(),
      line2: z.string().exactOptional(),
      locality: z
        .string()
        .meta({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
      postal_code: z.string().meta({ description: 'The postal code of the address.' }),
      region: z
        .string()
        .meta({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
    })
    .nullable()
    .meta({
      description: "The counterparty's shipping address where physical goods should be delivered.",
    })
    .exactOptional(),
  currency: CurrencySchema.meta({
    description: 'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
  }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'A free-form description of the invoice.' })
    .exactOptional(),
  due_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'A future date by when the invoice needs to be paid.' })
    .exactOptional(),
  fallback_payment_method: z
    .string()
    .nullable()
    .meta({
      description:
        'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
    })
    .exactOptional(),
  invoice_line_items: z
    .array(InvoiceLineItemCreateRequestSchema)
    .nullable()
    .meta({
      description:
        'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
    })
    .exactOptional(),
  invoicer_address: z
    .object({
      country: z.string().meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
      line1: z.string(),
      line2: z.string().exactOptional(),
      locality: z
        .string()
        .meta({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
      postal_code: z.string().meta({ description: 'The postal code of the address.' }),
      region: z
        .string()
        .meta({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
    })
    .nullable()
    .meta({ description: "The invoice issuer's business address." })
    .exactOptional(),
  invoicer_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the issuer for the invoice. Defaults to the name of the Organization.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .nullable()
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  notification_email_addresses: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
    })
    .exactOptional(),
  notifications_enabled: z
    .boolean()
    .meta({
      description:
        'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
    })
    .exactOptional(),
  originating_account_id: z
    .string()
    .meta({ description: 'The ID of the internal account the invoice should be paid to.' })
    .exactOptional(),
  payment_effective_date: z.iso
    .date()
    .meta({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    })
    .exactOptional(),
  payment_method: z
    .enum(['ui', 'manual', 'automatic'])
    .meta({
      description:
        "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
    })
    .exactOptional(),
  payment_type: PaymentOrderTypeSchema.exactOptional(),
  receiving_account_id: z
    .uuid()
    .meta({ description: 'The receiving account ID. Can be an `external_account`.' })
    .exactOptional(),
  recipient_email: z
    .string()
    .nullable()
    .meta({
      description:
        "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
    })
    .exactOptional(),
  recipient_name: z
    .string()
    .nullable()
    .meta({
      description:
        "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
    })
    .exactOptional(),
  remind_after_overdue_days: z
    .array(z.int())
    .nullable()
    .meta({
      description:
        'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'Invoice status must be updated in a `PATCH` request that does not modify any other invoice attributes.             Valid state transitions are `draft` to `unpaid`, `draft`, `unpaid` or `paid` to `voided`, and `draft` or             `unpaid` to `paid`.',
    })
    .exactOptional(),
  virtual_account_id: z
    .uuid()
    .nullable()
    .meta({ description: 'The ID of the virtual account the invoice should be paid to.' })
    .exactOptional(),
})

export type InvoiceUpdateRequest = z.infer<typeof InvoiceUpdateRequestSchema>

export const LedgerSchema = z
  .looseObject({
    created_at: z.iso.datetime({ offset: true }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional free-form description for internal use.' }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    name: z.string().meta({ description: 'The name of the ledger.' }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 9)
  .refine((val) => Object.keys(val).length <= 11)

export type Ledger = z.infer<typeof LedgerSchema>

export const LedgerAccountBalanceMonitorSchema = z
  .strictObject({
    alert_condition: AlertConditionSchema.meta({
      description:
        'Describes the condition that must be satisfied for the monitor to be triggered.',
    }),
    created_at: z.iso.datetime({ offset: true }),
    current_ledger_account_balance_state: CurrentLedgerAccountBalanceStateSchema.meta({
      description:
        "The ledger account's balances and the monitor state as of the current ledger account lock version.",
    }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional, free-form description for internal use.' }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    ledger_account_id: z
      .string()
      .meta({ description: 'The ledger account associated with this balance monitor.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 11)

export type LedgerAccountBalanceMonitor = z.infer<typeof LedgerAccountBalanceMonitorSchema>

export const LedgerAccountBalanceMonitorCreateRequestSchema = z.object({
  alert_condition: AlertConditionCreateRequestSchema.meta({
    description: 'Describes the condition that must be satisfied for the monitor to be triggered.',
  }),
  description: z
    .string()
    .meta({ description: 'An optional, free-form description for internal use.' })
    .exactOptional(),
  ledger_account_id: z
    .string()
    .meta({ description: 'The ledger account associated with this balance monitor.' }),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
})

export type LedgerAccountBalanceMonitorCreateRequest = z.infer<
  typeof LedgerAccountBalanceMonitorCreateRequestSchema
>

export const LedgerAccountBalanceMonitorUpdateRequestSchema = z.object({
  description: z
    .string()
    .meta({ description: 'An optional, free-form description for internal use.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
})

export type LedgerAccountBalanceMonitorUpdateRequest = z.infer<
  typeof LedgerAccountBalanceMonitorUpdateRequestSchema
>

export const LedgerAccountCategorySchema = z
  .strictObject({
    balances: LedgerBalancesSchema.meta({
      description:
        'The pending, posted, and available balances for this ledger account category. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
    }),
    created_at: z.iso.datetime({ offset: true }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the ledger account category.' }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'An optional user-defined 180 character unique identifier.' }),
    id: z.uuid(),
    ledger_id: z
      .uuid()
      .meta({ description: 'The id of the ledger that this account category belongs to.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    name: z.string().meta({ description: 'The name of the ledger account category.' }),
    normal_balance: z
      .enum(['credit', 'debit'])
      .meta({ description: 'The normal balance of the ledger account category.' }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 13)

export type LedgerAccountCategory = z.infer<typeof LedgerAccountCategorySchema>

export const LedgerAccountCategoryCreateRequestSchema = z.object({
  currency: z.string().meta({ description: 'The currency of the ledger account category.' }),
  currency_exponent: z
    .int()
    .nullable()
    .meta({ description: 'The currency exponent of the ledger account category.' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description of the ledger account category.' })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  ledger_account_category_ids: z
    .array(z.uuid())
    .meta({
      description:
        'The array of ledger account category ids that this ledger account category should be a child of.',
    })
    .exactOptional(),
  ledger_id: z
    .uuid()
    .meta({ description: 'The id of the ledger that this account category belongs to.' }),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the ledger account category.' }),
  normal_balance: z
    .enum(['credit', 'debit'])
    .meta({ description: 'The normal balance of the ledger account category.' }),
})

export type LedgerAccountCategoryCreateRequest = z.infer<
  typeof LedgerAccountCategoryCreateRequestSchema
>

export const LedgerAccountCategoryUpdateRequestSchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description of the ledger account category.' })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the ledger account category.' })
    .exactOptional(),
})

export type LedgerAccountCategoryUpdateRequest = z.infer<
  typeof LedgerAccountCategoryUpdateRequestSchema
>

export const LedgerAccountSettlementSchema = z
  .strictObject({
    amount: z
      .int()
      .nullable()
      .meta({ description: 'The amount of the ledger account settlement.' }),
    contra_ledger_account_id: z
      .uuid()
      .meta({
        description:
          'The id of the contra ledger account that sends to or receives funds from the settled ledger account.',
      }),
    created_at: z.iso.datetime({ offset: true }),
    currency: z.string().meta({ description: 'The currency of the ledger account settlement.' }),
    currency_exponent: z
      .int()
      .nullable()
      .meta({ description: 'The currency exponent of the ledger account settlement.' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the ledger account settlement.' }),
    effective_at_upper_bound: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account settlement. The default value is the created_at timestamp of the ledger account settlement.',
      }),
    id: z.uuid(),
    ledger_id: z
      .uuid()
      .meta({
        description: 'The id of the ledger that this ledger account settlement belongs to.',
      }),
    ledger_transaction_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'The id of the ledger transaction that this settlement is associated with.',
      }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    settled_ledger_account_id: z
      .uuid()
      .meta({
        description:
          'The id of the settled ledger account whose ledger entries are queried against, and its balance is reduced as a result.',
      }),
    settlement_entry_direction: z
      .string()
      .nullable()
      .meta({
        description: 'The direction of the ledger entry with the settlement_ledger_account.',
      }),
    status: z
      .enum(['archived', 'archiving', 'drafting', 'pending', 'posted', 'processing'])
      .meta({
        description:
          'The status of the ledger account settlement. One of `processing`, `pending`, `posted`, `archiving` or `archived`.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 17)

export type LedgerAccountSettlement = z.infer<typeof LedgerAccountSettlementSchema>

export const LedgerAccountSettlementCreateRequestSchema = z.object({
  allow_either_direction: z
    .boolean()
    .nullable()
    .meta({
      description:
        "If true, the settlement amount and settlement_entry_direction will bring the settlement ledger account's balance closer to zero, even if the balance is negative.",
    })
    .exactOptional(),
  contra_ledger_account_id: z
    .uuid()
    .meta({
      description:
        'The id of the contra ledger account that sends to or receives funds from the settled ledger account.',
    }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description of the ledger account settlement.' })
    .exactOptional(),
  effective_at_upper_bound: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account settlement. The default value is the created_at timestamp of the ledger account settlement.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  settled_ledger_account_id: z
    .uuid()
    .meta({
      description:
        'The id of the settled ledger account whose ledger entries are queried against, and its balance is reduced as a result.',
    }),
  skip_settlement_ledger_transaction: z
    .boolean()
    .nullable()
    .meta({
      description:
        'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
    })
    .exactOptional(),
  status: z
    .enum(['pending', 'posted', 'drafting'])
    .nullable()
    .meta({
      description:
        'The status of the ledger account settlement. It is set to `pending` by default. To post a ledger account settlement at creation, use `posted`.',
    })
    .exactOptional(),
})

export type LedgerAccountSettlementCreateRequest = z.infer<
  typeof LedgerAccountSettlementCreateRequestSchema
>

export const LedgerAccountSettlementEntriesDeleteRequestSchema = z.object({
  ledger_entry_ids: z
    .array(z.uuid())
    .nullable()
    .meta({
      description:
        'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
    }),
})

export type LedgerAccountSettlementEntriesDeleteRequest = z.infer<
  typeof LedgerAccountSettlementEntriesDeleteRequestSchema
>

export const LedgerAccountSettlementEntriesPatchRequestSchema = z.object({
  ledger_entry_ids: z
    .array(z.uuid())
    .nullable()
    .meta({
      description:
        'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
    }),
})

export type LedgerAccountSettlementEntriesPatchRequest = z.infer<
  typeof LedgerAccountSettlementEntriesPatchRequestSchema
>

export const LedgerAccountSettlementUpdateRequestSchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description of the ledger account settlement.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  skip_settlement_ledger_transaction: z
    .boolean()
    .nullable()
    .meta({
      description:
        'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
    })
    .exactOptional(),
  status: z
    .enum(['posted', 'archived'])
    .meta({
      description:
        'To post a pending ledger account settlement, use `posted`. To archive a pending ledger transaction, use `archived`.',
    })
    .exactOptional(),
})

export type LedgerAccountSettlementUpdateRequest = z.infer<
  typeof LedgerAccountSettlementUpdateRequestSchema
>

export const LedgerAccountStatementSchema = z
  .strictObject({
    created_at: z.iso.datetime({ offset: true }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the ledger account statement.' }),
    effective_at_lower_bound: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The inclusive lower bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
      }),
    effective_at_upper_bound: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
      }),
    ending_balance: LedgerBalancesSchema.meta({
      description:
        'The pending, posted, and available balances for this ledger account at the `effective_at_upper_bound`. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
    }),
    id: z.uuid(),
    ledger_account_id: z
      .uuid()
      .meta({
        description:
          'The id of the ledger account whose ledger entries are queried against, and its balances are computed as a result.',
      }),
    ledger_account_lock_version: z
      .int()
      .meta({
        description: 'Lock version of the ledger account at the time of statement generation.',
      }),
    ledger_account_normal_balance: z
      .enum(['credit', 'debit'])
      .meta({ description: 'The normal balance of the ledger account.' }),
    ledger_id: z
      .uuid()
      .meta({ description: 'The id of the ledger that this ledger account statement belongs to.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    starting_balance: LedgerBalancesSchema.meta({
      description:
        'The pending, posted, and available balances for this ledger account at the `effective_at_lower_bound`. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
    }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 15)

export type LedgerAccountStatement = z.infer<typeof LedgerAccountStatementSchema>

export const LedgerAccountStatementCreateRequestSchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description of the ledger account statement.' })
    .exactOptional(),
  effective_at_lower_bound: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The inclusive lower bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
    }),
  effective_at_upper_bound: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
    }),
  ledger_account_id: z
    .uuid()
    .meta({
      description:
        'The id of the ledger account whose ledger entries are queried against, and its balances are computed as a result.',
    }),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
})

export type LedgerAccountStatementCreateRequest = z.infer<
  typeof LedgerAccountStatementCreateRequestSchema
>

export const LedgerCreateRequestSchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({ description: 'An optional free-form description for internal use.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the ledger.' }),
})

export type LedgerCreateRequest = z.infer<typeof LedgerCreateRequestSchema>

export const LedgerEntryOfTransactionVersionSchema = z
  .strictObject({
    amount: z
      .int()
      .meta({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      }),
    amount_string: z
      .string()
      .meta({
        description:
          'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    created_at: z.iso.datetime({ offset: true }),
    direction: z
      .enum(['credit', 'debit'])
      .meta({
        description:
          "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      }),
    effective_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      }),
    id: z.uuid(),
    ledger_account_currency: z
      .string()
      .meta({ description: 'The currency of the ledger account.' }),
    ledger_account_currency_exponent: z
      .int()
      .meta({ description: 'The currency exponent of the ledger account.' }),
    ledger_account_id: z
      .uuid()
      .meta({ description: 'The ledger account that this ledger entry is associated with.' }),
    ledger_account_lock_version: z
      .int()
      .nullable()
      .meta({
        description:
          'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
      }),
    ledger_transaction_id: z
      .string()
      .meta({ description: 'The ledger transaction that this ledger entry is associated with.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    resulting_ledger_account_balances: LedgerBalancesSchema.nullable().meta({
      description:
        "The pending, posted, and available balances for this ledger entry's ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts. Please see https://docs.moderntreasury.com/docs/transaction-status-and-balances for more details.",
    }),
    status: z
      .enum(['archived', 'pending', 'posted'])
      .meta({
        description:
          'Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`.',
      }),
  })
  .refine((val) => Object.keys(val).length >= 16)

export type LedgerEntryOfTransactionVersion = z.infer<typeof LedgerEntryOfTransactionVersionSchema>

export const LedgerEntryPartialPostCreateRequestSchema = z
  .object({
    amount: z
      .int()
      .meta({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      })
      .exactOptional(),
    amount_string: z
      .string()
      .meta({
        description:
          'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      })
      .exactOptional(),
    available_balance_amount: z
      .record(z.string(), z.int())
      .nullable()
      .meta({
        description:
          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
      })
      .exactOptional(),
    direction: z
      .enum(['credit', 'debit'])
      .meta({
        description:
          "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      }),
    ledger_account_id: z
      .uuid()
      .meta({ description: 'The ledger account that this ledger entry is associated with.' }),
    lock_version: z
      .int()
      .nullable()
      .meta({
        description:
          'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      })
      .exactOptional(),
    pending_balance_amount: z
      .record(z.string(), z.int())
      .nullable()
      .meta({
        description:
          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
      })
      .exactOptional(),
    posted_balance_amount: z
      .record(z.string(), z.int())
      .nullable()
      .meta({
        description:
          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
      })
      .exactOptional(),
    show_resulting_ledger_account_balances: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If true, response will include the balance of the associated ledger account for the entry.',
      })
      .exactOptional(),
  })
  .meta({ description: 'At least one of "amount" or "amount_string" is required.' })

export type LedgerEntryPartialPostCreateRequest = z.infer<
  typeof LedgerEntryPartialPostCreateRequestSchema
>

export const LedgerEntryUpdateRequestSchema = z.object({
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
})

export type LedgerEntryUpdateRequest = z.infer<typeof LedgerEntryUpdateRequestSchema>

export const LedgerTransactionPartialPostCreateRequestSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        'An optional free-form description for the posted ledger transaction. Maximum of 1000 characters allowed.',
    })
    .exactOptional(),
  effective_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The timestamp (IS08601 format) at which the posted ledger transaction happened for reporting purposes.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  posted_ledger_entries: z
    .array(LedgerEntryPartialPostCreateRequestSchema)
    .meta({
      description:
        'An array of ledger entry objects to be set on the posted ledger transaction. There must be one entry for each of the existing entries with a lesser amount than the existing entry.',
    }),
})

export type LedgerTransactionPartialPostCreateRequest = z.infer<
  typeof LedgerTransactionPartialPostCreateRequestSchema
>

export const LedgerTransactionReversalCreateRequestSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        'An optional free-form description for the reversal ledger transaction. Maximum of 1000 characters allowed.',
    })
    .exactOptional(),
  effective_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The timestamp (ISO8601 format) at which the reversal ledger transaction happened for reporting purposes. It defaults to the `effective_at` of the original ledger transaction if not provided.',
    })
    .exactOptional(),
  external_id: z
    .string()
    .meta({ description: 'Must be unique within the ledger.' })
    .exactOptional(),
  ledgerable_id: z
    .uuid()
    .meta({
      description:
        "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
    })
    .exactOptional(),
  ledgerable_type: z
    .enum(['expected_payment', 'incoming_payment_detail', 'payment_order', 'return', 'reversal'])
    .meta({
      description:
        "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data to be added to the reversal ledger transaction as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  status: z
    .enum(['archived', 'pending', 'posted'])
    .meta({
      description:
        'Status of the reversal ledger transaction. It defaults to `posted` if not provided.',
    })
    .exactOptional(),
})

export type LedgerTransactionReversalCreateRequest = z.infer<
  typeof LedgerTransactionReversalCreateRequestSchema
>

export const LedgerTransactionVersionSchema = z
  .strictObject({
    archived_reason: z
      .string()
      .nullable()
      .meta({
        description:
          "System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null.",
      }),
    created_at: z.iso.datetime({ offset: true }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional description for internal use.' }),
    effective_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      }),
    effective_date: z.iso
      .date()
      .meta({
        description:
          'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
      }),
    external_id: z
      .string()
      .nullable()
      .meta({
        description:
          'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
      }),
    id: z.uuid(),
    ledger_entries: z
      .array(LedgerEntryOfTransactionVersionSchema)
      .meta({ description: 'An array of ledger entry objects.' }),
    ledger_id: z
      .uuid()
      .meta({ description: 'The ID of the ledger this ledger transaction belongs to.' }),
    ledger_transaction_id: z.uuid().meta({ description: 'The ID of the ledger transaction' }),
    ledgerable_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
      }),
    ledgerable_type: z
      .enum(['expected_payment', 'incoming_payment_detail', 'payment_order', 'return', 'reversal'])
      .nullable()
      .meta({
        description:
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
      }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    partially_posts_ledger_transaction_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the ledger transaction that this ledger transaction partially posts.',
      }),
    posted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The time on which the ledger transaction posted. This is null if the ledger transaction is pending.',
      }),
    reversed_by_ledger_transaction_id: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the ledger transaction that reversed this ledger transaction.',
      }),
    reverses_ledger_transaction_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the original ledger transaction. that this ledger transaction reverses.',
      }),
    status: z
      .enum(['archived', 'pending', 'posted'])
      .meta({ description: 'One of `pending`, `posted`, or `archived`.' }),
    version: z.int().meta({ description: 'Version number of the ledger transaction.' }),
  })
  .refine((val) => Object.keys(val).length >= 21)

export type LedgerTransactionVersion = z.infer<typeof LedgerTransactionVersionSchema>

export const LedgerUpdateRequestSchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({ description: 'An optional free-form description for internal use.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the ledger.' }).exactOptional(),
})

export type LedgerUpdateRequest = z.infer<typeof LedgerUpdateRequestSchema>

export const LegacyDocumentCreateRequestSchema = z.object({
  document_type: z
    .string()
    .meta({ description: 'A category given to the document, can be `null`.' })
    .exactOptional(),
  file: z.file(),
})

export type LegacyDocumentCreateRequest = z.infer<typeof LegacyDocumentCreateRequestSchema>

export const LegalEntitySchema = z
  .strictObject({
    addresses: z
      .array(LegalEntityAddressSchema)
      .meta({ description: 'A list of addresses for the entity.' }),
    bank_settings: LegalEntityBankSettingSchema.nullable(),
    business_description: z
      .string()
      .nullable()
      .meta({ description: 'A description of the business.' }),
    business_designation: z
      .enum(['exempt_financial_institution', 'non_operating_business'])
      .nullable()
      .meta({ description: 'Legal designation associated with the business.' }),
    business_name: z
      .string()
      .nullable()
      .meta({ description: "The business's legal business name." }),
    citizenship_country: z
      .string()
      .nullable()
      .meta({ description: 'The country of citizenship for an individual.' }),
    compliance_details: z.object({}).nullable().meta({ deprecated: true }),
    country_of_incorporation: z
      .string()
      .nullable()
      .meta({
        description:
          'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
        examples: ['US'],
      }),
    created_at: z.iso.datetime({ offset: true }),
    date_formed: z.iso
      .date()
      .nullable()
      .meta({ description: "A business's formation date (YYYY-MM-DD)." }),
    date_of_birth: z.iso
      .date()
      .nullable()
      .meta({ description: "An individual's date of birth (YYYY-MM-DD)." }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    documents: z.array(DocumentSchema),
    doing_business_as_names: z.array(
      z
        .string()
        .meta({
          description:
            'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        }),
    ),
    email: z.string().nullable().meta({ description: "The entity's primary email." }),
    expected_activity_volume: z
      .int()
      .nullable()
      .meta({ description: 'Monthly expected transaction volume in USD.' }),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'An optional user-defined 180 character unique identifier.' }),
    first_name: z.string().nullable().meta({ description: "An individual's first name." }),
    id: z.uuid(),
    identifications: z
      .array(IdentificationSchema)
      .meta({ description: 'A list of identifications for the legal entity.' }),
    industry_classifications: z
      .array(LegalEntityIndustryClassificationSchema)
      .meta({ description: 'A list of industry classifications for the legal entity.' }),
    intended_use: z
      .string()
      .nullable()
      .meta({ description: 'A description of the intended use of the legal entity.' }),
    last_name: z.string().nullable().meta({ description: "An individual's last name." }),
    legal_entity_associations: z
      .array(LegalEntityAssociationSchema)
      .nullable()
      .meta({ description: 'The legal entity associations and its child legal entities.' })
      .exactOptional(),
    legal_entity_type: z
      .enum(['business', 'individual'])
      .meta({ description: 'The type of legal entity.' }),
    legal_structure: z
      .enum(['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'])
      .nullable()
      .meta({ description: "The business's legal structure." }),
    listed_exchange: z
      .string()
      .nullable()
      .meta({ description: 'ISO 10383 market identifier code.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    middle_name: z.string().nullable().meta({ description: "An individual's middle name." }),
    object: z.string(),
    operating_jurisdictions: z
      .array(z.string())
      .meta({
        description:
          'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
        examples: [['US', 'CA']],
      }),
    phone_numbers: z.array(
      z
        .object({
          phone_number: z
            .string()
            .meta({
              description:
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            })
            .exactOptional(),
        })
        .meta({ description: 'A list of phone numbers in E.164 format.' }),
    ),
    politically_exposed_person: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the individual is a politically exposed person.' }),
    preferred_name: z.string().nullable().meta({ description: "An individual's preferred name." }),
    prefix: z.string().nullable().meta({ description: "An individual's prefix." }),
    primary_social_media_sites: z
      .array(z.string())
      .meta({ description: "A list of the entity's primary social media URLs." }),
    regulators: z
      .array(LegalEntityRegulatorSchema)
      .nullable()
      .meta({ description: 'Array of regulatory bodies overseeing this institution.' }),
    risk_rating: z
      .enum(['low', 'medium', 'high'])
      .nullable()
      .meta({ description: 'The risk rating of the legal entity. One of low, medium, high.' }),
    service_provider_legal_entity_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The UUID of the parent legal entity in the service provider tree.' }),
    status: z
      .enum(['active', 'denied', 'draft', 'pending', 'suspended'])
      .nullable()
      .meta({
        description:
          'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
      }),
    suffix: z.string().nullable().meta({ description: "An individual's suffix." }),
    terms_of_use: z
      .object({
        accepted_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
          })
          .exactOptional(),
        ip_address: z
          .string()
          .meta({
            description:
              'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Acceptance of terms of use by the legal entity.' }),
    third_party_verification: ThirdPartyVerificationSchema.nullable().meta({
      description: 'Deprecated. Use `third_party_verifications` instead.',
      deprecated: true,
    }),
    third_party_verifications: z
      .array(ThirdPartyVerificationSchema)
      .meta({ description: 'A list of third-party verifications run by external vendors.' }),
    ticker_symbol: z
      .string()
      .nullable()
      .meta({ description: 'Stock ticker symbol for publicly traded companies.' }),
    updated_at: z.iso.datetime({ offset: true }),
    wealth_and_employment_details: LegalEntityWealthEmploymentDetailSchema.nullable(),
    website: z.string().nullable().meta({ description: "The entity's primary website URL." }),
  })
  .refine((val) => Object.keys(val).length >= 48)

export type LegalEntity = z.infer<typeof LegalEntitySchema>

export const LegalEntityAssociationCreateRequestSchema = z.object({
  child_legal_entity: ChildLegalEntityCreateSchema.meta({
    description: 'The child legal entity.',
  }).exactOptional(),
  child_legal_entity_id: z
    .string()
    .meta({ description: 'The ID of the child legal entity.' })
    .exactOptional(),
  ownership_percentage: z
    .int()
    .nullable()
    .meta({
      description: "The child entity's ownership percentage iff they are a beneficial owner.",
    })
    .exactOptional(),
  parent_legal_entity_id: z
    .string()
    .meta({
      description: 'The ID of the parent legal entity. This must be a business legal entity.',
    }),
  relationship_types: z.array(
    z
      .enum(['authorized_signer', 'beneficial_owner', 'control_person'])
      .meta({
        description:
          'A list of relationship types for how the child entity relates to parent entity.',
      }),
  ),
  title: z
    .string()
    .nullable()
    .meta({ description: 'The job title of the child entity at the parent entity.' })
    .exactOptional(),
})

export type LegalEntityAssociationCreateRequest = z.infer<
  typeof LegalEntityAssociationCreateRequestSchema
>

export const LegalEntityUpdateRequestSchema = z.object({
  addresses: z
    .array(LegalEntityAddressCreateRequestSchema)
    .meta({ description: 'A list of addresses for the entity.' })
    .exactOptional(),
  bank_settings: LegalEntityBankSettingSchema.nullable().exactOptional(),
  business_description: z
    .string()
    .nullable()
    .meta({ description: 'A description of the business.' })
    .exactOptional(),
  business_designation: z
    .enum(['exempt_financial_institution', 'non_operating_business'])
    .nullable()
    .meta({ description: 'Legal designation associated with the business.' })
    .exactOptional(),
  business_name: z
    .string()
    .nullable()
    .meta({ description: "The business's legal business name." })
    .exactOptional(),
  citizenship_country: z
    .string()
    .nullable()
    .meta({ description: 'The country of citizenship for an individual.' })
    .exactOptional(),
  country_of_incorporation: z
    .string()
    .nullable()
    .meta({
      description:
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      examples: ['US'],
    })
    .exactOptional(),
  date_formed: z.iso
    .date()
    .nullable()
    .meta({ description: "A business's formation date (YYYY-MM-DD)." })
    .exactOptional(),
  date_of_birth: z.iso
    .date()
    .nullable()
    .meta({ description: "An individual's date of birth (YYYY-MM-DD)." })
    .exactOptional(),
  doing_business_as_names: z
    .array(
      z
        .string()
        .meta({
          description:
            'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        }),
    )
    .exactOptional(),
  email: z.string().nullable().meta({ description: "The entity's primary email." }).exactOptional(),
  expected_activity_volume: z
    .int()
    .nullable()
    .meta({ description: 'Monthly expected transaction volume in USD.' })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  first_name: z
    .string()
    .nullable()
    .meta({ description: "An individual's first name." })
    .exactOptional(),
  identifications: z
    .array(IdentificationCreateRequestSchema)
    .meta({ description: 'A list of identifications for the legal entity.' })
    .exactOptional(),
  industry_classifications: z
    .array(LegalEntityIndustryClassificationSchema)
    .meta({ description: 'A list of industry classifications for the legal entity.' })
    .exactOptional(),
  intended_use: z
    .string()
    .nullable()
    .meta({ description: 'A description of the intended use of the legal entity.' })
    .exactOptional(),
  last_name: z
    .string()
    .nullable()
    .meta({ description: "An individual's last name." })
    .exactOptional(),
  legal_structure: z
    .enum(['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'])
    .nullable()
    .meta({ description: "The business's legal structure." })
    .exactOptional(),
  listed_exchange: z
    .string()
    .nullable()
    .meta({ description: 'ISO 10383 market identifier code.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  middle_name: z
    .string()
    .nullable()
    .meta({ description: "An individual's middle name." })
    .exactOptional(),
  operating_jurisdictions: z
    .array(z.string())
    .meta({
      description:
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      examples: [['US', 'CA']],
    })
    .exactOptional(),
  phone_numbers: z
    .array(
      z
        .object({
          phone_number: z
            .string()
            .meta({
              description:
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            })
            .exactOptional(),
        })
        .meta({ description: 'A list of phone numbers in E.164 format.' }),
    )
    .exactOptional(),
  politically_exposed_person: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether the individual is a politically exposed person.' })
    .exactOptional(),
  preferred_name: z
    .string()
    .nullable()
    .meta({ description: "An individual's preferred name." })
    .exactOptional(),
  prefix: z.string().nullable().meta({ description: "An individual's prefix." }).exactOptional(),
  primary_social_media_sites: z
    .array(z.string())
    .meta({ description: "A list of the entity's primary social media URLs." })
    .exactOptional(),
  regulators: z
    .array(LegalEntityRegulatorSchema)
    .nullable()
    .meta({ description: 'Array of regulatory bodies overseeing this institution.' })
    .exactOptional(),
  risk_rating: z
    .enum(['low', 'medium', 'high'])
    .nullable()
    .meta({ description: 'The risk rating of the legal entity. One of low, medium, high.' })
    .exactOptional(),
  service_provider_legal_entity_id: z
    .uuid()
    .nullable()
    .meta({ description: 'The UUID of the parent legal entity in the service provider tree.' })
    .exactOptional(),
  status: z
    .literal('pending')
    .meta({
      description:
        'Set to pending to submit a draft legal entity for processing. Only valid while the legal entity is draft, and must be the only attribute in the request. Draft child legal entities are submitted with it.',
    })
    .exactOptional(),
  suffix: z.string().nullable().meta({ description: "An individual's suffix." }).exactOptional(),
  terms_of_use: z
    .object({
      accepted_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
        })
        .exactOptional(),
      ip_address: z
        .string()
        .meta({
          description:
            'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
        })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'Acceptance of terms of use by the legal entity.' })
    .exactOptional(),
  third_party_verification: ThirdPartyVerificationSchema.nullable()
    .meta({ description: 'Deprecated. Use `third_party_verifications` instead.', deprecated: true })
    .exactOptional(),
  third_party_verifications: z
    .array(ThirdPartyVerificationSchema)
    .meta({ description: 'A list of third-party verifications run by external vendors.' })
    .exactOptional(),
  ticker_symbol: z
    .string()
    .nullable()
    .meta({ description: 'Stock ticker symbol for publicly traded companies.' })
    .exactOptional(),
  wealth_and_employment_details: LegalEntityWealthEmploymentDetailSchema.nullable().exactOptional(),
  website: z
    .string()
    .nullable()
    .meta({ description: "The entity's primary website URL." })
    .exactOptional(),
})

export type LegalEntityUpdateRequest = z.infer<typeof LegalEntityUpdateRequestSchema>

export const LegalEntityUpdateStatusRequestSchema = z.object({
  status: z
    .enum(['active', 'suspended', 'denied'])
    .meta({
      description:
        'The target status for the legal entity. One of `active`, `suspended`, or `denied`. Valid transitions depend on the current status.',
    }),
})

export type LegalEntityUpdateStatusRequest = z.infer<typeof LegalEntityUpdateStatusRequestSchema>

export const LineItemSchema = z
  .strictObject({
    accounting: AccountingSchema,
    accounting_category_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
    accounting_ledger_class_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
    amount: z
      .int()
      .meta({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    created_at: z.iso.datetime({ offset: true }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'A free-form description of the line item.' }),
    id: z.uuid(),
    itemizable_id: z
      .uuid()
      .meta({ description: 'The ID of the payment order or expected payment.' }),
    itemizable_type: z
      .enum(['ExpectedPayment', 'PaymentOrder'])
      .meta({ description: 'One of `payment_orders` or `expected_payments`.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 13)

export type LineItem = z.infer<typeof LineItemSchema>

export const LineItemUpdateRequestSchema = z.object({
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
})

export type LineItemUpdateRequest = z.infer<typeof LineItemUpdateRequestSchema>

export const PaymentActionSchema = z
  .strictObject({
    actionable_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the associated actionable object.' }),
    actionable_type: z
      .string()
      .nullable()
      .meta({
        description:
          'The type of the associated actionable object. One of `payment_order`, `expected_payment`.',
      }),
    created_at: z.iso.datetime({ offset: true }),
    details: z
      .object({})
      .meta({ description: 'The specifc details of the payment action based on type.' }),
    id: z.uuid(),
    internal_account_id: z
      .uuid()
      .meta({ description: 'The ID of the internal account associated with the payment action.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    status: z
      .string()
      .meta({
        description:
          'The current status of the payment action. One of `pending`, `processing`, `sent`, `acknowledged`, `cancelled`, or `failed`.',
      }),
    type: z
      .string()
      .meta({ description: 'The type of the payment action. Determines the action to be taken.' }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 11)

export type PaymentAction = z.infer<typeof PaymentActionSchema>

export const PaymentActionCreateRequestSchema = z.object({
  actionable_id: z
    .uuid()
    .meta({ description: 'Optional. The ID of the associated actionable object.' })
    .exactOptional(),
  actionable_type: z
    .string()
    .meta({
      description:
        'Optional. The type of the associated actionable object. One of `payment_order`, `expected_payment`. Required if `actionable_id` is passed.',
    })
    .exactOptional(),
  details: z
    .object({})
    .meta({ description: 'Optional. The specifc details of the payment action based on type.' })
    .exactOptional(),
  internal_account_id: z
    .uuid()
    .meta({
      description:
        "Optional. The ID of one of your organization's internal accounts. Required if `actionable_id` is not passed.",
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description: 'Required. The type of the payment action. Determines the action to be taken.',
    }),
})

export type PaymentActionCreateRequest = z.infer<typeof PaymentActionCreateRequestSchema>

export const PaymentActionUpdateRequestSchema = z.object({
  status: z
    .enum(['pending', 'processable', 'processing', 'sent', 'acknowledged', 'failed', 'cancelled'])
    .meta({
      description:
        'Optional. Set the status of the payment action to `cancelled` to cancel the payment action. This will only work if the payment action is in a `pending` state.',
    }),
})

export type PaymentActionUpdateRequest = z.infer<typeof PaymentActionUpdateRequestSchema>

export const PaymentFlowSchema = z
  .strictObject({
    amount: z
      .int()
      .meta({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      })
      .exactOptional(),
    client_token: z
      .string()
      .meta({
        description:
          'The client token of the payment flow. This token can be used to embed a payment workflow in your client-side application.',
      })
      .exactOptional(),
    counterparty_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of a counterparty associated with the payment. As part of the payment workflow an external account will be associated with this counterparty.',
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    currency: z.string().meta({ description: 'The currency of the payment.' }).exactOptional(),
    direction: z
      .enum(['credit', 'debit'])
      .meta({
        description:
          "Describes the direction money is flowing in the transaction. Can only be `debit`. A `debit` pulls money from someone else's account to your own.",
      })
      .exactOptional(),
    due_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The due date for the flow. Can only be passed in when `effective_date_selection_enabled` is `true`.',
      })
      .exactOptional(),
    effective_date_selection_enabled: z
      .boolean()
      .meta({
        description:
          'When `true`, your end-user can schedule the payment `effective_date` while completing the pre-built UI.',
      })
      .exactOptional(),
    existing_external_accounts_filter: z
      .literal('verified')
      .nullable()
      .meta({
        description:
          'When `verified` and `external_account_collection` is `enabled`, filters the list of external accounts your end-user can select to those with a `verification_status` of `verified`.',
      })
      .exactOptional(),
    external_account_collection: z
      .enum(['disabled', 'enabled'])
      .meta({
        description:
          'When `enabled`, your end-user can select from an existing external account when completing the flow. When `disabled`, your end-user must add new payment details when completing the flow.',
      })
      .exactOptional(),
    id: z.uuid().exactOptional(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      })
      .exactOptional(),
    object: z.string().exactOptional(),
    originating_account_id: z
      .uuid()
      .nullable()
      .meta({ description: "The ID of one of your organization's internal accounts." })
      .exactOptional(),
    payment_order_id: z
      .uuid()
      .nullable()
      .meta({ description: 'If present, the ID of the payment order created using this flow.' })
      .exactOptional(),
    receiving_account_id: z
      .uuid()
      .nullable()
      .meta({ description: 'If present, the ID of the external account created using this flow.' })
      .exactOptional(),
    selected_effective_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'This field is set after your end-user selects a payment date while completing the pre-built UI. This field is always `null` unless `effective_date_selection_enabled` is `true`.',
      })
      .exactOptional(),
    status: z
      .enum(['cancelled', 'completed', 'expired', 'pending'])
      .meta({
        description:
          'The current status of the payment flow. One of `pending`, `completed`, `expired`, or `cancelled`.',
      })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 17)
  .refine((val) => Object.keys(val).length <= 19)

export type PaymentFlow = z.infer<typeof PaymentFlowSchema>

export const PaymentFlowUpdateRequestSchema = z.object({
  status: z
    .literal('cancelled')
    .meta({
      description:
        'Required. The updated status of the payment flow. Can only be used to mark a flow as `cancelled`.',
    }),
})

export type PaymentFlowUpdateRequest = z.infer<typeof PaymentFlowUpdateRequestSchema>

export const PaymentOrderDocumentCreateRequestSchema = z.object({
  document_type: z
    .string()
    .meta({ description: 'A category given to the document, can be `null`.' })
    .exactOptional(),
  documentable_id: z
    .string()
    .meta({ description: 'The unique identifier for the associated object.' })
    .exactOptional(),
  documentable_type: z
    .enum([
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
    ])
    .exactOptional(),
  file: z.file(),
})

export type PaymentOrderDocumentCreateRequest = z.infer<
  typeof PaymentOrderDocumentCreateRequestSchema
>

export const PaymentOrderCreateRequestSchema = z.object({
  accounting: AccountingSchema.exactOptional(),
  accounting_category_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      deprecated: true,
    })
    .exactOptional(),
  accounting_ledger_class_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
      deprecated: true,
    })
    .exactOptional(),
  amount: z
    .int()
    .meta({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
    }),
  charge_bearer: z
    .enum(['shared', 'sender', 'receiver'])
    .nullable()
    .meta({
      description:
        'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
    })
    .exactOptional(),
  currency: CurrencySchema.meta({
    description: 'Defaults to the currency of the originating account.',
  }).exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'An optional description for internal use.' })
    .exactOptional(),
  direction: z
    .enum(['credit', 'debit'])
    .meta({
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
  documents: z
    .array(PaymentOrderDocumentCreateRequestSchema)
    .meta({
      description:
        "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
    })
    .exactOptional(),
  effective_date: z.iso
    .date()
    .meta({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    })
    .exactOptional(),
  end_to_end_id: z
    .string()
    .nullable()
    .meta({
      description:
        'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
    })
    .exactOptional(),
  expires_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'RFP payments require an expires_at. This value must be past the effective_date.',
    })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'An optional user-defined 180 character unique identifier.' })
    .exactOptional(),
  fallback_type: z
    .literal('ach')
    .meta({
      description:
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
    })
    .exactOptional(),
  foreign_exchange_contract: z
    .string()
    .nullable()
    .meta({
      description:
        'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
    })
    .exactOptional(),
  foreign_exchange_indicator: z
    .enum(['fixed_to_variable', 'variable_to_fixed'])
    .nullable()
    .meta({
      description:
        'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
    })
    .exactOptional(),
  ledger_transaction: LedgerTransactionCreateRequestSchema.meta({
    description:
      'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
  }).exactOptional(),
  ledger_transaction_id: z
    .uuid()
    .meta({
      description:
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
    })
    .exactOptional(),
  line_items: z
    .array(LineItemRequestSchema)
    .meta({
      description: 'An array of line items that must sum up to the amount of the payment order.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  nsf_protected: z
    .boolean()
    .meta({
      description:
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
    })
    .exactOptional(),
  originating_account_id: z
    .uuid()
    .meta({ description: "The ID of one of your organization's internal accounts." }),
  originating_party_address: z
    .object({
      country: z
        .string()
        .nullable()
        .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' })
        .exactOptional(),
      line1: z.string().nullable().exactOptional(),
      line2: z.string().nullable().exactOptional(),
      locality: z
        .string()
        .nullable()
        .meta({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        })
        .exactOptional(),
      postal_code: z
        .string()
        .nullable()
        .meta({ description: 'The postal code of the address.' })
        .exactOptional(),
      region: z
        .string()
        .nullable()
        .meta({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
    })
    .exactOptional(),
  originating_party_name: z
    .string()
    .nullable()
    .meta({
      description:
        "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
    })
    .exactOptional(),
  originating_secondary_party_name: z
    .string()
    .max(35)
    .nullable()
    .meta({
      description:
        "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
    })
    .exactOptional(),
  priority: z
    .enum(['high', 'normal'])
    .meta({
      description:
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
    })
    .exactOptional(),
  process_after: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
    })
    .exactOptional(),
  purpose: z
    .string()
    .nullable()
    .meta({
      description:
        'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
    })
    .exactOptional(),
  receiving_account: z
    .object({
      account_details: z
        .array(
          z.object({
            account_number: z.string(),
            account_number_type: z
              .enum([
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
              ])
              .exactOptional(),
          }),
        )
        .exactOptional(),
      account_type: ExternalAccountTypeSchema.exactOptional(),
      contact_details: z.array(ContactDetailCreateRequestSchema).exactOptional(),
      external_id: z
        .string()
        .nullable()
        .meta({ description: 'An optional user-defined 180 character unique identifier.' })
        .exactOptional(),
      ledger_account: LedgerAccountCreateRequestSchema.meta({
        description:
          'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
      }).exactOptional(),
      metadata: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        })
        .exactOptional(),
      name: z
        .string()
        .nullable()
        .meta({
          description:
            "A nickname for the external account. This is only for internal usage and won't affect any payments",
        })
        .exactOptional(),
      party_address: AddressRequestSchema.meta({
        description: 'Required if receiving wire payments.',
      }).exactOptional(),
      party_identifier: z.string().exactOptional(),
      party_name: z
        .string()
        .meta({
          description:
            "If this value isn't provided, it will be inherited from the counterparty's name.",
        })
        .exactOptional(),
      party_type: z
        .enum(['business', 'individual'])
        .nullable()
        .meta({ description: 'Either `individual` or `business`.' })
        .exactOptional(),
      plaid_processor_token: z
        .string()
        .meta({
          description:
            "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
        })
        .exactOptional(),
      routing_details: z
        .array(
          z.object({
            payment_type: z
              .enum([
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
              ])
              .exactOptional(),
            routing_number: z.string(),
            routing_number_type: z.enum([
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
            ]),
          }),
        )
        .exactOptional(),
    })
    .meta({
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    })
    .exactOptional(),
  receiving_account_id: z
    .uuid()
    .meta({
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    })
    .exactOptional(),
  reconciliation_status: z
    .enum(['unreconciled', 'tentatively_reconciled', 'reconciled'])
    .meta({ description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' })
    .exactOptional(),
  remittance_information: z
    .string()
    .nullable()
    .meta({
      description:
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
    })
    .exactOptional(),
  send_remittance_advice: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
    })
    .exactOptional(),
  statement_descriptor: z
    .string()
    .nullable()
    .meta({
      description:
        "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
    })
    .exactOptional(),
  subtype: PaymentOrderSubtypeSchema.exactOptional(),
  transaction_monitoring_enabled: z
    .boolean()
    .meta({
      description:
        'A flag that determines whether a payment order should go through transaction monitoring.',
      deprecated: true,
    })
    .exactOptional(),
  type: PaymentOrderTypeSchema,
  ultimate_originating_account_id: z
    .uuid()
    .meta({
      description:
        'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
    })
    .exactOptional(),
  ultimate_originating_party_address: z
    .object({
      country: z
        .string()
        .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' })
        .exactOptional(),
      line1: z.string().exactOptional(),
      line2: z.string().exactOptional(),
      locality: z
        .string()
        .meta({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        })
        .exactOptional(),
      postal_code: z
        .string()
        .meta({ description: 'The postal code of the address.' })
        .exactOptional(),
      region: z
        .string()
        .meta({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'Address of the ultimate originator of the payment order.' })
    .exactOptional(),
  ultimate_originating_party_identifier: z
    .string()
    .nullable()
    .meta({ description: 'Identifier of the ultimate originator of the payment order.' })
    .exactOptional(),
  ultimate_originating_party_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of the ultimate originator of the payment order.' })
    .exactOptional(),
  ultimate_receiving_party_identifier: z
    .string()
    .nullable()
    .meta({ description: 'Identifier of the ultimate funds recipient.' })
    .exactOptional(),
  ultimate_receiving_party_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of the ultimate funds recipient.' })
    .exactOptional(),
  vendor_attributes: z
    .any()
    .meta({
      description:
        'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
    })
    .exactOptional(),
})

export type PaymentOrderCreateRequest = z.infer<typeof PaymentOrderCreateRequestSchema>

export const PaymentReferenceObjectSchema = z
  .strictObject({
    created_at: z.iso.datetime({ offset: true }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    reference_number: z
      .string()
      .meta({ description: 'The actual reference number assigned by the bank.' }),
    reference_number_type: z
      .enum([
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
      ])
      .meta({ description: 'The type of reference number.' }),
    referenceable_id: z
      .string()
      .meta({
        description:
          'The id of the referenceable to search for. Must be accompanied by the referenceable_type or will return an error.',
      }),
    referenceable_type: z
      .enum(['payment_order', 'reversal', 'return', 'incoming_payment_detail', 'transaction'])
      .meta({
        description:
          'One of the referenceable types. This must be accompanied by the id of the referenceable or will return an error.',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 9)

export type PaymentReferenceObject = z.infer<typeof PaymentReferenceObjectSchema>

export const PingResponseSchema = z
  .strictObject({ ping: z.string().meta({ examples: ['pong'] }) })
  .refine((val) => Object.keys(val).length >= 1)

export type PingResponse = z.infer<typeof PingResponseSchema>

export const ReturnCreateRequestSchema = z.object({
  additional_information: z
    .string()
    .nullable()
    .meta({
      description:
        'Some returns may include additional information from the bank. In these cases, this string will be present.',
    })
    .exactOptional(),
  code: z
    .enum([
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
    ])
    .nullable()
    .meta({
      description: 'The return code. For ACH returns, this is the required ACH return code.',
    })
    .exactOptional(),
  corrections: z
    .object({
      account_number: z
        .string()
        .nullable()
        .meta({
          description:
            'The updated account number that should replace the one originally used on the outgoing payment.',
        })
        .exactOptional(),
      company_id: z
        .string()
        .nullable()
        .meta({
          description:
            'The updated company ID that should replace the one originally used on the outgoing payment.',
        })
        .exactOptional(),
      company_name: z
        .string()
        .nullable()
        .meta({
          description:
            'The updated company name that should replace the one originally used on the outgoing payment.',
        })
        .exactOptional(),
      individual_identification_number: z
        .string()
        .nullable()
        .meta({
          description:
            'The updated individual identification number that should replace the one originally used on the outgoing payment.',
        })
        .exactOptional(),
      routing_number: z
        .string()
        .nullable()
        .meta({
          description:
            'The updated routing number that should replace the one originally used on the outgoing payment.',
        })
        .exactOptional(),
      transaction_code: z
        .string()
        .nullable()
        .meta({
          description:
            'The updated account type code that should replace the one originally used on the outgoing payment.',
        })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        'Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment.',
    })
    .exactOptional(),
  data: z
    .object({})
    .nullable()
    .meta({ description: 'The raw data from the return file that we get from the bank.' })
    .exactOptional(),
  date_of_death: z.iso
    .date()
    .nullable()
    .meta({
      description:
        'If the return code is `R14` or `R15` this is the date the deceased counterparty passed away.',
    })
    .exactOptional(),
  ledger_transaction: LedgerTransactionCreateRequestSchema.meta({
    description:
      'Specifies a ledger transaction object that will be created with the return. If the ledger transaction cannot be created, then the return creation will fail. The resulting ledger transaction will mirror the status of the return.',
  }).exactOptional(),
  reason: z
    .string()
    .nullable()
    .meta({
      description:
        'An optional description of the reason for the return. This is for internal usage and will not be transmitted to the bank.”',
    })
    .exactOptional(),
  reconciliation_status: z
    .enum(['unreconciled', 'tentatively_reconciled', 'reconciled'])
    .meta({ description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' })
    .exactOptional(),
  returnable_id: z
    .uuid()
    .nullable()
    .meta({ description: 'The ID of the object being returned or `null`.' }),
  returnable_type: z
    .literal('incoming_payment_detail')
    .meta({
      description:
        'The type of object being returned. Currently, this may only be incoming_payment_detail.',
    }),
})

export type ReturnCreateRequest = z.infer<typeof ReturnCreateRequestSchema>

export const ReversalSchema = z
  .strictObject({
    created_at: z.iso.datetime({ offset: true }),
    id: z.uuid(),
    internal_account_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the relevant Internal Account.' }),
    ledger_transaction_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the ledger transaction linked to the reversal.' }),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    object: z.string(),
    payment_order_id: z
      .uuid()
      .nullable()
      .meta({ description: 'The ID of the relevant Payment Order.' }),
    reason: z
      .enum([
        'duplicate',
        'incorrect_amount',
        'incorrect_receiving_account',
        'date_earlier_than_intended',
        'date_later_than_intended',
      ])
      .meta({ description: 'The reason for the reversal.' }),
    reconciliation_status: z
      .enum(['unreconciled', 'tentatively_reconciled', 'reconciled'])
      .meta({ description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' }),
    status: z
      .enum(['cancelled', 'completed', 'failed', 'pending', 'processing', 'returned', 'sent'])
      .meta({ description: 'The current status of the reversal.' }),
    transaction_ids: z.array(
      z.uuid().nullable().meta({ description: 'The ID of the relevant Transaction or `null`.' }),
    ),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 13)

export type Reversal = z.infer<typeof ReversalSchema>

export const ReversalCreateRequestSchema = z.object({
  ledger_transaction: LedgerTransactionCreateRequestSchema.meta({
    description:
      'Specifies a ledger transaction object that will be created with the reversal. If the ledger transaction cannot be created, then the reversal creation will fail. The resulting ledger transaction will mirror the status of the reversal.',
  }).exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    })
    .exactOptional(),
  reason: z
    .enum([
      'duplicate',
      'incorrect_amount',
      'incorrect_receiving_account',
      'date_earlier_than_intended',
      'date_later_than_intended',
    ])
    .meta({
      description:
        'The reason for the reversal. Must be one of `duplicate`, `incorrect_amount`, `incorrect_receiving_account`, `date_earlier_than_intended`, `date_later_than_intended`.',
    }),
})

export type ReversalCreateRequest = z.infer<typeof ReversalCreateRequestSchema>

export const RoutingDetailCreateRequestSchema = z.object({
  payment_type: z
    .enum([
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
    ])
    .nullable()
    .meta({
      description:
        'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
    })
    .exactOptional(),
  routing_number: z.string().meta({ description: 'The routing number of the bank.' }),
  routing_number_type: z
    .enum([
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
    ])
    .meta({
      description:
        'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
    }),
})

export type RoutingDetailCreateRequest = z.infer<typeof RoutingDetailCreateRequestSchema>

export const RoutingNumberLookupRequestSchema = z
  .strictObject({
    bank_address: AddressRequestSchema.meta({
      description: 'The address of the bank.',
    }).exactOptional(),
    bank_name: z.string().meta({ description: 'The name of the bank.' }).exactOptional(),
    routing_number: z
      .string()
      .meta({ description: 'The routing number of the bank.' })
      .exactOptional(),
    routing_number_type: z
      .enum([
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
      ])
      .meta({
        description:
          "The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details. In sandbox mode we currently only support `aba` and `swift` with routing numbers '123456789' and 'GRINUST0XXX' respectively.",
      })
      .exactOptional(),
    sanctions: z
      .any()
      .meta({
        description:
          'An object containing key-value pairs, each with a sanctions list as the key and a boolean value representing whether the bank is on that particular sanctions list. Currently, this includes eu_con, uk_hmt, us_ofac, and un sanctions lists.',
      })
      .exactOptional(),
    supported_payment_types: z
      .array(
        z.enum([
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
        ]),
      )
      .max(25)
      .meta({
        description:
          "An array of payment types that are supported for this routing number. This can include `ach`, `wire`, `rtp`, `sepa`, `bacs`, `au_becs`, and 'fednow' currently.",
        examples: [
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
        ],
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 5)

export type RoutingNumberLookupRequest = z.infer<typeof RoutingNumberLookupRequestSchema>

export const StandaloneIdentificationCreateRequestSchema = z.object({
  documents: z
    .array(
      z.object({
        document_type: z
          .enum([
            'articles_of_incorporation',
            'certificate_of_good_standing',
            'ein_letter',
            'generic',
            'identification_back',
            'identification_front',
            'proof_of_address',
          ])
          .meta({ description: 'A category given to the document, can be `null`.' }),
        file_data: z
          .string()
          .meta({ description: 'Base64-encoded file content for the document.' }),
        filename: z
          .string()
          .meta({ description: 'The original filename of the document.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'A list of documents to attach to the identification.' })
    .exactOptional(),
  expiration_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        'The date when the Identification is no longer considered valid by the issuing authority.',
    })
    .exactOptional(),
  id_number: z.string().meta({ description: 'The ID number of identification document.' }),
  id_type: z
    .enum([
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
    ])
    .meta({ description: 'The type of ID number.' }),
  issuing_country: z
    .string()
    .nullable()
    .meta({
      description:
        'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
    })
    .exactOptional(),
  issuing_region: z
    .string()
    .nullable()
    .meta({ description: 'The region in which the identifcation was issued.' })
    .exactOptional(),
  legal_entity_id: z
    .string()
    .meta({ description: 'The ID of the Legal Entity the identification belongs to.' }),
})

export type StandaloneIdentificationCreateRequest = z.infer<
  typeof StandaloneIdentificationCreateRequestSchema
>

export const TransactionLineItemSchema = z
  .strictObject({
    amount: z
      .int()
      .meta({
        description:
          "If a matching object exists in Modern Treasury, `amount` will be populated. Value in specified currency's smallest unit (taken from parent Transaction).",
      }),
    counterparty_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID for the counterparty for this transaction line item.' }),
    created_at: z.iso.datetime({ offset: true }),
    description: z
      .string()
      .meta({
        description:
          'If no matching object is found, `description` will be a free-form text field describing the line item. This field may contain personally identifiable information (PII) and is not included in API responses by default. Learn more about changing your settings at https://docs.moderntreasury.com/reference/personally-identifiable-information.',
      }),
    discarded_at: z.iso.datetime({ offset: true }).nullable(),
    expected_payment_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the reconciled Expected Payment, otherwise `null`.' }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment, or false if it exists in the test environment.',
      }),
    object: z.string(),
    reconcilable: z
      .boolean()
      .meta({
        description:
          'Describes whether this line item should be counted towards the corresponding transaction’s reconciliation.',
      }),
    reconciliation_group_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the reconciliation group this line item belongs to, otherwise `null`.',
      }),
    transactable_id: z
      .string()
      .nullable()
      .meta({
        description:
          'If a matching object exists in Modern Treasury, the ID will be populated here, otherwise `null`.',
      }),
    transactable_type: z
      .enum([
        'incoming_payment_detail',
        'payment_order',
        'payment_order_attempt',
        'return',
        'reversal',
      ])
      .nullable()
      .meta({
        description:
          'If a matching object exists in Modern Treasury, the type will be populated here, otherwise `null`.',
      }),
    transaction_id: z.string().meta({ description: 'The ID of the parent transaction.' }),
    type: z
      .enum(['originating', 'receiving'])
      .meta({
        description:
          'Indicates whether the line item is `originating` or `receiving` (see https://www.moderntreasury.com/journal/beginners-guide-to-ach for more).',
      }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 16)

export type TransactionLineItem = z.infer<typeof TransactionLineItemSchema>

export const TransactionLineItemCreateRequestSchema = z.object({
  amount: z
    .int()
    .meta({
      description:
        "If a matching object exists in Modern Treasury, `amount` will be populated. Value in specified currency's smallest unit (taken from parent Transaction).",
    }),
  expected_payment_id: z
    .uuid()
    .meta({ description: 'The ID of the reconciled Expected Payment, otherwise `null`.' }),
  transaction_id: z.uuid().meta({ description: 'The ID of the parent transaction.' }),
})

export type TransactionLineItemCreateRequest = z.infer<
  typeof TransactionLineItemCreateRequestSchema
>

export const VirtualAccountCreateRequestSchema = z.object({
  account_details: z
    .array(AccountDetailCreateRequestSchema)
    .meta({ description: 'An array of account detail objects.' })
    .exactOptional(),
  counterparty_id: z
    .uuid()
    .meta({ description: 'The ID of the counterparty that the virtual account belongs to.' })
    .exactOptional(),
  credit_ledger_account_id: z
    .uuid()
    .meta({
      description:
        'The ID of a credit normal ledger account. When money leaves the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present.',
    })
    .exactOptional(),
  debit_ledger_account_id: z
    .uuid()
    .meta({
      description:
        'The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'An optional description for internal use.' })
    .exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'A user-defined identifier for the virtual account.' })
    .exactOptional(),
  internal_account_id: z
    .uuid()
    .meta({
      description: 'The ID of the internal account that this virtual account is associated with.',
    }),
  ledger_account: LedgerAccountCreateRequestSchema.meta({
    description:
      'Specifies a ledger account object that will be created with the virtual account. The resulting ledger account is linked to the virtual account for auto-ledgering IPDs.',
  }).exactOptional(),
  ledger_account_id: z
    .uuid()
    .meta({ description: "The ledger account that you'd like to link to the virtual account." })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the virtual account.' }),
  party_address: AddressRequestSchema.meta({
    description:
      "The address of the owner of the virtual account. When absent, the internal account's party address is used.",
  }).exactOptional(),
  routing_details: z
    .array(RoutingDetailCreateRequestSchema)
    .meta({ description: 'An array of routing detail objects.' })
    .exactOptional(),
  virtual_account_setting_id: z
    .uuid()
    .meta({
      description: 'The ID of the virtual account setting used to allocate this virtual account.',
    })
    .exactOptional(),
})

export type VirtualAccountCreateRequest = z.infer<typeof VirtualAccountCreateRequestSchema>

export const VirtualAccountSettingSchema = z
  .strictObject({
    created_at: z.iso.datetime({ offset: true }),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'A user-defined identifier for the virtual account setting.' }),
    id: z.uuid(),
    live_mode: z
      .boolean()
      .meta({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    object: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .refine((val) => Object.keys(val).length >= 6)

export type VirtualAccountSetting = z.infer<typeof VirtualAccountSettingSchema>

export const VirtualAccountSettingCreateRequestSchema = z.object({
  allocation_identifier: z
    .string()
    .nullable()
    .meta({
      description:
        'The prefix, suffix, or bank-assigned identifier for the virtual account numbers.',
    })
    .exactOptional(),
  allocation_length: z
    .int()
    .nullable()
    .meta({ description: 'The total length of generated virtual account numbers.' })
    .exactOptional(),
  allocation_range_end: z
    .string()
    .nullable()
    .meta({ description: 'The inclusive end of the virtual account number range.' })
    .exactOptional(),
  allocation_range_start: z
    .string()
    .nullable()
    .meta({ description: 'The inclusive start of the virtual account number range.' })
    .exactOptional(),
  allocation_type: z
    .string()
    .meta({ description: 'The method used to allocate virtual account numbers.' }),
  external_id: z
    .string()
    .nullable()
    .meta({ description: 'A user-defined identifier for the virtual account setting.' })
    .exactOptional(),
  generated_allocation_identifier_length: z
    .int()
    .nullable()
    .meta({ description: 'The length of a generated virtual account setting prefix.' })
    .exactOptional(),
  internal_account_id: z
    .uuid()
    .meta({ description: 'The ID of the internal account for the virtual account setting.' }),
})

export type VirtualAccountSettingCreateRequest = z.infer<
  typeof VirtualAccountSettingCreateRequestSchema
>

export const VirtualAccountUpdateRequestSchema = z.object({
  counterparty_id: z.uuid().exactOptional(),
  ledger_account_id: z
    .uuid()
    .meta({ description: "The ledger account that you'd like to link to the virtual account." })
    .exactOptional(),
  metadata: z.record(z.string(), z.string()).exactOptional(),
  name: z.string().nullable().exactOptional(),
  party_address: AddressRequestSchema.nullable()
    .meta({
      description:
        "The address of the owner of the virtual account. Omit to leave it unchanged; pass `null` to clear it, after which the internal account's party address is used.",
    })
    .exactOptional(),
})

export type VirtualAccountUpdateRequest = z.infer<typeof VirtualAccountUpdateRequestSchema>

export const BulkIdParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const BulkNameParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const MetadataQueryParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
    const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : val
  },
  z.record(z.string(), z.string()),
)

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getApiAccountCollectionFlowsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    client_token: z.string().exactOptional(),
    counterparty_id: z.uuid().exactOptional(),
    external_account_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z.string().exactOptional(),
  }),
  response: z.array(AccountCollectionFlowSchema),
})

export const postApiAccountCollectionFlowsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: AccountCollectionFlowCreateRequestSchema,
  response: AccountCollectionFlowSchema,
})

export const getApiAccountCollectionFlowsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  response: AccountCollectionFlowSchema,
})

export const patchApiAccountCollectionFlowsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: AccountCollectionFlowUpdateRequestSchema,
  response: AccountCollectionFlowSchema,
})

export const getApiBulkRequestsHandler = defineHandler({
  query: z.object({
    action_type: z.enum(['create', 'update', 'delete']).exactOptional(),
    after_cursor: z.string().nullable().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resource_type: z
      .enum([
        'payment_order',
        'ledger_account',
        'ledger_transaction',
        'expected_payment',
        'transaction',
        'transaction_line_item',
      ])
      .exactOptional(),
    status: z.enum(['pending', 'processing', 'completed']).exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(BulkRequestSchema),
})

export const postApiBulkRequestsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: BulkRequestCreateRequestSchema,
  response: BulkRequestSchema,
})

export const getApiBulkRequestsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BulkRequestSchema,
})

export const getApiBulkResultsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    entity_id: z.uuid().exactOptional(),
    entity_type: z
      .enum([
        'payment_order',
        'ledger_account',
        'ledger_transaction',
        'expected_payment',
        'transaction',
        'transaction_line_item',
        'bulk_error',
      ])
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    request_id: z.uuid().exactOptional(),
    request_type: z.literal('bulk_request').exactOptional(),
    status: z.enum(['pending', 'successful', 'failed']).exactOptional(),
  }),
  response: z.array(BulkResultSchema),
})

export const getApiBulkResultsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BulkResultSchema,
})

export const getApiCasesHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z.enum(['open', 'resolved']).exactOptional(),
    subject_id: z.uuid().exactOptional(),
    subject_type: z.literal('legal_entity').exactOptional(),
  }),
  response: z.array(CaseSchema),
})

export const getApiCasesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: CaseSchema,
})

export const getApiConnectionLegalEntitiesHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    connection_id: z.uuid().exactOptional(),
    legal_entity_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z.enum(['completed', 'denied', 'failed', 'processing', 'suspended']).exactOptional(),
  }),
  response: z.array(ConnectionLegalEntitySchema),
})

export const postApiConnectionLegalEntitiesHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: ConnectionLegalEntityCreateRequestSchema,
  response: ConnectionLegalEntitySchema,
})

export const getApiConnectionLegalEntitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  response: ConnectionLegalEntitySchema,
})

export const patchApiConnectionLegalEntitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ConnectionLegalEntityUpdateRequestSchema,
  response: ConnectionLegalEntitySchema,
})

export const getApiConnectionsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    entity: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    vendor_customer_id: z.uuid().exactOptional(),
  }),
  response: z.array(ConnectionSchema),
})

export const getApiCounterpartiesHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    created_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
    created_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
    email: z.email().exactOptional(),
    external_id: z.string().exactOptional(),
    legal_entity_id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(CounterpartySchema),
})

export const postApiCounterpartiesHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: CounterpartyCreateRequestSchema,
  response: CounterpartySchema,
})

export const getApiCounterpartiesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: CounterpartySchema,
})

export const deleteApiCounterpartiesIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const patchApiCounterpartiesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: CounterpartyUpdateRequestSchema,
  response: CounterpartySchema,
})

export const postApiCounterpartiesIdCollectAccountHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: CounterpartyCollectAccountRequestSchema,
  response: CounterpartyCollectAccountResponseSchema,
})

export const getApiDocumentsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    documentable_id: z.uuid().exactOptional(),
    documentable_type: z
      .enum([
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
      ])
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(DocumentSchema),
})

export const postApiDocumentsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  form: DocumentCreateRequestSchema,
  response: DocumentSchema,
})

export const getApiDocumentsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: DocumentSchema,
})

export const getApiDocumentsIdDownloadHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getApiEmbeddableFlowsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z.string().exactOptional(),
    template: z.enum(['legal_entity_onboarding', 'account_collection', 'payment']).exactOptional(),
  }),
  response: z.array(EmbeddableFlowSchema),
})

export const postApiEmbeddableFlowsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: EmbeddableFlowCreateRequestSchema,
  response: EmbeddableFlowSchema,
})

export const getApiEmbeddableFlowsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  response: EmbeddableFlowSchema,
})

export const patchApiEmbeddableFlowsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: EmbeddableFlowUpdateRequestSchema,
  response: EmbeddableFlowSchema,
})

export const getApiEventsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    entity_id: z.uuid().exactOptional(),
    event_name: z.string().exactOptional(),
    event_time_end: z.iso.datetime({ offset: true }).exactOptional(),
    event_time_start: z.iso.datetime({ offset: true }).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resource: z.string().exactOptional(),
  }),
  response: z.array(EventSchema),
})

export const getApiEventsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: EventSchema,
})

export const getApiExpectedPaymentsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    counterparty_id: z.uuid().exactOptional(),
    created_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
    created_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
    direction: z.enum(['credit', 'debit']).exactOptional(),
    external_id: z.string().exactOptional(),
    internal_account_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z
      .enum(['archived', 'partially_reconciled', 'reconciled', 'unreconciled'])
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .exactOptional(),
    updated_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(ExpectedPaymentSchema),
})

export const postApiExpectedPaymentsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: ExpectedPaymentCreateRequestSchema,
  response: ExpectedPaymentSchema,
})

export const getApiExpectedPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ExpectedPaymentSchema,
})

export const deleteApiExpectedPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ExpectedPaymentSchema,
})

export const patchApiExpectedPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: ExpectedPaymentUpdateRequestSchema,
  response: ExpectedPaymentSchema,
})

export const getApiExternalAccountsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    counterparty_id: z.uuid().exactOptional(),
    external_id: z.string().exactOptional(),
    party_name: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(ExternalAccountSchema),
})

export const postApiExternalAccountsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: ExternalAccountCreateRequestSchema,
  response: ExternalAccountSchema,
})

export const getApiExternalAccountsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ExternalAccountSchema,
})

export const deleteApiExternalAccountsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
})

export const patchApiExternalAccountsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: ExternalAccountUpdateRequestSchema,
  response: ExternalAccountSchema,
})

export const postApiExternalAccountsIdCompleteVerificationHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: ExternalAccountCompleteVerificationRequestSchema,
  response: ExternalAccountSchema,
})

export const postApiExternalAccountsIdVerifyHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: ExternalAccountVerifyRequestSchema,
  response: z.xor([ExternalAccountSchema, ExternalAccountVerificationAttemptSchema]),
})

export const getApiForeignExchangeQuotesHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    base_currency: z.string().exactOptional(),
    effective_at_end: z.iso.date().exactOptional(),
    effective_at_start: z.iso.date().exactOptional(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    internal_account_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    target_currency: z.string().exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(ForeignExchangeQuoteSchema),
})

export const postApiForeignExchangeQuotesHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: ForeignExchangeQuoteCreateRequestSchema,
  response: ForeignExchangeQuoteSchema,
})

export const getApiForeignExchangeQuotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ForeignExchangeQuoteSchema,
})

export const getApiHoldsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z.enum(['active', 'resolved']).nullable().exactOptional(),
    target_id: z.uuid().nullable().exactOptional(),
    target_type: z.literal('payment_order').nullable().exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(HoldSchema),
})

export const postApiHoldsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: z.object({
    metadata: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Additional metadata for the hold' })
      .exactOptional(),
    reason: z.string().nullable().meta({ description: 'The reason for the hold' }).exactOptional(),
    status: z.literal('active').meta({ description: 'The status of the hold' }),
    target_id: z.uuid().meta({ description: 'The ID of the target to hold' }),
    target_type: z.literal('payment_order').meta({ description: 'The type of target to hold' }),
  }),
  response: HoldSchema,
})

export const getApiHoldsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: HoldSchema,
})

export const patchApiHoldsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    resolution: z
      .string()
      .nullable()
      .meta({ description: 'The resolution of the hold' })
      .exactOptional(),
    status: z.literal('resolved').meta({ description: 'The new status of the hold' }),
  }),
  response: HoldSchema,
})

export const postApiIdentificationsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: StandaloneIdentificationCreateRequestSchema,
  response: IdentificationSchema,
})

export const getApiIdentificationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: IdentificationSchema,
})

export const patchApiIdentificationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: IdentificationUpdateRequestSchema,
  response: IdentificationSchema,
})

export const getApiIncomingPaymentDetailsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    as_of_date_end: z.iso.date().exactOptional(),
    as_of_date_start: z.iso.date().exactOptional(),
    direction: z.enum(['credit', 'debit']).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z.enum(['completed', 'failed', 'held', 'pending', 'returned']).exactOptional(),
    subtype: z.string().exactOptional(),
    type: z
      .enum([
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
      ])
      .exactOptional(),
    virtual_account_id: z.uuid().exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(IncomingPaymentDetailSchema),
})

export const getApiIncomingPaymentDetailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: IncomingPaymentDetailSchema,
})

export const patchApiIncomingPaymentDetailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: IncomingPaymentDetailUpdateRequestSchema,
  response: IncomingPaymentDetailSchema,
})

export const getApiInternalAccountsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    counterparty_id: z.uuid().exactOptional(),
    currency: CurrencySchema.exactOptional(),
    external_id: z.string().exactOptional(),
    legal_entity_id: z.uuid().exactOptional(),
    payment_direction: z.enum(['credit', 'debit']).exactOptional(),
    payment_type: z
      .enum([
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
      ])
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z
      .enum(['active', 'pending_activation', 'suspended', 'pending_closure', 'closed'])
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(InternalAccountSchema),
})

export const postApiInternalAccountsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: InternalAccountCreateRequestSchema,
  response: InternalAccountSchema,
})

export const getApiInternalAccountsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: InternalAccountSchema,
})

export const patchApiInternalAccountsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: InternalAccountUpdateRequestSchema,
  response: InternalAccountSchema,
})

export const postApiInternalAccountsIdRequestClosureHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: InternalAccountSchema,
})

export const patchApiInternalAccountsInternalAccountIdAccountCapabilitiesIdHandler = defineHandler({
  param: z.object({ id: z.string(), internal_account_id: z.string() }),
  json: AccountCapabilityUpdateRequestSchema,
  response: AccountCapabilitySchema,
})

export const getApiInternalAccountsInternalAccountIdBalanceReportsHandler = defineHandler({
  param: z.object({ internal_account_id: z.uuid() }),
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    as_of_date: z.iso.date().exactOptional(),
    balance_report_type: z.enum(['intraday', 'other', 'previous_day', 'real_time']).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(BalanceReportSchema),
})

export const postApiInternalAccountsInternalAccountIdBalanceReportsHandler = defineHandler({
  param: z.object({ internal_account_id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: BalanceReportCreateRequestSchema,
  response: BalanceReportSchema,
})

export const getApiInternalAccountsInternalAccountIdBalanceReportsIdHandler = defineHandler({
  param: z.object({ id: z.union([z.uuid(), z.literal('latest')]), internal_account_id: z.uuid() }),
  response: BalanceReportSchema,
})

export const deleteApiInternalAccountsInternalAccountIdBalanceReportsIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), internal_account_id: z.uuid() }),
})

export const getApiInvoicesHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    counterparty_id: z.uuid().exactOptional(),
    created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
    created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
    due_date_end: z.iso.date().exactOptional(),
    due_date_start: z.iso.date().exactOptional(),
    expected_payment_id: z.uuid().exactOptional(),
    number: z.string().exactOptional(),
    originating_account_id: z.uuid().exactOptional(),
    payment_order_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z
      .enum(['draft', 'paid', 'partially_paid', 'payment_pending', 'unpaid', 'voided'])
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(InvoiceSchema),
})

export const postApiInvoicesHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: InvoiceCreateRequestSchema,
  response: InvoiceSchema,
})

export const getApiInvoicesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: InvoiceSchema,
})

export const patchApiInvoicesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: InvoiceUpdateRequestSchema,
  response: InvoiceSchema,
})

export const putApiInvoicesIdPaymentOrdersPaymentOrderIdHandler = defineHandler({
  param: z.object({ id: z.string(), payment_order_id: z.string() }),
})

export const getApiInvoicesInvoiceIdInvoiceLineItemsHandler = defineHandler({
  param: z.object({ invoice_id: z.uuid() }),
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(InvoiceLineItemSchema),
})

export const postApiInvoicesInvoiceIdInvoiceLineItemsHandler = defineHandler({
  param: z.object({ invoice_id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: InvoiceLineItemCreateRequestSchema,
  response: InvoiceLineItemSchema,
})

export const getApiInvoicesInvoiceIdInvoiceLineItemsIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), invoice_id: z.uuid() }),
  response: InvoiceLineItemSchema,
})

export const deleteApiInvoicesInvoiceIdInvoiceLineItemsIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), invoice_id: z.uuid() }),
  response: InvoiceLineItemSchema,
})

export const patchApiInvoicesInvoiceIdInvoiceLineItemsIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), invoice_id: z.uuid() }),
  json: InvoiceLineItemUpdateRequestSchema,
  response: InvoiceLineItemSchema,
})

export const getApiJournalEntriesHandler = defineHandler({
  query: z.object({
    journal_report_id: z.uuid(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getApiJournalEntriesIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getApiJournalReportsHandler = defineHandler({
  query: z.object({ status: z.enum(['draft', 'published', 'ready']).exactOptional() }),
})

export const getApiJournalReportsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const patchApiJournalReportsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ metadata: z.object({}).exactOptional(), status: z.string().exactOptional() }),
})

export const getApiJournalSourcesHandler = defineHandler({
  query: z.object({
    journal_entry_id: z.uuid().exactOptional(),
    journal_report_id: z.uuid().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    source_id: z.uuid().exactOptional(),
    source_type: z.string().exactOptional(),
  }),
})

export const getApiJournalSourcesIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getApiLedgerAccountBalanceMonitorsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    ledger_account_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(LedgerAccountBalanceMonitorSchema),
})

export const postApiLedgerAccountBalanceMonitorsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: LedgerAccountBalanceMonitorCreateRequestSchema,
  response: LedgerAccountBalanceMonitorSchema,
})

export const getApiLedgerAccountBalanceMonitorsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: LedgerAccountBalanceMonitorSchema,
})

export const deleteApiLedgerAccountBalanceMonitorsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: LedgerAccountBalanceMonitorSchema,
})

export const patchApiLedgerAccountBalanceMonitorsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: LedgerAccountBalanceMonitorUpdateRequestSchema,
  response: LedgerAccountBalanceMonitorSchema,
})

export const getApiLedgerAccountCategoriesHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    balances: z
      .strictObject({ effective_at: z.iso.datetime({ offset: true }).exactOptional() })
      .exactOptional(),
    currency: z.string().exactOptional(),
    external_id: z.string().exactOptional(),
    ledger_account_id: z.uuid().exactOptional(),
    ledger_id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    parent_ledger_account_category_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'name[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(LedgerAccountCategorySchema),
})

export const postApiLedgerAccountCategoriesHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: LedgerAccountCategoryCreateRequestSchema,
  response: LedgerAccountCategorySchema,
})

export const getApiLedgerAccountCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    balances: z
      .strictObject({
        as_of_date: z.iso.date().exactOptional(),
        effective_at: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
  }),
  response: LedgerAccountCategorySchema,
})

export const deleteApiLedgerAccountCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: LedgerAccountCategorySchema,
})

export const patchApiLedgerAccountCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: LedgerAccountCategoryUpdateRequestSchema,
  response: LedgerAccountCategorySchema,
})

export const putApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdHandler =
  defineHandler({ param: z.object({ id: z.uuid(), sub_category_id: z.uuid() }) })

export const deleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdHandler =
  defineHandler({ param: z.object({ id: z.uuid(), sub_category_id: z.uuid() }) })

export const putApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), ledger_account_id: z.uuid() }),
})

export const deleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdHandler = defineHandler(
  { param: z.object({ id: z.uuid(), ledger_account_id: z.uuid() }) },
)

export const getApiLedgerAccountSettlementsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    created_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    ledger_id: z.uuid().exactOptional(),
    ledger_transaction_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    settled_ledger_account_id: z.uuid().exactOptional(),
    settlement_entry_direction: z.string().exactOptional(),
    updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    'id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(LedgerAccountSettlementSchema),
})

export const postApiLedgerAccountSettlementsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: LedgerAccountSettlementCreateRequestSchema,
  response: LedgerAccountSettlementSchema,
})

export const getApiLedgerAccountSettlementsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: LedgerAccountSettlementSchema,
})

export const patchApiLedgerAccountSettlementsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: LedgerAccountSettlementUpdateRequestSchema,
  response: LedgerAccountSettlementSchema,
})

export const deleteApiLedgerAccountSettlementsIdLedgerEntriesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: LedgerAccountSettlementEntriesDeleteRequestSchema,
})

export const patchApiLedgerAccountSettlementsIdLedgerEntriesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: LedgerAccountSettlementEntriesPatchRequestSchema,
})

export const postApiLedgerAccountStatementsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: LedgerAccountStatementCreateRequestSchema,
  response: LedgerAccountStatementSchema,
})

export const getApiLedgerAccountStatementsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: LedgerAccountStatementSchema,
})

export const getApiLedgerAccountsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    available_balance_amount: z
      .strictObject({
        eq: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        gt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        not_eq: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      })
      .exactOptional(),
    balances: z
      .strictObject({
        as_of_date: z.iso.date().exactOptional(),
        effective_at: z.iso.datetime({ offset: true }).exactOptional(),
        effective_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
        effective_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
    created_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    currency: z.string().exactOptional(),
    external_id: z.string().exactOptional(),
    ledger_account_category_id: z.uuid().exactOptional(),
    ledger_id: z.uuid().exactOptional(),
    normal_balance: z.enum(['credit', 'debit']).exactOptional(),
    pending_balance_amount: z
      .strictObject({
        eq: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        gt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        not_eq: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    posted_balance_amount: z
      .strictObject({
        eq: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        gt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        not_eq: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      })
      .exactOptional(),
    updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    'id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'name[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(LedgerAccountSchema),
})

export const postApiLedgerAccountsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: LedgerAccountCreateRequestSchema,
  response: LedgerAccountSchema,
})

export const getApiLedgerAccountsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    balances: z
      .strictObject({
        as_of_date: z.iso.date().exactOptional(),
        as_of_lock_version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        effective_at: z.iso.datetime({ offset: true }).exactOptional(),
        effective_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
        effective_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
  }),
  response: LedgerAccountSchema,
})

export const deleteApiLedgerAccountsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: LedgerAccountSchema,
})

export const patchApiLedgerAccountsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: LedgerAccountUpdateRequestSchema,
  response: LedgerAccountSchema,
})

export const getApiLedgerEntriesHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    amount: z
      .object({
        eq: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        gt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      })
      .exactOptional(),
    as_of_lock_version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    direction: z.enum(['credit', 'debit']).exactOptional(),
    effective_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    effective_date: z.record(z.string(), z.iso.date()).exactOptional(),
    ledger_account_category_id: z.uuid().exactOptional(),
    ledger_account_id: z.uuid().exactOptional(),
    ledger_account_lock_version: z
      .record(
        z.string(),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      )
      .exactOptional(),
    ledger_account_payout_id: z.uuid().exactOptional(),
    ledger_account_settlement_id: z.uuid().exactOptional(),
    ledger_account_statement_id: z.uuid().exactOptional(),
    ledger_transaction_id: z.uuid().exactOptional(),
    order_by: z
      .strictObject({
        created_at: z.enum(['asc', 'desc']).exactOptional(),
        effective_at: z.enum(['asc', 'desc']).exactOptional(),
      })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    show_balances: z.stringbool().exactOptional(),
    show_deleted: z.stringbool().exactOptional(),
    status: z.enum(['pending', 'posted', 'archived']).exactOptional(),
    'status[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['pending', 'posted', 'archived'])),
      )
      .exactOptional(),
    updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    'id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(LedgerEntrySchema),
})

export const getApiLedgerEntriesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ show_balances: z.stringbool().exactOptional() }),
  response: LedgerEntrySchema,
})

export const patchApiLedgerEntriesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: LedgerEntryUpdateRequestSchema,
  response: LedgerEntrySchema,
})

export const getApiLedgerTransactionVersionsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    created_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    ledger_account_statement_id: z.uuid().exactOptional(),
    ledger_transaction_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    version: z
      .record(
        z.string(),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      )
      .exactOptional(),
  }),
  response: z.array(LedgerTransactionVersionSchema),
})

export const getApiLedgerTransactionsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    amount: z
      .object({
        eq: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        gt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      })
      .exactOptional(),
    effective_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    effective_date: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    external_id: z.string().exactOptional(),
    ledger_account_category_id: z.uuid().exactOptional(),
    ledger_account_id: z.uuid().exactOptional(),
    ledger_account_settlement_id: z.uuid().exactOptional(),
    ledger_id: z.uuid().exactOptional(),
    ledgerable_id: z.uuid().exactOptional(),
    ledgerable_type: z
      .enum(['expected_payment', 'incoming_payment_detail', 'payment_order', 'return', 'reversal'])
      .exactOptional(),
    order_by: z
      .strictObject({
        created_at: z.enum(['asc', 'desc']).exactOptional(),
        effective_at: z.enum(['asc', 'desc']).exactOptional(),
      })
      .exactOptional(),
    partially_posts_ledger_transaction_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    posted_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    reverses_ledger_transaction_id: z.uuid().exactOptional(),
    status: z
      .union([
        z.enum(['pending', 'posted', 'archived']),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['pending', 'posted', 'archived'])),
        ),
      ])
      .exactOptional(),
    updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    'id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(LedgerTransactionSchema),
})

export const postApiLedgerTransactionsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: LedgerTransactionCreateRequestSchema,
  response: LedgerTransactionSchema,
})

export const getApiLedgerTransactionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LedgerTransactionSchema,
})

export const patchApiLedgerTransactionsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: LedgerTransactionUpdateRequestSchema,
  response: LedgerTransactionSchema,
})

export const postApiLedgerTransactionsIdPartialPostHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: LedgerTransactionPartialPostCreateRequestSchema,
  response: LedgerTransactionSchema,
})

export const postApiLedgerTransactionsIdReversalHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: LedgerTransactionReversalCreateRequestSchema,
  response: LedgerTransactionSchema,
})

export const getApiLedgerTransactionsIdVersionsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    created_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    version: z
      .record(
        z.string(),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      )
      .exactOptional(),
    'id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(LedgerTransactionVersionSchema),
})

export const getApiLedgersHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    'id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(LedgerSchema),
})

export const postApiLedgersHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: LedgerCreateRequestSchema,
  response: LedgerSchema,
})

export const getApiLedgersIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: LedgerSchema,
})

export const deleteApiLedgersIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: LedgerSchema,
})

export const patchApiLedgersIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: LedgerUpdateRequestSchema,
  response: LedgerSchema,
})

export const getApiLegalEntitiesHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    external_id: z.string().exactOptional(),
    legal_entity_type: z.enum(['business', 'individual']).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    show_deleted: z.string().exactOptional(),
    status: z.enum(['pending', 'draft', 'active', 'suspended', 'denied']).exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(LegalEntitySchema),
})

export const postApiLegalEntitiesHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: LegalEntityCreateRequestSchema,
  response: LegalEntitySchema,
})

export const getApiLegalEntitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  response: LegalEntitySchema,
})

export const patchApiLegalEntitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: LegalEntityUpdateRequestSchema,
  response: LegalEntitySchema,
})

export const postApiLegalEntityAssociationsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: LegalEntityAssociationCreateRequestSchema,
  response: LegalEntityAssociationSchema,
})

export const deleteApiLegalEntityAssociationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LegalEntityAssociationSchema,
})

export const getApiPaymentActionsHandler = defineHandler({
  query: z.object({
    actionable_id: z.uuid().exactOptional(),
    actionable_type: z.string().exactOptional(),
    after_cursor: z.string().nullable().exactOptional(),
    created_at: z
      .object({
        eq: z.iso.datetime({ offset: true }).exactOptional(),
        gt: z.iso.datetime({ offset: true }).exactOptional(),
        gte: z.iso.datetime({ offset: true }).exactOptional(),
        lt: z.iso.datetime({ offset: true }).exactOptional(),
        lte: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
    internal_account_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z
      .enum(['pending', 'processable', 'processing', 'sent', 'acknowledged', 'failed', 'cancelled'])
      .exactOptional(),
    type: z.enum(['void', 'stop', 'issue']).exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(PaymentActionSchema),
})

export const postApiPaymentActionsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: PaymentActionCreateRequestSchema,
  response: PaymentActionSchema,
})

export const getApiPaymentActionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PaymentActionSchema,
})

export const patchApiPaymentActionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: PaymentActionUpdateRequestSchema,
  response: PaymentActionSchema,
})

export const getApiPaymentFlowsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    client_token: z.string().exactOptional(),
    counterparty_id: z.uuid().exactOptional(),
    originating_account_id: z.uuid().exactOptional(),
    payment_order_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    receiving_account_id: z.uuid().exactOptional(),
    status: z.string().exactOptional(),
  }),
  response: z.array(PaymentFlowSchema),
})

export const postApiPaymentFlowsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: PaymentFlowCreateRequestSchema,
  response: PaymentFlowSchema,
})

export const getApiPaymentFlowsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  response: PaymentFlowSchema,
})

export const patchApiPaymentFlowsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: PaymentFlowUpdateRequestSchema,
  response: PaymentFlowSchema,
})

export const getApiPaymentOrdersHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    counterparty_id: z.uuid().exactOptional(),
    created_at_end: z.iso.date().exactOptional(),
    created_at_start: z.iso.date().exactOptional(),
    direction: z.enum(['credit', 'debit']).exactOptional(),
    effective_date_end: z.iso.date().exactOptional(),
    effective_date_start: z.iso.date().exactOptional(),
    external_id: z.string().exactOptional(),
    originating_account_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    priority: z.enum(['high', 'normal']).exactOptional(),
    process_after_end: z.iso.datetime({ offset: true }).exactOptional(),
    process_after_start: z.iso.datetime({ offset: true }).exactOptional(),
    reference_number: z.string().exactOptional(),
    status: z
      .enum([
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
      ])
      .exactOptional(),
    transaction_id: z.uuid().exactOptional(),
    type: z
      .enum([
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
      ])
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(PaymentOrderSchema),
})

export const postApiPaymentOrdersHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  form: z.object({
    accounting: AccountingSchema.exactOptional(),
    accounting_category_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      })
      .exactOptional(),
    accounting_ledger_class_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      })
      .exactOptional(),
    amount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
      }),
    charge_bearer: z
      .enum(['shared', 'sender', 'receiver'])
      .nullable()
      .meta({
        description:
          'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
      })
      .exactOptional(),
    currency: CurrencySchema.meta({
      description: 'Defaults to the currency of the originating account.',
    }).exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional description for internal use.' })
      .exactOptional(),
    direction: z
      .enum(['credit', 'debit'])
      .meta({
        description:
          "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      }),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PaymentOrderDocumentCreateRequestSchema),
      )
      .meta({
        description:
          "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
      })
      .exactOptional(),
    effective_date: z.iso
      .date()
      .meta({
        description:
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      })
      .exactOptional(),
    end_to_end_id: z
      .string()
      .nullable()
      .meta({
        description:
          'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'RFP payments require an expires_at. This value must be past the effective_date.',
      })
      .exactOptional(),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'An optional user-defined 180 character unique identifier.' })
      .exactOptional(),
    fallback_type: z
      .literal('ach')
      .meta({
        description:
          'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
      })
      .exactOptional(),
    foreign_exchange_contract: z
      .string()
      .nullable()
      .meta({
        description:
          'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
      })
      .exactOptional(),
    foreign_exchange_indicator: z
      .enum(['fixed_to_variable', 'variable_to_fixed'])
      .nullable()
      .meta({
        description:
          'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
      })
      .exactOptional(),
    ledger_transaction: z
      .object({
        description: z
          .string()
          .nullable()
          .meta({ description: 'An optional description for internal use.' })
          .exactOptional(),
        effective_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
          })
          .exactOptional(),
        effective_date: z.iso
          .date()
          .meta({
            description:
              'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
          })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
          })
          .exactOptional(),
        ledger_entries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  amount: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
                    })
                    .exactOptional(),
                  amount_string: z
                    .string()
                    .meta({
                      description:
                        'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
                    })
                    .exactOptional(),
                  available_balance_amount: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .record(
                          z.string(),
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          ),
                        )
                        .nullable()
                        .meta({
                          description:
                            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                        }),
                    )
                    .exactOptional(),
                  direction: z
                    .enum(['credit', 'debit'])
                    .meta({
                      description:
                        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
                    }),
                  effective_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
                    })
                    .exactOptional(),
                  ledger_account_id: z
                    .uuid()
                    .meta({
                      description: 'The ledger account that this ledger entry is associated with.',
                    }),
                  lock_version: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .nullable()
                        .meta({
                          description:
                            'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
                        }),
                    )
                    .exactOptional(),
                  metadata: z
                    .record(z.string(), z.string())
                    .meta({
                      description:
                        'Additional data represented as key-value pairs. Both the key and value must be strings.',
                      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                    })
                    .exactOptional(),
                  pending_balance_amount: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .record(
                          z.string(),
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          ),
                        )
                        .nullable()
                        .meta({
                          description:
                            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                        }),
                    )
                    .exactOptional(),
                  posted_balance_amount: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .record(
                          z.string(),
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          ),
                        )
                        .nullable()
                        .meta({
                          description:
                            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                        }),
                    )
                    .exactOptional(),
                  show_resulting_ledger_account_balances: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .stringbool()
                        .nullable()
                        .meta({
                          description:
                            'If true, response will include the balance of the associated ledger account for the entry.',
                        }),
                    )
                    .exactOptional(),
                })
                .meta({ description: 'At least one of "amount" or "amount_string" is required.' }),
            ),
          )
          .meta({ description: 'An array of ledger entry objects.' }),
        ledgerable_id: z
          .uuid()
          .meta({
            description:
              'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
          })
          .exactOptional(),
        ledgerable_type: z
          .enum([
            'expected_payment',
            'incoming_payment_detail',
            'payment_order',
            'return',
            'reversal',
          ])
          .meta({
            description:
              'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        status: z
          .enum(['archived', 'pending', 'posted'])
          .meta({ description: 'To post a ledger transaction at creation, use `posted`.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
      })
      .exactOptional(),
    ledger_transaction_id: z
      .uuid()
      .meta({
        description:
          'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
      })
      .exactOptional(),
    line_items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            accounting_category_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
              })
              .exactOptional(),
            amount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
              }),
            description: z
              .string()
              .nullable()
              .meta({ description: 'A free-form description of the line item.' })
              .exactOptional(),
            metadata: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'Additional data represented as key-value pairs. Both the key and value must be strings.',
                examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
              })
              .exactOptional(),
          }),
        ),
      )
      .meta({
        description: 'An array of line items that must sum up to the amount of the payment order.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      })
      .exactOptional(),
    nsf_protected: z
      .stringbool()
      .meta({
        description:
          'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
      })
      .exactOptional(),
    originating_account_id: z
      .uuid()
      .meta({ description: "The ID of one of your organization's internal accounts." }),
    originating_party_address: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            country: z
              .string()
              .nullable()
              .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' })
              .exactOptional(),
            line1: z.string().nullable().exactOptional(),
            line2: z.string().nullable().exactOptional(),
            locality: z
              .string()
              .nullable()
              .meta({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              })
              .exactOptional(),
            postal_code: z
              .string()
              .nullable()
              .meta({ description: 'The postal code of the address.' })
              .exactOptional(),
            region: z
              .string()
              .nullable()
              .meta({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
          }),
      )
      .exactOptional(),
    originating_party_name: z
      .string()
      .nullable()
      .meta({
        description:
          "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
      })
      .exactOptional(),
    originating_secondary_party_name: z
      .string()
      .max(35)
      .nullable()
      .meta({
        description:
          "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
      })
      .exactOptional(),
    priority: z
      .enum(['high', 'normal'])
      .meta({
        description:
          'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      })
      .exactOptional(),
    process_after: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
      })
      .exactOptional(),
    purpose: z
      .string()
      .nullable()
      .meta({
        description:
          'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
      })
      .exactOptional(),
    receiving_account: z
      .object({
        account_details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                account_number: z.string(),
                account_number_type: z
                  .enum([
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
                  ])
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        account_type: ExternalAccountTypeSchema.exactOptional(),
        contact_details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ContactDetailCreateRequestSchema),
          )
          .exactOptional(),
        external_id: z
          .string()
          .nullable()
          .meta({ description: 'An optional user-defined 180 character unique identifier.' })
          .exactOptional(),
        ledger_account: z
          .object({
            currency: z.string().meta({ description: 'The currency of the ledger account.' }),
            currency_exponent: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable()
                  .meta({ description: 'The currency exponent of the ledger account.' }),
              )
              .exactOptional(),
            description: z
              .string()
              .nullable()
              .meta({ description: 'The description of the ledger account.' })
              .exactOptional(),
            external_id: z
              .string()
              .nullable()
              .meta({ description: 'An optional user-defined 180 character unique identifier.' })
              .exactOptional(),
            ledger_account_category_ids: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .meta({
                description:
                  'The array of ledger account category ids that this ledger account should be a child of.',
              })
              .exactOptional(),
            ledger_id: z
              .uuid()
              .meta({ description: 'The id of the ledger that this account belongs to.' }),
            ledgerable_id: z
              .uuid()
              .meta({
                description:
                  'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
              })
              .exactOptional(),
            ledgerable_type: z
              .enum(['external_account', 'internal_account', 'virtual_account'])
              .meta({
                description:
                  'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
              })
              .exactOptional(),
            metadata: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'Additional data represented as key-value pairs. Both the key and value must be strings.',
                examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
              })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of the ledger account.' }),
            normal_balance: z
              .enum(['credit', 'debit'])
              .meta({ description: 'The normal balance of the ledger account.' }),
          })
          .meta({
            description:
              'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              "A nickname for the external account. This is only for internal usage and won't affect any payments",
          })
          .exactOptional(),
        party_address: AddressRequestSchema.meta({
          description: 'Required if receiving wire payments.',
        }).exactOptional(),
        party_identifier: z.string().exactOptional(),
        party_name: z
          .string()
          .meta({
            description:
              "If this value isn't provided, it will be inherited from the counterparty's name.",
          })
          .exactOptional(),
        party_type: z
          .enum(['business', 'individual'])
          .nullable()
          .meta({ description: 'Either `individual` or `business`.' })
          .exactOptional(),
        plaid_processor_token: z
          .string()
          .meta({
            description:
              "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
          })
          .exactOptional(),
        routing_details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                payment_type: z
                  .enum([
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
                  ])
                  .exactOptional(),
                routing_number: z.string(),
                routing_number_type: z.enum([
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
                ]),
              }),
            ),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      })
      .exactOptional(),
    receiving_account_id: z
      .uuid()
      .meta({
        description:
          'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      })
      .exactOptional(),
    reconciliation_status: z
      .enum(['unreconciled', 'tentatively_reconciled', 'reconciled'])
      .meta({ description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' })
      .exactOptional(),
    remittance_information: z
      .string()
      .nullable()
      .meta({
        description:
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      })
      .exactOptional(),
    send_remittance_advice: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
          }),
      )
      .exactOptional(),
    statement_descriptor: z
      .string()
      .nullable()
      .meta({
        description:
          "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
      })
      .exactOptional(),
    subtype: PaymentOrderSubtypeSchema.exactOptional(),
    transaction_monitoring_enabled: z
      .stringbool()
      .meta({
        description:
          'A flag that determines whether a payment order should go through transaction monitoring.',
        deprecated: true,
      })
      .exactOptional(),
    type: PaymentOrderTypeSchema,
    ultimate_originating_account_id: z
      .uuid()
      .meta({
        description:
          'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
      })
      .exactOptional(),
    ultimate_originating_party_address: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            country: z
              .string()
              .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' })
              .exactOptional(),
            line1: z.string().exactOptional(),
            line2: z.string().exactOptional(),
            locality: z
              .string()
              .meta({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              })
              .exactOptional(),
            postal_code: z
              .string()
              .meta({ description: 'The postal code of the address.' })
              .exactOptional(),
            region: z
              .string()
              .meta({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Address of the ultimate originator of the payment order.' }),
      )
      .exactOptional(),
    ultimate_originating_party_identifier: z
      .string()
      .nullable()
      .meta({ description: 'Identifier of the ultimate originator of the payment order.' })
      .exactOptional(),
    ultimate_originating_party_name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the ultimate originator of the payment order.' })
      .exactOptional(),
    ultimate_receiving_party_identifier: z
      .string()
      .nullable()
      .meta({ description: 'Identifier of the ultimate funds recipient.' })
      .exactOptional(),
    ultimate_receiving_party_name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the ultimate funds recipient.' })
      .exactOptional(),
    vendor_attributes: z
      .any()
      .meta({
        description:
          'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
      })
      .exactOptional(),
  }),
  json: PaymentOrderCreateRequestSchema,
  response: PaymentOrderSchema,
})

export const postApiPaymentOrdersCreateAsyncHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: PaymentOrderAsyncCreateRequestSchema,
  response: AsyncResponseSchema,
})

export const getApiPaymentOrdersIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: PaymentOrderSchema,
})

export const patchApiPaymentOrdersIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: PaymentOrderUpdateRequestSchema,
  response: PaymentOrderSchema,
})

export const getApiPaymentOrdersPaymentOrderIdReversalsHandler = defineHandler({
  param: z.object({ payment_order_id: z.uuid() }),
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ReversalSchema),
})

export const postApiPaymentOrdersPaymentOrderIdReversalsHandler = defineHandler({
  param: z.object({
    payment_order_id: z.uuid().meta({ description: 'The id of the payment order being reversed.' }),
  }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: ReversalCreateRequestSchema,
  response: ReversalSchema,
})

export const getApiPaymentOrdersPaymentOrderIdReversalsReversalIdHandler = defineHandler({
  param: z.object({ payment_order_id: z.uuid(), reversal_id: z.uuid() }),
  response: ReversalSchema,
})

export const getApiPaymentReferencesHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    reference_number: z.string().exactOptional(),
    referenceable_id: z.uuid().exactOptional(),
    referenceable_type: z
      .enum(['payment_order', 'return', 'reversal', 'incoming_payment_detail', 'transaction'])
      .exactOptional(),
  }),
  response: z.array(PaymentReferenceObjectSchema),
})

export const getApiPaymentReferencesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: PaymentReferenceObjectSchema,
})

export const getApiPingHandler = defineHandler({ response: PingResponseSchema })

export const getApiReturnsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    counterparty_id: z.uuid().exactOptional(),
    internal_account_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    returnable_id: z.uuid().exactOptional(),
    returnable_type: z
      .enum(['incoming_payment_detail', 'payment_order', 'return', 'reversal'])
      .exactOptional(),
  }),
  response: z.array(ReturnSchema),
})

export const postApiReturnsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: ReturnCreateRequestSchema,
  response: ReturnSchema,
})

export const getApiReturnsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ReturnSchema,
})

export const patchApiSimulationsCasesIdResolveHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CaseResolveRequestSchema,
  response: CaseSchema,
})

export const postApiSimulationsIncomingPaymentDetailsCreateAsyncHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: IncomingPaymentDetailCreateRequestSchema,
  response: IncomingPaymentDetailSchema,
})

export const patchApiSimulationsLegalEntitiesIdUpdateStatusHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: LegalEntityUpdateStatusRequestSchema,
  response: LegalEntitySchema,
})

export const getApiTransactionLineItemsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    id: z.record(z.string(), z.uuid()).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    transaction_id: z.uuid().exactOptional(),
    type: z.enum(['originating', 'receiving']).nullable().exactOptional(),
  }),
  response: z.array(TransactionLineItemSchema),
})

export const postApiTransactionLineItemsHandler = defineHandler({
  json: TransactionLineItemCreateRequestSchema,
  response: TransactionLineItemSchema,
})

export const getApiTransactionLineItemsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: TransactionLineItemSchema,
})

export const deleteApiTransactionLineItemsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
})

export const getApiTransactionsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    as_of_date_end: z.iso.date().exactOptional(),
    as_of_date_start: z.iso.date().exactOptional(),
    counterparty_id: z.uuid().exactOptional(),
    description: z.string().exactOptional(),
    direction: z.string().exactOptional(),
    internal_account_id: z.uuid().exactOptional(),
    payment_type: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    posted: z.stringbool().exactOptional(),
    vendor_id: z.string().exactOptional(),
    virtual_account_id: z.uuid().exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(TransactionSchema),
})

export const postApiTransactionsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: TransactionCreateRequestSchema,
  response: TransactionSchema,
})

export const getApiTransactionsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: TransactionSchema,
})

export const deleteApiTransactionsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const patchApiTransactionsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: TransactionUpdateRequestSchema,
  response: TransactionSchema,
})

export const getApiTransactionsTransactionIdLineItemsHandler = defineHandler({
  param: z.object({ transaction_id: z.uuid() }),
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    type: z.enum(['originating', 'receiving']).nullable().exactOptional(),
  }),
  response: z.array(TransactionLineItemSchema),
})

export const getApiValidationsRoutingNumbersHandler = defineHandler({
  query: z.object({
    routing_number: z.string(),
    routing_number_type: z.enum([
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
    ]),
  }),
  response: RoutingNumberLookupRequestSchema,
})

export const getApiVirtualAccountSettingsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    external_id: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(VirtualAccountSettingSchema),
})

export const postApiVirtualAccountSettingsHandler = defineHandler({
  json: VirtualAccountSettingCreateRequestSchema,
  response: VirtualAccountSettingSchema,
})

export const getApiVirtualAccountsHandler = defineHandler({
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    counterparty_id: z.uuid().exactOptional(),
    external_id: z.string().exactOptional(),
    internal_account_id: z.uuid().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
  }),
  response: z.array(VirtualAccountSchema),
})

export const postApiVirtualAccountsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: VirtualAccountCreateRequestSchema,
  response: VirtualAccountSchema,
})

export const getApiVirtualAccountsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: VirtualAccountSchema,
})

export const deleteApiVirtualAccountsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: VirtualAccountSchema,
})

export const patchApiVirtualAccountsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: VirtualAccountUpdateRequestSchema,
  response: VirtualAccountSchema,
})

export const getApiAccountsTypeAccountIdAccountDetailsHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), accounts_type: AccountsTypeSchema }),
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(AccountDetailSchema),
})

export const postApiAccountsTypeAccountIdAccountDetailsHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), accounts_type: z.literal('external_accounts') }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: AccountDetailCreateRequestSchema,
  response: AccountDetailSchema,
})

export const getApiAccountsTypeAccountIdAccountDetailsIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), accounts_type: AccountsTypeSchema, id: z.uuid() }),
  response: AccountDetailSchema,
})

export const deleteApiAccountsTypeAccountIdAccountDetailsIdHandler = defineHandler({
  param: z.object({
    account_id: z.uuid(),
    accounts_type: z.literal('external_accounts'),
    id: z.uuid(),
  }),
})

export const getApiAccountsTypeAccountIdRoutingDetailsHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), accounts_type: AccountsTypeSchema }),
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(RoutingDetailSchema),
})

export const postApiAccountsTypeAccountIdRoutingDetailsHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), accounts_type: z.literal('external_accounts') }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: RoutingDetailCreateRequestSchema,
  response: RoutingDetailSchema,
})

export const getApiAccountsTypeAccountIdRoutingDetailsIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), accounts_type: AccountsTypeSchema, id: z.uuid() }),
  response: RoutingDetailSchema,
})

export const deleteApiAccountsTypeAccountIdRoutingDetailsIdHandler = defineHandler({
  param: z.object({
    account_id: z.uuid(),
    accounts_type: z.literal('external_accounts'),
    id: z.uuid(),
  }),
})

export const getApiDocumentableTypeDocumentableIdDocumentsHandler = defineHandler({
  param: z.object({
    documentable_id: z.uuid(),
    documentable_type: z.enum([
      'connections',
      'counterparties',
      'expected_payments',
      'identifications',
      'incoming_payment_details',
      'internal_accounts',
      'legal_entities',
      'payment_orders',
      'returns',
      'transactions',
    ]),
  }),
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    document_type: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(DocumentSchema),
})

export const postApiDocumentableTypeDocumentableIdDocumentsHandler = defineHandler({
  param: z.object({
    documentable_id: z.uuid(),
    documentable_type: z.enum([
      'connections',
      'counterparties',
      'expected_payments',
      'identifications',
      'incoming_payment_details',
      'internal_accounts',
      'legal_entities',
      'payment_orders',
      'returns',
      'transactions',
    ]),
  }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  form: LegacyDocumentCreateRequestSchema,
  response: DocumentSchema,
})

export const getApiDocumentableTypeDocumentableIdDocumentsIdHandler = defineHandler({
  param: z.object({
    documentable_id: z.uuid(),
    documentable_type: z.enum([
      'connections',
      'counterparties',
      'expected_payments',
      'identifications',
      'incoming_payment_details',
      'internal_accounts',
      'legal_entities',
      'payment_orders',
      'returns',
      'transactions',
    ]),
    id: z.uuid(),
  }),
  response: DocumentSchema,
})

export const getApiDocumentableTypeDocumentableIdDocumentsIdDownloadHandler = defineHandler({
  param: z.object({
    documentable_id: z.uuid(),
    documentable_type: z.enum([
      'connections',
      'counterparties',
      'expected_payments',
      'identifications',
      'incoming_payment_details',
      'internal_accounts',
      'legal_entities',
      'payment_orders',
      'returns',
      'transactions',
    ]),
    id: z.uuid(),
  }),
})

export const getApiItemizableTypeItemizableIdLineItemsHandler = defineHandler({
  param: z.object({
    itemizable_id: z.uuid(),
    itemizable_type: z.enum(['expected_payments', 'payment_orders']),
  }),
  query: z.object({
    after_cursor: z.string().nullable().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(LineItemSchema),
})

export const getApiItemizableTypeItemizableIdLineItemsIdHandler = defineHandler({
  param: z.object({
    id: z.uuid(),
    itemizable_id: z.uuid(),
    itemizable_type: z.enum(['expected_payments', 'payment_orders']),
  }),
  response: LineItemSchema,
})

export const patchApiItemizableTypeItemizableIdLineItemsIdHandler = defineHandler({
  param: z.object({
    id: z.uuid(),
    itemizable_id: z.uuid(),
    itemizable_type: z.enum(['expected_payments', 'payment_orders']),
  }),
  json: LineItemUpdateRequestSchema,
  response: LineItemSchema,
})
