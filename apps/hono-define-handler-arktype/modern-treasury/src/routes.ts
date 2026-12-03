import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AccountCapabilitySchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  direction: type("'credit' | 'debit'").describe(
    'One of `debit` or `credit`. Indicates the direction of money movement this capability is responsible for.',
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  identifier: type('string | null').describe(
    'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  payment_type: type
    .enumerated(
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
    )
    .describe('Indicates the the type of payment this capability is responsible for originating.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'delete',
})
  .narrow((data) => Object.keys(data).length >= 9)
  .narrow((data) => Object.keys(data).length <= 9)

export type AccountCapability = typeof AccountCapabilitySchema.infer

export const AccountCapabilityUpdateRequestSchema = type({
  identifier: type('string').describe(
    'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
  ),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .narrow((data) => Object.keys(data).length <= 1)

export type AccountCapabilityUpdateRequest = typeof AccountCapabilityUpdateRequestSchema.infer

export const AccountCollectionFlowSchema = type({
  'client_token?': type('string').describe(
    'The client token of the account collection flow.  This token can be used to embed account collection in your client-side application.',
  ),
  counterparty_id: type('string.uuid').describe(
    'The ID of a counterparty. An external account created with this flow will be associated with this counterparty.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'external_account_id?': type('string.uuid | null').describe(
    'If present, the ID of the external account created using this flow.',
  ),
  'id?': 'string.uuid',
  'live_mode?': type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  'object?': 'string',
  payment_types: type(
    type("'ach' | 'wire'").describe(
      'An account created with this flow will support payments of one of these types.',
    ),
  ).array(),
  'receiving_countries?': type(
    type
      .enumerated(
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
      )
      .describe(
        'An account created with this flow will support wires from the US to these countries.',
      ),
  ).array(),
  'status?': type("'cancelled' | 'completed' | 'expired' | 'pending'").describe(
    'The current status of the account collection flow. One of `pending`, `completed`, `expired`, or `cancelled`.',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 10)

export type AccountCollectionFlow = typeof AccountCollectionFlowSchema.infer

export const AccountCollectionFlowCreateRequestSchema = type({
  counterparty_id: type('string.uuid').describe('Required.'),
  payment_types: type(
    type('string').describe('Required. At least one of `ach`, `wire` or `check`.'),
  ).array(),
  'receiving_countries?': type(
    type
      .enumerated(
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
      )
      .describe('Optional. Array of 3-digit ISO country codes.'),
  ).array(),
})

export type AccountCollectionFlowCreateRequest =
  typeof AccountCollectionFlowCreateRequestSchema.infer

export const AccountCollectionFlowUpdateRequestSchema = type({
  status: type("'cancelled'").describe(
    'Required. The updated status of the account collection flow. Can only be used to mark a flow as `cancelled`.',
  ),
})

export type AccountCollectionFlowUpdateRequest =
  typeof AccountCollectionFlowUpdateRequestSchema.infer

export const AccountDetailSchema = type({
  'account_number?': type('string').describe('The account number for the bank account.'),
  account_number_safe: type('string').describe('The last 4 digits of the account_number.'),
  account_number_type: type(
    "'arbitrum_address' | 'au_number' | 'avalanche_address' | 'base_address' | 'card_token' | 'clabe' | 'ethereum_address' | 'hk_number' | 'iban' | 'id_number' | 'nz_number' | 'other' | 'polygon_address' | 'sg_number' | 'solana_address'",
  ).describe(
    'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 8)
  .narrow((data) => Object.keys(data).length <= 9)

export type AccountDetail = typeof AccountDetailSchema.infer

export const AccountDetailCreateRequestSchema = type({
  account_number: type('string').describe('The account number for the bank account.'),
  'account_number_type?': type(
    "'arbitrum_address' | 'au_number' | 'avalanche_address' | 'base_address' | 'card_token' | 'clabe' | 'ethereum_address' | 'hk_number' | 'iban' | 'id_number' | 'nz_number' | 'other' | 'polygon_address' | 'sg_number' | 'solana_address'",
  ).describe(
    'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
  ),
})

export type AccountDetailCreateRequest = typeof AccountDetailCreateRequestSchema.infer

export const AccountingSchema = type({
  'account_id?': type('string.uuid | null').describe(
    'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
  ),
  'class_id?': type('string.uuid | null').describe(
    'The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected.',
  ),
})

export type Accounting = typeof AccountingSchema.infer

export const AccountsTypeSchema = type("'external_accounts' | 'internal_accounts'")

export type AccountsType = typeof AccountsTypeSchema.infer

export const AddressSchema = type(
  type({
    country: type('string | null').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    id: 'string.uuid',
    line1: 'string | null',
    line2: 'string | null',
    live_mode: type('boolean').describe(
      'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    ),
    locality: type('string | null').describe(
      'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
    ),
    object: 'string',
    postal_code: type('string | null').describe('The postal code of the address.'),
    region: type('string | null').describe(
      'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
    ),
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    '+': 'reject',
  }).narrow((data) => Object.keys(data).length >= 11),
).or('null')

export type Address = typeof AddressSchema.infer

export const AddressRequestSchema = type({
  'country?': type('string | null').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
  'line1?': 'string | null',
  'line2?': 'string | null',
  'locality?': type('string | null').describe(
    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
  ),
  'postal_code?': type('string | null').describe('The postal code of the address.'),
  'region?': type('string | null').describe(
    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
  ),
})

export type AddressRequest = typeof AddressRequestSchema.infer

export const AlertConditionSchema = type({
  field: type('string').describe(
    'One of `available_balance_amount`, `pending_balance_amount`, `posted_balance_amount`, `ledger_account_lock_version`.',
  ),
  operator: type('string').describe(
    'A logical operator to compare the `field` against the `value`. One of `less_than`, `less_than_or_equals`, `equals`, `greater_than_or_equals`, `greater_than`.',
  ),
  value: type('number.integer').describe(
    "The monitor's `current_ledger_account_balance_state.triggered` will be `true` when comparing the `field` to this integer value using the `operator` is logically true.",
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 3)

export type AlertCondition = typeof AlertConditionSchema.infer

export const AlertConditionCreateRequestSchema = type({
  field: type('string').describe(
    'One of `available_balance_amount`, `pending_balance_amount`, `posted_balance_amount`, `ledger_account_lock_version`.',
  ),
  operator: type('string').describe(
    'A logical operator to compare the `field` against the `value`. One of `less_than`, `less_than_or_equals`, `equals`, `greater_than_or_equals`, `greater_than`.',
  ),
  value: type('number.integer').describe(
    "The monitor's `current_ledger_account_balance_state.triggered` will be `true` when comparing the `field` to this integer value using the `operator` is logically true.",
  ),
})

export type AlertConditionCreateRequest = typeof AlertConditionCreateRequestSchema.infer

export const AsyncResponseSchema = type({
  id: 'string.uuid',
  object: 'string',
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 2)

export type AsyncResponse = typeof AsyncResponseSchema.infer

export const CurrencySchema = type
  .enumerated(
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
  )
  .describe('Three-letter ISO currency code.')

export type Currency = typeof CurrencySchema.infer

export const BalanceSchema = type({
  amount: type('number.integer').describe('The balance amount.'),
  amount_string: type('string').describe(
    'The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
  ),
  as_of_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date on which the balance became true for the account.'),
  as_of_time: type(
    type(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/),
  )
    .or('null')
    .describe('The time on which the balance became true for the account.'),
  balance_type: type(
    "'closing_available' | 'closing_ledger' | 'closing_pending_inflows' | 'closing_pending_outflows' | 'current_available' | 'current_ledger' | 'current_pending_inflows' | 'current_pending_outflows' | 'opening_available' | 'opening_available_next_business_day' | 'opening_ledger' | 'other' | 'previously_closed_book'",
  ).describe(
    "The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  currency: CurrencySchema.describe('The currency of the balance.'),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  value_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date on which the balance becomes available.'),
  vendor_code: type('string').describe(
    'The code used by the bank when reporting this specific balance.',
  ),
  vendor_code_type: type('string | null').describe(
    'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`.',
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 14)

export type Balance = typeof BalanceSchema.infer

export const BalanceCreateRequestSchema = type({
  'amount?': type('number.integer').describe('The balance amount.'),
  'amount_string?': type('string').describe(
    'The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
  ),
  balance_type: type(
    "'closing_available' | 'closing_ledger' | 'closing_pending_inflows' | 'closing_pending_outflows' | 'current_available' | 'current_ledger' | 'current_pending_inflows' | 'current_pending_outflows' | 'opening_available' | 'opening_available_next_business_day' | 'opening_ledger' | 'other' | 'previously_closed_book'",
  ).describe(
    "The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`.",
  ),
  vendor_code: type('string').describe(
    'The code used by the bank when reporting this specific balance.',
  ),
  vendor_code_type: type('string | null').describe(
    'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`.',
  ),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 3)
  .describe('At least one of "amount" or "amount_string" is required.')

export type BalanceCreateRequest = typeof BalanceCreateRequestSchema.infer

export const BalanceReportSchema = type({
  as_of_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the balance report in local time.'),
  as_of_time: type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe('The time (24-hour clock) of the balance report in local time.'),
  balance_report_type: type("'intraday' | 'other' | 'previous_day' | 'real_time'").describe(
    'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
  ),
  balances: type(BalanceSchema).array().describe('An array of `Balance` objects.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  internal_account_id: type('string.uuid').describe(
    "The ID of one of your organization's Internal Accounts.",
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 10)

export type BalanceReport = typeof BalanceReportSchema.infer

export const BalanceReportCreateRequestSchema = type({
  as_of_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the balance report in local time.'),
  as_of_time: type('string').describe(
    'The time (24-hour clock) of the balance report in local time.',
  ),
  balance_report_type: type("'intraday' | 'other' | 'previous_day' | 'real_time'").describe(
    'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
  ),
  balances: type(BalanceCreateRequestSchema).array().describe('An array of `Balance` objects.'),
})

export type BalanceReportCreateRequest = typeof BalanceReportCreateRequestSchema.infer

export const BulkErrorSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  request_errors: type(
    type({ 'code?': 'string', 'message?': 'string', 'parameter?': 'string' }),
  ).array(),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 6)

export type BulkError = typeof BulkErrorSchema.infer

export const BulkRequestSchema = type({
  action_type: type("'create' | 'update' | 'delete'").describe('One of create, or update.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  failed_result_count: type('number.integer').describe(
    'Total number of failed bulk results so far for this request',
  ),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  resource_type: type(
    "'payment_order' | 'ledger_account' | 'ledger_transaction' | 'expected_payment' | 'transaction' | 'transaction_line_item'",
  ).describe('One of payment_order, expected_payment, or ledger_transaction.'),
  status: type("'pending' | 'processing' | 'completed'").describe(
    'One of pending, processing, or completed.',
  ),
  success_result_count: type('number.integer').describe(
    'Total number of successful bulk results so far for this request',
  ),
  total_resource_count: type('number.integer').describe(
    'Total number of items in the `resources` array. Once a bulk request is completed, `success_result_count` + `failed_result_count` will be equal to `total_result_count`.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 12)

export type BulkRequest = typeof BulkRequestSchema.infer

export const LedgerEntryCreateRequestSchema = type({
  'amount?': type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
  ),
  'amount_string?': type('string').describe(
    'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
  ),
  'available_balance_amount?': type(type({ '[string]': 'number.integer' }))
    .or('null')
    .describe(
      'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
    ),
  direction: type("'credit' | 'debit'").describe(
    "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
  ),
  'effective_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
  ),
  ledger_account_id: type('string.uuid').describe(
    'The ledger account that this ledger entry is associated with.',
  ),
  'lock_version?': type('number.integer | null').describe(
    'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'pending_balance_amount?': type(type({ '[string]': 'number.integer' }))
    .or('null')
    .describe(
      'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
    ),
  'posted_balance_amount?': type(type({ '[string]': 'number.integer' }))
    .or('null')
    .describe(
      'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
    ),
  'show_resulting_ledger_account_balances?': type('boolean | null').describe(
    'If true, response will include the balance of the associated ledger account for the entry.',
  ),
}).describe('At least one of "amount" or "amount_string" is required.')

export type LedgerEntryCreateRequest = typeof LedgerEntryCreateRequestSchema.infer

export const LedgerTransactionCreateRequestSchema = type({
  'description?': type('string | null').describe('An optional description for internal use.'),
  'effective_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
  ),
  'effective_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
  ),
  'external_id?': type('string').describe(
    'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
  ),
  ledger_entries: type(LedgerEntryCreateRequestSchema)
    .array()
    .describe('An array of ledger entry objects.'),
  'ledgerable_id?': type('string.uuid').describe(
    'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
  ),
  'ledgerable_type?': type(
    "'expected_payment' | 'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal'",
  ).describe(
    'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'status?': type("'archived' | 'pending' | 'posted'").describe(
    'To post a ledger transaction at creation, use `posted`.',
  ),
})

export type LedgerTransactionCreateRequest = typeof LedgerTransactionCreateRequestSchema.infer

export const LineItemRequestSchema = type({
  'accounting_category_id?': type('string | null').describe(
    'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
  ),
  amount: type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  'description?': type('string | null').describe('A free-form description of the line item.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
})

export type LineItemRequest = typeof LineItemRequestSchema.infer

export const ExternalAccountTypeSchema = type(
  "'cash' | 'checking' | 'general_ledger' | 'hosted_wallet' | 'loan' | 'non_resident' | 'other' | 'overdraft' | 'savings' | 'self_hosted_wallet'",
).describe('Can be `checking`, `savings` or `other`.')

export type ExternalAccountType = typeof ExternalAccountTypeSchema.infer

export const ContactDetailCreateRequestSchema = type({
  'contact_identifier?': 'string',
  'contact_identifier_type?': "'email' | 'phone_number' | 'website'",
})

export type ContactDetailCreateRequest = typeof ContactDetailCreateRequestSchema.infer

export const LedgerAccountCreateRequestSchema = type({
  currency: type('string').describe('The currency of the ledger account.'),
  'currency_exponent?': type('number.integer | null').describe(
    'The currency exponent of the ledger account.',
  ),
  'description?': type('string | null').describe('The description of the ledger account.'),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'ledger_account_category_ids?': type('string.uuid[]').describe(
    'The array of ledger account category ids that this ledger account should be a child of.',
  ),
  ledger_id: type('string.uuid').describe('The id of the ledger that this account belongs to.'),
  'ledgerable_id?': type('string.uuid').describe(
    'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
  ),
  'ledgerable_type?': type("'external_account' | 'internal_account' | 'virtual_account'").describe(
    'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string').describe('The name of the ledger account.'),
  normal_balance: type("'credit' | 'debit'").describe('The normal balance of the ledger account.'),
})

export type LedgerAccountCreateRequest = typeof LedgerAccountCreateRequestSchema.infer

export const PaymentOrderSubtypeSchema = type(
  type.enumerated(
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
  ),
)
  .or('null')
  .describe(
    'An additional layer of classification for the type of payment order you are doing. This field is only used for `ach` payment orders currently. For `ach`  payment orders, the `subtype`  represents the SEC code. We currently support `CCD`, `PPD`, `IAT`, `CTX`, `WEB`, `CIE`, and `TEL`.',
  )

export type PaymentOrderSubtype = typeof PaymentOrderSubtypeSchema.infer

export const PaymentOrderTypeSchema = type
  .enumerated(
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
  )
  .describe(
    'One of `ach`, `se_bankgirot`, `eft`, `wire`, `check`, `book`, `rtp`, `sepa`, `bacs`, `au_becs`, `neft`, `nics`, `nz_national_clearing_code`, `sic`, `zengin`.',
  )

export type PaymentOrderType = typeof PaymentOrderTypeSchema.infer

export const PaymentOrderAsyncCreateRequestSchema = type({
  'accounting?': AccountingSchema,
  'accounting_category_id?': type('string.uuid | null').describe(
    'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
  ),
  'accounting_ledger_class_id?': type('string.uuid | null').describe(
    'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
  ),
  amount: type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
  ),
  'charge_bearer?': type("'shared' | 'sender' | 'receiver' | null").describe(
    'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
  ),
  'currency?': CurrencySchema.describe('Defaults to the currency of the originating account.'),
  'description?': type('string | null').describe('An optional description for internal use.'),
  direction: type("'credit' | 'debit'").describe(
    "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
  ),
  'effective_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
  ),
  'end_to_end_id?': type('string | null').describe(
    'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
  ),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('RFP payments require an expires_at. This value must be past the effective_date.'),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'fallback_type?': type("'ach'").describe(
    'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
  ),
  'foreign_exchange_contract?': type('string | null').describe(
    'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
  ),
  'foreign_exchange_indicator?': type("'fixed_to_variable' | 'variable_to_fixed' | null").describe(
    'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
  ),
  'ledger_transaction?': LedgerTransactionCreateRequestSchema.describe(
    'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
  ),
  'ledger_transaction_id?': type('string.uuid').describe(
    'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
  ),
  'line_items?': type(LineItemRequestSchema)
    .array()
    .describe('An array of line items that must sum up to the amount of the payment order.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'nsf_protected?': type('boolean').describe(
    'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
  ),
  originating_account_id: type('string.uuid').describe(
    "The ID of one of your organization's internal accounts.",
  ),
  'originating_party_address?': type(
    type({
      'country?': type('string | null').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      'line1?': 'string | null',
      'line2?': 'string | null',
      'locality?': type('string | null').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      'postal_code?': type('string | null').describe('The postal code of the address.'),
      'region?': type('string | null').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
    ),
  'originating_party_name?': type('string | null').describe(
    "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
  ),
  'originating_secondary_party_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
    ),
  )
    .or('null')
    .describe(
      "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
    ),
  'priority?': type("'high' | 'normal'").describe(
    'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
  ),
  'process_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
    ),
  'purpose?': type('string | null').describe(
    'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
  ),
  'receiving_account?': type({
    'account_details?': type(
      type({
        account_number: 'string',
        'account_number_type?':
          "'arbitrum_address' | 'au_number' | 'avalanche_address' | 'base_address' | 'card_token' | 'clabe' | 'ethereum_address' | 'hk_number' | 'iban' | 'id_number' | 'nz_number' | 'other' | 'polygon_address' | 'sg_number' | 'solana_address'",
      }),
    ).array(),
    'account_type?': ExternalAccountTypeSchema,
    'contact_details?': type(ContactDetailCreateRequestSchema).array(),
    'external_id?': type('string | null').describe(
      'An optional user-defined 180 character unique identifier.',
    ),
    'ledger_account?': LedgerAccountCreateRequestSchema.describe(
      'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
    ),
    'metadata?': type({ '[string]': 'string' }).describe(
      'Additional data represented as key-value pairs. Both the key and value must be strings.',
    ),
    'name?': type('string | null').describe(
      "A nickname for the external account. This is only for internal usage and won't affect any payments",
    ),
    'party_address?': AddressRequestSchema.describe('Required if receiving wire payments.'),
    'party_identifier?': 'string',
    'party_name?': type('string').describe(
      "If this value isn't provided, it will be inherited from the counterparty's name.",
    ),
    'party_type?': type("'business' | 'individual' | null").describe(
      'Either `individual` or `business`.',
    ),
    'plaid_processor_token?': type('string').describe(
      "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
    ),
    'routing_details?': type(
      type({
        'payment_type?': type.enumerated(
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
        ),
        routing_number: 'string',
        routing_number_type: type.enumerated(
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
        ),
      }),
    ).array(),
  }).describe(
    'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
  ),
  'receiving_account_id?': type('string.uuid').describe(
    'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
  ),
  'reconciliation_status?': type(
    "'unreconciled' | 'tentatively_reconciled' | 'reconciled'",
  ).describe('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
  'remittance_information?': type('string | null').describe(
    'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
  ),
  'send_remittance_advice?': type('boolean | null').describe(
    'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
  ),
  'statement_descriptor?': type('string | null').describe(
    "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
  ),
  'subtype?': PaymentOrderSubtypeSchema,
  'transaction_monitoring_enabled?': type('boolean').describe(
    'A flag that determines whether a payment order should go through transaction monitoring.',
  ),
  type: PaymentOrderTypeSchema,
  'ultimate_originating_account_id?': type('string.uuid').describe(
    'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
  ),
  'ultimate_originating_party_address?': type(
    type({
      'country?': type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      'line1?': 'string',
      'line2?': 'string',
      'locality?': type('string').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      'postal_code?': type('string').describe('The postal code of the address.'),
      'region?': type('string').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe('Address of the ultimate originator of the payment order.'),
  'ultimate_originating_party_identifier?': type('string | null').describe(
    'Identifier of the ultimate originator of the payment order.',
  ),
  'ultimate_originating_party_name?': type('string | null').describe(
    'Name of the ultimate originator of the payment order.',
  ),
  'ultimate_receiving_party_identifier?': type('string | null').describe(
    'Identifier of the ultimate funds recipient.',
  ),
  'ultimate_receiving_party_name?': type('string | null').describe(
    'Name of the ultimate funds recipient.',
  ),
  'vendor_attributes?': type('unknown').describe(
    'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
  ),
})

export type PaymentOrderAsyncCreateRequest = typeof PaymentOrderAsyncCreateRequestSchema.infer

export const ReconciliationRuleVariableSchema = type({
  amount_lower_bound: type('number.integer').describe(
    "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  amount_upper_bound: type('number.integer').describe(
    "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  'counterparty_id?': type('string.uuid | null').describe(
    'The ID of the counterparty you expect for this payment',
  ),
  'currency?': CurrencySchema.describe(
    'Must conform to ISO 4217. Defaults to the currency of the internal account',
  ),
  'custom_identifiers?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('A hash of custom identifiers for this payment'),
  'date_lower_bound?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The earliest date the payment may come in. Format is yyyy-mm-dd'),
  'date_upper_bound?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The latest date the payment may come in. Format is yyyy-mm-dd'),
  direction: type("'credit' | 'debit'").describe(
    'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
  ),
  internal_account_id: type('string.uuid').describe(
    'The ID of the Internal Account for the expected payment',
  ),
  'type?': type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe('One of ach, au_becs, bacs, book, check, eft, rtp, sepa, wire'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 10)

export type ReconciliationRuleVariable = typeof ReconciliationRuleVariableSchema.infer

export const ExpectedPaymentTypeSchema = type(
  type.enumerated(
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
  ),
)
  .or('null')
  .describe('One of: ach, au_becs, bacs, book, check, eft, rtp, sepa, wire.')

export type ExpectedPaymentType = typeof ExpectedPaymentTypeSchema.infer

export const ExpectedPaymentCreateRequestSchema = type({
  'amount_lower_bound?': type('number.integer | null').describe(
    "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  'amount_reconciled?': type('number.integer | null').describe(
    "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  'amount_reconciled_direction?': type("'credit' | 'debit' | null").describe(
    'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
  ),
  'amount_unreconciled?': type('number.integer | null').describe(
    "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  'amount_unreconciled_direction?': type("'credit' | 'debit' | null").describe(
    'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
  ),
  'amount_upper_bound?': type('number.integer | null').describe(
    "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  'counterparty_id?': type('string.uuid | null').describe(
    'The ID of the counterparty you expect for this payment.',
  ),
  'currency?': type(
    CurrencySchema.describe(
      'Must conform to ISO 4217. Defaults to the currency of the internal account.',
    ),
  ).or('null'),
  'date_lower_bound?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The earliest date the payment may come in. Format: yyyy-mm-dd'),
  'date_upper_bound?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The latest date the payment may come in. Format: yyyy-mm-dd'),
  'description?': type('string | null').describe('An optional description for internal use.'),
  'direction?': type("'credit' | 'debit' | null").describe(
    'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
  ),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'internal_account_id?': type('string.uuid | null').describe(
    'The ID of the Internal Account for the expected payment.',
  ),
  'ledger_transaction?': LedgerTransactionCreateRequestSchema.describe(
    'Specifies a ledger transaction object that will be created with the expected payment. If the ledger transaction cannot be created, then the expected payment creation will fail. The resulting ledger transaction will mirror the status of the expected payment.',
  ),
  'ledger_transaction_id?': type('string.uuid').describe(
    'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon expected payment creation. Once the expected payment is created, the status of the ledger transaction tracks the expected payment automatically.',
  ),
  'line_items?': type(LineItemRequestSchema).array(),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'reconciliation_filters?': type(type({}))
    .or('null')
    .describe('The reconciliation filters you have for this payment.'),
  'reconciliation_groups?': type(type({}))
    .or('null')
    .describe('The reconciliation groups you have for this payment.'),
  'reconciliation_rule_variables?': type(ReconciliationRuleVariableSchema)
    .array()
    .describe('An array of reconciliation rule variables for this payment.'),
  'remittance_information?': type('string | null').describe(
    'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
  ),
  'statement_descriptor?': type('string | null').describe(
    'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
  ),
  'type?': ExpectedPaymentTypeSchema,
})

export type ExpectedPaymentCreateRequest = typeof ExpectedPaymentCreateRequestSchema.infer

export const TransactionCreateRequestSchema = type({
  'amount?': type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  'amount_string?': type('string').describe(
    'The transaction amount as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
  ),
  as_of_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date on which the transaction occurred.'),
  direction: type('string').describe('Either `credit` or `debit`.'),
  internal_account_id: type('string.uuid').describe('The ID of the relevant Internal Account.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'posted?': type('boolean').describe(
    'This field will be `true` if the transaction has posted to the account.',
  ),
  'type?': type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe(
      'The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`.',
    ),
  vendor_code: type('string | null').describe(
    "When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code.",
  ),
  vendor_code_type: type('string | null').describe(
    'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others.',
  ),
  'vendor_customer_id?': type('string | null').describe(
    'An identifier given to this transaction by the bank, often `null`.',
  ),
  'vendor_description?': type('string | null').describe(
    'The transaction detail text that often appears in on your bank statement and in your banking portal.',
  ),
}).describe('At least one of "amount" or "amount_string" is required.')

export type TransactionCreateRequest = typeof TransactionCreateRequestSchema.infer

export const PaymentOrderUpdateRequestSchema = type({
  'accounting?': AccountingSchema,
  'accounting_category_id?': type('string.uuid | null').describe(
    'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
  ),
  'accounting_ledger_class_id?': type('string.uuid | null').describe(
    'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
  ),
  'amount?': type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
  ),
  'charge_bearer?': type("'shared' | 'sender' | 'receiver' | null").describe(
    'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
  ),
  'counterparty_id?': type('string.uuid | null').describe(
    'Required when receiving_account_id is passed the ID of an external account.',
  ),
  'currency?': CurrencySchema.describe('Defaults to the currency of the originating account.'),
  'description?': type('string | null').describe('An optional description for internal use.'),
  'direction?': type("'credit' | 'debit'").describe(
    "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
  ),
  'effective_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
  ),
  'end_to_end_id?': type('string | null').describe(
    'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
  ),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('RFP payments require an expires_at. This value must be past the effective_date.'),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'fallback_type?': type("'ach'").describe(
    'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
  ),
  'foreign_exchange_contract?': type('string | null').describe(
    'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
  ),
  'foreign_exchange_indicator?': type("'fixed_to_variable' | 'variable_to_fixed' | null").describe(
    'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
  ),
  'line_items?': type(LineItemRequestSchema)
    .array()
    .describe('An array of line items that must sum up to the amount of the payment order.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'nsf_protected?': type('boolean').describe(
    'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
  ),
  'originating_account_id?': type('string.uuid').describe(
    "The ID of one of your organization's internal accounts.",
  ),
  'originating_party_address?': type(
    type({
      'country?': type('string | null').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      'line1?': 'string | null',
      'line2?': 'string | null',
      'locality?': type('string | null').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      'postal_code?': type('string | null').describe('The postal code of the address.'),
      'region?': type('string | null').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
    ),
  'originating_party_name?': type('string | null').describe(
    "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
  ),
  'originating_secondary_party_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
    ),
  )
    .or('null')
    .describe(
      "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
    ),
  'priority?': type("'high' | 'normal'").describe(
    'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
  ),
  'process_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
    ),
  'purpose?': type('string | null').describe(
    'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
  ),
  'receiving_account?': type({
    'account_details?': type(
      type({
        account_number: 'string',
        'account_number_type?':
          "'arbitrum_address' | 'au_number' | 'avalanche_address' | 'base_address' | 'card_token' | 'clabe' | 'ethereum_address' | 'hk_number' | 'iban' | 'id_number' | 'nz_number' | 'other' | 'polygon_address' | 'sg_number' | 'solana_address'",
      }),
    ).array(),
    'account_type?': ExternalAccountTypeSchema,
    'contact_details?': type(ContactDetailCreateRequestSchema).array(),
    'external_id?': type('string | null').describe(
      'An optional user-defined 180 character unique identifier.',
    ),
    'ledger_account?': LedgerAccountCreateRequestSchema.describe(
      'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
    ),
    'metadata?': type({ '[string]': 'string' }).describe(
      'Additional data represented as key-value pairs. Both the key and value must be strings.',
    ),
    'name?': type('string | null').describe(
      "A nickname for the external account. This is only for internal usage and won't affect any payments",
    ),
    'party_address?': AddressRequestSchema.describe('Required if receiving wire payments.'),
    'party_identifier?': 'string',
    'party_name?': type('string').describe(
      "If this value isn't provided, it will be inherited from the counterparty's name.",
    ),
    'party_type?': type("'business' | 'individual' | null").describe(
      'Either `individual` or `business`.',
    ),
    'plaid_processor_token?': type('string').describe(
      "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
    ),
    'routing_details?': type(
      type({
        'payment_type?': type.enumerated(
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
        ),
        routing_number: 'string',
        routing_number_type: type.enumerated(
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
        ),
      }),
    ).array(),
  }).describe(
    'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
  ),
  'receiving_account_id?': type('string.uuid').describe(
    'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
  ),
  'reconciliation_status?': type(
    "'unreconciled' | 'tentatively_reconciled' | 'reconciled'",
  ).describe('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
  'remittance_information?': type('string | null').describe(
    'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
  ),
  'send_remittance_advice?': type('boolean | null').describe(
    'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
  ),
  'statement_descriptor?': type('string | null').describe(
    "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
  ),
  'status?': type(
    "'approved' | 'cancelled' | 'completed' | 'denied' | 'failed' | 'held' | 'needs_approval' | 'pending' | 'processing' | 'returned' | 'reversed' | 'sent' | 'stopped'",
  ).describe(
    'To cancel a payment order, use `cancelled`. To redraft a returned payment order, use `approved`. To undo approval on a denied or approved payment order, use `needs_approval`.',
  ),
  'subtype?': PaymentOrderSubtypeSchema,
  'type?': PaymentOrderTypeSchema,
  'ultimate_originating_party_identifier?': type('string | null').describe(
    'This represents the identifier by which the person is known to the receiver when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
  ),
  'ultimate_originating_party_name?': type('string | null').describe(
    'This represents the name of the person that the payment is on behalf of when using the CIE subtype for ACH payments. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
  ),
  'ultimate_receiving_party_identifier?': type('string | null').describe(
    'This represents the name of the merchant that the payment is being sent to when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
  ),
  'ultimate_receiving_party_name?': type('string | null').describe(
    'This represents the identifier by which the merchant is known to the person initiating an ACH payment with CIE subtype. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
  ),
})

export type PaymentOrderUpdateRequest = typeof PaymentOrderUpdateRequestSchema.infer

export const ExpectedPaymentUpdateRequestSchema = type({
  'amount_lower_bound?': type('number.integer | null').describe(
    "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  'amount_reconciled?': type('number.integer | null').describe(
    "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  'amount_reconciled_direction?': type("'credit' | 'debit' | null").describe(
    'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
  ),
  'amount_unreconciled?': type('number.integer | null').describe(
    "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  'amount_unreconciled_direction?': type("'credit' | 'debit' | null").describe(
    'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
  ),
  'amount_upper_bound?': type('number.integer | null').describe(
    "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  'counterparty_id?': type('string.uuid | null').describe(
    'The ID of the counterparty you expect for this payment.',
  ),
  'currency?': type(
    CurrencySchema.describe(
      'Must conform to ISO 4217. Defaults to the currency of the internal account.',
    ),
  ).or('null'),
  'date_lower_bound?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The earliest date the payment may come in. Format: yyyy-mm-dd'),
  'date_upper_bound?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The latest date the payment may come in. Format: yyyy-mm-dd'),
  'description?': type('string | null').describe('An optional description for internal use.'),
  'direction?': type("'credit' | 'debit' | null").describe(
    'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
  ),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'internal_account_id?': type('string.uuid | null').describe(
    'The ID of the Internal Account for the expected payment.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'reconciliation_filters?': type(type({}))
    .or('null')
    .describe('The reconciliation filters you have for this payment.'),
  'reconciliation_groups?': type(type({}))
    .or('null')
    .describe('The reconciliation groups you have for this payment.'),
  'reconciliation_rule_variables?': type(ReconciliationRuleVariableSchema)
    .array()
    .describe('An array of reconciliation rule variables for this payment.'),
  'remittance_information?': type('string | null').describe(
    'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
  ),
  'statement_descriptor?': type('string | null').describe(
    'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
  ),
  'status?': type("'reconciled' | null").describe(
    "The Expected Payment's status can be updated from partially_reconciled to reconciled.",
  ),
  'type?': ExpectedPaymentTypeSchema,
})

export type ExpectedPaymentUpdateRequest = typeof ExpectedPaymentUpdateRequestSchema.infer

export const TransactionUpdateRequestSchema = type({
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
  ),
})

export type TransactionUpdateRequest = typeof TransactionUpdateRequestSchema.infer

export const LedgerTransactionUpdateRequestSchema = type({
  'description?': type('string | null').describe('An optional description for internal use.'),
  'effective_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
  ),
  'external_id?': type('string | null').describe(
    'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
  ),
  'ledger_entries?': type(LedgerEntryCreateRequestSchema)
    .array()
    .describe('An array of ledger entry objects.'),
  'ledgerable_id?': type('string.uuid').describe(
    'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
  ),
  'ledgerable_type?': type(
    "'expected_payment' | 'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal'",
  ).describe(
    'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'status?': type("'archived' | 'pending' | 'posted'").describe(
    'To post a ledger transaction at creation, use `posted`.',
  ),
})

export type LedgerTransactionUpdateRequest = typeof LedgerTransactionUpdateRequestSchema.infer

export const LedgerAccountUpdateRequestSchema = type({
  'description?': type('string | null').describe('The description of the ledger account.'),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'name?': type('string').describe('The name of the ledger account.'),
})

export type LedgerAccountUpdateRequest = typeof LedgerAccountUpdateRequestSchema.infer

export const BulkRequestCreateRequestSchema = type({
  action_type: type("'create' | 'update' | 'delete'").describe('One of create, or update.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  resource_type: type(
    "'payment_order' | 'ledger_account' | 'ledger_transaction' | 'expected_payment' | 'transaction' | 'transaction_line_item'",
  ).describe('One of payment_order, expected_payment, or ledger_transaction.'),
  resources: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(PaymentOrderAsyncCreateRequestSchema).or(
                        ExpectedPaymentCreateRequestSchema,
                      ),
                    ).or(LedgerTransactionCreateRequestSchema),
                  ).or(LedgerAccountCreateRequestSchema),
                ).or(TransactionCreateRequestSchema),
              ).or(type({ 'id?': 'string.uuid' })),
            ).or(type(PaymentOrderUpdateRequestSchema).and(type({ 'id?': 'string.uuid' }))),
          ).or(type(ExpectedPaymentUpdateRequestSchema).and(type({ 'id?': 'string.uuid' }))),
        ).or(type(TransactionUpdateRequestSchema).and(type({ 'id?': 'string.uuid' }))),
      ).or(type(LedgerTransactionUpdateRequestSchema).and(type({ 'id?': 'string.uuid' }))),
    ).or(type(LedgerAccountUpdateRequestSchema).and(type({ 'id?': 'string.uuid' }))),
  )
    .array()
    .describe(
      'An array of objects where each object contains the input params for a single `action_type` request on a `resource_type` resource',
    ),
})

export type BulkRequestCreateRequest = typeof BulkRequestCreateRequestSchema.infer

export const HoldSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  'live_mode?': type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  'metadata?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Additional metadata for the hold'),
  object: type("'hold'").describe('The type of object'),
  'reason?': type('string | null').describe('The reason for the hold'),
  'resolution?': type('string | null').describe('The resolution of the hold'),
  'resolved_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the hold was resolved'),
  status: type("'active' | 'resolved'").describe('The status of the hold'),
  target_id: type('string.uuid').describe('The ID of the target being held'),
  target_type: type("'payment_order'").describe('The type of target being held'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type Hold = typeof HoldSchema.infer

export const PaymentReferenceSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  reference_number: type('string').describe('The vendor reference number.'),
  reference_number_type: type
    .enumerated(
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
    )
    .describe('The type of the reference number. Referring to the vendor payment id.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 7)

export type PaymentReference = typeof PaymentReferenceSchema.infer

export const ReturnSchema = scope({
  CurrencySchema: CurrencySchema,
  PaymentReferenceSchema: PaymentReferenceSchema,
  ReturnSchema: [
    {
      'additional_information?': [
        'string | null',
        '@',
        'Some returns may include additional information from the bank. In these cases, this string will be present.',
      ],
      amount: [
        'number.integer',
        '@',
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ],
      code: type(
        type.enumerated(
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
        ),
      )
        .or('null')
        .describe('The return code. For ACH returns, this is the required ACH return code.'),
      corrections: [
        [
          {
            'account_number?': [
              'string | null',
              '@',
              'The updated account number that should replace the one originally used on the outgoing payment.',
            ],
            'company_id?': [
              'string | null',
              '@',
              'The updated company ID that should replace the one originally used on the outgoing payment.',
            ],
            'company_name?': [
              'string | null',
              '@',
              'The updated company name that should replace the one originally used on the outgoing payment.',
            ],
            'individual_identification_number?': [
              'string | null',
              '@',
              'The updated individual identification number that should replace the one originally used on the outgoing payment.',
            ],
            'routing_number?': [
              'string | null',
              '@',
              'The updated routing number that should replace the one originally used on the outgoing payment.',
            ],
            'transaction_code?': [
              'string | null',
              '@',
              'The updated account type code that should replace the one originally used on the outgoing payment.',
            ],
          },
          '|',
          'null',
        ],
        '@',
        'Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment.',
      ],
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      currency: ['CurrencySchema', '@', 'Currency that this transaction is denominated in.'],
      current_return: [
        'ReturnSchema | null',
        '@',
        "If the return's status is `returned`, this will include the return object's data that is returning this return.",
      ],
      'data?': [
        [{}, '|', 'null'],
        '@',
        'The raw data from the return file that we get from the bank.',
      ],
      date_of_death: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe(
          'If the return code is `R14` or `R15` this is the date the deceased counterparty passed away.',
        ),
      discarded_at: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      failure_reason: [
        'string | null',
        '@',
        'If an originating return failed to be processed by the bank, a description of the failure reason will be available.',
      ],
      id: 'string.uuid',
      internal_account_id: ['string.uuid | null', '@', 'The ID of the relevant Internal Account.'],
      ledger_transaction_id: [
        'string.uuid | null',
        '@',
        'The ID of the ledger transaction linked to the return.',
      ],
      live_mode: [
        'boolean',
        '@',
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ],
      object: 'string',
      reason: [
        'string | null',
        '@',
        'Often the bank will provide an explanation for the return, which is a short human readable string.',
      ],
      reconciliation_status: [
        "'unreconciled' | 'tentatively_reconciled' | 'reconciled'",
        '@',
        'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
      ],
      reference_numbers: [
        'PaymentReferenceSchema[]',
        '@',
        'An array of Payment Reference objects.',
      ],
      returnable_id: ['string.uuid | null', '@', 'The ID of the object being returned or `null`.'],
      returnable_type: [
        "'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal' | null",
        '@',
        'The type of object being returned or `null`.',
      ],
      role: [
        "'originating' | 'receiving'",
        '@',
        'The role of the return, can be `originating` or `receiving`.',
      ],
      status: [
        "'cancelled' | 'completed' | 'failed' | 'pending' | 'processing' | 'returned' | 'sent'",
        '@',
        'The current status of the return.',
      ],
      transaction_id: ['string.uuid | null', '@', 'The ID of the relevant Transaction or `null`.'],
      transaction_line_item_id: [
        'string.uuid | null',
        '@',
        'The ID of the relevant Transaction Line Item or `null`.',
      ],
      type: type
        .enumerated(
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
        )
        .describe(
          'The type of return. Can be one of: `ach`, `ach_noc`, `au_becs`, `bacs`, `eft`, `manual`, `paper_item`, `wire`.',
        ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    },
    ':',
    (data) => Object.keys(data).length >= 25,
  ],
}).export().ReturnSchema

export type Return = typeof ReturnSchema.infer

export const ForeignExchangeRateSchema = type({
  base_amount: type('number.integer').describe(
    'Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount.',
  ),
  base_currency: CurrencySchema.describe('Currency to convert, often called the "sell" currency.'),
  exponent: type('number.integer').describe(
    'The exponent component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`).',
  ),
  rate_string: type('string').describe('A string representation of the rate.'),
  target_amount: type('number.integer').describe(
    'Amount in the lowest denomination of the `target_currency`, often called the "buy" amount.',
  ),
  target_currency: CurrencySchema.describe(
    'Currency to convert the `base_currency` to, often called the "buy" currency.',
  ),
  value: type('number.integer').describe(
    'The whole number component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`).',
  ),
  '+': 'reject',
})

export type ForeignExchangeRate = typeof ForeignExchangeRateSchema.infer

export const ContactDetailSchema = type({
  contact_identifier: 'string',
  contact_identifier_type: "'email' | 'phone_number' | 'website'",
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 8)

export type ContactDetail = typeof ContactDetailSchema.infer

export const RoutingDetailSchema = type({
  bank_address: AddressSchema,
  bank_name: type('string').describe('The name of the bank.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  payment_type: type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe(
      'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
    ),
  routing_number: type('string').describe('The routing number of the bank.'),
  routing_number_type: type
    .enumerated(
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
    )
    .describe(
      'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
    ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 11)

export type RoutingDetail = typeof RoutingDetailSchema.infer

export const ConnectionSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  vendor_customer_id: type('string.uuid | null').describe(
    'An identifier given to this connection by the bank.',
  ),
  vendor_id: type('string.uuid').describe('Unique identifier for the bank or vendor.'),
  vendor_name: type('string').describe('A human-friendly name for the bank or vendor.'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 9)

export type Connection = typeof ConnectionSchema.infer

export const InternalAccountSchema = type({
  account_capabilities: type(AccountCapabilitySchema)
    .array()
    .describe(
      'An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them.',
    ),
  account_details: type(AccountDetailSchema)
    .array()
    .describe('An array of account detail objects.'),
  account_type: type(
    "'cash' | 'checking' | 'general_ledger' | 'hosted_wallet' | 'loan' | 'non_resident' | 'other' | 'overdraft' | 'savings' | 'self_hosted_wallet' | null",
  ).describe('Can be checking, savings or other.'),
  allowed_ach_debit_company_ids: type('string[] | null').describe(
    'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
  ),
  connection: ConnectionSchema.describe(
    'Specifies which financial institution the accounts belong to.',
  ),
  contra_ledger_account_id: type('string.uuid | null').describe(
    'If the internal account links to a contra ledger account in Modern Treasury, the id of the contra ledger account will be populated here.',
  ),
  counterparty_id: type('string.uuid | null').describe(
    'The Counterparty associated to this account.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  currency: CurrencySchema.describe('The currency of the account.'),
  debitable: type('boolean | null').describe(
    'Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection.',
  ),
  external_id: type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  id: 'string.uuid',
  ledger_account_id: type('string.uuid | null').describe(
    'If the internal account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
  ),
  legal_entity_id: type('string.uuid | null').describe(
    'The Legal Entity associated to this account.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string | null').describe('A nickname for the account.'),
  object: 'string',
  parent_account_id: type('string.uuid | null').describe(
    'The parent InternalAccount of this account.',
  ),
  party_address: AddressSchema.describe('The address associated with the owner or null.'),
  party_name: type('string').describe('The legal name of the entity which owns the account.'),
  party_type: type("'business' | 'individual' | null").describe(
    'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
  ),
  routing_details: type(RoutingDetailSchema)
    .array()
    .describe('An array of routing detail objects.'),
  status: type(
    "'active' | 'closed' | 'pending_activation' | 'pending_closure' | 'suspended' | null",
  ).describe('The internal account status.'),
  title: type('string').describe(
    'The account title at the financial institution. Defaults to the party name unless a custom title was set on creation. Custom titles are only applicable to accounts created under supported connections.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  vendor_id: type('string | null').describe('The vendor ID associated with this account.'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 26)

export type InternalAccount = typeof InternalAccountSchema.infer

export const VirtualAccountSchema = type({
  account_details: type(AccountDetailSchema)
    .array()
    .describe('An array of account detail objects.'),
  counterparty_id: type('string.uuid | null').describe(
    'The ID of a counterparty that the virtual account belongs to. Optional.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  credit_ledger_account_id: type('string.uuid | null').describe(
    'The ID of a credit normal ledger account. When money enters the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present.',
  ),
  debit_ledger_account_id: type('string.uuid | null').describe(
    'The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present.',
  ),
  description: type('string | null').describe(
    'An optional free-form description for internal use.',
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  external_id: type('string | null').describe('A user-defined identifier for the virtual account.'),
  id: 'string.uuid',
  internal_account_id: type('string.uuid').describe(
    'The ID of the internal account that the virtual account is in.',
  ),
  ledger_account_id: type('string.uuid | null').describe(
    'If the virtual account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string').describe('The name of the virtual account.'),
  object: 'string',
  party_address: type(AddressSchema)
    .or('null')
    .describe('The address of the owner of the virtual account, or null.'),
  routing_details: type(RoutingDetailSchema)
    .array()
    .describe(
      'An array of routing detail objects. These will be the routing details of the internal account.',
    ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 18)

export type VirtualAccount = typeof VirtualAccountSchema.infer

export const PaymentOrderSchema = type({
  accounting: AccountingSchema,
  accounting_category_id: type('string.uuid | null').describe(
    'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
  ),
  accounting_ledger_class_id: type('string.uuid | null').describe(
    'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
  ),
  amount: type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
  ),
  batch_id: type('string.uuid | null').describe(
    'The ID of the batch in which the payment order is included. Only populated after the payment order begins processing.',
  ),
  charge_bearer: type("'shared' | 'sender' | 'receiver' | null").describe(
    'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
  ),
  counterparty_id: type('string.uuid | null').describe(
    'If the payment order is tied to a specific Counterparty, their id will appear, otherwise `null`.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  currency: CurrencySchema.describe('Defaults to the currency of the originating account.'),
  current_hold: type(HoldSchema)
    .or('null')
    .describe("If the payment order's status is `held`, this will include the hold object's data."),
  current_return: type(ReturnSchema)
    .or('null')
    .describe(
      "If the payment order's status is `returned`, this will include the return object's data.",
    ),
  description: type('string | null').describe('An optional description for internal use.'),
  direction: type("'credit' | 'debit'").describe(
    "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
  ),
  effective_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
  ),
  expires_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('RFP payments require an expires_at. This value must be past the effective_date.'),
  external_id: type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  foreign_exchange_contract: type('string | null').describe(
    'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
  ),
  foreign_exchange_indicator: type("'fixed_to_variable' | 'variable_to_fixed' | null").describe(
    'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
  ),
  foreign_exchange_rate: type(ForeignExchangeRateSchema)
    .or('null')
    .describe('Associated serialized foreign exchange rate information.'),
  id: 'string.uuid',
  ledger_transaction_id: type('string.uuid | null').describe(
    'The ID of the ledger transaction linked to the payment order.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  nsf_protected: type('boolean').describe(
    'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
  ),
  object: 'string',
  originating_account_id: type('string.uuid').describe(
    "The ID of one of your organization's internal accounts.",
  ),
  originating_account_type: "'internal_account' | 'virtual_account'",
  originating_party_address: type(
    type({
      'country?': type('string | null').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      'line1?': 'string | null',
      'line2?': 'string | null',
      'locality?': type('string | null').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      'postal_code?': type('string | null').describe('The postal code of the address.'),
      'region?': type('string | null').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
    ),
  originating_party_name: type('string | null').describe(
    "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
  ),
  originating_secondary_party_name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
    ),
  )
    .or('null')
    .describe(
      "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
    ),
  priority: type("'high' | 'normal'").describe(
    'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
  ),
  process_after: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
    ),
  purpose: type('string | null').describe(
    'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
  ),
  receiving_account: type(
    type(
      type({
        'account_details?': type(AccountDetailSchema).array(),
        'account_type?': ExternalAccountTypeSchema,
        'card_id?': 'string.uuid | null',
        'contact_details?': type(ContactDetailSchema).array(),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'discarded_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'external_id?': type('string | null').describe(
          'An optional user-defined 180 character unique identifier.',
        ),
        'id?': 'string.uuid',
        'ledger_account_id?': type('string.uuid | null').describe(
          'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
        ),
        'live_mode?': type('boolean').describe(
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'name?': type('string | null').describe(
          "A nickname for the external account. This is only for internal usage and won't affect any payments",
        ),
        'object?': 'string',
        'party_address?': AddressSchema.describe(
          'The address associated with the owner or `null`.',
        ),
        'party_name?': type('string').describe(
          'The legal name of the entity which owns the account.',
        ),
        'party_type?': type("'business' | 'individual' | null").describe(
          'Either `individual` or `business`.',
        ),
        'routing_details?': type(RoutingDetailSchema).array(),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'verification_source?': "'ach_prenote' | 'microdeposits' | 'plaid' | null",
        'verification_status?': "'pending_verification' | 'unverified' | 'verified'",
        '+': 'reject',
      }).narrow((data) => Object.keys(data).length >= 20),
    ).or(InternalAccountSchema),
  )
    .or('null')
    .describe('The receiving account. Can be an `external_account` or `internal_account`.'),
  receiving_account_id: type('string.uuid').describe(
    'The receiving account ID. Can be an `external_account` or `internal_account`.',
  ),
  receiving_account_type: "'internal_account' | 'external_account'",
  reconciliation_status: type("'unreconciled' | 'tentatively_reconciled' | 'reconciled'").describe(
    'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
  ),
  reference_numbers: type(PaymentReferenceSchema).array(),
  remittance_information: type('string | null').describe(
    'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
  ),
  send_remittance_advice: type('boolean | null').describe(
    'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
  ),
  statement_descriptor: type('string | null').describe(
    "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
  ),
  status: type(
    "'approved' | 'cancelled' | 'completed' | 'denied' | 'failed' | 'held' | 'needs_approval' | 'pending' | 'processing' | 'returned' | 'reversed' | 'sent' | 'stopped'",
  ).describe('The current status of the payment order.'),
  subtype: PaymentOrderSubtypeSchema,
  transaction_ids: type('string.uuid[]').describe(
    'The IDs of all the transactions associated to this payment order. Usually, you will only have a single transaction ID. However, if a payment order initially results in a Return, but gets redrafted and is later successfully completed, it can have many transactions.',
  ),
  type: PaymentOrderTypeSchema,
  ultimate_originating_account: type(type(VirtualAccountSchema).or(InternalAccountSchema))
    .or('null')
    .describe(
      'The account to which the originating of this payment should be attributed to. Can be a `virtual_account` or `internal_account`.',
    ),
  ultimate_originating_account_id: type('string.uuid | null').describe(
    'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
  ),
  ultimate_originating_account_type: "'internal_account' | 'virtual_account' | null",
  ultimate_originating_party_identifier: type('string | null').describe(
    'Identifier of the ultimate originator of the payment order.',
  ),
  ultimate_originating_party_name: type('string | null').describe(
    'Name of the ultimate originator of the payment order.',
  ),
  ultimate_receiving_party_identifier: 'string | null',
  ultimate_receiving_party_name: 'string | null',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  vendor_attributes: type(type({}))
    .or('null')
    .describe(
      'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
    ),
  vendor_failure_reason: type('string | null').describe(
    "This field will be populated if a vendor failure occurs. Logic shouldn't be built on its value as it is free-form.",
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 55)

export type PaymentOrder = typeof PaymentOrderSchema.infer

export const ExpectedPaymentSchema = type({
  amount_lower_bound: type('number.integer | null').describe(
    "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  amount_reconciled: type('number.integer | null').describe(
    "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  amount_reconciled_direction: type("'credit' | 'debit' | null").describe(
    'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
  ),
  amount_unreconciled: type('number.integer | null').describe(
    "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  amount_unreconciled_direction: type("'credit' | 'debit' | null").describe(
    'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
  ),
  amount_upper_bound: type('number.integer | null').describe(
    "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  counterparty_id: type('string.uuid | null').describe(
    'The ID of the counterparty you expect for this payment.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  currency: type(
    CurrencySchema.describe(
      'Must conform to ISO 4217. Defaults to the currency of the internal account.',
    ),
  ).or('null'),
  date_lower_bound: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The earliest date the payment may come in. Format: yyyy-mm-dd'),
  date_upper_bound: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The latest date the payment may come in. Format: yyyy-mm-dd'),
  description: type('string | null').describe('An optional description for internal use.'),
  direction: type("'credit' | 'debit' | null").describe(
    'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
  ),
  external_id: type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  id: 'string.uuid',
  internal_account_id: type('string.uuid | null').describe(
    'The ID of the Internal Account for the expected payment.',
  ),
  ledger_transaction_id: type('string.uuid | null').describe(
    'The ID of the ledger transaction linked to the expected payment.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  reconciliation_filters: type(type({}))
    .or('null')
    .describe('The reconciliation filters you have for this payment.'),
  reconciliation_groups: type(type({}))
    .or('null')
    .describe('The reconciliation groups you have for this payment.'),
  reconciliation_method: type("'automatic' | 'manual' | null").describe(
    'One of manual if this expected payment was manually reconciled in the dashboard, automatic if it was automatically reconciled by Modern Treasury, or null if it is unreconciled.',
  ),
  reconciliation_rule_variables: type(ReconciliationRuleVariableSchema)
    .array()
    .describe('An array of reconciliation rule variables for this payment.'),
  remittance_information: type('string | null').describe(
    'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
  ),
  statement_descriptor: type('string | null').describe(
    'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
  ),
  status: type("'archived' | 'partially_reconciled' | 'reconciled' | 'unreconciled'").describe(
    'One of unreconciled, partially_reconciled, reconciled, or archived.',
  ),
  transaction_id: type('string.uuid | null').describe(
    'The ID of the Transaction this expected payment object has been matched to.',
  ),
  transaction_line_item_id: type('string.uuid | null').describe(
    'The ID of the Transaction Line Item this expected payment has been matched to.',
  ),
  type: ExpectedPaymentTypeSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 31)

export type ExpectedPayment = typeof ExpectedPaymentSchema.infer

export const LedgerBalanceSchema = type({
  amount: 'number.integer',
  amount_string: 'string',
  credits: 'number.integer',
  credits_string: 'string',
  currency: type('string').describe('The currency of the ledger account.'),
  currency_exponent: type('number.integer').describe(
    'The currency exponent of the ledger account.',
  ),
  debits: 'number.integer',
  debits_string: 'string',
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 8)

export type LedgerBalance = typeof LedgerBalanceSchema.infer

export const LedgerBalancesSchema = type({
  available_balance: LedgerBalanceSchema.describe(
    'The available_balance is the sum of all posted inbound entries and pending outbound entries. For credit normal, available_amount = posted_credits - pending_debits; for debit normal, available_amount = posted_debits - pending_credits.',
  ),
  pending_balance: LedgerBalanceSchema.describe(
    'The pending_balance is the sum of all pending and posted entries.',
  ),
  posted_balance: LedgerBalanceSchema.describe(
    'The posted_balance is the sum of all posted entries.',
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 3)

export type LedgerBalances = typeof LedgerBalancesSchema.infer

export const LedgerEntrySchema = type({
  amount: type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
  ),
  amount_string: type('string').describe(
    'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  direction: type("'credit' | 'debit'").describe(
    "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  effective_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
  ),
  id: 'string.uuid',
  ledger_account_currency: type('string').describe('The currency of the ledger account.'),
  ledger_account_currency_exponent: type('number.integer').describe(
    'The currency exponent of the ledger account.',
  ),
  ledger_account_id: type('string.uuid').describe(
    'The ledger account that this ledger entry is associated with.',
  ),
  ledger_account_lock_version: type('number.integer | null').describe(
    'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
  ),
  ledger_transaction_id: type('string').describe(
    'The ledger transaction that this ledger entry is associated with.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  resulting_ledger_account_balances: type(LedgerBalancesSchema)
    .or('null')
    .describe(
      "The pending, posted, and available balances for this ledger entry's ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts. Please see https://docs.moderntreasury.com/docs/transaction-status-and-balances for more details.",
    ),
  status: type("'archived' | 'pending' | 'posted'").describe(
    'Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 18)

export type LedgerEntry = typeof LedgerEntrySchema.infer

export const LedgerTransactionSchema = type({
  archived_reason: type('string | null').describe(
    "System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: type('string | null').describe('An optional description for internal use.'),
  effective_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
  ),
  effective_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
  ),
  external_id: type('string | null').describe(
    'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
  ),
  id: 'string.uuid',
  ledger_entries: type(LedgerEntrySchema).array().describe('An array of ledger entry objects.'),
  ledger_id: type('string.uuid').describe(
    'The ID of the ledger this ledger transaction belongs to.',
  ),
  ledgerable_id: type('string.uuid | null').describe(
    'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
  ),
  ledgerable_type: type(
    "'expected_payment' | 'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal' | null",
  ).describe(
    'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  partially_posts_ledger_transaction_id: type('string | null').describe(
    'The ID of the ledger transaction that this ledger transaction partially posts.',
  ),
  posted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The time on which the ledger transaction posted. This is null if the ledger transaction is pending.',
    ),
  reversed_by_ledger_transaction_id: type('string | null').describe(
    'The ID of the ledger transaction that reversed this ledger transaction.',
  ),
  reverses_ledger_transaction_id: type('string | null').describe(
    'The ID of the original ledger transaction that this ledger transaction reverses.',
  ),
  status: type("'archived' | 'pending' | 'posted'").describe(
    'To post a ledger transaction at creation, use `posted`.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 20)

export type LedgerTransaction = typeof LedgerTransactionSchema.infer

export const LedgerBalancesWithEffectiveAtSchema = type({
  available_balance: LedgerBalanceSchema.describe(
    'The available_balance is the sum of all posted inbound entries and pending outbound entries. For credit normal, available_amount = posted_credits - pending_debits; for debit normal, available_amount = posted_debits - pending_credits.',
  ),
  effective_at_lower_bound: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The inclusive lower bound of the effective_at timestamp for the returned balances.'),
  effective_at_upper_bound: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The exclusive upper bound of the effective_at timestamp for the returned balances.'),
  pending_balance: LedgerBalanceSchema.describe(
    'The pending_balance is the sum of all pending and posted entries.',
  ),
  posted_balance: LedgerBalanceSchema.describe(
    'The posted_balance is the sum of all posted entries.',
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 5)

export type LedgerBalancesWithEffectiveAt = typeof LedgerBalancesWithEffectiveAtSchema.infer

export const LedgerAccountSchema = type({
  balances: LedgerBalancesWithEffectiveAtSchema.describe(
    'The pending, posted, and available balances for this ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: type('string | null').describe('The description of the ledger account.'),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  external_id: type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  id: 'string.uuid',
  ledger_id: type('string.uuid').describe('The id of the ledger that this account belongs to.'),
  ledgerable_id: type('string.uuid | null').describe(
    'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
  ),
  ledgerable_type: type(
    "'external_account' | 'internal_account' | 'virtual_account' | null",
  ).describe(
    'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  lock_version: type('number.integer').describe('Lock version of the ledger account.'),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string').describe('The name of the ledger account.'),
  normal_balance: type("'credit' | 'debit'").describe('The normal balance of the ledger account.'),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 16)

export type LedgerAccount = typeof LedgerAccountSchema.infer

export const TransactionSchema = type({
  amount: type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  amount_string: type('string').describe(
    'The amount of the transaction as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
  ),
  as_of_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date on which the transaction occurred.'),
  as_of_time: type(
    type(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/),
  )
    .or('null')
    .describe(
      'The time on which the transaction occurred. Depending on the granularity of the timestamp information received from the bank, it may be `null`.',
    ),
  as_of_timezone: type('string | null').describe(
    'The timezone in which the `as_of_time` is represented. Can be `null` if the bank does not provide timezone info.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  currency: CurrencySchema.describe('Currency that this transaction is denominated in.'),
  custom_identifiers: type({ '[string]': 'string' }).describe(
    'An object containing key-value pairs, each with a custom identifier as the key and a string value.',
  ),
  'details?': type({ '[string]': 'string' }).describe(
    'This field contains additional information that the bank provided about the transaction. This is structured data. Some of the data in here might overlap with what is in the `vendor_description`. For example, the OBI could be a part of the vendor description, and it would also be included in here. The attributes that are passed through the details field will vary based on your banking partner. Currently, the following keys may be in the details object: `originator_name`, `originator_to_beneficiary_information`.',
  ),
  direction: type('string').describe('Either `credit` or `debit`.'),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  foreign_exchange_rate: type(ForeignExchangeRateSchema)
    .or('null')
    .describe('Associated serialized foreign exchange rate information.'),
  id: 'string.uuid',
  internal_account_id: type('string.uuid').describe('The ID of the relevant Internal Account.'),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  posted: type('boolean').describe(
    'This field will be `true` if the transaction has posted to the account.',
  ),
  reconciled: type('boolean').describe(
    "This field will be `true` if a transaction is reconciled by the Modern Treasury system. This means that it has transaction line items that sum up to the transaction's amount.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      'The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`.',
    ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  vendor_code: type('string | null').describe(
    "When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code.",
  ),
  vendor_code_type: type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe(
      'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others.',
    ),
  vendor_customer_id: type('string | null').describe(
    'An identifier given to this transaction by the bank, often `null`.',
  ),
  'vendor_description?': type('string | null').describe(
    'The transaction detail text that often appears in on your bank statement and in your banking portal.',
  ),
  vendor_id: type('string | null').describe('An identifier given to this transaction by the bank.'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 24)

export type Transaction = typeof TransactionSchema.infer

export const BulkResultSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  entity: type(
    type(
      type(type(type(PaymentOrderSchema).or(ExpectedPaymentSchema)).or(LedgerTransactionSchema)).or(
        LedgerAccountSchema,
      ),
    ).or(TransactionSchema),
  )
    .or(BulkErrorSchema)
    .describe(
      'An object with type as indicated by `entity_type`. This is the result object that is generated by performing the requested action on the provided input `request_params`.',
    ),
  entity_id: type('string.uuid').describe('Unique identifier for the result entity object.'),
  entity_type: type(
    "'payment_order' | 'ledger_account' | 'ledger_transaction' | 'expected_payment' | 'transaction' | 'transaction_line_item' | 'bulk_error'",
  ).describe(
    'The type of the result entity object. For a successful bulk result, this is the same as the `resource_type` of the bulk request. For a failed bulk result, this is always bulk_error',
  ),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  request_id: type('string.uuid').describe(
    'Unique identifier for the request that created this bulk result. This is the ID of the bulk request when `request_type` is bulk_request',
  ),
  request_params: type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'An optional object that contains the provided input params for the request that created this result. This is an item in the `resources` array for the bulk_request',
    ),
  request_type: type("'bulk_request'").describe(
    'The type of the request that created this result. bulk_request is the only supported `request_type`',
  ),
  status: type("'pending' | 'successful' | 'failed'").describe('One of successful or failed.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 12)

export type BulkResult = typeof BulkResultSchema.infer

export const RequestedActionSchema = type({
  category: type(
    "'onboarding_articles_of_incorporation_failure' | 'onboarding_business_registry_verification_failure' | 'onboarding_database_failure' | 'onboarding_proof_of_address_failure' | 'onboarding_ssn_check_failure' | 'onboarding_tin_check_failure'",
  ).describe('The category of the requested action.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  field: type(
    "'articles_of_incorporation' | 'ein_letter' | 'legal_entity_details' | 'proof_of_address' | null",
  ).describe('The field that needs to be corrected or provided, if any.'),
  id: 'string.uuid',
  instructions: type('string | null').describe(
    'Instructions on how to resolve the requested action.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  reasons: type('string[]').describe('The reasons the action was requested.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 9)

export type RequestedAction = typeof RequestedActionSchema.infer

export const CaseSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  requested_actions: type(RequestedActionSchema)
    .array()
    .describe('The pending actions requested to resolve the case.'),
  resolved_actions: type(RequestedActionSchema)
    .array()
    .describe('The requested actions that have been resolved.'),
  status: type("'open' | 'resolved'").describe('The status of the case.'),
  subject_id: type('string.uuid').describe('The ID of the object the case is about.'),
  subject_type: type('string').describe('The type of the object the case is about.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 10)

export type Case = typeof CaseSchema.infer

export const CaseResolveRequestSchema = type({
  'category?':
    "'onboarding.proof_of_address_failure' | 'onboarding.business_registry_verification_failure' | 'onboarding.tin_check_failure' | 'onboarding.ssn_check_failure' | 'onboarding.database_failure'",
})

export type CaseResolveRequest = typeof CaseResolveRequestSchema.infer

export const LegalEntityAddressSchema = type({
  address_types: type(
    "'business' | 'business_physical' | 'business_registered' | 'mailing' | 'other' | 'po_box' | 'residential'",
  )
    .array()
    .describe('The types of this address.'),
  country: type('string | null').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  line1: 'string | null',
  line2: 'string | null',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  locality: type('string | null').describe(
    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
  ),
  object: 'string',
  postal_code: type('string | null').describe('The postal code of the address.'),
  primary: type('boolean | null').describe(
    'Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types.',
  ),
  region: type('string | null').describe(
    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 14)

export type LegalEntityAddress = typeof LegalEntityAddressSchema.infer

export const LegalEntityBankSettingSchema = type({
  backup_withholding_percentage: type('number.integer | null').describe(
    'The percentage of backup withholding to apply to the legal entity.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  enable_backup_withholding: type('boolean | null').describe(
    'Whether backup withholding is enabled. See more here - https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding.',
  ),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  privacy_opt_out: type('boolean | null').describe(
    'Cross River Bank specific setting to opt out of privacy policy.',
  ),
  regulation_o: type('boolean | null').describe(
    'It covers, among other types of insider loans, extensions of credit by a member bank to an executive officer, director, or principal shareholder of the member bank; a bank holding company of which the member bank is a subsidiary; and any other subsidiary of that bank holding company.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 10)

export type LegalEntityBankSetting = typeof LegalEntityBankSettingSchema.infer

export const DocumentSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  document_type: type('string | null').describe('A category given to the document, can be `null`.'),
  documentable_id: type('string.uuid | null').describe(
    'The unique identifier for the associated object.',
  ),
  documentable_type: type(
    "'connection' | 'counterparty' | 'expected_payment' | 'identification' | 'incoming_payment_detail' | 'internal_account' | 'legal_entity' | 'payment_order' | 'return' | 'transaction' | null",
  ).describe(
    'The type of the associated object. Currently can be one of `connection`, `counterparty`, `expected_payment`, `identification`, `incoming_payment_detail`, `internal_account`, `legal_entity`, `payment_order`, `return`, or `transaction`.',
  ),
  file: type({
    'content_type?': type('string').describe('The MIME content type of the document.'),
    'filename?': type('string').describe('The original filename of the document.'),
    'size?': type('number.integer').describe('The size of the document in bytes.'),
    '+': 'reject',
  }).narrow((data) => Object.keys(data).length >= 3),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  source: type('string').describe(
    'The source of the document. Can be `vendor`, `customer`, or `modern_treasury`.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).narrow((data) => Object.keys(data).length >= 11)

export type Document = typeof DocumentSchema.infer

export const IdentificationSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  documents: type(DocumentSchema).array(),
  expiration_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date when the Identification is no longer considered valid by the issuing authority.',
    ),
  id: 'string.uuid',
  id_type: type
    .enumerated(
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
    )
    .describe('The type of ID number.'),
  issuing_country: type('string | null').describe(
    'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
  ),
  issuing_region: type('string | null').describe(
    'The region in which the identifcation was issued.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 11)

export type Identification = typeof IdentificationSchema.infer

export const LegalEntityIndustryClassificationSchema = type({
  classification_codes: type('string[]').describe(
    'The industry classification codes for the legal entity.',
  ),
  classification_type: type(
    "'anzsic' | 'bics' | 'gics' | 'hsics' | 'icb' | 'isic' | 'mgecs' | 'nace' | 'naics' | 'rbics' | 'sic' | 'sni' | 'trbc' | 'uksic' | 'unspsc'",
  ).describe('The classification system of the classification codes.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 8)

export type LegalEntityIndustryClassification = typeof LegalEntityIndustryClassificationSchema.infer

export const LegalEntityRegulatorSchema = type({
  jurisdiction: type('string').describe(
    'The country code where the regulator operates in the ISO 3166-1 alpha-2 format (e.g., "US", "CA", "GB").',
  ),
  name: type('string').describe('Full name of the regulatory body.'),
  registration_number: type('string').describe(
    'Registration or identification number with the regulator.',
  ),
  '+': 'reject',
})

export type LegalEntityRegulator = typeof LegalEntityRegulatorSchema.infer

export const ThirdPartyVerificationSchema = type({
  'comment?': type('string | null').describe('An optional comment about the verification.'),
  outcome: type("'passed' | 'failed'").describe(
    'The outcome of the verification. One of `passed` or `failed`.',
  ),
  vendor: type(
    "'persona' | 'middesk' | 'alloy' | 'idology' | 'socure' | 'sumsub' | 'veriff' | 'smarty'",
  ).describe('The vendor that performed the verification, e.g. `persona`.'),
  vendor_verification_id: type('string').describe(
    "The identification of the third party verification in `vendor`'s system.",
  ),
  verification_category: type(
    "'legal_name' | 'date_of_birth' | 'address' | 'government_id_number' | 'tax_id' | 'adverse_media'",
  ).describe('The category of verification performed.'),
  verification_method: type('string').describe('The method used to perform the verification.'),
  verification_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the verification was performed.'),
  '+': 'reject',
})

export type ThirdPartyVerification = typeof ThirdPartyVerificationSchema.infer

export const LegalEntityWealthEmploymentDetailSchema = type({
  annual_income: type('number.integer | null').describe(
    'The annual income of the individual in USD.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  employer_country: type('string | null').describe('The country in which the employer is located.'),
  employer_name: type('string | null').describe('The name of the employer.'),
  employer_state: type('string | null').describe(
    'The state in which the employer is located. This field is free-form text; for US states, we recommend a two-letter abbreviation (e.g. CA).',
  ),
  employment_status: type(
    "'employed' | 'retired' | 'self_employed' | 'student' | 'unemployed' | null",
  ).describe('The employment status of the individual.'),
  id: 'string.uuid',
  income_country: type('string | null').describe(
    "The country in which the individual's income is earned.",
  ),
  income_source: type(
    "'family_support' | 'government_benefits' | 'inheritance' | 'investments' | 'rental_income' | 'retirement' | 'salary' | 'self_employed' | null",
  ).describe("The source of the individual's income."),
  income_state: type('string | null').describe(
    "The state in which the individual's income is earned.",
  ),
  industry: type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe('The industry of the individual.'),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  occupation: type(
    "'consulting' | 'executive' | 'finance_accounting' | 'food_services' | 'government' | 'healthcare' | 'legal_services' | 'manufacturing' | 'other' | 'sales' | 'science_engineering' | 'technology'",
  )
    .or('null')
    .describe('The occupation of the individual.'),
  source_of_funds: type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe("The source of the individual's funds."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  wealth_source: type(
    "'business_sale' | 'family_support' | 'government_benefits' | 'inheritance' | 'investments' | 'other' | 'rental_income' | 'retirement' | 'salary' | 'self_employed' | null",
  ).describe("The source of the individual's wealth."),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 18)

export type LegalEntityWealthEmploymentDetail = typeof LegalEntityWealthEmploymentDetailSchema.infer

export const ChildLegalEntitySchema = scope({
  LegalEntityAddressSchema: LegalEntityAddressSchema,
  LegalEntityBankSettingSchema: LegalEntityBankSettingSchema,
  DocumentSchema: DocumentSchema,
  IdentificationSchema: IdentificationSchema,
  LegalEntityIndustryClassificationSchema: LegalEntityIndustryClassificationSchema,
  LegalEntityRegulatorSchema: LegalEntityRegulatorSchema,
  ThirdPartyVerificationSchema: ThirdPartyVerificationSchema,
  LegalEntityWealthEmploymentDetailSchema: LegalEntityWealthEmploymentDetailSchema,
  LegalEntityAssociationSchema: [
    {
      child_legal_entity: ['ChildLegalEntitySchema', '@', 'The child legal entity.'],
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      discarded_at: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      id: 'string.uuid',
      live_mode: [
        'boolean',
        '@',
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ],
      object: 'string',
      ownership_percentage: [
        'number.integer | null',
        '@',
        "The child entity's ownership percentage iff they are a beneficial owner.",
      ],
      parent_legal_entity_id: [
        'string',
        '@',
        'The ID of the parent legal entity. This must be a business legal entity.',
      ],
      relationship_types: [
        [
          "'authorized_signer' | 'beneficial_owner' | 'control_person'",
          '@',
          'A list of relationship types for how the child entity relates to parent entity.',
        ],
        '[]',
      ],
      title: ['string | null', '@', 'The job title of the child entity at the parent entity.'],
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    },
    ':',
    (data) => Object.keys(data).length >= 11,
  ],
  ChildLegalEntitySchema: [
    {
      addresses: ['LegalEntityAddressSchema[]', '@', 'A list of addresses for the entity.'],
      bank_settings: 'LegalEntityBankSettingSchema | null',
      business_description: ['string | null', '@', 'A description of the business.'],
      business_designation: [
        "'exempt_financial_institution' | 'non_operating_business' | null",
        '@',
        'Legal designation associated with the business.',
      ],
      business_name: ['string | null', '@', "The business's legal business name."],
      citizenship_country: ['string | null', '@', 'The country of citizenship for an individual.'],
      compliance_details: [{}, '|', 'null'],
      country_of_incorporation: [
        'string | null',
        '@',
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      ],
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      date_formed: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe("A business's formation date (YYYY-MM-DD)."),
      date_of_birth: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe("An individual's date of birth (YYYY-MM-DD)."),
      discarded_at: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      documents: 'DocumentSchema[]',
      doing_business_as_names: [
        [
          'string',
          '@',
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        ],
        '[]',
      ],
      email: ['string | null', '@', "The entity's primary email."],
      expected_activity_volume: [
        'number.integer | null',
        '@',
        'Monthly expected transaction volume in USD.',
      ],
      external_id: [
        'string | null',
        '@',
        'An optional user-defined 180 character unique identifier.',
      ],
      first_name: ['string | null', '@', "An individual's first name."],
      id: 'string.uuid',
      identifications: [
        'IdentificationSchema[]',
        '@',
        'A list of identifications for the legal entity.',
      ],
      industry_classifications: [
        'LegalEntityIndustryClassificationSchema[]',
        '@',
        'A list of industry classifications for the legal entity.',
      ],
      intended_use: [
        'string | null',
        '@',
        'A description of the intended use of the legal entity.',
      ],
      last_name: ['string | null', '@', "An individual's last name."],
      legal_entity_associations: [
        'LegalEntityAssociationSchema[] | null',
        '@',
        'The legal entity associations and its child legal entities.',
      ],
      legal_entity_type: ["'business' | 'individual'", '@', 'The type of legal entity.'],
      legal_structure: [
        "'corporation' | 'llc' | 'non_profit' | 'partnership' | 'sole_proprietorship' | 'trust' | null",
        '@',
        "The business's legal structure.",
      ],
      listed_exchange: ['string | null', '@', 'ISO 10383 market identifier code.'],
      live_mode: [
        'boolean',
        '@',
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ],
      metadata: [
        { '[string]': 'string' },
        '@',
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ],
      middle_name: ['string | null', '@', "An individual's middle name."],
      object: 'string',
      operating_jurisdictions: [
        'string[]',
        '@',
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      ],
      phone_numbers: [
        [
          {
            'phone_number?': [
              'string',
              '@',
              'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            ],
          },
          '@',
          'A list of phone numbers in E.164 format.',
        ],
        '[]',
      ],
      politically_exposed_person: [
        'boolean | null',
        '@',
        'Whether the individual is a politically exposed person.',
      ],
      preferred_name: ['string | null', '@', "An individual's preferred name."],
      prefix: ['string | null', '@', "An individual's prefix."],
      primary_social_media_sites: [
        'string[]',
        '@',
        "A list of the entity's primary social media URLs.",
      ],
      regulators: [
        'LegalEntityRegulatorSchema[] | null',
        '@',
        'Array of regulatory bodies overseeing this institution.',
      ],
      risk_rating: [
        "'low' | 'medium' | 'high' | null",
        '@',
        'The risk rating of the legal entity. One of low, medium, high.',
      ],
      service_provider_legal_entity_id: [
        'string.uuid | null',
        '@',
        'The UUID of the parent legal entity in the service provider tree.',
      ],
      status: [
        "'active' | 'denied' | 'draft' | 'pending' | 'suspended' | null",
        '@',
        'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
      ],
      suffix: ['string | null', '@', "An individual's suffix."],
      terms_of_use: [
        [
          {
            'accepted_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The ISO 8601 timestamp indicating when the terms of use were accepted.'),
            'ip_address?': [
              'string',
              '@',
              'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
            ],
          },
          '|',
          'null',
        ],
        '@',
        'Acceptance of terms of use by the legal entity.',
      ],
      third_party_verification: [
        'ThirdPartyVerificationSchema | null',
        '@',
        'Deprecated. Use `third_party_verifications` instead.',
      ],
      third_party_verifications: [
        'ThirdPartyVerificationSchema[]',
        '@',
        'A list of third-party verifications run by external vendors.',
      ],
      ticker_symbol: ['string | null', '@', 'Stock ticker symbol for publicly traded companies.'],
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      wealth_and_employment_details: 'LegalEntityWealthEmploymentDetailSchema | null',
      website: ['string | null', '@', "The entity's primary website URL."],
      '+': 'reject',
    },
    ':',
    (data) => Object.keys(data).length >= 49,
  ],
}).export().ChildLegalEntitySchema

export type ChildLegalEntity = typeof ChildLegalEntitySchema.infer

export const LegalEntityAssociationSchema = scope({
  LegalEntityAddressSchema: LegalEntityAddressSchema,
  LegalEntityBankSettingSchema: LegalEntityBankSettingSchema,
  DocumentSchema: DocumentSchema,
  IdentificationSchema: IdentificationSchema,
  LegalEntityIndustryClassificationSchema: LegalEntityIndustryClassificationSchema,
  LegalEntityRegulatorSchema: LegalEntityRegulatorSchema,
  ThirdPartyVerificationSchema: ThirdPartyVerificationSchema,
  LegalEntityWealthEmploymentDetailSchema: LegalEntityWealthEmploymentDetailSchema,
  LegalEntityAssociationSchema: [
    {
      child_legal_entity: ['ChildLegalEntitySchema', '@', 'The child legal entity.'],
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      discarded_at: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      id: 'string.uuid',
      live_mode: [
        'boolean',
        '@',
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ],
      object: 'string',
      ownership_percentage: [
        'number.integer | null',
        '@',
        "The child entity's ownership percentage iff they are a beneficial owner.",
      ],
      parent_legal_entity_id: [
        'string',
        '@',
        'The ID of the parent legal entity. This must be a business legal entity.',
      ],
      relationship_types: [
        [
          "'authorized_signer' | 'beneficial_owner' | 'control_person'",
          '@',
          'A list of relationship types for how the child entity relates to parent entity.',
        ],
        '[]',
      ],
      title: ['string | null', '@', 'The job title of the child entity at the parent entity.'],
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    },
    ':',
    (data) => Object.keys(data).length >= 11,
  ],
  ChildLegalEntitySchema: [
    {
      addresses: ['LegalEntityAddressSchema[]', '@', 'A list of addresses for the entity.'],
      bank_settings: 'LegalEntityBankSettingSchema | null',
      business_description: ['string | null', '@', 'A description of the business.'],
      business_designation: [
        "'exempt_financial_institution' | 'non_operating_business' | null",
        '@',
        'Legal designation associated with the business.',
      ],
      business_name: ['string | null', '@', "The business's legal business name."],
      citizenship_country: ['string | null', '@', 'The country of citizenship for an individual.'],
      compliance_details: [{}, '|', 'null'],
      country_of_incorporation: [
        'string | null',
        '@',
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      ],
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      date_formed: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe("A business's formation date (YYYY-MM-DD)."),
      date_of_birth: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe("An individual's date of birth (YYYY-MM-DD)."),
      discarded_at: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      documents: 'DocumentSchema[]',
      doing_business_as_names: [
        [
          'string',
          '@',
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        ],
        '[]',
      ],
      email: ['string | null', '@', "The entity's primary email."],
      expected_activity_volume: [
        'number.integer | null',
        '@',
        'Monthly expected transaction volume in USD.',
      ],
      external_id: [
        'string | null',
        '@',
        'An optional user-defined 180 character unique identifier.',
      ],
      first_name: ['string | null', '@', "An individual's first name."],
      id: 'string.uuid',
      identifications: [
        'IdentificationSchema[]',
        '@',
        'A list of identifications for the legal entity.',
      ],
      industry_classifications: [
        'LegalEntityIndustryClassificationSchema[]',
        '@',
        'A list of industry classifications for the legal entity.',
      ],
      intended_use: [
        'string | null',
        '@',
        'A description of the intended use of the legal entity.',
      ],
      last_name: ['string | null', '@', "An individual's last name."],
      legal_entity_associations: [
        'LegalEntityAssociationSchema[] | null',
        '@',
        'The legal entity associations and its child legal entities.',
      ],
      legal_entity_type: ["'business' | 'individual'", '@', 'The type of legal entity.'],
      legal_structure: [
        "'corporation' | 'llc' | 'non_profit' | 'partnership' | 'sole_proprietorship' | 'trust' | null",
        '@',
        "The business's legal structure.",
      ],
      listed_exchange: ['string | null', '@', 'ISO 10383 market identifier code.'],
      live_mode: [
        'boolean',
        '@',
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ],
      metadata: [
        { '[string]': 'string' },
        '@',
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ],
      middle_name: ['string | null', '@', "An individual's middle name."],
      object: 'string',
      operating_jurisdictions: [
        'string[]',
        '@',
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      ],
      phone_numbers: [
        [
          {
            'phone_number?': [
              'string',
              '@',
              'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            ],
          },
          '@',
          'A list of phone numbers in E.164 format.',
        ],
        '[]',
      ],
      politically_exposed_person: [
        'boolean | null',
        '@',
        'Whether the individual is a politically exposed person.',
      ],
      preferred_name: ['string | null', '@', "An individual's preferred name."],
      prefix: ['string | null', '@', "An individual's prefix."],
      primary_social_media_sites: [
        'string[]',
        '@',
        "A list of the entity's primary social media URLs.",
      ],
      regulators: [
        'LegalEntityRegulatorSchema[] | null',
        '@',
        'Array of regulatory bodies overseeing this institution.',
      ],
      risk_rating: [
        "'low' | 'medium' | 'high' | null",
        '@',
        'The risk rating of the legal entity. One of low, medium, high.',
      ],
      service_provider_legal_entity_id: [
        'string.uuid | null',
        '@',
        'The UUID of the parent legal entity in the service provider tree.',
      ],
      status: [
        "'active' | 'denied' | 'draft' | 'pending' | 'suspended' | null",
        '@',
        'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
      ],
      suffix: ['string | null', '@', "An individual's suffix."],
      terms_of_use: [
        [
          {
            'accepted_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The ISO 8601 timestamp indicating when the terms of use were accepted.'),
            'ip_address?': [
              'string',
              '@',
              'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
            ],
          },
          '|',
          'null',
        ],
        '@',
        'Acceptance of terms of use by the legal entity.',
      ],
      third_party_verification: [
        'ThirdPartyVerificationSchema | null',
        '@',
        'Deprecated. Use `third_party_verifications` instead.',
      ],
      third_party_verifications: [
        'ThirdPartyVerificationSchema[]',
        '@',
        'A list of third-party verifications run by external vendors.',
      ],
      ticker_symbol: ['string | null', '@', 'Stock ticker symbol for publicly traded companies.'],
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      wealth_and_employment_details: 'LegalEntityWealthEmploymentDetailSchema | null',
      website: ['string | null', '@', "The entity's primary website URL."],
      '+': 'reject',
    },
    ':',
    (data) => Object.keys(data).length >= 49,
  ],
}).export().LegalEntityAssociationSchema

export type LegalEntityAssociation = typeof LegalEntityAssociationSchema.infer

export const LegalEntityAddressCreateRequestSchema = type({
  'address_types?': type(
    "'business' | 'business_physical' | 'business_registered' | 'mailing' | 'other' | 'po_box' | 'residential'",
  )
    .array()
    .describe('The types of this address.'),
  country: type('string | null').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
  line1: 'string | null',
  'line2?': 'string | null',
  locality: type('string | null').describe(
    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
  ),
  'postal_code?': type('string | null').describe('The postal code of the address.'),
  'primary?': type('boolean | null').describe(
    'Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types.',
  ),
  'region?': type('string | null').describe(
    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
  ),
})

export type LegalEntityAddressCreateRequest = typeof LegalEntityAddressCreateRequestSchema.infer

export const IdentificationCreateRequestSchema = type({
  'documents?': type(
    type({
      document_type: type(
        "'articles_of_incorporation' | 'certificate_of_good_standing' | 'ein_letter' | 'generic' | 'identification_back' | 'identification_front' | 'proof_of_address'",
      ).describe('A category given to the document, can be `null`.'),
      file_data: type('string').describe('Base64-encoded file content for the document.'),
      'filename?': type('string').describe('The original filename of the document.'),
    }),
  )
    .array()
    .describe('A list of documents to attach to the identification.'),
  'expiration_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date when the Identification is no longer considered valid by the issuing authority.',
    ),
  id_number: type('string').describe('The ID number of identification document.'),
  id_type: type
    .enumerated(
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
    )
    .describe('The type of ID number.'),
  'issuing_country?': type('string | null').describe(
    'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
  ),
  'issuing_region?': type('string | null').describe(
    'The region in which the identifcation was issued.',
  ),
})

export type IdentificationCreateRequest = typeof IdentificationCreateRequestSchema.infer

export const ChildLegalEntityCreateSchema = scope({
  LegalEntityAddressCreateRequestSchema: LegalEntityAddressCreateRequestSchema,
  LegalEntityBankSettingSchema: LegalEntityBankSettingSchema,
  IdentificationCreateRequestSchema: IdentificationCreateRequestSchema,
  LegalEntityIndustryClassificationSchema: LegalEntityIndustryClassificationSchema,
  LegalEntityRegulatorSchema: LegalEntityRegulatorSchema,
  ThirdPartyVerificationSchema: ThirdPartyVerificationSchema,
  LegalEntityWealthEmploymentDetailSchema: LegalEntityWealthEmploymentDetailSchema,
  LegalEntityAssociationInlineCreateRequestSchema: {
    'child_legal_entity?': ['ChildLegalEntityCreateSchema', '@', 'The child legal entity.'],
    'child_legal_entity_id?': ['string', '@', 'The ID of the child legal entity.'],
    'ownership_percentage?': [
      'number.integer | null',
      '@',
      "The child entity's ownership percentage iff they are a beneficial owner.",
    ],
    relationship_types: [
      [
        "'authorized_signer' | 'beneficial_owner' | 'control_person'",
        '@',
        'A list of relationship types for how the child entity relates to parent entity.',
      ],
      '[]',
    ],
    'title?': ['string | null', '@', 'The job title of the child entity at the parent entity.'],
  },
  ChildLegalEntityCreateSchema: [
    {
      'addresses?': [
        'LegalEntityAddressCreateRequestSchema[]',
        '@',
        'A list of addresses for the entity.',
      ],
      'bank_settings?': 'LegalEntityBankSettingSchema | null',
      'business_description?': ['string | null', '@', 'A description of the business.'],
      'business_designation?': [
        "'exempt_financial_institution' | 'non_operating_business' | null",
        '@',
        'Legal designation associated with the business.',
      ],
      'business_name?': ['string | null', '@', "The business's legal business name."],
      'citizenship_country?': [
        'string | null',
        '@',
        'The country of citizenship for an individual.',
      ],
      'compliance_details?': [{}, '|', 'null'],
      'connection_id?': [
        'string | null',
        '@',
        'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
      ],
      'country_of_incorporation?': [
        'string | null',
        '@',
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      ],
      'date_formed?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe("A business's formation date (YYYY-MM-DD)."),
      'date_of_birth?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe("An individual's date of birth (YYYY-MM-DD)."),
      'documents?': [
        [
          {
            document_type: [
              "'articles_of_incorporation' | 'certificate_of_good_standing' | 'ein_letter' | 'generic' | 'identification_back' | 'identification_front' | 'proof_of_address'",
              '@',
              'A category given to the document, can be `null`.',
            ],
            file_data: ['string', '@', 'Base64-encoded file content for the document.'],
            'filename?': ['string', '@', 'The original filename of the document.'],
          },
          '[]',
        ],
        '@',
        'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
      ],
      'doing_business_as_names?': [
        [
          'string',
          '@',
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        ],
        '[]',
      ],
      'email?': ['string | null', '@', "The entity's primary email."],
      'expected_activity_volume?': [
        'number.integer | null',
        '@',
        'Monthly expected transaction volume in USD.',
      ],
      'external_id?': [
        'string | null',
        '@',
        'An optional user-defined 180 character unique identifier.',
      ],
      'first_name?': ['string | null', '@', "An individual's first name."],
      'identifications?': [
        'IdentificationCreateRequestSchema[]',
        '@',
        'A list of identifications for the legal entity.',
      ],
      'industry_classifications?': [
        'LegalEntityIndustryClassificationSchema[]',
        '@',
        'A list of industry classifications for the legal entity.',
      ],
      'intended_use?': [
        'string | null',
        '@',
        'A description of the intended use of the legal entity.',
      ],
      'last_name?': ['string | null', '@', "An individual's last name."],
      'legal_entity_associations?': [
        'LegalEntityAssociationInlineCreateRequestSchema[] | null',
        '@',
        'The legal entity associations and its child legal entities.',
      ],
      'legal_entity_type?': ["'business' | 'individual'", '@', 'The type of legal entity.'],
      'legal_structure?': [
        "'corporation' | 'llc' | 'non_profit' | 'partnership' | 'sole_proprietorship' | 'trust' | null",
        '@',
        "The business's legal structure.",
      ],
      'listed_exchange?': ['string | null', '@', 'ISO 10383 market identifier code.'],
      'metadata?': [
        { '[string]': 'string' },
        '@',
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ],
      'middle_name?': ['string | null', '@', "An individual's middle name."],
      'operating_jurisdictions?': [
        'string[]',
        '@',
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      ],
      'phone_numbers?': [
        [
          {
            'phone_number?': [
              'string',
              '@',
              'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            ],
          },
          '@',
          'A list of phone numbers in E.164 format.',
        ],
        '[]',
      ],
      'politically_exposed_person?': [
        'boolean | null',
        '@',
        'Whether the individual is a politically exposed person.',
      ],
      'preferred_name?': ['string | null', '@', "An individual's preferred name."],
      'prefix?': ['string | null', '@', "An individual's prefix."],
      'primary_social_media_sites?': [
        'string[]',
        '@',
        "A list of the entity's primary social media URLs.",
      ],
      'regulators?': [
        'LegalEntityRegulatorSchema[] | null',
        '@',
        'Array of regulatory bodies overseeing this institution.',
      ],
      'risk_rating?': [
        "'low' | 'medium' | 'high' | null",
        '@',
        'The risk rating of the legal entity. One of low, medium, high.',
      ],
      'service_provider_legal_entity_id?': [
        'string.uuid | null',
        '@',
        'The UUID of the parent legal entity in the service provider tree.',
      ],
      'suffix?': ['string | null', '@', "An individual's suffix."],
      'terms_of_use?': [
        [
          {
            'accepted_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The ISO 8601 timestamp indicating when the terms of use were accepted.'),
            'ip_address?': [
              'string',
              '@',
              'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
            ],
          },
          '|',
          'null',
        ],
        '@',
        'Acceptance of terms of use by the legal entity.',
      ],
      'third_party_verification?': [
        'ThirdPartyVerificationSchema | null',
        '@',
        'Deprecated. Use `third_party_verifications` instead.',
      ],
      'third_party_verifications?': [
        'ThirdPartyVerificationSchema[]',
        '@',
        'A list of third-party verifications run by external vendors.',
      ],
      'ticker_symbol?': [
        'string | null',
        '@',
        'Stock ticker symbol for publicly traded companies.',
      ],
      'wealth_and_employment_details?': 'LegalEntityWealthEmploymentDetailSchema | null',
      'website?': ['string | null', '@', "The entity's primary website URL."],
      '+': 'reject',
    },
    ':',
    (data) => Object.keys(data).length >= 43,
  ],
}).export().ChildLegalEntityCreateSchema

export type ChildLegalEntityCreate = typeof ChildLegalEntityCreateSchema.infer

export const LegalEntityAssociationInlineCreateRequestSchema = scope({
  LegalEntityAddressCreateRequestSchema: LegalEntityAddressCreateRequestSchema,
  LegalEntityBankSettingSchema: LegalEntityBankSettingSchema,
  IdentificationCreateRequestSchema: IdentificationCreateRequestSchema,
  LegalEntityIndustryClassificationSchema: LegalEntityIndustryClassificationSchema,
  LegalEntityRegulatorSchema: LegalEntityRegulatorSchema,
  ThirdPartyVerificationSchema: ThirdPartyVerificationSchema,
  LegalEntityWealthEmploymentDetailSchema: LegalEntityWealthEmploymentDetailSchema,
  LegalEntityAssociationInlineCreateRequestSchema: {
    'child_legal_entity?': ['ChildLegalEntityCreateSchema', '@', 'The child legal entity.'],
    'child_legal_entity_id?': ['string', '@', 'The ID of the child legal entity.'],
    'ownership_percentage?': [
      'number.integer | null',
      '@',
      "The child entity's ownership percentage iff they are a beneficial owner.",
    ],
    relationship_types: [
      [
        "'authorized_signer' | 'beneficial_owner' | 'control_person'",
        '@',
        'A list of relationship types for how the child entity relates to parent entity.',
      ],
      '[]',
    ],
    'title?': ['string | null', '@', 'The job title of the child entity at the parent entity.'],
  },
  ChildLegalEntityCreateSchema: [
    {
      'addresses?': [
        'LegalEntityAddressCreateRequestSchema[]',
        '@',
        'A list of addresses for the entity.',
      ],
      'bank_settings?': 'LegalEntityBankSettingSchema | null',
      'business_description?': ['string | null', '@', 'A description of the business.'],
      'business_designation?': [
        "'exempt_financial_institution' | 'non_operating_business' | null",
        '@',
        'Legal designation associated with the business.',
      ],
      'business_name?': ['string | null', '@', "The business's legal business name."],
      'citizenship_country?': [
        'string | null',
        '@',
        'The country of citizenship for an individual.',
      ],
      'compliance_details?': [{}, '|', 'null'],
      'connection_id?': [
        'string | null',
        '@',
        'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
      ],
      'country_of_incorporation?': [
        'string | null',
        '@',
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      ],
      'date_formed?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe("A business's formation date (YYYY-MM-DD)."),
      'date_of_birth?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe("An individual's date of birth (YYYY-MM-DD)."),
      'documents?': [
        [
          {
            document_type: [
              "'articles_of_incorporation' | 'certificate_of_good_standing' | 'ein_letter' | 'generic' | 'identification_back' | 'identification_front' | 'proof_of_address'",
              '@',
              'A category given to the document, can be `null`.',
            ],
            file_data: ['string', '@', 'Base64-encoded file content for the document.'],
            'filename?': ['string', '@', 'The original filename of the document.'],
          },
          '[]',
        ],
        '@',
        'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
      ],
      'doing_business_as_names?': [
        [
          'string',
          '@',
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        ],
        '[]',
      ],
      'email?': ['string | null', '@', "The entity's primary email."],
      'expected_activity_volume?': [
        'number.integer | null',
        '@',
        'Monthly expected transaction volume in USD.',
      ],
      'external_id?': [
        'string | null',
        '@',
        'An optional user-defined 180 character unique identifier.',
      ],
      'first_name?': ['string | null', '@', "An individual's first name."],
      'identifications?': [
        'IdentificationCreateRequestSchema[]',
        '@',
        'A list of identifications for the legal entity.',
      ],
      'industry_classifications?': [
        'LegalEntityIndustryClassificationSchema[]',
        '@',
        'A list of industry classifications for the legal entity.',
      ],
      'intended_use?': [
        'string | null',
        '@',
        'A description of the intended use of the legal entity.',
      ],
      'last_name?': ['string | null', '@', "An individual's last name."],
      'legal_entity_associations?': [
        'LegalEntityAssociationInlineCreateRequestSchema[] | null',
        '@',
        'The legal entity associations and its child legal entities.',
      ],
      'legal_entity_type?': ["'business' | 'individual'", '@', 'The type of legal entity.'],
      'legal_structure?': [
        "'corporation' | 'llc' | 'non_profit' | 'partnership' | 'sole_proprietorship' | 'trust' | null",
        '@',
        "The business's legal structure.",
      ],
      'listed_exchange?': ['string | null', '@', 'ISO 10383 market identifier code.'],
      'metadata?': [
        { '[string]': 'string' },
        '@',
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ],
      'middle_name?': ['string | null', '@', "An individual's middle name."],
      'operating_jurisdictions?': [
        'string[]',
        '@',
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      ],
      'phone_numbers?': [
        [
          {
            'phone_number?': [
              'string',
              '@',
              'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            ],
          },
          '@',
          'A list of phone numbers in E.164 format.',
        ],
        '[]',
      ],
      'politically_exposed_person?': [
        'boolean | null',
        '@',
        'Whether the individual is a politically exposed person.',
      ],
      'preferred_name?': ['string | null', '@', "An individual's preferred name."],
      'prefix?': ['string | null', '@', "An individual's prefix."],
      'primary_social_media_sites?': [
        'string[]',
        '@',
        "A list of the entity's primary social media URLs.",
      ],
      'regulators?': [
        'LegalEntityRegulatorSchema[] | null',
        '@',
        'Array of regulatory bodies overseeing this institution.',
      ],
      'risk_rating?': [
        "'low' | 'medium' | 'high' | null",
        '@',
        'The risk rating of the legal entity. One of low, medium, high.',
      ],
      'service_provider_legal_entity_id?': [
        'string.uuid | null',
        '@',
        'The UUID of the parent legal entity in the service provider tree.',
      ],
      'suffix?': ['string | null', '@', "An individual's suffix."],
      'terms_of_use?': [
        [
          {
            'accepted_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The ISO 8601 timestamp indicating when the terms of use were accepted.'),
            'ip_address?': [
              'string',
              '@',
              'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
            ],
          },
          '|',
          'null',
        ],
        '@',
        'Acceptance of terms of use by the legal entity.',
      ],
      'third_party_verification?': [
        'ThirdPartyVerificationSchema | null',
        '@',
        'Deprecated. Use `third_party_verifications` instead.',
      ],
      'third_party_verifications?': [
        'ThirdPartyVerificationSchema[]',
        '@',
        'A list of third-party verifications run by external vendors.',
      ],
      'ticker_symbol?': [
        'string | null',
        '@',
        'Stock ticker symbol for publicly traded companies.',
      ],
      'wealth_and_employment_details?': 'LegalEntityWealthEmploymentDetailSchema | null',
      'website?': ['string | null', '@', "The entity's primary website URL."],
      '+': 'reject',
    },
    ':',
    (data) => Object.keys(data).length >= 43,
  ],
}).export().LegalEntityAssociationInlineCreateRequestSchema

export type LegalEntityAssociationInlineCreateRequest =
  typeof LegalEntityAssociationInlineCreateRequestSchema.infer

export const ConnectionLegalEntitySchema = type({
  connection_id: type('string').describe('The ID of the connection.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  legal_entity_id: type('string').describe('The ID of the legal entity.'),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  status: type("'completed' | 'denied' | 'failed' | 'processing' | 'suspended'").describe(
    'The status of the connection legal entity.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  vendor_id: type('string').describe('The ID of the legal entity at the vendor.'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 10)

export type ConnectionLegalEntity = typeof ConnectionLegalEntitySchema.infer

export const ConnectionLegalEntityCreateRequestSchema = type({
  connection_id: type('string').describe('The ID of the connection.'),
  'legal_entity?': type({
    'addresses?': type(LegalEntityAddressCreateRequestSchema)
      .array()
      .describe('A list of addresses for the entity.'),
    'bank_settings?': type(LegalEntityBankSettingSchema).or('null'),
    'business_description?': type('string | null').describe('A description of the business.'),
    'business_designation?': type(
      "'exempt_financial_institution' | 'non_operating_business' | null",
    ).describe('Legal designation associated with the business.'),
    'business_name?': type('string | null').describe("The business's legal business name."),
    'citizenship_country?': type('string | null').describe(
      'The country of citizenship for an individual.',
    ),
    'compliance_details?': type(type({})).or('null'),
    'connection_id?': type('string | null').describe(
      'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
    ),
    'country_of_incorporation?': type('string | null').describe(
      'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
    ),
    'date_formed?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe("A business's formation date (YYYY-MM-DD)."),
    'date_of_birth?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe("An individual's date of birth (YYYY-MM-DD)."),
    'documents?': type(
      type({
        document_type: type(
          "'articles_of_incorporation' | 'certificate_of_good_standing' | 'ein_letter' | 'generic' | 'identification_back' | 'identification_front' | 'proof_of_address'",
        ).describe('A category given to the document, can be `null`.'),
        file_data: type('string').describe('Base64-encoded file content for the document.'),
        'filename?': type('string').describe('The original filename of the document.'),
      }),
    )
      .array()
      .describe(
        'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
      ),
    'doing_business_as_names?': type(
      type('string').describe(
        'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
      ),
    ).array(),
    'email?': type('string | null').describe("The entity's primary email."),
    'expected_activity_volume?': type('number.integer | null').describe(
      'Monthly expected transaction volume in USD.',
    ),
    'external_id?': type('string | null').describe(
      'An optional user-defined 180 character unique identifier.',
    ),
    'first_name?': type('string | null').describe("An individual's first name."),
    'identifications?': type(IdentificationCreateRequestSchema)
      .array()
      .describe('A list of identifications for the legal entity.'),
    'industry_classifications?': type(LegalEntityIndustryClassificationSchema)
      .array()
      .describe('A list of industry classifications for the legal entity.'),
    'intended_use?': type('string | null').describe(
      'A description of the intended use of the legal entity.',
    ),
    'last_name?': type('string | null').describe("An individual's last name."),
    'legal_entity_associations?': type(
      type(LegalEntityAssociationInlineCreateRequestSchema).array(),
    )
      .or('null')
      .describe('The legal entity associations and its child legal entities.'),
    'legal_entity_type?': type("'business' | 'individual'").describe('The type of legal entity.'),
    'legal_structure?': type(
      "'corporation' | 'llc' | 'non_profit' | 'partnership' | 'sole_proprietorship' | 'trust' | null",
    ).describe("The business's legal structure."),
    'listed_exchange?': type('string | null').describe('ISO 10383 market identifier code.'),
    'metadata?': type({ '[string]': 'string' }).describe(
      'Additional data represented as key-value pairs. Both the key and value must be strings.',
    ),
    'middle_name?': type('string | null').describe("An individual's middle name."),
    'operating_jurisdictions?': type('string[]').describe(
      'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
    ),
    'phone_numbers?': type(
      type({
        'phone_number?': type('string').describe(
          'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
        ),
      }).describe('A list of phone numbers in E.164 format.'),
    ).array(),
    'politically_exposed_person?': type('boolean | null').describe(
      'Whether the individual is a politically exposed person.',
    ),
    'preferred_name?': type('string | null').describe("An individual's preferred name."),
    'prefix?': type('string | null').describe("An individual's prefix."),
    'primary_social_media_sites?': type('string[]').describe(
      "A list of the entity's primary social media URLs.",
    ),
    'regulators?': type(type(LegalEntityRegulatorSchema).array())
      .or('null')
      .describe('Array of regulatory bodies overseeing this institution.'),
    'risk_rating?': type("'low' | 'medium' | 'high' | null").describe(
      'The risk rating of the legal entity. One of low, medium, high.',
    ),
    'service_provider_legal_entity_id?': type('string.uuid | null').describe(
      'The UUID of the parent legal entity in the service provider tree.',
    ),
    'suffix?': type('string | null').describe("An individual's suffix."),
    'terms_of_use?': type(
      type({
        'accepted_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The ISO 8601 timestamp indicating when the terms of use were accepted.'),
        'ip_address?': type('string').describe(
          'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
        ),
      }),
    )
      .or('null')
      .describe('Acceptance of terms of use by the legal entity.'),
    'third_party_verification?': type(ThirdPartyVerificationSchema)
      .or('null')
      .describe('Deprecated. Use `third_party_verifications` instead.'),
    'third_party_verifications?': type(ThirdPartyVerificationSchema)
      .array()
      .describe('A list of third-party verifications run by external vendors.'),
    'ticker_symbol?': type('string | null').describe(
      'Stock ticker symbol for publicly traded companies.',
    ),
    'wealth_and_employment_details?': type(LegalEntityWealthEmploymentDetailSchema).or('null'),
    'website?': type('string | null').describe("The entity's primary website URL."),
  }).describe('The legal entity.'),
  'legal_entity_id?': type('string').describe('The ID of the legal entity.'),
})

export type ConnectionLegalEntityCreateRequest =
  typeof ConnectionLegalEntityCreateRequestSchema.infer

export const ConnectionLegalEntityUpdateRequestSchema = type({
  'status?': type("'processing'").describe('The status of the connection legal entity.'),
})

export type ConnectionLegalEntityUpdateRequest =
  typeof ConnectionLegalEntityUpdateRequestSchema.infer

export const CounterpartySchema = type({
  accounts: type(
    type({
      'account_details?': type(AccountDetailSchema).array(),
      'account_type?': ExternalAccountTypeSchema,
      'card_id?': 'string.uuid | null',
      'contact_details?': type(ContactDetailSchema).array(),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'discarded_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'external_id?': type('string | null').describe(
        'An optional user-defined 180 character unique identifier.',
      ),
      'id?': 'string.uuid',
      'ledger_account_id?': type('string.uuid | null').describe(
        'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      ),
      'live_mode?': type('boolean').describe(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
      'metadata?': type({ '[string]': 'string' }).describe(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      'name?': type('string | null').describe(
        "A nickname for the external account. This is only for internal usage and won't affect any payments",
      ),
      'object?': 'string',
      'party_address?': AddressSchema.describe('The address associated with the owner or `null`.'),
      'party_name?': type('string').describe(
        'The legal name of the entity which owns the account.',
      ),
      'party_type?': type("'business' | 'individual' | null").describe(
        'Either `individual` or `business`.',
      ),
      'routing_details?': type(RoutingDetailSchema).array(),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'verification_source?': "'ach_prenote' | 'microdeposits' | 'plaid' | null",
      'verification_status?': "'pending_verification' | 'unverified' | 'verified'",
      '+': 'reject',
    }).narrow((data) => Object.keys(data).length >= 20),
  )
    .array()
    .describe('The accounts for this counterparty.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  email: type('string.email | null').describe("The counterparty's email."),
  external_id: type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  id: 'string.uuid',
  legal_entity_id: type('string.uuid | null').describe('The id of the legal entity.'),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string | null').describe('A human friendly name for this counterparty.'),
  object: 'string',
  send_remittance_advice: type('boolean').describe(
    'Send an email to the counterparty whenever an associated payment order is sent to the bank.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  verification_status: type('string').describe('The verification status of the counterparty.'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 14)

export type Counterparty = typeof CounterpartySchema.infer

export const CounterpartyCollectAccountRequestSchema = type({
  'custom_redirect?': type('string.url').describe(
    'The URL you want your customer to visit upon filling out the form. By default, they will be sent to a Modern Treasury landing page. This must be a valid HTTPS URL if set.',
  ),
  direction: type("'credit' | 'debit'").describe(
    'One of `credit` or `debit`. Use `credit` when you want to pay a counterparty. Use `debit` when you need to charge a counterparty. This field helps us send a more tailored email to your counterparties."',
  ),
  'fields?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'The list of fields you want on the form. This field is optional and if it is not set, will default to [\\"nameOnAccount\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\"]. The full list of options is [\\"name\\", \\"nameOnAccount\\", \\"taxpayerIdentifier\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\", \\"ibanNumber\\", \\"swiftCode\\"].',
    ),
  'send_email?': type('boolean').describe(
    'By default, Modern Treasury will send an email to your counterparty that includes a link to the form they must fill out. However, if you would like to send the counterparty the link, you can set this parameter to `false`. The JSON body will include the link to the secure Modern Treasury form.',
  ),
})

export type CounterpartyCollectAccountRequest = typeof CounterpartyCollectAccountRequestSchema.infer

export const CounterpartyCollectAccountResponseSchema = type({
  form_link: type('string.url').describe(
    'This is the link to the secure Modern Treasury form. By default, Modern Treasury will send an email to your counterparty that includes a link to this form. However, if `send_email` is passed as `false` in the body then Modern Treasury will not send the email and you can send it to the counterparty directly.',
  ),
  id: type('string').describe('The id of the existing counterparty.'),
  is_resend: type('boolean').describe(
    'This field will be `true` if an email requesting account details has already been sent to this counterparty.',
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 3)

export type CounterpartyCollectAccountResponse =
  typeof CounterpartyCollectAccountResponseSchema.infer

export const LegalEntityCreateRequestSchema = type({
  'addresses?': type(LegalEntityAddressCreateRequestSchema)
    .array()
    .describe('A list of addresses for the entity.'),
  'bank_settings?': type(LegalEntityBankSettingSchema).or('null'),
  'business_description?': type('string | null').describe('A description of the business.'),
  'business_designation?': type(
    "'exempt_financial_institution' | 'non_operating_business' | null",
  ).describe('Legal designation associated with the business.'),
  'business_name?': type('string | null').describe("The business's legal business name."),
  'citizenship_country?': type('string | null').describe(
    'The country of citizenship for an individual.',
  ),
  'compliance_details?': type(type({})).or('null'),
  'connection_id?': type('string | null').describe(
    'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
  ),
  'country_of_incorporation?': type('string | null').describe(
    'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
  ),
  'date_formed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("A business's formation date (YYYY-MM-DD)."),
  'date_of_birth?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("An individual's date of birth (YYYY-MM-DD)."),
  'documents?': type(
    type({
      document_type: type(
        "'articles_of_incorporation' | 'certificate_of_good_standing' | 'ein_letter' | 'generic' | 'identification_back' | 'identification_front' | 'proof_of_address'",
      ).describe('A category given to the document, can be `null`.'),
      file_data: type('string').describe('Base64-encoded file content for the document.'),
      'filename?': type('string').describe('The original filename of the document.'),
    }),
  )
    .array()
    .describe(
      'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
    ),
  'doing_business_as_names?': type(
    type('string').describe(
      'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
    ),
  ).array(),
  'email?': type('string | null').describe("The entity's primary email."),
  'expected_activity_volume?': type('number.integer | null').describe(
    'Monthly expected transaction volume in USD.',
  ),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'first_name?': type('string | null').describe("An individual's first name."),
  'identifications?': type(IdentificationCreateRequestSchema)
    .array()
    .describe('A list of identifications for the legal entity.'),
  'industry_classifications?': type(LegalEntityIndustryClassificationSchema)
    .array()
    .describe('A list of industry classifications for the legal entity.'),
  'intended_use?': type('string | null').describe(
    'A description of the intended use of the legal entity.',
  ),
  'last_name?': type('string | null').describe("An individual's last name."),
  'legal_entity_associations?': type(type(LegalEntityAssociationInlineCreateRequestSchema).array())
    .or('null')
    .describe('The legal entity associations and its child legal entities.'),
  legal_entity_type: type("'business' | 'individual'").describe('The type of legal entity.'),
  'legal_structure?': type(
    "'corporation' | 'llc' | 'non_profit' | 'partnership' | 'sole_proprietorship' | 'trust' | null",
  ).describe("The business's legal structure."),
  'listed_exchange?': type('string | null').describe('ISO 10383 market identifier code.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'middle_name?': type('string | null').describe("An individual's middle name."),
  'operating_jurisdictions?': type('string[]').describe(
    'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
  ),
  'phone_numbers?': type(
    type({
      'phone_number?': type('string').describe(
        'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
      ),
    }).describe('A list of phone numbers in E.164 format.'),
  ).array(),
  'politically_exposed_person?': type('boolean | null').describe(
    'Whether the individual is a politically exposed person.',
  ),
  'preferred_name?': type('string | null').describe("An individual's preferred name."),
  'prefix?': type('string | null').describe("An individual's prefix."),
  'primary_social_media_sites?': type('string[]').describe(
    "A list of the entity's primary social media URLs.",
  ),
  'regulators?': type(type(LegalEntityRegulatorSchema).array())
    .or('null')
    .describe('Array of regulatory bodies overseeing this institution.'),
  'risk_rating?': type("'low' | 'medium' | 'high' | null").describe(
    'The risk rating of the legal entity. One of low, medium, high.',
  ),
  'service_provider_legal_entity_id?': type('string.uuid | null').describe(
    'The UUID of the parent legal entity in the service provider tree.',
  ),
  'status?': type("'draft'").describe(
    "Set to draft to create the legal entity as a draft. Omit to create it as pending. Inline child legal entities take the parent's status.",
  ),
  'suffix?': type('string | null').describe("An individual's suffix."),
  'terms_of_use?': type(
    type({
      'accepted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The ISO 8601 timestamp indicating when the terms of use were accepted.'),
      'ip_address?': type('string').describe(
        'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
      ),
    }),
  )
    .or('null')
    .describe('Acceptance of terms of use by the legal entity.'),
  'third_party_verification?': type(ThirdPartyVerificationSchema)
    .or('null')
    .describe('Deprecated. Use `third_party_verifications` instead.'),
  'third_party_verifications?': type(ThirdPartyVerificationSchema)
    .array()
    .describe('A list of third-party verifications run by external vendors.'),
  'ticker_symbol?': type('string | null').describe(
    'Stock ticker symbol for publicly traded companies.',
  ),
  'wealth_and_employment_details?': type(LegalEntityWealthEmploymentDetailSchema).or('null'),
  'website?': type('string | null').describe("The entity's primary website URL."),
})

export type LegalEntityCreateRequest = typeof LegalEntityCreateRequestSchema.infer

export const CounterpartyCreateRequestSchema = type({
  'accounts?': type(
    type({
      'account_details?': type(
        type({
          account_number: 'string',
          'account_number_type?':
            "'arbitrum_address' | 'au_number' | 'avalanche_address' | 'base_address' | 'card_token' | 'clabe' | 'ethereum_address' | 'hk_number' | 'iban' | 'id_number' | 'nz_number' | 'other' | 'polygon_address' | 'sg_number' | 'solana_address'",
        }),
      ).array(),
      'account_type?': ExternalAccountTypeSchema,
      'contact_details?': type(ContactDetailCreateRequestSchema).array(),
      'external_id?': type('string | null').describe(
        'An optional user-defined 180 character unique identifier.',
      ),
      'ledger_account?': LedgerAccountCreateRequestSchema.describe(
        'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
      ),
      'metadata?': type({ '[string]': 'string' }).describe(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      'name?': type('string | null').describe(
        "A nickname for the external account. This is only for internal usage and won't affect any payments",
      ),
      'party_address?': AddressRequestSchema.describe('Required if receiving wire payments.'),
      'party_identifier?': 'string',
      'party_name?': type('string').describe(
        "If this value isn't provided, it will be inherited from the counterparty's name.",
      ),
      'party_type?': type("'business' | 'individual' | null").describe(
        'Either `individual` or `business`.',
      ),
      'plaid_processor_token?': type('string').describe(
        "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
      ),
      'routing_details?': type(
        type({
          'payment_type?': type.enumerated(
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
          ),
          routing_number: 'string',
          routing_number_type: type.enumerated(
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
          ),
        }),
      ).array(),
    }),
  )
    .array()
    .describe('The accounts for this counterparty.'),
  'email?': type('string.email | null').describe("The counterparty's email."),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'legal_entity?': LegalEntityCreateRequestSchema,
  'legal_entity_id?': type('string.uuid | null').describe('The id of the legal entity.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string | null').describe('A human friendly name for this counterparty.'),
  'send_remittance_advice?': type('boolean').describe(
    'Send an email to the counterparty whenever an associated payment order is sent to the bank.',
  ),
  'taxpayer_identifier?': type('string').describe('Either a valid SSN or EIN.'),
  'verification_status?': type('string').describe('The verification status of the counterparty.'),
})

export type CounterpartyCreateRequest = typeof CounterpartyCreateRequestSchema.infer

export const CounterpartyUpdateRequestSchema = type({
  'email?': type('string.email').describe('A new email for the counterparty.'),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'legal_entity_id?': type('string.uuid | null').describe('The id of the legal entity.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
  ),
  'name?': type('string').describe('A new name for the counterparty. Will only update if passed.'),
  'send_remittance_advice?': type('boolean').describe(
    'If this is `true`, Modern Treasury will send an email to the counterparty whenever an associated payment order is sent to the bank.',
  ),
  'taxpayer_identifier?': type('string').describe('Either a valid SSN or EIN.'),
})

export type CounterpartyUpdateRequest = typeof CounterpartyUpdateRequestSchema.infer

export const CurrentLedgerAccountBalanceStateSchema = type({
  balances: LedgerBalancesSchema,
  ledger_account_lock_version: type('number.integer').describe(
    'The current lock version of the ledger account.',
  ),
  triggered: type('boolean').describe(
    "If `true`, the ledger account's balances satisfy the `alert_condition` at this lock version.",
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 3)

export type CurrentLedgerAccountBalanceState = typeof CurrentLedgerAccountBalanceStateSchema.infer

export const DocumentCreateRequestSchema = type({
  'document_type?': type('string').describe('A category given to the document, can be `null`.'),
  'documentable_id?': type('string').describe('The unique identifier for the associated object.'),
  'documentable_type?':
    "'connection' | 'counterparty' | 'expected_payment' | 'identification' | 'incoming_payment_detail' | 'internal_account' | 'legal_entity' | 'payment_order' | 'return' | 'transaction'",
  file: 'File',
})

export type DocumentCreateRequest = typeof DocumentCreateRequestSchema.infer

export const EmbeddableFlowSchema = type({
  client_token: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  options: type(
    type(type({ legal_entity_id: 'string.uuid', type: "'individual'", '+': 'reject' })).or(
      type({
        counterparty_id: 'string.uuid | null',
        external_account_id: 'string.uuid | null',
        payment_types: 'string[]',
        receiving_countries: 'string[]',
        '+': 'reject',
      }),
    ),
  ).or(
    type({
      amount: 'number.integer',
      counterparty_id: 'string.uuid | null',
      currency: 'string',
      direction: "'credit' | 'debit'",
      due_date: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      effective_date_selection_enabled: 'boolean',
      existing_external_accounts_filter: "'verified' | null",
      external_account_collection: "'enabled' | 'disabled'",
      originating_account_id: 'string.uuid',
      payment_order_id: 'string.uuid | null',
      receiving_account_id: 'string.uuid | null',
      selected_effective_date: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      '+': 'reject',
    }),
  ),
  status: type("'cancelled' | 'completed' | 'expired' | 'pending'").describe(
    'The current status of the underlying flow.',
  ),
  template: "'legal_entity_onboarding' | 'account_collection' | 'payment'",
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 10)
  .narrow((data) => Object.keys(data).length <= 10)

export type EmbeddableFlow = typeof EmbeddableFlowSchema.infer

export const PaymentFlowCreateRequestSchema = type({
  amount: type('number.integer').describe(
    "Required. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
  ),
  counterparty_id: type('string.uuid').describe(
    'Required. The ID of a counterparty associated with the payment. As part of the payment workflow an external account will be associated with this model.',
  ),
  currency: type('string').describe('Required. The currency of the payment.'),
  direction: type("'credit' | 'debit'").describe(
    "Required. Describes the direction money is flowing in the transaction. Can only be `debit`. A `debit` pulls money from someone else's account to your own.",
  ),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Optional. Can only be passed in when `effective_date_selection_enabled` is `true`. When set, the due date is shown to your end-user in the pre-built UI as they are selecting a payment `effective_date`.',
  ),
  originating_account_id: type('string.uuid').describe(
    "Required. The ID of one of your organization's internal accounts.",
  ),
})

export type PaymentFlowCreateRequest = typeof PaymentFlowCreateRequestSchema.infer

export const EmbeddableFlowCreateRequestSchema = type({
  options: type(type(AccountCollectionFlowCreateRequestSchema).or(PaymentFlowCreateRequestSchema))
    .or(type({ type: "'individual'", '+': 'reject' }))
    .describe("The parameters for the selected template's flow."),
  template: "'legal_entity_onboarding' | 'account_collection' | 'payment'",
  '+': 'reject',
})

export type EmbeddableFlowCreateRequest = typeof EmbeddableFlowCreateRequestSchema.infer

export const EmbeddableFlowUpdateRequestSchema = type({
  status: type("'cancelled'").describe(
    'The updated status of the flow. Can only be used to mark the flow as `cancelled`.',
  ),
  '+': 'reject',
})

export type EmbeddableFlowUpdateRequest = typeof EmbeddableFlowUpdateRequestSchema.infer

export const ErrorMessageSchema = type({
  errors: type({
    'code?':
      "'parameter_invalid' | 'parameter_missing' | 'resource_not_found' | 'not_found' | 'forbidden' | 'invalid_ip' | 'invalid_key' | 'header_invalid' | 'expired_key' | 'conflict' | 'too_many_requests'",
    'message?': 'string',
    'parameter?': 'string',
  }),
})

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const EventSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  data: type('unknown').describe('The body of the event.'),
  entity_id: type('string.uuid').describe('The ID of the entity for the event.'),
  event_name: type('string').describe('The name of the event.'),
  event_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the event.'),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  resource: type('string').describe('The type of resource for the event.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 10)

export type Event = typeof EventSchema.infer

export const ExternalAccountSchema = type({
  account_details: type(AccountDetailSchema).array(),
  account_type: ExternalAccountTypeSchema,
  card_id: 'string.uuid | null',
  contact_details: type(ContactDetailSchema).array(),
  counterparty_id: 'string.uuid | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  external_id: type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  id: 'string.uuid',
  ledger_account_id: type('string.uuid | null').describe(
    'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string | null').describe(
    "A nickname for the external account. This is only for internal usage and won't affect any payments",
  ),
  object: 'string',
  party_address: AddressSchema.describe('The address associated with the owner or `null`.'),
  party_name: type('string').describe('The legal name of the entity which owns the account.'),
  party_type: type("'business' | 'individual' | null").describe(
    'Either `individual` or `business`.',
  ),
  routing_details: type(RoutingDetailSchema).array(),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  verification_source: "'ach_prenote' | 'microdeposits' | 'plaid' | null",
  verification_status: "'pending_verification' | 'unverified' | 'verified'",
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 21)

export type ExternalAccount = typeof ExternalAccountSchema.infer

export const ExternalAccountCompleteVerificationRequestSchema = type({
  'amounts?': type('number.integer[]').and(type('unknown[] <= 2')),
})

export type ExternalAccountCompleteVerificationRequest =
  typeof ExternalAccountCompleteVerificationRequestSchema.infer

export const ExternalAccountCreateRequestSchema = type({
  'account_details?': type(
    type({
      account_number: 'string',
      'account_number_type?':
        "'arbitrum_address' | 'au_number' | 'avalanche_address' | 'base_address' | 'card_token' | 'clabe' | 'ethereum_address' | 'hk_number' | 'iban' | 'id_number' | 'nz_number' | 'other' | 'polygon_address' | 'sg_number' | 'solana_address'",
    }),
  ).array(),
  'account_type?': ExternalAccountTypeSchema,
  'contact_details?': type(ContactDetailCreateRequestSchema).array(),
  counterparty_id: 'string.uuid | null',
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'ledger_account?': LedgerAccountCreateRequestSchema.describe(
    'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'name?': type('string | null').describe(
    "A nickname for the external account. This is only for internal usage and won't affect any payments",
  ),
  'party_address?': AddressRequestSchema.describe('Required if receiving wire payments.'),
  'party_identifier?': 'string',
  'party_name?': type('string').describe(
    "If this value isn't provided, it will be inherited from the counterparty's name.",
  ),
  'party_type?': type("'business' | 'individual' | null").describe(
    'Either `individual` or `business`.',
  ),
  'plaid_processor_token?': type('string').describe(
    "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
  ),
  'routing_details?': type(
    type({
      'payment_type?': type.enumerated(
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
      ),
      routing_number: 'string',
      routing_number_type: type.enumerated(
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
      ),
    }),
  ).array(),
})

export type ExternalAccountCreateRequest = typeof ExternalAccountCreateRequestSchema.infer

export const ExternalAccountUpdateRequestSchema = type({
  'account_type?': ExternalAccountTypeSchema,
  'counterparty_id?': 'string.uuid | null',
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
  ),
  'name?': type('string | null').describe(
    "A nickname for the external account. This is only for internal usage and won't affect any payments",
  ),
  'party_address?': type(AddressRequestSchema).or('null'),
  'party_name?': type('string').describe(
    "If this value isn't provided, it will be inherited from the counterparty's name.",
  ),
  'party_type?': type("'business' | 'individual' | null").describe(
    'Either `individual` or `business`.',
  ),
})

export type ExternalAccountUpdateRequest = typeof ExternalAccountUpdateRequestSchema.infer

export const ExternalAccountVerificationAttemptSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  external_account_id: type('string.uuid').describe('The ID of the external account.'),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  originating_account_id: type('string.uuid').describe(
    'The ID of the internal account where the micro-deposits originate from.',
  ),
  payment_type: type
    .enumerated(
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
    )
    .describe(
      'The type of payment that can be made to this account. Can be `ach`, `eft`, or `rtp`.',
    ),
  priority: type("'high' | 'normal' | null").describe(
    'The priority of the payment. Can be `normal` or `high`.',
  ),
  status: type("'cancelled' | 'failed' | 'pending_verification' | 'verified'").describe(
    'The status of the verification attempt. Can be `pending_verification`, `verified`, `failed`, or `cancelled`.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 10)

export type ExternalAccountVerificationAttempt =
  typeof ExternalAccountVerificationAttemptSchema.infer

export const ExternalAccountVerifyRequestSchema = type({
  'currency?': CurrencySchema.describe('Defaults to the currency of the originating account.'),
  'fallback_type?': type("'ach'").describe(
    'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (payment_type=rtp and fallback_type=ach)',
  ),
  originating_account_id: type('string.uuid').describe(
    'The ID of the internal account where the micro-deposits originate from. Both credit and debit capabilities must be enabled.',
  ),
  payment_type: type
    .enumerated(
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
    )
    .describe('Can be `ach`, `eft`, or `rtp`.'),
  'priority?': type("'high' | 'normal'").describe(
    'Either `normal` or `high`. For ACH payments, `high` represents a same-day ACH transfer. This will apply to both `payment_type` and `fallback_type`.',
  ),
})

export type ExternalAccountVerifyRequest = typeof ExternalAccountVerifyRequestSchema.infer

export const ForeignExchangeQuoteSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  effective_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp until when the quoted rate is valid.'),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp until which the quote must be booked by.'),
  foreign_exchange_indicator: type('string').describe(
    'Either `fixed_to_variable` if the `base_amount` was specified, or `variable_to_fixed` if the `target_amount` was specified when requesting the quote.',
  ),
  foreign_exchange_rate: ForeignExchangeRateSchema.describe(
    'The serialized rate information represented by this quote.',
  ),
  id: 'string.uuid',
  internal_account_id: type('string.uuid').describe(
    'The ID for the `InternalAccount` this quote is associated with.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'vendor_id?': type('string').describe('This vendor assigned ID for this quote.'),
  '+': 'reject',
})

export type ForeignExchangeQuote = typeof ForeignExchangeQuoteSchema.infer

export const ForeignExchangeQuoteCreateRequestSchema = type({
  'base_amount?': type('number.integer').describe(
    'Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount.',
  ),
  'base_currency?': CurrencySchema.describe(
    'Currency to convert, often called the "sell" currency.',
  ),
  'effective_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp until when the quoted rate is valid.'),
  internal_account_id: type('string.uuid').describe(
    'The ID for the `InternalAccount` this quote is associated with.',
  ),
  'target_amount?': type('number.integer').describe(
    'Amount in the lowest denomination of the `target_currency`, often called the "buy" amount.',
  ),
  target_currency: CurrencySchema.describe(
    'Currency to convert the `base_currency` to, often called the "buy" currency.',
  ),
  '+': 'reject',
})

export type ForeignExchangeQuoteCreateRequest = typeof ForeignExchangeQuoteCreateRequestSchema.infer

export const IdentificationUpdateRequestSchema = type({
  'expiration_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date when the Identification is no longer considered valid by the issuing authority.',
    ),
  'id_number?': type('string').describe('The ID number of identification document.'),
  'id_type?': type
    .enumerated(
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
    )
    .describe('The type of ID number.'),
  'issuing_country?': type('string | null').describe(
    'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
  ),
  'issuing_region?': type('string | null').describe(
    'The region in which the identifcation was issued.',
  ),
})

export type IdentificationUpdateRequest = typeof IdentificationUpdateRequestSchema.infer

export const IncomingPaymentDetailSchema = type({
  amount: type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  as_of_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date on which the corresponding transaction will occur.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  currency: CurrencySchema.describe('The currency of the incoming payment detail.'),
  data: type('unknown').describe(
    'The raw data from the payment pre-notification file that we get from the bank.',
  ),
  direction: type("'credit' | 'debit'").describe('One of `credit` or `debit`.'),
  failure_reason: type('string | null').describe(
    'The reason the incoming payment detail failed, or `null`.',
  ),
  id: 'string.uuid',
  internal_account_id: type('string.uuid').describe(
    'The ID of the Internal Account for the incoming payment detail. This is always present.',
  ),
  ledger_transaction_id: type('string.uuid | null').describe(
    'The ID of the ledger transaction linked to the incoming payment detail or `null`.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  'originating_account_number?': type('string | null').describe(
    'The account number of the originating account for the incoming payment detail.',
  ),
  originating_account_number_safe: type('string | null').describe(
    'The last 4 digits of the originating account_number for the incoming payment detail.',
  ),
  originating_account_number_type: type(
    "'arbitrum_address' | 'au_number' | 'avalanche_address' | 'base_address' | 'card_token' | 'clabe' | 'ethereum_address' | 'hk_number' | 'iban' | 'id_number' | 'nz_number' | 'other' | 'polygon_address' | 'sg_number' | 'solana_address'",
  )
    .or('null')
    .describe('The type of the originating account number for the incoming payment detail.'),
  'originating_party_address?': type(AddressSchema)
    .or('null')
    .describe('The address of the originating party for the incoming payment detail, or `null`.'),
  'originating_party_name?': type('string | null').describe(
    'The name of the originating party for the incoming payment detail.',
  ),
  'originating_party_vendor_identifier?': type('string | null').describe(
    'The vendor-assigned identifier for the originating party of the incoming payment detail, or `null`.',
  ),
  originating_routing_number: type('string | null').describe(
    'The routing number of the originating account for the incoming payment detail.',
  ),
  originating_routing_number_type: type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe('The type of the originating routing number for the incoming payment detail.'),
  'receiving_account_number?': type('string | null').describe(
    'The account number of the receiving account for the incoming payment detail, or `null`.',
  ),
  'receiving_account_number_safe?': type('string | null').describe(
    'The last 4 digits of the receiving account number for the incoming payment detail, or `null`.',
  ),
  reconciliation_status: type("'unreconciled' | 'tentatively_reconciled' | 'reconciled'").describe(
    'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
  ),
  status: type("'completed' | 'failed' | 'held' | 'pending' | 'returned'").describe(
    'The current status of the incoming payment order. One of `pending`, `completed`, `returned`, `failed`, or `held`.',
  ),
  subtype: type('string | null').describe(
    'An additional layer of classification for the type of incoming payment detail. For example, a `type` of `stablecoin` may have a `subtype` of `ethereum` or `solana`.',
  ),
  transaction_id: type('string.uuid | null').describe(
    'The ID of the reconciled Transaction or `null`.',
  ),
  transaction_line_item_id: type('string.uuid | null').describe(
    'The ID of the reconciled Transaction Line Item or `null`.',
  ),
  type: type(
    "'ach' | 'au_becs' | 'bacs' | 'book' | 'check' | 'eft' | 'neft' | 'nz_becs' | 'rtp' | 'sepa' | 'stablecoin' | 'wire' | 'zengin'",
  ).describe('One of: `ach`, `book`, `check`, `eft`, `rtp`, `sepa`, or `wire`.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  vendor_id: type('string.uuid | null').describe('The identifier of the vendor bank.'),
  virtual_account: type(VirtualAccountSchema)
    .or('null')
    .describe(
      'If the incoming payment detail is in a virtual account, the serialized virtual account object.',
    ),
  virtual_account_id: type('string.uuid | null').describe(
    'If the incoming payment detail is in a virtual account, the ID of the Virtual Account.',
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 27)

export type IncomingPaymentDetail = typeof IncomingPaymentDetailSchema.infer

export const IncomingPaymentDetailCreateRequestSchema = type({
  'amount?': type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  'as_of_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Defaults to today.'),
  'currency?': type(
    CurrencySchema.describe('Defaults to the currency of the originating account.'),
  ).or('null'),
  'data?': type(type({}))
    .or('null')
    .describe(
      'An object passed through to the simulated IPD that could reflect what a vendor would pass. For `type: check` with `subtype: lockbox` (sandbox Modern Treasury payment accounts only), `data` must include `payor_name`, otherwise the request returns 422.',
    ),
  'description?': type('string | null').describe('Defaults to a random description.'),
  'direction?': type("'credit' | 'debit'").describe('One of `credit`, `debit`.'),
  'internal_account_id?': type('string.uuid').describe('The ID of one of your internal accounts.'),
  'subtype?': type('string | null').describe(
    'An additional layer of classification for the type of incoming payment detail, e.g. `ethereum` for a `stablecoin` type. For `type: check`, `subtype: lockbox` simulates a lockbox check deposit.',
  ),
  type: type(
    "'ach' | 'au_becs' | 'bacs' | 'book' | 'check' | 'eft' | 'neft' | 'nz_becs' | 'rtp' | 'sepa' | 'stablecoin' | 'wire' | 'zengin'",
  ).describe('One of `ach`, `wire`, `check`.'),
  'virtual_account_id?': type('string.uuid | null').describe(
    'An optional parameter to associate the incoming payment detail to a virtual account.',
  ),
})

export type IncomingPaymentDetailCreateRequest =
  typeof IncomingPaymentDetailCreateRequestSchema.infer

export const IncomingPaymentDetailUpdateRequestSchema = type({
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
  ),
})

export type IncomingPaymentDetailUpdateRequest =
  typeof IncomingPaymentDetailUpdateRequestSchema.infer

export const InternalAccountCreateRequestSchema = type({
  'account_capabilities?': type(AccountCapabilitySchema)
    .array()
    .describe(
      'An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them.',
    ),
  'account_type?': type(
    "'cash' | 'checking' | 'general_ledger' | 'loan' | 'non_resident' | 'other' | 'overdraft' | 'savings'",
  ).describe(
    'The account type, used to provision the appropriate account at the financial institution.',
  ),
  'allowed_ach_debit_company_ids?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
    ).array(),
  )
    .or('null')
    .describe(
      'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
    ),
  'connection_id?': type('string').describe(
    'The identifier of the financial institution the account belongs to. If not provided, defaults to the default connection, or the sole connection if only one exists.',
  ),
  'counterparty_id?': type('string').describe('The Counterparty associated to this account.'),
  currency: type("'USD' | 'CAD' | 'USDC' | 'USDT' | 'PYUSD' | 'USDG'").describe(
    'The currency of the internal account. Supports fiat and stablecoin currencies.',
  ),
  'debitable?': type('boolean | null').describe(
    'Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection.',
  ),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'legal_entity_id?': type('string').describe('The LegalEntity associated to this account.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string').describe('The nickname of the account.'),
  'parent_account_id?': type('string').describe('The parent internal account of this new account.'),
  'party_address?': type({
    country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
    line1: 'string',
    'line2?': 'string',
    locality: type('string').describe(
      'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
    ),
    postal_code: type('string').describe('The postal code of the address.'),
    region: type('string').describe(
      'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
    ),
  }).describe('The address associated with the owner or null.'),
  'party_name?': type('string | null').describe(
    'The legal name of the entity which owns the account.',
  ),
  'party_type?': type("'individual' | 'business' | null").describe(
    'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
  ),
  'requested_account_number_types?': type(
    "'arbitrum_address' | 'avalanche_address' | 'base_address' | 'ethereum_address' | 'polygon_address' | 'solana_address'",
  )
    .array()
    .describe('An array of account number types requested for provisioning.'),
  'title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      'The account title at the financial institution, used in place of the party name. Defaults to the party name if not set. Only applicable to accounts created under supported connections. Please reach out to your customer success manager to enable this capability for your program.',
    ),
  'vendor_attributes?': type({ '[string]': 'string' }).describe(
    'A hash of vendor specific attributes that will be used when creating the account at the vendor specified by the given connection.',
  ),
})

export type InternalAccountCreateRequest = typeof InternalAccountCreateRequestSchema.infer

export const InternalAccountUpdateRequestSchema = type({
  'allowed_ach_debit_company_ids?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
    ).array(),
  )
    .or('null')
    .describe(
      'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
    ),
  'contra_ledger_account_id?': type('string').describe(
    'The Contra Ledger Account associated to this account.',
  ),
  'counterparty_id?': type('string').describe('The Counterparty associated to this account.'),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'ledger_account_id?': type('string').describe('The Ledger Account associated to this account.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
  ),
  'name?': type('string').describe('The nickname for the internal account.'),
  'parent_account_id?': type('string').describe('The parent internal account for this account.'),
  'party_address?': type(AddressRequestSchema)
    .or('null')
    .describe(
      "The address associated with the owner of the internal account. Updating this value does not guarantee that the new address matches the address on record with the account's bank; you are responsible for verifying that the address is accurate.",
    ),
  'party_type?': type("'individual' | 'business' | null").describe(
    'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
  ),
  'status?': type("'pending_closure'").describe(
    'Requests closure of the internal account. The resulting status may be `closed` for vendors that close synchronously.',
  ),
})

export type InternalAccountUpdateRequest = typeof InternalAccountUpdateRequestSchema.infer

export const InvoiceSchema = type({
  amount_paid: type('number.integer').describe(
    "Amount paid on the invoice in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
  ),
  amount_remaining: type('number.integer').describe(
    "Amount remaining due on the invoice in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
  ),
  contact_details: type(ContactDetailSchema)
    .array()
    .describe("The invoicer's contact details displayed at the top of the invoice."),
  counterparty_billing_address: type(
    type({
      country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      line1: 'string',
      'line2?': 'string',
      locality: type('string').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      postal_code: type('string').describe('The postal code of the address.'),
      region: type('string').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe("The counterparty's billing address."),
  counterparty_id: type('string').describe('The ID of the counterparty receiving the invoice.'),
  counterparty_shipping_address: type(
    type({
      country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      line1: 'string',
      'line2?': 'string',
      locality: type('string').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      postal_code: type('string').describe('The postal code of the address.'),
      region: type('string').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe("The counterparty's shipping address where physical goods should be delivered."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  currency: CurrencySchema.describe(
    'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
  ),
  description: type('string').describe('An optional free-form description of the invoice.'),
  due_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A future date by when the invoice needs to be paid.'),
  expected_payments: type(ExpectedPaymentSchema)
    .array()
    .describe('The expected payments created for an unpaid invoice.'),
  fallback_payment_method: type('string | null').describe(
    'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
  ),
  hosted_url: type('string').describe(
    'The URL of the hosted web UI where the invoice can be viewed.',
  ),
  id: 'string.uuid',
  invoicer_address: type(
    type({
      country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      line1: 'string',
      'line2?': 'string',
      locality: type('string').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      postal_code: type('string').describe('The postal code of the address.'),
      region: type('string').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe("The invoice issuer's business address."),
  invoicer_name: type('string | null').describe(
    'The name of the issuer for the invoice. Defaults to the name of the Organization.',
  ),
  issued_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which the invoice was issued.'),
  ledger_account_settlement_id: type('string.uuid | null').describe(
    'The ledger account settlement object linked to the invoice.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'Additional data represented as key-value pairs. Both the key and value must be strings.',
    ),
  notification_email_addresses: type('string[] | null').describe(
    "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
  ),
  notifications_enabled: type('boolean').describe(
    'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
  ),
  number: type('string').describe(
    'A unique record number assigned to each invoice that is issued.',
  ),
  object: 'string',
  originating_account_id: type('string').describe(
    'The ID of the internal account the invoice should be paid to.',
  ),
  paid_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which the invoice was paid.'),
  payment_effective_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    ),
  payment_method: type("'ui' | 'manual' | 'automatic' | null").describe(
    'When opening an invoice, whether to show the embedded payment UI , automatically debit the recipient, or rely on manual payment from the recipient.',
  ),
  payment_orders: type(PaymentOrderSchema)
    .array()
    .describe('The payment orders created for paying the invoice through the invoice payment UI.'),
  payment_type: type("'eft' | 'ach' | null").describe('One of `ach` or `eft`.'),
  pdf_url: type('string | null').describe('The URL where the invoice PDF can be downloaded.'),
  receiving_account_id: type('string.uuid | null').describe(
    'The receiving account ID. Can be an `internal_account`.',
  ),
  recipient_email: type('string | null').describe(
    "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
  ),
  recipient_name: type('string | null').describe(
    "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
  ),
  remind_after_overdue_days: type('number.integer[] | null').describe(
    'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
  ),
  status: type(
    "'draft' | 'paid' | 'partially_paid' | 'payment_pending' | 'unpaid' | 'voided'",
  ).describe('The status of the invoice.'),
  total_amount: type('number.integer').describe(
    "Total amount due in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
  ),
  transaction_line_item_ids: type('string.uuid[]').describe(
    'IDs of transaction line items associated with an invoice.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  virtual_account_id: type('string.uuid | null').describe(
    'The ID of the virtual account the invoice should be paid to.',
  ),
  voided_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which the invoice was voided.'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 41)

export type Invoice = typeof InvoiceSchema.infer

export const InvoiceLineItemCreateRequestSchema = type({
  'description?': type('string').describe('An optional free-form description of the line item.'),
  'direction?': type('string').describe(
    "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string').describe('The name of the line item, typically a product or SKU name.'),
  'quantity?': type('number.integer').describe(
    'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
  ),
  unit_amount: type('number.integer').describe(
    "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
  ),
  'unit_amount_decimal?': type('string').describe(
    "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
  ),
})

export type InvoiceLineItemCreateRequest = typeof InvoiceLineItemCreateRequestSchema.infer

export const InvoiceCreateRequestSchema = type({
  'auto_advance?': type('boolean | null').describe(
    'When true, the invoice will progress to unpaid automatically and cannot be edited after entering that state. If the invoice fails to progress to unpaid, the errors will be returned and the invoice will not be created.',
  ),
  'contact_details?': type(ContactDetailSchema)
    .array()
    .describe("The invoicer's contact details displayed at the top of the invoice."),
  'counterparty_billing_address?': type(
    type({
      country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      line1: 'string',
      'line2?': 'string',
      locality: type('string').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      postal_code: type('string').describe('The postal code of the address.'),
      region: type('string').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe("The counterparty's billing address."),
  counterparty_id: type('string').describe('The ID of the counterparty receiving the invoice.'),
  'counterparty_shipping_address?': type(
    type({
      country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      line1: 'string',
      'line2?': 'string',
      locality: type('string').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      postal_code: type('string').describe('The postal code of the address.'),
      region: type('string').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe("The counterparty's shipping address where physical goods should be delivered."),
  'currency?': CurrencySchema.describe(
    'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
  ),
  'description?': type('string').describe('A free-form description of the invoice.'),
  due_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A future date by when the invoice needs to be paid.'),
  'fallback_payment_method?': type('string | null').describe(
    'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
  ),
  'invoice_line_items?': type(type(InvoiceLineItemCreateRequestSchema).array())
    .or('null')
    .describe(
      'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
    ),
  'invoicer_address?': type(
    type({
      country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      line1: 'string',
      'line2?': 'string',
      locality: type('string').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      postal_code: type('string').describe('The postal code of the address.'),
      region: type('string').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe("The invoice issuer's business address."),
  'invoicer_name?': type('string | null').describe(
    'The name of the issuer for the invoice. Defaults to the name of the Organization.',
  ),
  'metadata?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'Additional data represented as key-value pairs. Both the key and value must be strings.',
    ),
  'notification_email_addresses?': type('string[] | null').describe(
    "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
  ),
  'notifications_enabled?': type('boolean').describe(
    'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
  ),
  originating_account_id: type('string').describe(
    'The ID of the internal account the invoice should be paid to.',
  ),
  'payment_effective_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
  ),
  'payment_method?': type("'ui' | 'manual' | 'automatic'").describe(
    "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
  ),
  'payment_type?': PaymentOrderTypeSchema,
  'receiving_account_id?': type('string.uuid').describe(
    'The receiving account ID. Can be an `external_account`.',
  ),
  'recipient_email?': type('string | null').describe(
    "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
  ),
  'recipient_name?': type('string | null').describe(
    "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
  ),
  'remind_after_overdue_days?': type('number.integer[] | null').describe(
    'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
  ),
  'virtual_account_id?': type('string.uuid | null').describe(
    'The ID of the virtual account the invoice should be paid to.',
  ),
})

export type InvoiceCreateRequest = typeof InvoiceCreateRequestSchema.infer

export const InvoiceLineItemSchema = type({
  amount: type('number.integer').describe(
    "The total amount for this line item specified in the invoice currency's smallest unit.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: type('string').describe('An optional free-form description of the line item.'),
  direction: type('string').describe(
    "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
  ),
  id: 'string.uuid',
  invoice_id: type('string').describe('The ID of the invoice for this line item.'),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string').describe('The name of the line item, typically a product or SKU name.'),
  object: 'string',
  quantity: type('number.integer').describe(
    'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
  ),
  unit_amount: type('number.integer').describe(
    "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
  ),
  unit_amount_decimal: type('string').describe(
    "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 14)

export type InvoiceLineItem = typeof InvoiceLineItemSchema.infer

export const InvoiceLineItemUpdateRequestSchema = type({
  'description?': type('string').describe('An optional free-form description of the line item.'),
  'direction?': type('string').describe(
    "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'name?': type('string').describe('The name of the line item, typically a product or SKU name.'),
  'quantity?': type('number.integer').describe(
    'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
  ),
  'unit_amount?': type('number.integer').describe(
    "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
  ),
  'unit_amount_decimal?': type('string').describe(
    "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
  ),
})

export type InvoiceLineItemUpdateRequest = typeof InvoiceLineItemUpdateRequestSchema.infer

export const InvoiceUpdateRequestSchema = type({
  'contact_details?': type(ContactDetailSchema)
    .array()
    .describe("The invoicer's contact details displayed at the top of the invoice."),
  'counterparty_billing_address?': type(
    type({
      country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      line1: 'string',
      'line2?': 'string',
      locality: type('string').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      postal_code: type('string').describe('The postal code of the address.'),
      region: type('string').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe("The counterparty's billing address."),
  'counterparty_id?': type('string').describe('The ID of the counterparty receiving the invoice.'),
  'counterparty_shipping_address?': type(
    type({
      country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      line1: 'string',
      'line2?': 'string',
      locality: type('string').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      postal_code: type('string').describe('The postal code of the address.'),
      region: type('string').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe("The counterparty's shipping address where physical goods should be delivered."),
  'currency?': CurrencySchema.describe(
    'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
  ),
  'description?': type('string').describe('A free-form description of the invoice.'),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A future date by when the invoice needs to be paid.'),
  'fallback_payment_method?': type('string | null').describe(
    'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
  ),
  'invoice_line_items?': type(type(InvoiceLineItemCreateRequestSchema).array())
    .or('null')
    .describe(
      'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
    ),
  'invoicer_address?': type(
    type({
      country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      line1: 'string',
      'line2?': 'string',
      locality: type('string').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      postal_code: type('string').describe('The postal code of the address.'),
      region: type('string').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe("The invoice issuer's business address."),
  'invoicer_name?': type('string | null').describe(
    'The name of the issuer for the invoice. Defaults to the name of the Organization.',
  ),
  'metadata?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'Additional data represented as key-value pairs. Both the key and value must be strings.',
    ),
  'notification_email_addresses?': type('string[] | null').describe(
    "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
  ),
  'notifications_enabled?': type('boolean').describe(
    'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
  ),
  'originating_account_id?': type('string').describe(
    'The ID of the internal account the invoice should be paid to.',
  ),
  'payment_effective_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
  ),
  'payment_method?': type("'ui' | 'manual' | 'automatic'").describe(
    "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
  ),
  'payment_type?': PaymentOrderTypeSchema,
  'receiving_account_id?': type('string.uuid').describe(
    'The receiving account ID. Can be an `external_account`.',
  ),
  'recipient_email?': type('string | null').describe(
    "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
  ),
  'recipient_name?': type('string | null').describe(
    "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
  ),
  'remind_after_overdue_days?': type('number.integer[] | null').describe(
    'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
  ),
  'status?': type('string').describe(
    'Invoice status must be updated in a `PATCH` request that does not modify any other invoice attributes.             Valid state transitions are `draft` to `unpaid`, `draft`, `unpaid` or `paid` to `voided`, and `draft` or             `unpaid` to `paid`.',
  ),
  'virtual_account_id?': type('string.uuid | null').describe(
    'The ID of the virtual account the invoice should be paid to.',
  ),
})

export type InvoiceUpdateRequest = typeof InvoiceUpdateRequestSchema.infer

export const LedgerSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: type('string | null').describe(
    'An optional free-form description for internal use.',
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string').describe('The name of the ledger.'),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'delete',
})
  .narrow((data) => Object.keys(data).length >= 9)
  .narrow((data) => Object.keys(data).length <= 11)

export type Ledger = typeof LedgerSchema.infer

export const LedgerAccountBalanceMonitorSchema = type({
  alert_condition: AlertConditionSchema.describe(
    'Describes the condition that must be satisfied for the monitor to be triggered.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  current_ledger_account_balance_state: CurrentLedgerAccountBalanceStateSchema.describe(
    "The ledger account's balances and the monitor state as of the current ledger account lock version.",
  ),
  description: type('string | null').describe(
    'An optional, free-form description for internal use.',
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  ledger_account_id: type('string').describe(
    'The ledger account associated with this balance monitor.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 11)

export type LedgerAccountBalanceMonitor = typeof LedgerAccountBalanceMonitorSchema.infer

export const LedgerAccountBalanceMonitorCreateRequestSchema = type({
  alert_condition: AlertConditionCreateRequestSchema.describe(
    'Describes the condition that must be satisfied for the monitor to be triggered.',
  ),
  'description?': type('string').describe('An optional, free-form description for internal use.'),
  ledger_account_id: type('string').describe(
    'The ledger account associated with this balance monitor.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
})

export type LedgerAccountBalanceMonitorCreateRequest =
  typeof LedgerAccountBalanceMonitorCreateRequestSchema.infer

export const LedgerAccountBalanceMonitorUpdateRequestSchema = type({
  'description?': type('string').describe('An optional, free-form description for internal use.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
})

export type LedgerAccountBalanceMonitorUpdateRequest =
  typeof LedgerAccountBalanceMonitorUpdateRequestSchema.infer

export const LedgerAccountCategorySchema = type({
  balances: LedgerBalancesSchema.describe(
    'The pending, posted, and available balances for this ledger account category. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: type('string | null').describe('The description of the ledger account category.'),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  external_id: type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  id: 'string.uuid',
  ledger_id: type('string.uuid').describe(
    'The id of the ledger that this account category belongs to.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string').describe('The name of the ledger account category.'),
  normal_balance: type("'credit' | 'debit'").describe(
    'The normal balance of the ledger account category.',
  ),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 13)

export type LedgerAccountCategory = typeof LedgerAccountCategorySchema.infer

export const LedgerAccountCategoryCreateRequestSchema = type({
  currency: type('string').describe('The currency of the ledger account category.'),
  'currency_exponent?': type('number.integer | null').describe(
    'The currency exponent of the ledger account category.',
  ),
  'description?': type('string | null').describe('The description of the ledger account category.'),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'ledger_account_category_ids?': type('string.uuid[]').describe(
    'The array of ledger account category ids that this ledger account category should be a child of.',
  ),
  ledger_id: type('string.uuid').describe(
    'The id of the ledger that this account category belongs to.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string').describe('The name of the ledger account category.'),
  normal_balance: type("'credit' | 'debit'").describe(
    'The normal balance of the ledger account category.',
  ),
})

export type LedgerAccountCategoryCreateRequest =
  typeof LedgerAccountCategoryCreateRequestSchema.infer

export const LedgerAccountCategoryUpdateRequestSchema = type({
  'description?': type('string | null').describe('The description of the ledger account category.'),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'name?': type('string').describe('The name of the ledger account category.'),
})

export type LedgerAccountCategoryUpdateRequest =
  typeof LedgerAccountCategoryUpdateRequestSchema.infer

export const LedgerAccountSettlementSchema = type({
  amount: type('number.integer | null').describe('The amount of the ledger account settlement.'),
  contra_ledger_account_id: type('string.uuid').describe(
    'The id of the contra ledger account that sends to or receives funds from the settled ledger account.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  currency: type('string').describe('The currency of the ledger account settlement.'),
  currency_exponent: type('number.integer | null').describe(
    'The currency exponent of the ledger account settlement.',
  ),
  description: type('string | null').describe('The description of the ledger account settlement.'),
  effective_at_upper_bound: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account settlement. The default value is the created_at timestamp of the ledger account settlement.',
    ),
  id: 'string.uuid',
  ledger_id: type('string.uuid').describe(
    'The id of the ledger that this ledger account settlement belongs to.',
  ),
  ledger_transaction_id: type('string.uuid | null').describe(
    'The id of the ledger transaction that this settlement is associated with.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  settled_ledger_account_id: type('string.uuid').describe(
    'The id of the settled ledger account whose ledger entries are queried against, and its balance is reduced as a result.',
  ),
  settlement_entry_direction: type('string | null').describe(
    'The direction of the ledger entry with the settlement_ledger_account.',
  ),
  status: type(
    "'archived' | 'archiving' | 'drafting' | 'pending' | 'posted' | 'processing'",
  ).describe(
    'The status of the ledger account settlement. One of `processing`, `pending`, `posted`, `archiving` or `archived`.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 17)

export type LedgerAccountSettlement = typeof LedgerAccountSettlementSchema.infer

export const LedgerAccountSettlementCreateRequestSchema = type({
  'allow_either_direction?': type('boolean | null').describe(
    "If true, the settlement amount and settlement_entry_direction will bring the settlement ledger account's balance closer to zero, even if the balance is negative.",
  ),
  contra_ledger_account_id: type('string.uuid').describe(
    'The id of the contra ledger account that sends to or receives funds from the settled ledger account.',
  ),
  'description?': type('string | null').describe(
    'The description of the ledger account settlement.',
  ),
  'effective_at_upper_bound?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account settlement. The default value is the created_at timestamp of the ledger account settlement.',
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  settled_ledger_account_id: type('string.uuid').describe(
    'The id of the settled ledger account whose ledger entries are queried against, and its balance is reduced as a result.',
  ),
  'skip_settlement_ledger_transaction?': type('boolean | null').describe(
    'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
  ),
  'status?': type("'pending' | 'posted' | 'drafting' | null").describe(
    'The status of the ledger account settlement. It is set to `pending` by default. To post a ledger account settlement at creation, use `posted`.',
  ),
})

export type LedgerAccountSettlementCreateRequest =
  typeof LedgerAccountSettlementCreateRequestSchema.infer

export const LedgerAccountSettlementEntriesDeleteRequestSchema = type({
  ledger_entry_ids: type('string.uuid[] | null').describe(
    'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
  ),
})

export type LedgerAccountSettlementEntriesDeleteRequest =
  typeof LedgerAccountSettlementEntriesDeleteRequestSchema.infer

export const LedgerAccountSettlementEntriesPatchRequestSchema = type({
  ledger_entry_ids: type('string.uuid[] | null').describe(
    'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
  ),
})

export type LedgerAccountSettlementEntriesPatchRequest =
  typeof LedgerAccountSettlementEntriesPatchRequestSchema.infer

export const LedgerAccountSettlementUpdateRequestSchema = type({
  'description?': type('string | null').describe(
    'The description of the ledger account settlement.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'skip_settlement_ledger_transaction?': type('boolean | null').describe(
    'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
  ),
  'status?': type("'posted' | 'archived'").describe(
    'To post a pending ledger account settlement, use `posted`. To archive a pending ledger transaction, use `archived`.',
  ),
})

export type LedgerAccountSettlementUpdateRequest =
  typeof LedgerAccountSettlementUpdateRequestSchema.infer

export const LedgerAccountStatementSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: type('string | null').describe('The description of the ledger account statement.'),
  effective_at_lower_bound: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The inclusive lower bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
  ),
  effective_at_upper_bound: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
  ),
  ending_balance: LedgerBalancesSchema.describe(
    'The pending, posted, and available balances for this ledger account at the `effective_at_upper_bound`. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
  ),
  id: 'string.uuid',
  ledger_account_id: type('string.uuid').describe(
    'The id of the ledger account whose ledger entries are queried against, and its balances are computed as a result.',
  ),
  ledger_account_lock_version: type('number.integer').describe(
    'Lock version of the ledger account at the time of statement generation.',
  ),
  ledger_account_normal_balance: type("'credit' | 'debit'").describe(
    'The normal balance of the ledger account.',
  ),
  ledger_id: type('string.uuid').describe(
    'The id of the ledger that this ledger account statement belongs to.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  starting_balance: LedgerBalancesSchema.describe(
    'The pending, posted, and available balances for this ledger account at the `effective_at_lower_bound`. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 15)

export type LedgerAccountStatement = typeof LedgerAccountStatementSchema.infer

export const LedgerAccountStatementCreateRequestSchema = type({
  'description?': type('string | null').describe(
    'The description of the ledger account statement.',
  ),
  effective_at_lower_bound: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The inclusive lower bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
  ),
  effective_at_upper_bound: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
  ),
  ledger_account_id: type('string.uuid').describe(
    'The id of the ledger account whose ledger entries are queried against, and its balances are computed as a result.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
})

export type LedgerAccountStatementCreateRequest =
  typeof LedgerAccountStatementCreateRequestSchema.infer

export const LedgerCreateRequestSchema = type({
  'description?': type('string | null').describe(
    'An optional free-form description for internal use.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string').describe('The name of the ledger.'),
})

export type LedgerCreateRequest = typeof LedgerCreateRequestSchema.infer

export const LedgerEntryOfTransactionVersionSchema = type({
  amount: type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
  ),
  amount_string: type('string').describe(
    'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  direction: type("'credit' | 'debit'").describe(
    "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
  ),
  effective_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
  ),
  id: 'string.uuid',
  ledger_account_currency: type('string').describe('The currency of the ledger account.'),
  ledger_account_currency_exponent: type('number.integer').describe(
    'The currency exponent of the ledger account.',
  ),
  ledger_account_id: type('string.uuid').describe(
    'The ledger account that this ledger entry is associated with.',
  ),
  ledger_account_lock_version: type('number.integer | null').describe(
    'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
  ),
  ledger_transaction_id: type('string').describe(
    'The ledger transaction that this ledger entry is associated with.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  resulting_ledger_account_balances: type(LedgerBalancesSchema)
    .or('null')
    .describe(
      "The pending, posted, and available balances for this ledger entry's ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts. Please see https://docs.moderntreasury.com/docs/transaction-status-and-balances for more details.",
    ),
  status: type("'archived' | 'pending' | 'posted'").describe(
    'Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`.',
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 16)

export type LedgerEntryOfTransactionVersion = typeof LedgerEntryOfTransactionVersionSchema.infer

export const LedgerEntryPartialPostCreateRequestSchema = type({
  'amount?': type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
  ),
  'amount_string?': type('string').describe(
    'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
  ),
  'available_balance_amount?': type(type({ '[string]': 'number.integer' }))
    .or('null')
    .describe(
      'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
    ),
  direction: type("'credit' | 'debit'").describe(
    "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
  ),
  ledger_account_id: type('string.uuid').describe(
    'The ledger account that this ledger entry is associated with.',
  ),
  'lock_version?': type('number.integer | null').describe(
    'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'pending_balance_amount?': type(type({ '[string]': 'number.integer' }))
    .or('null')
    .describe(
      'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
    ),
  'posted_balance_amount?': type(type({ '[string]': 'number.integer' }))
    .or('null')
    .describe(
      'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
    ),
  'show_resulting_ledger_account_balances?': type('boolean | null').describe(
    'If true, response will include the balance of the associated ledger account for the entry.',
  ),
}).describe('At least one of "amount" or "amount_string" is required.')

export type LedgerEntryPartialPostCreateRequest =
  typeof LedgerEntryPartialPostCreateRequestSchema.infer

export const LedgerEntryUpdateRequestSchema = type({
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
})

export type LedgerEntryUpdateRequest = typeof LedgerEntryUpdateRequestSchema.infer

export const LedgerTransactionPartialPostCreateRequestSchema = type({
  'description?': type('string').describe(
    'An optional free-form description for the posted ledger transaction. Maximum of 1000 characters allowed.',
  ),
  'effective_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp (IS08601 format) at which the posted ledger transaction happened for reporting purposes.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  posted_ledger_entries: type(LedgerEntryPartialPostCreateRequestSchema)
    .array()
    .describe(
      'An array of ledger entry objects to be set on the posted ledger transaction. There must be one entry for each of the existing entries with a lesser amount than the existing entry.',
    ),
})

export type LedgerTransactionPartialPostCreateRequest =
  typeof LedgerTransactionPartialPostCreateRequestSchema.infer

export const LedgerTransactionReversalCreateRequestSchema = type({
  'description?': type('string').describe(
    'An optional free-form description for the reversal ledger transaction. Maximum of 1000 characters allowed.',
  ),
  'effective_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp (ISO8601 format) at which the reversal ledger transaction happened for reporting purposes. It defaults to the `effective_at` of the original ledger transaction if not provided.',
    ),
  'external_id?': type('string').describe('Must be unique within the ledger.'),
  'ledgerable_id?': type('string.uuid').describe(
    "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
  ),
  'ledgerable_type?': type(
    "'expected_payment' | 'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal'",
  ).describe(
    "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data to be added to the reversal ledger transaction as key-value pairs. Both the key and value must be strings.',
  ),
  'status?': type("'archived' | 'pending' | 'posted'").describe(
    'Status of the reversal ledger transaction. It defaults to `posted` if not provided.',
  ),
})

export type LedgerTransactionReversalCreateRequest =
  typeof LedgerTransactionReversalCreateRequestSchema.infer

export const LedgerTransactionVersionSchema = type({
  archived_reason: type('string | null').describe(
    "System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: type('string | null').describe('An optional description for internal use.'),
  effective_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
  ),
  effective_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
  ),
  external_id: type('string | null').describe(
    'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
  ),
  id: 'string.uuid',
  ledger_entries: type(LedgerEntryOfTransactionVersionSchema)
    .array()
    .describe('An array of ledger entry objects.'),
  ledger_id: type('string.uuid').describe(
    'The ID of the ledger this ledger transaction belongs to.',
  ),
  ledger_transaction_id: type('string.uuid').describe('The ID of the ledger transaction'),
  ledgerable_id: type('string.uuid | null').describe(
    'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
  ),
  ledgerable_type: type(
    "'expected_payment' | 'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal' | null",
  ).describe(
    'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  partially_posts_ledger_transaction_id: type('string | null').describe(
    'The ID of the ledger transaction that this ledger transaction partially posts.',
  ),
  posted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The time on which the ledger transaction posted. This is null if the ledger transaction is pending.',
    ),
  reversed_by_ledger_transaction_id: type('string | null').describe(
    'The ID of the ledger transaction that reversed this ledger transaction.',
  ),
  reverses_ledger_transaction_id: type('string | null').describe(
    'The ID of the original ledger transaction. that this ledger transaction reverses.',
  ),
  status: type("'archived' | 'pending' | 'posted'").describe(
    'One of `pending`, `posted`, or `archived`.',
  ),
  version: type('number.integer').describe('Version number of the ledger transaction.'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 21)

export type LedgerTransactionVersion = typeof LedgerTransactionVersionSchema.infer

export const LedgerUpdateRequestSchema = type({
  'description?': type('string | null').describe(
    'An optional free-form description for internal use.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'name?': type('string').describe('The name of the ledger.'),
})

export type LedgerUpdateRequest = typeof LedgerUpdateRequestSchema.infer

export const LegacyDocumentCreateRequestSchema = type({
  'document_type?': type('string').describe('A category given to the document, can be `null`.'),
  file: 'File',
})

export type LegacyDocumentCreateRequest = typeof LegacyDocumentCreateRequestSchema.infer

export const LegalEntitySchema = type({
  addresses: type(LegalEntityAddressSchema).array().describe('A list of addresses for the entity.'),
  bank_settings: type(LegalEntityBankSettingSchema).or('null'),
  business_description: type('string | null').describe('A description of the business.'),
  business_designation: type(
    "'exempt_financial_institution' | 'non_operating_business' | null",
  ).describe('Legal designation associated with the business.'),
  business_name: type('string | null').describe("The business's legal business name."),
  citizenship_country: type('string | null').describe(
    'The country of citizenship for an individual.',
  ),
  compliance_details: type(type({})).or('null'),
  country_of_incorporation: type('string | null').describe(
    'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  date_formed: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("A business's formation date (YYYY-MM-DD)."),
  date_of_birth: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("An individual's date of birth (YYYY-MM-DD)."),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  documents: type(DocumentSchema).array(),
  doing_business_as_names: type(
    type('string').describe(
      'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
    ),
  ).array(),
  email: type('string | null').describe("The entity's primary email."),
  expected_activity_volume: type('number.integer | null').describe(
    'Monthly expected transaction volume in USD.',
  ),
  external_id: type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  first_name: type('string | null').describe("An individual's first name."),
  id: 'string.uuid',
  identifications: type(IdentificationSchema)
    .array()
    .describe('A list of identifications for the legal entity.'),
  industry_classifications: type(LegalEntityIndustryClassificationSchema)
    .array()
    .describe('A list of industry classifications for the legal entity.'),
  intended_use: type('string | null').describe(
    'A description of the intended use of the legal entity.',
  ),
  last_name: type('string | null').describe("An individual's last name."),
  'legal_entity_associations?': type(type(LegalEntityAssociationSchema).array())
    .or('null')
    .describe('The legal entity associations and its child legal entities.'),
  legal_entity_type: type("'business' | 'individual'").describe('The type of legal entity.'),
  legal_structure: type(
    "'corporation' | 'llc' | 'non_profit' | 'partnership' | 'sole_proprietorship' | 'trust' | null",
  ).describe("The business's legal structure."),
  listed_exchange: type('string | null').describe('ISO 10383 market identifier code.'),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  middle_name: type('string | null').describe("An individual's middle name."),
  object: 'string',
  operating_jurisdictions: type('string[]').describe(
    'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
  ),
  phone_numbers: type(
    type({
      'phone_number?': type('string').describe(
        'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
      ),
    }).describe('A list of phone numbers in E.164 format.'),
  ).array(),
  politically_exposed_person: type('boolean | null').describe(
    'Whether the individual is a politically exposed person.',
  ),
  preferred_name: type('string | null').describe("An individual's preferred name."),
  prefix: type('string | null').describe("An individual's prefix."),
  primary_social_media_sites: type('string[]').describe(
    "A list of the entity's primary social media URLs.",
  ),
  regulators: type(type(LegalEntityRegulatorSchema).array())
    .or('null')
    .describe('Array of regulatory bodies overseeing this institution.'),
  risk_rating: type("'low' | 'medium' | 'high' | null").describe(
    'The risk rating of the legal entity. One of low, medium, high.',
  ),
  service_provider_legal_entity_id: type('string.uuid | null').describe(
    'The UUID of the parent legal entity in the service provider tree.',
  ),
  status: type("'active' | 'denied' | 'draft' | 'pending' | 'suspended' | null").describe(
    'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
  ),
  suffix: type('string | null').describe("An individual's suffix."),
  terms_of_use: type(
    type({
      'accepted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The ISO 8601 timestamp indicating when the terms of use were accepted.'),
      'ip_address?': type('string').describe(
        'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
      ),
    }),
  )
    .or('null')
    .describe('Acceptance of terms of use by the legal entity.'),
  third_party_verification: type(ThirdPartyVerificationSchema)
    .or('null')
    .describe('Deprecated. Use `third_party_verifications` instead.'),
  third_party_verifications: type(ThirdPartyVerificationSchema)
    .array()
    .describe('A list of third-party verifications run by external vendors.'),
  ticker_symbol: type('string | null').describe(
    'Stock ticker symbol for publicly traded companies.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  wealth_and_employment_details: type(LegalEntityWealthEmploymentDetailSchema).or('null'),
  website: type('string | null').describe("The entity's primary website URL."),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 48)

export type LegalEntity = typeof LegalEntitySchema.infer

export const LegalEntityAssociationCreateRequestSchema = type({
  'child_legal_entity?': ChildLegalEntityCreateSchema.describe('The child legal entity.'),
  'child_legal_entity_id?': type('string').describe('The ID of the child legal entity.'),
  'ownership_percentage?': type('number.integer | null').describe(
    "The child entity's ownership percentage iff they are a beneficial owner.",
  ),
  parent_legal_entity_id: type('string').describe(
    'The ID of the parent legal entity. This must be a business legal entity.',
  ),
  relationship_types: type(
    type("'authorized_signer' | 'beneficial_owner' | 'control_person'").describe(
      'A list of relationship types for how the child entity relates to parent entity.',
    ),
  ).array(),
  'title?': type('string | null').describe(
    'The job title of the child entity at the parent entity.',
  ),
})

export type LegalEntityAssociationCreateRequest =
  typeof LegalEntityAssociationCreateRequestSchema.infer

export const LegalEntityUpdateRequestSchema = type({
  'addresses?': type(LegalEntityAddressCreateRequestSchema)
    .array()
    .describe('A list of addresses for the entity.'),
  'bank_settings?': type(LegalEntityBankSettingSchema).or('null'),
  'business_description?': type('string | null').describe('A description of the business.'),
  'business_designation?': type(
    "'exempt_financial_institution' | 'non_operating_business' | null",
  ).describe('Legal designation associated with the business.'),
  'business_name?': type('string | null').describe("The business's legal business name."),
  'citizenship_country?': type('string | null').describe(
    'The country of citizenship for an individual.',
  ),
  'country_of_incorporation?': type('string | null').describe(
    'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
  ),
  'date_formed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("A business's formation date (YYYY-MM-DD)."),
  'date_of_birth?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("An individual's date of birth (YYYY-MM-DD)."),
  'doing_business_as_names?': type(
    type('string').describe(
      'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
    ),
  ).array(),
  'email?': type('string | null').describe("The entity's primary email."),
  'expected_activity_volume?': type('number.integer | null').describe(
    'Monthly expected transaction volume in USD.',
  ),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'first_name?': type('string | null').describe("An individual's first name."),
  'identifications?': type(IdentificationCreateRequestSchema)
    .array()
    .describe('A list of identifications for the legal entity.'),
  'industry_classifications?': type(LegalEntityIndustryClassificationSchema)
    .array()
    .describe('A list of industry classifications for the legal entity.'),
  'intended_use?': type('string | null').describe(
    'A description of the intended use of the legal entity.',
  ),
  'last_name?': type('string | null').describe("An individual's last name."),
  'legal_structure?': type(
    "'corporation' | 'llc' | 'non_profit' | 'partnership' | 'sole_proprietorship' | 'trust' | null",
  ).describe("The business's legal structure."),
  'listed_exchange?': type('string | null').describe('ISO 10383 market identifier code.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'middle_name?': type('string | null').describe("An individual's middle name."),
  'operating_jurisdictions?': type('string[]').describe(
    'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
  ),
  'phone_numbers?': type(
    type({
      'phone_number?': type('string').describe(
        'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
      ),
    }).describe('A list of phone numbers in E.164 format.'),
  ).array(),
  'politically_exposed_person?': type('boolean | null').describe(
    'Whether the individual is a politically exposed person.',
  ),
  'preferred_name?': type('string | null').describe("An individual's preferred name."),
  'prefix?': type('string | null').describe("An individual's prefix."),
  'primary_social_media_sites?': type('string[]').describe(
    "A list of the entity's primary social media URLs.",
  ),
  'regulators?': type(type(LegalEntityRegulatorSchema).array())
    .or('null')
    .describe('Array of regulatory bodies overseeing this institution.'),
  'risk_rating?': type("'low' | 'medium' | 'high' | null").describe(
    'The risk rating of the legal entity. One of low, medium, high.',
  ),
  'service_provider_legal_entity_id?': type('string.uuid | null').describe(
    'The UUID of the parent legal entity in the service provider tree.',
  ),
  'status?': type("'pending'").describe(
    'Set to pending to submit a draft legal entity for processing. Only valid while the legal entity is draft, and must be the only attribute in the request. Draft child legal entities are submitted with it.',
  ),
  'suffix?': type('string | null').describe("An individual's suffix."),
  'terms_of_use?': type(
    type({
      'accepted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The ISO 8601 timestamp indicating when the terms of use were accepted.'),
      'ip_address?': type('string').describe(
        'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
      ),
    }),
  )
    .or('null')
    .describe('Acceptance of terms of use by the legal entity.'),
  'third_party_verification?': type(ThirdPartyVerificationSchema)
    .or('null')
    .describe('Deprecated. Use `third_party_verifications` instead.'),
  'third_party_verifications?': type(ThirdPartyVerificationSchema)
    .array()
    .describe('A list of third-party verifications run by external vendors.'),
  'ticker_symbol?': type('string | null').describe(
    'Stock ticker symbol for publicly traded companies.',
  ),
  'wealth_and_employment_details?': type(LegalEntityWealthEmploymentDetailSchema).or('null'),
  'website?': type('string | null').describe("The entity's primary website URL."),
})

export type LegalEntityUpdateRequest = typeof LegalEntityUpdateRequestSchema.infer

export const LegalEntityUpdateStatusRequestSchema = type({
  status: type("'active' | 'suspended' | 'denied'").describe(
    'The target status for the legal entity. One of `active`, `suspended`, or `denied`. Valid transitions depend on the current status.',
  ),
})

export type LegalEntityUpdateStatusRequest = typeof LegalEntityUpdateStatusRequestSchema.infer

export const LineItemSchema = type({
  accounting: AccountingSchema,
  accounting_category_id: type('string.uuid | null').describe(
    'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
  ),
  accounting_ledger_class_id: type('string.uuid | null').describe(
    'The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected.',
  ),
  amount: type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: type('string | null').describe('A free-form description of the line item.'),
  id: 'string.uuid',
  itemizable_id: type('string.uuid').describe('The ID of the payment order or expected payment.'),
  itemizable_type: type("'ExpectedPayment' | 'PaymentOrder'").describe(
    'One of `payment_orders` or `expected_payments`.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 13)

export type LineItem = typeof LineItemSchema.infer

export const LineItemUpdateRequestSchema = type({
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
})

export type LineItemUpdateRequest = typeof LineItemUpdateRequestSchema.infer

export const PaymentActionSchema = type({
  actionable_id: type('string.uuid | null').describe('The ID of the associated actionable object.'),
  actionable_type: type('string | null').describe(
    'The type of the associated actionable object. One of `payment_order`, `expected_payment`.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  details: type({}).describe('The specifc details of the payment action based on type.'),
  id: 'string.uuid',
  internal_account_id: type('string.uuid').describe(
    'The ID of the internal account associated with the payment action.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  status: type('string').describe(
    'The current status of the payment action. One of `pending`, `processing`, `sent`, `acknowledged`, `cancelled`, or `failed`.',
  ),
  type: type('string').describe(
    'The type of the payment action. Determines the action to be taken.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 11)

export type PaymentAction = typeof PaymentActionSchema.infer

export const PaymentActionCreateRequestSchema = type({
  'actionable_id?': type('string.uuid').describe(
    'Optional. The ID of the associated actionable object.',
  ),
  'actionable_type?': type('string').describe(
    'Optional. The type of the associated actionable object. One of `payment_order`, `expected_payment`. Required if `actionable_id` is passed.',
  ),
  'details?': type({}).describe(
    'Optional. The specifc details of the payment action based on type.',
  ),
  'internal_account_id?': type('string.uuid').describe(
    "Optional. The ID of one of your organization's internal accounts. Required if `actionable_id` is not passed.",
  ),
  type: type('string').describe(
    'Required. The type of the payment action. Determines the action to be taken.',
  ),
})

export type PaymentActionCreateRequest = typeof PaymentActionCreateRequestSchema.infer

export const PaymentActionUpdateRequestSchema = type({
  status: type(
    "'pending' | 'processable' | 'processing' | 'sent' | 'acknowledged' | 'failed' | 'cancelled'",
  ).describe(
    'Optional. Set the status of the payment action to `cancelled` to cancel the payment action. This will only work if the payment action is in a `pending` state.',
  ),
})

export type PaymentActionUpdateRequest = typeof PaymentActionUpdateRequestSchema.infer

export const PaymentFlowSchema = type({
  'amount?': type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
  ),
  'client_token?': type('string').describe(
    'The client token of the payment flow. This token can be used to embed a payment workflow in your client-side application.',
  ),
  'counterparty_id?': type('string.uuid | null').describe(
    'The ID of a counterparty associated with the payment. As part of the payment workflow an external account will be associated with this counterparty.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'currency?': type('string').describe('The currency of the payment.'),
  'direction?': type("'credit' | 'debit'").describe(
    "Describes the direction money is flowing in the transaction. Can only be `debit`. A `debit` pulls money from someone else's account to your own.",
  ),
  'due_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The due date for the flow. Can only be passed in when `effective_date_selection_enabled` is `true`.',
    ),
  'effective_date_selection_enabled?': type('boolean').describe(
    'When `true`, your end-user can schedule the payment `effective_date` while completing the pre-built UI.',
  ),
  'existing_external_accounts_filter?': type("'verified' | null").describe(
    'When `verified` and `external_account_collection` is `enabled`, filters the list of external accounts your end-user can select to those with a `verification_status` of `verified`.',
  ),
  'external_account_collection?': type("'disabled' | 'enabled'").describe(
    'When `enabled`, your end-user can select from an existing external account when completing the flow. When `disabled`, your end-user must add new payment details when completing the flow.',
  ),
  'id?': 'string.uuid',
  'live_mode?': type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  'object?': 'string',
  'originating_account_id?': type('string.uuid | null').describe(
    "The ID of one of your organization's internal accounts.",
  ),
  'payment_order_id?': type('string.uuid | null').describe(
    'If present, the ID of the payment order created using this flow.',
  ),
  'receiving_account_id?': type('string.uuid | null').describe(
    'If present, the ID of the external account created using this flow.',
  ),
  'selected_effective_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'This field is set after your end-user selects a payment date while completing the pre-built UI. This field is always `null` unless `effective_date_selection_enabled` is `true`.',
    ),
  'status?': type("'cancelled' | 'completed' | 'expired' | 'pending'").describe(
    'The current status of the payment flow. One of `pending`, `completed`, `expired`, or `cancelled`.',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 17)
  .narrow((data) => Object.keys(data).length <= 19)

export type PaymentFlow = typeof PaymentFlowSchema.infer

export const PaymentFlowUpdateRequestSchema = type({
  status: type("'cancelled'").describe(
    'Required. The updated status of the payment flow. Can only be used to mark a flow as `cancelled`.',
  ),
})

export type PaymentFlowUpdateRequest = typeof PaymentFlowUpdateRequestSchema.infer

export const PaymentOrderDocumentCreateRequestSchema = type({
  'document_type?': type('string').describe('A category given to the document, can be `null`.'),
  'documentable_id?': type('string').describe('The unique identifier for the associated object.'),
  'documentable_type?':
    "'connection' | 'counterparty' | 'expected_payment' | 'identification' | 'incoming_payment_detail' | 'internal_account' | 'legal_entity' | 'payment_order' | 'return' | 'transaction'",
  file: 'File',
})

export type PaymentOrderDocumentCreateRequest = typeof PaymentOrderDocumentCreateRequestSchema.infer

export const PaymentOrderCreateRequestSchema = type({
  'accounting?': AccountingSchema,
  'accounting_category_id?': type('string.uuid | null').describe(
    'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
  ),
  'accounting_ledger_class_id?': type('string.uuid | null').describe(
    'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
  ),
  amount: type('number.integer').describe(
    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
  ),
  'charge_bearer?': type("'shared' | 'sender' | 'receiver' | null").describe(
    'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
  ),
  'currency?': CurrencySchema.describe('Defaults to the currency of the originating account.'),
  'description?': type('string | null').describe('An optional description for internal use.'),
  direction: type("'credit' | 'debit'").describe(
    "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
  ),
  'documents?': type(PaymentOrderDocumentCreateRequestSchema)
    .array()
    .describe(
      "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
    ),
  'effective_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
  ),
  'end_to_end_id?': type('string | null').describe(
    'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
  ),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('RFP payments require an expires_at. This value must be past the effective_date.'),
  'external_id?': type('string | null').describe(
    'An optional user-defined 180 character unique identifier.',
  ),
  'fallback_type?': type("'ach'").describe(
    'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
  ),
  'foreign_exchange_contract?': type('string | null').describe(
    'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
  ),
  'foreign_exchange_indicator?': type("'fixed_to_variable' | 'variable_to_fixed' | null").describe(
    'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
  ),
  'ledger_transaction?': LedgerTransactionCreateRequestSchema.describe(
    'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
  ),
  'ledger_transaction_id?': type('string.uuid').describe(
    'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
  ),
  'line_items?': type(LineItemRequestSchema)
    .array()
    .describe('An array of line items that must sum up to the amount of the payment order.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  'nsf_protected?': type('boolean').describe(
    'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
  ),
  originating_account_id: type('string.uuid').describe(
    "The ID of one of your organization's internal accounts.",
  ),
  'originating_party_address?': type(
    type({
      'country?': type('string | null').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      'line1?': 'string | null',
      'line2?': 'string | null',
      'locality?': type('string | null').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      'postal_code?': type('string | null').describe('The postal code of the address.'),
      'region?': type('string | null').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
    ),
  'originating_party_name?': type('string | null').describe(
    "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
  ),
  'originating_secondary_party_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
    ),
  )
    .or('null')
    .describe(
      "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
    ),
  'priority?': type("'high' | 'normal'").describe(
    'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
  ),
  'process_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
    ),
  'purpose?': type('string | null').describe(
    'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
  ),
  'receiving_account?': type({
    'account_details?': type(
      type({
        account_number: 'string',
        'account_number_type?':
          "'arbitrum_address' | 'au_number' | 'avalanche_address' | 'base_address' | 'card_token' | 'clabe' | 'ethereum_address' | 'hk_number' | 'iban' | 'id_number' | 'nz_number' | 'other' | 'polygon_address' | 'sg_number' | 'solana_address'",
      }),
    ).array(),
    'account_type?': ExternalAccountTypeSchema,
    'contact_details?': type(ContactDetailCreateRequestSchema).array(),
    'external_id?': type('string | null').describe(
      'An optional user-defined 180 character unique identifier.',
    ),
    'ledger_account?': LedgerAccountCreateRequestSchema.describe(
      'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
    ),
    'metadata?': type({ '[string]': 'string' }).describe(
      'Additional data represented as key-value pairs. Both the key and value must be strings.',
    ),
    'name?': type('string | null').describe(
      "A nickname for the external account. This is only for internal usage and won't affect any payments",
    ),
    'party_address?': AddressRequestSchema.describe('Required if receiving wire payments.'),
    'party_identifier?': 'string',
    'party_name?': type('string').describe(
      "If this value isn't provided, it will be inherited from the counterparty's name.",
    ),
    'party_type?': type("'business' | 'individual' | null").describe(
      'Either `individual` or `business`.',
    ),
    'plaid_processor_token?': type('string').describe(
      "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
    ),
    'routing_details?': type(
      type({
        'payment_type?': type.enumerated(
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
        ),
        routing_number: 'string',
        routing_number_type: type.enumerated(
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
        ),
      }),
    ).array(),
  }).describe(
    'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
  ),
  'receiving_account_id?': type('string.uuid').describe(
    'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
  ),
  'reconciliation_status?': type(
    "'unreconciled' | 'tentatively_reconciled' | 'reconciled'",
  ).describe('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
  'remittance_information?': type('string | null').describe(
    'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
  ),
  'send_remittance_advice?': type('boolean | null').describe(
    'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
  ),
  'statement_descriptor?': type('string | null').describe(
    "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
  ),
  'subtype?': PaymentOrderSubtypeSchema,
  'transaction_monitoring_enabled?': type('boolean').describe(
    'A flag that determines whether a payment order should go through transaction monitoring.',
  ),
  type: PaymentOrderTypeSchema,
  'ultimate_originating_account_id?': type('string.uuid').describe(
    'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
  ),
  'ultimate_originating_party_address?': type(
    type({
      'country?': type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
      'line1?': 'string',
      'line2?': 'string',
      'locality?': type('string').describe(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
      'postal_code?': type('string').describe('The postal code of the address.'),
      'region?': type('string').describe(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    }),
  )
    .or('null')
    .describe('Address of the ultimate originator of the payment order.'),
  'ultimate_originating_party_identifier?': type('string | null').describe(
    'Identifier of the ultimate originator of the payment order.',
  ),
  'ultimate_originating_party_name?': type('string | null').describe(
    'Name of the ultimate originator of the payment order.',
  ),
  'ultimate_receiving_party_identifier?': type('string | null').describe(
    'Identifier of the ultimate funds recipient.',
  ),
  'ultimate_receiving_party_name?': type('string | null').describe(
    'Name of the ultimate funds recipient.',
  ),
  'vendor_attributes?': type('unknown').describe(
    'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
  ),
})

export type PaymentOrderCreateRequest = typeof PaymentOrderCreateRequestSchema.infer

export const PaymentReferenceObjectSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  reference_number: type('string').describe('The actual reference number assigned by the bank.'),
  reference_number_type: type
    .enumerated(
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
    )
    .describe('The type of reference number.'),
  referenceable_id: type('string').describe(
    'The id of the referenceable to search for. Must be accompanied by the referenceable_type or will return an error.',
  ),
  referenceable_type: type(
    "'payment_order' | 'reversal' | 'return' | 'incoming_payment_detail' | 'transaction'",
  ).describe(
    'One of the referenceable types. This must be accompanied by the id of the referenceable or will return an error.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 9)

export type PaymentReferenceObject = typeof PaymentReferenceObjectSchema.infer

export const PingResponseSchema = type({ ping: 'string', '+': 'reject' }).narrow(
  (data) => Object.keys(data).length >= 1,
)

export type PingResponse = typeof PingResponseSchema.infer

export const ReturnCreateRequestSchema = type({
  'additional_information?': type('string | null').describe(
    'Some returns may include additional information from the bank. In these cases, this string will be present.',
  ),
  'code?': type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe('The return code. For ACH returns, this is the required ACH return code.'),
  'corrections?': type(
    type({
      'account_number?': type('string | null').describe(
        'The updated account number that should replace the one originally used on the outgoing payment.',
      ),
      'company_id?': type('string | null').describe(
        'The updated company ID that should replace the one originally used on the outgoing payment.',
      ),
      'company_name?': type('string | null').describe(
        'The updated company name that should replace the one originally used on the outgoing payment.',
      ),
      'individual_identification_number?': type('string | null').describe(
        'The updated individual identification number that should replace the one originally used on the outgoing payment.',
      ),
      'routing_number?': type('string | null').describe(
        'The updated routing number that should replace the one originally used on the outgoing payment.',
      ),
      'transaction_code?': type('string | null').describe(
        'The updated account type code that should replace the one originally used on the outgoing payment.',
      ),
    }),
  )
    .or('null')
    .describe(
      'Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment.',
    ),
  'data?': type(type({}))
    .or('null')
    .describe('The raw data from the return file that we get from the bank.'),
  'date_of_death?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'If the return code is `R14` or `R15` this is the date the deceased counterparty passed away.',
    ),
  'ledger_transaction?': LedgerTransactionCreateRequestSchema.describe(
    'Specifies a ledger transaction object that will be created with the return. If the ledger transaction cannot be created, then the return creation will fail. The resulting ledger transaction will mirror the status of the return.',
  ),
  'reason?': type('string | null').describe(
    'An optional description of the reason for the return. This is for internal usage and will not be transmitted to the bank.”',
  ),
  'reconciliation_status?': type(
    "'unreconciled' | 'tentatively_reconciled' | 'reconciled'",
  ).describe('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
  returnable_id: type('string.uuid | null').describe(
    'The ID of the object being returned or `null`.',
  ),
  returnable_type: type("'incoming_payment_detail'").describe(
    'The type of object being returned. Currently, this may only be incoming_payment_detail.',
  ),
})

export type ReturnCreateRequest = typeof ReturnCreateRequestSchema.infer

export const ReversalSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  internal_account_id: type('string.uuid | null').describe(
    'The ID of the relevant Internal Account.',
  ),
  ledger_transaction_id: type('string.uuid | null').describe(
    'The ID of the ledger transaction linked to the reversal.',
  ),
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  object: 'string',
  payment_order_id: type('string.uuid | null').describe('The ID of the relevant Payment Order.'),
  reason: type(
    "'duplicate' | 'incorrect_amount' | 'incorrect_receiving_account' | 'date_earlier_than_intended' | 'date_later_than_intended'",
  ).describe('The reason for the reversal.'),
  reconciliation_status: type("'unreconciled' | 'tentatively_reconciled' | 'reconciled'").describe(
    'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
  ),
  status: type(
    "'cancelled' | 'completed' | 'failed' | 'pending' | 'processing' | 'returned' | 'sent'",
  ).describe('The current status of the reversal.'),
  transaction_ids: type(
    type('string.uuid | null').describe('The ID of the relevant Transaction or `null`.'),
  ).array(),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 13)

export type Reversal = typeof ReversalSchema.infer

export const ReversalCreateRequestSchema = type({
  'ledger_transaction?': LedgerTransactionCreateRequestSchema.describe(
    'Specifies a ledger transaction object that will be created with the reversal. If the ledger transaction cannot be created, then the reversal creation will fail. The resulting ledger transaction will mirror the status of the reversal.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  reason: type(
    "'duplicate' | 'incorrect_amount' | 'incorrect_receiving_account' | 'date_earlier_than_intended' | 'date_later_than_intended'",
  ).describe(
    'The reason for the reversal. Must be one of `duplicate`, `incorrect_amount`, `incorrect_receiving_account`, `date_earlier_than_intended`, `date_later_than_intended`.',
  ),
})

export type ReversalCreateRequest = typeof ReversalCreateRequestSchema.infer

export const RoutingDetailCreateRequestSchema = type({
  'payment_type?': type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe(
      'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
    ),
  routing_number: type('string').describe('The routing number of the bank.'),
  routing_number_type: type
    .enumerated(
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
    )
    .describe(
      'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
    ),
})

export type RoutingDetailCreateRequest = typeof RoutingDetailCreateRequestSchema.infer

export const RoutingNumberLookupRequestSchema = type({
  'bank_address?': AddressRequestSchema.describe('The address of the bank.'),
  'bank_name?': type('string').describe('The name of the bank.'),
  'routing_number?': type('string').describe('The routing number of the bank.'),
  'routing_number_type?': type(
    "'aba' | 'au_bsb' | 'ca_cpa' | 'gb_sort_code' | 'in_ifsc' | 'nz_national_clearing_code' | 'se_bankgiro_clearing_code' | 'swift' | 'vasp' | 'za_national_clearing_code'",
  ).describe(
    "The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details. In sandbox mode we currently only support `aba` and `swift` with routing numbers '123456789' and 'GRINUST0XXX' respectively.",
  ),
  'sanctions?': type('unknown').describe(
    'An object containing key-value pairs, each with a sanctions list as the key and a boolean value representing whether the bank is on that particular sanctions list. Currently, this includes eu_con, uk_hmt, us_ofac, and un sanctions lists.',
  ),
  'supported_payment_types?': type(
    type(
      type.enumerated(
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
      ),
    ).array(),
  )
    .and(type('unknown[] <= 25'))
    .describe(
      "An array of payment types that are supported for this routing number. This can include `ach`, `wire`, `rtp`, `sepa`, `bacs`, `au_becs`, and 'fednow' currently.",
    ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 5)

export type RoutingNumberLookupRequest = typeof RoutingNumberLookupRequestSchema.infer

export const StandaloneIdentificationCreateRequestSchema = type({
  'documents?': type(
    type({
      document_type: type(
        "'articles_of_incorporation' | 'certificate_of_good_standing' | 'ein_letter' | 'generic' | 'identification_back' | 'identification_front' | 'proof_of_address'",
      ).describe('A category given to the document, can be `null`.'),
      file_data: type('string').describe('Base64-encoded file content for the document.'),
      'filename?': type('string').describe('The original filename of the document.'),
    }),
  )
    .array()
    .describe('A list of documents to attach to the identification.'),
  'expiration_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date when the Identification is no longer considered valid by the issuing authority.',
    ),
  id_number: type('string').describe('The ID number of identification document.'),
  id_type: type
    .enumerated(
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
    )
    .describe('The type of ID number.'),
  'issuing_country?': type('string | null').describe(
    'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
  ),
  'issuing_region?': type('string | null').describe(
    'The region in which the identifcation was issued.',
  ),
  legal_entity_id: type('string').describe(
    'The ID of the Legal Entity the identification belongs to.',
  ),
})

export type StandaloneIdentificationCreateRequest =
  typeof StandaloneIdentificationCreateRequestSchema.infer

export const TransactionLineItemSchema = type({
  amount: type('number.integer').describe(
    "If a matching object exists in Modern Treasury, `amount` will be populated. Value in specified currency's smallest unit (taken from parent Transaction).",
  ),
  counterparty_id: type('string | null').describe(
    'The ID for the counterparty for this transaction line item.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: type('string').describe(
    'If no matching object is found, `description` will be a free-form text field describing the line item. This field may contain personally identifiable information (PII) and is not included in API responses by default. Learn more about changing your settings at https://docs.moderntreasury.com/reference/personally-identifiable-information.',
  ),
  discarded_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  expected_payment_id: type('string | null').describe(
    'The ID of the reconciled Expected Payment, otherwise `null`.',
  ),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment, or false if it exists in the test environment.',
  ),
  object: 'string',
  reconcilable: type('boolean').describe(
    'Describes whether this line item should be counted towards the corresponding transaction’s reconciliation.',
  ),
  reconciliation_group_id: type('string | null').describe(
    'The ID of the reconciliation group this line item belongs to, otherwise `null`.',
  ),
  transactable_id: type('string | null').describe(
    'If a matching object exists in Modern Treasury, the ID will be populated here, otherwise `null`.',
  ),
  transactable_type: type(
    "'incoming_payment_detail' | 'payment_order' | 'payment_order_attempt' | 'return' | 'reversal' | null",
  ).describe(
    'If a matching object exists in Modern Treasury, the type will be populated here, otherwise `null`.',
  ),
  transaction_id: type('string').describe('The ID of the parent transaction.'),
  type: type("'originating' | 'receiving'").describe(
    'Indicates whether the line item is `originating` or `receiving` (see https://www.moderntreasury.com/journal/beginners-guide-to-ach for more).',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 16)

export type TransactionLineItem = typeof TransactionLineItemSchema.infer

export const TransactionLineItemCreateRequestSchema = type({
  amount: type('number.integer').describe(
    "If a matching object exists in Modern Treasury, `amount` will be populated. Value in specified currency's smallest unit (taken from parent Transaction).",
  ),
  expected_payment_id: type('string.uuid').describe(
    'The ID of the reconciled Expected Payment, otherwise `null`.',
  ),
  transaction_id: type('string.uuid').describe('The ID of the parent transaction.'),
})

export type TransactionLineItemCreateRequest = typeof TransactionLineItemCreateRequestSchema.infer

export const VirtualAccountCreateRequestSchema = type({
  'account_details?': type(AccountDetailCreateRequestSchema)
    .array()
    .describe('An array of account detail objects.'),
  'counterparty_id?': type('string.uuid').describe(
    'The ID of the counterparty that the virtual account belongs to.',
  ),
  'credit_ledger_account_id?': type('string.uuid').describe(
    'The ID of a credit normal ledger account. When money leaves the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present.',
  ),
  'debit_ledger_account_id?': type('string.uuid').describe(
    'The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present.',
  ),
  'description?': type('string').describe('An optional description for internal use.'),
  'external_id?': type('string | null').describe(
    'A user-defined identifier for the virtual account.',
  ),
  internal_account_id: type('string.uuid').describe(
    'The ID of the internal account that this virtual account is associated with.',
  ),
  'ledger_account?': LedgerAccountCreateRequestSchema.describe(
    'Specifies a ledger account object that will be created with the virtual account. The resulting ledger account is linked to the virtual account for auto-ledgering IPDs.',
  ),
  'ledger_account_id?': type('string.uuid').describe(
    "The ledger account that you'd like to link to the virtual account.",
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional data represented as key-value pairs. Both the key and value must be strings.',
  ),
  name: type('string').describe('The name of the virtual account.'),
  'party_address?': AddressRequestSchema.describe(
    "The address of the owner of the virtual account. When absent, the internal account's party address is used.",
  ),
  'routing_details?': type(RoutingDetailCreateRequestSchema)
    .array()
    .describe('An array of routing detail objects.'),
  'virtual_account_setting_id?': type('string.uuid').describe(
    'The ID of the virtual account setting used to allocate this virtual account.',
  ),
})

export type VirtualAccountCreateRequest = typeof VirtualAccountCreateRequestSchema.infer

export const VirtualAccountSettingSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  external_id: type('string | null').describe(
    'A user-defined identifier for the virtual account setting.',
  ),
  id: 'string.uuid',
  live_mode: type('boolean').describe(
    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
  ),
  object: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 6)

export type VirtualAccountSetting = typeof VirtualAccountSettingSchema.infer

export const VirtualAccountSettingCreateRequestSchema = type({
  'allocation_identifier?': type('string | null').describe(
    'The prefix, suffix, or bank-assigned identifier for the virtual account numbers.',
  ),
  'allocation_length?': type('number.integer | null').describe(
    'The total length of generated virtual account numbers.',
  ),
  'allocation_range_end?': type('string | null').describe(
    'The inclusive end of the virtual account number range.',
  ),
  'allocation_range_start?': type('string | null').describe(
    'The inclusive start of the virtual account number range.',
  ),
  allocation_type: type('string').describe('The method used to allocate virtual account numbers.'),
  'external_id?': type('string | null').describe(
    'A user-defined identifier for the virtual account setting.',
  ),
  'generated_allocation_identifier_length?': type('number.integer | null').describe(
    'The length of a generated virtual account setting prefix.',
  ),
  internal_account_id: type('string.uuid').describe(
    'The ID of the internal account for the virtual account setting.',
  ),
})

export type VirtualAccountSettingCreateRequest =
  typeof VirtualAccountSettingCreateRequestSchema.infer

export const VirtualAccountUpdateRequestSchema = type({
  'counterparty_id?': 'string.uuid',
  'ledger_account_id?': type('string.uuid').describe(
    "The ledger account that you'd like to link to the virtual account.",
  ),
  'metadata?': type({ '[string]': 'string' }),
  'name?': 'string | null',
  'party_address?': type(AddressRequestSchema)
    .or('null')
    .describe(
      "The address of the owner of the virtual account. Omit to leave it unchanged; pass `null` to clear it, after which the internal account's party address is used.",
    ),
})

export type VirtualAccountUpdateRequest = typeof VirtualAccountUpdateRequestSchema.infer

export const BulkIdParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const BulkNameParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const MetadataQueryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
    const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : data
  },
  type({ '[string]': 'string' }),
)

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getApiAccountCollectionFlowsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'client_token?': 'string',
      'counterparty_id?': 'string.uuid',
      'external_account_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AccountCollectionFlowSchema).array()['~standard'] },
})

export const postApiAccountCollectionFlowsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': AccountCollectionFlowCreateRequestSchema['~standard'] },
  response: { '~standard': AccountCollectionFlowSchema['~standard'] },
})

export const getApiAccountCollectionFlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  response: { '~standard': AccountCollectionFlowSchema['~standard'] },
})

export const patchApiAccountCollectionFlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': AccountCollectionFlowUpdateRequestSchema['~standard'] },
  response: { '~standard': AccountCollectionFlowSchema['~standard'] },
})

export const getApiBulkRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'action_type?': "'create' | 'update' | 'delete'",
      'after_cursor?': 'string | null',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resource_type?':
        "'payment_order' | 'ledger_account' | 'ledger_transaction' | 'expected_payment' | 'transaction' | 'transaction_line_item'",
      'status?': "'pending' | 'processing' | 'completed'",
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(BulkRequestSchema).array()['~standard'] },
})

export const postApiBulkRequestsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': BulkRequestCreateRequestSchema['~standard'] },
  response: { '~standard': BulkRequestSchema['~standard'] },
})

export const getApiBulkRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BulkRequestSchema['~standard'] },
})

export const getApiBulkResultsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'entity_id?': 'string.uuid',
      'entity_type?':
        "'payment_order' | 'ledger_account' | 'ledger_transaction' | 'expected_payment' | 'transaction' | 'transaction_line_item' | 'bulk_error'",
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'request_id?': 'string.uuid',
      'request_type?': "'bulk_request'",
      'status?': "'pending' | 'successful' | 'failed'",
    })['~standard'],
  },
  response: { '~standard': type(BulkResultSchema).array()['~standard'] },
})

export const getApiBulkResultsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BulkResultSchema['~standard'] },
})

export const getApiCasesHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': "'open' | 'resolved'",
      'subject_id?': 'string.uuid',
      'subject_type?': "'legal_entity'",
    })['~standard'],
  },
  response: { '~standard': type(CaseSchema).array()['~standard'] },
})

export const getApiCasesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': CaseSchema['~standard'] },
})

export const getApiConnectionLegalEntitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'connection_id?': 'string.uuid',
      'legal_entity_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': "'completed' | 'denied' | 'failed' | 'processing' | 'suspended'",
    })['~standard'],
  },
  response: { '~standard': type(ConnectionLegalEntitySchema).array()['~standard'] },
})

export const postApiConnectionLegalEntitiesHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': ConnectionLegalEntityCreateRequestSchema['~standard'] },
  response: { '~standard': ConnectionLegalEntitySchema['~standard'] },
})

export const getApiConnectionLegalEntitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  response: { '~standard': ConnectionLegalEntitySchema['~standard'] },
})

export const patchApiConnectionLegalEntitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ConnectionLegalEntityUpdateRequestSchema['~standard'] },
  response: { '~standard': ConnectionLegalEntitySchema['~standard'] },
})

export const getApiConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'entity?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vendor_customer_id?': 'string.uuid',
    })['~standard'],
  },
  response: { '~standard': type(ConnectionSchema).array()['~standard'] },
})

export const getApiCounterpartiesHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'created_at_lower_bound?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_upper_bound?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'email?': 'string.email',
      'external_id?': 'string',
      'legal_entity_id?': 'string.uuid',
      'name?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(CounterpartySchema).array()['~standard'] },
})

export const postApiCounterpartiesHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': CounterpartyCreateRequestSchema['~standard'] },
  response: { '~standard': CounterpartySchema['~standard'] },
})

export const getApiCounterpartiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': CounterpartySchema['~standard'] },
})

export const deleteApiCounterpartiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const patchApiCounterpartiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': CounterpartyUpdateRequestSchema['~standard'] },
  response: { '~standard': CounterpartySchema['~standard'] },
})

export const postApiCounterpartiesIdCollectAccountHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': CounterpartyCollectAccountRequestSchema['~standard'] },
  response: { '~standard': CounterpartyCollectAccountResponseSchema['~standard'] },
})

export const getApiDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'documentable_id?': 'string.uuid',
      'documentable_type?':
        "'connection' | 'counterparty' | 'expected_payment' | 'identification' | 'incoming_payment_detail' | 'internal_account' | 'legal_entity' | 'payment_order' | 'return' | 'transaction'",
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(DocumentSchema).array()['~standard'] },
})

export const postApiDocumentsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  form: { '~standard': DocumentCreateRequestSchema['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const getApiDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const getApiDocumentsIdDownloadHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getApiEmbeddableFlowsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': 'string',
      'template?': "'legal_entity_onboarding' | 'account_collection' | 'payment'",
    })['~standard'],
  },
  response: { '~standard': type(EmbeddableFlowSchema).array()['~standard'] },
})

export const postApiEmbeddableFlowsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': EmbeddableFlowCreateRequestSchema['~standard'] },
  response: { '~standard': EmbeddableFlowSchema['~standard'] },
})

export const getApiEmbeddableFlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  response: { '~standard': EmbeddableFlowSchema['~standard'] },
})

export const patchApiEmbeddableFlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': EmbeddableFlowUpdateRequestSchema['~standard'] },
  response: { '~standard': EmbeddableFlowSchema['~standard'] },
})

export const getApiEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'entity_id?': 'string.uuid',
      'event_name?': 'string',
      'event_time_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'event_time_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resource?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(EventSchema).array()['~standard'] },
})

export const getApiEventsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const getApiExpectedPaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'counterparty_id?': 'string.uuid',
      'created_at_lower_bound?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_upper_bound?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'direction?': "'credit' | 'debit'",
      'external_id?': 'string',
      'internal_account_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': "'archived' | 'partially_reconciled' | 'reconciled' | 'unreconciled'",
      'type?': type.enumerated(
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
      ),
      'updated_at_lower_bound?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updated_at_upper_bound?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(ExpectedPaymentSchema).array()['~standard'] },
})

export const postApiExpectedPaymentsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': ExpectedPaymentCreateRequestSchema['~standard'] },
  response: { '~standard': ExpectedPaymentSchema['~standard'] },
})

export const getApiExpectedPaymentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ExpectedPaymentSchema['~standard'] },
})

export const deleteApiExpectedPaymentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ExpectedPaymentSchema['~standard'] },
})

export const patchApiExpectedPaymentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ExpectedPaymentUpdateRequestSchema['~standard'] },
  response: { '~standard': ExpectedPaymentSchema['~standard'] },
})

export const getApiExternalAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'counterparty_id?': 'string.uuid',
      'external_id?': 'string',
      'party_name?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(ExternalAccountSchema).array()['~standard'] },
})

export const postApiExternalAccountsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': ExternalAccountCreateRequestSchema['~standard'] },
  response: { '~standard': ExternalAccountSchema['~standard'] },
})

export const getApiExternalAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ExternalAccountSchema['~standard'] },
})

export const deleteApiExternalAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const patchApiExternalAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ExternalAccountUpdateRequestSchema['~standard'] },
  response: { '~standard': ExternalAccountSchema['~standard'] },
})

export const postApiExternalAccountsIdCompleteVerificationHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': ExternalAccountCompleteVerificationRequestSchema['~standard'] },
  response: { '~standard': ExternalAccountSchema['~standard'] },
})

export const postApiExternalAccountsIdVerifyHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': ExternalAccountVerifyRequestSchema['~standard'] },
  response: {
    '~standard': type(ExternalAccountSchema).or(ExternalAccountVerificationAttemptSchema)[
      '~standard'
    ],
  },
})

export const getApiForeignExchangeQuotesHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'base_currency?': 'string',
      'effective_at_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'effective_at_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'internal_account_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'target_currency?': 'string',
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(ForeignExchangeQuoteSchema).array()['~standard'] },
})

export const postApiForeignExchangeQuotesHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': ForeignExchangeQuoteCreateRequestSchema['~standard'] },
  response: { '~standard': ForeignExchangeQuoteSchema['~standard'] },
})

export const getApiForeignExchangeQuotesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ForeignExchangeQuoteSchema['~standard'] },
})

export const getApiHoldsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': "'active' | 'resolved' | null",
      'target_id?': 'string.uuid | null',
      'target_type?': "'payment_order' | null",
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(HoldSchema).array()['~standard'] },
})

export const postApiHoldsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'metadata?': type(type({ '[string]': 'string' }))
        .or('null')
        .describe('Additional metadata for the hold'),
      'reason?': type('string | null').describe('The reason for the hold'),
      status: type("'active'").describe('The status of the hold'),
      target_id: type('string.uuid').describe('The ID of the target to hold'),
      target_type: type("'payment_order'").describe('The type of target to hold'),
    })['~standard'],
  },
  response: { '~standard': HoldSchema['~standard'] },
})

export const getApiHoldsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': HoldSchema['~standard'] },
})

export const patchApiHoldsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'resolution?': type('string | null').describe('The resolution of the hold'),
      status: type("'resolved'").describe('The new status of the hold'),
    })['~standard'],
  },
  response: { '~standard': HoldSchema['~standard'] },
})

export const postApiIdentificationsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': StandaloneIdentificationCreateRequestSchema['~standard'] },
  response: { '~standard': IdentificationSchema['~standard'] },
})

export const getApiIdentificationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': IdentificationSchema['~standard'] },
})

export const patchApiIdentificationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': IdentificationUpdateRequestSchema['~standard'] },
  response: { '~standard': IdentificationSchema['~standard'] },
})

export const getApiIncomingPaymentDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'as_of_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'as_of_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'direction?': "'credit' | 'debit'",
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': "'completed' | 'failed' | 'held' | 'pending' | 'returned'",
      'subtype?': 'string',
      'type?':
        "'ach' | 'au_becs' | 'bacs' | 'book' | 'check' | 'eft' | 'neft' | 'nz_becs' | 'rtp' | 'sepa' | 'stablecoin' | 'wire' | 'zengin'",
      'virtual_account_id?': 'string.uuid',
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(IncomingPaymentDetailSchema).array()['~standard'] },
})

export const getApiIncomingPaymentDetailsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': IncomingPaymentDetailSchema['~standard'] },
})

export const patchApiIncomingPaymentDetailsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': IncomingPaymentDetailUpdateRequestSchema['~standard'] },
  response: { '~standard': IncomingPaymentDetailSchema['~standard'] },
})

export const getApiInternalAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'counterparty_id?': 'string.uuid',
      'currency?': CurrencySchema,
      'external_id?': 'string',
      'legal_entity_id?': 'string.uuid',
      'payment_direction?': "'credit' | 'debit'",
      'payment_type?': type.enumerated(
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
      ),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': "'active' | 'pending_activation' | 'suspended' | 'pending_closure' | 'closed'",
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(InternalAccountSchema).array()['~standard'] },
})

export const postApiInternalAccountsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': InternalAccountCreateRequestSchema['~standard'] },
  response: { '~standard': InternalAccountSchema['~standard'] },
})

export const getApiInternalAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': InternalAccountSchema['~standard'] },
})

export const patchApiInternalAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': InternalAccountUpdateRequestSchema['~standard'] },
  response: { '~standard': InternalAccountSchema['~standard'] },
})

export const postApiInternalAccountsIdRequestClosureHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': InternalAccountSchema['~standard'] },
})

export const patchApiInternalAccountsInternalAccountIdAccountCapabilitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', internal_account_id: 'string' })['~standard'] },
  json: { '~standard': AccountCapabilityUpdateRequestSchema['~standard'] },
  response: { '~standard': AccountCapabilitySchema['~standard'] },
})

export const getApiInternalAccountsInternalAccountIdBalanceReportsHandler = defineHandler({
  param: { '~standard': type({ internal_account_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'as_of_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'balance_report_type?': "'intraday' | 'other' | 'previous_day' | 'real_time'",
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(BalanceReportSchema).array()['~standard'] },
})

export const postApiInternalAccountsInternalAccountIdBalanceReportsHandler = defineHandler({
  param: { '~standard': type({ internal_account_id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': BalanceReportCreateRequestSchema['~standard'] },
  response: { '~standard': BalanceReportSchema['~standard'] },
})

export const getApiInternalAccountsInternalAccountIdBalanceReportsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: "string.uuid | 'latest'", internal_account_id: 'string.uuid' })[
      '~standard'
    ],
  },
  response: { '~standard': BalanceReportSchema['~standard'] },
})

export const deleteApiInternalAccountsInternalAccountIdBalanceReportsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string.uuid', internal_account_id: 'string.uuid' })['~standard'],
  },
})

export const getApiInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'counterparty_id?': 'string.uuid',
      'created_at_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'due_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'due_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'expected_payment_id?': 'string.uuid',
      'number?': 'string',
      'originating_account_id?': 'string.uuid',
      'payment_order_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': "'draft' | 'paid' | 'partially_paid' | 'payment_pending' | 'unpaid' | 'voided'",
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(InvoiceSchema).array()['~standard'] },
})

export const postApiInvoicesHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': InvoiceCreateRequestSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getApiInvoicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const patchApiInvoicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': InvoiceUpdateRequestSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const putApiInvoicesIdPaymentOrdersPaymentOrderIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', payment_order_id: 'string' })['~standard'] },
})

export const getApiInvoicesInvoiceIdInvoiceLineItemsHandler = defineHandler({
  param: { '~standard': type({ invoice_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(InvoiceLineItemSchema).array()['~standard'] },
})

export const postApiInvoicesInvoiceIdInvoiceLineItemsHandler = defineHandler({
  param: { '~standard': type({ invoice_id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': InvoiceLineItemCreateRequestSchema['~standard'] },
  response: { '~standard': InvoiceLineItemSchema['~standard'] },
})

export const getApiInvoicesInvoiceIdInvoiceLineItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', invoice_id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoiceLineItemSchema['~standard'] },
})

export const deleteApiInvoicesInvoiceIdInvoiceLineItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', invoice_id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoiceLineItemSchema['~standard'] },
})

export const patchApiInvoicesInvoiceIdInvoiceLineItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', invoice_id: 'string.uuid' })['~standard'] },
  json: { '~standard': InvoiceLineItemUpdateRequestSchema['~standard'] },
  response: { '~standard': InvoiceLineItemSchema['~standard'] },
})

export const getApiJournalEntriesHandler = defineHandler({
  query: {
    '~standard': type({
      journal_report_id: 'string.uuid',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiJournalEntriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getApiJournalReportsHandler = defineHandler({
  query: { '~standard': type({ 'status?': "'draft' | 'published' | 'ready'" })['~standard'] },
})

export const getApiJournalReportsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const patchApiJournalReportsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': type({ 'metadata?': type({}), 'status?': 'string' })['~standard'] },
})

export const getApiJournalSourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'journal_entry_id?': 'string.uuid',
      'journal_report_id?': 'string.uuid',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source_id?': 'string.uuid',
      'source_type?': 'string',
    })['~standard'],
  },
})

export const getApiJournalSourcesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getApiLedgerAccountBalanceMonitorsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'ledger_account_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(LedgerAccountBalanceMonitorSchema).array()['~standard'] },
})

export const postApiLedgerAccountBalanceMonitorsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': LedgerAccountBalanceMonitorCreateRequestSchema['~standard'] },
  response: { '~standard': LedgerAccountBalanceMonitorSchema['~standard'] },
})

export const getApiLedgerAccountBalanceMonitorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': LedgerAccountBalanceMonitorSchema['~standard'] },
})

export const deleteApiLedgerAccountBalanceMonitorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': LedgerAccountBalanceMonitorSchema['~standard'] },
})

export const patchApiLedgerAccountBalanceMonitorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': LedgerAccountBalanceMonitorUpdateRequestSchema['~standard'] },
  response: { '~standard': LedgerAccountBalanceMonitorSchema['~standard'] },
})

export const getApiLedgerAccountCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'balances?': type({
        'effective_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        '+': 'reject',
      }),
      'currency?': 'string',
      'external_id?': 'string',
      'ledger_account_id?': 'string.uuid',
      'ledger_id?': 'string.uuid',
      'name?': 'string',
      'parent_ledger_account_category_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(LedgerAccountCategorySchema).array()['~standard'] },
})

export const postApiLedgerAccountCategoriesHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': LedgerAccountCategoryCreateRequestSchema['~standard'] },
  response: { '~standard': LedgerAccountCategorySchema['~standard'] },
})

export const getApiLedgerAccountCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'balances?': type({
        'as_of_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'effective_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        '+': 'reject',
      }),
    })['~standard'],
  },
  response: { '~standard': LedgerAccountCategorySchema['~standard'] },
})

export const deleteApiLedgerAccountCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': LedgerAccountCategorySchema['~standard'] },
})

export const patchApiLedgerAccountCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': LedgerAccountCategoryUpdateRequestSchema['~standard'] },
  response: { '~standard': LedgerAccountCategorySchema['~standard'] },
})

export const putApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string.uuid', sub_category_id: 'string.uuid' })['~standard'],
    },
  })

export const deleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string.uuid', sub_category_id: 'string.uuid' })['~standard'],
    },
  })

export const putApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string.uuid', ledger_account_id: 'string.uuid' })['~standard'],
  },
})

export const deleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdHandler = defineHandler(
  {
    param: {
      '~standard': type({ id: 'string.uuid', ledger_account_id: 'string.uuid' })['~standard'],
    },
  },
)

export const getApiLedgerAccountSettlementsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'created_at?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'ledger_id?': 'string.uuid',
      'ledger_transaction_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'settled_ledger_account_id?': 'string.uuid',
      'settlement_entry_direction?': 'string',
      'updated_at?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(LedgerAccountSettlementSchema).array()['~standard'] },
})

export const postApiLedgerAccountSettlementsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': LedgerAccountSettlementCreateRequestSchema['~standard'] },
  response: { '~standard': LedgerAccountSettlementSchema['~standard'] },
})

export const getApiLedgerAccountSettlementsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': LedgerAccountSettlementSchema['~standard'] },
})

export const patchApiLedgerAccountSettlementsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': LedgerAccountSettlementUpdateRequestSchema['~standard'] },
  response: { '~standard': LedgerAccountSettlementSchema['~standard'] },
})

export const deleteApiLedgerAccountSettlementsIdLedgerEntriesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': LedgerAccountSettlementEntriesDeleteRequestSchema['~standard'] },
})

export const patchApiLedgerAccountSettlementsIdLedgerEntriesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': LedgerAccountSettlementEntriesPatchRequestSchema['~standard'] },
})

export const postApiLedgerAccountStatementsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': LedgerAccountStatementCreateRequestSchema['~standard'] },
  response: { '~standard': LedgerAccountStatementSchema['~standard'] },
})

export const getApiLedgerAccountStatementsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': LedgerAccountStatementSchema['~standard'] },
})

export const getApiLedgerAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'available_balance_amount?': type({
        'eq?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'not_eq?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '+': 'reject',
      }),
      'balances?': type({
        'as_of_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'effective_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'effective_at_lower_bound?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'effective_at_upper_bound?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        '+': 'reject',
      }),
      'created_at?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'currency?': 'string',
      'external_id?': 'string',
      'ledger_account_category_id?': 'string.uuid',
      'ledger_id?': 'string.uuid',
      'normal_balance?': "'credit' | 'debit'",
      'pending_balance_amount?': type({
        'eq?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'not_eq?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '+': 'reject',
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'posted_balance_amount?': type({
        'eq?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'not_eq?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '+': 'reject',
      }),
      'updated_at?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(LedgerAccountSchema).array()['~standard'] },
})

export const postApiLedgerAccountsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': LedgerAccountCreateRequestSchema['~standard'] },
  response: { '~standard': LedgerAccountSchema['~standard'] },
})

export const getApiLedgerAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'balances?': type({
        'as_of_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'as_of_lock_version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'effective_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'effective_at_lower_bound?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'effective_at_upper_bound?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        '+': 'reject',
      }),
    })['~standard'],
  },
  response: { '~standard': LedgerAccountSchema['~standard'] },
})

export const deleteApiLedgerAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': LedgerAccountSchema['~standard'] },
})

export const patchApiLedgerAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': LedgerAccountUpdateRequestSchema['~standard'] },
  response: { '~standard': LedgerAccountSchema['~standard'] },
})

export const getApiLedgerEntriesHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'amount?': type({
        'eq?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
      'as_of_lock_version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'direction?': "'credit' | 'debit'",
      'effective_at?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'effective_date?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
      'ledger_account_category_id?': 'string.uuid',
      'ledger_account_id?': 'string.uuid',
      'ledger_account_lock_version?': type({
        '[string]': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
      'ledger_account_payout_id?': 'string.uuid',
      'ledger_account_settlement_id?': 'string.uuid',
      'ledger_account_statement_id?': 'string.uuid',
      'ledger_transaction_id?': 'string.uuid',
      'order_by?': type({
        'created_at?': "'asc' | 'desc'",
        'effective_at?': "'asc' | 'desc'",
        '+': 'reject',
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'show_balances?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': "'pending' | 'posted' | 'archived'",
      'status[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'pending' | 'posted' | 'archived'").array(),
      ),
      'updated_at?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(LedgerEntrySchema).array()['~standard'] },
})

export const getApiLedgerEntriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'show_balances?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': LedgerEntrySchema['~standard'] },
})

export const patchApiLedgerEntriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': LedgerEntryUpdateRequestSchema['~standard'] },
  response: { '~standard': LedgerEntrySchema['~standard'] },
})

export const getApiLedgerTransactionVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'created_at?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'ledger_account_statement_id?': 'string.uuid',
      'ledger_transaction_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'version?': type({
        '[string]': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    })['~standard'],
  },
  response: { '~standard': type(LedgerTransactionVersionSchema).array()['~standard'] },
})

export const getApiLedgerTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'amount?': type({
        'eq?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
      'effective_at?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'effective_date?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'external_id?': 'string',
      'ledger_account_category_id?': 'string.uuid',
      'ledger_account_id?': 'string.uuid',
      'ledger_account_settlement_id?': 'string.uuid',
      'ledger_id?': 'string.uuid',
      'ledgerable_id?': 'string.uuid',
      'ledgerable_type?':
        "'expected_payment' | 'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal'",
      'order_by?': type({
        'created_at?': "'asc' | 'desc'",
        'effective_at?': "'asc' | 'desc'",
        '+': 'reject',
      }),
      'partially_posts_ledger_transaction_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'posted_at?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'reverses_ledger_transaction_id?': 'string.uuid',
      'status?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'pending' | 'posted' | 'archived'"),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pending' | 'posted' | 'archived'").array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'updated_at?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(LedgerTransactionSchema).array()['~standard'] },
})

export const postApiLedgerTransactionsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': LedgerTransactionCreateRequestSchema['~standard'] },
  response: { '~standard': LedgerTransactionSchema['~standard'] },
})

export const getApiLedgerTransactionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LedgerTransactionSchema['~standard'] },
})

export const patchApiLedgerTransactionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': LedgerTransactionUpdateRequestSchema['~standard'] },
  response: { '~standard': LedgerTransactionSchema['~standard'] },
})

export const postApiLedgerTransactionsIdPartialPostHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': LedgerTransactionPartialPostCreateRequestSchema['~standard'] },
  response: { '~standard': LedgerTransactionSchema['~standard'] },
})

export const postApiLedgerTransactionsIdReversalHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': LedgerTransactionReversalCreateRequestSchema['~standard'] },
  response: { '~standard': LedgerTransactionSchema['~standard'] },
})

export const getApiLedgerTransactionsIdVersionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'created_at?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'version?': type({
        '[string]': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
      'id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(LedgerTransactionVersionSchema).array()['~standard'] },
})

export const getApiLedgersHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(LedgerSchema).array()['~standard'] },
})

export const postApiLedgersHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': LedgerCreateRequestSchema['~standard'] },
  response: { '~standard': LedgerSchema['~standard'] },
})

export const getApiLedgersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': LedgerSchema['~standard'] },
})

export const deleteApiLedgersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': LedgerSchema['~standard'] },
})

export const patchApiLedgersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': LedgerUpdateRequestSchema['~standard'] },
  response: { '~standard': LedgerSchema['~standard'] },
})

export const getApiLegalEntitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'external_id?': 'string',
      'legal_entity_type?': "'business' | 'individual'",
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'show_deleted?': 'string',
      'status?': "'pending' | 'draft' | 'active' | 'suspended' | 'denied'",
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(LegalEntitySchema).array()['~standard'] },
})

export const postApiLegalEntitiesHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': LegalEntityCreateRequestSchema['~standard'] },
  response: { '~standard': LegalEntitySchema['~standard'] },
})

export const getApiLegalEntitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  response: { '~standard': LegalEntitySchema['~standard'] },
})

export const patchApiLegalEntitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': LegalEntityUpdateRequestSchema['~standard'] },
  response: { '~standard': LegalEntitySchema['~standard'] },
})

export const postApiLegalEntityAssociationsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': LegalEntityAssociationCreateRequestSchema['~standard'] },
  response: { '~standard': LegalEntityAssociationSchema['~standard'] },
})

export const deleteApiLegalEntityAssociationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LegalEntityAssociationSchema['~standard'] },
})

export const getApiPaymentActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'actionable_id?': 'string.uuid',
      'actionable_type?': 'string',
      'after_cursor?': 'string | null',
      'created_at?': type({
        'eq?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'internal_account_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?':
        "'pending' | 'processable' | 'processing' | 'sent' | 'acknowledged' | 'failed' | 'cancelled'",
      'type?': "'void' | 'stop' | 'issue'",
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(PaymentActionSchema).array()['~standard'] },
})

export const postApiPaymentActionsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': PaymentActionCreateRequestSchema['~standard'] },
  response: { '~standard': PaymentActionSchema['~standard'] },
})

export const getApiPaymentActionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PaymentActionSchema['~standard'] },
})

export const patchApiPaymentActionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PaymentActionUpdateRequestSchema['~standard'] },
  response: { '~standard': PaymentActionSchema['~standard'] },
})

export const getApiPaymentFlowsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'client_token?': 'string',
      'counterparty_id?': 'string.uuid',
      'originating_account_id?': 'string.uuid',
      'payment_order_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'receiving_account_id?': 'string.uuid',
      'status?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PaymentFlowSchema).array()['~standard'] },
})

export const postApiPaymentFlowsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': PaymentFlowCreateRequestSchema['~standard'] },
  response: { '~standard': PaymentFlowSchema['~standard'] },
})

export const getApiPaymentFlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  response: { '~standard': PaymentFlowSchema['~standard'] },
})

export const patchApiPaymentFlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': PaymentFlowUpdateRequestSchema['~standard'] },
  response: { '~standard': PaymentFlowSchema['~standard'] },
})

export const getApiPaymentOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'counterparty_id?': 'string.uuid',
      'created_at_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'direction?': "'credit' | 'debit'",
      'effective_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'effective_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'external_id?': 'string',
      'originating_account_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'priority?': "'high' | 'normal'",
      'process_after_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'process_after_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'reference_number?': 'string',
      'status?':
        "'approved' | 'cancelled' | 'completed' | 'denied' | 'failed' | 'held' | 'needs_approval' | 'pending' | 'processing' | 'returned' | 'reversed' | 'sent' | 'stopped'",
      'transaction_id?': 'string.uuid',
      'type?': type.enumerated(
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
      ),
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(PaymentOrderSchema).array()['~standard'] },
})

export const postApiPaymentOrdersHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'accounting?': AccountingSchema,
      'accounting_category_id?': type('string.uuid | null').describe(
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      ),
      'accounting_ledger_class_id?': type('string.uuid | null').describe(
        'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
      ),
      amount: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
        ),
      'charge_bearer?': type("'shared' | 'sender' | 'receiver' | null").describe(
        'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
      ),
      'currency?': CurrencySchema.describe('Defaults to the currency of the originating account.'),
      'description?': type('string | null').describe('An optional description for internal use.'),
      direction: type("'credit' | 'debit'").describe(
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      ),
      'documents?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PaymentOrderDocumentCreateRequestSchema).array(),
        )
        .describe(
          "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
        ),
      'effective_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      ),
      'end_to_end_id?': type('string | null').describe(
        'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
      ),
      'expires_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'RFP payments require an expires_at. This value must be past the effective_date.',
        ),
      'external_id?': type('string | null').describe(
        'An optional user-defined 180 character unique identifier.',
      ),
      'fallback_type?': type("'ach'").describe(
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
      ),
      'foreign_exchange_contract?': type('string | null').describe(
        'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
      ),
      'foreign_exchange_indicator?': type(
        "'fixed_to_variable' | 'variable_to_fixed' | null",
      ).describe(
        'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
      ),
      'ledger_transaction?': type({
        'description?': type('string | null').describe('An optional description for internal use.'),
        'effective_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
        ),
        'effective_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
        ),
        'external_id?': type('string').describe(
          'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
        ),
        ledger_entries: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'amount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
                  ),
                'amount_string?': type('string').describe(
                  'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
                ),
                'available_balance_amount?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type({
                      '[string]': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    }),
                  )
                    .or('null')
                    .describe(
                      'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                    ),
                ),
                direction: type("'credit' | 'debit'").describe(
                  "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
                ),
                'effective_at?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
                ),
                ledger_account_id: type('string.uuid').describe(
                  'The ledger account that this ledger entry is associated with.',
                ),
                'lock_version?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                  )
                    .or('null')
                    .describe(
                      'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
                    ),
                ),
                'metadata?': type({ '[string]': 'string' }).describe(
                  'Additional data represented as key-value pairs. Both the key and value must be strings.',
                ),
                'pending_balance_amount?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type({
                      '[string]': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    }),
                  )
                    .or('null')
                    .describe(
                      'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                    ),
                ),
                'posted_balance_amount?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type({
                      '[string]': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    }),
                  )
                    .or('null')
                    .describe(
                      'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                    ),
                ),
                'show_resulting_ledger_account_balances?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                      /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  )
                    .or('null')
                    .describe(
                      'If true, response will include the balance of the associated ledger account for the entry.',
                    ),
                ),
              }).describe('At least one of "amount" or "amount_string" is required.'),
            ).array(),
          )
          .describe('An array of ledger entry objects.'),
        'ledgerable_id?': type('string.uuid').describe(
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
        ),
        'ledgerable_type?': type(
          "'expected_payment' | 'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal'",
        ).describe(
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'status?': type("'archived' | 'pending' | 'posted'").describe(
          'To post a ledger transaction at creation, use `posted`.',
        ),
      }).describe(
        'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
      ),
      'ledger_transaction_id?': type('string.uuid').describe(
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
      ),
      'line_items?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'accounting_category_id?': type('string | null').describe(
                'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
              ),
              amount: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
                ),
              'description?': type('string | null').describe(
                'A free-form description of the line item.',
              ),
              'metadata?': type({ '[string]': 'string' }).describe(
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              ),
            }),
          ).array(),
        )
        .describe('An array of line items that must sum up to the amount of the payment order.'),
      'metadata?': type({ '[string]': 'string' }).describe(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      'nsf_protected?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
        ),
      originating_account_id: type('string.uuid').describe(
        "The ID of one of your organization's internal accounts.",
      ),
      'originating_party_address?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            'country?': type('string | null').describe(
              'Country code conforms to [ISO 3166-1 alpha-2]',
            ),
            'line1?': 'string | null',
            'line2?': 'string | null',
            'locality?': type('string | null').describe(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
            'postal_code?': type('string | null').describe('The postal code of the address.'),
            'region?': type('string | null').describe(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          }),
        )
          .or('null')
          .describe(
            'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
          ),
      ),
      'originating_party_name?': type('string | null').describe(
        "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
      ),
      'originating_secondary_party_name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
        ),
      )
        .or('null')
        .describe(
          "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
        ),
      'priority?': type("'high' | 'normal'").describe(
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      ),
      'process_after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
        ),
      'purpose?': type('string | null').describe(
        'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
      ),
      'receiving_account?': type({
        'account_details?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              account_number: 'string',
              'account_number_type?':
                "'arbitrum_address' | 'au_number' | 'avalanche_address' | 'base_address' | 'card_token' | 'clabe' | 'ethereum_address' | 'hk_number' | 'iban' | 'id_number' | 'nz_number' | 'other' | 'polygon_address' | 'sg_number' | 'solana_address'",
            }),
          ).array(),
        ),
        'account_type?': ExternalAccountTypeSchema,
        'contact_details?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ContactDetailCreateRequestSchema).array(),
        ),
        'external_id?': type('string | null').describe(
          'An optional user-defined 180 character unique identifier.',
        ),
        'ledger_account?': type({
          currency: type('string').describe('The currency of the ledger account.'),
          'currency_exponent?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            )
              .or('null')
              .describe('The currency exponent of the ledger account.'),
          ),
          'description?': type('string | null').describe('The description of the ledger account.'),
          'external_id?': type('string | null').describe(
            'An optional user-defined 180 character unique identifier.',
          ),
          'ledger_account_category_ids?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]')
            .describe(
              'The array of ledger account category ids that this ledger account should be a child of.',
            ),
          ledger_id: type('string.uuid').describe(
            'The id of the ledger that this account belongs to.',
          ),
          'ledgerable_id?': type('string.uuid').describe(
            'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
          ),
          'ledgerable_type?': type(
            "'external_account' | 'internal_account' | 'virtual_account'",
          ).describe(
            'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
          ),
          'metadata?': type({ '[string]': 'string' }).describe(
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          ),
          name: type('string').describe('The name of the ledger account.'),
          normal_balance: type("'credit' | 'debit'").describe(
            'The normal balance of the ledger account.',
          ),
        }).describe(
          'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'name?': type('string | null').describe(
          "A nickname for the external account. This is only for internal usage and won't affect any payments",
        ),
        'party_address?': AddressRequestSchema.describe('Required if receiving wire payments.'),
        'party_identifier?': 'string',
        'party_name?': type('string').describe(
          "If this value isn't provided, it will be inherited from the counterparty's name.",
        ),
        'party_type?': type("'business' | 'individual' | null").describe(
          'Either `individual` or `business`.',
        ),
        'plaid_processor_token?': type('string').describe(
          "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
        ),
        'routing_details?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'payment_type?': type.enumerated(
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
              ),
              routing_number: 'string',
              routing_number_type: type.enumerated(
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
              ),
            }),
          ).array(),
        ),
      }).describe(
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      ),
      'receiving_account_id?': type('string.uuid').describe(
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      ),
      'reconciliation_status?': type(
        "'unreconciled' | 'tentatively_reconciled' | 'reconciled'",
      ).describe('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
      'remittance_information?': type('string | null').describe(
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      ),
      'send_remittance_advice?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
          ),
      ),
      'statement_descriptor?': type('string | null').describe(
        "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
      ),
      'subtype?': PaymentOrderSubtypeSchema,
      'transaction_monitoring_enabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'A flag that determines whether a payment order should go through transaction monitoring.',
        ),
      type: PaymentOrderTypeSchema,
      'ultimate_originating_account_id?': type('string.uuid').describe(
        'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
      ),
      'ultimate_originating_party_address?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            'country?': type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
            'line1?': 'string',
            'line2?': 'string',
            'locality?': type('string').describe(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
            'postal_code?': type('string').describe('The postal code of the address.'),
            'region?': type('string').describe(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          }),
        )
          .or('null')
          .describe('Address of the ultimate originator of the payment order.'),
      ),
      'ultimate_originating_party_identifier?': type('string | null').describe(
        'Identifier of the ultimate originator of the payment order.',
      ),
      'ultimate_originating_party_name?': type('string | null').describe(
        'Name of the ultimate originator of the payment order.',
      ),
      'ultimate_receiving_party_identifier?': type('string | null').describe(
        'Identifier of the ultimate funds recipient.',
      ),
      'ultimate_receiving_party_name?': type('string | null').describe(
        'Name of the ultimate funds recipient.',
      ),
      'vendor_attributes?': type('unknown').describe(
        'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
      ),
    })['~standard'],
  },
  json: { '~standard': PaymentOrderCreateRequestSchema['~standard'] },
  response: { '~standard': PaymentOrderSchema['~standard'] },
})

export const postApiPaymentOrdersCreateAsyncHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': PaymentOrderAsyncCreateRequestSchema['~standard'] },
  response: { '~standard': AsyncResponseSchema['~standard'] },
})

export const getApiPaymentOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': PaymentOrderSchema['~standard'] },
})

export const patchApiPaymentOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': PaymentOrderUpdateRequestSchema['~standard'] },
  response: { '~standard': PaymentOrderSchema['~standard'] },
})

export const getApiPaymentOrdersPaymentOrderIdReversalsHandler = defineHandler({
  param: { '~standard': type({ payment_order_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(ReversalSchema).array()['~standard'] },
})

export const postApiPaymentOrdersPaymentOrderIdReversalsHandler = defineHandler({
  param: {
    '~standard': type({
      payment_order_id: type('string.uuid').describe('The id of the payment order being reversed.'),
    })['~standard'],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': ReversalCreateRequestSchema['~standard'] },
  response: { '~standard': ReversalSchema['~standard'] },
})

export const getApiPaymentOrdersPaymentOrderIdReversalsReversalIdHandler = defineHandler({
  param: {
    '~standard': type({ payment_order_id: 'string.uuid', reversal_id: 'string.uuid' })['~standard'],
  },
  response: { '~standard': ReversalSchema['~standard'] },
})

export const getApiPaymentReferencesHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'reference_number?': 'string',
      'referenceable_id?': 'string.uuid',
      'referenceable_type?':
        "'payment_order' | 'return' | 'reversal' | 'incoming_payment_detail' | 'transaction'",
    })['~standard'],
  },
  response: { '~standard': type(PaymentReferenceObjectSchema).array()['~standard'] },
})

export const getApiPaymentReferencesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': PaymentReferenceObjectSchema['~standard'] },
})

export const getApiPingHandler = defineHandler({
  response: { '~standard': PingResponseSchema['~standard'] },
})

export const getApiReturnsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'counterparty_id?': 'string.uuid',
      'internal_account_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'returnable_id?': 'string.uuid',
      'returnable_type?': "'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal'",
    })['~standard'],
  },
  response: { '~standard': type(ReturnSchema).array()['~standard'] },
})

export const postApiReturnsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': ReturnCreateRequestSchema['~standard'] },
  response: { '~standard': ReturnSchema['~standard'] },
})

export const getApiReturnsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ReturnSchema['~standard'] },
})

export const patchApiSimulationsCasesIdResolveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CaseResolveRequestSchema['~standard'] },
  response: { '~standard': CaseSchema['~standard'] },
})

export const postApiSimulationsIncomingPaymentDetailsCreateAsyncHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': IncomingPaymentDetailCreateRequestSchema['~standard'] },
  response: { '~standard': IncomingPaymentDetailSchema['~standard'] },
})

export const patchApiSimulationsLegalEntitiesIdUpdateStatusHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': LegalEntityUpdateStatusRequestSchema['~standard'] },
  response: { '~standard': LegalEntitySchema['~standard'] },
})

export const getApiTransactionLineItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'id?': type({ '[string]': 'string.uuid' }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'transaction_id?': 'string.uuid',
      'type?': "'originating' | 'receiving' | null",
    })['~standard'],
  },
  response: { '~standard': type(TransactionLineItemSchema).array()['~standard'] },
})

export const postApiTransactionLineItemsHandler = defineHandler({
  json: { '~standard': TransactionLineItemCreateRequestSchema['~standard'] },
  response: { '~standard': TransactionLineItemSchema['~standard'] },
})

export const getApiTransactionLineItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': TransactionLineItemSchema['~standard'] },
})

export const deleteApiTransactionLineItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getApiTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'as_of_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'as_of_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'counterparty_id?': 'string.uuid',
      'description?': 'string',
      'direction?': 'string',
      'internal_account_id?': 'string.uuid',
      'payment_type?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'posted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'vendor_id?': 'string',
      'virtual_account_id?': 'string.uuid',
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(TransactionSchema).array()['~standard'] },
})

export const postApiTransactionsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': TransactionCreateRequestSchema['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const getApiTransactionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const deleteApiTransactionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const patchApiTransactionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': TransactionUpdateRequestSchema['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const getApiTransactionsTransactionIdLineItemsHandler = defineHandler({
  param: { '~standard': type({ transaction_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': "'originating' | 'receiving' | null",
    })['~standard'],
  },
  response: { '~standard': type(TransactionLineItemSchema).array()['~standard'] },
})

export const getApiValidationsRoutingNumbersHandler = defineHandler({
  query: {
    '~standard': type({
      routing_number: 'string',
      routing_number_type: type.enumerated(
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
      ),
    })['~standard'],
  },
  response: { '~standard': RoutingNumberLookupRequestSchema['~standard'] },
})

export const getApiVirtualAccountSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'external_id?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(VirtualAccountSettingSchema).array()['~standard'] },
})

export const postApiVirtualAccountSettingsHandler = defineHandler({
  json: { '~standard': VirtualAccountSettingCreateRequestSchema['~standard'] },
  response: { '~standard': VirtualAccountSettingSchema['~standard'] },
})

export const getApiVirtualAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'counterparty_id?': 'string.uuid',
      'external_id?': 'string',
      'internal_account_id?': 'string.uuid',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'metadata?': type({ '[string]': 'string' }),
    })['~standard'],
  },
  response: { '~standard': type(VirtualAccountSchema).array()['~standard'] },
})

export const postApiVirtualAccountsHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': VirtualAccountCreateRequestSchema['~standard'] },
  response: { '~standard': VirtualAccountSchema['~standard'] },
})

export const getApiVirtualAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': VirtualAccountSchema['~standard'] },
})

export const deleteApiVirtualAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': VirtualAccountSchema['~standard'] },
})

export const patchApiVirtualAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': VirtualAccountUpdateRequestSchema['~standard'] },
  response: { '~standard': VirtualAccountSchema['~standard'] },
})

export const getApiAccountsTypeAccountIdAccountDetailsHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', accounts_type: AccountsTypeSchema })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AccountDetailSchema).array()['~standard'] },
})

export const postApiAccountsTypeAccountIdAccountDetailsHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', accounts_type: "'external_accounts'" })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': AccountDetailCreateRequestSchema['~standard'] },
  response: { '~standard': AccountDetailSchema['~standard'] },
})

export const getApiAccountsTypeAccountIdAccountDetailsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: 'string.uuid',
      accounts_type: AccountsTypeSchema,
      id: 'string.uuid',
    })['~standard'],
  },
  response: { '~standard': AccountDetailSchema['~standard'] },
})

export const deleteApiAccountsTypeAccountIdAccountDetailsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: 'string.uuid',
      accounts_type: "'external_accounts'",
      id: 'string.uuid',
    })['~standard'],
  },
})

export const getApiAccountsTypeAccountIdRoutingDetailsHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', accounts_type: AccountsTypeSchema })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(RoutingDetailSchema).array()['~standard'] },
})

export const postApiAccountsTypeAccountIdRoutingDetailsHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', accounts_type: "'external_accounts'" })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': RoutingDetailCreateRequestSchema['~standard'] },
  response: { '~standard': RoutingDetailSchema['~standard'] },
})

export const getApiAccountsTypeAccountIdRoutingDetailsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: 'string.uuid',
      accounts_type: AccountsTypeSchema,
      id: 'string.uuid',
    })['~standard'],
  },
  response: { '~standard': RoutingDetailSchema['~standard'] },
})

export const deleteApiAccountsTypeAccountIdRoutingDetailsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: 'string.uuid',
      accounts_type: "'external_accounts'",
      id: 'string.uuid',
    })['~standard'],
  },
})

export const getApiDocumentableTypeDocumentableIdDocumentsHandler = defineHandler({
  param: {
    '~standard': type({
      documentable_id: 'string.uuid',
      documentable_type:
        "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'document_type?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(DocumentSchema).array()['~standard'] },
})

export const postApiDocumentableTypeDocumentableIdDocumentsHandler = defineHandler({
  param: {
    '~standard': type({
      documentable_id: 'string.uuid',
      documentable_type:
        "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
    })['~standard'],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  form: { '~standard': LegacyDocumentCreateRequestSchema['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const getApiDocumentableTypeDocumentableIdDocumentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      documentable_id: 'string.uuid',
      documentable_type:
        "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
      id: 'string.uuid',
    })['~standard'],
  },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const getApiDocumentableTypeDocumentableIdDocumentsIdDownloadHandler = defineHandler({
  param: {
    '~standard': type({
      documentable_id: 'string.uuid',
      documentable_type:
        "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
      id: 'string.uuid',
    })['~standard'],
  },
})

export const getApiItemizableTypeItemizableIdLineItemsHandler = defineHandler({
  param: {
    '~standard': type({
      itemizable_id: 'string.uuid',
      itemizable_type: "'expected_payments' | 'payment_orders'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'after_cursor?': 'string | null',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(LineItemSchema).array()['~standard'] },
})

export const getApiItemizableTypeItemizableIdLineItemsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string.uuid',
      itemizable_id: 'string.uuid',
      itemizable_type: "'expected_payments' | 'payment_orders'",
    })['~standard'],
  },
  response: { '~standard': LineItemSchema['~standard'] },
})

export const patchApiItemizableTypeItemizableIdLineItemsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string.uuid',
      itemizable_id: 'string.uuid',
      itemizable_type: "'expected_payments' | 'payment_orders'",
    })['~standard'],
  },
  json: { '~standard': LineItemUpdateRequestSchema['~standard'] },
  response: { '~standard': LineItemSchema['~standard'] },
})
